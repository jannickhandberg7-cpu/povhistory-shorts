# High school video: how the pictures were made

- The eight high school pictures (`art/film/*.jpg`) and the maple leaves (`art/leaf*.png`) are AI pictures made for this video with ElevenLabs image generation. They show no real people or places.
- `art/film/*_depth.png` are depth maps made with Depth Anything V2 Small. `stills.py` uses them to move the camera into the pictures and writes the frames to `img/`.
- Everything inside the brain is drawn in code (`brain.py`, `scenes.js`).
- YouTube asks for the "altered or synthetic content" label on realistic scenes made with AI, so it should be ticked when the video is uploaded.
- An earlier version used real archive clips. It is in the git history.

## Science behind the script
- A memory's sights, sounds and feelings are held in different areas and tied together by the hippocampus: https://pmc.ncbi.nlm.nih.gov/articles/PMC4506995/
- Remembering and imagining use much of the same network: https://pmc.ncbi.nlm.nih.gov/articles/PMC3815616 and https://pmc.ncbi.nlm.nih.gov/articles/PMC3251274
- That films leave "pieces" that can feel like a memory is an explanation, not a proven finding. The script therefore says "can feel like".
