// src/pages/BattleLobby.tsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function BattleLobby() {
  const navigate = useNavigate();
  const [roomCode, setRoomCode] = useState('');
  const [roomName, setRoomName] = useState('');

  const handleCreate = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/battle/${code}`);
  };

  const handleJoin = () => {
    if (roomCode.length >= 4) {
      navigate(`/battle/${roomCode.toUpperCase()}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B24] text-[#F7F8FF]">
      <div className="fixed inset-0 opacity-30 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(1px 1px at 25px 35px, #ffffff, transparent)',
        backgroundSize: '350px 550px',
      }} />

      <header className="sticky top-0 z-50 bg-[#0e112a]/80 backdrop-blur-md border-b border-[#704DE2]/20 px-6 py-4">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <Link to="/" className="flex items-center gap-2 rounded-lg font-orbitron font-bold tracking-wider text-base hover:text-[#74DDF4] transition-colors">
            <span aria-hidden="true">←</span> DEVNET KRILLION
          </Link>
          <span className="font-mono text-xs text-[#74DDF4] tracking-widest">BATTLE ROOM</span>
        </div>
      </header>

      <main id="main-content" className="flex min-h-[calc(100vh-65px)] items-center justify-center p-4">
        <Card glow elevated className="max-w-md w-full space-y-6 relative z-10 animate-slide-up">
          <h1 className="font-orbitron text-2xl font-bold text-[#F7F8FF] uppercase tracking-wider text-center">
            BATTLE ROOM
          </h1>
  
          <div className="space-y-4">
            <div>
              <h3 className="font-orbitron text-sm font-bold tracking-wider text-[#B6A4FF] uppercase mb-3">
                Create Room
              </h3>
              <Input
                label="Room Name (optional)"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                placeholder="My Battle Room"
              />
              <div className="mt-3">
                <Button variant="primary" className="w-full" onClick={handleCreate}>
                  CREATE ROOM
                </Button>
              </div>
            </div>
  
            <div className="border-t border-[#704DE2]/20 pt-4">
              <h3 className="font-orbitron text-sm font-bold tracking-wider text-[#B6A4FF] uppercase mb-3">
                Join Room
              </h3>
              <Input
                label="Room Code"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="ABC123"
                mono
                maxLength={6}
              />
              <div className="mt-3">
                <Button variant="secondary" className="w-full" onClick={handleJoin} disabled={roomCode.length < 4}>
                  JOIN ROOM
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
