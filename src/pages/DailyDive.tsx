// src/pages/DailyDive.tsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/gameStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Timer } from '@/components/ui/Timer';
import { DepthMeter } from '@/components/ui/DepthMeter';
import { scoreAnswer, getDepthZone } from '@/lib/game/engine';
import { Question, Answer } from '@/types/game';

// Sample questions for demo
const SAMPLE_QUESTIONS: Question[] = [
  { id: 'q1', prompt: 'Name the devNet service that handles user authentication', validAnswers: ['auth-svc', 'identity-api', 'authn', 'auth-service'], category: 'architecture', difficulty: 1 },
  { id: 'q2', prompt: 'What CI/CD tool does devNet use for pipeline orchestration?', validAnswers: ['github actions', 'gha', 'github-actions'], category: 'cicd', difficulty: 1 },
  { id: 'q3', prompt: 'Name an observability tool used for tracing at devNet', validAnswers: ['jaeger', 'zipkin', 'tempo', 'datadog'], category: 'observability', difficulty: 2 },
  { id: 'q4', prompt: 'What is the standard incident severity level for a production outage?', validAnswers: ['sev1', 'sev-1', 'severity 1', 'p1'], category: 'incidents', difficulty: 1 },
  { id: 'q5', prompt: 'Name a devNet internal CLI tool for local development', validAnswers: ['devnet-cli', 'dn', 'devctl'], category: 'tooling', difficulty: 2 },
  { id: 'q6', prompt: 'What protocol does devNet use for service-to-service auth?', validAnswers: ['mtls', 'mutual tls', 'spiffe', 'spire'], category: 'security', difficulty: 3 },
  { id: 'q7', prompt: 'What is the name of devNet weekly engineering sync?', validAnswers: ['eng sync', 'weekly sync', 'friday sync', 'tech sync'], category: 'culture', difficulty: 1 },
];

