import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getOrders } from '@/lib/actions/orders';
import { EmptyState } from '@/components/shared/empty-state';
import { StatusBadge } from '@/components/shared/status-badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Plus, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div className="flex flex-col">
      <Header 
        title="Pedidos" 
        description="Gerencie todos os pedidos e vendas"
        action={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Novo Pedido
          </Button>
        }
      />
      
      <div className="p-6">
        {orders && orders.length > 0 ? (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Produto</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Pagamento</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Operador</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order: any) => (
                    <TableRow key={order.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">
                        <Link 
                          href={`/dashboard/customers/${order.customer?.id}`}
                          className="hover:text-primary hover:underline"
                        >
                          {order.customer?.full_name}
                        </Link>
                      </TableCell>
                      <TableCell>{order.product?.name}</TableCell>
                      <TableCell className="font-mono">
                        {formatCurrency(order.amount)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={order.status} type="order" />
                      </TableCell>
                      <TableCell>
                        <Badge variant={order.payment_status === 'paid' ? 'default' : 'secondary'}>
                          {order.payment_status || 'Pendente'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(order.order_date)}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {order.assigned_operator?.full_name || '-'}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/orders/${order.id}`}>
                            Ver Detalhes
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : (
          <EmptyState
            icon={ShoppingCart}
            title="Nenhum pedido registrado"
            description="Crie seu primeiro pedido para começar"
            action={
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Novo Pedido
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}
