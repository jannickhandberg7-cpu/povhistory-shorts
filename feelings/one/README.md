# One feeling per video

Shorts (39 to 46 seconds) that each explain one thing. First batch, five feelings: kenopsia, opia, jamais vu, staircase wit, exulansis.
Second batch, four different kinds to see what works: `moms_cells` (surprising fact), `wrong_name` (funny), `yawn` (challenge), `the_look` (love).
January 2027, big questions: `before_bang` (what was there before the Big Bang, 1:18, the Short next to the long video in `../long/before_bang/`), `solar_system`, `growing_into` (the universe) and `favorite_color`.
They replace the list video in `../names/`, which was too short to explain anything properly.

Build one: in its folder run `python3 ../voice.py 7`, `python3 ../trim.py`, `python3 ../timeline.py`,
`node ../../shared/render.js full <frames folder>`, `python3 ../mix.py <frames folder> ../../../<name>`.
An optional `pauses.json` in a video folder makes the pause after a line longer.
`quiet.js` holds the shared drawing code, `<name>/scenes.js` the scenes. `cosmos.js` adds the shared space drawings (stars, galaxies, the net of space).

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

**how_was_school** (the only film made with AI pictures, dropped by the channel owner, not to be posted)
- Children were played their mother's voice and strangers' voices in a brain scanner. In the younger ones the reward center reacted more to the mother's voice, in the older teenagers more to new voices: https://pubmed.ncbi.nlm.nih.gov/35483917/
- The change was seen between 13 and 14. Teenagers still recognised their mother's voice almost every time, and the researchers link it to becoming independent: https://med.stanford.edu/news/all-news/2022/04/teenager-brain-mother-voice.html
- The study measured voices, not why teenagers answer "fine". That link is our own, so the video says "they think" about the reason.
- How the brain lights up in the video only shows the idea, it is not a real scan.

How it was made: still pictures and clips with Higgsfield (seedream_5_5 and magi_2), all people are invented. The two spoken lines in the car and the line on the phone come from the clips, the narrator is the same ElevenLabs voice as always.
`how_was_school/film.json` is the cut list, `film.py` cuts the clips to the narration, `caps.js` draws the captions, `brain.py` and `flip.py` light up the brain picture in code. The clips are not in git. To download them again, use the Higgsfield job ids:

| Clip | Shows | Job id |
|---|---|---|
| v01 | car, "How was school?" "Fine." | 12efc18a-aaf7-4b34-a85d-8e087ccc32d5 |
| v02 | the boy, 6, tells everything | f45d2167-5db5-4ba5-861b-f8f785f72c1b |
| v03 | brain scanner | db06baf1-ef45-40dc-8513-1528c77dfde7 |
| v06 | friends | cef608d3-0e85-4f04-9aae-be28d28e83ae |
| v07 | leaving home | 3fd526f4-c0f6-4575-a373-0e0055e32688 |
| v08 | mom at the table | e3d827d8-4f47-4e82-b644-40cdff1b5eac |
| v09 | grown up, calls mom | 3f749eb0-f2ff-42ce-b184-d539d078088b |
| v10 | mom laughs on the phone | 0d1a1832-ce7b-4fd0-9bdf-91901a7c74a2 |
| v11 | the door closes | acff8c62-ffd2-4ffd-b613-d50453101932 |
| v12 | mom waits outside the school | 887b0570-8281-4db9-bc67-0058708d5eac |
| k20 | gold brain (picture) | fc95fcbd-7885-4e92-8965-17c4100631d0 |
| c05 | blue brain (picture) | 3920a1a7-6fe8-407e-99af-7e0c5e8a7c9f |

**angry_face** (one angry face among twelve, and why you learned to read your parents)

- We often find an angry face faster than a happy one, but the evidence is mixed and depends on the pictures used, so the voice only says the brain "keeps an eye out": https://link.springer.com/article/10.3758/s13414-020-01975-7 and https://pubmed.ncbi.nlm.nih.gov/16366743/
- Babies tell emotional faces apart from about 5 to 7 months, long before they talk: https://pmc.ncbi.nlm.nih.gov/articles/PMC10043928
- The step from there to dad's door and mom's "I'm fine" is our own point, not a study. People are drawn with `faces.js`.

**say_color** (say the color, not the word, and then the word is MOM)

