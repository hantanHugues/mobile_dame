import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "lucide-react";

interface PlayerCardProps {
  name: string;
  rating: number;
  avatarUrl?: string;
  isActive?: boolean;
  capturedPieces?: number;
  timeRemaining?: string;
}

export default function PlayerCard({ 
  name, 
  rating, 
  avatarUrl, 
  isActive = false,
  capturedPieces = 0,
  timeRemaining 
}: PlayerCardProps) {
  return (
    <div 
      className={`bg-card border rounded-lg p-3 ${
        isActive ? "border-primary" : "border-card-border"
      }`}
      data-testid={`player-card-${name.toLowerCase()}`}
    >
      <div className="flex items-center gap-3">
        <Avatar className="w-12 h-12">
          <AvatarImage src={avatarUrl} />
          <AvatarFallback className="bg-primary/10 text-primary">
            <User className="w-6 h-6" />
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1">
          <h3 className="font-semibold text-sm">{name}</h3>
          <p className="text-xs text-muted-foreground font-mono">{rating}</p>
        </div>
        
        <div className="flex flex-col items-end gap-1">
          {timeRemaining && (
            <div 
              className={`font-mono font-semibold text-lg ${
                isActive ? "text-primary" : "text-foreground"
              }`}
              data-testid={`timer-${name.toLowerCase()}`}
              aria-live="polite"
              aria-atomic="true"
              aria-label={`Temps restant pour ${name}: ${timeRemaining}`}
            >
              {timeRemaining}
              <span className="sr-only">
                {isActive ? ", c'est votre tour" : ""}
              </span>
            </div>
          )}
          {capturedPieces > 0 && (
            <div className="text-xs text-muted-foreground">
              +{capturedPieces} pièces
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
