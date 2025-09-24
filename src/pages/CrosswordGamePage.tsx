import React, { useState } from 'react';
import { CrosswordGame } from '@/components/crossword/CrosswordGame';
import { PuzzleSelector } from '@/components/crossword/PuzzleSelector';
import { CrosswordPuzzle } from '@/data/crosswords';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Trophy } from 'lucide-react';
import { toast } from 'sonner';

const CrosswordGamePage: React.FC = () => {
  const [selectedPuzzle, setSelectedPuzzle] = useState<CrosswordPuzzle | null>(null);
  const [gameStats, setGameStats] = useState({
    completed: 0,
    totalTime: 0,
    bestTime: Infinity as number | Infinity,
    hintsUsed: 0
  });

  const handlePuzzleSelect = (puzzle: CrosswordPuzzle) => {
    setSelectedPuzzle(puzzle);
  };

  const handlePuzzleComplete = (time: number, hintsUsed: number) => {
    setGameStats(prev => ({
      completed: prev.completed + 1,
      totalTime: prev.totalTime + time,
      bestTime: Math.min(prev.bestTime, time),
      hintsUsed: prev.hintsUsed + hintsUsed
    }));

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    toast.success(
      `Puzzle completed in ${minutes}:${seconds.toString().padStart(2, '0')}!`,
      {
        description: hintsUsed > 0 ? `You used ${hintsUsed} hint${hintsUsed > 1 ? 's' : ''}.` : 'Perfect! No hints used.'
      }
    );
  };

  const handleBackToSelector = () => {
    setSelectedPuzzle(null);
  };

  if (selectedPuzzle) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 z-10 bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-3">
            <Button
              variant="ghost"
              onClick={handleBackToSelector}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Puzzles
            </Button>
          </div>
        </div>
        
        <CrosswordGame 
          puzzle={selectedPuzzle}
          onPuzzleComplete={handlePuzzleComplete}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with stats */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold text-gray-800">Crossword Puzzles</h1>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span>{gameStats.completed} completed</span>
              </div>
              {gameStats.completed > 0 && (
                <>
                  <span>Avg: {Math.round(gameStats.totalTime / gameStats.completed / 60)}m</span>
                  {isFinite(gameStats.bestTime) && (
                    <span>Best: {Math.floor(gameStats.bestTime / 60)}:{(gameStats.bestTime % 60).toString().padStart(2, '0')}</span>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
        
        <PuzzleSelector onPuzzleSelect={handlePuzzleSelect} />
      </div>
    </div>
  );
};

export default CrosswordGamePage;