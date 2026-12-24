# One feeling per video

Five shorts (40 to 46 seconds) that each explain one feeling: kenopsia, opia, jamais vu, staircase wit, exulansis.
They replace the list video in `../names/`, which was too short to explain anything properly.

Build one: in its folder run `python3 ../voice.py 7`, `python3 ../trim.py`, `python3 ../timeline.py`,
`node ../../shared/render.js full <frames folder>`, `python3 ../mix.py <frames folder> ../../../<name>`.
`quiet.js` holds the shared drawing code, `<name>/scenes.js` the scenes.

- All pictures and movement are drawn in code. No AI pictures.
- The voice is an ElevenLabs AI voice. Font: Montserrat, SIL Open Font License 1.1.
- The song is not in this repository.

## Sources

**kenopsia** (word by John Koenig, The Dictionary of Obscure Sorrows, https://www.thedictionaryofobscuresorrows.com)
- Places feel eerie when they break a familiar pattern: https://orca.cardiff.ac.uk/id/eprint/151790
- The hippocampus reacts when what we see does not match what we expect: https://pmc.ncbi.nlm.nih.gov/articles/PMC1661685
- That this explains kenopsia is our own link. Nobody has tested kenopsia itself.

**opia** (word by John Koenig)
- 498 visitors at a museum, just over three seconds on average (they watched video clips of faces): https://www.bps.org.uk/research-digest/psychologists-have-identified-length-eye-contact-people-find-most-comfortable
- Eye contact raises arousal, measured as skin conductance: https://pmc.ncbi.nlm.nih.gov/articles/PMC6558178
- Eye contact made it slower to find words, in the hardest task only: https://bps.org.uk/research-digest/why-its-hard-talk-and-make-eye-contact-same-time

**jamais vu**
- About 70 percent stopped at least once because it felt strange, usually after about a minute; "too automatic" and "reality check" are the researchers' own words: https://www.sciencealert.com/?p=173624 and https://gwern.net/doc/psychology/neuroscience/memory/2020-moulin.pdf

**staircase wit**
- Diderot at the dinner of Jacques Necker: https://en.wikipedia.org/wiki/L%27esprit_de_l%27escalier
- Stress and cortisol made it harder to recall words: https://pubmed.ncbi.nlm.nih.gov/15772357/
- That this explains staircase wit is our own link.

**exulansis** (word by John Koenig)
- Groups of four, one saw the better video and felt left out afterwards: https://www.psychologicalscience.org/news/releases/sharing-our-epic-moments-may-leave-us-feeling-left-out.html
- Putting feelings into words lowered the reaction of the amygdala: https://pubmed.ncbi.nlm.nih.gov/17576282/
