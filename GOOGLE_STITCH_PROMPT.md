# Google Stitch One-Shot Prompt — DevNet Krillion

## App Name
DevNet Krillion — Cosmic Trivia Game for Developer Onboarding

## One-Shot Prompt (copy-paste into Google Stitch)

---

Design a complete web application UI for "DevNet Krillion" — a daily cosmic trivia game for developer onboarding. The app has two modes: Daily Dive (solo, 7 questions/day) and Battle Rooms (2-50 players, live multiplayer). Use the following visual identity and generate ALL screens in one pass.

### VISUAL IDENTITY

**Theme**: Cosmic, futuristic networking. Dark-first. Based on Cisco NetConnect PUP branding — deep space aesthetic with electric violet energy.

**Color Palette**:
- Background: #080B24 (deep navy)
- Surface: #17133B (midnight purple)
- Primary accent: #704DE2 (electric violet) — buttons, highlights, active states
- Secondary accent: #74DDF4 (cyan) — secondary buttons, links, focus rings
- Tertiary: #B6A4FF (lavender) — soft highlights, hover states
- Text primary: #F7F8FF (soft white)
- Text muted: #B7C0D9 (muted blue-gray)
- Accent gold: #F4B844 — small badges, streak counters, achievements
- Borders: rgba(112, 77, 226, 0.2) subtle violet borders

**Typography**:
- Headings: Orbitron (geometric, futuristic, uppercase with letter-spacing 0.05em)
- Body/UI: Inter (clean, readable)
- Code/data: JetBrains Mono (monospace for scores, timers, room codes)
- Labels: Uppercase, 0.1em letter-spacing, 12px, muted color

**Spacing**: 8px base grid. Cards have 24px padding. Section gaps 32px. Max content width 1280px.

**Borders**: 1px solid rgba(112, 77, 226, 0.2). Border radius: 12px for cards, 8px for buttons/inputs, 4px for chips.

**Shadows**: Subtle violet glow on interactive elements: 0 0 20px rgba(112, 77, 226, 0.15). No harsh drop shadows.

**Motion**: Subtle fades (200-300ms), short slide-ups (400ms spring). No flashing, no continuous animation, no parallax. Hover states: slight scale (1.02) + glow increase. Focus states: 2px cyan ring.

### SCREENS TO GENERATE

Generate all 6 screens below. Each should be a complete, production-ready layout.

---

#### SCREEN 1: Landing / Mode Select

**Layout**: Full viewport. Centered content. Cosmic gradient background (deep navy → midnight purple, top to bottom). Subtle star field pattern (static, low opacity dots).

**Header**: Fixed top bar. Left: Square logo (waveform icon) + "DEVNET KRILLION" text in Orbitron. Right: "Daily" and "Battle" nav links (uppercase, spaced). Active link has violet underline.

**Hero**: Centered. Large heading "DIVE DEEPER" in Orbitron, 64px, soft white. Subtitle "Cosmic trivia for devNet onboarding" in Inter, 18px, muted. Below: two primary buttons side by side — "DAILY DIVE" (violet filled) and "BATTLE ROOM" (cyan outlined). Below buttons: "7 questions · 25 seconds each · rarity scores depth" in small muted text.

**Footer**: Simple. Social icons (GitHub, Discord, Twitter) + "devNet © 2026" in muted text. Centered.

---

#### SCREEN 2: Daily Dive

**Layout**: Two-column on desktop (question area left 60%, depth meter right 40%). Stack vertically on mobile.

