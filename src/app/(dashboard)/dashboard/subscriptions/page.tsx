import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getSubscriptions } from '@/lib/actions/subscriptions';
import { StatusBadge } from '@/components/shared/status-badge';
import { EmptyState } from '@/components/shared/empty-state';
import { Calendar, Plus } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default async function SubscriptionsPage() {
  const subscriptions = await getSubscriptions();

  return (
    <div className="flex flex-col">
      <Header 
        title="Assinaturas" 
        description="Gerenciar planos mensais e VIP"
        action={
          <Button asChild>
            <Link href="/dashboard/subscriptions/new">
              <Plus className="mr-2 h-4 w-4" />
              Nova Assinatura
            </Link>
          </Button>
        }
      />
      
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle>Todas as Assinaturas</CardTitle>
          </CardHeader>
          <CardContent>
            {subscriptions && subscriptions.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Plano</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Renovação</TableHead>
                    <TableHead>Operador</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subscriptions.map((subscription: any) => (
                    <TableRow key={subscription.id}>
                      <TableCell className="font-medium">
                        {subscription.customer?.full_name}
                      </TableCell>
                      <TableCell>{subscription.product?.name}</TableCell>
                      <TableCell>{formatCurrency(subscription.product?.price || 0)}</TableCell>
                      <TableCell>
                        <StatusBadge status={subscription.status} type="subscription" />
                      </TableCell>
                      <TableCell>{formatDate(subscription.renewal_date)}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {subscription.assigned_operator?.full_name || '-'}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/subscriptions/${subscription.id}`}>
                            Ver
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <EmptyState
                icon={Calendar}
                title="Nenhuma assinatura encontrada"
                description="Comece criando sua primeira assinatura de cliente"
                action={
                  <Button asChild>
                    <Link href="/dashboard/subscriptions/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Nova Assinatura
                    </Link>
                  </Button>
                }
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
