import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Crown } from "lucide-react";

export default function Onboarding() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4">
            <Crown className="w-14 h-14 text-primary" />
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight">
            Checkers Pro
          </h1>
          
          <p className="text-lg text-muted-foreground">
            Jouez aux dames.<br />
            Améliorez votre jeu.<br />
            Amusez-vous!
          </p>
        </div>

        <div className="space-y-3 pt-8">
          <Button 
            className="w-full h-12 text-base"
            onClick={() => setLocation("/")}
            data-testid="button-get-started"
          >
            Commencer
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full h-12 text-base"
            onClick={() => setLocation("/")}
            data-testid="button-login"
          >
            Se Connecter
          </Button>
        </div>

        <p className="text-xs text-muted-foreground pt-4">
          En continuant, vous acceptez nos conditions d'utilisation
        </p>
      </div>
    </div>
  );
}
