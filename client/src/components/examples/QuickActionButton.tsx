import QuickActionButton from '../QuickActionButton';
import { Zap } from 'lucide-react';

export default function QuickActionButtonExample() {
  return (
    <div className="p-4">
      <QuickActionButton
        icon={Zap}
        label="Partie Rapide"
        onClick={() => console.log('Quick play clicked')}
      />
    </div>
  );
}
