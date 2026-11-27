# Build MelodyBuddy — An Interactive Musical Gift & Rhythm Gaming Platform

## 1. Project overview

Build a complete, production-ready, responsive, full-stack web application called **MelodyBuddy**.

**Tagline:** Don't just dedicate a song. Gift a musical experience.

MelodyBuddy is an interactive musical gaming platform that combines rhythm games, original music composition, virtual companions, personalized gifting, character evolution and immersive visual experiences.

The primary innovation is allowing users to create original musical compositions, automatically transform them into playable rhythm games, attach personalized messages and share the experience with someone as a digital gift.

The application must feel like a professionally developed indie game, not a generic AI-generated website or static dashboard.

## 2. Project objectives

Develop an application that:

- Provides genuinely interactive and entertaining gameplay.
- Allows users to create original music without musical knowledge.
- Transforms musical compositions into playable rhythm challenges.
- Allows users to create personalized musical gifts.
- Includes an animated virtual musical companion.
- Rewards players through progression, achievements and unlockable content.
- Works seamlessly on desktop, tablet and mobile devices.
- Saves player progress and personalized gifts persistently.
- Provides a memorable, emotionally meaningful gifting experience.
- Is fully deployable and accessible through a public Replit URL.

## 3. Technology stack

Use the following technologies where appropriate:

- Frontend: React, TypeScript and Vite.
- Styling: Tailwind CSS.
- Game engine: Phaser.js or optimized HTML5 Canvas.
- Audio engine: Web Audio API or Tone.js.
- Animations: Framer Motion, CSS animations and sprite-based animation.
- Backend: Node.js and Express.
- Database: PostgreSQL using Replit's supported database integration.
- Validation: Zod or equivalent.
- Testing: Vitest and Playwright.
- Deployment: Replit.

Avoid unnecessary external dependencies, expensive APIs and paid services. All core functionality should work without an external AI subscription.

Use original synthesized sounds, original compositions and appropriately licensed assets.

## 4. Visual design and user experience

Create a premium, immersive, music-inspired gaming interface.

### Design direction

- Deep midnight blue and dark purple backgrounds.
- Vibrant neon gradients.
- Electric blue, violet, pink and cyan accents.
- Glowing musical notes and interactive particles.
- Animated backgrounds that respond to music.
- Smooth page transitions.
- High-quality typography.
- Glassmorphism used selectively.
- Visually distinctive game environments.
- Consistent iconography.
- Attractive animated character designs.
- Responsive layouts.
- Light and dark themes where appropriate.

The application should feel like a combination of a professional rhythm game, digital music studio and magical virtual companion experience while maintaining its own original visual identity.

Do not rely on emojis as the primary game graphics. Create original SVG illustrations, animated characters, procedural graphics or properly licensed game assets.

Avoid excessive text, generic dashboard cards, unnecessary gradients and cluttered interfaces.

Every interactive element must provide meaningful visual feedback.

## 5. Landing page

Create an immersive landing page featuring:

- MelodyBuddy animated logo.
- Animated musical companion.
- Interactive musical background.
- Floating musical notes.
- Clear product tagline.
- A short explanation of the gifting experience.
- Interactive demonstration.
- Featured gameplay modes.
- Companion evolution preview.
- Example musical gifts.

Primary action buttons:

- Play Now
- Create a Musical Gift
- Explore Game Modes
- Meet Your Companion
- Try Demo

Allow visitors to immediately experience the game without creating an account.

Include a preconfigured, fully functional sample birthday gift that judges can open and play immediately.

## 6. Game mode 1 — Rhythm Rush

Develop a fully functional rhythm game inspired by falling-note musical gameplay.

### Gameplay

- Display four vertical musical lanes.
- Generate musical notes that move toward a hit zone.
- Synchronize falling notes precisely with the music.
- Allow keyboard controls using D, F, J and K.
- Provide large touchscreen controls on mobile.
- Support single notes and simultaneous notes.
- Introduce hold notes if timing and implementation remain reliable.
- Provide immediate feedback for successful and missed notes.

### Scoring system

- Perfect hit: 100 points.
- Great hit: 75 points.
- Good hit: 50 points.
- Miss: 0 points.
- Consecutive successful hits increase the combo multiplier.
- Track maximum combo.
- Calculate accuracy.
- Award experience points and virtual coins.

Use configurable timing windows, initially:

- Perfect: within 50 milliseconds.
- Great: within 100 milliseconds.
- Good: within 160 milliseconds.

