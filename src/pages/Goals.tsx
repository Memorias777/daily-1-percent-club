import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

interface Goal {
  id: string;
  title: string;
  description?: string;
  due_date?: string;
  is_completed: boolean;
  created_at: string;
}

// Mock data - será reemplazado con Supabase
const mockGoals: Goal[] = [
  {
    id: '1',
    title: 'Completar curso de TypeScript',
    description: 'Finalizar el curso avanzado de TypeScript en 30 días',
    due_date: '2024-02-01',
    is_completed: false,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    title: 'Ejercicio diario por 21 días',
    description: 'Crear el hábito de ejercitarme al menos 30 minutos cada día',
    due_date: '2024-01-25',
    is_completed: false,
    created_at: '2024-01-04T00:00:00Z'
  },
  {
    id: '3',
    title: 'Leer 2 libros de desarrollo personal',
    description: '',
    is_completed: true,
    created_at: '2023-12-15T00:00:00Z'
  }
];

const Goals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    due_date: ''
  });

  const activeGoals = goals.filter(goal => !goal.is_completed);
  const completedGoals = goals.filter(goal => goal.is_completed);

  const handleCreateGoal = () => {
    if (newGoal.title.trim()) {
      const goal: Goal = {
        id: Date.now().toString(),
        title: newGoal.title,
        description: newGoal.description,
        due_date: newGoal.due_date || undefined,
        is_completed: false,
        created_at: new Date().toISOString()
      };
      
      setGoals([goal, ...goals]);
      setNewGoal({ title: '', description: '', due_date: '' });
      setIsDialogOpen(false);
    }
  };

  const handleToggleGoal = (goalId: string) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, is_completed: !goal.is_completed }
        : goal
    ));
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getDaysUntilDue = (dateString?: string) => {
    if (!dateString) return null;
    const today = new Date();
    const dueDate = new Date(dateString);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const GoalCard: React.FC<{ goal: Goal }> = ({ goal }) => {
    const daysUntilDue = getDaysUntilDue(goal.due_date);
    
    return (
      <Card className={`p-6 transition-all duration-300 ${
        goal.is_completed 
          ? 'bg-gradient-to-br from-success/10 to-green-500/5 border-success/20 opacity-75' 
          : 'bg-gradient-to-br from-card to-muted/10 border-primary/10 hover:border-primary/20'
      }`}>
        <div className="flex items-start space-x-4">
          <Checkbox
            checked={goal.is_completed}
            onCheckedChange={() => handleToggleGoal(goal.id)}
            className="mt-1 data-[state=checked]:bg-success data-[state=checked]:border-success"
          />
          
          <div className="flex-1 space-y-2">
            <h3 className={`font-semibold ${
              goal.is_completed ? 'line-through text-muted-foreground' : 'text-foreground'
            }`}>
              {goal.title}
            </h3>
            
            {goal.description && (
              <p className={`text-sm ${
                goal.is_completed ? 'text-muted-foreground' : 'text-muted-foreground'
              }`}>
                {goal.description}
              </p>
            )}
            
            <div className="flex items-center space-x-2">
              {goal.due_date && (
                <Badge 
                  variant={
                    goal.is_completed ? 'secondary' :
                    daysUntilDue !== null && daysUntilDue < 0 ? 'destructive' :
                    daysUntilDue !== null && daysUntilDue <= 7 ? 'default' :
                    'secondary'
                  }
                  className={
                    !goal.is_completed && daysUntilDue !== null && daysUntilDue <= 7 
                      ? 'bg-warning/20 text-warning border-warning/30' 
                      : ''
                  }
                >
                  {goal.is_completed ? 'Completada' :
                   daysUntilDue !== null && daysUntilDue < 0 ? 'Vencida' :
                   daysUntilDue !== null && daysUntilDue === 0 ? 'Vence hoy' :
                   daysUntilDue !== null && daysUntilDue === 1 ? 'Vence mañana' :
                   daysUntilDue !== null ? `${daysUntilDue} días` :
                   formatDate(goal.due_date)}
                </Badge>
              )}
              
              {goal.is_completed && (
                <Badge className="bg-success/20 text-success border-success/30">
                  ✓ Lograda
                </Badge>
              )}
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteGoal(goal.id)}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            🗑️
          </Button>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6 animate-motivate-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
            Tus Metas
          </h1>
          <p className="text-muted-foreground">
            Define y sigue tus objetivos de mejora continua
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 text-primary-foreground font-semibold">
              + Nueva Meta
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-primary/20">
            <DialogHeader>
              <DialogTitle className="text-primary">Crear Nueva Meta</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  placeholder="¿Qué quieres lograr?"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  className="bg-background/50 border-primary/20 focus:border-primary"
                />
              </div>
              
              <div>
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Detalles adicionales sobre tu meta..."
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  className="bg-background/50 border-primary/20 focus:border-primary"
                />
              </div>
              
              <div>
                <Label htmlFor="due_date">Fecha límite (opcional)</Label>
                <Input
                  id="due_date"
                  type="date"
                  value={newGoal.due_date}
                  onChange={(e) => setNewGoal({ ...newGoal, due_date: e.target.value })}
                  className="bg-background/50 border-primary/20 focus:border-primary"
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                  className="border-primary/20"
                >
                  Cancelar
                </Button>
                <Button 
                  onClick={handleCreateGoal}
                  disabled={!newGoal.title.trim()}
                  className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90"
                >
                  Crear Meta
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-gradient-to-br from-primary/10 to-orange-500/10 border-primary/20">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{activeGoals.length}</div>
            <p className="text-sm text-muted-foreground">Metas Activas</p>
          </div>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-success/10 to-green-500/10 border-success/20">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{completedGoals.length}</div>
            <p className="text-sm text-muted-foreground">Completadas</p>
          </div>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-warning/10 to-yellow-500/10 border-warning/20">
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">
              {Math.round(completedGoals.length / Math.max(goals.length, 1) * 100)}%
            </div>
            <p className="text-sm text-muted-foreground">Tasa de Éxito</p>
          </div>
        </Card>
      </div>

      {/* Active Goals */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
          Metas Activas ({activeGoals.length})
        </h2>
        {activeGoals.length > 0 ? (
          <div className="space-y-4">
            {activeGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center bg-gradient-to-br from-muted/20 to-muted/10 border-primary/10">
            <p className="text-muted-foreground">
              No tienes metas activas. ¡Crea tu primera meta y comienza tu journey de mejora!
            </p>
          </Card>
        )}
      </div>

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Metas Completadas ({completedGoals.length})
          </h2>
          <div className="space-y-4">
            {completedGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Goals;