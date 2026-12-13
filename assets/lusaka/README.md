# Lusaka Hustle — Copper Roads

An original, playable open-world browser-game vertical slice for the DOM Games static site. Open `lusaka-hustle.html` through HTTP(S), including GitHub Pages. No build command, package installation, server API, external model URL or CDN is required.

## Play

Enter Lusaka, speak to Naledi and accept **The First Mile**. Its orange objective is at Soweto Market. Walk to a nearby car, press **F**, follow the roads to the market and stop at the marker. Press **E** to hand over the parcel, then return the receipt to dispatch. Further briefings are available in the mission log. You can put a job aside, free roam, visit the towns, or replay a completed mission.

The map deliberately compresses and rearranges Lusaka and the surrounding towns. It is a fictional game layout, not a navigation guide. All people, businesses, antagonists and story events are original fictional creations.

### Controls

| Action                          | Desktop                                   | Touch                                 |
| ------------------------------- | ----------------------------------------- | ------------------------------------- |
| Move / steer                    | WASD or arrows                            | Virtual stick                         |
| Sprint                          | Shift                                     | SPRINT                                |
| Run                             | Ctrl while moving                         | Strong stick input / sprint control   |
| Jump                            | Space                                     | JUMP                                  |
| Interact / dialogue / objective | E                                         | USE                                   |
| Enter or exit a vehicle         | F                                         | CAR                                   |
| Accelerate                      | W / up                                    | GAS or stick forward                  |
| Brake / reverse                 | S / down                                  | BRAKE or stick backward               |
| Camera                          | Drag on scene; C switches follow distance | Drag the scene; CAM switches distance |
| Attack / shoot                  | Left mouse                                | FIRE                                  |
| Aim                             | Hold right mouse                          | Hold AIM                              |
| Punch / kick                    | B / K                                     | PUNCH / KICK                          |
| Reload                          | R                                         | LOAD                                  |
| Weapon selection                | Q / Tab, or 1–4                           | ARMS                                  |
| Horn                            | H                                         | HORN                                  |
| Map / mission log               | M / J                                     | MAP / pause tabs                      |
| Pause / settings                | Escape / pause button                     | Pause button                          |

Play in landscape. Safe-area margins avoid display cutouts. Portrait orientation displays a rotation prompt.

## What is playable

- One continuous city with 13 named districts/regions, 54 service or mission locations, connected roads and three outlying settlements: Chilanga, Kafue and Chongwe.
- 14 connected campaign jobs and four side jobs, including deliveries, taxi runs, debt dialogue, market protection, fights, gunfights, timed route chases, escorting a witness and taking back a ledger under police pursuit. Every job has a briefing, objective markers, rewards and saved progress; timed jobs can fail. Wasted/Busted and losing an escort also fail the active job. The final job has a story ending and returns to free roam.
- Branching conversations with durable choices, English subtitles, light Nyanja/Bemba flavour in authored dialogue, optional device speech and varied voice assignments.
- A local pool of 44 pedestrians and up to eight nearby shopkeepers, with varied skinned outfits, sidewalk walking, idle/talk periods, small groups and flight reactions. Six police and eight combat opponents are reused as needed. A witness follows on foot or sits as a passenger during an escort.
- Stealable parked and moving vehicles, visible carjacking reactions, lane-following traffic, intersection pauses and following-distance braking, a driveable owned sedan, fuel, damage, horn and patrol cars.
- Fists, kicks, pistol, shotgun and rifle, mobile aim assist, headshot bonuses, reloads, ammunition, a four-direction weapon wheel, hit reactions, animated knockdowns, blood splashes and pooled ground decals. **Extra Graphic** is on by default and can turn the blood effects off.
- One to five wanted stars after crimes, foot pursuit, armed police at higher levels, patrol-car pursuit, roadblocks, leaving the search area or hiding from sight, arrest, fines, weapon impound, hospital treatment and respawn.
- Shop-front menus for groceries, clothing, phones, barbers, meals, hardware, mechanics, weapons, medicine, banks/ATMs, fuel, market bargaining, homes and community landmarks. Bank robbery causes an immediate police response. Clothing purchases change the character's shirt palette. Resting at a home saves the career.
- A full map with click/tap waypoints, a labelled minimap and fast travel restricted to previously visited districts. Fast travel is blocked during a job or a wanted search.
- Synthesized effects for weapons, reloads, punches, footsteps, vehicles, horns, sirens, doors, money and ambience. Master, effects, voice and music sliders are independent. The shared DOM Games soundtrack is the only music system.

## Source layout

| File              | Responsibility                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------- |
| `main.js`         | Boot, player, combat, wanted state, missions, interaction menus, maps and UI                         |
| `world-data.js`   | Original map, roads, locations, connected story and branching dialogue                               |
| `world.js`        | Instanced scenery, chunk visibility, collision, landmarks and road graph                             |
| `traffic.js`      | Lane routing, traffic, driving, fuel, damage and roadblocks                                          |
| `population.js`   | Reused pedestrians, shopkeepers, police, opponents and escorts                                       |
| `characters.js`   | Local GLTFLoader, independent skeleton clones, AnimationMixer, palettes and held weapons             |
| `vehicles.js`     | Original batched vehicle meshes                                                                      |
| `input.js`        | Keyboard, mouse, Pointer Events, stick and touch controls                                            |
| `audio.js`        | Original Web Audio effects, HTMLAudio playback-session unlock and optional speech                    |
| `fx.js`           | Bounded pools for blood particles, decals and shot tracers                                           |
| `save.js`         | Versioned, whitelist-based career load/save and old-save migration                                   |
| `hustle.css`      | Responsive HUD, landscape layout, menus and safe-area handling                                       |
| `lusaka.ios15.js` | Small compatibility entry for old cached entry pages; the former minified bundle is replaced in full |