- The Stroop effect: reading is so practised that it gets in the way of naming the color: https://pmc.ncbi.nlm.nih.gov/articles/PMC5732992
- Words that matter to a person pull extra attention: https://en.wikipedia.org/wiki/Emotional_Stroop_test
- "Probably one of the first you ever said" is an everyday guess, so the voice says "probably".

**the_dot** (the viewer stares at a dot and the family around it fades away)
- The effect is Troxler fading: still, soft shapes with little contrast in the edge of the view fade when the eyes rest on one spot. It is stronger further from that spot: https://en.wikipedia.org/wiki/Troxler%27s_fading and https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3962462/
- Researchers still discuss how much happens in the eye and how much in the brain. The video says "your brain" to keep it simple. It does not work for everybody.
- For the effect to be real, the picture has to stand completely still from 3.5 to 13.8 seconds. Only the ring around the dot moves, and there are no captions while the viewer stares. Blur, contrast and distance are set in `SO` and `PO` in `scenes.js`.
- You stop smelling your own home: https://www.mentalfloss.com/science/biology/science-explains-why-you-cant-smell-your-own-house
- Getting used to the good things at home is described by brain researcher Tali Sharot: https://www.npr.org/2024/06/26/g-s1-4136/stuck-in-a-rut-how-to-appreciate-your-life-again-according-to-science . The link between the dot and the people at home is our own thought, so the video says "may".

