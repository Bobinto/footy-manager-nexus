
import React, { useState } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Mail, Star, Trash, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

const MessageCenter = () => {
  const { state, dispatch } = useGame();
  const { messages } = state;
  
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  
  const selectedMessage = selectedMessageId 
    ? messages.find(msg => msg.id === selectedMessageId) 
    : null;
    
  const handleSelectMessage = (id: string) => {
    setSelectedMessageId(id);
    // Mark as read
    if (id) {
      dispatch({ type: 'MARK_MESSAGE_READ', payload: id });
    }
  };
  
  const handleBack = () => {
    setSelectedMessageId(null);
  };
  
  // Sort messages by date (newest first) and importance
  const sortedMessages = [...messages].sort((a, b) => {
    if (a.important && !b.important) return -1;
    if (!a.important && b.important) return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Mail className="mr-2 h-5 w-5" />
          Inbox
          <Badge variant="outline" className="ml-2">
            {messages.filter(m => !m.read).length} Unread
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {selectedMessage ? (
          <div className="space-y-4">
            <Button variant="ghost" size="sm" onClick={handleBack} className="mb-2">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Inbox
            </Button>
            
            <div className="border-b pb-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">{selectedMessage.subject}</h3>
                {selectedMessage.important && (
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {format(new Date(selectedMessage.date), 'PPP')}
              </p>
            </div>
            
            <ScrollArea className="h-[300px]">
              <div className="space-y-4 p-1">
                <p className="whitespace-pre-line">{selectedMessage.content}</p>
              </div>
            </ScrollArea>
          </div>
        ) : (
          <div className="h-[400px] overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]"></TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead className="w-[120px]">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedMessages.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                      No messages available
                    </TableCell>
                  </TableRow>
                ) : (
                  sortedMessages.map(message => (
                    <TableRow 
                      key={message.id} 
                      className={`cursor-pointer ${!message.read ? 'font-semibold' : ''}`}
                      onClick={() => handleSelectMessage(message.id)}
                    >
                      <TableCell>
                        {message.important && (
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        )}
                        {!message.read && (
                          <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                        )}
                      </TableCell>
                      <TableCell>{message.subject}</TableCell>
                      <TableCell>{format(new Date(message.date), 'PP')}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MessageCenter;
