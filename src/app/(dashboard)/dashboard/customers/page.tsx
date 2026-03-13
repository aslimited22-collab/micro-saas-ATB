import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getCustomers } from '@/lib/actions/customers';
import { EmptyState } from '@/components/shared/empty-state';
import { StatusBadge } from '@/components/shared/status-badge';
import { formatDate, formatWhatsAppNumber } from '@/lib/utils';
import { Plus, Users } from 'lucide-react';
import Link from 'next/link';

export default async function CustomersPage() {
  const customers = await getCustomers();

  return (
    <div className="flex flex-col">
      <Header 
        title="Clientes" 
        description="Gerencie sua base de clientes e leads"
        action={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Novo Cliente
          </Button>
        }
      />
      
      <div className="p-6">
        {customers && customers.length > 0 ? (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>WhatsApp</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Tags</TableHead>
                    <TableHead>Operador</TableHead>
                    <TableHead>Último Contato</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer: any) => (
                    <TableRow key={customer.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">
                        <Link 
                          href={`/dashboard/customers/${customer.id}`}
                          className="hover:text-primary hover:underline"
                        >
                          {customer.full_name}
                        </Link>
                        {customer.is_vip && (
                          <Badge variant="default" className="ml-2">VIP</Badge>
                        )}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {formatWhatsAppNumber(customer.whatsapp_number)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={customer.status} type="lead" />
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {customer.tags?.slice(0, 2).map((tag: string) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {customer.tags?.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{customer.tags.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {customer.assigned_operator?.full_name || '-'}
                      </TableCell>
                      <TableCell className="text-sm">
                        {customer.last_contact_date 
                          ? formatDate(customer.last_contact_date)
                          : '-'
                        }
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/customers/${customer.id}`}>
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
            icon={Users}
            title="Nenhum cliente cadastrado"
            description="Comece adicionando seu primeiro cliente ao sistema"
            action={
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Adicionar Cliente
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}
