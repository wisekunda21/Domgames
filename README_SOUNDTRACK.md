# DOM Games — shuffled vocal soundtrack

Updated 11 December 2026 for a soundtrack of seven supplied originals and twelve AI vocal songs. `assets/music/tracks.json` is the authoritative list of recordings currently enabled in this build. This release contains all 19 recordings; the verification report describes the final checks.

## Included soundtrack

All seven original MP3s are included in `assets/music/originals/`. Their complete bytes, audio, filenames, and original lengths are preserved. No trimming, conversion, normalization, retagging, or fades were applied.

| Original file | Measured duration |
|---|---:|
| AUDIO-2025-09-25-19-42-07.mp3 | 170.396735 seconds |
| AUDIO-2026-01-25-09-55-20.mp3 | 189.910204 seconds |
| AUDIO-2026-08-31-08-29-22.mp3 | 185.364898 seconds |
| AUDIO-2026-11-20-23-01-59.mp3 | 174.393469 seconds |
| AUDIO-2026-11-20-23-01-61.mp3 | 173.244082 seconds |
| The one who will love u .mp3 | 163.918367 seconds |
| What love can do .mp3 | 170.004898 seconds |

### AI songs included

The twelve selected recordings are included in `assets/music/ai/`. Each must contain actual vocals performing original lyrics, with a developed song structure. Instrumental previews and repeated short loops do not satisfy this specification. No extra Afro-love songs are included.

| Song | Genre | Target duration |
|---|---|---:|
| Streetlight Motion | Afrobeat street-pop | Approximately 1:00 |
| Where the River Goes | Soulful Afro-fusion | Approximately 1:00 |
| Keep the Line | Drill | 1:30–1:50 |
| Concrete Compass | Drill | 1:30–1:50 |
| Letters to the Morning | Emotional rap | 1:30–1:50 |
| Room to Begin | Emotional rap | 1:30–1:50 |
| Corner Store Cypher | Old-school hip-hop | 1:30–1:50 |
| Own the Room | Female rap | 1:30–1:50 |
| Night Bus Windows | Melodic trap | 1:30–1:50 |
| Between Your Words | R&B love duet | 1:30–1:50 |
| Different Gravity | Alternative rap | 1:30–1:50 |
| Roots Remember | Afro-soul | 1:30–1:50 |

The two short AI recordings decode to 60 seconds; the other ten decode to 100 seconds. MP3 container durations include a few milliseconds of codec overhead. `assets/music/ai/QUALITY_REPORT.json` records independent unprompted transcription evidence for lyrical vocals in every selected recording. Singer count, genre fidelity, full lyric delivery and musical endings have not been verified by listening.

The manifest and validation report record the measured duration of each installed recording. Audio files must be present and inspected before their records are marked `enabled: true` and `status: "ready"`.

## Playback behaviour

- Music plays on menus and title screens only. It stops when gameplay starts (a match, a race, a city session, a game on the main page) so only game sounds and voices remain. Opening a menu selects a song from the saved shuffled queue.
- One music track plays at a time. When it ends, another track starts automatically.
- Every available song gets a turn before any song repeats. The complete release shuffles all 19 recordings together. A new shuffle cycle cannot start with the song that just finished.
- Exiting a game stops and unloads its music immediately.
- Opening another game continues the remaining shuffled selection. Reloading or navigating to another game page retains the queue in the same browser and site.
- A song counts as played when its audio actually begins. If a player exits partway through, the next game selects the next unplayed song.
- Music can be switched off and on independently of game sound effects. Switching it on within the same game resumes the current song.
- The main menu and collection/lobby pages stay silent.
- If a browser blocks automatic audio, a **TAP FOR MUSIC** button appears in every game, including full screen. Tapping it, or anywhere in the game, starts the same selected song.
- Switching tabs or apps, a phone call, or locking the screen pauses the music. It does not restart by itself; the next tap resumes the same song.
- Only one browser tab is audible at a time. The mute choice is shared between tabs.
- Failed or offline loading does not mark songs as played.
- The saved state includes played and remaining songs, the cycle number, the last song and the on/off choice.
- On iPhone and iPad, Safari ignores the page's volume setting, so the music is lowered through Web Audio to match desktop. As a result the iPhone Ring/Silent switch may mute the music, as it does other Web Audio sound. If Web Audio cannot start, music plays at the device volume.
- Adding the twelve new recordings preserves the existing seven-song play history. New songs are mixed into the remaining unplayed songs, so they receive a turn before previously heard recordings repeat.

