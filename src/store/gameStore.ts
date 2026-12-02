// src/store/gameStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameState, Question, Answer, Player, Room, DailyCompletion } from '@/types/game';
import { generateGuestId } from '@/lib/game/engine';

interface GameActions {
  // Identity
  setDisplayName: (name: string) => void;

  // Daily Dive
  setDailyQuestions: (questions: Question[]) => void;
  submitDailyAnswer: (answer: Answer) => void;
  setDailyTimerEndsAt: (endsAt: number | null) => void;
  setDailyStatus: (status: GameState['dailyStatus']) => void;
  setDailyResult: (result: DailyCompletion | null) => void;
  resetDaily: () => void;

  // Battle Room
  setRoom: (room: Room | null) => void;
  addPlayer: (player: Player) => void;
  removePlayer: (playerId: string) => void;
  setBattleStatus: (status: GameState['battleStatus']) => void;
  setBattleTimerEndsAt: (endsAt: number | null) => void;
  setBattleCurrentIndex: (index: number) => void;
  submitBattleAnswer: (playerId: string, answer: Answer) => void;
  resetBattle: () => void;
}

const initialState: GameState = {
  dailyQuestions: [],
  dailyAnswers: [],
  dailyCurrentIndex: 0,
  dailyTimerEndsAt: null,
  dailyStatus: 'idle',
  dailyResult: null,

  room: null,
  battleCurrentIndex: 0,
  battleTimerEndsAt: null,
  battleStatus: 'idle',
  battleAnswers: new Map(),

  guestId: generateGuestId(),
  displayName: '',
};

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set) => ({
      ...initialState,

      setDisplayName: (name) => set({ displayName: name }),

      setDailyQuestions: (questions) => set({ dailyQuestions: questions, dailyCurrentIndex: 0, dailyAnswers: [] }),
      submitDailyAnswer: (answer) => set((state) => ({
        dailyAnswers: [...state.dailyAnswers, answer],
        dailyCurrentIndex: state.dailyCurrentIndex + 1,
      })),
      setDailyTimerEndsAt: (endsAt) => set({ dailyTimerEndsAt: endsAt }),
      setDailyStatus: (status) => set({ dailyStatus: status }),
      setDailyResult: (result) => set({ dailyResult: result }),
      resetDaily: () => set({
        dailyQuestions: [],
        dailyAnswers: [],
        dailyCurrentIndex: 0,
        dailyTimerEndsAt: null,
        dailyStatus: 'idle',
        dailyResult: null,
      }),

      setRoom: (room) => set({ room }),
      addPlayer: (player) => set((state) => {
        if (!state.room) return state;
        return { room: { ...state.room, players: [...state.room.players, player] } };
      }),
      removePlayer: (playerId) => set((state) => {
        if (!state.room) return state;
        return { room: { ...state.room, players: state.room.players.filter(p => p.id !== playerId) } };
      }),
      setBattleStatus: (status) => set({ battleStatus: status }),
      setBattleTimerEndsAt: (endsAt) => set({ battleTimerEndsAt: endsAt }),
      setBattleCurrentIndex: (index) => set({ battleCurrentIndex: index }),
      submitBattleAnswer: (playerId, answer) => set((state) => {
        const newAnswers = new Map(state.battleAnswers);
        const existing = newAnswers.get(playerId) || [];
        newAnswers.set(playerId, [...existing, answer]);
        return { battleAnswers: newAnswers };
      }),
      resetBattle: () => set({
        room: null,
        battleCurrentIndex: 0,
        battleTimerEndsAt: null,
        battleStatus: 'idle',
        battleAnswers: new Map(),
      }),
    }),
    {
      name: 'devnet-krillion-store',
      partialize: (state) => ({
        guestId: state.guestId,
        displayName: state.displayName,
      }),
    }
  )
);