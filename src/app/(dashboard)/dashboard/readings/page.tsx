import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getReadings } from '@/lib/actions/readings';
import { EmptyState } from '@/components/shared/empty-state';
import { BookOpen, Plus, Sparkles } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';
import { READING_STATUS_LABELS } from '@/lib/constants/enums';
import Link from 'next/link';

export default async function ReadingsPage() {
  const readings = await getReadings();

  return (
    <div className="flex flex-col">
      <Header 
        title="Leituras" 
        description="Gerenciar entregas de tarot"
        action={
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/dashboard/readings/generate">
                <Sparkles className="mr-2 h-4 w-4" />
                Gerar com IA
              </Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/readings/new">
                <Plus className="mr-2 h-4 w-4" />
                Nova Leitura
              </Link>
            </Button>
          </div>
        }
      />
      
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle>Todas as Leituras</CardTitle>
          </CardHeader>
          <CardContent>
            {readings && readings.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Pergunta</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Operador</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {readings.map((reading: any) => (
                    <TableRow key={reading.id}>
                      <TableCell className="font-medium">
                        {reading.customer?.full_name}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{reading.reading_type}</Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {reading.question || '-'}
                      </TableCell>
                      <TableCell>
                        <Badge>{READING_STATUS_LABELS[reading.status as keyof typeof READING_STATUS_LABELS]}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {reading.assigned_operator?.full_name || '-'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDateTime(reading.created_at)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/readings/${reading.id}`}>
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
                icon={BookOpen}
                title="Nenhuma leitura encontrada"
                description="Comece criando uma nova leitura ou gerando com IA"
                action={
                  <div className="flex gap-2">
                    <Button variant="outline" asChild>
                      <Link href="/dashboard/readings/generate">
                        <Sparkles className="mr-2 h-4 w-4" />
                        Gerar com IA
                      </Link>
                    </Button>
                    <Button asChild>
                      <Link href="/dashboard/readings/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Nova Leitura
                      </Link>
                    </Button>
                  </div>
                }
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
