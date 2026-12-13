DOM RELICBOUND: THE LOST KINGDOM
================================

RUNNING
Open relicbound/index.html through any static HTTP server, including GitHub Pages.
No backend, build step, external model service or essential CDN is required.
The authoritative source is the readable module script in index.html. characters.js
loads local skinned GLBs using the site's bundled Three.js r160 / GLTFLoader.

CHAPTERS
I.   The Sunken Gate — Jungle Temple / The Stone Warden
II.  The Crystal Caverns — Crystal Caverns / The Deep Watcher
III. The Ember Sanctum — Volcanic Sanctum / The Ember King
IV.  The Starfall Observatory — Celestial Vault / The Star Warden

CHARACTERS
Two adult explorers, four chapter enemy types and four distinct bosses are original
skinned GLB assets in assets/models/. Each has its own AnimationMixer and skeleton.
Idle / Walk / Run / Jump / Attack / Shoot / Hit / Death are driven by game state.
The source model generator, per-file provenance, sizes and triangle counts are
provided with the model credits. A failed GLB load retains the legacy humanoid
fallback so it cannot prevent a chapter from running. No shared model geometry is
disposed during a chapter change; actor mixers and bone textures are released.

HOW TO PLAY
WASD / arrows: move. Hold Shift: sprint; tap Shift: dodge.
C: jump. Space or J: melee. F: auto-aim pistol. R: reload. E: interact / climb.
Esc or P: pause. All essential actions also have landscape touch buttons.
Touch users hold the DODGE / RUN button while moving to sprint.
The keyboard hint is hidden on touch devices; boss HUD sits above touch buttons.

Find the three rune pedestals near the beginning of every chapter. Watch their
flashing sequence, then use each pedestal in the same order. Pedestals also have
one, two and three marks so color is not the only cue. A mistake resets the sequence.
Solving it physically lowers the full-width barrier before the boss arena and
awards three relics, ammunition and health. Until then the boss is dormant and
cannot be damaged. The objective panel explains the next step at all times.

Climb walls by pressing E (or C) near either face. Walk from the ledge afterwards.
Enemies and bosses collide with the same climbable walls and the closed rune
barrier; ground enemies steer around wall ends. Shots and melee cannot pass through
walls. Green supply crates provide 18 reserve rounds. Enemy defeats provide four.
Cave and star enemies can use telegraphed ranged attacks. Boss strikes have a visible
wind-up; jump or dodge before impact. Defeat the boss and approach the glowing gate
to unlock the next chapter. Complete all four to reclaim the kingdom.

SAVES AND SETTINGS
Existing keys are preserved: dom-rb-save, dom-rb-cfg, dom-rb-pick.
Legacy {stage, relics} saves remain valid. Version 2 also saves the current chapter,
position, ammunition, health, rune state, collected pickups, enemy/boss state,
selected explorer and difficulty.
Save occurs after puzzle completion, on pause/exit and every 20 seconds of active
play. A won chapter saves the next chapter unlock. Continue restores the checkpoint,
including defeated enemies/bosses and already-collected rewards. Older saves that
lack encounter state start their unlocked chapter with a fresh enemy wave.
Easy / Normal / Hard scale incoming/outgoing combat damage.

Low / Medium / High quality can be changed during play without rebuilding a chapter:
- Low: pixel ratio at most 1; shadows off; 38% scenery; 28 motes; 120 stars; 30 fps cap.
- Medium: pixel ratio at most 1.25; 512px shadows; 67% scenery; 70 motes; 260 stars.
- High: pixel ratio at most 1.5; 1024px shadows; full scenery; 140 motes; 500 stars.
Impact particle limits also follow quality. Touch devices initially select Low;
existing preferences remain saved. The renderer uses instanced surrounding scenery,
two scene lights, local vertex-colour character materials, and bounded effect counts.
A 30 fps Low target is a design goal, not a claim of real-iPhone measurement.

AUDIO
sfx.js synthesises effects and ambience with Web Audio. Its existing silent media
keep-alive is retained for iOS; real silent-switch behaviour requires device testing.
Master / Effects / Music volume and effects on/off are supported.
The original <script src="../music-player.js" data-game="relicbound"> integration,
data-dom-music-toggle buttons and DOMMusic.setVolume / DOMMusic.stop APIs remain.
No soundtrack files or music-player.js are edited by this update.

COMPATIBILITY / TESTING
Game source avoids top-level await, .at(), structuredClone, ??= and static blocks.
Landscape orientation, viewport-fit=cover and safe-area offsets remain in place.
Browser validation and screenshots are documented in RELICBOUND_TEST_REPORT.md at
the website root. This environment does not provide a physical iPhone.

For automated reproduction only, append ?test=1 to expose window.__RBTest.
It provides inspection and deterministic scene placement, never runs in normal play,
and does not bypass the real keyboard, touch, damage, puzzle or unlock code.
See the root test report for what was and was not actually verified.
