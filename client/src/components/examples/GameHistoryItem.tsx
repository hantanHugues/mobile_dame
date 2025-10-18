import GameHistoryItem from '../GameHistoryItem';

export default function GameHistoryItemExample() {
  return (
    <div className="p-4">
      <GameHistoryItem
        opponentName="Marie Martin"
        opponentRating={1380}
        result="win"
        timeAgo="Il y a 2h"
        gameType="Blitz"
        onClick={() => console.log('View game details')}
      />
    </div>
  );
}
