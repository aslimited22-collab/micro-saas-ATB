import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { createClient } from '@/lib/supabase/server';
import { formatDate, formatWhatsAppNumber } from '@/lib/utils';
import { StatusBadge } from '@/components/shared/status-badge';
import { Edit, Mail, Phone, Calendar, Tag, User } from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: {
    id: string;
  };
}

export default async function CustomerDetailPage({ params }: PageProps) {
  const supabase = await createClient();

  // Fetch customer data
  const { data: customer, error } = await supabase
    .from('customers')
    .select(`
      *,
      assigned_operator:admin_profiles(full_name, email)
    `)
    .eq('id', params.id)
    .single();

  if (error || !customer) {
    notFound();
  }

  // Use any to bypass TypeScript issues with Supabase complex queries
  const customerData = customer as any;

  // Fetch customer orders
  const { data: orders } = await supabase
    .from('orders')
    .select(`
      *,
      product:products(name, price)
    `)
    .eq('customer_id', params.id)
    .order('created_at', { ascending: false });

  // Fetch customer notes
  const { data: notes } = await supabase
    .from('notes')
    .select(`
      *,
      created_by:admin_profiles(full_name)
    `)
    .eq('customer_id', params.id)
    .order('created_at', { ascending: false });

  return (
    <div className="flex flex-col">
      <Header 
        title={customerData.full_name}
        description={`Cliente desde ${formatDate(customerData.created_at)}`}
        action={
          <Button asChild>
            <Link href={`/dashboard/customers/${params.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Editar
            </Link>
          </Button>
        }
      />

      <div className="p-6 space-y-6">
        {/* Customer Info Card */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Informações do Cliente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Nome Completo</p>
                  <p className="font-medium">{customerData.full_name}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">WhatsApp</p>
                  <p className="font-medium font-mono">{formatWhatsAppNumber(customerData.whatsapp_number)}</p>
                </div>
              </div>

              {customerData.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{customerData.email}</p>
                  </div>
                </div>
              )}

              {customerData.birth_date && (
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Data de Nascimento</p>
                    <p className="font-medium">{formatDate(customerData.birth_date)}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Status e Classificação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Status</p>
                <StatusBadge status={customerData.status} type="lead" />
              </div>

              {customerData.tags && customerData.tags.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {customerData.tags.map((tag: string) => (
                      <Badge key={tag} variant="outline">
                        <Tag className="mr-1 h-3 w-3" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {customerData.is_vip && (
                <div>
                  <Badge variant="default" className="text-sm">⭐ Cliente VIP</Badge>
                </div>
              )}

              {customerData.assigned_operator && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Operador Responsável</p>
                  <p className="font-medium">{customerData.assigned_operator.full_name}</p>
                </div>
              )}

              {customerData.source && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Origem</p>
                  <p className="font-medium">{customerData.source}</p>
                </div>
              )}

              {customerData.last_contact_date && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Último Contato</p>
                  <p className="font-medium">{formatDate(customerData.last_contact_date)}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tabs for Orders, Notes, etc */}
        <Tabs defaultValue="orders" className="w-full">
          <TabsList>
            <TabsTrigger value="orders">Pedidos ({orders?.length || 0})</TabsTrigger>
            <TabsTrigger value="notes">Notas ({notes?.length || 0})</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            {orders && orders.length > 0 ? (
              <div className="space-y-3">
                {orders.map((order: any) => (
                  <Card key={order.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <p className="font-medium">{order.product?.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(order.order_date)}
                          </p>
                        </div>
                        <div className="text-right space-y-1">
                          <p className="font-semibold">R$ {order.amount?.toFixed(2)}</p>
                          <StatusBadge status={order.status} type="order" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  Nenhum pedido encontrado
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="notes" className="space-y-4">
            {notes && notes.length > 0 ? (
              <div className="space-y-3">
                {notes.map((note: any) => (
                  <Card key={note.id}>
                    <CardContent className="pt-6">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <p className="text-sm font-medium">{note.created_by?.full_name}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(note.created_at)}
                          </p>
                        </div>
                        <p className="text-sm">{note.content}</p>
                        {note.is_important && (
                          <Badge variant="destructive" className="text-xs">Importante</Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  Nenhuma nota encontrada
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
