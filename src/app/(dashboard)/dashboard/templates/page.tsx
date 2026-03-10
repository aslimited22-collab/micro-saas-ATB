import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getTemplates } from '@/lib/actions/templates';
import { EmptyState } from '@/components/shared/empty-state';
import { MessageSquare, Plus } from 'lucide-react';
import Link from 'next/link';

export default async function TemplatesPage() {
  const templates = await getTemplates();

  const groupedTemplates = templates?.reduce((acc: any, template: any) => {
    if (!acc[template.category]) {
      acc[template.category] = [];
    }
    acc[template.category].push(template);
    return acc;
  }, {});

  return (
    <div className="flex flex-col">
      <Header 
        title="Templates de Mensagem" 
        description="Modelos para WhatsApp e comunicação"
        action={
          <Button asChild>
            <Link href="/dashboard/templates/new">
              <Plus className="mr-2 h-4 w-4" />
              Novo Template
            </Link>
          </Button>
        }
      />
      
      <div className="p-6">
        {templates && templates.length > 0 ? (
          <div className="grid gap-6">
            {Object.entries(groupedTemplates || {}).map(([category, categoryTemplates]: [string, any]) => (
              <Card key={category}>
                <CardHeader>
                  <CardTitle className="capitalize">{category.replace('_', ' ')}</CardTitle>
                  <CardDescription>
                    {categoryTemplates.length} template(s) nesta categoria
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {categoryTemplates.map((template: any) => (
                    <div key={template.id} className="rounded-lg border p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{template.name}</h3>
                          {template.is_active ? (
                            <Badge variant="default">Ativo</Badge>
                          ) : (
                            <Badge variant="secondary">Inativo</Badge>
                          )}
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/templates/${template.id}`}>
                            Editar
                          </Link>
                        </Button>
                      </div>
                      
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {template.body}
                      </p>
                      
                      {template.variables && template.variables.length > 0 && (
                        <div className="flex gap-1 flex-wrap">
                          {template.variables.map((variable: string) => (
                            <Badge key={variable} variant="outline" className="text-xs">
                              {`{{${variable}}}`}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12">
              <EmptyState
                icon={MessageSquare}
                title="Nenhum template encontrado"
                description="Crie templates reutilizáveis para suas mensagens do WhatsApp"
                action={
                  <Button asChild>
                    <Link href="/dashboard/templates/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Criar Primeiro Template
                    </Link>
                  </Button>
                }
              />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