Include an audio latency calibration feature.

### Difficulty levels

- Beginner.
- Easy.
- Normal.
- Hard.
- Expert.

Difficulty must affect note density, rhythmic complexity and gameplay speed without making synchronization unreliable.

### Game interface

Display:

- Current score.
- Combo multiplier.
- Accuracy percentage.
- Song progress.
- Remaining time.
- Animated musical companion.
- Pause and restart controls.
- Sound and volume controls.

### Results screen

After completing a game, display:

- Final score.
- Accuracy.
- Highest combo.
- Perfect, Great, Good and Miss counts.
- Coins earned.
- XP earned.
- Personal best.
- Achievement unlocks.
- Replay button.
- Next challenge button.

Implement original musical tracks across multiple difficulty levels.

Include practice mode, reduced-motion mode and adjustable game speed.

## 7. Game mode 2 — Melody Studio

Create an interactive music composition studio that requires no prior musical experience.

### Virtual instruments

Include synthesized versions of:

- Piano.
- Guitar-like plucked strings.
- Drums.
- Synthesizer.
- Bell.
- Bass.

### Music creation tools

- Interactive piano keyboard.
- Physical keyboard support.
- Touchscreen support.
- Real-time audio playback.
- Record and stop recording.
- Play and pause compositions.
- Undo and redo.
- Clear composition with confirmation.
- Adjustable BPM.
- Adjustable volume.
- Instrument selection.
- Metronome.
- Loop playback.
- Multiple musical tracks.

### Step sequencer

Create a professional 16-step music sequencer.

Allow users to:

- Activate and deactivate musical steps.
- Select different instruments.
- Create drum patterns.
- Add melodic notes.
- Adjust tempo.
- Hear changes in real time.
- Save compositions.
- Load saved compositions.
- Edit and delete existing compositions.

Include beginner-friendly original melody templates with moods such as:

- Happy.
- Celebration.
- Romantic.
- Peaceful.
- Adventure.
- Dreamy.
- Energetic.
- Mysterious.

### Music-to-game conversion

Implement a core feature that converts recorded melodies and sequencer compositions into playable rhythm games.

Convert composition events into:

- Note timestamps.
- Musical lanes.
- Note duration.
- Difficulty parameters.
- Beat maps.

Ensure the rhythm game uses the same audio timeline as the original composition.

Allow users to preview and play the generated game before publishing it as a gift.

This feature is essential and must work end-to-end.

## 8. Game mode 3 — Beat Memory

Create a musical memory challenge.

### Gameplay

- Display four to six colorful musical pads.
- Play an original sequence of notes.
- Animate each pad as its sound plays.
- Ask the player to repeat the sequence.
- Increase sequence length progressively.
- Increase complexity as the player advances.
- Provide immediate visual and audio feedback.
- Allow retrying failed levels.

Include:

- Difficulty selection.
- High scores.
- Streak tracking.
- XP rewards.
- Coin rewards.
- Companion reactions.
- Practice mode.

Provide visual cues in addition to sound so the game remains accessible to players with hearing limitations.

## 9. Virtual musical companion

Develop an animated virtual companion that accompanies the player throughout the application.

Create an original mascot named **Melody**.

The companion should have expressive animations and a friendly personality.

### Interactive behaviors

- Idle breathing animation.
- Blinking.
- Smiling.
- Dancing to music.
- Reacting to successful notes.
- Celebrating high combos.
- Responding to user clicks.
- Encouraging players after missed notes.
- Sleeping or resting when inactive.
- Celebrating achievements.
- Reacting to newly unlocked gifts.

The companion's movement should respond to audio intensity or beat timing where practical.

### Companion statistics

Display:

- Happiness.
- Musical energy.
- Experience points.
- Current level.
- Evolution stage.

### Care interactions

Allow players to:

- Pet their companion.
- Feed musical treats.
- Play music for it.
- Dance with it.
- Customize its appearance.
- Decorate its environment.

Do not punish users for inactivity. The companion must never die, become permanently unhappy or require constant attention.

### Evolution stages

Implement four visually distinct evolution stages:

**Stage 1: Musical Egg**

A mysterious glowing egg that responds to musical notes.

**Stage 2: Beat Buddy**

A small animated musical creature with headphones.

**Stage 3: Melody Master**

A more developed companion with enhanced animations, instruments and musical effects.

**Stage 4: Music Guardian**

A magical advanced companion with glowing wings, musical particles and special celebration animations.

