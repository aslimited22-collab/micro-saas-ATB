'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getTemplates() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('message_templates')
    .select('*')
    .order('category', { ascending: true });

  if (error) throw error;
  return data;
}

export async function getTemplate(id: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('message_templates')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createTemplate(formData: FormData) {
  const supabase = await createClient();
  
  const variables = formData.get('variables') as string;
  const variablesArray = variables ? variables.split(',').map(v => v.trim()) : [];

  const templateData = {
    name: formData.get('name') as string,
    category: formData.get('category') as string,
    subject: formData.get('subject') as string,
    body: formData.get('body') as string,
    variables: variablesArray,
    is_active: formData.get('is_active') === 'true',
  };

  const { data, error } = await supabase
    .from('message_templates')
    .insert(templateData as any)
    .select()
    .single();

  if (error) throw error;
  
  revalidatePath('/dashboard/templates');
  return data;
}

export async function updateTemplate(id: string, formData: FormData) {
  const supabase = await createClient();
  
  const variables = formData.get('variables') as string;
  const variablesArray = variables ? variables.split(',').map(v => v.trim()) : [];

  const updates = {
    name: formData.get('name') as string,
    category: formData.get('category') as string,
    subject: formData.get('subject') as string,
    body: formData.get('body') as string,
    variables: variablesArray,
    is_active: formData.get('is_active') === 'true',
  };

  const { error } = await supabase
    .from('message_templates')
    // @ts-ignore
    .update(updates)
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/templates');
}

export async function deleteTemplate(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('message_templates')
    .delete()
    .eq('id', id);

  if (error) throw error;
  
  revalidatePath('/dashboard/templates');
}

export async function renderTemplate(templateBody: string, variables: Record<string, string>) {
  let rendered = templateBody;
  
  for (const [key, value] of Object.entries(variables)) {
    const placeholder = `{{${key}}}`;
    rendered = rendered.replace(new RegExp(placeholder, 'g'), value);
  }
  
  return rendered;
}
