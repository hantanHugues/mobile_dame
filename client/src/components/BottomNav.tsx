import { Home, Play, Trophy, BookOpen, ShoppingBag } from "lucide-react";
import { useLocation } from "wouter";

export default function BottomNav() {
  const [location, setLocation] = useLocation();

  const navItems = [
    { path: "/home", label: "Accueil", icon: Home, description: "Retour à l'écran d'accueil principal" },
    { icon: Play, label: "Jouer", path: "/play", description: "Commencer une nouvelle partie" },
    { icon: Trophy, label: "Puzzles", path: "/puzzles", description: "Résoudre des puzzles tactiques" },
    { icon: BookOpen, label: "Apprendre", path: "/learn", description: "Cours et leçons de dames" },
    { icon: ShoppingBag, label: "Boutique", path: "/shop", description: "Acheter des ressources et cosmétiques" },
  ];
  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 bg-card border-t border-card-border h-16 flex items-center justify-around px-2 z-50"
      aria-label="Navigation principale"
      role="tablist"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location === item.path;
        
        return (
          <button
            key={item.path}
            onClick={() => setLocation(item.path)}
            data-testid={`nav-${item.label.toLowerCase()}`}
            aria-label={`${item.label}${isActive ? ', page actuelle' : ''}`}
            aria-describedby={`nav-desc-${item.path.replace('/', 'home')}`}
            aria-current={isActive ? 'page' : undefined}
            role="tab"
            aria-selected={isActive}
            className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-lg min-h-12 hover-elevate active-elevate-2 transition-colors ${
              isActive ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Icon className={`w-6 h-6 ${isActive ? "fill-primary" : ""}`} aria-hidden="true" />
            <span className="text-xs font-medium">{item.label}</span>
            <span 
              id={`nav-desc-${item.path.replace('/', 'home')}`}
              className="sr-only"
            >
              {item.description}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
