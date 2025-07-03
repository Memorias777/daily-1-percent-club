import React from 'react';
import { Card } from '@/components/ui/card';

interface StreakDisplayProps {
  currentStreak: number;
  longestStreak: number;
  size?: 'sm' | 'md' | 'lg';
  showAnimation?: boolean;
}

const StreakDisplay: React.FC<StreakDisplayProps> = ({ 
  currentStreak, 
  longestStreak, 
  size = 'md',
  showAnimation = true 
}) => {
  const sizeClasses = {
    sm: { icon: 'text-2xl', number: 'text-xl', container: 'p-4' },
    md: { icon: 'text-4xl', number: 'text-3xl', container: 'p-6' },
    lg: { icon: 'text-6xl', number: 'text-5xl', container: 'p-8' }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className={`${sizeClasses[size].container} bg-gradient-to-br from-primary/10 to-orange-500/10 border-primary/20 motivational-card`}>
        <div className="text-center space-y-2">
          <div className={`${sizeClasses[size].icon} ${showAnimation ? 'animate-fire-pulse' : ''}`}>
            🔥
          </div>
          <div className={`${sizeClasses[size].number} font-bold text-primary`}>
            {currentStreak}
          </div>
          <p className="text-sm text-muted-foreground">Racha Actual</p>
          {currentStreak > 0 && (
            <p className="text-xs text-primary/80">
              ¡Sigue así! 💪
            </p>
          )}
        </div>
      </Card>

      <Card className={`${sizeClasses[size].container} bg-gradient-to-br from-warning/10 to-yellow-500/10 border-warning/20 motivational-card`}>
        <div className="text-center space-y-2">
          <div className={sizeClasses[size].icon}>🏆</div>
          <div className={`${sizeClasses[size].number} font-bold text-warning`}>
            {longestStreak}
          </div>
          <p className="text-sm text-muted-foreground">Racha Máxima</p>
          {currentStreak === longestStreak && longestStreak > 0 && (
            <p className="text-xs text-warning/80">
              ¡Nuevo récord! 🎉
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default StreakDisplay;