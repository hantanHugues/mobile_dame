import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Eye, Users } from "lucide-react";
import { useLocation } from "wouter";

export default function Learn() {
  const [, setLocation] = useLocation();

  // TODO: remove mock data
  const tacticalDemos = {
    basics: [
      {
        title: "Démonstration: Capture en chaîne",
        instructor: "IA Expert vs IA Maître",
        duration: "5 min",
        level: "Débutant" as const,
        description: "Regardez comment enchaîner plusieurs captures"
      },
      {
        title: "Démonstration: Contrôle du centre",
        instructor: "IA Maître vs IA Grand Maître", 
        duration: "7 min",
        level: "Débutant" as const,
        description: "L'importance de dominer le centre du plateau"
      },
      {
        title: "Démonstration: Première promotion",
        instructor: "IA Amateur vs IA Confirmé",
        duration: "6 min",
        level: "Débutant" as const,
        description: "Comment obtenir sa première dame"
      },
    ],
    strategy: [
      {
        title: "Démonstration: Sacrifice tactique",
        instructor: "IA Expert vs IA Maître",
        duration: "8 min",
        level: "Intermédiaire" as const,
        description: "Quand sacrifier une pièce pour un avantage"
      },
      {
        title: "Démonstration: Finale de dames",
        instructor: "IA Maître vs IA Grand Maître",
        duration: "10 min",
        level: "Intermédiaire" as const,
        description: "Techniques avancées avec les dames"
      },
      {
        title: "Démonstration: Piège d'ouverture",
        instructor: "IA Confirmé vs IA Expert",
        duration: "6 min",
        level: "Intermédiaire" as const,
        description: "Comment tendre des pièges dès l'ouverture"
      },
    ],
    advanced: [
      {
        title: "Démonstration: Combinaison complexe",
        instructor: "IA Maître vs IA Grand Maître",
        duration: "12 min",
        level: "Avancé" as const,
        description: "Séquences de coups à plusieurs temps"
      },
      {
        title: "Démonstration: Finale théorique",
        instructor: "IA Grand Maître vs IA Grand Maître",
        duration: "15 min",
        level: "Avancé" as const,
        description: "Positions théoriques gagnantes/nulles"
      },
    ]
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader showProfile showSettings showResources pageIcon="learn" />
      
      <div className="p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-1">Apprendre</h1>
          <p className="text-sm text-muted-foreground">
            Regardez des démonstrations tactiques entre IA
          </p>
        </div>

        {/* Info sur les démonstrations */}
        <Card className="p-4 mb-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Eye className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Démonstrations IA vs IA</h3>
              <p className="text-sm text-muted-foreground">
                Apprenez en regardant nos IA s'affronter
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>Parties commentées</span>
            </div>
            <div className="flex items-center gap-1">
              <Play className="w-3 h-3" />
              <span>Replay interactif</span>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="basics" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="basics">Bases</TabsTrigger>
            <TabsTrigger value="strategy">Stratégie</TabsTrigger>
            <TabsTrigger value="advanced">Avancé</TabsTrigger>
          </TabsList>
          
          <TabsContent value="basics" className="space-y-4">
            {tacticalDemos.basics.map((demo, index) => (
              <Card key={index} className="p-3 cursor-pointer hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                      <Play className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-foreground mb-1">{demo.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{demo.description}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span>👥 {demo.instructor}</span>
                        <span>⏱️ {demo.duration}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          demo.level === "Débutant" ? "bg-green-500/20 text-green-500" :
                          demo.level === "Intermédiaire" ? "bg-yellow-500/20 text-yellow-500" :
                          "bg-red-500/20 text-red-500"
                        }`}>
                          {demo.level}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => console.log(`Watch demo: ${demo.title}`)}
                    className="w-full h-8 text-xs"
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Regarder
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="strategy" className="space-y-4">
            {tacticalDemos.strategy.map((demo, index) => (
              <Card key={index} className="p-3 cursor-pointer hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                      <Play className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-foreground mb-1">{demo.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{demo.description}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span>👥 {demo.instructor}</span>
                        <span>⏱️ {demo.duration}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          demo.level === "Débutant" ? "bg-green-500/20 text-green-500" :
                          demo.level === "Intermédiaire" ? "bg-yellow-500/20 text-yellow-500" :
                          "bg-red-500/20 text-red-500"
                        }`}>
                          {demo.level}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => console.log(`Watch demo: ${demo.title}`)}
                    className="w-full h-8 text-xs"
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Regarder
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
          
          <TabsContent value="advanced" className="space-y-4">
            {tacticalDemos.advanced.map((demo, index) => (
              <Card key={index} className="p-3 cursor-pointer hover:shadow-md transition-all">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                      <Play className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-foreground mb-1">{demo.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{demo.description}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span>👥 {demo.instructor}</span>
                        <span>⏱️ {demo.duration}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          demo.level === "Débutant" ? "bg-green-500/20 text-green-500" :
                          demo.level === "Intermédiaire" ? "bg-yellow-500/20 text-yellow-500" :
                          "bg-red-500/20 text-red-500"
                        }`}>
                          {demo.level}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => console.log(`Watch demo: ${demo.title}`)}
                    className="w-full h-8 text-xs"
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Regarder
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Conseils */}
        <Card className="p-4 mt-6 bg-muted/50">
          <h3 className="font-semibold text-foreground mb-2">💡 À propos des démonstrations</h3>
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>• Regardez comment nos IA de différents niveaux s'affrontent</p>
            <p>• Analysez les stratégies et tactiques utilisées</p>
            <p>• Replay interactif pour revoir les coups clés</p>
            <p>• Commentaires automatiques sur les moments importants</p>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
