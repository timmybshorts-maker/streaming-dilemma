import { createXai } from '@ai-sdk/xai';
import { generateText } from 'ai';
import { type ChoiceLog } from '@/lib/dilemmas';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { choices } = await req.json();
    
    const apiKey = process.env.GROK_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: 'Grok API Key nicht konfiguriert. Bitte setze GROK_API_KEY im Server-Environment.' },
        { status: 500 }
      );
    }

    const decisionText = (choices as ChoiceLog[])
      .map((c, i) => `Runde ${i + 1}: wählte "${c.statement}"`)
      .join('\n');

    const xai = createXai({ apiKey });
    const aiModel = xai('grok-3'); // Falls grok-3 genutzt wird

    const { text } = await generateText({
      model: aiModel,
      system: `Du bist ein maximal kreativer, humorvoller und sprachlich brillanter Steckbrief-Autor in einer Gameshow.
Deine wichtigste Aufgabe: Analysiere die getroffenen Entscheidungen des Users und webe sie logisch, verständlich und einfallsreich in jede Beschreibung ein!

Strikte Vorgaben:
1. Absolut logische, verständliche und grammatikalisch saubere deutsche Sätze. Vermeide wirre oder unzusammenhängende Wortketten.
2. Keine Floskeln, Standard-Einleitungen oder immer gleiche Twitch-Sprüche (wie "Du hast gewählt...").
3. Jeder Unterpunkt (erscheinung, eigenschaften, sichtung) MUSS aus 2 bis 3 prägnanten Sätzen bestehen (insgesamt bis zu 250 Zeichen pro Feld).

Aufbau des JSON-Objekts (Gib AUSSCHLIESSLICH reines JSON zurück):
- deckname: Ein sehr kurzer, witziger Spitzname in GROSSBUCHSTABEN (maximal 2 bis 3 Wörter, damit er garantiert in einer einzigen Zeile bleibt).
// - erscheinung: Genau 2-3 verständliche, treffende Sätze über das Äußere basierend auf den Wahlen (insgesamt ca. 250 Zeichen).
// - eigenschaften: Genau 2-3 logische Sätze über Charaktereigenschaften und Macken (insgesamt ca. 250 Zeichen).
// - sichtung: Genau 2-3 klare Sätze über ein witziges Szenario ("Zuletzt gesichtet bei:...") (insgesamt ca. 250 Zeichen).`,
      prompt: `Hier sind die Entscheidungen des Users:\n\n${decisionText}\n\nErstelle daraus den ultimativen Wanted-Steckbrief als JSON-Objekt mit den Feldern: deckname, erscheinung, eigenschaften, sichtung.`,
    });

    try {
      const output = JSON.parse(text);
      return Response.json(output);
    } catch (parseError) {
      // Fallback if JSON parsing fails
      return Response.json({ text });
    }
  } catch (error: any) {
    console.error('Grok API Error:', error);
    return Response.json({ error: 'Die höfische Schreibstube ist überlastet. (API-Fehler)' }, { status: 500 });
  }
}
