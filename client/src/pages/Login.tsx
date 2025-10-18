import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Mail, Lock, Eye, EyeOff, Crown } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Login() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    // TODO: Handle authentication
    setLocation("/home");
  };

  const handleGuestMode = () => {
    console.log("Guest mode");
    setLocation("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 flex flex-col items-center justify-center p-4">
      {/* Logo et titre */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 mx-auto mb-4 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
          <Crown className="w-10 h-10 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Draught Infinity</h1>
        <p className="text-lg text-muted-foreground">
          {isLogin ? "Connectez-vous à votre compte" : "Créez votre compte"}
        </p>
      </div>

      {/* Formulaire de connexion */}
      <Card className="w-full max-w-md p-6 mb-6">
        <div className="space-y-4">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Nom d'utilisateur</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Votre nom d'utilisateur"
                  value={formData.username}
                  onChange={(e) => handleInputChange("username", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="email"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {isLogin && (
            <div className="text-right">
              <button className="text-sm text-primary hover:underline">
                Mot de passe oublié ?
              </button>
            </div>
          )}
        </div>

        <Button
          onClick={handleSubmit}
          className="w-full mt-6 h-12 text-base font-semibold"
          disabled={!formData.email || !formData.password || (!isLogin && !formData.username)}
        >
          {isLogin ? "Se connecter" : "Créer le compte"}
        </Button>

        <div className="text-center mt-4">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            {isLogin ? "Pas de compte ? " : "Déjà un compte ? "}
            <span className="text-primary font-semibold">
              {isLogin ? "Créer un compte" : "Se connecter"}
            </span>
          </button>
        </div>
      </Card>

      {/* Mode invité */}
      <Card className="w-full max-w-md p-4 border-dashed border-muted-foreground/30">
        <div className="text-center">
          <h3 className="font-semibold text-foreground mb-2">Jouer en invité</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Commencez à jouer sans créer de compte. Vos progrès ne seront pas sauvegardés.
          </p>
          <Button
            variant="outline"
            onClick={handleGuestMode}
            className="w-full"
          >
            Continuer en invité
          </Button>
        </div>
      </Card>

      {/* Indicateur de progression */}
      <div className="flex items-center justify-center gap-2 mt-6">
        <div className="w-2 h-2 bg-muted rounded-full"></div>
        <div className="w-2 h-2 bg-primary rounded-full"></div>
        <div className="w-2 h-2 bg-muted rounded-full"></div>
      </div>
      <p className="text-center text-xs text-muted-foreground mt-2">
        Étape 2 sur 3
      </p>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-xs text-muted-foreground">
          En vous connectant, vous acceptez nos conditions d'utilisation
        </p>
      </div>
    </div>
  );
}
