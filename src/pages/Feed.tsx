import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import PostCard from '@/components/PostCard';
import heroImage from '@/assets/hero-bg.jpg';

// Mock data - será reemplazado con Supabase
const mockPosts = [
  {
    id: '1',
    user: {
      username: 'developer_elite',
      avatar_url: 'https://github.com/github.png',
      full_name: 'Elite Developer'
    },
    content: 'Acabo de completar mi racha de 15 días programando. Cada línea de código cuenta para ese 1% diario. 🔥',
    created_at: '2024-01-03T10:30:00Z'
  },
  {
    id: '2',
    user: {
      username: 'fitness_warrior',
      avatar_url: 'https://github.com/github.png',
      full_name: 'Fitness Warrior'
    },
    content: 'Hoy corrí 5km más que ayer. El 1% no es solo una meta, es un estilo de vida. 💪',
    created_at: '2024-01-03T09:15:00Z'
  }
];

const Feed: React.FC = () => {
  const [newPostContent, setNewPostContent] = useState('');

  const handleCreatePost = () => {
    if (newPostContent.trim()) {
      // TODO: Conectar con Supabase
      console.log('Creating post:', newPostContent);
      setNewPostContent('');
    }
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
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
          Feed del 1% Club
        </h1>
        <p className="text-muted-foreground">
          Comparte tus logros, inspira a otros, mantén la disciplina
        </p>
      </div>

      {/* Create Post */}
      <Card className="p-6 bg-gradient-to-br from-card to-muted/20 border-primary/10">
        <h2 className="text-lg font-semibold mb-4 text-primary">
          ¿Cómo mejoraste tu 1% hoy?
        </h2>
        <div className="space-y-4">
          <Textarea
            placeholder="Comparte tu progreso, logros o reflexiones del día..."
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            className="min-h-[100px] bg-background/50 border-primary/20 focus:border-primary"
          />
          <div className="flex justify-end">
            <Button 
              onClick={handleCreatePost}
              disabled={!newPostContent.trim()}
              className="accent-button px-8"
            >
              Publicar 🚀
            </Button>
          </div>
        </div>
      </Card>

      {/* Posts Feed */}
      <div className="space-y-4">
        {mockPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Loading indicator placeholder */}
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Conecta con Supabase para ver más posts en tiempo real
        </p>
      </div>
    </div>
  );
};

export default Feed;