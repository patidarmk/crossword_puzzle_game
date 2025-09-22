import React, { useState } from 'react';
import { CrosswordPuzzle, crosswordPuzzles, getDailyPuzzle } from '@/data/crosswords';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Trophy, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PuzzleSelectorProps {
  onPuzzleSelect: (puzzle: CrosswordPuzzle) => void;
}

export const PuzzleSelector: React.FC<PuzzleSelectorProps> = ({ onPuzzleSelect }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  
  const filteredPuzzles = selectedDifficulty === 'all' 
    ? crosswordPuzzles 
    : crosswordPuzzles.filter(p => p.difficulty === selectedDifficulty);

  const dailyPuzzle = getDailyPuzzle();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const PuzzleCard = ({ puzzle, isDaily = false }: { puzzle: CrosswordPuzzle; isDaily?: boolean }) => (
    <Card className={cn(
      "hover:shadow-lg transition-shadow cursor-pointer",
      isDaily && "ring-2 ring-blue-500"
    )}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{puzzle.title}</CardTitle>
          {isDaily && (
            <div className="flex items-center gap-1 text-blue-600">
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium">Daily</span>
            </div>
          )}
        </div>
        <CardDescription>
          {puzzle.theme && `Theme: ${puzzle.theme}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className={cn(
              "px-2 py-1 rounded-full text-xs font-medium capitalize",
              getDifficultyColor(puzzle.difficulty)
            )}>
              {puzzle.difficulty}
            </span>
            <span className="text-sm text-gray-500">
              {puzzle.size}×{puzzle.size} grid
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>{puzzle.clues.length} clues</span>
            <span>~{Math.round(puzzle.clues.length * 0.8)} min</span>
          </div>
          
          <Button 
            onClick={() => onPuzzleSelect(puzzle)}
            className="w-full"
            variant={isDaily ? "default" : "outline"}
          >
            {isDaily ? "Play Daily Puzzle" : "Play Puzzle"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Crossword Puzzles</h1>
        <p className="text-gray-600">Choose your puzzle and challenge your mind</p>
      </div>

      {/* Daily Puzzle Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-blue-600" />
          Daily Puzzle
        </h2>
        <div className="max-w-md mx-auto">
          <PuzzleCard puzzle={dailyPuzzle} isDaily={true} />
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mb-6">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <Button
            variant={selectedDifficulty === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedDifficulty('all')}
            size="sm"
          >
            All Levels
          </Button>
          <Button
            variant={selectedDifficulty === 'easy' ? 'default' : 'outline'}
            onClick={() => setSelectedDifficulty('easy')}
            size="sm"
          >
            Easy
          </Button>
          <Button
            variant={selectedDifficulty === 'medium' ? 'default' : 'outline'}
            onClick={() => setSelectedDifficulty('medium')}
            size="sm"
          >
            Medium
          </Button>
          <Button
            variant={selectedDifficulty === 'hard' ? 'default' : 'outline'}
            onClick={() => setSelectedDifficulty('hard')}
            size="sm"
          >
            Hard
          </Button>
        </div>
      </div>

      {/* Puzzle Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPuzzles.map(puzzle => (
          <PuzzleCard key={puzzle.id} puzzle={puzzle} />
        ))}
      </div>

      {filteredPuzzles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No puzzles found for the selected difficulty.</p>
        </div>
      )}
    </div>
  );
};