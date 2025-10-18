import { useState } from "react";
import { useLocation } from "wouter";
import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GameHistoryItem from "@/components/GameHistoryItem";
import { Badge } from "@/components/ui/badge";
import { User, Trophy, Target, TrendingUp, Award } from "lucide-react";

export default function Profile() {
  const [, setLocation] = useLocation();

  // TODO: remove mock data
  const stats = [
    { label: "Parties Jouées", value: "234", icon: Target },
    { label: "Victoires", value: "152", icon: Trophy },
    { label: "Taux de Victoire", value: "65%", icon: TrendingUp },
    { label: "Meilleur Rating", value: "1580", icon: Award },
  ];

  const recentGames = [
    { opponentName: "Marie Martin", opponentRating: 1380, result: "win" as const, timeAgo: "Il y a 2h", gameType: "Blitz" },
    { opponentName: "Lucas Petit", opponentRating: 1520, result: "loss" as const, timeAgo: "Il y a 5h", gameType: "Rapid" },
    { opponentName: "Emma Dubois", opponentRating: 1405, result: "win" as const, timeAgo: "Hier", gameType: "Blitz" },
    { opponentName: "Thomas Bernard", opponentRating: 1450, result: "draw" as const, timeAgo: "Il y a 2 jours", gameType: "Classic" },
  ];

  const achievements = [
    { name: "Première Victoire", description: "Gagner votre première partie", unlocked: true },
    { name: "Série de 5", description: "Gagner 5 parties d'affilée", unlocked: true },
    { name: "Maître du Blitz", description: "Atteindre 1500 en Blitz", unlocked: false },
    { name: "100 Victoires", description: "Remporter 100 parties", unlocked: true },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader 
        showBack 
        onBack={() => setLocation("/")}
        showProfile={false}
        showSettings
        showResources={false}
      />
      
      <div className="p-4 space-y-6">
        <Card className="p-6">
          <div className="flex flex-col items-center text-center">
            <Avatar className="w-24 h-24 mb-4">
              <AvatarImage src="" />
              <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                <User className="w-12 h-12" />
              </AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold mb-1">Joueur Pro</h2>
            <p className="text-sm text-muted-foreground mb-3">Membre depuis 2024</p>
            <div className="flex gap-3">
              <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary">
                <Trophy className="w-3 h-3 mr-1" />
                Rating: 1450
              </Badge>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Icon className="w-4 h-4 text-primary" />
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
                <p className="text-xl font-bold font-mono">{stat.value}</p>
              </Card>
            );
          })}
        </div>

        <Tabs defaultValue="games" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="games">Parties</TabsTrigger>
            <TabsTrigger value="achievements">Succès</TabsTrigger>
          </TabsList>
          
          <TabsContent value="games" className="space-y-2 mt-4">
            {recentGames.map((game, index) => (
              <GameHistoryItem
                key={index}
                {...game}
                onClick={() => console.log(`View game ${index}`)}
              />
            ))}
          </TabsContent>
          
          <TabsContent value="achievements" className="space-y-3 mt-4">
            {achievements.map((achievement, index) => (
              <Card 
                key={index} 
                className={`p-4 ${!achievement.unlocked ? "opacity-60" : ""}`}
                data-testid={`achievement-${index}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    achievement.unlocked 
                      ? "bg-primary/10 text-primary" 
                      : "bg-muted text-muted-foreground"
                  }`}>
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{achievement.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {achievement.description}
                    </p>
                  </div>
                  {achievement.unlocked && (
                    <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary text-xs">
                      Débloqué
                    </Badge>
                  )}
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}
