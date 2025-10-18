import { useState } from "react";
import { Crown } from "lucide-react";

type PieceType = "red" | "black" | "red-king" | "black-king" | null;

interface BoardSquare {
  piece: PieceType;
  row: number;
  col: number;
}

export default function CheckersBoard() {
  const [board, setBoard] = useState<BoardSquare[][]>(() => {
    const initialBoard: BoardSquare[][] = [];
    for (let row = 0; row < 8; row++) {
      initialBoard[row] = [];
      for (let col = 0; col < 8; col++) {
        let piece: PieceType = null;
        
        if ((row + col) % 2 === 1) {
          if (row < 3) piece = "black";
          else if (row > 4) piece = "red";
        }
        
        initialBoard[row][col] = { piece, row, col };
      }
    }
    return initialBoard;
  });

  const [selectedSquare, setSelectedSquare] = useState<{ row: number; col: number } | null>(null);

  const getPieceDescription = (piece: PieceType) => {
    if (!piece) return "vide";
    if (piece.includes("king")) return `dame ${piece.includes("red") ? "rouge" : "noire"}`;
    return `pion ${piece === "red" ? "rouge" : "noir"}`;
  };

  const getSquareLabel = (row: number, col: number, piece: PieceType) => {
    const position = `${String.fromCharCode(65 + col)}${8 - row}`;
    return `Case ${position}, ${getPieceDescription(piece)}`;
  };

  const handleSquareClick = (row: number, col: number) => {
    const square = board[row][col];
    
    if (selectedSquare) {
      if (selectedSquare.row === row && selectedSquare.col === col) {
        setSelectedSquare(null);
      } else {
        console.log(`Move piece from ${selectedSquare.row},${selectedSquare.col} to ${row},${col}`);
        setSelectedSquare(null);
      }
    } else if (square.piece) {
      setSelectedSquare({ row, col });
    }
  };

  const isSelected = (row: number, col: number) => {
    return selectedSquare?.row === row && selectedSquare?.col === col;
  };

  return (
    <div className="w-full max-w-md mx-auto aspect-square">
      <div 
        className="grid grid-cols-8 gap-0 w-full h-full border-2 border-card-border rounded-lg overflow-hidden"
        role="grid"
        aria-label="Plateau de dames 8x8"
        aria-describedby="board-instructions"
      >
        {board.map((row, rowIndex) =>
          row.map((square, colIndex) => {
            const isDark = (rowIndex + colIndex) % 2 === 1;
            const selected = isSelected(rowIndex, colIndex);
            
            return (
              <button
                key={`${rowIndex}-${colIndex}`}
                onClick={() => handleSquareClick(rowIndex, colIndex)}
                data-testid={`square-${rowIndex}-${colIndex}`}
                role="gridcell"
                aria-label={getSquareLabel(rowIndex, colIndex, square.piece)}
                aria-pressed={selected}
                aria-describedby={square.piece ? `piece-${rowIndex}-${colIndex}` : undefined}
                className={`relative aspect-square flex items-center justify-center ${
                  isDark ? "bg-[hsl(30,25%,25%)]" : "bg-[hsl(35,40%,65%)]"
                } ${selected ? "ring-2 ring-primary ring-inset" : ""} active-elevate-2`}
              >
                {square.piece && (
                  <>
                    <div
                      className={`w-[70%] h-[70%] rounded-full flex items-center justify-center shadow-lg ${
                        square.piece.startsWith("red")
                          ? "bg-destructive"
                          : "bg-foreground"
                      }`}
                    >
                      {square.piece.endsWith("king") && (
                        <Crown className="w-[60%] h-[60%] text-yellow-400" aria-hidden="true" />
                      )}
                    </div>
                    <span 
                      id={`piece-${rowIndex}-${colIndex}`}
                      className="sr-only"
                    >
                      {getPieceDescription(square.piece)} {selected ? "sélectionnée" : ""}
                    </span>
                  </>
                )}
              </button>
            );
          })
        )}
        <div id="board-instructions" className="sr-only">
          Plateau de jeu de dames. Touchez une pièce pour la sélectionner, puis touchez une case vide pour la déplacer.
        </div>
      </div>
    </div>
  );
}
