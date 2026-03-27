import Anthropic from '@anthropic-ai/sdk'
import { getCardById } from '../data'
import type { DrawnCard, ReadingCategory } from '@/types'

const anthropic = new Anthropic()

/**
 * Build AI prompt for tarot reading interpretation
 */
export function buildInterpretationPrompt(
  cards: DrawnCard[],
  category: ReadingCategory,
  question?: string | null
): string {
  const cardDescriptions = cards
    .map((card, index) => {
      const fullCard = getCardById(card.id)
      if (!fullCard) return ''

      const orientation = card.isReversed ? 'reversed' : 'upright'
      const meaningCategory = category === 'daily' ? 'general' : category
      const meaning = fullCard.meanings[meaningCategory][orientation]

      return `Position ${index + 1}: ${fullCard.name} (${orientation})
Keywords: ${fullCard.keywords.join(', ')}
Meaning for ${category}: ${meaning}`
    })
    .join('\n\n')

  const questionContext = question
    ? `The querent asks: "${question}"`
    : `This is a general ${category} reading.`

  return `You are a wise, compassionate tarot reader providing a personalized reading.
Your tone is warm, insightful, and empowering — never frightening or doom-focused.
Always offer constructive guidance and actionable wisdom.

Category: ${category}
${questionContext}

Cards drawn:
${cardDescriptions}

Provide a cohesive, flowing interpretation that:
1. Weaves all the cards together into a narrative
2. Addresses the querent's question or situation
3. Highlights key insights and themes
4. Offers practical guidance and empowerment
5. Ends with an encouraging, forward-looking message

Keep the interpretation between 200-400 words. Use a warm, personal tone.
Do not list each card separately — create a unified story.`
}

/**
 * Generate AI-powered tarot interpretation using Claude
 */
export async function generateInterpretation(
  cards: DrawnCard[],
  category: ReadingCategory,
  question?: string | null
): Promise<string> {
  const prompt = buildInterpretationPrompt(cards, category, question)

  // If no API key configured, fall back to mock
  if (!process.env.ANTHROPIC_API_KEY) {
    return generateMockInterpretation(cards, category, question)
  }

  try {
    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    })

    const textBlock = message.content.find((block) => block.type === 'text')
    return textBlock?.text ?? generateMockInterpretation(cards, category, question)
  } catch {
    // Fallback to mock if AI call fails
    return generateMockInterpretation(cards, category, question)
  }
}

/**
 * Mock interpretation fallback
 */
export function generateMockInterpretation(
  cards: DrawnCard[],
  category: ReadingCategory,
  question?: string | null
): string {
  const cardNames = cards
    .map((c) => `${c.name}${c.isReversed ? ' (reversed)' : ''}`)
    .join(', ')

  return `Your reading reveals a powerful message through ${cardNames}.

The cards speak of a transformative period in your ${category} journey. ${
    question ? `Regarding your question — the universe has clear guidance for you.` : ''
  }

The energy of these cards combined suggests that you are at a crossroads where inner wisdom meets outer opportunity. Trust your intuition as you navigate the path ahead.

Key insight: Pay attention to the patterns in your life right now. What feels like an ending is actually a beautiful new beginning in disguise.

Practical guidance: Take time this week to reflect on what truly matters to you. The answers you seek are already within — these cards are simply mirrors reflecting your own deep knowing.

Remember: you have the strength and wisdom to create the reality you desire. The cards affirm your path.`
}
