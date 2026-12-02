// src/pages/Landing.tsx
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#080B24] text-[#F7F8FF] relative overflow-hidden">
      {/* Starfield */}
      <div className="fixed inset-0 opacity-40 pointer-events-none z-0" style={{
        backgroundImage: 'radial-gradient(1px 1px at 25px 35px, #ffffff, transparent), radial-gradient(1.5px 1.5px at 120px 80px, #74DDF4, transparent), radial-gradient(1px 1px at 240px 190px, #B6A4FF, transparent)',
        backgroundSize: '350px 550px',
      }} />
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        background: 'radial-gradient(circle at 50% 20%, rgba(112,77,226,0.22) 0%, rgba(116,221,244,0.08) 45%, transparent 70%)',
      }} />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0e112a]/80 backdrop-blur-md border-b border-[#704DE2]/20">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <Link className="flex items-center gap-3 rounded-lg" to="/" aria-label="DevNet Krillion home">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#704DE2]/50 shadow-[0_0_12px_rgba(112,77,226,0.4)] flex-shrink-0">
              <img src="/logo.svg" alt="DevNet Krillion" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="font-orbitron font-bold tracking-wider text-base text-[#F7F8FF] leading-none">
                DEVNET KRILLION
              </span>
              <span className="font-mono text-[9px] text-[#74DDF4] tracking-widest mt-0.5">DEVNET TELEMETRY</span>
            </div>
          </Link>
          <nav aria-label="Main navigation" className="flex items-center gap-4">
            <NavLink
              to="/daily"
              className={({ isActive }) => `font-orbitron text-xs tracking-widest uppercase px-2 py-2 transition-colors rounded-lg ${isActive ? 'text-[#74DDF4] border-b-2 border-[#74DDF4]' : 'text-[#B7C0D9] hover:text-[#74DDF4]'}`}
            >
              DAILY
            </NavLink>
            <NavLink
              to="/battle"
              className={({ isActive }) => `font-orbitron text-xs tracking-widest uppercase px-2 py-2 transition-colors rounded-lg ${isActive ? 'text-[#74DDF4] border-b-2 border-[#74DDF4]' : 'text-[#B7C0D9] hover:text-[#74DDF4]'}`}
            >
              BATTLE
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main id="main-content" className="relative z-10 flex flex-col items-center px-4 max-w-lg mx-auto pt-8 pb-16 space-y-10">
        <section className="w-full text-center flex flex-col items-center pt-3 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161933]/90 border border-[#484554]/40 mb-6 shadow-[0_0_15px_rgba(112,77,226,0.2)]">
            <span className="w-2 h-2 rounded-full bg-[#74DDF4] animate-ping" />
            <span className="font-mono text-[10px] tracking-wider uppercase text-[#74DDF4] font-medium">SESSION 4.02 // ONLINE</span>
          </div>

          <h1 className="font-orbitron font-extrabold text-[42px] leading-[48px] sm:text-[48px] tracking-tight text-[#F7F8FF] drop-shadow-[0_0_24px_rgba(112,77,226,0.6)] uppercase">
            DIVE DEEPER
          </h1>

          <p className="font-sans text-[#B7C0D9] mt-3 max-w-xs text-base sm:text-lg leading-relaxed">
            Cosmic trivia for devNet onboarding
          </p>

          <div className="w-full flex flex-col sm:flex-row gap-3.5 mt-8 px-2">
            <Button variant="primary" size="md" className="flex-1" onClick={() => navigate('/daily')}>
              <span className="material-symbols-outlined text-lg">bolt</span>
              DAILY DIVE
            </Button>
            <Button variant="secondary" size="md" className="flex-1" onClick={() => navigate('/battle')}>
              <span className="material-symbols-outlined text-lg">swords</span>
              BATTLE ROOM
            </Button>
          </div>

          <div className="mt-4 flex items-center justify-center flex-wrap gap-2 text-[#B7C0D9] font-mono text-[11px] tracking-wide">
            <span>7 questions</span>
            <span className="w-1 h-1 rounded-full bg-[#484554] inline-block" />
            <span>25 seconds each</span>
            <span className="w-1 h-1 rounded-full bg-[#484554] inline-block" />
            <span>rarity scores depth</span>
          </div>
        </section>

        {/* Telemetry Bar */}
        <section className="w-full animate-fade-in">
          <div className="w-full bg-[#17133B]/80 backdrop-blur-md rounded-xl p-3 border border-[#704DE2]/30 shadow-[0_0_16px_rgba(112,77,226,0.15)] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#74DDF4] shadow-[0_0_8px_#6bd5ec]" />
              <div className="flex flex-col">
                <span className="font-mono text-[10px] text-[#938ea0] uppercase tracking-widest">Network Concurrency</span>
                <span className="font-sans text-xs font-semibold text-[#F7F8FF]">Online Devs: <span className="text-[#74DDF4] font-bold">1,420</span></span>
              </div>
            </div>
            <div className="h-8 w-px bg-[#484554]/30" />
            <div className="flex flex-col items-end">
              <span className="font-mono text-[10px] text-[#938ea0] uppercase tracking-widest">Next Daily Drop</span>
              <span className="font-mono text-xs font-bold text-[#f9bc48] tracking-wider">04:12:59</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}