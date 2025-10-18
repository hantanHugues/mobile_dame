import { ChevronLeft, Settings, User, Coins, Zap, Heart, Home, Play, Trophy, BookOpen, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ResourceCounter from "@/components/ResourceCounter";

interface TopHeaderProps {
  showBack?: boolean;
  onBack?: () => void;
  showProfile?: boolean;
  showSettings?: boolean;
  showResources?: boolean;
  pageIcon?: "home" | "play" | "puzzles" | "learn" | "shop";
}

export default function TopHeader({ 
  showBack = false, 
  onBack,
  showProfile = true,
  showSettings = false,
  showResources = true,
  pageIcon
}: TopHeaderProps) {
  // TODO: Remplacer par un vrai store/context
  const mockResources = {
    coins: 150,
    energy: 2,
    maxEnergy: 3,
    lives: 5
  };

  const getPageIcon = () => {
    switch (pageIcon) {
      case "home": return Home;
      case "play": return Play;
      case "puzzles": return Trophy;
      case "learn": return BookOpen;
      case "shop": return ShoppingBag;
      default: return null;
    }
  };

  const PageIcon = getPageIcon();

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-card-border h-14 flex items-center justify-between px-4">
      {/* Section gauche - Navigation + Logo */}
      <div className="flex items-center gap-2">
        {showBack ? (
          <Button
            size="icon"
            variant="ghost"
            onClick={onBack}
            data-testid="button-back"
            aria-label="Retour à la page précédente"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </Button>
        ) : PageIcon ? (
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <PageIcon className="w-6 h-6 text-primary" aria-hidden="true" />
          </div>
        ) : (
          <div className="w-10" />
        )}
      </div>

      {/* Section droite - Ressources + Actions */}
      <div className="flex items-center gap-1">
        {showResources && (
          <div className="flex items-center gap-1 mr-2">
            <button 
              className="flex items-center gap-1 px-2 py-1 rounded-md hover-elevate active-elevate-2 transition-all"
              onClick={() => console.log("Open shop")}
              aria-label={`${mockResources.coins} pièces`}
            >
              <Coins className="w-4 h-4 text-yellow-500" aria-hidden="true" />
              <span className="text-sm font-semibold font-mono text-yellow-500">{mockResources.coins}</span>
            </button>
            
            <button 
              className="flex items-center gap-1 px-2 py-1 rounded-md hover-elevate active-elevate-2 transition-all"
              onClick={() => console.log("Energy info")}
              aria-label={`${mockResources.energy} sur ${mockResources.maxEnergy} énergie`}
            >
              <Zap className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold font-mono text-primary">{mockResources.energy}/{mockResources.maxEnergy}</span>
            </button>
            
            <button 
              className="flex items-center gap-1 px-2 py-1 rounded-md hover-elevate active-elevate-2 transition-all"
              onClick={() => console.log("Lives info")}
              aria-label={`${mockResources.lives} vies`}
            >
              <Heart className="w-4 h-4 text-destructive" aria-hidden="true" />
              <span className="text-sm font-semibold font-mono text-destructive">{mockResources.lives}</span>
            </button>
          </div>
        )}
        
        {showSettings && (
          <Button
            size="icon"
            variant="ghost"
            data-testid="button-settings"
            aria-label="Ouvrir les paramètres"
          >
            <Settings className="w-5 h-5" aria-hidden="true" />
          </Button>
        )}
        {showProfile && (
          <Avatar 
            className="w-9 h-9" 
            data-testid="avatar-user"
            role="button"
            aria-label="Accéder au profil utilisateur"
          >
            <AvatarImage src="" />
            <AvatarFallback className="bg-primary text-primary-foreground">
              <User className="w-5 h-5" aria-hidden="true" />
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    </header>
  );
}
