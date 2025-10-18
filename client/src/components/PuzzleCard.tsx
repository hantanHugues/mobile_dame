import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Play } from "lucide-react";

interface PuzzleCardProps {
  title: string;
  difficulty: "Facile" | "Moyen" | "Difficile";
  rating?: number;
  streak?: number;
  onClick?: () => void;
}

export default function PuzzleCard({ 
  title, 
  difficulty, 
  rating, 
  streak,
  onClick 
}: PuzzleCardProps) {
  const difficultyColor = {
    Facile: "text-green-500",
    Moyen: "text-yellow-500",
    Difficile: "text-destructive"
  }[difficulty];

  return (
    <Card className="p-4" data-testid={`puzzle-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">{title}</h3>
            <p className={`text-xs ${difficultyColor} font-medium`}>{difficulty}</p>
          </div>
        </div>
        {rating && (
          <span className="text-xs font-mono text-muted-foreground">{rating}</span>
        )}
      </div>
      
      {streak !== undefined && (
        <div className="mb-3 bg-muted px-2 py-1.5 rounded-md">
          <p className="text-xs text-muted-foreground">
            Série actuelle: <span className="font-bold text-primary">{streak} jours</span>
          </p>
        </div>
      )}
      
      <Button 
        className="w-full" 
        size="sm"
        onClick={onClick}
        data-testid="button-start-puzzle"
      >
        <Play className="w-4 h-4 mr-2" />
        Commencer
      </Button>
    </Card>
  );
}
