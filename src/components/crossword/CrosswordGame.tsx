import React, { useState, useEffect, useCallback } from 'react';
import { CrosswordGrid, GridCell } from './Grid';
import { Clues } from './Clues';
import { GameControls } from './GameControls';
import { GameTimer } from './GameTimer';
import { CrosswordPuzzle, CrosswordClue } from '@/data/crosswords';
import { toast } from 'sonner';

interface CrosswordGameProps {
  puzzle: CrosswordPuzzle;
  onPuzzleComplete: (time: number, hintsUsed: number) => void;
}

export const CrosswordGame: React.FC<CrosswordGameProps> = ({
  puzzle,
  onPuzzleComplete
}) => {
  const [grid, setGrid] = useState<GridCell[][]>([]);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const [selectedClue, setSelectedClue] = useState<CrosswordClue | null>(null);
  const [selectedDirection, setSelectedDirection] = useState<'across' | 'down'>('across');
  const [isPencilMode, setIsPencilMode] = useState(false);
  const [completedClues, setCompletedClues] = useState<Set<string>>(new Set());
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showTimer, setShowTimer] = useState(true);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Initialize grid
  useEffect(() => {
    const newGrid: GridCell[][] = [];
    for (let row = 0; row < puzzle.size; row++) {
      newGrid[row] = [];
      for (let col = 0; col < puzzle.size; col++) {
        const solutionLetter = puzzle.solution[row][col];
        newGrid[row][col] = {
          letter: '',
          isBlocked: solutionLetter === '',
          number: undefined,
          isHighlighted: false,
          isSelected: false,
          isCorrect: undefined,
          isPencil: false
        };
      }
    }

    // Add clue numbers
    puzzle.clues.forEach(clue => {
      newGrid[clue.row][clue.col].number = clue.number;
    });

    setGrid(newGrid);
    
    // Find first playable cell
    for (let row = 0; row < puzzle.size; row++) {
      for (let col = 0; col < puzzle.size; col++) {
        if (!newGrid[row][col].isBlocked) {
          setSelectedCell({ row, col });
          const firstClue = puzzle.clues.find(c => c.row === row && c.col === col && c.direction === 'across');
          if (firstClue) {
            setSelectedClue(firstClue);
          }
          return;
        }
      }
    }
  }, [puzzle]);

  // Update highlighting
  useEffect(() => {
    if (!selectedCell || !selectedClue) return;

    const newGrid = [...grid];
    // Clear previous highlighting
    for (let row = 0; row < puzzle.size; row++) {
      for (let col = 0; col < puzzle.size; col++) {
        newGrid[row][col].isHighlighted = false;
        newGrid[row][col].isSelected = false;
      }
    }

    // Highlight current word
    const { row, col } = selectedCell;
    newGrid[row][col].isSelected = true;

    if (selectedDirection === 'across') {
      // Highlight across word
      let startCol = col;
      while (startCol > 0 && !newGrid[row][startCol - 1].isBlocked) startCol--;
      let endCol = col;
      while (endCol < puzzle.size - 1 && !newGrid[row][endCol + 1].isBlocked) endCol++;
      
      for (let c = startCol; c <= endCol; c++) {
        if (!newGrid[row][c].isBlocked) {
          newGrid[row][c].isHighlighted = true;
        }
      }
    } else {
      // Highlight down word
      let startRow = row;
      while (startRow > 0 && !newGrid[startRow - 1][col].isBlocked) startRow--;
      let endRow = row;
      while (endRow < puzzle.size - 1 && !newGrid[endRow + 1][col].isBlocked) endRow++;
      
      for (let r = startRow; r <= endRow; r++) {
        if (!newGrid[r][col].isBlocked) {
          newGrid[r][col].isHighlighted = true;
        }
      }
    }

    setGrid(newGrid);
  }, [selectedCell, selectedClue, selectedDirection, grid.length]);

  const handleCellClick = (row: number, col: number) => {
    setSelectedCell({ row, col });
    
    // Find clue for this cell
    const acrossClue = puzzle.clues.find(c => 
      c.direction === 'across' && 
      c.row === row && 
      col >= c.col && 
      col < c.col + c.answer.length
    );
    
    const downClue = puzzle.clues.find(c => 
      c.direction === 'down' && 
      c.col === col && 
      row >= c.row && 
      row < c.row + c.answer.length
    );

    if (selectedDirection === 'across' && acrossClue) {
      setSelectedClue(acrossClue);
    } else if (downClue) {
      setSelectedClue(downClue);
      setSelectedDirection('down');
    } else if (acrossClue) {
      setSelectedClue(acrossClue);
      setSelectedDirection('across');
    }
  };

  const handleCellChange = (row: number, col: number, value: string) => {
    const newGrid = [...grid];
    newGrid[row][col].letter = value;
    newGrid[row][col].isPencil = isPencilMode;
    newGrid[row][col].isCorrect = undefined;
    
    setGrid(newGrid);
    checkForCompletedClues(newGrid);
  };

  const handleClueClick = (clue: CrosswordClue) => {
    setSelectedClue(clue);
    setSelectedDirection(clue.direction);
    setSelectedCell({ row: clue.row, col: clue.col });
  };

  const handleDirectionToggle = () => {
    setSelectedDirection(prev => prev === 'across' ? 'down' : 'across');
  };

  const handleNavigate = (direction: 'up' | 'down' | 'left' | 'right') => {
    if (!selectedCell) return;

    const { row, col } = selectedCell;
    let newRow = row;
    let newCol = col;

    switch (direction) {
      case 'up': newRow = Math.max(0, row - 1); break;
      case 'down': newRow = Math.min(puzzle.size - 1, row + 1); break;
      case 'left': newCol = Math.max(0, col - 1); break;
      case 'right': newCol = Math.min(puzzle.size - 1, col + 1); break;
    }

    if (newRow !== row || newCol !== col) {
      if (!grid[newRow][newCol].isBlocked) {
        setSelectedCell({ row: newRow, col: newCol });
        
        // Update selected clue if necessary
        const newClue = puzzle.clues.find(c => 
          c.direction === selectedDirection &&
          c.row === (selectedDirection === 'across' ? newRow : c.row) &&
          c.col === (selectedDirection === 'down' ? newCol : c.col)
        );
        
        if (newClue) {
          setSelectedClue(newClue);
        }
      }
    }
  };

  const checkForCompletedClues = (currentGrid: GridCell[][]) => {
    const newCompleted = new Set<string>();
    
    puzzle.clues.forEach(clue => {
      let isComplete = true;
      let matchesSolution = true;
      
      for (let i = 0; i < clue.answer.length; i++) {
        const row = clue.direction === 'across' ? clue.row : clue.row + i;
        const col = clue.direction === 'across' ? clue.col + i : clue.col;
        
        if (!currentGrid[row][col].letter) {
          isComplete = false;
          break;
        }
        
        if (currentGrid[row][col].letter !== clue.answer[i]) {
          matchesSolution = false;
        }
      }
      
      if (isComplete) {
        const clueKey = `${clue.direction}-${clue.number}`;
        newCompleted.add(clueKey);
        
        // Update cell correctness
        for (let i = 0; i < clue.answer.length; i++) {
          const row = clue.direction === 'across' ? clue.row : clue.row + i;
          const col = clue.direction === 'across' ? clue.col + i : clue.col;
          currentGrid[row][col].isCorrect = matchesSolution;
          currentGrid[row][col].isIncorrect = !matchesSolution;
        }
      }
    });
    
    setCompletedClues(newCompleted);
    
    // Check if puzzle is complete
    const allCluesComplete = puzzle.clues.every(clue => {
      const clueKey = `${clue.direction}-${clue.number}`;
      return newCompleted.has(clueKey) && (() => {
        for (let i = 0; i < clue.answer.length; i++) {
          const row = clue.direction === 'across' ? clue.row : clue.row + i;
          const col = clue.direction === 'across' ? clue.col + i : clue.col;
          if (currentGrid[row][col].letter !== clue.answer[i]) return false;
        }
        return true;
      })();
    });
    
    if (allCluesComplete && !isCompleted) {
      setIsCompleted(true);
      setIsTimerRunning(false);
      toast.success('Congratulations! You completed the puzzle!');
      onPuzzleComplete(timeElapsed, hintsUsed);
    }
  };

  const handleCheckPuzzle = () => {
    let errors = 0;
    const newGrid = [...grid];
    
    for (let row = 0; row < puzzle.size; row++) {
      for (let col = 0; col < puzzle.size; col++) {
        if (!newGrid[row][col].isBlocked && newGrid[row][col].letter) {
          if (newGrid[row][col].letter === puzzle.solution[row][col]) {
            newGrid[row][col].isCorrect = true;
            newGrid[row][col].isIncorrect = false;
          } else {
            newGrid[row][col].isCorrect = false;
            newGrid[row][col].isIncorrect = true;
            errors++;
          }
        }
      }
    }
    
    setGrid(newGrid);
    if (errors > 0) {
      toast.error(`Found ${errors} incorrect letters`);
    } else {
      toast.success('All letters are correct!');
    }
  };

  const handleRevealLetter = () => {
    if (!selectedCell) return;
    
    const { row, col } = selectedCell;
    if (grid[row][col].isBlocked) return;
    
    const newGrid = [...grid];
    newGrid[row][col].letter = puzzle.solution[row][col];
    newGrid[row][col].isPencil = false;
    newGrid[row][col].isCorrect = true;
    
    setGrid(newGrid);
    setHintsUsed(prev => prev + 1);
    checkForCompletedClues(newGrid);
    
    // Move to next cell
    handleNavigate(selectedDirection === 'across' ? 'right' : 'down');
  };

  const handleRevealWord = () => {
    if (!selectedClue) return;
    
    const newGrid = [...grid];
    for (let i = 0; i < selectedClue.answer.length; i++) {
      const row = selectedClue.direction === 'across' ? selectedClue.row : selectedClue.row + i;
      const col = selectedClue.direction === 'across' ? selectedClue.col + i : selectedClue.col;
      
      newGrid[row][col].letter = selectedClue.answer[i];
      newGrid[row][col].isPencil = false;
      newGrid[row][col].isCorrect = true;
    }
    
    setGrid(newGrid);
    setHintsUsed(prev => prev + 1);
    checkForCompletedClues(newGrid);
  };

  const handleClearPuzzle = () => {
    const newGrid = [...grid];
    for (let row = 0; row < puzzle.size; row++) {
      for (let col = 0; col < puzzle.size; col++) {
        if (!newGrid[row][col].isBlocked) {
          newGrid[row][col].letter = '';
          newGrid[row][col].isPencil = false;
          newGrid[row][col].isCorrect = undefined;
          newGrid[row][col].isIncorrect = false;
        }
      }
    }
    setGrid(newGrid);
    setCompletedClues(new Set());
    setIsCompleted(false);
    setHintsUsed(0);
    setTimeElapsed(0);
    setIsTimerRunning(true);
  };

  const handleTogglePencil = () => {
    setIsPencilMode(prev => !prev);
  };

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-gray-800">{puzzle.title}</h1>
        <p className="text-gray-600">
          Difficulty: <span className="capitalize font-semibold">{puzzle.difficulty}</span>
          {puzzle.theme && ` | Theme: ${puzzle.theme}`}
        </p>
      </div>

      <GameControls
        onCheckPuzzle={handleCheckPuzzle}
        onRevealLetter={handleRevealLetter}
        onRevealWord={handleRevealWord}
        onClearPuzzle={handleClearPuzzle}
        onTogglePencil={handleTogglePencil}
        isPencilMode={isPencilMode}
        showTimer={showTimer}
        timeElapsed={timeElapsed}
        onToggleTimer={() => setShowTimer(!showTimer)}
        isCompleted={isCompleted}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-1">
          <CrosswordGrid
            grid={grid}
            selectedCell={selectedCell}
            selectedDirection={selectedDirection}
            onCellClick={handleCellClick}
            onCellChange={handleCellChange}
            onDirectionToggle={handleDirectionToggle}
            onNavigate={handleNavigate}
          />
        </div>
        
        <div className="lg:col-span-2">
          <Clues
            clues={puzzle.clues}
            selectedClue={selectedClue}
            onClueClick={handleClueClick}
            completedClues={completedClues}
          />
        </div>
      </div>

      {showTimer && (
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3">
          <GameTimer 
            isRunning={isTimerRunning} 
            onTimeUpdate={setTimeElapsed}
          />
        </div>
      )}
    </div>
  );
};