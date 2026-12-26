# Headphones video: how it was made

- The 16 objects (`art/*.webp`: headphones, brain, bus, stage and so on) are AI illustrations made for this video with ElevenLabs image generation. They show no real people, places or brands. `prep.py` trims them.
- All movement is drawn in code (`scenes.js`): tiles, shards, rays, rings, beams, the brain network and the captions.
- The voice is an ElevenLabs AI voice.
- Caption font: Anton, SIL Open Font License 1.1.
- The song is not in this repository. `headphones_no_music.mp4` has the voice only.

## Science behind the script
- About three in four people (77 %) in one survey said they see pictures in their mind when they listen to music: Küssner and Eerola 2019, https://dro.dur.ac.uk/28549
- Slow, sad music gave more mind-wandering and more activity in the default mode network than happy music: Taruffi and others 2017, https://pmc.ncbi.nlm.nih.gov/articles/PMC5663956/
- The same network is used when we remember the past and imagine the future: https://pmc.ncbi.nlm.nih.gov/articles/PMC3815616
- "Builds a whole scene around it, with you in the center" is a simple way to say this, not a finding from a single study.
