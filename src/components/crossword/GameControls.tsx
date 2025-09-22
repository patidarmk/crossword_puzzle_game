import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  Lightbulb, 
  Eraser, 
  Clock, 
  RotateCcw,
  Eye,
  EyeOff,
  Pencil
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface GameControlsProps {
  onCheckPuzzle: () => void;
  onRevealLetter: () => void;
  onRevealWord: () => void;
  onClearPuzzle: () => void;
  onTogglePencil: () => void;
  isPencilMode: boolean;
  showTimer: boolean;
  timeElapsed: number;
  onToggleTimer: () => void;
  isCompleted: boolean;
}

export const GameControls: React.FC<GameControlsProps> = ({
  onCheckPuzzle,
  onRevealLetter,
  onRevealWord,
  onClearPuzzle,
  onTogglePencil,
  isPencilMode,
  showTimer,
  timeElapsed,
  onToggleTimer,
  isCompleted
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={onCheckPuzzle}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          disabled={isCompleted}
        >
          <CheckCircle className="w-4 h-4" />
          Check Puzzle
        </Button>

        <Button
          onClick={onRevealLetter}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          disabled={isCompleted}
        >
          <Lightbulb className="w-4 h-4" />
          Reveal Letter
        </Button>

        <Button
          onClick={onRevealWord}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          disabled={isCompleted}
        >
          <Eye className="w-4 h-4" />
          Reveal Word
        </Button>

        <Button
          onClick={onTogglePencil}
          variant={isPencilMode ? "default" : "outline"}
          size="sm"
          className="flex items-center gap-2"
          disabled={isCompleted}
        >
          <Pencil className="w-4 h-4" />
          Pencil Mode
        </Button>

        <Button
          onClick={onClearPuzzle}
          variant="outline"
          size="sm"
          className="flex items-center gap-2 text-red-600"
        >
          <Eraser className="w-4 h-4" />
          Clear All
        </Button>

        <div className="ml-auto flex items-center gap-2">
          <Button
            onClick={onToggleTimer}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Clock className="w-4 h-4" />
            {showTimer<applaa-write path="src/components/crossword/GameControls.tsx" description="Game controls and toolbar (completed)">
import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle, 
  Lightbulb, 
  Eraser, 
  Clock, 
  RotateCcw,
  Eye,
  EyeOff,
  Pencil
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface GameControlsProps {
  onCheckPuzzle: () => void;
  onRevealLetter: () => void;
  onRevealWord: () => void;
  onClearPuzzle: () => void;
  onTogglePencil: () => void;
  isPencilMode: boolean;
  showTimer: boolean;
  timeElapsed: number;
  onToggleTimer: () => void;
  isCompleted: boolean;
}

export const GameControls: React.FC<GameControlsProps> = ({
  onCheckPuzzle,
  onRevealLetter,
  onRevealWord,
  onClearPuzzle,
  onTogglePencil,
  isPencilMode,
  showTimer,
  timeElapsed,
  onToggleTimer,
  isCompleted
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={onCheckPuzzle}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          disabled={isCompleted}
        >
          <CheckCircle className="w-4 h-4" />
          Check Puzzle
        </Button>

        <Button
          onClick={onRevealLetter}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          disabled={isCompleted}
        >
          <Lightbulb className="w-4 h-4" />
          Reveal Letter
        </Button>

        <Button
          onClick={onRevealWord}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          disabled={isCompleted}
        >
          <Eye className="w-4 h-4" />
          Reveal Word
        </Button>

        <Button
          onClick={onTogglePencil}
          variant={isPencilMode ? "default" : "outline"}
          size="sm"
          className="flex items-center gap-2"
          disabled={isCompleted}
        >
          <Pencil className="w-4 h-4" />
          Pencil Mode
        </Button>

        <Button
          onClick={onClearPuzzle}
          variant="outline"
          size="sm"
          className="flex items-center gap-2 text-red-600"
        >
          <Eraser className="w-4 h-4" />
          Clear All
        </Button>

        <div className="ml-auto flex items-center gap-2">
          <Button
            onClick={onToggleTimer}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Clock className="w-4 h-4" />
            {showTimer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>
          
          {showTimer && (
            <div className="text-lg font-mono font-bold text-gray-700">
              {formatTime(timeElapsed)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};