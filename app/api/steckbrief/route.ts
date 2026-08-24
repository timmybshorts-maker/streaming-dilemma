import { generateText, Output } from 'ai'
import { z } from 'zod'
import { fallbackSteckbrief, type ChoiceLog } from '@/lib/dilemmas'

export const maxDuration = 30

const steckbriefSchema = z.object({
  deckname: z
    .string()
    .describe('Ein sehr kurzer, witziger Spitzname in GROSSBUCHSTABEN (maximal 2 bis 3 Wörter, garantiert einzeilig).'),
// 1-2 logische, verständliche und prägnante Sätze über das Äußere basierend auf den Entscheidungen. (Maximum 2 Sätze)
  erscheinung: z
    .string()
    .describe('1-2 logische, verständliche und prägnante Sätze über das Äußere basierend auf den Entscheidungen.'),
  // 1-2 logische, verständliche Sätze über die Eigenschaften und Macken basierend auf den Entscheidungen. (Maximum 2 Sätze)
  eigenschaften: z
    .string()
    .describe('1-2 logische, verständliche Sätze über die Eigenschaften und Macken basierend auf den Entscheidungen.'),
  // 1-2 klare, verständliche Sätze über ein witziges Szenario ("Zuletzt gesichtet bei:..."). (Maximum 2 Sätze)
// 2-3 logische, verständliche und prägnante Sätze über das Äußere basierend auf den Entscheidungen.
  erscheinung: z
    .string()
    .describe('2-3 logische, verständliche und prägnante Sätze über das Äußere basierend auf den Entscheidungen.'),
  // 2-3 logische, verständliche Sätze über die Eigenschaften und Macken basierend auf den Entscheidungen.
  eigenschaften: z
    .string()
    .describe('2-3 logische, verständliche Sätze über die Eigenschaften und Macken basierend auf den Entscheidungen.'),
  // 2-3 klare, verständliche Sätze über ein witziges Szenario ("Zuletzt gesichtet bei:...").
  sichtung: z
    .string()
    .describe('2-3 klare, verständliche Sätze über ein witziges Szenario ("Zuletzt gesichtet bei:...").'),
})

export async function POST(req: Request) {
  let choices: ChoiceLog[] = []
  try {
    const body = await req.json()
    choices = Array.isArray(body?.choices) ? body.choices : []
  } catch {
    choices = []
  }

  const decisionText = choices
    .map((c, i) => `Runde ${i + 1}: wählte "${c.statement}"`)
    .join('\n')

  try {
    const { output } = await generateText({
      model: 'openai/gpt-4.1-mini',
      output: Output.object({ schema: steckbriefSchema }),
      system:
        'Du bist ein kreativer, humorvoller und sprachlich präziser Steckbrief-Autor in einer Gameshow. ' +
        'Deine Aufgabe: Analysiere die getroffenen Entscheidungen des Users und formuliere absolut logische, grammatikalisch saubere und verständliche Sätze. ' +
        'Keine wirren Wortketten oder Floskeln. Jeder Unterpunkt besteht aus genau 1 bis 2 klaren Sätzen. ' +
        'Der Deckname darf maximal 2 bis 3 Wörter lang sein, damit er in einer einzigen Zeile bleibt. ' +
        'Antworte immer auf Deutsch.',
      prompt: `Hier sind die Entscheidungen des Users:\n\n${decisionText}\n\nErstelle daraus den ultimativen Wanted-Steckbrief als JSON-Objekt mit den Feldern: deckname, erscheinung, eigenschaften, sichtung.`,
    });

    return Response.json(output)
  } catch (error) {
    console.log('[v0] Steckbrief AI error, using fallback:', (error as Error)?.message)
    return Response.json(fallbackSteckbrief(choices))
  }
}
