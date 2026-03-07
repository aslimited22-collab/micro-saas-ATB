import type { TarotCard } from '@/types'

export const majorArcana: TarotCard[] = [
  {
    id: 0,
    name: 'The Fool',
    arcana: 'major',
    keywords: ['beginnings', 'innocence', 'spontaneity', 'free spirit'],
    meanings: {
      general: {
        upright: 'New beginnings, innocence, spontaneity, a free spirit. A leap of faith into the unknown.',
        reversed: 'Holding back, recklessness, risk-taking without thought, naivety.',
      },
      love: {
        upright: 'New romance, adventure in love, being open to unexpected connections.',
        reversed: 'Fear of commitment, reckless behavior in relationships, not being ready.',
      },
      career: {
        upright: 'New job opportunity, fresh start, entrepreneurial spirit, exciting projects.',
        reversed: 'Poor planning, missed opportunities, lack of direction in career.',
      },
      spirituality: {
        upright: 'Spiritual awakening, trust in the universe, beginning a new spiritual path.',
        reversed: 'Spiritual bypass, ignoring inner wisdom, disconnection from purpose.',
      },
      financial: {
        upright: 'New financial opportunities, taking a calculated risk, fresh financial start.',
        reversed: 'Financial recklessness, poor money decisions, gambling without thought.',
      },
    },
    imageSlug: 'the-fool',
  },
  {
    id: 1,
    name: 'The Magician',
    arcana: 'major',
    keywords: ['manifestation', 'resourcefulness', 'power', 'inspired action'],
    meanings: {
      general: {
        upright: 'Manifestation, resourcefulness, power, inspired action. You have all the tools you need.',
        reversed: 'Manipulation, poor planning, untapped talents, deception.',
      },
      love: {
        upright: 'Taking action in love, magnetic attraction, manifesting the relationship you desire.',
        reversed: 'Manipulation in relationships, illusion, dishonesty with a partner.',
      },
      career: {
        upright: 'Skill mastery, new opportunities through talent, leadership, making things happen.',
        reversed: 'Wasted talent, lack of focus, workplace manipulation.',
      },
      spirituality: {
        upright: 'Connecting heaven and earth, channeling divine energy, spiritual mastery.',
        reversed: 'Disconnection from spiritual gifts, misuse of spiritual power.',
      },
      financial: {
        upright: 'Financial skill, making money through talent, resourceful wealth building.',
        reversed: 'Financial trickery, poor resource management, get-rich-quick schemes.',
      },
    },
    imageSlug: 'the-magician',
  },
  {
    id: 2,
    name: 'The High Priestess',
    arcana: 'major',
    keywords: ['intuition', 'sacred knowledge', 'divine feminine', 'subconscious'],
    meanings: {
      general: {
        upright: 'Intuition, sacred knowledge, divine feminine, the subconscious mind. Trust your inner voice.',
        reversed: 'Secrets, disconnected from intuition, withdrawal, silence.',
      },
      love: {
        upright: 'Deep intuitive connection, mystery in love, trusting your feelings about someone.',
        reversed: 'Ignoring red flags, repressed feelings, secrets in a relationship.',
      },
      career: {
        upright: 'Trusting your instincts at work, hidden knowledge coming to light, wisdom.',
        reversed: 'Ignoring intuition about career, information being withheld, office politics.',
      },
      spirituality: {
        upright: 'Deep spiritual insight, psychic abilities, accessing the subconscious, meditation.',
        reversed: 'Spiritual confusion, ignoring signs, blocked intuition.',
      },
      financial: {
        upright: 'Trust your gut about financial decisions, hidden financial information revealing itself.',
        reversed: 'Financial secrets, ignoring financial intuition, hidden costs.',
      },
    },
    imageSlug: 'the-high-priestess',
  },
  {
    id: 3,
    name: 'The Empress',
    arcana: 'major',
    keywords: ['femininity', 'beauty', 'nature', 'nurturing', 'abundance'],
    meanings: {
      general: {
        upright: 'Femininity, beauty, nature, nurturing, abundance. A time of growth and fertility.',
        reversed: 'Creative block, dependence on others, emptiness, lack of growth.',
      },
      love: {
        upright: 'Nurturing love, deepening bonds, fertility, sensuality, romantic abundance.',
        reversed: 'Neglect in relationships, smothering, insecurity, codependency.',
      },
      career: {
        upright: 'Creative projects flourishing, nurturing work environment, growth and abundance.',
        reversed: 'Creative block at work, lack of growth, unfulfilling career.',
      },
      spirituality: {
        upright: 'Connection with nature, divine feminine energy, spiritual abundance, earth wisdom.',
        reversed: 'Disconnection from nature, spiritual neglect, imbalance.',
      },
      financial: {
        upright: 'Financial abundance, prosperous period, investments bearing fruit.',
        reversed: 'Financial dependence, overspending, not nurturing financial growth.',
      },
    },
    imageSlug: 'the-empress',
  },
  {
    id: 4,
    name: 'The Emperor',
    arcana: 'major',
    keywords: ['authority', 'structure', 'control', 'fatherhood', 'stability'],
    meanings: {
      general: {
        upright: 'Authority, structure, control, stability. Establish order and take command of your life.',
        reversed: 'Tyranny, rigidity, coldness, excessive control, lack of discipline.',
      },
      love: {
        upright: 'Stable relationship, commitment, protective partner, building a foundation together.',
        reversed: 'Domineering partner, power struggles, inflexibility in relationships.',
      },
      career: {
        upright: 'Leadership role, authority at work, structured approach, career advancement.',
        reversed: 'Power struggles at work, micromanagement, rigid work environment.',
      },
      spirituality: {
        upright: 'Spiritual discipline, structured practice, divine masculine, grounded wisdom.',
        reversed: 'Spiritual rigidity, dogma, disconnection from intuitive flow.',
      },
      financial: {
        upright: 'Financial stability, disciplined spending, building wealth through structure.',
        reversed: 'Financial control issues, overly rigid budgeting, financial power struggles.',
      },
    },
    imageSlug: 'the-emperor',
  },
  {
    id: 5,
    name: 'The Hierophant',
    arcana: 'major',
    keywords: ['spiritual wisdom', 'tradition', 'conformity', 'morality', 'ethics'],
    meanings: {
      general: {
        upright: 'Spiritual wisdom, tradition, conformity, morality. Seek guidance from a mentor or institution.',
        reversed: 'Personal beliefs, freedom, challenging the status quo, non-conformity.',
      },
      love: {
        upright: 'Traditional relationship values, commitment, shared beliefs, marriage.',
        reversed: 'Unconventional relationships, clashing beliefs, questioning relationship norms.',
      },
      career: {
        upright: 'Mentorship, traditional career path, education, working within established systems.',
        reversed: 'Breaking from tradition, innovative approaches, rejecting corporate culture.',
      },
      spirituality: {
        upright: 'Organized religion, spiritual teacher, traditional wisdom, sacred rituals.',
        reversed: 'Personal spiritual path, questioning beliefs, spiritual independence.',
      },
      financial: {
        upright: 'Traditional investments, financial advisor, conservative financial approach.',
        reversed: 'Alternative financial strategies, breaking from traditional money advice.',
      },
    },
    imageSlug: 'the-hierophant',
  },
  {
    id: 6,
    name: 'The Lovers',
    arcana: 'major',
    keywords: ['love', 'harmony', 'relationships', 'values alignment', 'choices'],
    meanings: {
      general: {
        upright: 'Love, harmony, relationships, alignment of values. A meaningful choice or union.',
        reversed: 'Self-love needed, disharmony, imbalance, misalignment of values.',
      },
      love: {
        upright: 'Deep love, soulmate connection, harmony, important relationship choice.',
        reversed: 'Disharmony in love, difficult choices, temptation, broken trust.',
      },
      career: {
        upright: 'Partnership at work, aligned values with career, important career choice.',
        reversed: 'Business conflicts, misaligned career values, poor work partnerships.',
      },
      spirituality: {
        upright: 'Union of opposites, spiritual partnership, alignment with higher purpose.',
        reversed: 'Inner conflict, spiritual disharmony, disconnection from true self.',
      },
      financial: {
        upright: 'Financial partnership, aligned financial goals, values-based spending.',
        reversed: 'Financial disagreements, conflicting money values, poor financial choices.',
      },
    },
    imageSlug: 'the-lovers',
  },
  {
    id: 7,
    name: 'The Chariot',
    arcana: 'major',
    keywords: ['control', 'willpower', 'success', 'action', 'determination'],
    meanings: {
      general: {
        upright: 'Control, willpower, success, determination. Move forward with confidence and purpose.',
        reversed: 'Self-discipline needed, opposition, lack of direction, aggression.',
      },
      love: {
        upright: 'Moving forward in love, overcoming obstacles together, determination in relationships.',
        reversed: 'Relationship going off course, forcing love, lack of emotional control.',
      },
      career: {
        upright: 'Career victory, ambitious progress, overcoming professional obstacles.',
        reversed: 'Career setbacks, lack of direction, aggressive competition.',
      },
      spirituality: {
        upright: 'Spiritual conquest, disciplined journey, triumph over inner obstacles.',
        reversed: 'Spiritual stagnation, losing your way, forcing spiritual progress.',
      },
      financial: {
        upright: 'Financial victory, ambitious financial goals achieved, momentum.',
        reversed: 'Financial setbacks, losing control of finances, directionless spending.',
      },
    },
    imageSlug: 'the-chariot',
  },
  {
    id: 8,
    name: 'Strength',
    arcana: 'major',
    keywords: ['strength', 'courage', 'persuasion', 'influence', 'compassion'],
    meanings: {
      general: {
        upright: 'Inner strength, courage, compassion, influence. Gentle power overcomes brute force.',
        reversed: 'Self-doubt, weakness, insecurity, lack of confidence, raw emotion.',
      },
      love: {
        upright: 'Compassionate love, patience, inner strength in relationships, taming passions.',
        reversed: 'Insecurity in love, jealousy, lack of confidence in relationships.',
      },
      career: {
        upright: 'Courageous leadership, influence through compassion, resilience at work.',
        reversed: 'Self-doubt at work, lack of confidence, burnout, feeling powerless.',
      },
      spirituality: {
        upright: 'Inner fortitude, spiritual courage, mastering inner beasts, compassionate strength.',
        reversed: 'Spiritual weakness, losing faith, overwhelmed by inner struggles.',
      },
      financial: {
        upright: 'Financial courage, patient wealth building, resilient finances.',
        reversed: 'Financial insecurity, fear-based money decisions, lack of financial confidence.',
      },
    },
    imageSlug: 'strength',
  },
  {
    id: 9,
    name: 'The Hermit',
    arcana: 'major',
    keywords: ['soul-searching', 'introspection', 'solitude', 'inner guidance'],
    meanings: {
      general: {
        upright: 'Soul-searching, introspection, inner guidance. Take time for solitude and reflection.',
        reversed: 'Isolation, loneliness, withdrawal, lost, anti-social behavior.',
      },
      love: {
        upright: 'Self-reflection about love, taking time alone, soul-searching about relationships.',
        reversed: 'Loneliness, isolation from partner, fear of intimacy, withdrawal.',
      },
      career: {
        upright: 'Solo work, mentoring others, deep focus, finding your calling.',
        reversed: 'Work isolation, refusal to collaborate, career soul-searching.',
      },
      spirituality: {
        upright: 'Deep spiritual contemplation, inner light, wisdom through solitude, meditation.',
        reversed: 'Spiritual isolation, losing connection, dark night of the soul.',
      },
      financial: {
        upright: 'Careful financial reflection, wise saving, modest financial approach.',
        reversed: 'Financial isolation, hoarding, disconnection from financial reality.',
      },
    },
    imageSlug: 'the-hermit',
  },
  {
    id: 10,
    name: 'Wheel of Fortune',
    arcana: 'major',
    keywords: ['good luck', 'karma', 'life cycles', 'destiny', 'turning point'],
    meanings: {
      general: {
        upright: 'Good luck, karma, life cycles, destiny, a turning point. The wheel is always turning.',
        reversed: 'Bad luck, resistance to change, breaking cycles, external forces.',
      },
      love: {
        upright: 'Fateful encounter, relationship turning point, destiny in love, lucky in love.',
        reversed: 'Love setbacks, repeating relationship patterns, resistance to change.',
      },
      career: {
        upright: 'Career turning point, lucky break, new opportunities, positive changes.',
        reversed: 'Career setback, unexpected changes, resisting career evolution.',
      },
      spirituality: {
        upright: 'Karmic lessons, spiritual turning point, cycles of growth, destiny unfolding.',
        reversed: 'Karmic debt, resisting spiritual cycles, feeling stuck.',
      },
      financial: {
        upright: 'Financial turning point, lucky windfall, positive financial change.',
        reversed: 'Financial downturn, unexpected expenses, resisting financial change.',
      },
    },
    imageSlug: 'wheel-of-fortune',
  },
  {
    id: 11,
    name: 'Justice',
    arcana: 'major',
    keywords: ['justice', 'fairness', 'truth', 'cause and effect', 'law'],
    meanings: {
      general: {
        upright: 'Justice, fairness, truth, cause and effect. Accountability and balanced decisions.',
        reversed: 'Unfairness, lack of accountability, dishonesty, imbalance.',
      },
      love: {
        upright: 'Fair and balanced relationship, honesty, karmic relationship, accountability.',
        reversed: 'Unfair treatment in love, dishonesty, imbalanced relationship.',
      },
      career: {
        upright: 'Fair treatment at work, legal matters resolved, ethical decisions, accountability.',
        reversed: 'Workplace injustice, unfair treatment, legal complications.',
      },
      spirituality: {
        upright: 'Karmic justice, spiritual truth, balanced perspective, divine law.',
        reversed: 'Spiritual imbalance, avoiding accountability, karmic consequences.',
      },
      financial: {
        upright: 'Fair financial dealings, legal financial matters, balanced budget.',
        reversed: 'Financial injustice, unfair financial situations, legal financial troubles.',
      },
    },
    imageSlug: 'justice',
  },
  {
    id: 12,
    name: 'The Hanged Man',
    arcana: 'major',
    keywords: ['pause', 'surrender', 'letting go', 'new perspectives'],
    meanings: {
      general: {
        upright: 'Pause, surrender, letting go, new perspectives. Sometimes you must wait and see things differently.',
        reversed: 'Delays, resistance, stalling, indecisiveness, needless sacrifice.',
      },
      love: {
        upright: 'Pausing to reflect on love, seeing relationship from new angle, patience.',
        reversed: 'Stalling in relationships, refusing to see the truth, unnecessary sacrifice.',
      },
      career: {
        upright: 'Career pause, seeing work differently, strategic waiting, new perspective.',
        reversed: 'Career stagnation, resistance to change, feeling stuck at work.',
      },
      spirituality: {
        upright: 'Spiritual surrender, enlightenment through letting go, new spiritual perspective.',
        reversed: 'Spiritual stagnation, resisting spiritual growth, martyrdom.',
      },
      financial: {
        upright: 'Financial pause, reconsidering investments, patience with money.',
        reversed: 'Financial stagnation, poor financial decisions, unnecessary financial sacrifice.',
      },
    },
    imageSlug: 'the-hanged-man',
  },
  {
    id: 13,
    name: 'Death',
    arcana: 'major',
    keywords: ['endings', 'change', 'transformation', 'transition'],
    meanings: {
      general: {
        upright: 'Endings, transformation, transition. Something must end for something new to begin.',
        reversed: 'Resistance to change, personal transformation delayed, fear of change.',
      },
      love: {
        upright: 'Relationship transformation, ending old patterns, rebirth in love.',
        reversed: 'Resisting relationship change, clinging to the past, fear of moving on.',
      },
      career: {
        upright: 'Career transformation, ending one chapter, new professional beginning.',
        reversed: 'Resisting career change, stagnation, fear of professional transformation.',
      },
      spirituality: {
        upright: 'Spiritual transformation, ego death, profound inner change, rebirth.',
        reversed: 'Resisting spiritual change, clinging to old beliefs, spiritual stagnation.',
      },
      financial: {
        upright: 'Financial transformation, ending bad financial habits, financial rebirth.',
        reversed: 'Resisting financial change, clinging to failing investments.',
      },
    },
    imageSlug: 'death',
  },
  {
    id: 14,
    name: 'Temperance',
    arcana: 'major',
    keywords: ['balance', 'moderation', 'patience', 'purpose'],
    meanings: {
      general: {
        upright: 'Balance, moderation, patience, purpose. Find the middle path and practice patience.',
        reversed: 'Imbalance, excess, self-healing needed, realignment.',
      },
      love: {
        upright: 'Balanced relationship, patience in love, harmonious union, moderation.',
        reversed: 'Relationship imbalance, excess, lack of patience, disharmony.',
      },
      career: {
        upright: 'Work-life balance, patience at work, moderate approach, team harmony.',
        reversed: 'Work imbalance, burnout, excess, lack of patience with career.',
      },
      spirituality: {
        upright: 'Spiritual balance, alchemy, divine purpose, moderate spiritual practice.',
        reversed: 'Spiritual imbalance, excess, losing the middle path.',
      },
      financial: {
        upright: 'Financial balance, moderate spending, patient investments.',
        reversed: 'Financial imbalance, overspending, financial excess.',
      },
    },
    imageSlug: 'temperance',
  },
  {
    id: 15,
    name: 'The Devil',
    arcana: 'major',
    keywords: ['shadow self', 'attachment', 'addiction', 'restriction', 'sexuality'],
    meanings: {
      general: {
        upright: 'Shadow self, attachment, addiction, restriction. Examine what chains bind you.',
        reversed: 'Releasing limiting beliefs, exploring dark thoughts, detachment, freedom.',
      },
      love: {
        upright: 'Unhealthy attachment, obsession, codependency, intense passion, temptation.',
        reversed: 'Breaking free from toxic love, releasing attachment, independence.',
      },
      career: {
        upright: 'Feeling trapped at work, unhealthy work habits, golden handcuffs.',
        reversed: 'Breaking free from dead-end job, releasing career fears.',
      },
      spirituality: {
        upright: 'Shadow work, confronting inner demons, material attachment.',
        reversed: 'Spiritual liberation, releasing attachments, freedom from fear.',
      },
      financial: {
        upright: 'Material obsession, debt chains, unhealthy financial attachment.',
        reversed: 'Financial freedom, breaking debt cycles, releasing money fears.',
      },
    },
    imageSlug: 'the-devil',
  },
  {
    id: 16,
    name: 'The Tower',
    arcana: 'major',
    keywords: ['sudden change', 'upheaval', 'chaos', 'revelation', 'awakening'],
    meanings: {
      general: {
        upright: 'Sudden change, upheaval, chaos, revelation. What is built on false foundations must fall.',
        reversed: 'Personal transformation, fear of change, averting disaster.',
      },
      love: {
        upright: 'Relationship upheaval, breakup, sudden revelation, truth revealed.',
        reversed: 'Averting relationship disaster, fear of breakup, delayed change.',
      },
      career: {
        upright: 'Job loss, career upheaval, sudden professional change, revelation.',
        reversed: 'Averting career disaster, fear of job loss, resisting needed change.',
      },
      spirituality: {
        upright: 'Spiritual awakening through crisis, ego destruction, revelation of truth.',
        reversed: 'Resisting spiritual awakening, fear of transformation, delayed epiphany.',
      },
      financial: {
        upright: 'Financial crisis, sudden loss, economic upheaval, financial truth revealed.',
        reversed: 'Averting financial disaster, financial fear, resisting needed change.',
      },
    },
    imageSlug: 'the-tower',
  },
  {
    id: 17,
    name: 'The Star',
    arcana: 'major',
    keywords: ['hope', 'faith', 'purpose', 'renewal', 'spirituality'],
    meanings: {
      general: {
        upright: 'Hope, faith, purpose, renewal, spirituality. After the storm comes the calm.',
        reversed: 'Lack of faith, despair, self-trust issues, disconnection.',
      },
      love: {
        upright: 'Renewed hope in love, healing, spiritual connection, faithful love.',
        reversed: 'Hopelessness in love, lack of faith, disconnection from partner.',
      },
      career: {
        upright: 'Career hope, inspired work, creative renewal, finding purpose at work.',
        reversed: 'Career despair, lack of inspiration, feeling purposeless at work.',
      },
      spirituality: {
        upright: 'Spiritual renewal, divine connection, hope, cosmic consciousness, faith.',
        reversed: 'Spiritual disconnection, loss of faith, despair, dark night of the soul.',
      },
      financial: {
        upright: 'Financial hope, generous giving, optimistic financial outlook.',
        reversed: 'Financial despair, losing hope, pessimistic financial outlook.',
      },
    },
    imageSlug: 'the-star',
  },
  {
    id: 18,
    name: 'The Moon',
    arcana: 'major',
    keywords: ['illusion', 'fear', 'anxiety', 'subconscious', 'intuition'],
    meanings: {
      general: {
        upright: 'Illusion, fear, anxiety, subconscious, intuition. Things may not be as they seem.',
        reversed: 'Release of fear, repressed emotion, inner confusion clearing.',
      },
      love: {
        upright: 'Illusion in love, uncertainty, hidden truths, emotional confusion.',
        reversed: 'Clarity in love, releasing fear, truth revealed in relationships.',
      },
      career: {
        upright: 'Workplace deception, unclear career path, anxiety about work.',
        reversed: 'Career clarity emerging, workplace truths revealed, releasing work anxiety.',
      },
      spirituality: {
        upright: 'Deep subconscious work, psychic development, dream work, shadow exploration.',
        reversed: 'Releasing spiritual fears, clarity after confusion, trusting intuition.',
      },
      financial: {
        upright: 'Financial uncertainty, hidden costs, deceptive financial situation.',
        reversed: 'Financial clarity, seeing through deception, releasing money anxiety.',
      },
    },
    imageSlug: 'the-moon',
  },
  {
    id: 19,
    name: 'The Sun',
    arcana: 'major',
    keywords: ['positivity', 'fun', 'warmth', 'success', 'vitality'],
    meanings: {
      general: {
        upright: 'Positivity, fun, warmth, success, vitality. Everything is going your way.',
        reversed: 'Inner child blocked, overly optimistic, temporary depression.',
      },
      love: {
        upright: 'Joyful love, happiness, celebration, warmth in relationship, children.',
        reversed: 'Temporary unhappiness in love, unrealistic expectations, delayed joy.',
      },
      career: {
        upright: 'Career success, recognition, vitality, achievement, celebration.',
        reversed: 'Delayed career success, burnout, overly optimistic career plans.',
      },
      spirituality: {
        upright: 'Spiritual joy, enlightenment, divine warmth, inner radiance.',
        reversed: 'Temporarily blocked joy, spiritual burnout, forced positivity.',
      },
      financial: {
        upright: 'Financial success, abundance, prosperity, celebratory spending.',
        reversed: 'Delayed financial success, overspending on celebrations.',
      },
    },
    imageSlug: 'the-sun',
  },
  {
    id: 20,
    name: 'Judgement',
    arcana: 'major',
    keywords: ['judgement', 'rebirth', 'inner calling', 'absolution'],
    meanings: {
      general: {
        upright: 'Judgement, rebirth, inner calling, absolution. Answer the call to rise up.',
        reversed: 'Self-doubt, refusing the call, inner critic, poor judgement.',
      },
      love: {
        upright: 'Relationship awakening, forgiveness, answering love\'s call, renewal.',
        reversed: 'Self-doubt in love, refusing to forgive, harsh self-judgement.',
      },
      career: {
        upright: 'Career calling, professional awakening, answering your true vocation.',
        reversed: 'Ignoring career calling, self-doubt, poor professional judgement.',
      },
      spirituality: {
        upright: 'Spiritual awakening, answering divine call, karmic resolution, rebirth.',
        reversed: 'Ignoring spiritual calling, self-doubt, spiritual self-criticism.',
      },
      financial: {
        upright: 'Financial reckoning, making amends, financial rebirth, clear accounting.',
        reversed: 'Poor financial judgement, avoiding financial reality, self-criticism.',
      },
    },
    imageSlug: 'judgement',
  },
  {
    id: 21,
    name: 'The World',
    arcana: 'major',
    keywords: ['completion', 'integration', 'accomplishment', 'travel'],
    meanings: {
      general: {
        upright: 'Completion, integration, accomplishment, travel. You have reached a major milestone.',
        reversed: 'Seeking personal closure, shortcuts, delays in completion.',
      },
      love: {
        upright: 'Relationship fulfillment, soulmate union, completion, happy endings.',
        reversed: 'Incomplete love, seeking closure, relationship delays.',
      },
      career: {
        upright: 'Career achievement, project completion, global opportunities, success.',
        reversed: 'Unfinished career goals, delayed completion, seeking shortcuts.',
      },
      spirituality: {
        upright: 'Spiritual completion, cosmic consciousness, unity, enlightenment, wholeness.',
        reversed: 'Spiritual journey incomplete, seeking shortcuts, delayed enlightenment.',
      },
      financial: {
        upright: 'Financial goals achieved, prosperity, abundance, global financial opportunities.',
        reversed: 'Financial goals unmet, delayed financial completion.',
      },
    },
    imageSlug: 'the-world',
  },
]
