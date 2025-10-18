import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuickActionButtonProps {
  icon: LucideIcon;
  label: string;
  variant?: "default" | "outline" | "secondary";
  onClick?: () => void;
}

export default function QuickActionButton({ 
  icon: Icon, 
  label, 
  variant = "default",
  onClick 
}: QuickActionButtonProps) {
  return (
    <Button 
      variant={variant}
      className={`h-auto py-3 px-4 flex flex-col items-center gap-2 hover-elevate active-elevate-2 ${
        variant === "outline" ? "border-2 border-primary/30 bg-card text-foreground" : ""
      }`}
      onClick={onClick}
      data-testid={`button-${label.toLowerCase().replace(/\s/g, '-')}`}
      aria-label={label}
    >
      <Icon className={`w-6 h-6 ${variant === "outline" ? "text-primary" : ""}`} aria-hidden="true" />
      <span className={`text-xs font-medium ${variant === "outline" ? "text-foreground" : ""}`}>{label}</span>
    </Button>
  );
}
