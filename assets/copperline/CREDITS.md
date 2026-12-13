# Relicbound and Lusaka Hustle • Current model credits

13 December 2026

The current art supersedes the previous character, vehicle and hand prop credits for these two games. The original environment, music, typeface, effects and engine credits still apply.

## Ara 3D Gen

The two explorers and thirteen Lusaka people (including an additional resident variation) were built from new settings with Ara 3D Gen 0.28.0, by Joshua Olatunde. Ara also provided the pistol and rifle props, the sports car, saloon and its police and taxi variants, the minibus and the pickup. Models were optimised for this release. The bundled Three.js r160 loader reads standard GLBs locally. The Ara application is a build tool and is not distributed in this game.

- [Ara 3D Gen](https://ara3dgen.com/) and [export licence](https://ara3dgen.com/docs/cli/#licence)
- [Ara source and MIT tool licence](https://github.com/olatunde85/3d-gen)
- [MakeHuman CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- [CMU Graphics Lab Motion Capture Database](https://mocap.cs.cmu.edu/)

See the supplied export and data notices in this folder. The CMU motion data must not be resold separately, including in converted form.

## Custom artwork

New project-specific artwork made with OpenAI Codex from the approved designs includes all four enemies, four bosses, their skeletons and motion clips, the hatchback, bat, machete, shotgun visual, satchels, additional pickup cabin and minibus stripes. The compact distant traffic variants derive from the corresponding new vehicle models. Geometry reduction used meshoptimizer by Arseny Kapoulkine. Texture processing used jpeg-js and pngjs. These tools are not runtime dependencies.

No character mesh, skin, joint hierarchy, animation track or texture was taken from a previous game model. Previous project reports and generator scripts in the archive document the earlier release.

## Runtime animation names

The adapter is in assets/copperline/actors.js. Idle, Walk, Run, Punch, Knockdown and Jump retain their names. Sprint shares the run cycle at a different rate. Fall uses the airborne section of Jump because the game already supplies gravity. Jump land becomes Land. Hit reaction becomes Hit. Death (fall backward) becomes Death. Sword slash becomes Attack. Front kick becomes Kick. Talk with gestures becomes Talk. Sit idle, Sit down and Stand up supply SitInCar, EnterVehicle and ExitVehicle. Pistol aim and fire supply Aim and Shoot. LongAim and LongShoot use Ara's rifle clips for both long props. Reload uses the available rifle reload clip for all three. Props attach to the exported WeaponR socket. These are visual approximations. Timing and damage remain controlled by the games. The custom creatures have their own Idle, Walk, Run, Hit, Attack, Shoot and Death clips.

## Current model inventory

The table counts every stored triangle once per mesh primitive. Clips are stored GLB animations, excluding aliases. File sizes include embedded images and animations.

| Model file | Bytes | Triangles | Animation clips | Bones | Source |
| --- | --- | --- | --- | --- | --- |
| relicbound/assets/models/boss-deep.glb | 460352 | 8072 | 7 | 15 | Custom |
| relicbound/assets/models/boss-ember.glb | 709960 | 13332 | 7 | 15 | Custom |
| relicbound/assets/models/boss-star.glb | 624908 | 12244 | 7 | 15 | Custom |
| relicbound/assets/models/boss-stone.glb | 591144 | 11072 | 7 | 15 | Custom |
| relicbound/assets/models/enemy-cave.glb | 445476 | 7848 | 7 | 15 | Custom |
| relicbound/assets/models/enemy-ember.glb | 573916 | 11360 | 7 | 15 | Custom |
| relicbound/assets/models/enemy-jungle.glb | 575972 | 11340 | 7 | 15 | Custom |
| relicbound/assets/models/enemy-star.glb | 599652 | 11688 | 7 | 15 | Custom |
| relicbound/assets/models/explorer-female.glb | 1319368 | 18854 | 21 | 66 | Ara 3D Gen |
| relicbound/assets/models/explorer-male.glb | 2513024 | 28302 | 21 | 66 | Ara 3D Gen |
| assets/lusaka/people/hustler-female.glb | 638884 | 13545 | 10 | 26 | Ara 3D Gen |
| assets/lusaka/people/hustler-male.glb | 535484 | 9828 | 10 | 26 | Ara + custom |
| assets/lusaka/people/naledi.glb | 716660 | 11418 | 10 | 26 | Ara 3D Gen |
| assets/lusaka/people/officer.glb | 647892 | 8896 | 15 | 26 | Ara 3D Gen |
| assets/lusaka/people/resident-clerk.glb | 506972 | 9127 | 10 | 26 | Ara 3D Gen |
| assets/lusaka/people/resident-f.glb | 568028 | 10215 | 10 | 27 | Ara 3D Gen |
| assets/lusaka/people/resident-f2.glb | 715872 | 10926 | 10 | 26 | Ara 3D Gen |
| assets/lusaka/people/resident-m.glb | 692588 | 11057 | 10 | 26 | Ara 3D Gen |
| assets/lusaka/people/resident-work.glb | 580524 | 9534 | 10 | 26 | Ara 3D Gen |
| assets/lusaka/people/rival.glb | 1447760 | 17007 | 15 | 26 | Ara 3D Gen |
| assets/lusaka/people/vendor.glb | 670540 | 13027 | 10 | 26 | Ara 3D Gen |
| assets/lusaka/people/wisdom.glb | 1304388 | 18662 | 21 | 66 | Ara + custom |
| assets/lusaka/people/worker.glb | 461168 | 8296 | 10 | 26 | Ara 3D Gen |
| assets/lusaka/fleet/coupe-far.glb | 39860 | 1337 | 0 | 0 | Ara 3D Gen |
| assets/lusaka/fleet/coupe.glb | 243912 | 11170 | 0 | 0 | Ara 3D Gen |
| assets/lusaka/fleet/hatch-far.glb | 59792 | 1187 | 0 | 0 | Custom |
| assets/lusaka/fleet/hatch.glb | 193668 | 5064 | 0 | 0 | Custom |
| assets/lusaka/fleet/minibus-far.glb | 35384 | 1039 | 0 | 0 | Ara + custom |
| assets/lusaka/fleet/minibus.glb | 196820 | 9042 | 0 | 0 | Ara + custom |
| assets/lusaka/fleet/patrol-far.glb | 41416 | 1354 | 0 | 0 | Ara 3D Gen |
| assets/lusaka/fleet/patrol.glb | 281904 | 12928 | 0 | 0 | Ara 3D Gen |
| assets/lusaka/fleet/pickup-far.glb | 49196 | 1451 | 0 | 0 | Ara + custom |
| assets/lusaka/fleet/pickup.glb | 300472 | 13782 | 0 | 0 | Ara + custom |
| assets/lusaka/fleet/sedan-far.glb | 40512 | 1320 | 0 | 0 | Ara 3D Gen |
| assets/lusaka/fleet/sedan.glb | 273144 | 12599 | 0 | 0 | Ara 3D Gen |
| assets/lusaka/fleet/taxi-far.glb | 44112 | 1430 | 0 | 0 | Ara 3D Gen |
| assets/lusaka/fleet/taxi.glb | 309788 | 14356 | 0 | 0 | Ara 3D Gen |
| assets/copperline/bat.glb | 106740 | 2492 | 0 | 0 | Custom |
| assets/copperline/machete.glb | 43960 | 1100 | 0 | 0 | Custom |
| assets/copperline/pistol.glb | 6296 | 96 | 0 | 0 | Ara 3D Gen |
| assets/copperline/rifle.glb | 15804 | 292 | 0 | 0 | Ara 3D Gen |
| assets/copperline/shotgun.glb | 12656 | 272 | 0 | 0 | Custom |
