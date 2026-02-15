import { Provider } from 'react-redux';
import { store } from '@/store';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';

// i18n
import '@/i18n';

// Pages
import Welcome from '@/pages/Welcome';
import Farm from '@/pages/Farm';
import Finance from '@/pages/Finance';
import Planning from '@/pages/Planning';
import Cultivation from '@/pages/Cultivation';
import Market from '@/pages/Market';
import Bank from '@/pages/Bank';
import Insurance from '@/pages/Insurance';
import Savings from '@/pages/Savings';
import Allocation from '@/pages/Allocation';
import Summary from '@/pages/Summary';
import Settings from '@/pages/Settings';
import Achievements from '@/pages/Achievements';
import NotFound from '@/pages/NotFound';

const queryClient = new QueryClient();

// Game wrapper to handle persistence
const GameWrapper = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
          // Service worker registration failed
        });
      });
    }
  }, []);

  return <>{children}</>;
};

const App = () => (
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <GameWrapper>
          <BrowserRouter>
            <Routes>
              {/* Onboarding */}
              <Route path="/" element={<Welcome />} />
              
              {/* Main game screens */}
              <Route path="/farm" element={<Farm />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/planning" element={<Planning />} />
              <Route path="/cultivation" element={<Cultivation />} />
              <Route path="/market" element={<Market />} />
              
              {/* Financial centers */}
              <Route path="/bank" element={<Bank />} />
              <Route path="/insurance" element={<Insurance />} />
              <Route path="/savings" element={<Savings />} />
              
              {/* Cycle management */}
              <Route path="/allocation" element={<Allocation />} />
              <Route path="/summary" element={<Summary />} />
              
              {/* Settings & extras */}
              <Route path="/settings" element={<Settings />} />
              <Route path="/achievements" element={<Achievements />} />
              
              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </GameWrapper>
      </TooltipProvider>
    </QueryClientProvider>
  </Provider>
);

export default App;
