import TopHeader from "@/components/TopHeader";
import BottomNav from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Coins, Zap, Heart, Palette, User, Crown, Star, Gift, Sparkles } from "lucide-react";
import { useState } from "react";

interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: "coins" | "real";
  icon: any;
  category: "resources" | "cosmetics" | "premium";
  popular?: boolean;
  bonus?: string;
}

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<"resources" | "cosmetics" | "premium">("resources");

  const shopItems: ShopItem[] = [
    // Ressources
    {
      id: "coins-100",
      name: "100 Pièces",
      description: "Pack de base pour commencer",
      price: 99,
      currency: "real",
      icon: Coins,
      category: "resources"
    },
    {
      id: "coins-500",
      name: "500 Pièces",
      description: "Pack populaire avec bonus",
      price: 399,
      currency: "real",
      icon: Coins,
      category: "resources",
      popular: true,
      bonus: "+50 pièces bonus"
    },
    {
      id: "coins-1000",
      name: "1000 Pièces",
      description: "Meilleure valeur",
      price: 699,
      currency: "real",
      icon: Coins,
      category: "resources",
      bonus: "+200 pièces bonus"
    },
    {
      id: "energy-5",
      name: "5 Énergies",
      description: "Rechargez instantanément",
      price: 199,
      currency: "real",
      icon: Zap,
      category: "resources"
    },
    {
      id: "lives-10",
      name: "10 Vies",
      description: "Pour l'entraînement IA",
      price: 150,
      currency: "real",
      icon: Heart,
      category: "resources"
    },
    
    // Cosmétiques
    {
      id: "skin-royal",
      name: "Thème Royal",
      description: "Plateau doré avec pièces royales",
      price: 500,
      currency: "coins",
      icon: Crown,
      category: "cosmetics"
    },
    {
      id: "skin-neon",
      name: "Thème Néon",
      description: "Style futuriste lumineux",
      price: 300,
      currency: "coins",
      icon: Sparkles,
      category: "cosmetics"
    },
    {
      id: "avatar-knight",
      name: "Avatar Chevalier",
      description: "Avatar exclusif de chevalier",
      price: 200,
      currency: "coins",
      icon: User,
      category: "cosmetics"
    },
    {
      id: "avatar-queen",
      name: "Avatar Reine",
      description: "Avatar premium de reine",
      price: 400,
      currency: "coins",
      icon: Crown,
      category: "cosmetics",
      popular: true
    },
    
    // Premium
    {
      id: "premium-monthly",
      name: "Premium Mensuel",
      description: "Énergie illimitée + bonus quotidiens",
      price: 499,
      currency: "real",
      icon: Star,
      category: "premium",
      bonus: "Pas de publicités"
    },
    {
      id: "starter-pack",
      name: "Pack Débutant",
      description: "1000 pièces + 10 énergies + 5 vies",
      price: 999,
      currency: "real",
      icon: Gift,
      category: "premium",
      popular: true,
      bonus: "Économisez 40%"
    }
  ];

  const categories = [
    { id: "resources" as const, name: "Ressources", icon: Coins },
    { id: "cosmetics" as const, name: "Cosmétiques", icon: Palette },
    { id: "premium" as const, name: "Premium", icon: Star }
  ];

  const filteredItems = shopItems.filter(item => item.category === selectedCategory);

  const handlePurchase = (item: ShopItem) => {
    console.log("Purchase:", item);
    // TODO: Implement purchase logic
  };

  const formatPrice = (price: number, currency: "coins" | "real") => {
    if (currency === "real") {
      return `${(price / 100).toFixed(2)}€`;
    }
    return `${price}`;
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader showProfile showSettings showResources pageIcon="shop" />
      
      <div className="p-4 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Boutique</h1>
          <p className="text-sm text-muted-foreground">Améliorez votre expérience de jeu</p>
        </div>

        {/* Onglets des catégories */}
        <div className="flex gap-2 p-1 bg-muted rounded-lg">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Offre spéciale */}
        {selectedCategory === "premium" && (
          <Card className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-4 border-purple-500/30">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              <span className="text-sm font-bold text-purple-500">OFFRE LIMITÉE</span>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-1">Pack Débutant</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Tout ce dont vous avez besoin pour bien commencer !
            </p>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-foreground">
                9.99€ <span className="text-sm text-muted-foreground line-through">16.99€</span>
              </div>
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                Acheter
              </Button>
            </div>
          </Card>
        )}

        {/* Grille des articles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.id} className="p-4 relative">
                {item.popular && (
                  <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white">
                    Populaire
                  </Badge>
                )}
                
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${
                    item.category === "resources" ? "bg-primary/10" :
                    item.category === "cosmetics" ? "bg-purple-500/10" :
                    "bg-yellow-500/10"
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      item.category === "resources" ? "text-primary" :
                      item.category === "cosmetics" ? "text-purple-500" :
                      "text-yellow-500"
                    }`} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-sm">{item.name}</h3>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                    {item.bonus && (
                      <div className="text-xs text-green-500 font-medium mt-1">
                        {item.bonus}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {item.currency === "coins" ? (
                      <Coins className="w-4 h-4 text-yellow-500" />
                    ) : (
                      <span className="text-lg">💰</span>
                    )}
                    <span className="font-bold text-foreground">
                      {formatPrice(item.price, item.currency)}
                    </span>
                  </div>
                  
                  <Button
                    size="sm"
                    onClick={() => handlePurchase(item)}
                    className={
                      item.currency === "coins" 
                        ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                        : ""
                    }
                  >
                    Acheter
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Section d'aide */}
        <Card className="p-4 bg-muted/50">
          <h3 className="font-semibold text-foreground mb-2">💡 Conseils d'achat</h3>
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>• Les pièces vous permettent de jouer en ligne et au Battle Royale</p>
            <p>• L'énergie se recharge automatiquement (1 toutes les 4h)</p>
            <p>• Les vies sont nécessaires pour l'entraînement contre l'IA</p>
            <p>• Les cosmétiques personnalisent votre expérience de jeu</p>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
