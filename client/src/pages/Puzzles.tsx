import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import PuzzleCard from "@/components/PuzzleCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, Crown, Users, Zap, Swords } from "lucide-react";

export default function Puzzles() {
  // TODO: remove mock data
  const puzzleModes = [
    {
      title: "Entrainement Tactique",
      difficulty: "Facile" as const,
      rating: 1200,
      description: "Résolvez des puzzles adaptés à votre niveau"
    },
    {
      title: "Puzzle Rush",
      difficulty: "Moyen" as const,
      description: "Résolvez un maximum de puzzles en 5 minutes"
    },
    {
      title: "Bataille de Puzzles",
      difficulty: "Difficile" as const,
      description: "Affrontez d'autres joueurs en temps réel"
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader showProfile showSettings showResources pageIcon="puzzles" />
      
      <div className="p-4 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Puzzles</h1>
          <p className="text-sm text-muted-foreground mb-6">Entraînez-vous et améliorez vos compétences</p>
        </div>
        
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 p-4 border-primary/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-primary/20 p-2 rounded-lg">
              <Flame className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Série Quotidienne</h3>
              <p className="text-sm text-muted-foreground">Continuez votre série!</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-3xl font-bold text-primary">5</div>
            <div className="text-sm text-muted-foreground">jours consécutifs 🔥</div>
          </div>
        </Card>


        <div>
          <h3 className="text-xl font-semibold text-foreground mb-3">Puzzle du Jour</h3>
          <PuzzleCard
            title="Trouvez le coup gagnant"
            difficulty="Moyen"
            rating={1350}
            streak={5}
            onClick={() => console.log("Start daily puzzle")}
          />
        </div>

        <div>
          <h3 className="text-xl font-semibold text-foreground mb-3">Modes de Puzzle</h3>
          <div className="space-y-3">
            {puzzleModes.map((mode, index) => (
              <Card 
                key={index} 
                className="p-4 cursor-pointer hover-elevate active-elevate-2"
                onClick={() => console.log(`Start ${mode.title}`)}
                data-testid={`puzzle-mode-${index}`}
              >
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    {index === 0 && <Zap className="w-5 h-5 text-primary" />}
                    {index === 1 && <Flame className="w-5 h-5 text-primary" />}
                    {index === 2 && <Swords className="w-5 h-5 text-primary" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm mb-1">{mode.title}</h4>
                    <p className="text-xs text-muted-foreground mb-1">{mode.description}</p>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium ${
                        mode.difficulty === "Facile" ? "text-green-500" :
                        mode.difficulty === "Moyen" ? "text-yellow-500" :
                        "text-destructive"
                      }`}>
                        {mode.difficulty}
                      </span>
                      {mode.rating && (
                        <>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs font-mono text-muted-foreground">{mode.rating}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
