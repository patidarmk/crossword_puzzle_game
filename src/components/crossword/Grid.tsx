import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

export interface GridCell {
  letter: string;
  isBlocked: boolean;
  number?: number;
  isHighlighted: boolean;
  isSelected: boolean;
  isCorrect?: boolean;
  isIncorrect?: boolean;
  isPencil?: boolean;
}

interface CrosswordGridProps {
  grid: GridCell[][];
  selectedCell: { row: number; col: number } | null;
  selectedDirection: 'across' | 'down';
  onCellClick: (row: number, col: number) => void;
  onCellChange: (row: number, col: number, value: string) => void;
  onDirectionToggle: () => void;
  onNavigate: (direction: 'up' | 'down' | 'left' | 'right') => void;
}

export const CrosswordGrid: React.FC<CrosswordGridProps> = ({
  grid,
  selectedCell,
  selectedDirection,
  onCellClick,
  onCellChange,
  onDirectionToggle,
  onNavigate
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[][]>([]);

  useEffect(() => {
    if (selectedCell) {
      const input = inputRefs.current[selectedCell.row]?.[selectedCell.col];
      if (input) {
        input.focus();
        input.select();
      }
    }
  }, [selectedCell]);

  const handleKeyDown = (e: React.KeyboardEvent, row: number, col: number) => {
    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        onNavigate('up');
        break;
      case 'ArrowDown':
        e.preventDefault();
        onNavigate('down');
        break;
      case 'ArrowLeft':
        e.preventDefault();
        onNavigate('left');
        break;
      case 'ArrowRight':
        e.preventDefault();
        onNavigate('right');
        break;
      case 'Tab':
        e.preventDefault();
        onDirectionToggle();
        break;
      case 'Backspace':
        if (!grid[row][col].letter) {
          e.preventDefault();
          onNavigate(selectedDirection === 'across' ? 'left' : 'up');
        }
        break;
      case ' ':
        e.preventDefault();
        onDirectionToggle();
        break;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, row: number, col: number) => {
    const value = e.target.value.toUpperCase().slice(-1);
    onCellChange(row, col, value);
    
    if (value && value.match(/[A-Z]/)) {
      // Auto-advance to next cell
      setTimeout(() => {
        onNavigate(selectedDirection === 'across' ? 'right' : 'down');
      }, 0);
    }
  };

  return (
    <div className="inline-block border-2 border-gray-800 bg-white shadow-lg">
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className="flex">
          {row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={cn(
                "relative w-10 h-10 border border-gray-300",
                cell.isBlocked && "bg-gray-800",
                !cell.isBlocked && "bg-white"
              )}
              onClick={() => !cell.isBlocked && onCellClick(rowIndex, colIndex)}
            >
              {cell.isBlocked ? (
                <div className="w-full h-full" />
              ) : (
                <>
                  {cell.number && (
                    <span className="absolute top-0 left-1 text-xs font-bold text-gray-600">
                      {cell.number}
                    </span>
                  )}
                  <input
                    ref={(el) => {
                      if (!inputRefs.current[rowIndex]) inputRefs.current[rowIndex] = [];
                      inputRefs.current[rowIndex][colIndex] = el;
                    }}
                    type="text"
                    value={cell.letter}
                    onChange={(e) => handleInputChange(e, rowIndex, colIndex)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, colIndex)}
                    className={cn(
                      "w-full h-full text-center font-bold text-lg uppercase",
                      "border-none outline-none bg-transparent",
                      "focus:bg-blue-100",
                      cell.isSelected && "bg-blue-200",
                      cell.isHighlighted && "bg-yellow-100",
                      cell.isCorrect && "bg-green-100 text-green-800",
                      cell.isIncorrect && "bg-red-100 text-red-800",
                      cell.isPencil && "text-gray-500 font-normal"
                    )}
                    maxLength={1}
                    disabled={cell.isBlocked}
                  />
                </>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};