import PuzzleCard from '../PuzzleCard';

export default function PuzzleCardExample() {
  return (
    <div className="p-4">
      <PuzzleCard
        title="Puzzle du jour"
        difficulty="Moyen"
        rating={1350}
        streak={5}
        onClick={() => console.log('Starting puzzle')}
      />
    </div>
  );
}