The previous optional synthetic stadium beat and uploaded-song loop controls have been replaced by this shared soundtrack.

## Run the project

Extract the ZIP and serve the `Domgames-main` folder through your existing static web host. For a local preview with Python 3, open a terminal in that folder and run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Use an HTTP or HTTPS server; opening the HTML directly as a local file may block the playlist fetch. The project does not need a music-generation account.

## Verification

Run on 11 December 2026:

- 47 controller tests pass.
- The soundtrack verifier passes for all 19 files; all 19 also decode fully with ffmpeg.
- 14 inline and root scripts pass JavaScript syntax checks.
- Headless Chromium (desktop and emulated touch), served from a sub-folder: tap-to-unlock, all ten games, silent menu and lobbies, a full 19-song natural-end cycle (by seeking to the end of each file), reload persistence, mute independent of sound effects, two tabs, a simulated background/return, and the iPhone volume path (imitated in Chromium).

**Not verified:** real iPhone Safari, iOS 15.8.8, any WebKit engine, a physical Android phone, and the live host. Nobody has listened to the AI songs to confirm vocals, genre or singer count; the only vocal evidence is the transcription record in `assets/music/ai/QUALITY_REPORT.json`.

### iPhone check after uploading

1. Open a game; tap **TAP FOR MUSIC** if shown, and confirm sound (Ring/Silent switch on ring; music should sit under the sound effects).
2. Let one song finish and confirm another starts.
3. Switch apps and return: silence until you tap.
4. Leave the game: music stops. Open another: a different song.
5. Turn music off and confirm sound effects still play.

Run the controller tests with Node.js:

```bash
node --test tests/music-player.test.cjs
```

Verify the complete release with Python 3.9 or later and ffprobe installed:

```bash
python tools/verify_soundtrack.py --expect-final --report SOUNDTRACK_VALIDATION.json
```

The final check requires 19 ready, enabled files: seven unchanged originals and twelve AI recordings. It checks unique IDs and audio paths, manifest durations against ffprobe, one short recording in each of the two specified Afro genres, 1:30–1:50 for the other ten AI songs, and recorded vocal-QA assertions. It allows 55–65 seconds for “approximately one minute.”

For an intermediate build, omit `--expect-final` to check only the current manifest. `assets/music/originals-verification.json` contains the reference hashes and durations measured from the original upload. `SOUNDTRACK_VALIDATION.json` records the scope and result of the last verification run.

The verifier does not listen to audio or transcribe lyrics. `vocalsVerified: true` must be backed by separate audio inspection; a duration, file extension, or metadata flag alone does not prove singing, lyrics, or duet delivery.

## Files changed for this update

- `music-player.js`: one shared controller and persistent shuffle queue.
- `index.html`: soundtrack integration and a music button inside each of the six embedded games.
- `fight.html`, `lusaka-hustle.html`, `dom-after-dark/dom-underground.html`, `dom-after-dark/great-heist.html`: standalone-game integration. DOM Underground also has a music button on the race screen.
- `sw.js`: cache version v19.
- `tests/music-player.test.cjs` and `tools/verify_soundtrack.py`: verification utilities.

If browser storage is unavailable, shuffling continues in memory for the current page; persistence between page loads then depends on browser storage being allowed. A missing or unreadable audio file is skipped for that game and retried when another game opens.

The supplied archive already links to `dom-after-dark/highway-pursuit.html` without containing that page. That pre-existing missing game page is outside this soundtrack update. All original project files remain present.
