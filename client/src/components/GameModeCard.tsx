import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface GameModeCardProps {
  icon: LucideIcon;
  title: string;
  timeControl: string;
  description: string;
  onClick?: () => void;
}

export default function GameModeCard({ 
  icon: Icon, 
  title, 
  timeControl, 
  description, 
  onClick 
}: GameModeCardProps) {
  return (
    <Card
      className="p-4 cursor-pointer hover-elevate active-elevate-2 transition-all"
      onClick={onClick}
      data-testid={`card-mode-${title.toLowerCase()}`}
    >
      <div className="flex items-start gap-3">
        <div className="bg-primary/10 p-2.5 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-base">{title}</h3>
          <p className="text-sm text-muted-foreground mt-0.5">{timeControl}</p>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
    </Card>
  );
}
