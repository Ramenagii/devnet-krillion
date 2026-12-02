// src/pages/BattleGame.tsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Timer } from '@/components/ui/Timer';
import { DepthMeter } from '@/components/ui/DepthMeter';
import { scoreAnswer } from '@/lib/game/engine';
import { Question } from '@/types/game';

const SAMPLE_QUESTIONS: Question[] = [
  { id: 'q1', prompt: 'Name a devNet service that owns user authentication', validAnswers: ['auth-svc', 'identity-api', 'authn'], category: 'architecture', difficulty: 1 },
  { id: 'q2', prompt: 'What CI/CD tool does devNet use?', validAnswers: ['github actions', 'gha'], category: 'cicd', difficulty: 1 },
  { id: 'q3', prompt: 'Name an observability tool for tracing', validAnswers: ['jaeger', 'zipkin', 'tempo'], category: 'observability', difficulty: 2 },
];

export function BattleGame() {
  const { code } = useParams();
  const navigate = useNavigate();
  const store = useGameStore();
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [depth, setDepth] = useState(0);

  const questions = SAMPLE_QUESTIONS;
  const currentIndex = store.battleCurrentIndex;
  const currentQuestion = questions[currentIndex];
  const isComplete = currentIndex >= questions.length;

  useEffect(() => {
    if (!store.battleTimerEndsAt && !isComplete) {
      store.setBattleTimerEndsAt(Date.now() + 25000);
      store.setBattleStatus('playing');
    }
  }, []);

  const handleSubmit = () => {
    if (!answer.trim() || !currentQuestion || submitted) return;
    const allAnswers = [answer]; // In real impl, aggregate from all players
    const result = scoreAnswer(answer, currentQuestion, allAnswers);
    store.submitBattleAnswer(store.guestId, result);
    setDepth(prev => prev + result.points * 10);
    setSubmitted(true);
    setAnswer('');
  };

  const handleNext = () => {
    setSubmitted(false);
    if (currentIndex + 1 >= questions.length) {
      store.setBattleStatus('complete');
      navigate(`/battle/${code}/results`);
    } else {
      store.setBattleCurrentIndex(currentIndex + 1);
      store.setBattleTimerEndsAt(Date.now() + 25000);
    }
  };

  const handleExpire = () => {
    if (submitted) return;
    setSubmitted(true);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#080B24] text-[#F7F8FF] flex items-center justify-center p-4">
        <Card glow elevated className="max-w-md w-full text-center space-y-6">
          <h1 className="font-orbitron text-3xl font-bold uppercase tracking-wider">BATTLE COMPLETE</h1>
          <DepthMeter depth={depth} />
          <Button variant="primary" className="w-full" onClick={() => navigate(`/battle/${code}/results`)}>
            VIEW RESULTS
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080B24] text-[#F7F8FF] relative">
      <div className="fixed inset-0 opacity-30 pointer-events-none z-0" style={{
        backgroundImage: 'radial-gradient(1px 1px at 25px 35px, #ffffff, transparent)',
        backgroundSize: '350px 550px',
      }} />

      <header className="sticky top-0 z-50 bg-[#0e112a]/80 backdrop-blur-md border-b border-[#704DE2]/20 px-6 py-4">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <span className="font-orbitron font-bold tracking-wider text-base text-[#F7F8FF]">DEVNET KRILLION</span>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#74DDF4] tracking-widest">ROOM: {code}</span>
            <span className="font-mono text-xs text-[#B7C0D9]">BATTLE MODE</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Question Panel */}
          <div className="lg:col-span-1 space-y-4">
            <Card glow>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-[#938ea0] uppercase tracking-widest">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span className="font-mono text-xs text-[#74DDF4] bg-[#704DE2]/20 border border-[#704DE2]/40 px-2 py-0.5 rounded">
                  {submitted ? 'SUBMITTED' : 'ACTIVE'}
                </span>
              </div>

              <h2 className="font-sans text-lg font-semibold text-[#F7F8FF] leading-snug mb-4">
                {currentQuestion?.prompt}
              </h2>

              {!submitted ? (
                <>
                  <Input
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your answer..."
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    autoFocus
                  />
                  <div className="mt-3">
                    <Button variant="primary" className="w-full" onClick={handleSubmit} disabled={!answer.trim()}>
                      SUBMIT
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-4">
                  <span className="font-mono text-sm text-[#74DDF4]">Waiting for others...</span>
                </div>
              )}

              <div className="mt-4 flex justify-center">
                <Timer endsAt={store.battleTimerEndsAt} onExpire={handleExpire} />
              </div>
            </Card>
          </div>

          {/* Frequency Bars */}
          <div className="lg:col-span-1">
            <Card>
              <h3 className="font-orbitron text-sm font-bold tracking-wider text-[#F7F8FF] uppercase mb-4">
                Answer Frequency
              </h3>
              <div className="space-y-3">
                {submitted ? (
                  <div className="text-center py-8">
                    <span className="font-mono text-xs text-[#938ea0]">Answers revealed after timer</span>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <span className="font-mono text-xs text-[#938ea0]">Submit to see frequency</span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Leaderboard */}
          <div className="lg:col-span-1">
            <Card>
              <h3 className="font-orbitron text-sm font-bold tracking-wider text-[#F7F8FF] uppercase mb-4">
                Leaderboard
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#704DE2]/10 border border-[#704DE2]/30">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#F4B844] font-bold">#1</span>
                    <span className="font-sans text-sm text-[#F7F8FF]">You</span>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#74DDF4]">{depth}m</span>
                </div>
              </div>
            </Card>

            {submitted && (
              <div className="mt-4">
                <Button variant="primary" className="w-full" onClick={handleNext}>
                  {currentIndex + 1 >= questions.length ? 'FINISH' : 'NEXT QUESTION'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}