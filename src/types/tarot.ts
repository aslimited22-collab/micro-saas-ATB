export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles'
export type Arcana = 'major' | 'minor'

export interface SpreadPosition {
  position: number
  label: string
  description: string
}

export interface TarotSpread {
  id: string
  name: string
  description: string
  positions: SpreadPosition[]
  isPremium: boolean
}

export const SPREADS: TarotSpread[] = [
  {
    id: 'single',
    name: 'Single Card',
    description: 'A quick daily insight',
    positions: [{ position: 1, label: 'Card', description: 'Your message for today' }],
    isPremium: false,
  },
  {
    id: 'three-card',
    name: 'Three Cards',
    description: 'Past, Present, and Future',
    positions: [
      { position: 1, label: 'Past', description: 'What has led you here' },
      { position: 2, label: 'Present', description: 'Where you are now' },
      { position: 3, label: 'Future', description: 'What lies ahead' },
    ],
    isPremium: false,
  },
  {
    id: 'celtic-cross',
    name: 'Celtic Cross',
    description: 'A deep comprehensive reading',
    positions: [
      { position: 1, label: 'Present', description: 'Current situation' },
      { position: 2, label: 'Challenge', description: 'What crosses you' },
      { position: 3, label: 'Foundation', description: 'Root of the matter' },
      { position: 4, label: 'Recent Past', description: 'What is passing' },
      { position: 5, label: 'Crown', description: 'Best outcome' },
      { position: 6, label: 'Near Future', description: 'What is approaching' },
      { position: 7, label: 'Self', description: 'Your attitude' },
      { position: 8, label: 'Environment', description: 'External influences' },
      { position: 9, label: 'Hopes & Fears', description: 'Inner emotions' },
      { position: 10, label: 'Outcome', description: 'Final result' },
    ],
    isPremium: true,
  },
]
