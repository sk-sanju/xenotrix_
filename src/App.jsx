import React from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/navigation/Footer';
import { AppRoutes } from './routes/AppRoutes';
import { ScrollProgressBar, ScrollToTopButton } from './components/common/ScrollAnimations';

const AppShell = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="relative min-h-screen bg-[#f4f6f0] text-[#10150d] font-sans overflow-x-clip selection:bg-[#00BAFF]/20 selection:text-[#00BAFF]">
      {!isHome && <ScrollProgressBar />}
      {!isHome && <Navbar />}
      <AppRoutes />
      {!isHome && <Footer />}
      {!isHome && <ScrollToTopButton />}
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
      <Analytics />
    </BrowserRouter>
  );
}

export default App;
