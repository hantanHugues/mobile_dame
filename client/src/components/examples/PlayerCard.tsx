import PlayerCard from '../PlayerCard';

export default function PlayerCardExample() {
  return (
    <div className="p-4">
      <PlayerCard
        name="Jean Dupont"
        rating={1450}
        isActive={true}
        capturedPieces={2}
        timeRemaining="3:45"
      />
    </div>
  );
}
