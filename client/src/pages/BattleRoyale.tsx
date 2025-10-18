import TopHeader from "@/components/TopHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Crown, Users, Zap, Coins, Timer, Trophy, Share2, Target } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function BattleRoyale() {
  const [, setLocation] = useLocation();
  const [isJoined, setIsJoined] = useState(false);

  // Mock data - TODO: Replace with real data
  const tournamentInfo = {
    playersJoined: 47,
    maxPlayers: 128,
    prizePool: {
      first: 1100,
      second: 500
    },
    timeLeft: "02:15:30",
    entryCost: {
      coins: 15,
      energy: 1
    }
  };

  const topPlayers = [
    { name: "DragonMaster", rating: 2150, avatar: "", rank: 1 },
    { name: "QueenSlayer", rating: 2089, avatar: "", rank: 2 },
    { name: "CheckmatePro", rating: 2034, avatar: "", rank: 3 },
    { name: "TacticalGenius", rating: 1998, avatar: "", rank: 4 },
    { name: "BoardDominator", rating: 1967, avatar: "", rank: 5 },
  ];

  const handleJoinTournament = () => {
    setIsJoined(true);
    console.log("Joined Battle Royale");
  };

  const handleShare = () => {
    console.log("Share on social media");
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader 
        showBack 
        onBack={() => setLocation("/play")}
        showProfile={false}
        showResources={false}
      />
      
      <div className="p-4 space-y-6">
        {/* Header avec logo Battle Royale */}
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Crown className="w-8 h-8 text-black" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Battle Royale</h1>
          <p className="text-sm text-muted-foreground">Tournoi 128 Joueurs</p>
        </div>

        {/* Statut du tournoi */}
        <Card className="bg-gradient-to-br from-yellow-500/20 via-orange-500/10 to-red-500/20 p-4 border-yellow-500/30">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                LIVE
              </div>
              <span className="text-sm font-semibold text-foreground">En cours d'inscription</span>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Timer className="w-4 h-4 text-primary" />
              <span className="font-mono font-bold text-primary">{tournamentInfo.timeLeft}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-500">{tournamentInfo.prizePool.first}</div>
              <div className="text-xs text-muted-foreground">1er Prix</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">{tournamentInfo.prizePool.second}</div>
              <div className="text-xs text-muted-foreground">2ème Prix</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-xl font-bold text-primary">
                  {tournamentInfo.playersJoined}/{tournamentInfo.maxPlayers}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">Joueurs</div>
            </div>
          </div>

          {/* Barre de progression des joueurs */}
          <div className="w-full bg-muted/30 rounded-full h-2 mb-4">
            <div 
              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(tournamentInfo.playersJoined / tournamentInfo.maxPlayers) * 100}%` }}
            />
          </div>

          {!isJoined ? (
            <div className="space-y-3">
              <Button 
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold h-12"
                onClick={handleJoinTournament}
              >
                <Crown className="w-5 h-5 mr-2" />
                Rejoindre le Tournoi
              </Button>
              
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Coins className="w-4 h-4" />
                  <span>{tournamentInfo.entryCost.coins} pièces</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  <span>{tournamentInfo.entryCost.energy} énergie</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-3">
              <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-3">
                <div className="flex items-center justify-center gap-2 text-green-500 font-semibold">
                  <Target className="w-5 h-5" />
                  <span>Inscrit au tournoi !</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Vous serez notifié quand le tournoi commence
                </p>
              </div>
              
              <Button 
                variant="outline"
                className="w-full"
                onClick={handleShare}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Partager sur les réseaux
              </Button>
            </div>
          )}
        </Card>

        {/* Top joueurs du tournoi */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-foreground">Top Joueurs Inscrits</h3>
          </div>
          
          <div className="space-y-3">
            {topPlayers.map((player, index) => (
              <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold">
                  {player.rank}
                </div>
                
                <Avatar className="w-8 h-8">
                  <AvatarImage src={player.avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {player.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="font-semibold text-sm text-foreground">{player.name}</div>
                  <div className="text-xs text-muted-foreground">Rating: {player.rating}</div>
                </div>
                
                {player.rank <= 3 && (
                  <div className="text-lg">
                    {player.rank === 1 && "🥇"}
                    {player.rank === 2 && "🥈"}
                    {player.rank === 3 && "🥉"}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Règles du tournoi */}
        <Card className="p-4">
          <h3 className="text-lg font-semibold text-foreground mb-3">Règles du Tournoi</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>128 joueurs maximum, élimination directe</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Parties en 5 minutes + 3 secondes par coup</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Perdre une partie = élimination du tournoi</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Gagnant: 1100 pièces, 2ème: 500 pièces</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Partage sur réseaux sociaux après élimination</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
