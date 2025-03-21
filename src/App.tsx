
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { GameProvider } from '@/contexts/GameContext';
import Index from '@/pages/Index';
import Team from '@/pages/Team';
import Tactics from '@/pages/Tactics';
import Transfers from '@/pages/Transfers';
import Match from '@/pages/Match';
import Calendar from '@/pages/Calendar';
import Inbox from '@/pages/Inbox';
import NotFound from '@/pages/NotFound';

function App() {
  return (
    <GameProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/team" element={<Team />} />
          <Route path="/tactics" element={<Tactics />} />
          <Route path="/transfers" element={<Transfers />} />
          <Route path="/match" element={<Match />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/inbox" element={<Inbox />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
      <Toaster />
    </GameProvider>
  );
}

export default App;