The six runtime people models are original skinned GLBs served from `people/`. They have named clips for idle, walk, run, sprint, jump, fall, land, enter/exit vehicle, punch, kick, aim, shoot, reload, hit, knockdown, death, talk and sitting in a vehicle. Each actor has a private skeleton and mixer. Locomotion animation speed follows resolved movement, including collision, instead of applying a fixed walk-loop rate.

## Save migration

The key remains **`lusaka-hustle-save`**. Version 2 saves retain cash, owned-car identifiers, collected shirts, outfit, groceries, water, completed side-job count and on-foot position. Earlier story progress is retained as a legacy counter while the new Copper Roads story begins from its own first job. A previously disabled effects preference remains disabled. New saves include bank balance, reputation, visited districts, weapon/ammunition inventory, durable dialogue choices, completed missions, an active mission's objective and elapsed time, and audio/blood preferences.

The old three-step story, precise parked vehicle locations, per-vehicle fuel, hairstyle selection and in-progress old side job cannot map one-to-one onto the larger rebuilt world. The new owned sedan starts at dispatch; previous ownership identifiers are kept but are not a complete persistent garage simulation. Saving occurs periodically, at significant transactions and on exit/pagehide. If browser storage is blocked, play continues and manual saving reports the problem.

## Performance choices

There is no graphics selector or saved graphics preference. High visuals use a render-pixel cap of 1.25 on touch devices and 1.5 elsewhere, one 1024-pixel directional shadow map, instanced static geometry, 128-metre scenery chunks, distance culling, nearby-only animation updates and fixed-size effects/population pools. Distant traffic and pedestrians are recycled around the current neighbourhood. Scenery is procedurally authored from deterministic original geometry; there is no expensive texture download.

These are safeguards, **not proof of 30 fps on a real iPhone**. The release was exercised with Chromium/SwiftShader in the accompanying report. Actual iPhone 8-class performance, sustained thermals, Safari 15.8.8 rendering and the physical silent switch still need device testing.

## Boundaries of this vertical slice

- The city uses original stylised low-poly architecture and compact character animation. It does not have photoreal rendering, cinematic facial acting, lip-sync, motion-capture-quality animation or a fully simulated city population.
- Pedestrian routines are local walking, idle/talking and reaction loops; they do not have persistent daily lives or employment schedules. Traffic uses a graph, lane offsets, pauses and proximity checks, not a complete signal/junction simulation. Police pursuit is deliberately lightweight.
- Key services use convincing shop-front menus. There are no freely walkable indoor building levels. The barber's interaction is a freshen-up/reputation service, not a hairstyle editor.
- Knockdowns are authored animations, not a physics ragdoll. Headshot determination uses the assisted aim cone rather than a separate pixel-perfect head hitbox. The shotgun uses a short-range, high-damage hit model rather than individually simulated pellet ballistics.
- Timed convoy/chase jobs follow an authored checkpoint route; there is no bespoke persistent rival convoy. Vehicle damage affects handling and health but does not deform the mesh.
- The escort uses a following character and a seated passenger state. No multiplayer, online accounts, backend economy or real-money transactions exist.
- Browser `speechSynthesis` voices vary by device. If an English voice is unavailable or playback fails, subtitles remain fully functional. Device voices cannot reproduce a Zambian accent. No prerecorded voice clips are included.
- The silent looping HTMLAudio element is a best-effort iOS playback-session workaround. It contains generated silence, has no music and cannot guarantee behaviour for every hardware/browser/silent-switch combination. Audio failures never gate gameplay.

## Music and offline deployment

`music-player.js`, `assets/music/tracks.json` and every soundtrack file remain unchanged. The entry page keeps its `data-game="lusaka-hustle"` script and `data-dom-music-toggle` controls. Volume calls use `DOMMusic.setVolume`; exit/pagehide calls use `DOMMusic.stop`. Missions, deaths and respawns do not restart music.

New runtime files are listed in the site's optional service-worker cache by the release integrator. A new cache version is used. Deploy the complete folder contents to avoid a stale module or missing local model.

## Verification fixtures

`?test=1` exposes `window.__LHTest` for reproducible local-browser setup, state inspection, teleports and test actors. The fixture object does not exist on a normal URL. Its actions use the game's regular UI/state machines. The release test report distinguishes direct input tests from fixture-assisted setup, and lists checks that were not possible on real hardware.

See the root **LUSAKA_TEST_REPORT.md** and screenshot collection for actual test evidence. Model and sound licence records are in **CREDITS.md** and **people/NEW_MODELS_CREDITS.md**.
