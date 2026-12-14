// src/pages/BattleResults.tsx
import { useRef, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useGameStore } from '@/store/gameStore';

export function BattleResults() {
  const { code } = useParams();
  const navigate = useNavigate();
  const store = useGameStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState('');

  const playAgain = () => {
    store.resetBattle();
    navigate(`/battle/${code}`);
  };

  const backToLobby = () => {
    store.resetBattle();
    navigate('/battle');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus('Link copied to clipboard.');
    } catch {
      setStatus('Could not copy link. Copy the URL from the address bar.');
    }
  };

  const downloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#080B24', scale: 2 });
      const link = document.createElement('a');
      link.download = `devnet-krillion-${code ?? 'battle'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setStatus('Result card downloaded.');
    } catch {
      setStatus('Could not create image. Try again.');
    }
  };

  const leaderboard = [
    { rank: 1, name: 'Alice', depth: 4700, rarest: 'spiffe', zone: 'TRENCH CODE' },
    { rank: 2, name: 'You', depth: 3200, rarest: 'jaeger', zone: 'MIDNIGHT WATERS' },
    { rank: 3, name: 'Bob', depth: 2800, rarest: 'zipkin', zone: 'MIDNIGHT WATERS' },
  ];

  return (
    <div className="min-h-screen bg-[#080B24] text-[#F7F8FF] relative">
      <div className="fixed inset-0 opacity-30 pointer-events-none z-0" style={{
        backgroundImage: 'radial-gradient(1px 1px at 25px 35px, #ffffff, transparent)',
        backgroundSize: '350px 550px',
      }} />

      <header className="sticky top-0 z-50 bg-[#0e112a]/80 backdrop-blur-md border-b border-[#704DE2]/20 px-6 py-4">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <Link to="/" className="flex items-center gap-2 rounded-lg font-orbitron font-bold tracking-wider text-base hover:text-[#74DDF4] transition-colors">
            <span aria-hidden="true">←</span> DEVNET KRILLION
          </Link>
          <span className="font-mono text-xs text-[#74DDF4] tracking-widest">ROOM: {code}</span>
        </div>
      </header>

      <main id="main-content" className="relative z-10 max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div className="text-center">
          <h1 className="font-orbitron text-4xl font-bold text-[#F7F8FF] uppercase tracking-wider drop-shadow-[0_0_24px_rgba(112,77,226,0.6)]">
            BATTLE COMPLETE
          </h1>
          <p className="font-mono text-xs text-[#938ea0] mt-2">Room {code} · {new Date().toLocaleDateString()}</p>
        </div>

        <Card glow>
          <h2 className="font-orbitron text-sm font-bold tracking-wider text-[#F7F8FF] uppercase mb-4">
            Final Leaderboard
          </h2>
          <div className="space-y-2">
            {leaderboard.map((player) => (
              <div
                key={player.rank}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  player.name === 'You'
                    ? 'bg-[#704DE2]/10 border-[#704DE2]/40'
                    : 'bg-[#17133B]/50 border-[#704DE2]/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-sm font-bold ${
                    player.rank === 1 ? 'text-[#F4B844]' :
                    player.rank === 2 ? 'text-[#B7C0D9]' :
                    player.rank === 3 ? 'text-[#cd7f32]' : 'text-[#938ea0]'
                  }`}>
                    #{player.rank}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#704DE2]/30 flex items-center justify-center">
                    <span className="font-sans text-xs font-bold text-[#F7F8FF]">
                      {player.name.charAt(0)}
                    </span>
                  </div>
                  <span className="font-sans text-sm text-[#F7F8FF]">{player.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-sm font-bold text-[#74DDF4]">{player.depth}m</span>
                  <span className="font-mono text-[10px] text-[#938ea0] block">{player.zone}</span>
                  <span className="font-mono text-[10px] text-[#B6A4FF] block">rarest: {player.rarest}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-orbitron text-sm font-bold tracking-wider text-[#F7F8FF] uppercase mb-4">
            Share Your Result
          </h2>
          <div ref={cardRef} className="bg-[#080B24] rounded-xl p-6 border border-[#704DE2]/30 text-center space-y-3">
            <span className="font-orbitron text-lg font-bold text-[#F7F8FF] block">DEVNET KRILLION</span>
            <span className="font-mono text-3xl font-bold text-[#74DDF4] block">3,200m</span>
            <span className="font-orbitron text-xs font-bold text-[#818cf8] uppercase tracking-wider block">MIDNIGHT WATERS</span>
            <span className="font-mono text-[10px] text-[#938ea0] block">Rarest answer: jaeger</span>
            <span className="font-mono text-[10px] text-[#B6A4FF] block mt-2">CAN YOU GO DEEPER?</span>
          </div>
          <div className="flex flex-col gap-3 mt-4 sm:flex-row">
            <Button variant="primary" className="flex-1" onClick={downloadCard}>DOWNLOAD PNG</Button>
            <Button variant="secondary" className="flex-1" onClick={copyLink}>COPY LINK</Button>
          </div>
          {status && <p role="status" aria-live="polite" className="mt-3 text-center font-mono text-xs text-[#74DDF4]">{status}</p>}
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="primary" className="flex-1" onClick={playAgain}>
            PLAY AGAIN
          </Button>
          <Button variant="secondary" className="flex-1" onClick={backToLobby}>
            BACK TO LOBBY
          </Button>
        </div>
      </main>
    </div>
  );
}