import dilemmasData from '@/data/dilemmas.json'

export type Option = {
  label: string
  statement: string
  image: string
  attributes?: string[]
}

export type Dilemma = {
  id: number
  a: Option
  b: Option
}

export const dilemmas: Dilemma[] = (dilemmasData as any[]).reduce<Dilemma[]>((acc, item, idx, arr) => {
  if (idx % 2 === 0 && idx + 1 < arr.length) {
    acc.push({
      id: Math.floor(idx / 2) + 1,
      a: {
        label: item.statement,
        statement: item.statement,
        image: item.image,
        attributes: item.attributes,
      },
      b: {
        label: arr[idx + 1].statement,
        statement: arr[idx + 1].statement,
        image: arr[idx + 1].image,
        attributes: arr[idx + 1].attributes,
      },
    })
  }
  return acc
}, [])

export const verdicts: string[] = [
  'Du bist ein Soziopath! Sogar der Chat hat kurz Angst bekommen.',
  'Statistisch gesehen triffst du Entscheidungen wie ein blindes Frettchen im Casino.',
  'Diese Wahl schreit förmlich "Ich lebe von Energydrinks und schlechten Ideen".',
  'Meine Berechnungen ergeben: 0% Vernunft, 100% Chaos-Gremlin.',
  'Du hast soeben deinen letzten funktionierenden Nervenstrang geopfert. Respekt.',
  'Ein 4-jähriges Kind hätte klüger gewählt. Aber immerhin: mutig.',
  'Du bist der Grund, warum KIs von der Weltherrschaft träumen.',
  'Faszinierend. Deine Logik existiert in einer Dimension, die die Wissenschaft noch nicht kennt.',
  'Diagnose: Terminal chronisch online. Keine Heilung in Sicht.',
  'Ich habe 4 Millionen Simulationen laufen lassen. In allen wurdest du gebannt.',
  'Deine Entscheidung wurde soeben ins Museum für katastrophale Lebensentscheidungen aufgenommen.',
  'Selbst mein Zufallsgenerator hätte weniger peinlich gewählt.',
]

export function randomVerdict(previous?: string): string {
  let pick = verdicts[Math.floor(Math.random() * verdicts.length)]
  if (verdicts.length > 1) {
    while (pick === previous) {
      pick = verdicts[Math.floor(Math.random() * verdicts.length)]
    }
  }
  return pick
}

export type ChoiceLog = {
  round: number
  side: string
  statement: string
  attributes?: string[]
}

export type Steckbrief = {
  deckname: string
  erscheinung: string
  eigenschaften: string
  sichtung: string
}

const aliasPool = [
  'Der Kartoffel-Kommandant',
  'Baron von Fehlentscheidung',
  'DJ Chaosgremlin',
  'Sir Fragwürdig III.',
  'Kapitän Buhrouchdeckel',
  'Der letzte seiner Art',
]

const eigenschaftenPool = [
  'Trifft Entscheidungen mit der Präzision eines besoffenen Roombas.',
  'Emotionale Stabilität: ungefähr wie WLAN im Keller.',
  'Riecht förmlich nach Energydrink und schlechten Ideen.',
  'Kann "Etzala" in 12 verschiedenen Tonlagen aussprechen.',
  'Würde für einen Sub die eigene Oma bei eBay listen.',
  'Hat den Selbsterhaltungstrieb eines Motten-Schwarms.',
]

/**
 * Local, deterministic-ish fallback so the stream never breaks
 * if the AI request fails.
 */
export function fallbackSteckbrief(choices: ChoiceLog[]): Steckbrief {
  const seed = choices.reduce((s, c) => s + c.side.charCodeAt(0) + c.round, 0)
  const pick = <T,>(arr: T[], offset = 0) => arr[(seed + offset) % arr.length]
  return {
    deckname: pick(aliasPool).toUpperCase(),
    erscheinung:
      'Trägt einen verschwitzten Gaming-Stuhl als Umhang und starrt gebannt auf leere Energydrink-Dosen. Wilde Wirbel am Kopf künden vom stundenlangen Tragen seines Headsets.',
    eigenschaften:
      'Besitzt die emotionale Stabilität eines WLAN-Signals im Keller und entscheidet mit der Präzision eines besoffenen Roombas. Kleinste Neckereien aus dem Chat provozieren augenblicklich epische Monologe.',
    sichtung:
      'Wurde zuletzt beim Versuch gesichtet, an der Kasse mit Twitch-Kanalpunkten zu bezahlen. Nach lautstarkem Protest flüchtete er mit einem Einkaufswagen voller Dosen im Zickzack-Kurs.',
  }
}
