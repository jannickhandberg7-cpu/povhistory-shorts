# High school video, version 4: new opening

Made because the published version opens with 12 seconds of photos before the story starts.

- The first picture is a head with a school inside, so it is clear at once that the video is about the brain. The question ("So how can your brain miss something that never happened?") now comes after 2.4 seconds instead of 18.
- No photos and no AI pictures. The school, bus, hallway, cheerleaders, field and crowd are drawn in code (`scenes.js`).
- `art` points to `../highschool2/art`. Only the brain pictures from there are used, and they are drawn by `../highschool2/brain.py`.
- The voice is the recording from `../highschool2`, put in a new order with shorter pauses (`recut.py`). The line "You know exactly how it feels. And you were never there." is left out.
- The last picture leads back to the first one, so the video can loop.
- The science sources are the same as in `../highschool2/CREDITS.md`.

Build: `python3 recut.py`, `python3 timeline.py`, `node ../shared/render.js full <frames folder>`, `python3 mix.py <frames folder> ../../highschool_drawn`.
