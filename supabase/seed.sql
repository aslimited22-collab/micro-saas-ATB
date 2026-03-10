-- ATB Tarot Operations System - Seed Data
-- This file contains initial data for products and message templates

-- ==========================================
-- PRODUCTS SEED DATA
-- ==========================================

INSERT INTO products (name, description, price, questions_allowed, delivery_deadline_hours, is_active, is_subscription, billing_cycle)
VALUES
  (
    'Pergunta Única',
    'Uma pergunta de tarot com resposta aprofundada e detalhada',
    15.00,
    1,
    24,
    true,
    false,
    NULL
  ),
  (
    'Leitura de Amor',
    'Leitura completa sobre amor e relacionamentos',
    35.00,
    1,
    48,
    true,
    false,
    NULL
  ),
  (
    'Leitura de Compatibilidade',
    'Análise de compatibilidade entre duas pessoas',
    45.00,
    1,
    48,
    true,
    false,
    NULL
  ),
  (
    'Orientação Semanal',
    'Previsão de tarot para a semana que vem',
    25.00,
    1,
    24,
    true,
    false,
    NULL
  ),
  (
    'Plano Mensal',
    'Perguntas ilimitadas + leitura semanal durante o mês',
    99.00,
    NULL,
    NULL,
    true,
    true,
    'monthly'
  ),
  (
    'Plano VIP Espiritual',
    'Orientação espiritual premium + suporte prioritário',
    299.00,
    NULL,
    NULL,
    true,
    true,
    'monthly'
  )
ON CONFLICT DO NOTHING;

-- ==========================================
-- MESSAGE TEMPLATES SEED DATA
-- ==========================================

INSERT INTO message_templates (name, category, body, variables, is_active)
VALUES
  (
    'Primeiro Contato',
    'first_contact',
    'Olá {{customer_name}}! 💜 Bem-vindo(a) à ATB Tarot. Como posso iluminar seu caminho hoje?',
    ARRAY['customer_name'],
    true
  ),
  (
    'Confirmação de Pagamento',
    'payment_confirmation',
    'Olá {{customer_name}}! ✨ Seu pagamento de {{product_name}} foi confirmado. Estou preparando sua leitura com muito carinho.',
    ARRAY['customer_name', 'product_name'],
    true
  ),
  (
    'Leitura Pronta',
    'delivery_ready',
    'Sua leitura está pronta! 🔮 {{customer_name}}, confira abaixo a mensagem que as cartas têm para você...',
    ARRAY['customer_name'],
    true
  ),
  (
    'Renovação de Assinatura',
    'subscription_renewal',
    'Olá {{customer_name}}! 💫 Seu plano {{plan_name}} renova em 3 dias. Deseja continuar recebendo orientação espiritual?',
    ARRAY['customer_name', 'plan_name'],
    true
  ),
  (
    'Acompanhamento de Pagamento',
    'payment_follow_up',
    'Olá {{customer_name}}! Vi que você tem interesse em {{product_name}}. Posso ajudar com alguma dúvida?',
    ARRAY['customer_name', 'product_name'],
    true
  ),
  (
    'Convite VIP',
    'vip_invitation',
    '✨ {{customer_name}}, você foi selecionado(a) para nosso Plano VIP Espiritual! Orientação premium com prioridade absoluta. Interessado(a)?',
    ARRAY['customer_name'],
    true
  ),
  (
    'Reativação',
    'reactivation',
    'Olá {{customer_name}}! 🌙 Sentimos sua falta. As cartas têm mensagens especiais esperando por você. Que tal uma nova leitura?',
    ARRAY['customer_name'],
    true
  )
ON CONFLICT DO NOTHING;
