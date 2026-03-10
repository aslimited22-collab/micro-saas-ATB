import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getTasks } from '@/lib/actions/tasks';
import { EmptyState } from '@/components/shared/empty-state';
import { CheckSquare, Plus } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { TASK_STATUS_LABELS, TASK_PRIORITY_LABELS } from '@/lib/constants/enums';
import Link from 'next/link';

export default async function TasksPage() {
  const tasks = await getTasks();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'destructive';
      case 'high': return 'default';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <div className="flex flex-col">
      <Header 
        title="Tarefas" 
        description="Gerenciar follow-ups e pendências"
        action={
          <Button asChild>
            <Link href="/dashboard/tasks/new">
              <Plus className="mr-2 h-4 w-4" />
              Nova Tarefa
            </Link>
          </Button>
        }
      />
      
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle>Todas as Tarefas</CardTitle>
          </CardHeader>
          <CardContent>
            {tasks && tasks.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tarefa</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Prioridade</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Vencimento</TableHead>
                    <TableHead>Responsável</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tasks.map((task: any) => (
                    <TableRow key={task.id}>
                      <TableCell className="font-medium">
                        {task.title}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {task.customer?.full_name || '-'}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{task.task_type}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPriorityColor(task.priority) as any}>
                          {TASK_PRIORITY_LABELS[task.priority as keyof typeof TASK_PRIORITY_LABELS]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge>
                          {TASK_STATUS_LABELS[task.status as keyof typeof TASK_STATUS_LABELS]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {task.due_date ? formatDate(task.due_date) : '-'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {task.assigned_to?.full_name || '-'}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/tasks/${task.id}`}>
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
                icon={CheckSquare}
                title="Nenhuma tarefa encontrada"
                description="Crie tarefas para acompanhar pendências e follow-ups"
                action={
                  <Button asChild>
                    <Link href="/dashboard/tasks/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Criar Primeira Tarefa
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
