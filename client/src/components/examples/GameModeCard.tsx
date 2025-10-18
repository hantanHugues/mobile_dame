import GameModeCard from '../GameModeCard';
import { Zap } from 'lucide-react';

export default function GameModeCardExample() {
  return (
    <div className="p-4">
      <GameModeCard
        icon={Zap}
        title="Bullet"
        timeControl="1 min"
        description="Partie ultra-rapide pour tester vos réflexes"
        onClick={() => console.log('Bullet mode selected')}
      />
    </div>
  );
}
