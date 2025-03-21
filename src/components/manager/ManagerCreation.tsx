
import React, { useState } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const NATIONALITIES = [
  'England', 'Spain', 'France', 'Germany', 'Italy', 
  'Brazil', 'Argentina', 'Netherlands', 'Portugal', 'Belgium'
];

const FORMATIONS = [
  '4-4-2', '4-3-3', '4-2-3-1', '3-5-2', '5-3-2', '3-4-3'
];

const STYLES = [
  'Attacking', 'Balanced', 'Counter-Attack', 'Possession', 'High-Press', 'Defensive'
];

const ManagerCreation = () => {
  const { dispatch, state } = useGame();
  const [name, setName] = useState('');
  const [nationality, setNationality] = useState('England');
  const [age, setAge] = useState(40);
  const [favoriteFormation, setFavoriteFormation] = useState('4-4-2');
  const [style, setStyle] = useState('Balanced');
  
  const handleCreateManager = () => {
    if (!name.trim()) {
      toast.error('Please enter a name for your manager');
      return;
    }
    
    dispatch({
      type: 'CREATE_MANAGER',
      payload: {
        name,
        nationality,
        age,
        reputation: 0.5, // starting reputation for new manager
        favoriteFormation,
        style
      }
    });
    
    toast.success('Manager created successfully!');
  };
  
  return (
    <Card className="w-full max-w-md mx-auto animate-scale-in glass-card">
      <CardHeader>
        <CardTitle className="text-2xl">Create Your Manager</CardTitle>
        <CardDescription>Build your career from the ground up</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Manager Name</Label>
          <Input 
            id="name" 
            placeholder="Enter your name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            autoFocus
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="nationality">Nationality</Label>
          <Select value={nationality} onValueChange={setNationality}>
            <SelectTrigger id="nationality">
              <SelectValue placeholder="Select nationality" />
            </SelectTrigger>
            <SelectContent>
              {NATIONALITIES.map((nat) => (
                <SelectItem key={nat} value={nat}>
                  {nat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="age">Age</Label>
          <div className="flex items-center space-x-2">
            <Input
              id="age"
              type="number"
              min={30}
              max={70}
              value={age}
              onChange={(e) => setAge(parseInt(e.target.value))}
            />
            <span className="text-sm text-muted-foreground">Years</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="formation">Favorite Formation</Label>
          <Select value={favoriteFormation} onValueChange={setFavoriteFormation}>
            <SelectTrigger id="formation">
              <SelectValue placeholder="Select formation" />
            </SelectTrigger>
            <SelectContent>
              {FORMATIONS.map((formation) => (
                <SelectItem key={formation} value={formation}>
                  {formation}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="style">Management Style</Label>
          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger id="style">
              <SelectValue placeholder="Select style" />
            </SelectTrigger>
            <SelectContent>
              {STYLES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={handleCreateManager}>
          Create Manager
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ManagerCreation;
