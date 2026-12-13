# Current model release • 13 December 2026

See [current model credits and licences](../../copperline/CREDITS.md) for the replacement GLBs and their sources. The model descriptions, licences, counts and authorship below apply to the previous assets only. Other credits are unchanged.

---

# Lusaka Hustle character credits

Wisdom and the residents are original combinations of MakeHuman Community character assets, fitted to adult male and female morphs and exported as textured, skinned glTF 2.0 meshes. The game serves these files locally. Each model has a 52-joint skeleton including articulated fingers. The ten gameplay clips were authored for this release.

| Local file | Source clothing, footwear and hair | Character skin |
| --- | --- | --- |
| wisdom.glb | male_casualsuit06, shoes05, afro01 and short02 | young_african_male |
| resident-m.glb | male_casualsuit05, shoes01 and short02 | middleage_african_male |
| resident-f.glb | female_casualsuit01, shoes02 and braid01 | young_african_female |
| resident-f2.glb | female_casualsuit02, shoes05 and afro01 | middleage_african_female |
| resident-work.glb | male_worksuit01 work overalls, shoes05 and short02 | young_african_male |
| resident-clerk.glb | female_elegantsuit01 skirt and blouse, shoes02 and ponytail01 | middleage_african_female |

All six use the hm08 base mesh, African male/female young adult macro targets, eyebrow001, low-poly eyeballs and the brown eye texture. The work and clerk models also use the corresponding male or female young adult average-muscle body-weight morph. Edits for this game include fitting, masking covered body surfaces, adapting the skinning weights, editing and resizing garment textures, setting up separate outfit materials, reducing geometry and authoring animation. Street residents use a second geometry detail level with the same textures. Different ages in the resident skins affect surface appearance. Facial expressions and lip-sync are outside this release.

## Source records

- The base mesh and macro targets come from the MakeHuman Community project. The original target files credit Manuel Bastioni (2014) and record the subsequent rights transfer to Data Collection AB, Joel Palmius and Jonas Hauquier. The bundled graphical assets are released under CC0. [Base mesh and targets at the source revision](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data) · [Project licence, section C](https://github.com/makehumancommunity/makehuman/blob/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/LICENSE.md)
- Outfits, footwear, hair, eyebrows, eyes and skin maps come from the MakeHuman System Assets collection. The catalogue credits makehuman_system and lists CC0 for each item. The clothing and hair asset headers credit Data Collection AB, Joel Palmius and Jonas Hauquier. [Per-asset catalogue](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) · [Original CC0 pack](https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip)
- Rig definitions and the CC0 MakeHuman weights come from the MPFB project's standard rig collection. The files used were rig.mixamo.json and weights.mixamo.json. The game supplies its own movement clips. [Rig and weights at the source revision](https://github.com/makehumancommunity/mpfb2/tree/3dd4b202ab5c2f1ac47e391d89302e0258ca3803/src/mpfb/data/rigs/standard) · [MPFB asset licence](https://github.com/makehumancommunity/mpfb2/blob/3dd4b202ab5c2f1ac47e391d89302e0258ca3803/LICENSE.ASSETS.md)
- The original MakeHuman components are covered by the CC0 1.0 Universal Public Domain Dedication. [CC0 deed and legal text](https://creativecommons.org/publicdomain/zero/1.0/)