**Question Card** (left): Dark navy card with violet border. Top: "QUESTION 3 OF 7" in uppercase label. Center: The prompt text in 24px Inter semibold, soft white. Below prompt: text input field (dark surface, violet border, placeholder "Type your answer..."). Below input: countdown timer in JetBrains Mono, 32px, cyan. Timer shows "0:25" and counts down. Last 5 seconds: timer turns red (#f87171) with subtle pulse.

**Submit button**: Full-width violet button "SUBMIT" below input. Disabled state when empty.

**Depth Meter** (right): Vertical depth gauge. Top: "DEPTH" label. A vertical bar that fills from top to bottom as score increases. Bar color transitions through zones: sky blue (#38bdf8) → blue (#60a5fa) → indigo (#818cf8) → purple (#a78bfa) → fuchsia (#d946ef) → rose (#fb7185). Current depth shown as large number in JetBrains Mono with "m" suffix. Below: zone label (e.g., "TWILIGHT ZONE") in Orbitron uppercase. Below zone: progress to next zone as thin line.

**Answer Feedback** (overlay on question card after submit): Brief flash showing points earned (+50) and tier badge ("RARE" in cyan pill). Auto-dismisses after 1.5s, advances to next question.

**Result Screen** (after Q7): Full card. "DIVE COMPLETE" heading. Depth meter large (center). Stats row: Total Points, Max Possible, Best Answer (rarest), Zone Reached. "SHARE CARD" button (violet) and "PLAY AGAIN TOMORROW" (cyan outlined). Share card preview: 1200×700 rectangle showing depth, zone, rarest answer, "CAN YOU GO DEEPER?" CTA.

---

#### SCREEN 3: Battle Lobby

**Layout**: Centered card on cosmic background. Max width 640px.

**Card**: Dark navy surface. Header: "BATTLE ROOM" in Orbitron. 

**Create Room Section**: "CREATE ROOM" label. Input: "Room Name" (optional). Button: "CREATE" violet filled. Below: "Or join an existing room"

**Join Section**: "ROOM CODE" label. Large input field (monospace, uppercase, letter-spaced) for 6-character code. Button: "JOIN" cyan outlined.

**Recent Rooms** (if any): List of recent room cards with code, player count, status badge.

---

#### SCREEN 4: Battle Room (Waiting)

**Layout**: Two-column. Left: player list. Right: room controls.

**Player List** (left, 60%): "PLAYERS" heading with count badge. Grid of player cards (2 columns). Each player card: avatar (deterministic colored circle with initials), display name, "HOST" badge (gold) if host. Empty slots shown as dashed outlines with "+" icon.

**Room Controls** (right, 40%): Room code displayed large in JetBrains Mono with "COPY" button. "SHARE LINK" button (cyan outlined) with QR code icon. Host only: "START GAME" button (violet, large, full width) with player count requirement "Need 2+ players". Non-host: "Waiting for host to start..." text with animated dots.

**Chat/Activity** (bottom): Small activity log showing join/leave events. "Alice joined", "Bob left", etc.

---

#### SCREEN 5: Battle Room (Active Game)

**Layout**: Three-column on desktop. Left: synced question (40%). Center: live frequency bars (35%). Right: live leaderboard (25%). Stack on mobile: question → bars → leaderboard.

**Question Panel** (left): Same question card as Daily but with "BATTLE MODE" badge. Timer synced across all players (server-authoritative). Below timer: "X players answered" counter. Input field with "SUBMIT" button. After submit: "Waiting for others..." state with checkmark.

**Frequency Bars** (center): "ANSWER FREQUENCY" heading. Vertical bars showing each unique answer submitted in the room. Each bar: answer text label + fill bar + count. Bars animate as answers come in. Color: cyan fill on dark track. Rarest answer (lowest frequency) gets gold highlight. After all answers in: bars "race" to final positions with spring animation.

**Live Leaderboard** (right): "LEADERBOARD" heading. Ranked list of players. Each row: rank number, avatar, name, depth score. Current user highlighted with violet left border. Updates in real-time as answers are scored. Top 3 get gold/silver/bronze accents.

**Round Transition** (overlay): Between questions, 3-second overlay showing "ROUND X COMPLETE" + top 3 answers with their rarity + who got them. "NEXT QUESTION" button (host) or auto-advance countdown.

---

#### SCREEN 6: Battle Results

**Layout**: Centered, max width 960px.

**Header**: "BATTLE COMPLETE" in Orbitron, 48px. Room code + date.

**Final Leaderboard**: Full-width ranked table. Columns: Rank, Player (avatar + name), Total Depth, Rarest Answer, Zone. Top 3 highlighted with gold/silver/bronze row backgrounds. Current user row has violet border.

**Share Section**: "SHARE YOUR RESULT" heading. Share card preview (1200×700). Buttons: "DOWNLOAD PNG" (violet), "COPY LINK" (cyan outlined). Share card shows: player name, rank, depth, zone, rarest answer, "CAN YOU GO DEEPER?" CTA.

**Actions**: "PLAY AGAIN" (violet) and "BACK TO LOBBY" (cyan outlined).

---

### COMPONENT SPECIFICATIONS

**Buttons**:
- Primary (violet): bg #704DE2, text white, hover bg #5a3dc4, glow 0 0 20px rgba(112,77,226,0.4). Border radius 8px. Padding 12px 24px. Font: Inter 600, uppercase, 14px, letter-spacing 0.05em.
- Secondary (cyan outlined): transparent bg, border 1px #74DDF4, text #74DDF4. Hover: bg rgba(116,221,244,0.1). Same padding/font.
- Ghost: transparent, text muted, hover text white.
- Disabled: opacity 0.4, cursor not-allowed.

**Cards**:
- Background: #17133B. Border: 1px solid rgba(112,77,226,0.2). Border radius 12px. Padding 24px. No shadow (use border instead).

**Inputs**:
- Background: #080B24. Border: 1px solid rgba(112,77,226,0.3). Border radius 8px. Padding 12px 16px. Text: #F7F8FF, Inter 400. Placeholder: #B7C0D9. Focus: border #74DDF4, ring 2px rgba(116,221,244,0.3).

**Timer**:
- Font: JetBrains Mono, 32px, semibold. Color: #74DDF4. Last 5s: #f87171 with subtle scale pulse (1.0 → 1.05). Background: none. No container.

**Depth Meter**:
- Vertical bar, 8px wide, rounded. Track: rgba(112,77,226,0.1). Fill: gradient from sky blue to rose (zone colors). Animated height transition: spring (stiffness 100, damping 20). Current value: large number above bar. Zone label below in Orbitron uppercase 12px.

**Player Avatar**:
- Circle, 40px default. Deterministic background color from name hash (violet/cyan/lavender/gold palette). Initials in white, Inter 600. Border: 2px solid rgba(255,255,255,0.1).

**Badges/Pills**:
- Small rounded-full. Padding 4px 12px. Font: Inter 500, 11px, uppercase. Variants: violet (bg rgba(112,77,226,0.2), text #B6A4FF), cyan (bg rgba(116,221,244,0.15), text #74DDF4), gold (bg rgba(244,184,68,0.15), text #F4B844).

**Frequency Bars**:
- Horizontal bars. Height 32px. Background track: rgba(112,77,226,0.1). Fill: #74DDF4 with 0.8 opacity. Label left (answer text, 14px Inter). Count right (JetBrains Mono, 12px). Rarest bar: gold fill + glow. Animation: width transition spring 300ms.

**Share Card**:
- 1200×700 rectangle. Background: cosmic gradient with star field. Center: "DEVNET KRILLION" logo (Orbitron). Below: player name, rank (#1 of 12), depth (4,700m), zone (TRENCH CODE in zone color). Bottom: rarest answer highlighted, "CAN YOU GO DEEPER?" CTA in violet.

### RESPONSIVE BEHAVIOR

- Desktop (≥1024px): Multi-column layouts as described
- Tablet (768-1023px): Two-column → single column for game screens
- Mobile (<768px): Everything stacks vertically. Nav collapses to hamburger. Depth meter becomes horizontal bar at top of question card. Leaderboard becomes bottom sheet. Frequency bars become vertical stack.

### ACCESSIBILITY

- All interactive elements have visible focus states (2px cyan ring)
- Contrast ratio ≥ 4.5:1 for all text
- Semantic HTML (header, nav, main, section, article)
- ARIA labels on icon-only buttons
- Keyboard navigation: Tab through all interactive elements, Enter to submit
- Screen reader: announce timer countdown, answer results, leaderboard changes

### DO NOT INCLUDE

- No light mode (dark only)
- No sidebar navigation
- No modal overlays except result screens
- No continuous animations or parallax
- No illustrations or stock photos (use geometric patterns, gradients, and the logo only)
- No social login UI (guest-first, optional auth later)

---

### OUTPUT FORMAT

Generate as a single-page web application with client-side routing. Use React + Tailwind CSS. Include:
1. All 6 screens as route components
2. Shared component library (Button, Card, Input, Timer, DepthMeter, Avatar, Badge, FrequencyBar, ShareCard)
3. Design tokens as Tailwind config extension
4. Responsive breakpoints
5. Dark theme only

Use placeholder data for all dynamic content. Make it pixel-perfect and production-ready.