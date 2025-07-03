import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import StreakDisplay from '@/components/StreakDisplay';
import PostCard from '@/components/PostCard';

// Mock data - será reemplazado con Supabase
const mockUser = {
  id: '1',
  username: 'developer_elite',
  avatar_url: 'https://github.com/github.png',
  full_name: 'Elite Developer',
  bio: 'Desarrollador apasionado por la mejora continua. Cada día es una oportunidad para ser 1% mejor. 🚀',
  current_streak: 15,
  longest_streak: 42,
  github_username: 'developer_elite'
};

const mockUserPosts = [
  {
    id: '1',
    content: 'Acabo de completar mi racha de 15 días programando. Cada línea de código cuenta para ese 1% diario. 🔥',
    created_at: '2024-01-03T10:30:00Z'
  },
  {
    id: '2',
    content: 'Refactoricé todo mi proyecto personal usando TypeScript. La disciplina diaria funciona! 💪',
    created_at: '2024-01-02T15:20:00Z'
  }
];

const mockCompletedGoals = 8;

const Profile: React.FC = () => {
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioText, setBioText] = useState(mockUser.bio);
  const [tempBio, setTempBio] = useState(mockUser.bio);

  const handleSaveBio = () => {
    setBioText(tempBio);
    setIsEditingBio(false);
    // TODO: Actualizar en Supabase
  };

  const handleCancelBio = () => {
    setTempBio(bioText);
    setIsEditingBio(false);
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'hace unos minutos';
    if (diffInHours < 24) return `hace ${diffInHours} horas`;
    return `hace ${Math.floor(diffInHours / 24)} días`;
  };

  return (
    <div className="space-y-6 animate-motivate-in">
      {/* Profile Header */}
      <Card className="p-8 bg-gradient-to-br from-card to-muted/20 border-primary/10">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
          <Avatar className="w-24 h-24 border-4 border-primary/30">
            <img 
              src={mockUser.avatar_url} 
              alt={mockUser.username}
              className="w-full h-full object-cover"
            />
          </Avatar>
          
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {mockUser.full_name || mockUser.username}
              </h1>
              <p className="text-muted-foreground">@{mockUser.username}</p>
            </div>
            
            <div className="space-y-2">
              {isEditingBio ? (
                <div className="space-y-2">
                  <Textarea
                    value={tempBio}
                    onChange={(e) => setTempBio(e.target.value)}
                    className="bg-background/50 border-primary/20 focus:border-primary"
                    placeholder="Cuéntanos sobre ti y tu journey del 1%..."
                  />
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      onClick={handleSaveBio}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Guardar
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={handleCancelBio}
                      className="border-primary/20"
                    >
                      Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-foreground leading-relaxed">
                    {bioText}
                  </p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => setIsEditingBio(true)}
                    className="border-primary/20 hover:border-primary"
                  >
                    Editar biografía
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Section */}
      <div className="space-y-6">
        <StreakDisplay 
          currentStreak={mockUser.current_streak}
          longestStreak={mockUser.longest_streak}
          size="md"
          showAnimation={true}
        />
        
        <Card className="p-6 bg-gradient-to-br from-success/10 to-green-500/10 border-success/20 motivational-card">
          <div className="text-center space-y-2">
            <div className="text-4xl">✅</div>
            <div className="text-3xl font-bold text-success">
              {mockCompletedGoals}
            </div>
            <p className="text-sm text-muted-foreground">Metas Completadas</p>
          </div>
        </Card>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="posts" className="space-y-6">
        <TabsList className="bg-muted/20 border border-primary/10">
          <TabsTrigger value="posts" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Mis Posts
          </TabsTrigger>
          <TabsTrigger value="github" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Actividad GitHub
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Mis Posts ({mockUserPosts.length})
          </h2>
          
          {mockUserPosts.length > 0 ? (
            <div className="space-y-4">
              {mockUserPosts.map((post) => (
                <Card key={post.id} className="p-6 bg-gradient-to-br from-card to-muted/10 border-primary/10">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-primary/30 text-primary">
                        Tu post
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {formatTimeAgo(post.created_at)}
                      </span>
                    </div>
                    
                    <p className="text-foreground leading-relaxed">
                      {post.content}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center bg-gradient-to-br from-muted/20 to-muted/10 border-primary/10">
              <p className="text-muted-foreground">
                Aún no has publicado ningún post. ¡Comparte tu progreso en el Feed!
              </p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="github" className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Tu Actividad en GitHub
          </h2>
          
          <Card className="p-8 bg-gradient-to-br from-card to-muted/20 border-primary/10">
            <div className="text-center space-y-4">
              <div className="text-6xl">🐙</div>
              <h3 className="text-lg font-semibold text-foreground">
                Conectando con GitHub...
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Aquí se mostrará tu gráfica de contribuciones de GitHub, conectando tu progreso en código con tu journey del 1%.
              </p>
              
              {/* Placeholder for GitHub contributions graph */}
              <div className="mt-6 p-4 bg-muted/20 rounded-lg border border-primary/10">
                <p className="text-sm text-muted-foreground mb-4">
                  Gráfica de contribuciones GitHub (requiere API de GitHub)
                </p>
                <div className="grid grid-cols-52 gap-1 max-w-4xl mx-auto">
                  {Array.from({ length: 365 }, (_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-sm ${
                        Math.random() > 0.7 
                          ? 'bg-primary' 
                          : Math.random() > 0.5 
                          ? 'bg-primary/60' 
                          : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  @{mockUser.github_username} en GitHub
                </p>
              </div>
              
              <Button 
                variant="outline" 
                className="border-primary/30 hover:border-primary"
              >
                Ver perfil completo en GitHub
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;