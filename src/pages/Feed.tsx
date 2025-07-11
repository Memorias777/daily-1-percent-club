import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import PostCard from '@/components/PostCard';
import { usePosts } from '@/hooks/usePosts';
import { useAuth } from '@/hooks/useAuth';

const Feed: React.FC = () => {
  const [newPostContent, setNewPostContent] = useState('');
  const { posts, loading, createPost } = usePosts();
  const { user } = useAuth();

  const handleCreatePost = async () => {
    if (newPostContent.trim()) {
      await createPost(newPostContent);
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
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-muted-foreground">Cargando posts...</p>
          </div>
        ) : posts.length > 0 ? (
          posts.map((post) => (
            <PostCard 
              key={post.id} 
              post={{
                id: post.id,
                content: post.content,
                created_at: post.created_at,
                user: {
                  username: post.profiles.username,
                  full_name: post.profiles.full_name,
                  avatar_url: post.profiles.avatar_url
                }
              }} 
            />
          ))
        ) : (
          <Card className="p-8 text-center bg-gradient-to-br from-muted/20 to-muted/10 border-primary/10">
            <div className="space-y-4">
              <div className="text-6xl">📝</div>
              <h3 className="text-lg font-semibold text-foreground">
                ¡Sé el primero en compartir!
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                No hay posts aún. Comparte tu progreso del 1% y motiva a la comunidad.
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Feed;