Use configurable XP thresholds.

Make evolution visually rewarding through animated transformation sequences.

## 10. Personalized musical gift creator

This is the most important feature of the application and must be exceptionally polished.

Create a multi-step gift creation wizard.

### Step 1 — Recipient information

Collect:

- Recipient's name.
- Sender's display name.
- Occasion.
- Optional relationship.
- Gift title.
- Personalized welcome message.

Occasions should include:

- Birthday.
- Anniversary.
- Wedding.
- Friendship.
- Graduation.
- Thank you.
- Christmas.
- Congratulations.
- Just because.
- Custom occasion.

### Step 2 — Customize the gift

Allow the sender to select:

- Musical theme.
- Visual theme.
- Companion appearance.
- Favorite colors.
- Difficulty level.
- Gift opening animation.
- Background environment.

### Step 3 — Add music

Allow the sender to:

- Create an original melody.
- Select an original built-in composition.
- Use the step sequencer.
- Record a composition.
- Preview the selected music.
- Convert it into a rhythm challenge.

### Step 4 — Add personalized surprises

Allow senders to add:

- Personal letters.
- Encouraging messages.
- Photos.
- Shared memories.
- Virtual greeting cards.
- Special announcements.
- Optional safe external links.

Provide image previews, file size validation and appropriate upload security.

### Step 5 — Configure surprise unlocking

Allow surprises to unlock when recipients:

- Complete a musical challenge.
- Achieve a particular score.
- Reach a companion level.
- Complete Beat Memory.
- Discover an optional hidden collectible.

Provide an accessible alternative unlock method so recipients are never permanently prevented from receiving their gift because of difficulty.

### Step 6 — Preview gift

Provide a complete preview of the recipient's experience.

Allow the sender to test:

- Opening animation.
- Musical challenge.
- Companion introduction.
- Personalized messages.
- Final surprise reveal.

### Step 7 — Publish and share

Generate a unique, difficult-to-guess gift URL.

Provide:

- Copy gift link.
- QR code.
- Native sharing where supported.
- Printable gift card.
- Gift link preview.
- Creator controls to edit, revoke or delete the gift.

Recipients must be able to open and play the gift without creating an account.

Do not publicly expose private gift details or recipient information in searchable directories.

## 11. Gift-opening experience

When recipients open their unique gift link:

1. Display a beautiful animated gift box.
2. Reveal the recipient's name and personalized greeting.
3. Invite the recipient to open the gift.
4. Play a magical opening animation.
5. Reveal the musical companion.
6. Introduce the personalized musical challenge.
7. Allow the recipient to play the rhythm game.
8. Unlock personalized surprises after completing the challenge.
9. Display a cinematic final celebration.
10. Allow the recipient to keep playing and developing their companion.

Include an optional animation showing the companion delivering a personalized letter.

This experience should feel emotionally meaningful and memorable rather than resembling a standard form submission.

## 12. Musical worlds

Create visually distinct environments:

### Neon City

A futuristic city with synchronized neon lighting and musical waves.

### Enchanted Forest

A peaceful magical forest with glowing musical creatures.

### Cosmic Galaxy

A space-themed environment with stars, planets and floating musical notes.

### Celebration Kingdom

A colorful environment featuring fireworks, confetti and festive decorations.

### Dream Garden

A relaxing environment with pastel colors, flowers and soft animations.

Unlock additional environments through progression.

Implement the environments using reusable graphics and animation systems to keep performance efficient.

## 13. Rewards and progression

Implement a fair, virtual-only reward system.

Players earn:

- Musical XP.
- Melody Coins.
- Achievements.
- Companion accessories.
- New instruments.
- Environment themes.
- Decorative items.

Include achievements such as:

- First Note.
- First Melody.
- Perfect Performance.
- Combo Master.
- Memory Champion.
- Musical Explorer.
- Gift Creator.
- Companion Guardian.

Include personal statistics:

- Total games played.
- Highest score.
- Average accuracy.
- Longest combo.
- Compositions created.
- Gifts created.
- Achievements unlocked.
- Companion level.

Avoid real-money purchases, gambling mechanics, loot boxes and manipulative reward systems.

## 14. Player dashboard

Create a personalized player dashboard with:

- Animated companion.
- Current level.
- Experience progress.
- Virtual coin balance.
- Continue playing.
- Recently played games.
- Saved compositions.
- Created gifts.
- Received gifts.
- Personal best scores.
- Achievement collection.
- Companion customization.
- Settings.

