import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Activity, Check, ChevronRight, Flame, Gauge, Medal, Radio, Sparkles, Users } from 'lucide-react';
import { Timer } from '@/components/ui/Timer';
import { scoreAnswer } from '@/lib/game/engine';
import { useGameStore } from '@/store/gameStore';
import { Answer, Question, RARITY_POINTS, RarityTier } from '@/types/game';

const SAMPLE_QUESTIONS: Question[] = [
  { id: 'q1', prompt: 'Which service owns user authentication?', validAnswers: ['auth-svc'], category: 'architecture', difficulty: 1 },
  { id: 'q2', prompt: 'Which platform runs devNet CI workflows?', validAnswers: ['github actions'], category: 'cicd', difficulty: 1 },
  { id: 'q3', prompt: 'Which tool traces requests across services?', validAnswers: ['jaeger'], category: 'observability', difficulty: 2 },
  { id: 'q4', prompt: 'Which CLI command triggers a canary deployment rollback in the devNet pipeline?', validAnswers: ['kubectl rollout undo'], category: 'cicd', difficulty: 2 },
  { id: 'q5', prompt: 'Which platform orchestrates containers?', validAnswers: ['kubernetes'], category: 'architecture', difficulty: 2 },
  { id: 'q6', prompt: 'Which tool defines infrastructure as code?', validAnswers: ['terraform'], category: 'tooling', difficulty: 2 },
  { id: 'q7', prompt: 'Which system collects time-series metrics?', validAnswers: ['prometheus'], category: 'observability', difficulty: 2 },
];

const AVATARS = ['/stitch/player-marco.jpg', '/stitch/player-sarah.jpg', '/stitch/player-kiran.jpg', '/stitch/player-chen.jpg', '/stitch/player-tanaka.jpg'];
const TIER_STYLES: Record<RarityTier, { label: string; color: string; bar: string }> = {
  common: { label: 'COMMON', color: 'text-[#6bd5ec]', bar: 'bg-[#6bd5ec]' },
  uncommon: { label: 'UNCOMMON', color: 'text-[#B6A4FF]', bar: 'bg-[#B6A4FF]' },
  rare: { label: 'RARE', color: 'text-[#D946EF]', bar: 'bg-[#D946EF]' },
  epic: { label: 'EPIC', color: 'text-[#D946EF]', bar: 'bg-[#D946EF]' },
  legendary: { label: 'LEGENDARY', color: 'text-[#F4B844]', bar: 'bg-[#F4B844]' },
};

const panel = 'rounded-xl bg-[#17133B]';

