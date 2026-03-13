'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getReadings() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('readings')
    .select(`
      *,
      customer:customers(id, full_name, whatsapp_number),
      order:orders(id, product:products(name)),
      assigned_operator:admin_profiles(id, full_name)
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getReading(id: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('readings')
    .select(`
      *,
      customer:customers(id, full_name, whatsapp_number, birth_date),
      order:orders(id, product:products(name)),
      assigned_operator:admin_profiles(id, full_name)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createReading(formData: FormData) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  const readingData = {
    customer_id: formData.get('customer_id') as string,
    order_id: formData.get('order_id') as string | null,
    reading_type: formData.get('reading_type') as string,
    question: formData.get('question') as string,
    mood_context: formData.get('mood_context') as string,
    assigned_operator_id: user?.id,
    status: 'pending',
  };

  const { data, error } = await supabase
    .from('readings')
    .insert(readingData as any)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/readings');
  return data;
}

export async function updateReading(id: string, updates: any) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('readings')
    // @ts-ignore - Supabase type inference issue
    .update(updates)
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/readings');
  revalidatePath(`/dashboard/readings/${id}`);
}

export async function markReadingDelivered(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('readings')
    // @ts-ignore - Supabase type inference issue
    .update({ 
      status: 'delivered',
      sent_via_whatsapp: true,
      sent_date: new Date().toISOString()
    })
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/readings');
  revalidatePath(`/dashboard/readings/${id}`);
}

export async function generateAIReading(params: {
  customerName: string;
  question: string;
  readingType: string;
  moodContext?: string;
}) {
  // This is a placeholder for AI integration
  // In production, you would call OpenAI/Anthropic API here
  
  const { customerName, question, readingType, moodContext } = params;
  
  // Simulated AI response (replace with actual API call)
  const prompt = `
Você é uma tarologa espiritual experiente e compassiva.

Cliente: ${customerName}
Tipo de leitura: ${readingType}
Pergunta: ${question}
${moodContext ? `Contexto: ${moodContext}` : ''}

Crie uma leitura de tarot calorosa, espiritual e detalhada. Use uma linguagem acolhedora e empática.
Mantenha um tom premium, mas acessível. Seja específica, mas não fatalista.
Evite conselhos médicos, jurídicos ou financeiros prescritivos.
`;

  // In production, call your AI API:
  // const response = await openai.chat.completions.create({
  //   model: "gpt-4",
  //   messages: [{ role: "user", content: prompt }],
  // });
  // return response.choices[0].message.content;

  // For now, return a template
  return `Olá ${customerName}! 💜

Obrigada por confiar nas mensagens das cartas para iluminar seu caminho.

**Sua Pergunta:** ${question}

**Leitura:**

As cartas revelam um momento de transformação profunda em sua jornada. 
[Aqui o operador deve adicionar a interpretação completa das cartas...]

Lembre-se: as cartas não determinam seu destino, mas iluminam possibilidades. 
O poder de escolha sempre permanece com você.

Com carinho e luz,
ATB Tarot 🔮✨`;
}