Guest players should be able to save local progress.

Provide optional account creation for synchronization across devices and secure management of published gifts.

## 15. Navigation structure

Include the following primary navigation destinations:

- Home.
- Play.
- Music Studio.
- My Companion.
- Create Gift.
- My Gifts.
- Achievements.
- Settings.

Use desktop navigation and mobile-friendly bottom navigation where appropriate.

Create dedicated routes for individual games, saved compositions and shared gifts.

## 16. Backend and database

Design a maintainable backend with appropriate validation, authorization and error handling.

Create database structures for:

- Users.
- Guest sessions where needed.
- Companion profiles.
- Musical compositions.
- Composition note events.
- Rhythm game beat maps.
- Game sessions.
- Player statistics.
- Achievements.
- Virtual inventory.
- Gifts.
- Gift messages.
- Gift attachments.
- Gift unlock progress.
- User settings.

Store timestamps consistently.

Use migrations and database constraints.

Ensure published gifts persist across server restarts and deployments.

Provide appropriate access control so users cannot edit or delete gifts belonging to someone else.

Validate game scores and reward requests server-side where they affect persistent progression.

## 17. Audio engine and synchronization

Implement reliable browser-based audio.

Requirements:

- Use the audio clock as the authoritative gameplay timing source.
- Synchronize visual notes with scheduled audio events.
- Avoid relying exclusively on frame timing or JavaScript timers.
- Support browser audio activation through user interaction.
- Prevent overlapping or unintended audio playback.
- Properly stop audio when games are paused or exited.
- Provide master volume and mute controls.
- Support latency calibration.
- Handle browser tab visibility changes.
- Maintain accurate note timing on both mobile and desktop.

Use original synthesized melodies and original beat patterns.

Do not include copyrighted commercial music unless explicitly authorized and appropriately licensed.

## 18. Accessibility and responsive design

Ensure support for:

- Mobile phones.
- Tablets.
- Desktop computers.
- Keyboard-only navigation.
- Touch controls.
- Screen-reader-friendly interface elements.
- Reduced-motion settings.
- High-contrast options.
- Colorblind-friendly note indicators.
- Adjustable difficulty.
- Adjustable sound volume.
- Visual alternatives to important audio cues.
- Accessible gift unlocking.

Avoid relying on color or sound alone to communicate important gameplay information.

Make buttons appropriately sized for mobile devices.

## 19. Security and privacy

Implement:

- Input validation.
- Output sanitization.
- Secure authentication where applicable.
- Secure session management.
- Rate limiting.
- File upload restrictions.
- Authorization checks.
- Protection against SQL injection.
- Protection against cross-site scripting.
- Secure random gift identifiers.
- Environment variables for secrets.
- Safe handling of external links.
- Appropriate privacy controls.

Never expose API keys, database credentials or personal gift content in logs or client-side bundles.

Provide clear information explaining that anyone with a gift link may be able to view its contents.

Include functionality to revoke shared links and delete personal data.

## 20. Functional testing

Create automated unit, integration and end-to-end tests.

Test at least the following:

- Guest can open the homepage.
- Guest can play Rhythm Rush.
- Keyboard and touchscreen controls work.
- Note timing and scoring are correct.
- Pause, resume and restart work correctly.
- Music can be recorded and played back.
- Compositions can be saved and loaded.
- Step sequencer generates valid compositions.
- Compositions convert into playable rhythm challenges.
- Beat Memory sequences function correctly.
- Companion XP and levels update correctly.
- Companion evolution unlocks correctly.
- Personalized gifts can be created.
- Gift links can be opened from a separate browser session.
- Recipients can play without registration.
- Personalized surprises unlock correctly.
- Accessible alternative unlock methods work.
- Progress survives page refresh.
- Published gifts survive server restarts.
- Unauthorized users cannot modify private resources.
- Invalid or revoked gift URLs display appropriate messages.
- Mobile layouts function without horizontal scrolling.
- Audio does not continue unexpectedly after navigation.

Fix identified bugs before considering development complete.

## 21. Performance and quality standards

The application must:

- Load efficiently.
- Avoid unnecessary large dependencies.
- Maintain smooth gameplay on reasonably capable devices.
- Target 60 FPS where supported.
- Handle loading and network failures gracefully.
- Prevent duplicate reward claims.
- Prevent broken navigation.
- Provide helpful empty states.
- Provide clear error messages.
- Avoid dead buttons and placeholder functionality.
- Use efficient graphics and audio resources.
- Preserve progress during unexpected refreshes where practical.

