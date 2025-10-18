import { useState } from "react";
import { useLocation } from "wouter";
import TopHeader from "@/components/TopHeader";
import CheckersBoard from "@/components/CheckersBoard";
import PlayerCard from "@/components/PlayerCard";
import { Button } from "@/components/ui/button";
import { Flag, HandshakeIcon, Menu, Settings, RotateCcw, Lightbulb, Undo2, Heart } from "lucide-react";

export default function Game() {
  const [, setLocation] = useLocation();
  const [playerTime] = useState("5:00"); // TODO: implement actual timer
  const [opponentTime] = useState("4:45"); // TODO: implement actual timer
  
  // TODO: Détecter si on vient de l'entraînement IA via les paramètres d'URL ou state
  const [isAITraining] = useState(true); // Pour l'instant, on simule le mode IA
  const [aiLevel] = useState({ name: "Débutant", rating: 800, lives: 3 });
  const [currentLives, setCurrentLives] = useState(3);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopHeader 
        showBack 
        onBack={() => setLocation("/play")}
        showProfile={false}
        showResources={false}
      />
      
      <div className="flex-1 flex flex-col p-4 gap-4">
        <PlayerCard
          name="Adversaire"
          rating={1380}
          isActive={false}
          capturedPieces={2}
          timeRemaining={opponentTime}
        />

        <div className="flex-1 flex items-center justify-center">
          <CheckersBoard />
        </div>

        <PlayerCard
          name="Vous"
          rating={1450}
          isActive={true}
          capturedPieces={1}
          timeRemaining={playerTime}
        />

        <div className="flex gap-2" role="group" aria-label="Actions de jeu">
          <Button 
            variant="outline" 
            className="flex-1 bg-background text-foreground border-border hover:bg-muted"
            data-testid="button-offer-draw"
            aria-label="Proposer une partie nulle"
            aria-describedby="draw-description"
          >
            <HandshakeIcon className="w-4 h-4 mr-2" aria-hidden="true" />
            Nulle
            <span id="draw-description" className="sr-only">
              Proposer à votre adversaire de terminer la partie par une nulle
            </span>
          </Button>
          <Button 
            variant="destructive" 
            className="flex-1"
            data-testid="button-resign"
            aria-label="Abandonner la partie"
            aria-describedby="resign-description"
          >
            <Flag className="w-4 h-4 mr-2" aria-hidden="true" />
            Abandonner
            <span id="resign-description" className="sr-only">
              Abandonner la partie et donner la victoire à votre adversaire
            </span>
          </Button>
          <Button 
            variant="outline"
            size="icon"
            className="bg-background text-foreground border-border hover:bg-muted"
            data-testid="button-menu"
            aria-label="Ouvrir le menu des options"
            aria-describedby="menu-description"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
            <span id="menu-description" className="sr-only">
              Accéder aux options de la partie et aux paramètres
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