**read_this** (the viewer reads two lines in their mom's voice, the lines are never spoken)
- Reading what somebody says, silently, gives more activity in the voice areas of the brain than reading about it (16 people in a scanner): https://www.gla.ac.uk/news/archiveofnews/2011/july/headline_205282_en.html and https://eprints.gla.ac.uk/56648
- Babies a few days old prefer their mother's voice, and babies react to it before birth in one study, but not in every study: https://pubmed.ncbi.nlm.nih.gov/12741744/ and https://pmc.ncbi.nlm.nih.gov/articles/PMC3858412 . So the video says "probably".

**best_part** (why a song you love feels so good)
- Dopamine is released in the reward system at the peak of music people love, and the caudate was already more active while they waited for that peak. The listeners were chosen because music gives them chills, so the video says "people who get chills": https://pubmed.ncbi.nlm.nih.gov/21217764
- A drug that raises dopamine made music feel better, one that blocks it made it feel worse: https://pubmed.ncbi.nlm.nih.gov/30670642
- The brain guesses what comes next in a song, and both a good guess and a good surprise can feel nice (that is why the video says "can feel like a tiny win"): https://pubmed.ncbi.nlm.nih.gov/31708393
- The curve in the graph and the "+1" only show the idea, not measured numbers.
- The song is cut with `best_part/song.py`, so its big moment lands after "Here it comes" and one second of silence. The song itself is not in this repository.

**last_finger** (a "put a finger down" game about mom, the last finger is the viewer's own memory)
- The grasp reflex: a newborn's hand closes around a finger that presses lightly on the palm. It can be seen in all babies in the first 3 months and is usually gone by 6 months, because the growing brain learns to hold it back (Futagi, Toribe and Suzuki 2012, read in full): https://pmc.ncbi.nlm.nih.gov/articles/PMC3384944/ . The voice says "a few months later, your brain switched that off".
- The reflex may be weaker the first two days, so the voice says "when you were born" and not "the day you were born".
- "So every time you held her hand after that, you meant it" is our own point, not a study.
- The game is an old internet format ("put a finger down"). The four memories, the drawings and the ending are our own.
- Captions sit a little lower than usual in this video (`window.CAPY` in `scenes.js`, read by `quiet.js`), so they do not lie on the hand.

**which_arm** (a real experiment the viewer takes part in: which arm do you hold a pretend baby with?)
- 300 students imagined holding an expensive vase, an old shoebox and a baby. 81 % held the vase in the right arm, 66 % held the baby in the left (Almerigi, Carbary and Harris 2002, abstract read): https://pubmed.ncbi.nlm.nih.gov/12030447/ . The voice says "eight in ten" and "two in three".
- Three meta-analyses of forty studies find the same left side for babies, weaker for left-handed people and for men (Packheiser et al. 2019, abstract read): https://pubmed.ncbi.nlm.nih.gov/31254542/ . In an imagination test from 2000 left-handed people were close to half and half, so the video does not say that everybody does it: https://pubmed.ncbi.nlm.nih.gov/10857703/
- "Your mom probably held you there too": about 66 to 72 % of mothers hold their baby on the left. The same paper explains that the baby's face is then in the left half of what she sees, which goes mainly to the right half of the brain (Boulinguez-Ambroise et al. 2020, abstract read): https://pmc.ncbi.nlm.nih.gov/articles/PMC7335100/
- The reason is still discussed, so the voice says "you may be putting the baby where your brain reads its face best". The face explanation is supported here for women, not for men (Bourne and Todd 2004, abstract read): https://pubmed.ncbi.nlm.nih.gov/15323114/
- "Right next to her heart" only says where the baby's head lies. The video does not claim that the heartbeat is the reason.
- You see your own arms, so your left is on the left. Mom faces the viewer, so her left is on the right side of the picture and is marked "her left".

**childhood_home** (walk through your childhood home in the dark, and why you may still know the way)
- A man called E.P. had virtually complete damage to the hippocampus on both sides. He could recall the layout of the region where he grew up, and had left more than 50 years before, as well as or better than people his age who also grew up there and moved away. He had no knowledge of the neighborhood he moved to after he lost his memory (Teng and Squire 1999, *Nature*, abstract read): https://pubmed.ncbi.nlm.nih.gov/10458163/
- "Old places seem to get stored somewhere else" is the authors' conclusion: the medial temporal lobe is not the permanent home of spatial maps. The voice says "it seems". Where exactly they are kept is not said in the paper, so the houses in the drawn brain only show the idea.
- A second patient, K.C., was normal on tests of his neighborhood, but had lost details such as small landmarks (Rosenbaum et al. 2000, abstract read): https://pubmed.ncbi.nlm.nih.gov/11017178/ . So the video does not say that every detail stays.
- The light switch, the creaking step and the junk drawer are our own examples, not from a study. "Your brain never did" is our own picture.
- The kitchen, the maps and all figures are drawn in code. The last picture is the same as the first, so the Short can loop.

**moms_number** (say your mom's phone number, now your best friend's)
- Pulling something out of memory makes it last better than reading it again: Roediger and Karpicke 2006 (abstract read) https://pubmed.ncbi.nlm.nih.gov/16507066/ and Karpicke and Roediger 2008 (abstract read) https://pubmed.ncbi.nlm.nih.gov/18276894/ . They tested texts and foreign words, not phone numbers, so the path in the head is our own picture of the idea.
- "More than half of the parents couldn't call their own kids without looking it up": 53 % in a survey of 6,000 people in the UK, France, Germany, Italy, Spain and Benelux, made for Kaspersky Lab in 2015 (report read). The number is for parents aged 35 and up. A company that sells phone security paid for it: https://www.reasonwhy.es/media/library/estudio-digital-amnesia-reasonwhy.es_.pdf
- In the same survey up to 60 % could still call the house they lived in at age 10. That is why the voice says "you probably only got one of them" and not that everybody does.
- A phone number is only ever shown as ten dots, never as digits. The pinned comment asks whose number it is, never for the number.

**moms_food** (the one meal only your mom gets right, and why it may be yours from before you were born)
- Flavors from the food a mother eats get into the amniotic fluid, and the baby swallows it before birth. Babies whose mothers drank carrot juice in the last part of the pregnancy, or while breastfeeding, enjoyed carrot-flavored cereal more than other babies (Mennella, Jagnow and Beauchamp 2001, abstract read): https://pubmed.ncbi.nlm.nih.gov/11389286/ . An older test found that garlic capsules changed the smell of the fluid in 4 of 5 women (Mennella, Johnson and Beauchamp 1995, abstract read): https://pubmed.ncbi.nlm.nih.gov/7583013/
- The scans: fetuses at 32 and 36 weeks showed a "laughter-face" more often after carrot (35 fetuses) and a "cry-face" more often after kale (34 fetuses) than the other group and 30 who got nothing (Ustun et al. 2022, abstract read): https://pubmed.ncbi.nlm.nih.gov/36130610/ . The mothers took one capsule with carrot or kale powder, not a meal. The voice says "a face like a laugh" because the study describes how the face moves, not what the baby feels.
- "Some of those kids" at three: 12 children from the same group made fewer unhappy faces at the smell they knew from before birth than at the new one (Reissland et al. 2026, abstract read): https://pubmed.ncbi.nlm.nih.gov/42120040/ . It is a small group, so the voice says "seemed to know". Newborns from the study also reacted better to the smell they knew (Ustun-Elayan et al. 2025, abstract read): https://pubmed.ncbi.nlm.nih.gov/39892645/
- That this is why nobody cooks like your mom is our own thought, not a finding. That is why the voice says "you may have known her cooking". "Nine month head start" is a picture, not a measured time.
- The dishes, the recipe cards, the scan and all figures are drawn in code. The scan is a drawing, not a picture of a real baby. Mom has no face until the line "before you ever saw her face".

**saturdays** (your parents only get 940 Saturdays with you)
- 940 is our own calculation: 18 years x 365.25 days / 7 = 939.2, rounded. The picture has exactly 940 lights in 18 rows, one row for every year (four rows have 53). A pediatrician, Harley Rotbart, has a book with the same number as its title (only seen in search results, the page could not be opened).
- "By the time you lost your first tooth, a third": the first baby teeth fall out at about age 6 (American Academy of Pediatrics, page read), and 6 of 18 years is a third: https://www.healthychildren.org/English/healthy-living/oral-health/Pages/When-Children-Begin-to-Lose-their-Baby-Teeth.aspx
- "Closing your bedroom door" at age 12 is our own example, not from a study. 12 of 18 years is two thirds.
- Adults from 20 to 59 with children reported that the last 10 years had passed more quickly than adults of the same age group without children did (Wittmann and Mella 2021, abstract read): https://doi.org/10.1163/22134468-bja10023 . It is how fast the time felt, not a measurement. There was no difference for the last week, month or year (one of the authors on his blog, page read): https://www.psychologytoday.com/us/blog/sense-time/202101/having-children-may-make-the-years-seem-pass-more-quickly
- "Maybe because grown-ups look the same, year after year": one of several ideas from the authors. They write that the result is clear but the explanation is not, so the voice says "maybe". "You were their clock" is our own picture of it.
- The rooms, the character on the television and all figures are drawn in code and are our own. The last picture is the first one again, so the Short can loop.

**longest** (one person will probably know you longer than anyone: your brother or sister)
- "For many, this connection will be their longest lasting social relationship" (Northwestern Institute for Policy Research 2023, page read): https://www.ipr.northwestern.edu/news/2023/researching-our-longest-lasting-relationships.html . Not true for everybody, so the voice says "probably". The three bars only show the idea, not measured years.
- "A fight about every eight minutes": 7.65 disputes an hour between children of 2 to 4 years (Perlman and Ross 2005), and about as many between children of 3 to 9 (Kramer, Perozynski and Chung 1999). Both are quoted in Kramer 2010 (that page read): https://bpb-us-e1.wpmucdn.com/sites.northeastern.edu/dist/d/3128/files/2023/02/Kramer-2010-Essential-Ingredients.pdf
- "Often a bit better at guessing what someone else is thinking": 93 studies of children from 3 to 7, a modest link with the number of siblings (Devine and Hughes 2018, abstract read): https://doi.org/10.1111/cdev.12682 . It is a link, not proof, and it does not show that the fighting is the reason. That part is our own thought, so the voice says "may".
- The look across the dinner table, the shotgun seat, the leftovers and the closed door are our own examples.

**dad_says** (your dad's secret way of saying "I love you")
- "The dads said more, the sons just hadn't noticed": 115 pairs of men and their adult sons, "fathers reported being more affectionate with their sons than their sons reported them being" (Floyd and Morman 2005, abstract read): https://doi.org/10.1177/0265407505049323 . The study compares two reports; it does not show who is right, so "hadn't noticed" is our reading. The two bars show the idea, not measured sizes.
- "A dad's brain can actually change after his first baby is born": 38 first-time fathers scanned before and 6 months after the birth, smaller grey matter volume across the cortex, more in fathers who bonded more (Saxbe and Martínez-García 2024, abstract read): https://doi.org/10.1093/cercor/bhae126 . Also 20 fathers in Spain and California (2022, abstract read): https://doi.org/10.1093/cercor/bhac333 . The lights in the drawn brain only stand for "change".
- What the lines mean (car, gas, text me, here's your mom) is our own warm reading, not from a study.

**no_voice** (try not to hear your mom: no voice, the viewer finishes her sentences)
- "Your brain played hers": silent reading of what somebody says gives more activity in the voice-selective areas of the auditory cortex than reading about it (Yao, Belin and Scheepers 2011, abstract read): https://doi.org/10.1162/jocn_a_00022 . The study did not test moms' voices, and not everybody hears a voice when they read. The five words are a playful claim, so the description says "can".
- The four sentences are common things parents say, not from a study.

**before_bang** (what was there before everything?)
- The sources are the same as for the long video, see `../long/README.md`. Every idea about "before" is told as an idea: nobody knows, and the voice says so.
- "Almost fourteen billion years ago": 13.8 billion (NASA, page read): https://science.nasa.gov/universe/overview/
- This one is longer than a minute, so it has our own music and not "Meant To Be".

**solar_system** (the school book picture is lying to you)
- The scale is our own calculation from NASA's numbers (pages read): https://nssdc.gsfc.nasa.gov/planetary/factsheet/ and https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html . With the Sun as a basketball of 24 cm, the Earth is 2.2 mm (a sesame seed is about 3 mm: https://en.wikipedia.org/wiki/Sesame ) and lies 26 m away, close to the distance between the two hoops. Neptune is 8.5 mm and 771 m away, 9 minutes on foot at 5 km/h.
- Voyager 1, launched in 1977, is about 173 times as far from the Sun as the Earth is (NASA, page read, January 2027): https://science.nasa.gov/mission/voyager/voyager-1/ . That is 4.4 km on this map, 53 minutes on foot, so "not even an hour's walk".
- "Many people point to the middle": about half of the people in the study put one million in the right place on a line from a thousand to a billion, and nearly everybody else put it about halfway (Landy, Silbert and Goldin 2013): https://eric.ed.gov/?id=EJ1014519 and one of the authors about it: https://nautil.us/how-to-understand-extreme-numbers-236443 . That this is why the solar system does not feel big is our own link, so the voice says "can sound like".
- "This picture is lying": drawings of the planets side by side never show the real distances. Ours does not show a real school book.

**growing_into** (what is the universe growing into?)
- The Sun as a basketball in New York, the next star in Rome: Proxima Centauri is 4.25 light-years away (NASA, only seen in the search result): https://imagine.gsfc.nasa.gov/features/cosmic/nearest_star_info.html . On our scale that is about 6,900 km, and New York to Rome is 6,890 km. The star is about 15 % as wide as the Sun, so 3.7 cm, a ping-pong ball.
- "Billions of stars, billions of galaxies" (NASA, page read): https://imagine.gsfc.nasa.gov/features/cosmic/milkyway_info.html . "It may never end": nobody knows if it is endless (pages read): https://www.astronomy.com/science/how-immense-is-the-universe/ and https://www.popsci.com/science/is-the-universe-infinite/
- The raisin bread, and that the universe is not growing into anything (pages read): https://imagine.gsfc.nasa.gov/features/yba/M31_velocity/hubble_law/hubble_meaning.html and https://www.scientificamerican.com/article/where-is-the-universe-exp/ . The voice says "as far as we know".
- "That's what hurts your brain" is our own thought, not from a study.
- The coastlines on the globe are from Natural Earth (public domain), through the npm package world-atlas 2.0.2.

**favorite_color** (what your favorite color really says about you)
- Blue first in all ten countries, on four continents, with 23 to 33 % of the answers (YouGov 2015, page read): https://yougov.com/en-us/articles/12335-why-blue-worlds-favorite-color . The countries are not named in the video.
- Red with love and anger, yellow with joy, black with sadness: 4,598 people from 30 nations chose feelings for color words (Jonauskaite et al. 2020): https://doi.org/10.1177/0956797620948810 . It is what people connect with a color, not what the color does to them.
- "Eleven of those claims, and not one held up": researchers collected claims from six popular websites, found 11 that could be tested, and could not confirm a single one with 323 people (Jonauskaite et al. 2021, abstract read): https://doi.org/10.5964/ps.6297 . The five words on the phone (calm, bold, happy, kind, creative) are our own examples of such claims.
- "We tend to like the colors of the things we love" (Palmer and Schloss 2010, abstract read): https://pubmed.ncbi.nlm.nih.gov/20421475/ . It is about the average of many people, so the voice says "maybe" and "tend to".
- The two rival colleges are Berkeley and Stanford (Schloss, Poggesi and Palmer 2011, page read): https://pmc.ncbi.nlm.nih.gov/articles/PMC3098359 . They are not named, and the flags and scarves are our own.
- The sky, the bike and grandma's kitchen are our own examples. "It may be a memory" is our own reading of the studies.
