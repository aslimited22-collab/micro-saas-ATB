// User Roles
export const USER_ROLES = {
  SUPER_ADMIN: 'super_admin',
  OPERATOR: 'operator',
  SUPPORT: 'support',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

// Lead/Customer Status
export const LEAD_STATUS = {
  NEW_LEAD: 'new_lead',
  CONTACTED: 'contacted',
  AWAITING_PAYMENT: 'awaiting_payment',
  PAID: 'paid',
  DELIVERY_PENDING: 'delivery_pending',
  DELIVERED: 'delivered',
  SUBSCRIPTION_ACTIVE: 'subscription_active',
  INACTIVE: 'inactive',
  VIP: 'vip',
} as const;

export type LeadStatus = typeof LEAD_STATUS[keyof typeof LEAD_STATUS];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  [LEAD_STATUS.NEW_LEAD]: 'Novo Lead',
  [LEAD_STATUS.CONTACTED]: 'Contatado',
  [LEAD_STATUS.AWAITING_PAYMENT]: 'Aguardando Pagamento',
  [LEAD_STATUS.PAID]: 'Pago',
  [LEAD_STATUS.DELIVERY_PENDING]: 'Entrega Pendente',
  [LEAD_STATUS.DELIVERED]: 'Entregue',
  [LEAD_STATUS.SUBSCRIPTION_ACTIVE]: 'Assinatura Ativa',
  [LEAD_STATUS.INACTIVE]: 'Inativo',
  [LEAD_STATUS.VIP]: 'VIP',
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  AWAITING_PAYMENT: 'awaiting_payment',
  PAID: 'paid',
  IN_PROGRESS: 'in_progress',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [ORDER_STATUS.PENDING]: 'Pendente',
  [ORDER_STATUS.AWAITING_PAYMENT]: 'Aguardando Pagamento',
  [ORDER_STATUS.PAID]: 'Pago',
  [ORDER_STATUS.IN_PROGRESS]: 'Em Andamento',
  [ORDER_STATUS.DELIVERED]: 'Entregue',
  [ORDER_STATUS.CANCELLED]: 'Cancelado',
};

// Subscription Status
export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  PAUSED: 'paused',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
} as const;

export type SubscriptionStatus = typeof SUBSCRIPTION_STATUS[keyof typeof SUBSCRIPTION_STATUS];

export const SUBSCRIPTION_STATUS_LABELS: Record<SubscriptionStatus, string> = {
  [SUBSCRIPTION_STATUS.ACTIVE]: 'Ativo',
  [SUBSCRIPTION_STATUS.PAUSED]: 'Pausado',
  [SUBSCRIPTION_STATUS.CANCELLED]: 'Cancelado',
  [SUBSCRIPTION_STATUS.EXPIRED]: 'Expirado',
};

// Reading Status
export const READING_STATUS = {
  PENDING: 'pending',
  GENERATING: 'generating',
  GENERATED: 'generated',
  REVIEWED: 'reviewed',
  DELIVERED: 'delivered',
} as const;

export type ReadingStatus = typeof READING_STATUS[keyof typeof READING_STATUS];

export const READING_STATUS_LABELS: Record<ReadingStatus, string> = {
  [READING_STATUS.PENDING]: 'Pendente',
  [READING_STATUS.GENERATING]: 'Gerando',
  [READING_STATUS.GENERATED]: 'Gerado',
  [READING_STATUS.REVIEWED]: 'Revisado',
  [READING_STATUS.DELIVERED]: 'Entregue',
};

// Task Status
export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export type TaskStatus = typeof TASK_STATUS[keyof typeof TASK_STATUS];

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  [TASK_STATUS.PENDING]: 'Pendente',
  [TASK_STATUS.IN_PROGRESS]: 'Em Andamento',
  [TASK_STATUS.COMPLETED]: 'Concluído',
  [TASK_STATUS.CANCELLED]: 'Cancelado',
};

// Task Priority
export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
} as const;

export type TaskPriority = typeof TASK_PRIORITY[keyof typeof TASK_PRIORITY];

export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
  [TASK_PRIORITY.LOW]: 'Baixa',
  [TASK_PRIORITY.MEDIUM]: 'Média',
  [TASK_PRIORITY.HIGH]: 'Alta',
  [TASK_PRIORITY.URGENT]: 'Urgente',
};

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  REFUNDED: 'refunded',
} as const;

export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS];

// Reading Types
export const READING_TYPES = {
  SINGLE_QUESTION: 'single_question',
  LOVE: 'love',
  COMPATIBILITY: 'compatibility',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  VIP: 'vip',
} as const;

export type ReadingType = typeof READING_TYPES[keyof typeof READING_TYPES];

export const READING_TYPE_LABELS: Record<ReadingType, string> = {
  [READING_TYPES.SINGLE_QUESTION]: 'Pergunta Única',
  [READING_TYPES.LOVE]: 'Leitura de Amor',
  [READING_TYPES.COMPATIBILITY]: 'Compatibilidade',
  [READING_TYPES.WEEKLY]: 'Orientação Semanal',
  [READING_TYPES.MONTHLY]: 'Plano Mensal',
  [READING_TYPES.VIP]: 'Plano VIP',
};

// Common Tags
export const CUSTOMER_TAGS = [
  'hot_lead',
  'vip',
  'high_value',
  'regular',
  'at_risk',
  'returning',
  'first_time',
  'interested_monthly',
  'interested_vip',
] as const;

export type CustomerTag = typeof CUSTOMER_TAGS[number];
