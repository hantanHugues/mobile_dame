import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GameHistoryItemProps {
  opponentName: string;
  opponentRating: number;
  result: "win" | "loss" | "draw";
  timeAgo: string;
  gameType: string;
  onClick?: () => void;
}

export default function GameHistoryItem({ 
  opponentName, 
  opponentRating, 
  result, 
  timeAgo,
  gameType,
  onClick 
}: GameHistoryItemProps) {
  const resultConfig = {
    win: { label: "Victoire", color: "bg-green-500/10 text-green-500 border-green-500/20" },
    loss: { label: "Défaite", color: "bg-destructive/10 text-destructive border-destructive/20" },
    draw: { label: "Nulle", color: "bg-muted text-muted-foreground border-border" }
  }[result];

  return (
    <div 
      className="flex items-center gap-3 p-3 rounded-lg hover-elevate active-elevate-2 cursor-pointer border border-card-border"
      onClick={onClick}
      data-testid={`game-history-${opponentName.toLowerCase().replace(/\s/g, '-')}`}
    >
      <Avatar className="w-10 h-10">
        <AvatarImage src="" />
        <AvatarFallback className="bg-primary/10 text-primary">
          <User className="w-5 h-5" />
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm truncate">{opponentName}</h4>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-muted-foreground font-mono">{opponentRating}</span>
          <span className="text-xs text-muted-foreground">•</span>
          <span className="text-xs text-muted-foreground">{gameType}</span>
        </div>
      </div>
      
      <div className="flex flex-col items-end gap-1">
        <Badge variant="outline" className={resultConfig.color}>
          {resultConfig.label}
        </Badge>
        <span className="text-xs text-muted-foreground">{timeAgo}</span>
      </div>
    </div>
  );
}
