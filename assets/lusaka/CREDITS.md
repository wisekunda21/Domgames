# Current model release • 13 December 2026

See [current model credits and licences](../copperline/CREDITS.md) for the replacement GLBs and their sources. The model descriptions, licences, counts and authorship below apply to the previous assets only. Other credits are unchanged.

---

# Lusaka Hustle — Copper Roads credits

## Original game content

The rebuilt readable game code, fictional characters, Copper Roads story, dialogue, map arrangement, shop names, generated scenery, vehicle meshes, weapon props, UI composition and synthesized sound designs were authored for this DOM Games release with OpenAI ChatGPT, December 2026. No GTA models, textures, dialogue, code, character names or audio were used. Real Zambian place names are used only as names for the compressed fictional districts and towns.

These original contributions may be used, modified and redistributed with this project. To the extent copyright exists in these generated contributions and can be dedicated, they are offered under **CC0 1.0 Universal**. No third-party source assets were used to create the new procedural character or vehicle meshes. The original generating source for the characters is included with the release under the model-tool directory; the model credits identify every new GLB individually.

### Newly authored runtime/source files

- `main.js`, `world-data.js`, `world.js`, `traffic.js`, `population.js`, `characters.js`, `vehicles.js`, `input.js`, `audio.js`, `fx.js`, `save.js`, the readable compatibility entry `lusaka.ios15.js`, updated `hustle.css` and the entry page `../../lusaka-hustle.html`.
- Six original runtime character GLBs: `people/hustler-male.glb`, `people/hustler-female.glb`, `people/vendor.glb`, `people/worker.glb`, `people/officer.glb`, `people/rival.glb`. They contain original vertex-coloured low-poly meshes, skeletons, skin weights and authored animation tracks. See `people/NEW_MODELS_CREDITS.md` and the included model metrics for geometry counts, byte sizes, clip names and licence details.
- No raster character texture files are required. Palette variation is generated from the model's original vertex colours.
- Vehicle and gun geometry is generated locally by the readable modules. No downloaded car model is needed.
- Gunfire, reloads, impacts, punches, footsteps, engines, horns, sirens, crowds/ambience, doors, cash and notification sounds are synthesized at runtime in Web Audio. The HTMLAudio unlock loop is generated silent PCM in memory. No third-party SFX recording or second soundtrack is included.

## Bundled dependencies and unchanged material

- **Three.js r160**, Ricardo Cabello (mrdoob) and contributors, **MIT License**. This game imports the already-bundled local `../../dom-after-dark/assets/three.module.js`, `GLTFLoader.js` and `BufferGeometryUtils.js`. Existing Three licence files remain in place.
- **Barlow Condensed ExtraBold**, Jeremy Tribby and contributors, **SIL Open Font License 1.1**. The original local font and `fonts/OFL.txt` are unchanged.
- The earlier `wisdom.glb`, `resident-m.glb`, `resident-f.glb`, `resident-f2.glb`, `resident-work.glb` and `resident-clerk.glb` remain in the website ZIP to preserve the supplied assets. The rebuilt game loads the six new original models above. The earlier MakeHuman/MPFB CC0 asset credits remain in `people/CREDITS.md`.
- The earlier `city-cover.jpg`, font files and original supporting licence files remain as supplied. The current menu displays the live 3D city rather than requiring the old cover image.
- **DOM Games shared soundtrack**: no audio file, music manifest or music-player code was modified, converted or replaced. Existing music authorship/licence records remain authoritative.

## Speech

Spoken lines are original text passed to the browser's built-in `speechSynthesis` service. Voices are supplied by the user's browser/operating system, not redistributed by this project. Their availability, quality, pronunciation and licensing are controlled by those vendors. No Zambian-accent claim is made, and there are no recorded or generated voice-clip files in this release.

CC0 reference: https://creativecommons.org/publicdomain/zero/1.0/
Three.js licence: https://github.com/mrdoob/three.js/blob/r160/LICENSE
