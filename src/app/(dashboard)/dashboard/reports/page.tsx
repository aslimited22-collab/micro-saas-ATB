import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  getDashboardStats, 
  getSubscriptionStats, 
  getTopProducts, 
  getOperatorProductivity,
  getCustomerChurnAnalysis 
} from '@/lib/services/analytics.service';
import { formatCurrency } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, Users, AlertTriangle } from 'lucide-react';

export default async function ReportsPage() {
  const stats = await getDashboardStats();
  const subscriptionStats = await getSubscriptionStats();
  const topProducts = await getTopProducts(5);
  const operatorStats = await getOperatorProductivity();
  const churnAnalysis = await getCustomerChurnAnalysis();

  return (
    <div className="flex flex-col">
      <Header 
        title="Relatórios" 
        description="Análises e métricas operacionais"
      />
      
      <div className="p-6 space-y-6">
        {/* Summary Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Receita Mensal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.monthlyRevenue)}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Clientes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCustomers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Assinaturas Ativas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeSubscriptions}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Novos Leads (7d)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.newLeads}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Top Products */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                <CardTitle>Produtos Mais Vendidos</CardTitle>
              </div>
              <CardDescription>Top 5 produtos por volume de vendas</CardDescription>
            </CardHeader>
            <CardContent>
              {topProducts && topProducts.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produto</TableHead>
                      <TableHead className="text-right">Vendas</TableHead>
                      <TableHead className="text-right">Receita</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topProducts.map((product: any, index: number) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell className="text-right">{product.count}</TableCell>
                        <TableCell className="text-right">{formatCurrency(product.revenue)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-sm text-muted-foreground">Nenhum dado disponível</p>
              )}
            </CardContent>
          </Card>

          {/* Subscription Stats */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                <CardTitle>Status de Assinaturas</CardTitle>
              </div>
              <CardDescription>Distribuição por status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(subscriptionStats || {}).map(([status, count]: [string, any]) => (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="capitalize">
                      {status}
                    </Badge>
                  </div>
                  <span className="text-2xl font-bold">{count}</span>
                </div>
              ))}
              {Object.keys(subscriptionStats || {}).length === 0 && (
                <p className="text-sm text-muted-foreground">Nenhuma assinatura encontrada</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Operator Productivity */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <CardTitle>Produtividade dos Operadores</CardTitle>
            </div>
            <CardDescription>Performance da equipe</CardDescription>
          </CardHeader>
          <CardContent>
            {operatorStats && operatorStats.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Operador</TableHead>
                    <TableHead>Função</TableHead>
                    <TableHead className="text-right">Clientes</TableHead>
                    <TableHead className="text-right">Pedidos</TableHead>
                    <TableHead className="text-right">Leituras</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {operatorStats.map((stat: any, index: number) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{stat.operator}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {stat.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">{stat.customersAssigned}</TableCell>
                      <TableCell className="text-right">{stat.ordersCompleted}</TableCell>
                      <TableCell className="text-right">{stat.readingsDelivered}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhum operador encontrado</p>
            )}
          </CardContent>
        </Card>

        {/* Churn Analysis */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              <CardTitle>Análise de Churn</CardTitle>
            </div>
            <CardDescription>Clientes em risco de inatividade</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Taxa de Churn Estimada</p>
                <p className="text-3xl font-bold">{churnAnalysis.churnRate}%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Clientes em Risco</p>
                <p className="text-3xl font-bold">{churnAnalysis.inactiveCount}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Clientes sem contato nos últimos 30 dias. Considere criar tarefas de reativação.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
