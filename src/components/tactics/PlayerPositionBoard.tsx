
import React, { useState } from 'react';
import { TeamPosition } from './TacticsBoard';

interface PlayerPositionBoardProps {
  positions: TeamPosition[];
  onPositionUpdate: (id: string, newPos: { x: number, y: number }) => void;
  onPlayerClick: (id: string) => void;
  selectedPlayerId: string | null;
  teamColors: {
    primary: string;
    secondary: string;
  };
}

const PlayerPositionBoard: React.FC<PlayerPositionBoardProps> = ({
  positions,
  onPositionUpdate,
  onPlayerClick,
  selectedPlayerId,
  teamColors
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [draggedPlayerId, setDraggedPlayerId] = useState<string | null>(null);
  
  const handleDragStart = (id: string) => {
    setIsDragging(true);
    setDraggedPlayerId(id);
  };
  
  const handleDragEnd = () => {
    setIsDragging(false);
    setDraggedPlayerId(null);
  };
  
  const handleDrag = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    
    if (!isDragging || id !== draggedPlayerId) return;
    
    // Get the position within the pitch element
    const pitch = e.currentTarget.parentElement;
    if (!pitch) return;
    
    const rect = pitch.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Update the position (constrained to the pitch)
    const newX = Math.max(5, Math.min(95, x));
    const newY = Math.max(5, Math.min(95, y));
    
    onPositionUpdate(id, { x: newX, y: newY });
  };
  
  return (
    <div className="w-full h-[500px] bg-pitch relative rounded-lg overflow-hidden border border-border">
      {/* Pitch markings */}
      <div className="absolute inset-0 pitch-pattern"></div>
      
      {/* Center circle */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-pitch-lines rounded-full"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-pitch-lines rounded-full"></div>
      
      {/* Center line */}
      <div className="absolute top-1/2 left-0 transform -translate-y-0.5 w-full h-1 bg-pitch-lines"></div>
      
      {/* Penalty areas */}
      <div className="absolute top-[10%] left-1/2 transform -translate-x-1/2 w-48 h-20 border-2 border-pitch-lines"></div>
      <div className="absolute bottom-[10%] left-1/2 transform -translate-x-1/2 w-48 h-20 border-2 border-pitch-lines"></div>
      
      {/* Goal areas */}
      <div className="absolute top-[15%] left-1/2 transform -translate-x-1/2 w-24 h-8 border-2 border-pitch-lines"></div>
      <div className="absolute bottom-[15%] left-1/2 transform -translate-x-1/2 w-24 h-8 border-2 border-pitch-lines"></div>
      
      {/* Player positions */}
      {positions.map((pos) => (
        <div 
          key={pos.id}
          className={`player-dot ${selectedPlayerId === pos.id ? 'ring-2 ring-yellow-400 scale-125' : ''} cursor-move`}
          style={{
            left: `${pos.position.x}%`,
            top: `${pos.position.y}%`,
            transform: 'translate(-50%, -50%)',
            backgroundColor: teamColors.primary,
            color: teamColors.secondary,
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '0.7rem',
            position: 'absolute',
            border: '2px solid',
            borderColor: teamColors.secondary,
            zIndex: selectedPlayerId === pos.id ? 10 : 1,
          }}
          onClick={() => onPlayerClick(pos.id)}
          draggable="true"
          onDragStart={() => handleDragStart(pos.id)}
          onDrag={(e) => handleDrag(e, pos.id)}
          onDragEnd={handleDragEnd}
        >
          <span className="sr-only">{pos.role}</span>
          {pos.role}
          
          {/* Player name label */}
          <div className="absolute -bottom-5 text-white text-[10px] whitespace-nowrap font-normal">
            {pos.playerName || 'No player'}
          </div>
          
          {/* Duty indicator */}
          {pos.duty && (
            <div 
              className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
              style={{
                backgroundColor: 
                  pos.duty === 'Attack' ? 'rgb(220, 38, 38)' : // red
                  pos.duty === 'Support' ? 'rgb(234, 179, 8)' : // yellow
                  'rgb(22, 163, 74)', // green for Defend
              }}
            ></div>
          )}
          
          {/* Role indicator */}
          {pos.specificRole && (
            <div className="absolute -top-5 text-white text-[8px] whitespace-nowrap font-light">
              {pos.specificRole.split(' ')[0]}
            </div>
          )}
        </div>
      ))}
      
      {/* Name label for the selected player */}
      {selectedPlayerId && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-background/80 rounded-md px-3 py-1 text-sm">
          {positions.find(p => p.id === selectedPlayerId)?.playerName || 'No player assigned'}
        </div>
      )}
    </div>
  );
};

export default PlayerPositionBoard;
