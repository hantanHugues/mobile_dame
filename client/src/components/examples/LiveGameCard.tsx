import LiveGameCard from '../LiveGameCard';

export default function LiveGameCardExample() {
  return (
    <div className="p-4">
      <LiveGameCard
        player1="Sophie Leroy"
        player1Rating={1850}
        player2="Thomas Bernard"
        player2Rating={1820}
        viewers={1240}
        tournamentName="Championnat National"
        onClick={() => console.log('Watching live game')}
      />
    </div>
  );
}
