import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: "up" | "down" | "neutral";
}

export default function StatCard({ icon: Icon, label, value, trend }: StatCardProps) {
  return (
    <Card className="p-3 flex items-center gap-3">
      <div className="bg-primary/10 p-2 rounded-lg">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-lg font-bold font-mono" data-testid={`stat-${label.toLowerCase()}`}>
          {value}
        </p>
      </div>
    </Card>
  );
}
