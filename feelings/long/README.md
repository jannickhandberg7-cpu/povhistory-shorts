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
