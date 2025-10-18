import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, Clock, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface LessonCardProps {
  title: string;
  instructor: string;
  duration: string;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  thumbnail?: string;
  progress?: number;
  onClick?: () => void;
}

export default function LessonCard({ 
  title, 
  instructor, 
  duration, 
  level,
  thumbnail,
  progress = 0,
  onClick 
}: LessonCardProps) {
  return (
    <Card className="overflow-hidden cursor-pointer hover-elevate active-elevate-2" onClick={onClick} data-testid={`lesson-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <div className="aspect-video bg-muted relative flex items-center justify-center">
        {thumbnail ? (
          <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
        ) : (
          <BookOpen className="w-12 h-12 text-muted-foreground" />
        )}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <PlayCircle className="w-12 h-12 text-white" />
        </div>
        {progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
            <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-sm line-clamp-2">{title}</h3>
          <Badge variant="outline" className="shrink-0">{level}</Badge>
        </div>
        
        <p className="text-xs text-muted-foreground mb-2">{instructor}</p>
        
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>{duration}</span>
        </div>
      </div>
    </Card>
  );
}
