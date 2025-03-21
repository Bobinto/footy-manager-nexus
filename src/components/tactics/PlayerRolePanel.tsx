
import React from 'react';
import { Button } from '@/components/ui/button';
import { TeamPosition, roleInstructions } from './TacticsBoard';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

interface PlayerRolePanelProps {
  selectedPlayer: TeamPosition | undefined;
  playerRole: string;
  specificRole: string;
  playerDuty: 'Defend' | 'Support' | 'Attack';
  onRoleChange: (role: string) => void;
  onDutyChange: (duty: 'Defend' | 'Support' | 'Attack') => void;
}

const roleDescriptions: Record<string, string> = {
  'Sweeper Keeper': 'Acts as an additional outfield player when in possession, moving off their line to intercept through balls and clear danger.',
  'Defensive Keeper': 'Focuses on traditional goalkeeping duties, staying on the line and making saves rather than participating in build-up play.',
  'Traditional Keeper': 'Balances shot-stopping with distribution, maintaining a reliable presence in goal.',
  'Ball Playing Defender': 'Comfortable in possession, helps build attacks with progressive passing from the back.',
  'Stopper': 'Aggressively engages attackers, stepping out to intercept and challenge before they can turn.',
  'Cover': 'Sits deeper than other defenders, sweeping up behind the defensive line and covering for teammates.',
  'No-nonsense Defender': 'Focuses purely on defensive duties, clearing the ball to safety rather than attempting risky passes.',
  'Wing Back': 'Provides width and attacking support from deep positions, getting forward to create crossing opportunities.',
  'Inverted Wing Back': 'Moves infield when attacking to create overloads in central areas, offering unique passing angles.',
  'Full Back': 'Balances defensive responsibilities with occasional forward runs, maintaining team shape.',
  'Complete Wing Back': 'Excels in both attacking and defensive phases, requiring exceptional physical and technical attributes.',
  'Box to Box': 'Contributes in both defensive and attacking phases, covering large amounts of ground.',
  'Deep Lying Playmaker': 'Orchestrates attacks from deep positions, dictating tempo with precise passing.',
  'Ball Winner': 'Specializes in breaking up opposition attacks through tackles and interceptions.',
  'Advanced Playmaker': 'Creates goal-scoring opportunities for teammates with creative passing in the final third.',
  'Mezzala': 'Operates in half-spaces, driving forward from midfield to create attacking opportunities.',
  'Anchor Man': 'Sits in front of the defense, screening and breaking up attacks before they develop.',
  'Half Back': 'Drops between center-backs in possession, creating a back three and allowing full-backs to advance.',
  'Attacking Midfielder': 'Focuses on creating and scoring goals from central positions behind the striker.',
  'Shadow Striker': 'Makes runs beyond the main striker, acting as a second forward when attacking.',
  'Enganche': 'Traditional number 10 who stays central, dictating play with creative passing.',
  'Winger': 'Stays wide to stretch defenses, beating opponents and delivering crosses.',
  'Inside Forward': 'Starts wide but cuts inside into central areas, looking to score goals rather than cross.',
  'Wide Playmaker': 'Creates from wide positions but tends to come inside to find pockets of space.',
  'Wide Midfielder': 'Balances defensive duties with attacking support, maintaining team shape.',
  'Inverted Winger': 'Cuts inside from the wing onto stronger foot, creating shooting and passing angles.',
  'Wide Forward': 'Acts primarily as a goal threat from wide areas, making runs behind defenses.',
  'Advanced Forward': 'Leads the line, making runs behind the defense and finishing chances.',
  'Target Man': 'Uses physical presence to hold up play and bring teammates into the game.',
  'Complete Forward': 'Combines technical ability, physical strength, and tactical intelligence to contribute in all phases.',
  'Poacher': 'Focuses exclusively on scoring goals, lurking in the box to finish chances.',
  'False Nine': 'Drops deep from the striker position to create overloads in midfield, dragging defenders out of position.',
  'Pressing Forward': 'Leads the defensive press from the front, harassing defenders to win the ball in dangerous areas.'
};

const PlayerRolePanel: React.FC<PlayerRolePanelProps> = ({
  selectedPlayer,
  playerRole,
  specificRole,
  playerDuty,
  onRoleChange,
  onDutyChange
}) => {
  if (!selectedPlayer) {
    return null;
  }
  
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">
        {selectedPlayer.playerName || 'Player'} - {playerRole}
      </h3>
      
      <div className="space-y-2">
        <Label>Player Role</Label>
        <div className="grid grid-cols-2 gap-2">
          {(roleInstructions[playerRole as keyof typeof roleInstructions] || []).map(role => (
            <Button
              key={role}
              variant={specificRole === role ? "default" : "outline"}
              className="justify-start"
              onClick={() => onRoleChange(role)}
            >
              {role}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="space-y-2">
        <Label>Duty</Label>
        <div className="flex gap-2">
          <Button 
            variant={playerDuty === 'Defend' ? 'default' : 'outline'}
            onClick={() => onDutyChange('Defend')}
            size="sm"
            className="flex-1"
          >
            Defend
          </Button>
          <Button 
            variant={playerDuty === 'Support' ? 'default' : 'outline'}
            onClick={() => onDutyChange('Support')}
            size="sm"
            className="flex-1"
          >
            Support
          </Button>
          <Button 
            variant={playerDuty === 'Attack' ? 'default' : 'outline'}
            onClick={() => onDutyChange('Attack')}
            size="sm"
            className="flex-1"
          >
            Attack
          </Button>
        </div>
      </div>
      
      <Card className="p-4 bg-muted">
        <p className="font-medium mb-2">Role Description:</p>
        <p className="text-muted-foreground text-sm">
          {roleDescriptions[specificRole] || 
           `${playerRole} focuses on their positional responsibilities, balancing defensive and offensive duties as needed.`}
        </p>
      </Card>
      
      <div className="mt-4">
        <h4 className="font-medium mb-2">Player Details:</h4>
        <div className="text-sm text-muted-foreground">
          <p>Position: {playerRole}</p>
          <p>Instruction: {specificRole} ({playerDuty})</p>
          {selectedPlayer.playerName && <p>Name: {selectedPlayer.playerName}</p>}
        </div>
      </div>
    </div>
  );
};

export default PlayerRolePanel;
