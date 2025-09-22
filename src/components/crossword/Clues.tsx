import React from 'react';
import { CrosswordClue } from '@/data/crosswords';
import { cn } from '@/lib/utils';

interface CluesProps {
  clues: CrosswordClue[];
  selectedClue: CrosswordClue | null;
  onClueClick: (clue: CrosswordClue) => void;
  completedClues: Set<string>;
}

export const Clues: React.FC<CluesProps> = ({
  clues,
  selectedClue,
  onClueClick,
  completedClues
}) => {
  const acrossClues = clues.filter(clue => clue.direction === 'across');
  const downClues = clues.filter(clue => clue.direction === 'down');

  const ClueItem = ({ clue }: { clue: CrosswordClue }) => {
    const isCompleted = completedClues.has(`${clue.direction}-${clue.number}`);
    const isSelected = selectedClue?.number === clue.number && selectedClue?.direction === clue.direction;

    return (
      <div
        className={cn(
          "p-2 rounded cursor-pointer transition-colors",
          "hover:bg-gray-100",
          isSelected && "bg-blue-100 border-l-4 border-blue-500",
          isCompleted && "bg-green-50 text-green-700"
        )}
        onClick={() => onClueClick(clue)}
      >
        <span className="font-bold">{clue.number}.</span> {clue.text}
        {isCompleted && <span className="ml-2 text-green-500">✓</span>}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 h-full">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Clues</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-blue-600">Across</h3>
          <div className="space-y-1">
            {acrossClues.map(clue => (
              <ClueItem key={`across-${clue.number}`} clue={clue} />
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-3 text-red-600">Down</h3>
          <div className="space-y-1">
            {downClues.map(clue => (
              <ClueItem key={`down-${clue.number}`} clue={clue} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};