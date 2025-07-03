import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';

// Mock user data
const mockUser = {
  username: 'developer_elite',
  avatar_url: 'https://github.com/github.png',
  current_streak: 15
};

const navigation = [
  {
    name: 'Feed',
    href: '/',
    icon: '🏠',
    description: 'Inicio'
  },
  {
    name: 'Diario',
    href: '/journal',
    icon: '📔',
    description: 'Tu diario del 1%'
  },
  {
    name: 'Metas',
    href: '/goals',
    icon: '🎯',
    description: 'Tus objetivos'
  },
  {
    name: 'Perfil',
    href: '/profile',
    icon: '👤',
    description: 'Tu perfil'
  }
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-background via-background to-muted/10 border-r border-primary/10 flex flex-col">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-primary/10">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
            1% Club
          </h1>
          <p className="text-xs text-muted-foreground">
            Mejora continua diaria
          </p>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4">
        <Card className="p-4 bg-gradient-to-br from-primary/5 to-orange-500/5 border-primary/10">
          <div className="flex items-center space-x-3">
            <Avatar className="w-10 h-10 border-2 border-primary/20">
              <img 
                src={mockUser.avatar_url} 
                alt={mockUser.username}
                className="w-full h-full object-cover"
              />
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                @{mockUser.username}
              </p>
              <div className="flex items-center space-x-1">
                <span className="text-xs text-muted-foreground">Racha:</span>
                <span className="text-xs font-semibold text-primary">
                  {mockUser.current_streak} 🔥
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={`group block p-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-primary to-orange-500 text-primary-foreground shadow-lg shadow-primary/20'
                  : 'hover:bg-muted/20 text-muted-foreground hover:text-foreground'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-xl">{item.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm font-medium ${isActive ? 'text-primary-foreground' : ''}`}>
                    {item.name}
                  </p>
                  <p className={`text-xs ${isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {item.description}
                  </p>
                </div>
              </div>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-primary/10">
        <div className="space-y-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full border-primary/20 hover:border-primary text-xs"
          >
            Conectar Supabase
          </Button>
          
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              v1.0.0 • 1% Club
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;