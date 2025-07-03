import React from 'react';
import { Card } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface User {
  username: string;
  avatar_url: string;
  full_name?: string;
}

interface Post {
  id: string;
  user: User;
  content: string;
  created_at: string;
}

interface PostCardProps {
  post: Post;
  isOwn?: boolean;
  onClick?: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, isOwn = false, onClick }) => {
  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'hace unos minutos';
    if (diffInHours < 24) return `hace ${diffInHours} horas`;
    return `hace ${Math.floor(diffInHours / 24)} días`;
  };

  return (
    <Card 
      className="motivational-card p-6 cursor-pointer transition-all duration-200"
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        <Avatar className="w-12 h-12 border-2 border-primary/20">
          <img 
            src={post.user.avatar_url} 
            alt={post.user.username}
            className="w-full h-full object-cover"
          />
        </Avatar>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="font-semibold text-foreground hover:text-primary transition-colors cursor-pointer">
              {post.user.full_name || post.user.username}
            </h3>
            <span className="text-sm text-muted-foreground">
              @{post.user.username}
            </span>
            <span className="text-sm text-muted-foreground">•</span>
            <span className="text-sm text-muted-foreground">
              {formatTimeAgo(post.created_at)}
            </span>
            {isOwn && (
              <Badge variant="outline" className="border-primary/30 text-primary ml-2">
                Tu post
              </Badge>
            )}
          </div>
          
          <p className="text-foreground leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default PostCard;