Do not claim a feature works unless it has actually been implemented and tested.

## 22. Competition requirements

This application is intended for the Handshake AI Skills Studio × Replit Make an App as a Gift Challenge.

Optimize the application against the four official judging criteria, each weighted at 25%.

### Execution — 25%

Deliver a stable, complete and demo-ready application.

Ensure the personalized musical gift workflow functions end-to-end.

### Creativity — 25%

Differentiate the product through original music-to-game conversion, animated musical companions and personalized gift adventures.

### Usefulness and Value — 25%

Provide genuine entertainment, emotional connection, creative expression and a reusable gifting experience.

### Polish and Thoughtfulness — 25%

Deliver premium visuals, intuitive navigation, accessible gameplay, thoughtful edge-case handling and a memorable recipient experience.

Target the highest official five-point rubric level in each category.

Do not assume that these criteria are the complete monthly technical requirements; allow the implementation to accommodate additional challenge instructions.

## 23. Development phases

Implement the application incrementally.

### Phase 1 — Core foundation

- Establish frontend and backend architecture.
- Configure database and routing.
- Build responsive landing page.
- Establish visual design system.
- Implement original companion graphics.
- Configure the audio engine.

### Phase 2 — Core gameplay

- Implement Rhythm Rush.
- Implement scoring and timing.
- Implement original audio tracks.
- Implement Beat Memory.
- Implement pause, restart and results.
- Test desktop and mobile controls.

### Phase 3 — Music Studio

- Implement virtual piano.
- Implement recording and playback.
- Implement step sequencer.
- Implement instrument selection.
- Implement composition persistence.
- Implement music-to-game conversion.

### Phase 4 — Personalized gifting

- Implement gift creation wizard.
- Implement personalized messages.
- Implement gift preview.
- Implement secure shareable links.
- Implement recipient gameplay.
- Implement surprise unlocking.
- Implement the cinematic final reveal.

### Phase 5 — Companion and progression

- Implement companion animations.
- Implement XP and virtual coins.
- Implement evolution stages.
- Implement achievements.
- Implement customization.
- Implement player statistics.

### Phase 6 — Final refinement

- Conduct automated and manual testing.
- Fix functional and visual issues.
- Optimize audio synchronization.
- Verify mobile responsiveness.
- Improve accessibility.
- Prepare demonstration content.
- Deploy the application.

Prioritize a complete core gifting experience over partially implemented advanced features.

## 24. Deliverables

Deliver:

1. Complete working full-stack application.
2. Organized and maintainable source code.
3. Database schema and migrations.
4. Responsive user interface.
5. Functional rhythm game.
6. Functional original music studio.
7. Functional musical memory game.
8. Animated evolving companion.
9. Personalized gift creation workflow.
10. Shareable gift URLs.
11. Persistent game progression.
12. Automated tests.
13. README with setup and deployment instructions.
14. Public Replit deployment URL.
15. Preconfigured judge-friendly demonstration gift.
16. Suggested project title and description.
17. Competition cover image design or locally generated SVG cover asset.

## 25. Final acceptance criteria

The application is considered complete only when a new visitor can:

1. Open the deployed website.
2. Immediately play an original rhythm challenge.
3. Interact with the animated companion.
4. Create an original musical composition.
5. Convert the composition into a playable rhythm game.
6. Create a personalized gift containing that game.
7. Generate a shareable URL.
8. Open that URL in a separate browser session.
9. Complete the musical challenge.
10. Unlock the personalized message.
11. Receive a rewarding animated celebration.
12. Refresh the page without losing required persistent data.

The entire experience must work without manually editing code, database records or configuration files.

## Final instructions to Replit Agent

Act as a senior full-stack engineer, game developer, audio engineer, UI/UX designer and software quality engineer.

First, establish the application architecture and implementation plan. Then build the application incrementally, running and testing each major feature before proceeding.

Do not stop after creating the landing page or frontend mockups.

Do not use fake functionality, hardcoded success messages, nonfunctional buttons or placeholder gameplay.

Make reasonable implementation decisions independently. Prioritize a stable and polished end-to-end musical gifting experience.

If advanced features threaten stability or completion, simplify those features while preserving the core application.

Create an original, memorable gaming experience that people would genuinely enjoy receiving as a gift.

Build MelodyBuddy to competition-quality standards.