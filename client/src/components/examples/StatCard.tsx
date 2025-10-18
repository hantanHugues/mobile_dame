import StatCard from '../StatCard';
import { Trophy } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="p-4">
      <StatCard
        icon={Trophy}
        label="Rating Blitz"
        value="1450"
      />
    </div>
  );
}
