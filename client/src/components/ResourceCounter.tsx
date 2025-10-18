import { LucideIcon } from "lucide-react";

interface ResourceCounterProps {
  icon: LucideIcon;
  value: number;
  maxValue?: number;
  color?: "primary" | "warning" | "destructive" | "success";
  showProgress?: boolean;
  onClick?: () => void;
}

export default function ResourceCounter({ 
  icon: Icon, 
  value, 
  maxValue,
  color = "primary",
  showProgress = false,
  onClick 
}: ResourceCounterProps) {
  const colorClasses = {
    primary: "text-primary bg-primary/10 border-primary/20",
    warning: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20", 
    destructive: "text-destructive bg-destructive/10 border-destructive/20",
    success: "text-green-500 bg-green-500/10 border-green-500/20"
  };

  const displayValue = maxValue ? `${value}/${maxValue}` : value.toString();

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all hover-elevate active-elevate-2 ${colorClasses[color]}`}
      aria-label={`${displayValue} ${maxValue ? 'sur ' + maxValue : ''}`}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
      <span className="text-sm font-semibold font-mono">
        {displayValue}
      </span>
      {showProgress && maxValue && (
        <div className="w-8 h-1 bg-black/20 rounded-full overflow-hidden ml-1">
          <div 
            className="h-full bg-current transition-all duration-300"
            style={{ width: `${(value / maxValue) * 100}%` }}
          />
        </div>
      )}
    </button>
  );
}