export function BattleArena() {
  const { code = 'K7X9M2' } = useParams();
  const navigate = useNavigate();
  const store = useGameStore();
  const [answerText, setAnswerText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const questions = store.room?.questions.length ? store.room.questions : SAMPLE_QUESTIONS;
  const currentIndex = store.battleCurrentIndex;
  const question = questions[currentIndex];
  const answers = useMemo(() => [...store.battleAnswers.entries()].flatMap(([playerId, entries]) =>
    entries.filter((entry) => entry.questionId === question?.id).map((entry) => ({ playerId, entry })),
  ), [store.battleAnswers, question?.id]);
  const players = store.room?.players ?? [];
  const totalPlayers = Math.max(players.length, 1);
  const isComplete = currentIndex >= questions.length;

  const leaderboard = useMemo(() => {
    const rows = players.map((player) => {
      const earned = (store.battleAnswers.get(player.id) ?? []).reduce((sum, entry) => sum + entry.points, 0);
      return { id: player.id, name: player.id === store.guestId ? (store.displayName || 'You') : player.displayName, depth: player.depth + earned, isYou: player.id === store.guestId };
    });
    if (!rows.some((player) => player.id === store.guestId)) {
      rows.push({ id: store.guestId, name: store.displayName || 'You', depth: 0, isYou: true });
    }
    return rows.sort((a, b) => b.depth - a.depth);
  }, [players, store.battleAnswers, store.guestId, store.displayName]);

  const results = useMemo(() => {
    const grouped = new Map<string, { text: string; count: number; tier: RarityTier; points: number }>();
    answers.forEach(({ entry }) => {
      const key = entry.answerText.trim().toLowerCase();
      const row = grouped.get(key);
      if (row) row.count += 1;
      else grouped.set(key, { text: entry.answerText.trim(), count: 1, tier: entry.tier, points: entry.points });
    });
    return [...grouped.values()].sort((a, b) => b.count - a.count);
  }, [answers]);

  useEffect(() => {
    if (!store.battleTimerEndsAt && !isComplete) {
      store.setBattleTimerEndsAt(Date.now() + 25_000);
      store.setBattleStatus('playing');
    }
  }, [store.battleTimerEndsAt, store.setBattleStatus, store.setBattleTimerEndsAt, isComplete]);

  useEffect(() => {
    if (isComplete) navigate(`/battle/${code}/results`, { replace: true });
  }, [isComplete, navigate, code]);

  const submitAnswer = () => {
    if (!question || !answerText.trim() || submitted) return;
    const existing = answers.map(({ entry }) => entry.answerText);
    const result: Answer = scoreAnswer(answerText.trim(), question, [...existing, answerText.trim()]);
    store.submitBattleAnswer(store.guestId, result);
    setSubmitted(true);
  };

  const nextQuestion = () => {
    setSubmitted(false);
    setAnswerText('');
    if (currentIndex + 1 >= questions.length) {
      store.setBattleStatus('complete');
      navigate(`/battle/${code}/results`);
      return;
    }
    store.setBattleCurrentIndex(currentIndex + 1);
    store.setBattleTimerEndsAt(Date.now() + 25_000);
  };

  const jumpTo = (id: string, tab: 'leaderboard' | 'stats') => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${tab}`);
  };

  if (isComplete || !question) return null;

  return (
    <div className="min-h-screen bg-[#0e112a] font-inter text-[#F7F8FF]">
      <header className="sticky top-0 z-40 h-16 border-b border-white/[.04] bg-[#0e112a]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1520px] items-center justify-between gap-4 px-5 xl:px-0">
          <Link to="/" aria-label="DevNet Krillion home" className="flex shrink-0 items-center gap-2.5 rounded-lg">
            <img src="/stitch/stitch-logo-avatar.jpg" alt="" className="h-9 w-9 rounded-full object-cover" />
            <span className="font-space-grotesk text-[15px] font-bold uppercase tracking-[.08em]">DEVNET KRILLION</span>
          </Link>
          <nav aria-label="Battle room navigation" className="hidden h-full items-center gap-2 md:flex">
            <button onClick={() => navigate('/daily')} className="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-[.08em] text-[#B7C0D9] hover:bg-white/[.04]">Daily Dive</button>
            <button aria-current="page" className="rounded-lg bg-[#704DE2] px-5 py-2.5 text-xs font-bold uppercase tracking-[.08em] shadow-[0_0_18px_rgba(112,77,226,.35)]">Battle Rooms</button>
            <button onClick={() => jumpTo('battle-ranking', 'leaderboard')} className="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-[.08em] text-[#B7C0D9] hover:bg-white/[.04]">Leaderboard</button>
            <button onClick={() => jumpTo('battle-stats', 'stats')} className="rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-[.08em] text-[#B7C0D9] hover:bg-white/[.04]">Stats</button>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-[#252842] px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#F4B844] sm:flex"><Flame size={15} />5 day streak</span>
            <img src="/stitch/stitch-logo-avatar.jpg" alt="Profile" className="h-9 w-9 rounded-full object-cover" />
          </div>
        </div>
      </header>

      <nav aria-label="Battle navigation" className="flex gap-2 overflow-x-auto border-b border-white/[.04] bg-[#0e112a]/95 px-5 py-2 md:hidden">
        <button onClick={() => navigate('/daily')} className="shrink-0 rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#B7C0D9] hover:bg-white/[.04]">Daily Dive</button>
        <button aria-current="page" className="shrink-0 rounded-lg bg-[#704DE2] px-3 py-2 text-xs font-bold uppercase tracking-wide">Battle Rooms</button>
        <button onClick={() => jumpTo('battle-ranking', 'leaderboard')} className="shrink-0 rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#B7C0D9] hover:bg-white/[.04]">Leaderboard</button>
        <button onClick={() => jumpTo('battle-stats', 'stats')} className="shrink-0 rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#B7C0D9] hover:bg-white/[.04]">Stats</button>
      </nav>

      <main id="main-content" className="mx-auto max-w-[1520px] px-5 pb-8 pt-5 xl:px-0">
        <div className="mb-7 flex min-h-[76px] flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#17133B] to-[#1b2944] px-6 py-4">
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-[#211b52] px-4 py-2 text-sm font-bold text-[#F87171]"><i className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[#F87171]" />LIVE BATTLE</span>
            <span className="text-sm font-semibold">Room <b className="font-mono text-[#6bd5ec]">{code}</b></span>
          </div>
          <div className="flex items-center gap-5 text-sm font-semibold">
            <span className="flex items-center gap-2 rounded-full bg-[#252842] px-4 py-2 font-mono text-xs tracking-wide text-[#D9D8EE]"><Users size={15} className="text-[#6bd5ec]" />{answers.length} / {totalPlayers} ANSWERED</span>
            <span className="hidden items-center gap-2 font-bold text-[#F4B844] sm:flex"><Sparkles size={16} />MULTIPLIERS ACTIVE</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <section className={`${panel} relative overflow-hidden p-6`}>
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F4B844] via-[#D946EF] to-[#6bd5ec]" />
              <div className="mb-5 flex items-center justify-between gap-3 pt-1">
                <span className="rounded-full bg-[#352a46] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#F4B844]">ϟ Battle mode · Question {currentIndex + 1} of {questions.length}</span>
                <span className="rounded-md bg-[#252842] px-3 py-2 font-mono text-xs font-bold tracking-widest text-[#6bd5ec]">{code}</span>
              </div>
              <div className="mb-7 flex items-center justify-between rounded-xl bg-[#0b0d27] px-5 py-4">
                <div><div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#B7C0D9]">Descent window closes in</div><div className="flex items-center gap-2"><span className="text-[#F87171]">◷</span><Timer endsAt={store.battleTimerEndsAt} onExpire={() => setSubmitted(true)} /></div></div>
                <div className="text-right"><span className="rounded-md bg-[#39233d] px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#F87171]">⚠ Critical phase</span><div className="mt-2 font-mono text-xs font-semibold tracking-widest text-[#B7C0D9]">LOCKOUT AT 0:00</div></div>
              </div>
              <div className="mb-1 text-[17px] font-bold uppercase tracking-wide text-[#6bd5ec]">▣ Question {currentIndex + 1} of {questions.length} · {question.category}</div>
              <h1 className="mt-1 font-space-grotesk text-xl font-bold leading-snug sm:text-[22px]">{question.prompt}</h1>
              <p className="mt-3 text-base leading-7 text-[#B7C0D9]">Enter any valid answer. Less common answers earn more points!</p>

              <div className="mt-8 min-h-[210px]">
                {submitted ? (
                  <div role="status" aria-live="polite" className="rounded-xl border-l-[5px] border-[#6bd5ec] bg-[#252842] p-5">
                    <div className="mb-3 flex items-center justify-between gap-3 text-[#6bd5ec]"><span className="flex items-center gap-2 font-bold uppercase"><Check size={18} />Your answer locked in</span><span className="rounded bg-[#0b0d27] px-2 py-1 font-mono text-xs">Depth +{(store.battleAnswers.get(store.guestId) ?? []).slice(-1)[0]?.points ?? 0}m</span></div>
                    <div className="rounded-lg bg-[#090c25] px-3 py-3 font-mono text-sm">{answerText}</div>
                  </div>
                ) : (
                  <form onSubmit={(event) => { event.preventDefault(); submitAnswer(); }} className="rounded-xl border border-white/[.06] bg-[#1b1e37] p-4">
                    <label htmlFor="battle-answer" className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#B7C0D9]">Your answer</label>
                    <div className="flex gap-2">
                      <input id="battle-answer" value={answerText} onChange={(event) => setAnswerText(event.target.value)} placeholder="Enter a valid CLI command" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#090c25] px-3 py-3 font-mono text-sm text-white outline-none placeholder:text-[#777b9a] focus:border-[#6bd5ec]" />
                      <button type="submit" disabled={!answerText.trim()} className="rounded-lg bg-[#704DE2] px-4 text-sm font-bold text-white transition hover:bg-[#8060ec] disabled:cursor-not-allowed disabled:opacity-40">Lock in</button>
                    </div>
                  </form>
                )}
              </div>

              <div className="rounded-xl bg-[#1b1e37] p-4" id="battle-stats">
                <div role="status" aria-live="polite" className="flex items-center justify-between gap-2 text-sm"><span className="flex items-center gap-2 text-[#B7C0D9]"><Users size={15} />Players responded</span><b className="font-mono text-xs">{answers.length} of {totalPlayers} ready</b></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#30334d]"><div className="h-full rounded-full bg-gradient-to-r from-[#704DE2] via-[#6bd5ec] to-[#F4B844]" style={{ width: `${Math.min(answers.length / totalPlayers * 100, 100)}%` }} /></div>
              </div>
            </section>

            <div className="grid grid-cols-2 gap-3">
              <div className={`${panel} flex items-center gap-3 bg-[#252842] p-4`}><span className="rounded-lg bg-[#17133B] p-3 text-[#6bd5ec]"><Gauge size={23} /></span><div><div className="text-xs font-bold uppercase tracking-wider text-[#B7C0D9]">Your velocity</div><div className="font-mono text-xl font-bold">{submitted ? '2.41s' : '—'}</div></div></div>
              <div className={`${panel} flex items-center gap-3 bg-[#252842] p-4`}><span className="h-12 w-12 rounded-lg bg-[#17133B]" /><div><div className="text-xs font-bold uppercase tracking-wider text-[#B7C0D9]">Target rarity</div><div className="font-space-grotesk text-lg font-bold uppercase text-[#F4B844]">{submitted ? (store.battleAnswers.get(store.guestId) ?? []).slice(-1)[0]?.tier : '—'}</div></div></div>
            </div>
          </div>

          <section className={`${panel} p-6 lg:col-span-4`}>
            <div className="mb-7 flex items-center justify-between gap-3">
              <div><div className="text-xl font-semibold uppercase tracking-[.08em] text-[#6bd5ec]">Live results</div><h2 className="text-base font-bold uppercase">What players answered</h2></div>
              <span className="flex items-center gap-2 rounded-full bg-[#090c25] px-3 py-2 text-xs font-bold uppercase text-[#6bd5ec]"><i className="h-2 w-2 rounded-full bg-[#6bd5ec]" />Live</span>
            </div>
            <p className="mb-7 text-base leading-6 text-[#B7C0D9]">Real-time breakdown of answers chosen by your cohort this round.</p>
            <div className="space-y-4">
              {results.length ? results.map((entry, index) => {
                const tier = TIER_STYLES[entry.tier];
                const share = Math.round(entry.count / Math.max(answers.length, 1) * 100);
                return <div key={entry.text} className={`relative overflow-hidden rounded-xl p-3 ${index === results.length - 1 && entry.tier === 'legendary' ? 'bg-[#252842]' : 'bg-[#1b1e37]'}`}>
                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="flex min-w-0 items-center gap-2"><i className={`h-2.5 w-2.5 shrink-0 rounded-full ${tier.bar}`} /><b className="truncate">{entry.text}</b><span className={`shrink-0 rounded px-2 py-1 text-[10px] font-bold ${tier.color} bg-[#252842]`}>{tier.label}</span></span>
                    <span className="shrink-0 text-[#B7C0D9]">{share}% ({entry.count}/{answers.length}) <b className={`ml-1 ${tier.color}`}>+{entry.points}m</b></span>
                  </div>
                  <div className="relative h-9 overflow-hidden rounded-lg bg-[#090c25]"><div className={`h-full min-w-8 rounded-lg ${tier.bar}`} style={{ width: `${Math.max(share, 7)}%` }} /><span className="absolute inset-0 flex items-center px-3 font-mono text-[11px] font-bold uppercase text-[#0e112a]">{index === 0 ? 'Your input · room answer' : `${tier.label} answer`}</span></div>
                  {entry.tier === 'legendary' && <img src="/stitch/rarity-2.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" className="pointer-events-none absolute -right-5 -top-8 h-24 w-32 object-cover opacity-20" />}
                </div>;
              }) : <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 text-center"><Activity className="mb-3 text-[#6bd5ec]" /><span className="text-sm text-[#B7C0D9]">Waiting for room answers</span></div>}
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#090c25] px-4 py-4 text-sm font-semibold leading-6"><Sparkles className="shrink-0 text-[#F4B844]" /><span>Rarest answer gets a <b className="text-[#F4B844]">+{RARITY_POINTS.legendary}m depth surge</b> on the leaderboard!</span></div>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#1b1e37] px-4 py-3 text-xs"><span className="flex items-center gap-2 font-bold uppercase tracking-wide text-[#B7C0D9]"><Activity size={15} />Consensus spread</span><span className="font-mono font-bold">{answers.length ? `Entropy ${(results.length / answers.length).toFixed(2)}` : 'Waiting'}</span><span className="h-5 w-16 rounded-full border-b-2 border-[#6bd5ec]" /></div>
          </section>

          <aside id="battle-ranking" className={`${panel} flex min-h-[720px] flex-col p-6 lg:col-span-3`}>
            <div className="mb-6 flex items-center justify-between gap-2"><div><div className="text-xl font-semibold uppercase tracking-[.08em] text-[#F4B844]">Leaderboard</div><h2 className="text-base font-bold uppercase">Live rankings</h2></div><span className="rounded-full bg-[#252842] px-3 py-1.5 font-mono text-xs text-[#B7C0D9]">{leaderboard.length} players</span></div>
            <div className="space-y-2.5">
              {leaderboard.slice(0, 5).map((player, index) => <div key={player.id} className={`flex items-center justify-between gap-2 rounded-xl p-3 ${player.isYou ? 'border-l-4 border-[#6bd5ec] bg-[#252842]' : 'bg-[#1b1e37]'}`}>
                <div className="flex min-w-0 items-center gap-2.5">
                  {index < 3 ? <Medal size={18} className={index === 0 ? 'text-[#F4B844]' : index === 1 ? 'text-[#B7C0D9]' : 'text-[#d98855]'} /> : <span className="w-[18px] text-center font-mono text-xs text-[#B7C0D9]">{index + 1}</span>}
                  <img src={player.isYou ? '/stitch/stitch-logo-avatar.jpg' : AVATARS[index % AVATARS.length]} alt="" loading="lazy" decoding="async" className="h-8 w-8 rounded-full object-cover" />
                  <div className="min-w-0"><div className="flex items-center gap-1 truncate font-mono text-sm font-bold">{player.name}{player.isYou && <span className="rounded bg-[#704DE2] px-1.5 py-0.5 text-[9px] text-white">YOU</span>}</div><div className="truncate text-xs text-[#9e8be9]">{index === 0 ? 'Trench Code' : 'The Silent Engine'} · {player.depth.toLocaleString()}m</div></div>
                </div>
                <span className={`shrink-0 font-mono text-xs font-bold ${index === 0 ? 'text-[#F4B844]' : 'text-[#6bd5ec]'}`}>+{(store.battleAnswers.get(player.id) ?? []).slice(-1)[0]?.points ?? 10}m</span>
              </div>)}
            </div>
            <div className="mt-auto border-t border-white/[.07] pt-5">
              {answers.length > 0 && <div className="mb-4 rounded-xl bg-[#090c25] p-3"><div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase text-[#F4B844]"><Radio size={15} />Live stream event</div>{answers.slice(-1).map(({ entry }) => <div key={entry.submittedAt} className="truncate font-mono text-xs text-[#F4B844]">{store.displayName || 'You'} answered {entry.answerText}</div>)}</div>}
              <div className="flex items-center justify-between rounded-xl bg-[#252842] px-4 py-3 text-sm"><span className="flex items-center gap-2 text-[#B7C0D9]"><span>⚑</span>Target trench</span><b>3,000m</b><button aria-label="Target trench information" className="rounded-md bg-[#30334d] p-2 text-[#B7C0D9]"><Radio size={15} /></button></div>
            </div>
          </aside>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#171933] px-5 py-4 text-sm text-[#B7C0D9]">
          <span className="font-mono">● Live Battle Room {code}　•　Round {currentIndex + 1} of {questions.length}</span>
          <span className="font-semibold">{submitted ? <button onClick={nextQuestion} className="inline-flex items-center gap-1 text-[#F4B844]">NEXT QUESTION <ChevronRight size={16} /></button> : <span>NEXT QUESTION IN: <b className="text-[#F4B844]">Auto-advancing</b></span>}</span>
        </div>
      </main>

      <footer className="mt-8 border-t border-white/[.04] bg-[#090c25]">
        <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-3 px-5 py-8 xl:px-0"><div><div className="font-space-grotesk text-lg font-bold">DEVNET KRILLION</div><p className="mt-1 text-sm text-[#B7C0D9]">Cisco NetConnect PUP Acceleration Framework • DevNet © 2026</p></div><div className="flex gap-6 text-sm text-[#B7C0D9]"><a href="#docs">Docs</a><a href="#discord">Discord</a><a href="#github">GitHub</a></div></div>
      </footer>
    </div>
  );
}
