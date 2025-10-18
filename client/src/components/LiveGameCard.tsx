import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, Circle } from "lucide-react";

interface LiveGameCardProps {
  player1: string;
  player1Rating: number;
  player2: string;
  player2Rating: number;
  viewers: number;
  tournamentName?: string;
  onClick?: () => void;
}

export default function LiveGameCard({ 
  player1, 
  player1Rating, 
  player2, 
  player2Rating, 
  viewers,
  tournamentName,
  onClick 
}: LiveGameCardProps) {
  return (
    <Card 
      className="p-4 cursor-pointer hover-elevate active-elevate-2"
      onClick={onClick}
      data-testid={`live-game-${player1.toLowerCase()}-vs-${player2.toLowerCase()}`}
    >
      <div className="flex items-center gap-2 mb-3">
        <Badge variant="destructive" className="gap-1">
          <Circle className="w-2 h-2 fill-current" />
          EN DIRECT
        </Badge>
        {tournamentName && (
          <span className="text-xs text-muted-foreground truncate">{tournamentName}</span>
        )}
      </div>
      
      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sm">{player1}</span>
          <span className="text-xs font-mono text-muted-foreground">{player1Rating}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sm">{player2}</span>
          <span className="text-xs font-mono text-muted-foreground">{player2Rating}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Eye className="w-3 h-3" />
        <span>{viewers.toLocaleString()} spectateurs</span>
      </div>
    </Card>
  );
}
