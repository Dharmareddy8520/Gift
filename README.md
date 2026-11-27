# MelodyBuddy

**Don't just dedicate a song. Gift a musical experience.**

MelodyBuddy is a playable musical gift app. Visitors can compose a melody in a 16-step studio, turn it into a four-lane rhythm challenge, add a personal letter, and share a private gift link. Recipients can play without an account. A sample birthday gift is available at `/gift/demo-birthday`.

The original project brief is preserved in [SPECIFICATION.md](SPECIFICATION.md).

## Run locally

Requires Node.js 24 or later.

```bash
npm install
npm run server
npm run dev
```

The API listens on port 3001 and Vite serves the app on port 5173. Open the Vite URL for development. For a production-style local run:

```bash
npm run build
npm start
```

Open `http://localhost:3001`.

## Replit deployment

1. Import the project into Replit and install dependencies with `npm install`.
2. Provision a PostgreSQL database and set `DATABASE_URL` in Replit Secrets. The server creates its two tables at startup.
3. Deploy with `npm run build && npm run start`. The included `.replit` file supplies these commands.
4. Open the public Replit URL, then test `/gift/demo-birthday` and a newly published gift in a separate browser session.

When `DATABASE_URL` is absent, the server uses `data/melodybuddy.sqlite`. This is suitable for local development. Use PostgreSQL for deployed persistence. `PORT` and `DATA_DIR` are optional environment variables.

## Features

- Audio-clock rhythm game with keyboard and touch lanes, score windows, combos, difficulty filtering, pause, practice, speed, and latency adjustment.
- Synthesized instruments, live keyboard, recording, looping, metronome, 16-step sequencer, and saved compositions. A saved composition can become a gift challenge.
- Beat Memory with increasing sequences and visual cues.
- Animated companion with four XP stages, care interactions, achievements, and local progress.
- Gift wizard with recipient details, visual world, music, personal message, preview, private link, sharing, creator editing, and permanent deletion.
- Browser-based local progress and server-stored published gifts. Owner secrets are kept on the creator's device and checked before editing or deletion.
- Responsive desktop and mobile layout, reduced-motion setting, and an accessible gift reveal path.

## Checks

```bash
npm run build
npm test
npm run test:e2e
```

The end-to-end test uses an installed Chrome browser. On systems with a different Chrome path, set `CHROME_PATH`.

## Current scope

Published gifts and recipient play work across browser sessions. Local player progress and creator keys remain on the original browser; account synchronization is not implemented. Gifts support text letters, but photo uploads, QR cards, and server-verified competitive scores are not implemented. The gift reveal has a skip option so no recipient is blocked by game difficulty. A public deployment URL must be created in the user's Replit account.

**Competition title:** MelodyBuddy — A Song You Can Play, A Gift You Can Feel  
**Description:** Compose a melody, turn it into a rhythm adventure, and share a personal musical gift that opens with a smile.
