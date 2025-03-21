
import React from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';

const LeagueTable = () => {
  const { state } = useGame();
  const { leagueTable, currentTeam } = state;
  
  return (
    <Card className="mt-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Premier League Table</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">Pos</TableHead>
                <TableHead>Team</TableHead>
                <TableHead className="text-center w-[40px]">P</TableHead>
                <TableHead className="text-center w-[40px]">W</TableHead>
                <TableHead className="text-center w-[40px]">D</TableHead>
                <TableHead className="text-center w-[40px]">L</TableHead>
                <TableHead className="text-center w-[50px]">GF</TableHead>
                <TableHead className="text-center w-[50px]">GA</TableHead>
                <TableHead className="text-center w-[50px]">GD</TableHead>
                <TableHead className="text-center w-[50px]">Pts</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leagueTable.map((entry, index) => (
                <TableRow 
                  key={entry.teamId}
                  className={currentTeam?.id === entry.teamId ? 'bg-primary/10' : ''}
                >
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell className={currentTeam?.id === entry.teamId ? 'font-bold' : ''}>
                    {entry.teamName}
                  </TableCell>
                  <TableCell className="text-center">{entry.played}</TableCell>
                  <TableCell className="text-center">{entry.won}</TableCell>
                  <TableCell className="text-center">{entry.drawn}</TableCell>
                  <TableCell className="text-center">{entry.lost}</TableCell>
                  <TableCell className="text-center">{entry.goalsFor}</TableCell>
                  <TableCell className="text-center">{entry.goalsAgainst}</TableCell>
                  <TableCell className="text-center">{entry.goalsFor - entry.goalsAgainst}</TableCell>
                  <TableCell className="text-center font-bold">{entry.points}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default LeagueTable;
