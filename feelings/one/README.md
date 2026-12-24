# One feeling per video

Shorts (39 to 46 seconds) that each explain one thing. First batch, five feelings: kenopsia, opia, jamais vu, staircase wit, exulansis.
Second batch, four different kinds to see what works: `moms_cells` (surprising fact), `wrong_name` (funny), `yawn` (challenge), `the_look` (love).
They replace the list video in `../names/`, which was too short to explain anything properly.

Build one: in its folder run `python3 ../voice.py 7`, `python3 ../trim.py`, `python3 ../timeline.py`,
`node ../../shared/render.js full <frames folder>`, `python3 ../mix.py <frames folder> ../../../<name>`.
An optional `pauses.json` in a video folder makes the pause after a line longer.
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

**moms_cells**
- Male DNA in the blood of 6 of 8 mothers of sons, one of them 27 years after birth: https://pubmed.ncbi.nlm.nih.gov/8570620/
- Male DNA in the brain of 37 of 59 women, most likely from a pregnancy (their pregnancy history was mostly unknown): https://www.livescience.com/23490-fetal-dna-mom-brain.html
- In mice with a heart injury, fetal cells moved to the heart and some became heart cells: https://pmc.ncbi.nlm.nih.gov/articles/PMC3365532
- A later mouse study suggests the cells may not help the heart, so the video does not say that they heal: https://pmc.ncbi.nlm.nih.gov/articles/PMC11350564
- The mother's cells in the child: https://livescience.com/health/genetics/cells-from-your-mother-likely-infiltrated-your-brain-in-the-womb-and-they-could-survive-for-decades-study-reveals

**wrong_name**
- More than 1,700 people in five surveys, names swapped within the same group, dogs but not cats, also common among students: https://today.duke.edu/2016/04/misnaming-study

**yawn**
- Being told to hold a yawn in made the urge stronger, and the motor cortex was linked to how easily people catch yawns (36 adults): https://eprints.nottingham.ac.uk/44492
- Spread most between family, then friends, then acquaintances, and least between strangers: https://pmc.ncbi.nlm.nih.gov/articles/PMC3233580
- The number of yawning figures in the video only shows the order, not measured numbers.

**the_look**
- The word and its usual explanation. How exact the translation is, is debated, so the video says "often explained like this": https://en.wikipedia.org/wiki/Mamihlapinatapai
- Own silence is explained by fear of rejection, the other person's by lack of interest: https://doi.org/10.1177/0265407596134001
- Rejection and physical pain light up some of the same areas: https://pubmed.ncbi.nlm.nih.gov/21444827/ . A later study found different patterns inside those areas: https://www.nature.com/ncomms/2014/141117/ncomms6380/full/ncomms6380.html

**back_seat**
- 18 adults slept a whole night on a slowly rocking bed and a whole night on a still one. With rocking they reached sleep faster, had more deep sleep and fewer awakenings, and their slow brain waves followed the movement: https://pubmed.ncbi.nlm.nih.gov/30686735/ and https://www.sciencedaily.com/releases/2019/01/190124110844.htm
- The study used a bed, not a car, so the video says "may know". The part about someone else watching the road is a thought ("maybe"), not a result from the study.
- The two lines in the sleep drawing only show the idea, not measured numbers.

**first_years**
- Awake babies looked at pictures in a brain scanner. From around one year old, activity in the hippocampus was linked to recognising the picture later: https://pubmed.ncbi.nlm.nih.gov/40112047/ and https://news.yale.edu/2025/03/20/why-dont-we-remember-being-baby-new-study-provides-clues
- The memories were only tested over a few minutes. Nobody knows if they last, so the video says "may have been made" and "nobody knows".

**fifteen_again**
- People at a cinema got fresh or week-old popcorn. Those who usually ate popcorn there ate about the same amount of both. In a meeting room the taste mattered: https://pubmed.ncbi.nlm.nih.gov/21859902/ and https://today.usc.edu/habit-makes-bad-food-too-easy-to-swallow/
- In rats, the brain pattern of a learned habit went away and came back quickly when the reward returned. The researchers think the right cues can switch old habits back on: https://news.mit.edu/2005/habit and https://mcgovern.mit.edu/wp-content/uploads/2019/01/nature04053.pdf
- Acting like a teenager at your parents' house is described by psychologists as falling back into old roles, and the parents can do it too: https://salon.com/2021/12/01/do-you-feel-like-a-sullen-teen-again-when-you-visit-your-parents-for-the-holidays-youre-not-alone
- Nobody has measured this exact thing at people's homes. The video uses the habit studies to explain it, so it says "can" and "maybe".
- How full the buckets are only shows the idea, not measured numbers.
