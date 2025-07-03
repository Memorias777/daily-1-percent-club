import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import StreakDisplay from '@/components/StreakDisplay';

// Mock data - será reemplazado con Supabase
const mockUser = {
  current_streak: 7,
  longest_streak: 23
};

const Journal: React.FC = () => {
  const [todayEntry, setTodayEntry] = useState('');
  const [hasWrittenToday, setHasWrittenToday] = useState(false);
  const [savedEntry, setSavedEntry] = useState('');

  useEffect(() => {
    // TODO: Verificar si el usuario ya escribió hoy
    // Simulando que no ha escrito hoy
    setHasWrittenToday(false);
  }, []);

  const handleSaveEntry = () => {
    if (todayEntry.trim()) {
      // TODO: Guardar en Supabase y actualizar racha
      console.log('Saving journal entry:', todayEntry);
      setSavedEntry(todayEntry);
      setHasWrittenToday(true);
      // Simular incremento de racha
      mockUser.current_streak += 1;
      if (mockUser.current_streak > mockUser.longest_streak) {
        mockUser.longest_streak = mockUser.current_streak;
      }
    }
  };

  const getTodayDate = () => {
    return new Date().toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6 animate-motivate-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
          Tu Diario del 1%
        </h1>
        <p className="text-muted-foreground capitalize">
          {getTodayDate()}
        </p>
      </div>

      {/* Streak Display */}
      <StreakDisplay 
        currentStreak={mockUser.current_streak}
        longestStreak={mockUser.longest_streak}
        size="md"
        showAnimation={true}
      />

      {/* Journal Entry */}
      <Card className="p-6 bg-gradient-to-br from-card to-muted/20 border-primary/10">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-primary">
              {hasWrittenToday ? 'Tu entrada de hoy' : 'Escribe tu entrada de hoy'}
            </h2>
            {hasWrittenToday && (
              <Badge className="bg-success/20 text-success border-success/30">
                ✓ Completado
              </Badge>
            )}
          </div>

          {hasWrittenToday ? (
            <div className="space-y-4">
              <div className="p-4 bg-background/50 rounded-lg border border-primary/10">
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {savedEntry}
                </p>
              </div>
              <div className="text-center">
                <p className="text-success font-medium">
                  ¡Excelente! Has mantenido tu racha de disciplina 🔥
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Vuelve mañana para continuar tu progreso
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Reflexiona sobre tu día: ¿Qué lograste? ¿Cómo mejoraste? ¿Qué aprendiste?
              </p>
              
              <Textarea
                placeholder="Escribe sobre tus logros del día, desafíos superados, aprendizajes o reflexiones. Cada palabra cuenta para mantener tu disciplina..."
                value={todayEntry}
                onChange={(e) => setTodayEntry(e.target.value)}
                className="min-h-[200px] bg-background/50 border-primary/20 focus:border-primary resize-none"
              />

              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                  {todayEntry.length}/1000 caracteres
                </p>
                
                <Button 
                  onClick={handleSaveEntry}
                  disabled={!todayEntry.trim() || todayEntry.length < 50}
                  className="bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 text-primary-foreground font-semibold px-8 animate-streak-glow"
                >
                  Guardar y Mantener la Racha 🔥
                </Button>
              </div>

              {todayEntry.length > 0 && todayEntry.length < 50 && (
                <p className="text-sm text-warning">
                  Escribe al menos 50 caracteres para guardar tu entrada
                </p>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Motivation Quote */}
      <Card className="p-6 bg-gradient-to-r from-primary/5 to-orange-500/5 border-primary/10">
        <blockquote className="text-center">
          <p className="text-lg font-medium text-foreground mb-2">
            "El éxito es la suma de pequeños esfuerzos repetidos día tras día."
          </p>
          <cite className="text-sm text-muted-foreground">— Robert Collier</cite>
        </blockquote>
      </Card>
    </div>
  );
};

export default Journal;