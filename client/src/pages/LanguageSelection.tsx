import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export default function LanguageSelection() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>("fr");
  const [, setLocation] = useLocation();

  const languages: Language[] = [
    { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
    { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷" },
    { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳" },
    { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
    { code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺" },
    { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦" },
    { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇵🇹" },
    { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵" },
  ];

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
  };

  const handleContinue = () => {
    console.log("Selected language:", selectedLanguage);
    // TODO: Save language preference
    setLocation("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 flex flex-col items-center justify-center p-4">
      {/* Logo et titre */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 mx-auto mb-4 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
          <div className="text-3xl">👑</div>
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Draught Infinity</h1>
        <p className="text-lg text-muted-foreground">Choisissez votre langue</p>
        <p className="text-sm text-muted-foreground">Choose your language</p>
      </div>

      {/* Grille des langues */}
      <div className="w-full max-w-md mb-8">
        <div className="grid grid-cols-2 gap-3">
          {languages.map((language) => (
            <Card
              key={language.code}
              className={`p-4 cursor-pointer transition-all duration-200 hover-elevate active-elevate-2 ${
                selectedLanguage === language.code
                  ? "ring-2 ring-primary bg-primary/5 border-primary/30"
                  : "border-card-border hover:border-primary/20"
              }`}
              onClick={() => handleLanguageSelect(language.code)}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">{language.flag}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-foreground text-sm truncate">
                    {language.nativeName}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {language.name}
                  </div>
                </div>
                {selectedLanguage === language.code && (
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Bouton continuer */}
      <div className="w-full max-w-md">
        <Button
          onClick={handleContinue}
          className="w-full h-12 text-base font-semibold"
          disabled={!selectedLanguage}
        >
          Continuer
        </Button>
        
        {/* Indicateur de progression */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
          <div className="w-2 h-2 bg-muted rounded-full"></div>
          <div className="w-2 h-2 bg-muted rounded-full"></div>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-2">
          Étape 1 sur 3
        </p>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-xs text-muted-foreground">
          Vous pourrez changer la langue plus tard dans les paramètres
        </p>
      </div>
    </div>
  );
}
