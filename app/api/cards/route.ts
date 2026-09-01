import { NextResponse } from 'next/server'
import { neon } from '@neondatabase/serverless'
import fs from 'fs/promises'
import path from 'path'

async function getFallbackCards() {
  try {
    const jsonPath = path.join(process.cwd(), 'data/dilemmas.json')
    const fileContent = await fs.readFile(jsonPath, 'utf-8')
    return JSON.parse(fileContent)
  } catch (err) {
    console.error('Error reading fallback dilemmas.json:', err)
    return []
  }
}

async function saveFallbackCards(cards: any[]) {
  try {
    const jsonPath = path.join(process.cwd(), 'data/dilemmas.json')
    await fs.writeFile(jsonPath, JSON.stringify(cards, null, 2), 'utf-8')
  } catch (err) {
    console.error('Error saving fallback dilemmas.json:', err)
  }
}

export async function GET() {
  const databaseUrl = process.env.DATABASE_URL

  if (databaseUrl) {
    try {
      const sql = neon(databaseUrl)
      const result = await sql`
        SELECT id, statement, image, severity, attributes
        FROM dilemmas
        ORDER BY id DESC
      `

      if (result && result.length > 0) {
        const cards = result.map((row: any) => ({
          id: row.id,
          statement: row.statement,
          image: row.image,
          severity: row.severity,
          attributes: typeof row.attributes === 'string' ? JSON.parse(row.attributes) : row.attributes,
        }))
        return NextResponse.json(cards)
      }
    } catch (error: any) {
      console.error('Error fetching cards from Neon DB, falling back to dilemmas.json:', error)
    }
  }

  // Fallback to local dilemmas.json if DATABASE_URL is missing, DB fetch fails, or DB is empty
  const fallbackCards = await getFallbackCards()
  return NextResponse.json(fallbackCards)
}

export async function POST(request: Request) {
  const databaseUrl = process.env.DATABASE_URL

  try {
    const { cards } = await request.json()

    // Always update local fallback JSON file
    await saveFallbackCards(cards)

    if (databaseUrl) {
      try {
        const sql = neon(databaseUrl)

        // Delete all existing dilemmas to match overwrite behavior
        await sql`DELETE FROM dilemmas`

        // Re-insert updated cards
        for (const card of cards) {
          await sql`
            INSERT INTO dilemmas (id, statement, image, severity, attributes)
            VALUES (${card.id}, ${card.statement}, ${card.image}, ${card.severity}, ${JSON.stringify(card.attributes || [])})
          `
        }
      } catch (dbErr: any) {
        console.error('Error updating dilemmas in Neon DB, saved locally:', dbErr)
      }
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error in POST /api/cards:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

