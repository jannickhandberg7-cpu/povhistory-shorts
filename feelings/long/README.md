# Long videos (1920x1080)

Real videos of 5 to 10 minutes for Mindworks, drawn in code in the same quiet, dark style as the Shorts in `../one`.

## 10 feelings (`ten_feelings/`, 7:08)

Title: **10 Feelings You've Had But Never Knew the Name Of**. Published on Mindworks (YouTube) on 25 December 2026, asked for and approved by the channel owner. The text for YouTube, with chapters, is in `ten_feelings/description.txt`, the picture for the front is `ten_feelings/thumbnail.jpg`.

How it is made, run from `ten_feelings/`:

1. `python3 ../voice_long.py` records `script.txt`, one take per chapter, and cuts it into lines. `python3 ../check_voice.py` compares what is said with the script.
2. `python3 ../timeline_long.py` places the lines and words in time.
3. `node ../render_wide.js full <folder>` draws every frame. `bash ../sheet.sh name t1 t2 ...` shows single moments.
4. `python3 ../music_long.py music.wav` makes our own quiet music (soft pad and felt piano, no samples). `python3 ../mix_long.py music.wav mix.wav` puts voice and music together.
5. `node ../thumb.js thumbnail.jpg` draws the front picture.

"Meant To Be" is not used here: it is a protected song, and that is a bigger risk in a long video than in a Short.

### Sources

- **Doorway effect**: people forgot more after a doorway than after the same distance in one room, https://www.bps.org.uk/research-digest/how-walking-through-doorway-increases-forgetting. Tested again: no clear effect of a doorway alone, more mistakes when the memory was loaded, https://pmc.ncbi.nlm.nih.gov/articles/PMC7938580
- **Déjà vu**: virtual rooms with the same layout, https://pubmed.ncbi.nlm.nih.gov/22322010. Brain scanner and memory conflict, https://www.scientificamerican.com/article/what-causes-the-feeling-of-deja-vu/
- **Jamais vu**: about 70 percent stopped, after about a minute, https://gwern.net/doc/psychology/neuroscience/memory/2020-moulin.pdf
- **Frisson**: dopamine at the strongest moment, and another area active before it, https://pubmed.ncbi.nlm.nih.gov/21217764
- **Cute aggression**: https://pmc.ncbi.nlm.nih.gov/articles/PMC6288201
- **Opia**: 498 people, about 3 seconds, see `../one/README.md`
- **Kenopsia**: https://orca.cardiff.ac.uk/id/eprint/151790 and https://pmc.ncbi.nlm.nih.gov/articles/PMC1661685
- **Staircase wit**: https://en.wikipedia.org/wiki/L%27esprit_de_l%27escalier and stress and memory, https://pubmed.ncbi.nlm.nih.gov/15772357. That the second explains the first is our own link.
- **Anemoia**: more than two out of three in a survey of about 2,000 American adults, https://www.archbridgeinstitute.org/historical-nostalgia-in-modern-america/. Imagining and remembering, https://pubmed.ncbi.nlm.nih.gov/17126370
- **Sonder**: the T-shirt study, https://pubmed.ncbi.nlm.nih.gov/10707330. The area behind the ear, https://pubmed.ncbi.nlm.nih.gov/12948738 (how special that area is, is still discussed)

The words opia, kenopsia, anemoia and sonder are from John Koenig, The Dictionary of Obscure Sorrows.

## Before the Big Bang (`before_bang/`, 6:01)

Title: **What Was There Before the Big Bang?** Asked for by the channel owner on 2 January 2027 ("go totally in depth, and make it perfect"), published the same day at 13:30 Danish time: https://youtu.be/TnoaDkpk7xk . The text for YouTube with chapters is in `before_bang/description.txt`, the front picture is `before_bang/thumbnail.jpg`. The Short next to it is `../one/before_bang/`.

It is made in the same way as the ten feelings. `music_long.py` now also works for chapters that have no chords of their own in the list. Ten chapters: try to picture nothing, rewind the universe, not an explosion, the oldest light, the wall, something from nothing, three ideas about before, does everything need a start, why it hurts your brain, so how did it begin.

The rule for this one: what is known is said plainly, and every idea about "before" is called an idea. The answer in the video is "we don't know. Not yet".

### Sources

- **The Big Bang, 13.8 billion years**: https://science.nasa.gov/universe/overview/
- **The oldest light**, from about 380,000 years after the start: https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background . The antenna and the pigeons, 1964: https://www.aps.org/publications/apsnews/200207/history.cfm
- **The wall**: our two big theories do not work together at the very beginning, https://plus.maths.org/content/what-happened-big-bang and https://en.wikipedia.org/wiki/Planck_units
- **Plus and minus make zero**, an idea from 1973 (Edward Tryon), not proven: https://en.wikipedia.org/wiki/Zero-energy_universe
- **No before**: Stephen Hawking, https://www.hawking.org.uk/in-words/lectures/the-beginning-of-time , and the discussion about it, https://www.quantamagazine.org/physicists-debate-hawkings-idea-that-the-universe-had-no-beginning-20190606/
- **The big bounce**: https://en.wikipedia.org/wiki/Big_Bounce . **The endless chain** (Roger Penrose), which most scientists are not convinced by: https://en.wikipedia.org/wiki/Conformal_cyclic_cosmology . A theorem that says an expanding universe cannot go back forever by itself: https://en.wikipedia.org/wiki/Borde%E2%80%93Guth%E2%80%93Vilenkin_theorem
- **Hydrogen in your body** (most of the atoms): https://en.wikipedia.org/wiki/Composition_of_the_human_body . Hydrogen from the first minutes: https://imagine.gsfc.nasa.gov/educators/lessons/xray_spectra/background-elements.html and https://en.wikipedia.org/wiki/Big_Bang_nucleosynthesis

The voice is the same AI voice as in the other videos. Hawking and Penrose are only mentioned: no voice or face of a real person is copied. All drawings and the music are our own.
