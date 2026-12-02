// src/App.tsx
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Landing } from '@/pages/Landing';
import { DailyDive } from '@/pages/DailyDive';
import { BattleLobby } from '@/pages/BattleLobby';
import { BattleArena } from '@/pages/BattleArena';
import { BattleResults } from '@/pages/BattleResults';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#704DE2] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          style={{ minHeight: '100vh' }}
        >
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/daily" element={<DailyDive />} />
            <Route path="/battle" element={<BattleLobby />} />
            <Route path="/battle/:code" element={<BattleArena />} />
            <Route path="/battle/:code/results" element={<BattleResults />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
