import { useState } from "react";
import { useLocation } from "wouter";
import TopHeader from "@/components/TopHeader";
import CheckersBoard from "@/components/CheckersBoard";
import PlayerCard from "@/components/PlayerCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Settings, RotateCcw, Lightbulb, Undo2, Heart, Flag, Bot } from "lucide-react";

export default function AIGame() {
  const [, setLocation] = useLocation();
  const [playerTime] = useState("∞"); // Pas de limite de temps en entraînement
  
  // Données du niveau IA actuel (TODO: récupérer depuis les props/params)
  const [aiLevel] = useState({ 
    name: "Débutant", 
    rating: 800, 
    difficulty: "Facile",
    livesRequired: 1 
  });
  const [currentLives, setCurrentLives] = useState(3);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [undosUsed, setUndosUsed] = useState(0);

  const handleReset = () => {
    if (currentLives > 0) {
      setCurrentLives(prev => prev - 1);
      // TODO: Réinitialiser le plateau
      console.log("Jeu réinitialisé - Vie perdue");
    }
  };

  const handleHint = () => {
    // TODO: Logique pour afficher un indice (coûte des pièces)
    setHintsUsed(prev => prev + 1);
    console.log("Indice demandé");
  };

  const handleUndo = () => {
    // TODO: Logique pour annuler le dernier coup (coûte des pièces)
    setUndosUsed(prev => prev + 1);
    console.log("Coup annulé");
  };

  const handleAbandon = () => {
    if (currentLives > 0) {
      setCurrentLives(prev => prev - 1);
    }
    setLocation("/play");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header personnalisé pour l'entraînement IA */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <Button 
          variant="outline" 
          size="icon"
          onClick={() => setLocation("/play")}
          aria-label="Retour à la page de jeu"
          className="bg-background text-foreground border-border hover:bg-muted"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          <div className="text-center">
            <h1 className="text-sm font-semibold text-foreground">Entraînement IA</h1>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{aiLevel.name}</span>
              <Badge variant="secondary" className="text-xs">{aiLevel.difficulty}</Badge>
            </div>
          </div>
        </div>

        <Button 
          variant="outline" 
          size="icon"
          aria-label="Paramètres et couleurs"
          className="bg-background text-foreground border-border hover:bg-muted"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>

      {/* Indicateur de vies */}
      <div className="flex items-center justify-center p-2 bg-muted/30">
        <div className="flex items-center gap-2 text-sm">
          <Heart className="w-4 h-4 text-red-500" />
          <span className="text-foreground">Vies restantes:</span>
          <div className="flex gap-1">
            {Array.from({ length: 3 }, (_, i) => (
              <Heart 
                key={i} 
                className={`w-4 h-4 ${
                  i < currentLives ? "text-red-500 fill-red-500" : "text-muted-foreground"
                }`} 
              />
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col p-4 gap-4">
        <PlayerCard
          name={`IA ${aiLevel.name}`}
          rating={aiLevel.rating}
          isActive={false}
          capturedPieces={2}
          timeRemaining="∞"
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

        {/* Actions d'aide (coûtent des pièces) */}
        <div className="space-y-3">
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="flex-1 bg-background text-foreground border-border hover:bg-muted"
              onClick={handleHint}
              aria-label="Demander un indice"
            >
              <Lightbulb className="w-4 h-4 mr-2" />
              Indice
            </Button>
            
            <Button 
              variant="outline" 
              className="flex-1 bg-background text-foreground border-border hover:bg-muted"
              onClick={handleUndo}
              aria-label="Annuler le dernier coup"
            >
              <Undo2 className="w-4 h-4 mr-2" />
              Annuler
            </Button>
          </div>

          {/* Actions drastiques (coûtent des vies) */}
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="flex-1 bg-background text-foreground border-border hover:bg-muted"
              onClick={handleReset}
              disabled={currentLives === 0}
              aria-label="Réinitialiser le jeu"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Recommencer
            </Button>
            
            <Button 
              variant="destructive" 
              className="flex-1"
              onClick={handleAbandon}
              aria-label="Abandonner et perdre une vie"
            >
              <Flag className="w-4 h-4 mr-2" />
              Abandonner
            </Button>
          </div>

          {/* Informations sur les coûts */}
          <div className="bg-muted/30 rounded-lg p-3 space-y-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lightbulb className="w-3 h-3" />
              <span>Indice et Annuler coûtent des pièces</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Heart className="w-3 h-3 text-red-500" />
              <span>Recommencer et Abandonner coûtent 1 vie</span>
            </div>
            <div className="text-xs text-green-600 font-medium">
              ✓ Gagner conserve vos vies et débloque le niveau suivant
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
