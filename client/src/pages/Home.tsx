import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import StatCard from "@/components/StatCard";
import QuickActionButton from "@/components/QuickActionButton";
import PuzzleCard from "@/components/PuzzleCard";
import GameHistoryItem from "@/components/GameHistoryItem";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Flame, Play, Target, ShoppingBag, Sparkles, Zap, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();
  const stats = [
    { icon: Zap, label: "Blitz", value: "1450" },
    { icon: Target, label: "Bullet", value: "1320" },
    { icon: Trophy, label: "Tournois", value: "8" },
    { icon: TrendingUp, label: "Victoires", value: "65%" },
  ];

  const recentGames = [
    { opponentName: "Marie Martin", opponentRating: 1380, result: "win" as const, timeAgo: "Il y a 2h", gameType: "Blitz" },
    { opponentName: "Lucas Petit", opponentRating: 1520, result: "loss" as const, timeAgo: "Il y a 5h", gameType: "Rapid" },
    { opponentName: "Emma Dubois", opponentRating: 1405, result: "win" as const, timeAgo: "Hier", gameType: "Blitz" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader showProfile showSettings showResources pageIcon="home" />
      
      <div className="p-4 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Bienvenue, Joueur! 👋</h1>
          <p className="text-sm text-muted-foreground">Prêt pour une partie?</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <QuickActionButton
            icon={Zap}
            label="Partie Rapide"
            onClick={() => setLocation("/play")}
          />
          <QuickActionButton
            icon={Flame}
            label="Puzzle du Jour"
            variant="outline"
            onClick={() => setLocation("/puzzles")}
          />
        </div>

        {/* Promo Boutique */}
        <Card className="bg-gradient-to-r from-purple-500/15 to-pink-500/15 p-4 border-purple-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/10 rounded-full -translate-y-8 translate-x-8"></div>
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <ShoppingBag className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Boutique</h3>
                <p className="text-xs text-muted-foreground">Pièces, énergie, skins premium</p>
              </div>
            </div>
            <Button 
              onClick={() => setLocation("/shop")}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-4"
            >
              <Sparkles className="w-4 h-4 mr-1" />
              Découvrir
            </Button>
          </div>
        </Card>

        <div>
          <h3 className="text-xl font-semibold text-foreground mb-3">Puzzle du Jour</h3>
          <PuzzleCard
            title="Trouvez le coup gagnant"
            difficulty="Moyen"
            rating={1350}
            streak={5}
            onClick={() => setLocation("/puzzles")}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-semibold text-foreground">Parties Récentes</h3>
            <button 
              className="text-sm text-primary hover-elevate px-2 py-1 rounded"
              onClick={() => console.log("View all games")}
              data-testid="button-view-all"
            >
              Voir tout
            </button>
          </div>
          <div className="space-y-2">
            {recentGames.map((game, index) => (
              <GameHistoryItem
                key={index}
                {...game}
                onClick={() => console.log(`View game ${index}`)}
              />
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
