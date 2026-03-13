import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getProducts } from '@/lib/actions/products';
import { EmptyState } from '@/components/shared/empty-state';
import { formatCurrency } from '@/lib/utils';
import { Plus, Package, Clock, MessageSquare } from 'lucide-react';

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="flex flex-col">
      <Header 
        title="Produtos" 
        description="Gerencie seu catálogo de produtos e serviços"
        action={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Novo Produto
          </Button>
        }
      />
      
      <div className="p-6">
        {products && products.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product: any) => (
              <Card key={product.id} className="card-hover">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl">{product.name}</CardTitle>
                      <CardDescription className="mt-2">
                        {product.description || 'Sem descrição'}
                      </CardDescription>
                    </div>
                    <Badge variant={product.is_active ? 'default' : 'secondary'}>
                      {product.is_active ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-3xl font-bold text-primary">
                    {formatCurrency(product.price)}
                    {product.is_subscription && (
                      <span className="text-sm font-normal text-muted-foreground">
                        /{product.billing_cycle || 'mês'}
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    {product.delivery_deadline_hours && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Entrega em {product.delivery_deadline_hours}h</span>
                      </div>
                    )}
                    
                    {product.questions_allowed && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MessageSquare className="h-4 w-4" />
                        <span>
                          {product.questions_allowed === 999 
                            ? 'Perguntas ilimitadas'
                            : `${product.questions_allowed} pergunta(s)`
                          }
                        </span>
                      </div>
                    )}
                    
                    {product.is_subscription && (
                      <Badge variant="outline" className="mt-2">
                        Assinatura
                      </Badge>
                    )}
                  </div>
                  
                  <div className="pt-4">
                    <Button variant="outline" className="w-full" size="sm">
                      Editar Produto
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Package}
            title="Nenhum produto cadastrado"
            description="Adicione produtos ao seu catálogo para começar a vender"
            action={
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Adicionar Produto
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}
