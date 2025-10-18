import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import GameModeCard from "@/components/GameModeCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Trophy, Zap, Crown, Coffee, Bot, Coins, ShoppingBag, Heart, Star, Target, Shield } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

interface AILevel {
  id: number;
  name: string;
  difficulty: string;
  rating: number;
  description: string;
  icon: any;
  color: string;
  unlocked: boolean;
  stars: number;
  maxStars: number;
  livesRequired: number;
}

export default function Play() {
  const [, setLocation] = useLocation();
  const [currentMode, setCurrentMode] = useState<'online' | 'training'>('online');

  const gameModes = [
    {
      icon: Zap,
      title: "Bullet",
      timeControl: "1 min",
      description: "Partie ultra-rapide pour tester vos réflexes"
    },
    {
      icon: Clock,
      title: "Blitz",
      timeControl: "3 | 5 min",
      description: "Parties rapides, le format le plus populaire"
    },
    {
      icon: Coffee,
      title: "Rapid",
      timeControl: "10 | 15 min",
      description: "Plus de temps pour réfléchir à vos coups"
    },
    {
      icon: Bot,
      title: "vs Ordinateur",
      timeControl: "Tous niveaux",
      description: "Entraînez-vous contre des bots adaptatifs"
    },
    {
      icon: Users,
      title: "Partie Quotidienne",
      timeControl: "1 jour/coup",
      description: "Jouez à votre rythme avec vos amis"
    },
  ];

  const aiLevels: AILevel[] = [
    {
      id: 1,
      name: "Débutant",
      difficulty: "Facile",
      rating: 800,
      description: "Parfait pour commencer",
      icon: Target,
      color: "text-green-500",
      unlocked: true,
      stars: 3,
      maxStars: 3,
      livesRequired: 1
    },
    {
      id: 2,
      name: "Amateur",
      difficulty: "Moyen",
      rating: 1000,
      description: "Un peu plus de challenge",
      icon: Bot,
      color: "text-blue-500",
      unlocked: true,
      stars: 2,
      maxStars: 3,
      livesRequired: 1
    },
    {
      id: 3,
      name: "Confirmé",
      difficulty: "Difficile",
      rating: 1300,
      description: "Ça se complique !",
      icon: Shield,
      color: "text-orange-500",
      unlocked: false,
      stars: 0,
      maxStars: 3,
      livesRequired: 1
    },
    {
      id: 4,
      name: "Expert",
      difficulty: "Expert",
      rating: 1600,
      description: "Réservé aux meilleurs",
      icon: Trophy,
      color: "text-purple-500",
      unlocked: false,
      stars: 0,
      maxStars: 3,
      livesRequired: 2
    },
    {
      id: 5,
      name: "Maître",
      difficulty: "Maître",
      rating: 1900,
      description: "Niveau professionnel",
      icon: Crown,
      color: "text-yellow-500",
      unlocked: false,
      stars: 0,
      maxStars: 3,
      livesRequired: 2
    },
    {
      id: 6,
      name: "Grand Maître",
      difficulty: "Grand Maître",
      rating: 2200,
      description: "Le défi ultime",
      icon: Zap,
      color: "text-red-500",
      unlocked: false,
      stars: 0,
      maxStars: 3,
      livesRequired: 3
    }
  ];

  const handleStartTraining = (level: AILevel) => {
    if (!level.unlocked) return;
    console.log(`Start training against ${level.name}`);
    // TODO: Passer les données du niveau via state ou params
    setLocation("/ai-game");
  };

  const renderStars = (stars: number, maxStars: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: maxStars }, (_, i) => (
          <Star
            key={i}
            className={`w-3 h-3 ${
              i < stars ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader showProfile showSettings showResources pageIcon="play" />
      
      <div className="p-4 space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Jouer</h1>
          <p className="text-sm text-muted-foreground">Sélectionnez un type de partie</p>
        </div>

        {/* Raccourcis ressources discrets */}
        <div className="flex gap-2">
          <div className="flex items-center gap-1 px-2 py-1 bg-muted/30 rounded text-xs text-muted-foreground">
            <Coins className="w-3 h-3 text-yellow-500" />
            <span>Pièces</span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setLocation("/shop")}
              className="h-5 px-1 text-xs ml-1"
            >
              +
            </Button>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-muted/30 rounded text-xs text-muted-foreground">
            <Zap className="w-3 h-3 text-primary" />
            <span>Énergie</span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setLocation("/shop")}
              className="h-5 px-1 text-xs ml-1"
            >
              +
            </Button>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-muted/30 rounded text-xs text-muted-foreground">
            <Heart className="w-3 h-3 text-red-500" />
            <span>Vies</span>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setLocation("/shop")}
              className="h-5 px-1 text-xs ml-1"
            >
              +
            </Button>
          </div>
        </div>

        {/* Accès Entraînement IA discret - seulement en mode online */}
        {currentMode === 'online' && (
          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg mb-4">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground">Entraînement IA</span>
              <span className="text-xs text-muted-foreground">• 6 niveaux</span>
            </div>
            <Button 
              size="sm"
              onClick={() => setCurrentMode('training')}
              className="h-7 px-3 text-xs bg-green-500 hover:bg-green-600 text-white"
            >
              Accéder
            </Button>
          </div>
        )}

        {currentMode === 'training' && (
          <div className="mb-4 p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <div className="flex items-center gap-2 text-sm text-blue-600">
              <Bot className="w-4 h-4" />
              <span className="font-medium">Mode Entraînement IA activé</span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setCurrentMode('online')}
                className="ml-auto h-6 px-2 text-xs"
              >
                Retour
              </Button>
            </div>
          </div>
        )}

        {currentMode === 'online' && (
          <div className="space-y-4">
            {/* Battle Royale - Section Spéciale */}
            <Card className="bg-gradient-to-br from-yellow-500/20 via-orange-500/10 to-red-500/20 p-3 border-yellow-500/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/10 rounded-full -translate-y-10 translate-x-10"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-orange-500/10 rounded-full translate-y-8 -translate-x-8"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm font-bold text-yellow-500 tracking-wide">BATTLE ROYALE</span>
                  <div className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                    LIVE
                  </div>
                </div>
                
                <h3 className="text-base font-bold text-foreground mb-2">Tournoi 128 Joueurs</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Affrontez 127 autres joueurs pour remporter le grand prix !
                </p>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-yellow-500">1100</div>
                      <div className="text-xs text-muted-foreground">1er Prix</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-orange-500">500</div>
                      <div className="text-xs text-muted-foreground">2ème Prix</div>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="font-semibold">47/128</span>
                    </div>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold"
                  onClick={() => setLocation("/battle-royale")}
                >
                  <Crown className="w-4 h-4 mr-2" />
                  Rejoindre le Tournoi
                </Button>
                
                <div className="flex items-center justify-center gap-2 mt-2 text-xs text-muted-foreground">
                  <Zap className="w-3 h-3" />
                  <span>Coût: 1 énergie + 15 pièces</span>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              {gameModes.map((mode, index) => (
                <GameModeCard
                  key={index}
                  {...mode}
                  onClick={() => {
                    if (mode.title === "vs Ordinateur") {
                      setCurrentMode('training');
                    } else {
                      setLocation("/game");
                    }
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {currentMode === 'training' && (
          <div className="space-y-4">
            {/* Progression générale */}
            <Card className="p-4 bg-gradient-to-r from-primary/10 to-primary/5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-foreground">Progression IA</h3>
                <Badge variant="secondary">Niveau 2/6</Badge>
              </div>
              <div className="w-full bg-muted/30 rounded-full h-2 mb-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "33%" }}></div>
              </div>
              <p className="text-xs text-muted-foreground">
                Battez "Confirmé" pour débloquer le niveau suivant
              </p>
            </Card>

            {/* Liste des niveaux IA */}
            <div className="space-y-3">
              {aiLevels.map((level) => {
                const Icon = level.icon;
                return (
                  <Card 
                    key={level.id} 
                    className={`p-3 transition-all ${
                      level.unlocked 
                        ? "cursor-pointer hover:shadow-md border-primary/20" 
                        : "opacity-50 cursor-not-allowed"
                    }`}
                    onClick={() => handleStartTraining(level)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-muted/30 ${level.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-sm text-foreground">{level.name}</h4>
                          <Badge variant={level.unlocked ? "default" : "secondary"} className="text-xs">
                            {level.difficulty}
                          </Badge>
                          {!level.unlocked && (
                            <Badge variant="outline" className="text-xs">
                              🔒
                            </Badge>
                          )}
                        </div>
                        
                        <p className="text-xs text-muted-foreground mb-2">
                          {level.description} • {level.rating}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {renderStars(level.stars, level.maxStars)}
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Heart className="w-3 h-3 text-red-500" />
                              <span>{level.livesRequired}</span>
                            </div>
                          </div>
                          
                          {level.unlocked && (
                            <Button 
                              size="sm" 
                              className="h-7 text-xs"
                              onClick={() => setLocation("/ai-game")}
                            >
                              {level.stars === level.maxStars ? "Rejouer" : "Jouer"}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Conseils */}
            <Card className="p-3 bg-muted/50">
              <h4 className="font-semibold text-sm text-foreground mb-2">💡 Conseils</h4>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>• Gagnez 3 étoiles pour débloquer le niveau suivant</p>
                <p>• Perdre une partie coûte des vies</p>
                <p>• Les niveaux avancés nécessitent plus de vies</p>
              </div>
            </Card>
          </div>
        )}

      </div>

      <BottomNav />
    </div>
  );
}
