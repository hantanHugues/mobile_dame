import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import LiveGameCard from "@/components/LiveGameCard";
import { Card } from "@/components/ui/card";
import { Trophy, Users } from "lucide-react";

export default function Watch() {
  // TODO: remove mock data
  const featuredGame = {
    player1: "Sophie Leroy",
    player1Rating: 1850,
    player2: "Thomas Bernard",
    player2Rating: 1820,
    viewers: 2340,
    tournamentName: "Finale du Championnat National"
  };

  const liveGames = [
    {
      player1: "Marie Dubois",
      player1Rating: 1650,
      player2: "Lucas Martin",
      player2Rating: 1680,
      viewers: 450,
      tournamentName: "Tournoi Régional"
    },
    {
      player1: "Emma Petit",
      player1Rating: 1720,
      player2: "Pierre Rousseau",
      player2Rating: 1705,
      viewers: 320,
    },
    {
      player1: "Julie Laurent",
      player1Rating: 1590,
      player2: "Antoine Moreau",
      player2Rating: 1615,
      viewers: 180,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader showProfile showSettings showResources pageIcon="watch" />
      
      <div className="p-4 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Regarder</h1>
          <p className="text-sm text-muted-foreground">
            Regardez les meilleurs joueurs s'affronter
          </p>
        </div>

        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 p-4 border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">MATCH EN VEDETTE</span>
          </div>
          <LiveGameCard
            {...featuredGame}
            onClick={() => console.log("Watch featured game")}
          />
        </Card>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Autres Parties en Direct</h3>
          </div>
          <div className="space-y-3">
            {liveGames.map((game, index) => (
              <LiveGameCard
                key={index}
                {...game}
                onClick={() => console.log(`Watch game ${index}`)}
              />
            ))}
          </div>
        </div>

        <Card className="p-4 bg-muted/50">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Aucune autre partie en direct pour le moment
            </p>
            <p className="text-xs text-muted-foreground">
              Revenez plus tard ou lancez une partie vous-même!
            </p>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