export function DailyDive() {
  const navigate = useNavigate();
  const store = useGameStore();
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ points: number; tier: string } | null>(null);
  const [depth, setDepth] = useState(0);

  const questions = store.dailyQuestions.length > 0 ? store.dailyQuestions : SAMPLE_QUESTIONS;
  const currentIndex = store.dailyCurrentIndex;
  const currentQuestion = questions[currentIndex];
  const isComplete = currentIndex >= questions.length;

  useEffect(() => {
    if (store.dailyQuestions.length === 0) {
      store.setDailyQuestions(SAMPLE_QUESTIONS);
    }
    if (!store.dailyTimerEndsAt && !isComplete) {
      store.setDailyTimerEndsAt(Date.now() + 25000);
      store.setDailyStatus('playing');
    }
  }, [store.dailyQuestions.length, store.dailyTimerEndsAt, isComplete]);

  const handleSubmit = () => {
    if (!answer.trim() || !currentQuestion) return;
    const allAnswers = store.dailyAnswers.map(a => a.answerText);
    allAnswers.push(answer);
    const result = scoreAnswer(answer, currentQuestion, allAnswers);
    store.submitDailyAnswer(result);
    setDepth(prev => prev + result.points * 10);
    setFeedback({ points: result.points, tier: result.tier });
    setAnswer('');

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex + 1 >= questions.length) {
        store.setDailyStatus('complete');
        store.setDailyResult({
          date: new Date().toISOString().split('T')[0],
          totalPoints: store.dailyAnswers.reduce((s, a) => s + a.points, 0) + result.points,
          maxPossiblePoints: questions.length * 200,
          depthMetres: (depth + result.points * 10),
          zone: getDepthZone(depth + result.points * 10).label,
          answers: [...store.dailyAnswers, result],
          completedAt: Date.now(),
        });
      } else {
        store.setDailyTimerEndsAt(Date.now() + 25000);
      }
    }, 1500);
  };

  const handleExpire = () => {
    if (!currentQuestion) return;
    const result: Answer = {
      questionId: currentQuestion.id,
      answerText: '',
      matchedAnswer: null,
      isCorrect: false,
      points: 0,
      frequency: 0,
      tier: 'common',
      submittedAt: Date.now(),
    };
    store.submitDailyAnswer(result);
    if (currentIndex + 1 >= questions.length) {
      store.setDailyStatus('complete');
    } else {
      store.setDailyTimerEndsAt(Date.now() + 25000);
    }
  };

  if (isComplete || store.dailyStatus === 'complete') {
    const totalPoints = store.dailyAnswers.reduce((s, a) => s + a.points, 0);
    const zone = getDepthZone(totalPoints * 10);
    return (
      <div id="main-content" className="min-h-screen bg-[#080B24] text-[#F7F8FF] flex items-center justify-center p-4">
        <Card glow elevated className="max-w-md w-full text-center space-y-6 animate-slide-up">
          <h1 className="font-orbitron text-3xl font-bold text-[#F7F8FF] uppercase tracking-wider">
            DIVE COMPLETE
          </h1>
          <DepthMeter depth={totalPoints * 10} />
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <span className="font-mono text-[10px] text-[#938ea0] uppercase tracking-widest block">Total Points</span>
              <span className="font-mono text-2xl font-bold text-[#74DDF4]">{totalPoints}</span>
            </div>
            <div className="text-center">
              <span className="font-mono text-[10px] text-[#938ea0] uppercase tracking-widest block">Zone</span>
              <span className="font-orbitron text-sm font-bold" style={{ color: zone.color }}>{zone.label}</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="primary"
              className="flex-1"
              onClick={() => {
                store.resetDaily();
                navigate('/daily');
              }}
            >
              DIVE AGAIN
            </Button>
            <Button variant="secondary" className="flex-1" onClick={() => navigate('/')}>
              BACK TO HOME
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080B24] text-[#F7F8FF] relative">
      {/* Starfield */}
      <div className="fixed inset-0 opacity-30 pointer-events-none z-0" style={{
        backgroundImage: 'radial-gradient(1px 1px at 25px 35px, #ffffff, transparent)',
        backgroundSize: '350px 550px',
      }} />

      <header className="sticky top-0 z-50 bg-[#0e112a]/80 backdrop-blur-md border-b border-[#704DE2]/20 px-6 py-4">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <Link to="/" className="flex items-center gap-2 rounded-lg font-orbitron font-bold tracking-wider text-base text-[#F7F8FF] hover:text-[#74DDF4] transition-colors">
            <span aria-hidden="true">←</span> DEVNET KRILLION
          </Link>
          <span className="font-mono text-xs text-[#74DDF4] tracking-widest">DAILY DIVE</span>
        </div>
      </header>

      <main id="main-content" className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Question Area */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#938ea0] uppercase tracking-widest">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span className="font-mono text-xs text-[#B6A4FF] bg-[#704DE2]/20 border border-[#704DE2]/40 px-2 py-0.5 rounded">
                {currentQuestion?.category.toUpperCase()}
              </span>
            </div>

            <Card glow>
              <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#F7F8FF] leading-snug mb-6">
                {currentQuestion?.prompt}
              </h2>

              <Input
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer..."
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                autoFocus
              />

              <div className="mt-4">
                <Button variant="primary" className="w-full" onClick={handleSubmit} disabled={!answer.trim()}>
                  SUBMIT
                </Button>
              </div>

              {feedback && (
                <div role="status" aria-live="polite" className="mt-4 text-center animate-pulse">
                  <span className="font-mono text-2xl font-bold text-[#74DDF4]">+{feedback.points}</span>
                  <span className="font-mono text-xs text-[#B7C0D9] ml-2 uppercase">{feedback.tier}</span>
                </div>
              )}
            </Card>

            <div className="flex justify-center">
              <Timer endsAt={store.dailyTimerEndsAt} onExpire={handleExpire} />
            </div>
          </div>

          {/* Depth Meter */}
          <div className="lg:col-span-1 flex justify-center">
            <DepthMeter depth={depth} />
          </div>
        </div>
      </main>
    </div>
  );
}