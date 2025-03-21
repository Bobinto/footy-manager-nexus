
import React, { useState } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Search, Filter, DollarSign, Check, X } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { PlayerPosition } from '@/contexts/GameContext';

const formatValue = (num: number) => {
  if (num >= 1000000) {
    return `€${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `€${(num / 1000).toFixed(0)}K`;
  }
  return `€${num}`;
};

const getAttributeColor = (value: number) => {
  if (value >= 85) return 'bg-green-500';
  if (value >= 70) return 'bg-blue-500';
  if (value >= 60) return 'bg-yellow-500';
  return 'bg-red-500';
};

const TransferMarket = () => {
  const { state, dispatch } = useGame();
  const { currentTeam, transferListings } = state;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState<PlayerPosition | 'ALL'>('ALL');
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(100000000);
  const [selectedListing, setSelectedListing] = useState<typeof transferListings[0] | null>(null);
  const [bidAmount, setBidAmount] = useState(0);
  
  if (!currentTeam) {
    return <div>No team selected</div>;
  }
  
  const filterListings = () => {
    return transferListings.filter(listing => {
      const matchesSearch = listing.player.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPosition = positionFilter === 'ALL' || listing.player.position === positionFilter;
      const matchesValue = listing.askingPrice >= minValue && listing.askingPrice <= maxValue;
      const isNotOwnTeam = listing.team.id !== currentTeam.id;
      
      return matchesSearch && matchesPosition && matchesValue && isNotOwnTeam;
    });
  };
  
  const handleBid = () => {
    if (!selectedListing) return;
    
    // Check if team has enough budget
    if (bidAmount > currentTeam.budget.transfer) {
      toast.error("Not enough transfer budget!");
      return;
    }
    
    // Check if bid is acceptable
    if (bidAmount < selectedListing.askingPrice * 0.8 && selectedListing.negotiable === false) {
      toast.error("Bid too low! The selling club rejected your offer.");
      return;
    }
    
    // Transfer the player
    dispatch({
      type: 'TRANSFER_PLAYER',
      payload: {
        player: selectedListing.player,
        fromTeam: selectedListing.team.id,
        toTeam: currentTeam.id,
        fee: bidAmount
      }
    });
    
    toast.success(`Transfer completed! ${selectedListing.player.name} has joined your team.`);
    setSelectedListing(null);
  };
  
  const filteredListings = filterListings();
  
  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="glass-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl font-bold">Transfer Market</CardTitle>
          <p className="text-muted-foreground">Find and sign new players for your team</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search players..."
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant={positionFilter === 'ALL' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPositionFilter('ALL')}
                >
                  All
                </Button>
                <Button
                  variant={positionFilter === 'GK' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPositionFilter('GK')}
                >
                  GK
                </Button>
                <Button
                  variant={positionFilter === 'DEF' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPositionFilter('DEF')}
                >
                  DEF
                </Button>
                <Button
                  variant={positionFilter === 'MID' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPositionFilter('MID')}
                >
                  MID
                </Button>
                <Button
                  variant={positionFilter === 'FWD' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPositionFilter('FWD')}
                >
                  FWD
                </Button>
              </div>
            </div>
            
            <div className="bg-background/50 rounded-lg border border-border/30 overflow-hidden">
              <div className="grid grid-cols-12 text-xs font-medium p-3 bg-secondary">
                <div className="col-span-3">Player</div>
                <div className="col-span-2">Team</div>
                <div className="col-span-1 text-center">Age</div>
                <div className="col-span-1 text-center">Pos</div>
                <div className="col-span-2">Rating</div>
                <div className="col-span-2">Value</div>
                <div className="col-span-1 text-right"></div>
              </div>
              <Separator />
              
              <div className="max-h-[600px] overflow-y-auto">
                {filteredListings.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    No players found matching your search criteria.
                  </div>
                ) : (
                  filteredListings.map((listing) => {
                    // Calculate overall rating (simple average of attributes)
                    const overallRating = Math.round(
                      Object.values(listing.player.attributes).reduce((sum, val) => sum + val, 0) / 
                      Object.values(listing.player.attributes).length
                    );
                    
                    return (
                      <div key={listing.id} className="group">
                        <div className="grid grid-cols-12 items-center p-3 hover:bg-secondary/50 transition-colors">
                          <div className="col-span-3 font-medium">{listing.player.name}</div>
                          <div className="col-span-2 flex items-center gap-2">
                            <div className="h-6 w-6 bg-primary/10 rounded flex items-center justify-center">
                              <span className="text-primary text-xs font-bold">{listing.team.shortName}</span>
                            </div>
                            <span className="text-sm">{listing.team.shortName}</span>
                          </div>
                          <div className="col-span-1 text-center">{listing.player.age}</div>
                          <div className="col-span-1 text-center font-mono text-xs">
                            <span className={`
                              px-1.5 py-0.5 rounded 
                              ${listing.player.position === 'GK' ? 'bg-yellow-500/10 text-yellow-600' : ''}
                              ${listing.player.position === 'DEF' ? 'bg-blue-500/10 text-blue-600' : ''}
                              ${listing.player.position === 'MID' ? 'bg-green-500/10 text-green-600' : ''}
                              ${listing.player.position === 'FWD' ? 'bg-red-500/10 text-red-600' : ''}
                            `}>
                              {listing.player.position}
                            </span>
                          </div>
                          <div className="col-span-2">
                            <div className="flex items-center gap-2">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${getAttributeColor(overallRating)}`}>
                                {overallRating}
                              </div>
                              <div className="w-full bg-gray-200 dark:bg-gray-700 h-1 rounded-full">
                                <div 
                                  className={`h-full rounded-full ${getAttributeColor(overallRating)}`} 
                                  style={{ width: `${overallRating}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                          <div className="col-span-2 font-mono text-sm">
                            {formatValue(listing.askingPrice)}
                          </div>
                          <div className="col-span-1 text-right">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => {
                                    setSelectedListing(listing);
                                    setBidAmount(listing.askingPrice);
                                  }}
                                >
                                  <DollarSign className="h-4 w-4 mr-1" />
                                  Bid
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Make Transfer Bid</DialogTitle>
                                  <DialogDescription>
                                    Place a bid to sign {selectedListing?.player.name} from {selectedListing?.team.name}.
                                  </DialogDescription>
                                </DialogHeader>
                                
                                <div className="space-y-4 py-4">
                                  <div className="grid grid-cols-4 gap-4">
                                    <div className="space-y-2 col-span-2">
                                      <Label htmlFor="player">Player</Label>
                                      <div id="player" className="text-sm font-medium">{selectedListing?.player.name}</div>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="position">Position</Label>
                                      <div id="position" className="text-sm font-medium">{selectedListing?.player.position}</div>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="age">Age</Label>
                                      <div id="age" className="text-sm font-medium">{selectedListing?.player.age}</div>
                                    </div>
                                  </div>
                                  
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <Label htmlFor="asking-price">Asking Price</Label>
                                      <div id="asking-price" className="text-sm font-medium">
                                        {selectedListing ? formatValue(selectedListing.askingPrice) : ''}
                                      </div>
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="weekly-wage">Weekly Wage</Label>
                                      <div id="weekly-wage" className="text-sm font-medium">
                                        {selectedListing ? formatValue(selectedListing.player.wage) : ''}
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <Separator />
                                  
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <Label htmlFor="bid-amount">Your Bid</Label>
                                      <span className="text-xs text-muted-foreground">
                                        Budget: {formatValue(currentTeam.budget.transfer)}
                                      </span>
                                    </div>
                                    <div className="relative">
                                      <DollarSign className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                      <Input
                                        id="bid-amount"
                                        type="number"
                                        value={bidAmount}
                                        onChange={(e) => setBidAmount(Number(e.target.value))}
                                        className="pl-8"
                                      />
                                    </div>
                                    {selectedListing && bidAmount < selectedListing.askingPrice && (
                                      <p className="text-xs text-yellow-500">
                                        Your bid is lower than the asking price. {selectedListing.negotiable ? 'The club may still accept this offer.' : 'The club may reject this offer.'}
                                      </p>
                                    )}
                                    {bidAmount > currentTeam.budget.transfer && (
                                      <p className="text-xs text-red-500">
                                        Your bid exceeds your transfer budget.
                                      </p>
                                    )}
                                  </div>
                                </div>
                                
                                <DialogFooter>
                                  <Button variant="outline" type="button" onClick={() => setSelectedListing(null)}>
                                    <X className="h-4 w-4 mr-2" />
                                    Cancel
                                  </Button>
                                  <Button type="button" onClick={handleBid}>
                                    <Check className="h-4 w-4 mr-2" />
                                    Submit Bid
                                  </Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </div>
                        <Separator />
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TransferMarket;
