'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Balloon from '@/components/Balloon';

type Player = 'X' | 'O';
type Board = (Player | null)[];

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function TicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);
  const [balloons, setBalloons] = useState<number[]>([]);

  const checkWinner = (squares: Board): Player | 'Draw' | null => {
    for (let [a, b, c] of winningCombinations) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (squares.every((square) => square !== null)) {
      return 'Draw';
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameResult = checkWinner(newBoard);
    if (gameResult) {
      setWinner(gameResult);
      if (gameResult !== 'Draw') {
        launchBalloons();
      }
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const launchBalloons = () => {
    const balloonCount = 20;
    const newBalloons = Array.from({ length: balloonCount }, (_, i) => Date.now() + i);
    setBalloons(newBalloons);
  };

  const removeBalloon = (id: number) => {
    setBalloons((prev) => prev.filter((b) => b !== id));
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setBalloons([]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {balloons.map((id) => (
        <Balloon key={id} onComplete={() => removeBalloon(id)} />
      ))}
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Tic Tac Toe</CardTitle>
          <CardDescription>Two players, one winner!</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {winner && (
            <Alert className="text-center">
              <AlertTitle>
                {winner === 'Draw' ? "It's a Draw!" : `Congratulations! Player ${winner} Wins! 🎉`}
              </AlertTitle>
              <AlertDescription>Great game! Play again?</AlertDescription>
            </Alert>
          )}
          <div className="text-center text-xl font-semibold">
            {!winner && `Current Player: ${currentPlayer}`}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {board.map((value, index) => (
              <button
                key={index}
                onClick={() => handleClick(index)}
                disabled={!!value || !!winner}
                className="aspect-square text-4xl font-bold rounded-lg border-2 border-zinc-300 hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {value}
              </button>
            ))}
          </div>
          <div className="flex justify-center">
            <Button onClick={resetGame} size="lg">
              Reset Game
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
