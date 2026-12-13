# Current model release • 13 December 2026

See [current model credits and licences](../../assets/copperline/CREDITS.md) for the replacement GLBs and their sources. The model descriptions, licences, counts and authorship below apply to the previous assets only. Other credits are unchanged.

---

# Relicbound original character assets

| File | Author / licence | Bytes | Triangles |
| --- | --- | ---: | ---: |
| `explorer-male.glb` | DOM Games original / CC0-1.0 | 520156 | 3852 |
| `explorer-female.glb` | DOM Games original / CC0-1.0 | 526772 | 4012 |
| `enemy-jungle.glb` | DOM Games original / CC0-1.0 | 518440 | 3804 |
| `enemy-cave.glb` | DOM Games original / CC0-1.0 | 521628 | 3856 |
| `enemy-ember.glb` | DOM Games original / CC0-1.0 | 518676 | 3804 |
| `enemy-star.glb` | DOM Games original / CC0-1.0 | 525444 | 3972 |
| `boss-stone.glb` | DOM Games original / CC0-1.0 | 522256 | 3900 |
| `boss-deep.glb` | DOM Games original / CC0-1.0 | 525188 | 3952 |
| `boss-ember.glb` | DOM Games original / CC0-1.0 | 522240 | 3900 |
| `boss-star.glb` | DOM Games original / CC0-1.0 | 529016 | 4068 |

## Authorship and licence

Every new GLB listed here is original art generated for the DOM Games project during this update. Author: **DOM Games project — original procedural geometry, rig, skin weights, palettes and action animation authored for this release with ChatGPT assistance**. The new model assets and their generator are provided under **CC0 1.0 Universal (CC0-1.0)**, to the extent that copyright or related rights apply. No third-party character mesh, texture, motion-capture recording, Mixamo data or game asset is embedded.

The geometry is authored as low-polygon anatomical and garment surfaces, skinned to a 41-joint hierarchy, including two joints per finger/thumb. Vertex colours replace texture images, so there are no uncompressed character texture downloads. Different meshes have distinct clothing, hair, palettes and accessories; these are intentionally stylised characters.

Each file includes these 20 authored clips: `Idle`, `Walk`, `Run`, `Sprint`, `Jump`, `Fall`, `Land`, `EnterVehicle`, `ExitVehicle`, `Punch`, `Kick`, `Aim`, `Shoot`, `Reload`, `Hit`, `Knockdown`, `Death`, `Talk`, `SitInCar`, `Attack`. The locomotion clips use authored two-bone leg IK with planted stance and lifted swing poses; the loader adjusts cadence to actual game speed. Knockdown and death are animation clips, not a dynamic ragdoll simulation. Facial lip-sync is not supplied.

Official licence: [CC0 1.0 Universal deed and legal text](https://creativecommons.org/publicdomain/zero/1.0/).

## Hand-held props

The original pistol, shotgun and rifle silhouettes in `characters.js` are lightweight procedural props authored for this update under the same CC0-1.0 dedication. They contain no borrowed weapon mesh or texture. The reusable prop groups attach to the right hand and preserve the authored aim orientation.

## Reproduction and dependencies

Run `python3 relicbound/assets/source/build_characters.py` from the website folder (or supply the full path). The standard-library-only source regenerates both games' original models. `relicbound/assets/source/model-manifest.json` records file sizes, triangle counts, joints and clip lists. The Python generator has no Blender or online download requirement.

Three.js and GLTFLoader are the existing local r160 copies in `dom-after-dark/assets/`; Three.js is copyright the Three.js authors and released under the MIT licence, retained in the site's existing Three.js licence files. The animation/load/clone modules written for this update are readable ES modules. They do not change or replace the site's music player.

## Validation

`qa/model-validation.json` records an actual Chromium/SwiftShader run loading all 16 new models and sampling all 320 clips. The validation checks normalised skin weights, finite transformed vertex samples, independent cloned skeletons, animation-state continuity, repeatable one-shots and cached palette changes. Run `CHROMIUM_PATH=/path/to/chromium node qa/model-validation.cjs` with Playwright and Python 3 installed. This does not establish performance on a physical iPhone.

## Other Relicbound assets

The existing scenery is generated from the game's own geometry and procedural canvas textures. `relicbound/sfx.js` synthesises effects at runtime. No external character texture, sound recording or essential CDN is added. The shared soundtrack and its original licences remain unchanged.
