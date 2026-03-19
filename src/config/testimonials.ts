import type { Locale } from './i18n'

export interface Testimonial {
  name: string
  initials: string
  role: string
  text: string
  rating: number
}

const testimonialsPtBR: Testimonial[] = [
  {
    name: 'Ana Silva',
    initials: 'AS',
    role: 'Membro Místico há 3 meses',
    text: 'As leituras de tarot com IA me ajudaram a tomar decisões importantes na carreira. A interpretação é incrivelmente precisa e personalizada.',
    rating: 5,
  },
  {
    name: 'Carlos Oliveira',
    initials: 'CO',
    role: 'Membro Místico há 6 meses',
    text: 'Comecei usando o plano grátis e em uma semana já fiz upgrade. A Cruz Celta traz uma profundidade incrível nas leituras.',
    rating: 5,
  },
  {
    name: 'Juliana Costa',
    initials: 'JC',
    role: 'Membro Místico há 2 meses',
    text: 'O diário espiritual combinado com as leituras mudou minha forma de refletir sobre a vida. Recomendo muito!',
    rating: 5,
  },
  {
    name: 'Rafael Santos',
    initials: 'RS',
    role: 'Membro Explorador',
    text: 'Mesmo no plano gratuito, a leitura diária já traz insights valiosos. A IA entende muito bem o contexto das cartas.',
    rating: 4,
  },
  {
    name: 'Mariana Lima',
    initials: 'ML',
    role: 'Membro Místico há 4 meses',
    text: 'Estava perdida sobre meu relacionamento e as leituras me deram clareza. As interpretações premium são outro nível.',
    rating: 5,
  },
  {
    name: 'Pedro Almeida',
    initials: 'PA',
    role: 'Membro Místico há 1 mês',
    text: 'A melhor plataforma de tarot online que já usei. As tiragens são variadas e a IA realmente personaliza cada leitura.',
    rating: 5,
  },
]

const testimonialsEn: Testimonial[] = [
  {
    name: 'Ana Silva',
    initials: 'AS',
    role: 'Mystic member for 3 months',
    text: 'AI tarot readings helped me make important career decisions. The interpretation is incredibly accurate and personalized.',
    rating: 5,
  },
  {
    name: 'Carlos Oliveira',
    initials: 'CO',
    role: 'Mystic member for 6 months',
    text: 'I started on the free plan and upgraded within a week. The Celtic Cross brings incredible depth to readings.',
    rating: 5,
  },
  {
    name: 'Juliana Costa',
    initials: 'JC',
    role: 'Mystic member for 2 months',
    text: 'The spiritual journal combined with readings changed the way I reflect on life. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Rafael Santos',
    initials: 'RS',
    role: 'Explorer member',
    text: 'Even on the free plan, the daily reading brings valuable insights. The AI understands card context really well.',
    rating: 4,
  },
  {
    name: 'Mariana Lima',
    initials: 'ML',
    role: 'Mystic member for 4 months',
    text: 'I was lost about my relationship and readings gave me clarity. Premium interpretations are on another level.',
    rating: 5,
  },
  {
    name: 'Pedro Almeida',
    initials: 'PA',
    role: 'Mystic member for 1 month',
    text: 'The best online tarot platform I\'ve ever used. The spreads are varied and the AI truly personalizes each reading.',
    rating: 5,
  },
]

export function getTestimonials(locale: Locale = 'pt-br'): Testimonial[] {
  return locale === 'en' ? testimonialsEn : testimonialsPtBR
}
