# DEVnet Krillion Architecture

## Product shape

DEVnet Krillion is a client-side React trivia game. The Google Stitch archive at `C:\Users\ramen\Downloads\mncdtest1A\stitch_untitled_project.zip` is the visual source of truth for the cosmic deep-abyss direction. Its screens map to the product as follows:

| Stitch screen | App route | Responsibility |
| --- | --- | --- |
| `landing_mode_select` | `/` | Choose a play mode |
| `daily_dive_game_arena` | `/daily` | Solo daily question flow |
| `battle_lobby_create_join` | `/battle` | Create or join a room |
| `battle_arena_active_match` | `/battle/:code` | Active match only: question, live answer distribution, standings |

The active battle page uses the Stitch product navigation: **Daily Dive**, **Battle Rooms**, **Leaderboard**, and **Stats**. Daily Dive opens `/daily`; Battle Rooms returns to `/battle`; Leaderboard and Stats navigate to their corresponding sections of the active match. This navigation is scoped to the battle room. The surrounding game retains its own landing and daily flows.

## Runtime architecture

| Concern | Current implementation |
| --- | --- |
| Frontend | Vite, React 18, TypeScript |
| Routing | React Router 6 (`src/App.tsx`) |
| State | Zustand store (`src/store/gameStore.ts`) |
| Game rules | Scoring and depth tiers in `src/lib/game/engine.ts` |
| Styling | Tailwind CSS 3 utilities plus `src/index.css` |
| Icons | Lucide React |
| Fonts | Inter, Space Grotesk, JetBrains Mono, with Orbitron used for brand accents |
| Persistence / backend | Browser-side demo state; no server-backed multiplayer or database is currently wired |

This describes the working repository, not a planned Next.js/Supabase deployment. Routes and game state are client-side; room codes currently select the interface flow and do not establish network synchronization.

## Battle room composition

`src/pages/BattleArena.tsx` owns the active match screen and composes three responsive regions:

1. **Question and answer** — round, prompt, timer, answer options, submit/locked state, and round progress.
2. **Live answers** — answer frequencies, rarity emphasis, and recent submissions for the current question.
3. **Leaderboard** — player depth totals, current rank, and round position.

At wide widths these regions form the Stitch three-column arena. At narrow widths they stack in reading order. The shell contains the room identity and the four battle-room tabs. Results remain a separate `/battle/:code/results` route.

`src/store/gameStore.ts` is the shared client state boundary. The arena reads the current room, round, timer, and answer map from the store; `scoreAnswer` computes the submitted answer result. The displayed live distribution is derived from answers in the store, so it is a local prototype until a realtime transport is connected.

## Visual system and supplied assets

Use the ZIP’s `cosmic_deep_abyss/DESIGN.md` and screen exports as the design contract:

- Canvas: deep navy `#080B24` / `#0E112A`; raised panels: `#17133B`.
- Main action and selection: violet `#704DE2`; secondary signal: cyan `#74DDF4`.
- Text: near-white `#F7F8FF`, muted `#B7C0D9`; rarity accent: gold `#F4B844`.
- Body and display typography: Inter and Space Grotesk; telemetry: JetBrains Mono.
- Keep copy short and use the Stitch panel hierarchy, rarity colors, restrained glows, and dark cosmic backdrop. Avoid the unrelated pixel-terminal / scanline treatment.

The ZIP contains five animated SVG documents (`animated_svg_1`–`animated_svg_5`) for nebula / rarity visuals. The app’s shared brand mark is `public/logo.svg`; reference HTML and screenshots are retained in `stitch-reference/`. Copy any required artwork into `public/` and reference it with a local path. Do not rely on Stitch preview URLs or remote Google-hosted image URLs at runtime. Preserve accessible text alternatives for informative images; atmospheric artwork should be decorative.

## Source map

```text
src/
  App.tsx                     route table
  pages/
    Landing.tsx               mode selection
    DailyDive.tsx             solo daily flow
    BattleLobby.tsx           create / join room
    BattleArena.tsx            active match and battle-only navigation
    BattleResults.tsx         match summary
  components/ui/              reusable controls, cards, timer, depth meter
  store/gameStore.ts          shared browser-side game state
  lib/game/engine.ts          answer scoring and depth tiers
  types/game.ts               game and room types
  index.css                   global cosmic styling
public/                       locally served visual assets
stitch-reference/             Stitch HTML exports and logo reference
```

## Change boundaries

- Keep match-only navigation and live-match content inside `BattleArena`.
- Keep game rules in `src/lib/game/engine.ts`; keep shared state changes in the Zustand store.
- Treat Stitch screens and `DESIGN.md` as the authority when remapping the visual design.
- If realtime rooms are added later, replace the local room-answer source behind the store; preserve the page’s view composition.
- Do not document Supabase, Next.js, authentication, or deployment services as implemented until they exist in this repository.
