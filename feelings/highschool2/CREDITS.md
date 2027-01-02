# High school video: how the pictures were made

- The 16 high school pictures (`art/photos/*.jpg`) are AI pictures made for this video with ElevenLabs image generation, in the style of ordinary phone photos. They show no real people or places. Small brand logos and a school name were painted out.
- `art/photos/*_depth.png` are depth maps made with Depth Anything V2 Small. `stills.py` uses them for a small hand-held camera movement and writes the frames to `img/`. Nothing inside the pictures is animated.
- Everything inside the brain is drawn in code (`brain.py`, `scenes.js`).
- YouTube asks for the "altered or synthetic content" label on realistic scenes made with AI, so it should be ticked when the video is uploaded.
- Earlier versions with real archive clips and with film-style pictures are in the git history.

## Science behind the script
- A memory's sights, sounds and feelings are held in different areas and tied together by the hippocampus: https://pmc.ncbi.nlm.nih.gov/articles/PMC4506995/
- Remembering and imagining use much of the same network: https://pmc.ncbi.nlm.nih.gov/articles/PMC3815616 and https://pmc.ncbi.nlm.nih.gov/articles/PMC3251274
- That films leave "pieces" that can feel like a memory is an explanation, not a proven finding. The script therefore says "can feel like".
