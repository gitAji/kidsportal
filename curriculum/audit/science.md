# Audit: Science (G1-10), Life Skills (G1-3), Early Learning (preschool)

Source: `src/app/data/db.json`, read-only. Every lesson and every quiz and exam question in scope was read: science 10 grades x 22 levels, life skills 3 x 8, early learning 2.

Standard used: England National Curriculum (grade N = Year N) and Cambridge Primary / Lower Secondary, from subject knowledge (the documents were not opened). NOT done: comparison with Sri Lanka's NIE unit lists. They are not in the repo and one web search did not find them.

Key: inside a grade section, `L5` = that subject's `-level-5`. `q2` = 2nd quiz question, `e3` = 3rd exam question, in db.json order. P1 = wrong, ambiguous or unsafe. P2 = syllabus, level or repetition. P3 = weak.

## 0. Faults across the whole set (fix these first)

| # | Priority | Problem | Fix |
|---|---|---|---|
| S1 | P1 | G1-3 science: wrong options are often copied from other answers in the level, so they are off-topic or are also correct (e.g. science-1-level-1 q3 options "Dead / A stone / A frog and a fern"). About 240 questions have 2+ borrowed options (Appendix A). | Write 3 plausible same-category options per question (common misconceptions). |
| S2 | P1 | Marking notes are shown to children as answer text: "A spoon (or a key, a can, scissors)", "(any reasonable testable question)", "(any one)". | One clean answer; accepted alternatives in a separate marking field. |
| S3 | P2 | No question in scope has a picture, diagram, table or graph. Year 1 "identify and name" plants and animals, preschool, circuits, rays, graphs and data skills cannot be assessed properly. | Add images and data stimuli. |
| S4 | P2 | Grades are shifted: G1 holds much of Year 2, G3 much of Year 4, G4 mostly Year 5, G5 mostly Year 6, G6 much of Year 7, G8 much of GCSE. | Re-map levels to the right grade before writing new ones. |
| S5 | P2 | Large-scale repetition (listed per grade). G7 has 7 repeated pairs (14 of 22 levels). | Merge each pair; use freed slots for missing topics. |
| S6 | P2 | Assessment is mostly recall of a lesson sentence. "Why" items often have one sensible option and three like "X has no connection to Y" (Appendix B). Correct option is often much the longest. Calculation questions are very few: none in G7; none on moles, momentum or work done anywhere. | Application items: new situations, data, predictions, calculations; equal-length options. |
| S7 | P2 | G4-10 typed questions: many model answers are full sentences. An AI grader marks them, but the fallback is exact text match, which a child cannot pass if the AI call fails. | Keyword mark scheme, or MC for long answers. |
| S8 | P2 | Absent from all science grades: diffusion, osmosis, active transport; xylem/phloem/transpiration; heat transfer by conduction and convection; moments; plate tectonics; greenhouse effect and climate change as a taught topic; titration. | New levels at G7-10. |

---

# Science

## Grade 1 (science-1) — Verdict: poor. Priority HIGH

**Missing:** amphibians and reptiles; carnivore/herbivore/omnivore; naming common garden and wild plants and trees; deciduous/evergreen; tree parts; naming human body parts; object versus material; property words (waterproof, absorbent, transparent/opaque) and grouping materials; Cambridge Stage 1 sound sources, push and pull, things that use electricity.
**Out of level:** L1, L3, L8, L9 (Year 2); L8 "producer"/"predator" (Year 4, and the lesson never teaches either word); L13 simple machines (Year 5); L14 magnets (Year 3); L16 Earth's rotation (Year 5); L17 e6 axial tilt.
**Duplicates:** L11 = L18 (senses; "Which body part do we use for the sense of hearing?" appears in both); L6 = L17 (seasons); L4 = L19 (materials); L2 ~ L21 (plants); L15 ~ L22 (healthy living).

**Faulty questions and lessons**

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L1 lesson | "A living thing... can grow, move on its own" | Suggests plants are not alive, as they do not move about. | "grows, needs food and water, can make new living things". |
| L1 q3 | "Give one thing that all living things need to survive." | Options nonsense; answer "Water (or food/air)". | Water / Toys / Shoes / Paint. |
| L1 e4 | "Name one living thing you might find in a school playground." | Marking note as answer; borrowed options. | "A bird" vs swing / bench / ball. |
| L3 e5 | "Which statement about survival needs is correct?" | Option "Plants need food, water and air like animals" is also true. | Replace that option. |
| L4 e2 | "Name one everyday object made mostly of metal." | Marking note; options are not objects. | Key / book / jumper / window. |
| L5 e2 | "What is it called when you carefully watch and record..." | "Observation" and "Observing" both offered. | Remove "Observing". |
| L6 e1 | "Put these in the correct order...: Summer, Autumn, Winter, Spring, Summer. Which season comes right after Autumn?" | Garbled; the list gives the answer. | "Which season comes after autumn?" |
| L6 e2, e4 | "How many seasons..." / "weather... more often in winter" | Options are not numbers / not weather. | 2,3,4,5 / snow, heatwave... |
| L8 q2 | "Name one habitat where you might find a frog." | Options "The seal", "Grass to caterpillar to bird". | Pond / desert / sea ice / cave. |
| L8 q3, e3 | "grass to rabbit to fox" | "to" is unreadable as a food chain. | Use arrows with pictures. |
| L8 e2, e4 | "a plant that makes its own food" / "one thing a habitat provides" | Off-topic options. | Rewrite options; teach or cut "producer". |
| L9 q4 | "What do we call twisting a piece of wire..." | Answer is in the question. | "You turn the two ends of a wire opposite ways. This is..." |
| L10 q2 | "decide before starting... besides the question" | Option "A ruler (or pots, water, seeds)" is also correct. | New options. |
| L10 e2 | "Give one example of a simple question..." | Another option ("...which towel absorbs most water") is also a question. | Other options must not be questions. |
| L11 q2, q4; e1 | "Which body part do we use for the sense of hearing?" (and taste, touch) | Options mix senses, organs and "5"; options include "5". | Body parts only; "A lemon tastes sour. Which body part tells you?" |
| L13 e1 | "Name one simple machine you might find on a playground." | Options "ramp (inclined plane)" and "lever" are also correct. | Cut level or redo options. |
| L13 q4 | "sloped surface that makes lifting easier" | "slide (ramp)" offered as wrong. | Remove. |
| L13 e4 | "How many simple machine types are described in this lesson?" | Tests the lesson text, not science. | Delete. |
| L14 lesson, q1 | "Magnets can push (repel) or pull (attract) certain objects" | A magnet only pushes another magnet; it never pushes a paper clip. | "pull iron and steel; push or pull other magnets". |
| L14 e3, e5 | "Can a magnet attract something without touching it?" | Options "repelling", "poles" for a yes/no item. | Test with a situation. |
| L15 e1 | "Name one food group, besides carbohydrates and protein" | Answer "fruits and vegetables (or dairy)", wrong option "Dairy". Two correct. | Remove "Dairy". |
| L16 e3 | "Does the Sun actually move... or does the Earth spin underneath it?" | Another option also says the Earth spins. | Rewrite (or move level to G5). |
| L17 e1 | "Put the seasons in order, starting with spring." | Options are unrelated sentences. | Offer four orderings. |
| L18 e1, e3 | "How many senses"; "flower has a nice smell?" => smell | Options mix numbers and senses; answer in question. | Rewrite; merge with L11. |
| L19 q4 | "What material is light and can be made in many colours?" | Fabric also fits. | "...light, waterproof, and can be moulded". |
| L19 e1, e3, e5 | "Why might a spoon be made of metal..." (also window, table) | Option "What job the object needs to do" is also true. | Remove it. |

## Grade 2 (science-2) — Verdict: poor; mostly the wrong year. Priority HIGH

**Missing:** living / dead / never alive and food chains (both sit in G1); suitability of materials and squashing, bending, twisting (G1); germination of seeds and bulbs, stated correctly; offspring growing into adults beyond frogs and butterflies; hygiene; Cambridge Stage 2 electricity and natural versus made materials.
**Out of level:** L3, L4, L5, L7, L13, L18 (Year 3); L8 (Year 3-4: tendons, contraction); L12, L19, L20 (Year 4); L15 density (KS3); L22 (Year 5).
**Duplicates:** L1~L17; L3~L7; L4=L18; L5~L13; L6=L10; L12=L20; L2~L8; L22 repeats science-1-level-13.

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L1 e2 | "What part of a flower produces seeds..." => "The flower (specifically the ovary within it)" | Answers "what part of the flower" with "the flower". | "The ovary" (move to G3+). |
| L2 q2 | "Name one job that the human skeleton does" | Wrong option "It supports the body, protects organs, and helps movement" is correct. | Replace it. |
| L2 e2 | "Give one example of a nutrient" | Off-topic options. | Protein / plastic / sand / metal. |
| L6 q4 | "name one thing that should stay the same" (paper towels) | Option mentions "the amount of liquid", also right. | New options. |
| L6 lesson, q2 | "only one thing, called the variable, is changed" | Kept-the-same things are variables too. | "the variable you change". |
| L7 q4 | "Name something a fossil could show the shape of" | "A shell buried in mud millions of years ago" also right. | Remove. |
| L7 e5 | "Which of these is most likely to become a fossil?" => "A shell buried in mud millions of years ago" | Tense is self-contradictory. | "A shell buried in mud today". |
| L7 e4 | "Name one material, other than rock pieces, that soil contains." | Option "Broken-down rock and organic matter" contains the answer. | New options. |
| L8 lesson, e2 | "strong, stretchy cords called tendons" | Tendons are tough and barely stretch. | "strong, tough cords". |
| L8 q2 | "a muscle pulling tight" => Contracting | "It shortens and pulls tight" also offered. | Remove. |
| L8 e4 | "Give one example of a muscle" | "Biceps and triceps" offered as wrong. | Remove. |
| L10 q2, e2 | "What should be recorded..." / "one way results... could be recorded" | Each offers the other's answer; both correct. | New options. |
| L12 q2, q4 | "takes the shape of its container" / "liquid turning into a gas" | Options include no states, or "evaporates into steam/gas". | Solid / liquid / gas. |
| L12 e5, L13 e1, e5 | "example of matter in a solid state"; "example of squashing something"; "Can a force change an object's direction?" | Nonsense options ("yes", "Heating or cooling"). | Rewrite. |
| L13 e3 | "two basic types of force" | "A push or a pull" also offered. | Remove. |
| L15 lesson, e3 | "a flat, wide shape can help something float"; "spread its weight and displace more water" | A flat solid metal sheet still sinks. It is the hollow shape (q5 says this correctly). | Say "hollow boat shape". |
| L16 q2 | "Why are winter coats often fluffy or padded?" | "to trap more air and keep warmer in cold weather" offered as wrong. | Remove. |
| L17 lesson, q1 | "What do seeds need..." => "Water, sunlight and good soil" | FALSE: seeds germinate with water, warmth and air; no light or soil needed. Contradicts science-5-level-15. | "Water and warmth"; separate seed from growing plant. |
| L18 q4 | "At what time of day is your shadow often longest" => early morning | Option "late evening" is also correct. | Replace with "midnight" set. |
| L20 q4, e4; L12 lesson | "What is steam?" => "water in its gas state"; "steam rising from a hot cup of tea" | The visible "steam" is tiny liquid droplets; water vapour is invisible. | Teach vapour (invisible) condensing into mist. |
| L22 q2 | "bar that pivots..." => a lever | "A see-saw" offered as wrong. | Remove. |
| L22 e1 | "see-saw make it easier for a lighter person to lift a heavier person?" | "share the effort" omits distance from the pivot, the actual reason. | "sits further from the pivot". |

## Grade 3 (science-3) — Verdict: weak; largely Year 4. Priority HIGH

**Missing (Year 3):** seed dispersal; pollination to seed formation; water transport in stems; reflection and Sun safety; friction on different surfaces; magnetic poles attract/repel; contact and non-contact forces; how fossils and soils form (in G2).
**Out of level:** L2-L8, L12 (Year 4); L15 (Year 5); L21 rotation (Year 5).
**Duplicates:** L8 and L12 are both "The Water Cycle"; L9~L10; L18 repeats science-2-level-13; L19 repeats science-1-level-15; L22 repeats science-2-level-2.

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L2 e1 | "Put the digestive journey in the correct order. Which comes first?" | Not an ordering task. | Offer full sequences. |
| L7 q4 | "Why might a lion have large, sharp canine teeth?" | Two options say the same thing ("To help them grip and tear meat"). | Remove duplicate. |
| L9 lesson | "plants grown in sunlight grew taller than plants grown in the dark" | Usually FALSE: dark-grown seedlings grow taller, pale and weak. | "were greener and stronger". |
| L10 e2 | "What should a scientist do if their results do not support their original idea?" | Option "Recording results accurately and explaining what they show" also right. | Remove. |
| L10 e4 | "fair-test question suitable for a Year 4 science project" | Wrong year label; marking note in answer. | Remove "Year 4". |
| L12 lesson, q4, e5 | "it never runs out" | Misleading: usable fresh water does run short. | "The total amount stays about the same". |
| L13 e2 | "Why can't light pass through an opaque object?" => "The object blocks it completely" | Circular. | Situation item. |
| L13 e1 | "What affects the size and shape of a shadow" | "The angle of the sun (light source) changes" also offered. TWO correct. | Remove. |
| L16 q2 | "opposite of 'transparent'?" | Options include "transparent" and "metal"; translucent never taught. | opaque / translucent / flexible / hard. |
| L17 e3 | "igneous rock... glassy or crystalline... cools and hardens quickly... forming tightly packed crystals" | FALSE: fast cooling gives tiny crystals or glass; slow cooling gives large crystals (granite). | Ask about cooling rate and crystal size. |
| L18 e2 | "Why is opening a door usually a pull, while closing it from outside is often a push?" | False premise (depends on the hinge). | "Which force opens a drawer?" |
| L19 q4 | "What does dairy mainly provide" | "protein" offered as wrong; dairy is rich in it. | Replace option. |
| L22 lesson, q4 | "joints allow bones to bend" | Bones do not bend. | "joints let the skeleton bend". |

## Grade 4 (science-4) — Verdict: fair accuracy, wrong year. Priority MEDIUM

**Missing (Year 4):** water cycle (only in G3); digestive organ functions (in G3; L15 is one line); changing environments and dangers (in G3); sound getting fainter with distance; appliances and building series circuits.
**Out of level:** L1, L2, L4-L8 (Year 5); L19 (Year 2).
**Duplicates:** L4~L8 (both "Earth & Space"); L11=L17; L14=L20; L13~L21; L15~L22.

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L1 e1 | "Put the stages... in order. Which stage is last?" | Not an ordering task. | Give sequences. |
| L2 e1 | "starting from birth. Which comes second?" | "Birth" counted or not is unclear; childhood not offered. | "What comes straight after infancy?" |
| L10 e1 | wrong option "The time of day the test is done has no bearing but must vary" | Nonsense. | "The size of the room". |
| L12 e6 | "why does a big drum usually make a louder sound than a small bell" | Not generally true. | Same drum hit harder. |
| L14 e5 | "Why does each substance have its own melting... point?" => "different substances... different materials with different properties" | Circular. | Compare two melting points from data. |
| L15 e5 | "What happens after food passes through the intestines?" => "nutrients are absorbed into the body" | WRONG: absorption happens IN the intestines. | "Waste leaves the body". |
| L16 q5 | "reptile or amphibian, besides scales?" | Amphibians have no scales. | "How can you tell a reptile from an amphibian?" |
| L17 e4 | "total power source is shared or divided" | Muddled; not true for parallel. | "two bulbs in series share the battery's voltage". |
| L20 lesson | "Freezing changes a liquid into a solid using cold" | Freezing is loss of heat. | "by cooling". |

## Grade 5 (science-5) — Verdict: fair, mostly Year 6. Priority MEDIUM

**Missing (Year 5):** sexual and asexual reproduction in plants and animals; puberty and ageing in any detail; levers, pulleys, gears (in G4); water resistance; dissolving and solutions; Sun, Earth and Moon as spheres.
**Out of level:** L1-L3, L5-L7 (Year 6); L12, L21 (Year 1-2 level).
**Duplicates:** L3=L13 ("How many chambers does the human heart have?" twice); L11=L17 ("What causes day and night on Earth?" twice); L12~L21; L16 and L19 repeat G4.

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L1 q1 | "NOT one of the five main kingdoms => Robots" | Trivial; lesson names four groups; "microorganisms" is not a kingdom. | Classify real organisms with a key. |
| L6 lesson | "a circle with a line through it for a cell (battery)" | WRONG, and contradicts e1. A cell is a long and a short parallel line. | Correct lesson; show symbols. |
| L9 all | "When answering a science reasoning question about a graph..." | Exam technique with no graph or data; no science taught. e2 "Exclude/ignore" skips checking first. | Replace with real data questions or delete. |
| L11 e5 | "Name a planet that comes after Earth" => Mars | Any outer planet fits. | "immediately after". |
| L17 e5 | "Why doesn't the Moon's gravity also cause 'day and night'..." => "the Moon reflects sunlight..." | NONSENSE: day and night come from Earth's spin, not gravity. | Delete. |

## Grade 6 (science-6) — Verdict: fair accuracy, poor match. Priority HIGH

**Missing (Year 6):** ELECTRICITY is absent (voltage, bulb brightness, symbols); light travelling in straight lines and shadows; fossils as evidence; adaptation; nutrient and water transport.
**Above England Year 6:** L2, L3, L4, L5, L7, L9, L19 (Year 7); L14 refraction. L8, L13 are Year 5.
**Duplicates:** L11=L17 (evolution); L12=L18 (same title); L4~L19 (energy).

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L15 e6 | "Which best summarises the purpose of this lesson?" | Tests the lesson, not science. | Scenario on lifestyle choices. |
| L16 lesson | "tiny living things... including bacteria, viruses and fungi" | Viruses are generally not classed as living. | "microbes; viruses are not truly alive". |
| L22 e5 | "Why are fingerprints considered... variation that is not caused by the environment?" | WRONG: conditions in the womb shape them; identical twins differ. | Use blood group. |

## Grade 7 (science-7) — Verdict: good items but half repeated. Priority HIGH

**Duplicates:** L5=L13 (periodic table); L6=L15 (energy resources); L11=L17 (cells); L2=L18 (reactions); L7=L19 (waves); L9=L21 (respiration); L12~L20 (forces).
**Missing:** particle model and diffusion; solutions and separation; acids and alkalis (in G6); reproduction and puberty; skeleton and muscles; speed and distance-time graphs; gravity and space. **Above level:** L12 Newton's laws (GCSE).

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L12 lesson, q1 | "unless a force acts on it" | Must be "resultant (unbalanced) force"; "constant velocity". | Correct wording. |
| L13 e1; L5 q3 | "noble gases (group 18)" / "Group 0" | Inconsistent numbering. | Use one, mention the other. |
| L15 e5 | "What natural source powers wind energy? => wind" | Circular. | "What causes wind?" => uneven heating by the Sun. |
| L19 lesson, q3 | "amplitude (the height of the wave)" | Amplitude is from the rest position, half the crest-to-trough height. | Correct, with diagram. |
| L20 e3 | parachute "reducing the net force and slowing acceleration" | WRONG: on opening, drag exceeds weight and the skydiver decelerates. | "net force upward, so slows down". |
| L21 lesson, q5 | "Photosynthesis, which only plants can do" (also L17 e1) | Algae and cyanobacteria photosynthesise. | "plants, algae and some bacteria". |

## Grade 8 (science-8) — Verdict: mixed levels and many repeats. Priority HIGH

**Duplicates:** L1=L17 (DNA); L3~L19 (Newton); L6~L21 (circuits); L9=L13 (ecology); L11 repeats G7 reactions; L12 repeats G6 energy; L16 repeats G7 respiration; L18 repeats G7 periodic table; L20 repeats G6 acids.
**Missing:** respiratory system and breathing; diet and drugs; reproduction; light; sound; magnetism; density; moments; heat transfer; atmosphere and climate; space.
**Out of level:** L1, L2, L5, L7 (GCSE); L11-L13 (KS2-early KS3).

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L10 all | "Working scientifically skills are tested across which GCSE science subjects?" | A level about GCSE, not science; no data to use. | Replace with practical and data skills. |
| L14 e5 | "What combination of forces changes sedimentary rock..." => heat and pressure | Heat is not a force. | "What conditions...". |
| L15 q5 | "opposite charge it created on the wall" | The balloon induces charge; creates none. | "induces". |
| L19 lesson, q1 | "unless a force acts on it" | As G7 L12. | "resultant force". |
| L20 e6 | "Why is the pH scale described as 'logarithmic'..." | Never taught in the lesson. | Teach it or delete. |

## Grade 9 (science-9) — Verdict: two different courses in one. Priority HIGH

L1-L10 are GCSE-standard with very long single-paragraph lessons (up to about 330 words): split them. L11-L22 are thin, mostly KS3-level re-runs.
**Duplicates:** L1~L11; L2~L14; L3~L12; L4~L18; L5~L13; L6~L16; L20, L21, L22 are repeated again in G10.
**Missing:** diffusion, osmosis, active transport; plant organisation and transport; mole calculations; chemical analysis; atmosphere; moments, pressure, space. Replace L11-L14, L16, L18 with these.

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L10 q4 | "results, obtained using the same method, that agree closely" => Precise | The lesson calls this "repeatability"; a correct answer may be marked wrong. | Accept both or reword. |
| L14 lesson, q2 | "small intestine absorbs nutrients using enzymes" | Enzymes digest; absorption is diffusion/active transport. | "enzymes finish digestion; villi absorb". |
| L15 all | "Chemical Calculations (Moles)" | No calculation at all. | n = m / M items. |
| L15 q1 | option "A small burrowing animal" | Joke distractor. | "A unit of mass". |
| L21 e3 | lactic acid causes "muscle fatigue or cramp" | Cramp link is not established. | "fatigue" only. |
| L22 e5 | "exam questions may give you speed and frequency..." | Answer is about exams. | A wavelength calculation. |

## Grade 10 (science-10) — Verdict: L1-L9 strong; L11-L22 largely repeats. Priority MEDIUM

**Duplicates:** L2~L14 (homeostasis); L4~L15 (rates; "What is a catalyst?" twice); L6, L9~L13; L7~L17 ("What is an allele?" twice); L8~L18; L12 repeats G9 bonding; L20 repeats G9 electrolysis; L21 repeats G9 infection; L22 repeats G7 energy resources.
**Missing GCSE topics (across G9-10):** cell transport; plant transport; quantitative chemistry; chemical analysis; atmosphere and Earth's resources; acids and titration in depth; national grid; space.

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| L7 e1 | brown/blue eyes as single-gene | Eye colour is polygenic. | Use a true single-gene trait. |
| L8 lesson | cracking "a catalyst... or high pressure with steam" | Steam cracking uses very HIGH TEMPERATURE with steam. | Correct. |
| L8 lesson | "bitumen, which are used mainly as fuels" | Bitumen surfaces roads. | Separate it. |
| L10 lesson, e5 | "Both similarities and differences between the two things" | AQA wording is "similarities and/or differences". | Align with the board. |
| L11 e1 | "gases are exchanged in the lungs during respiration?" | Confuses respiration with breathing/gas exchange. | "during gas exchange". |
| L13 lesson, e3 | generators rely on "moving charge creates a magnetic field" | Generators work by electromagnetic induction. | Motor only, or teach induction. |
| L20 lesson | electrolysis breaks a compound or solution "into its elements" | Not true for solutions (brine gives hydrogen, chlorine, sodium hydroxide; see e5). | "into simpler substances". |

---

# Life Skills (grades 1-3)

**Verdict:** accurate and age-appropriate overall, but every question is recall and most wrong options are absurd ("In the fridge", "Visiting the moon"), so a child can pass without reading the lesson. Priority MEDIUM; the safety items are HIGH.
**Missing:** covering coughs and sneezes; body safety / private parts and safe and unsafe touch (safeguarding); emergency phone numbers; medicines and poisons; electricity and water safety; burn first aid; pedestrian crossings and which way to look first (left-hand traffic in Sri Lanka and UK).
**Repeats:** money (1-L8, 2-L3, 3-L1); strangers (1-L7, 3-L4); online safety (2-L7, 3-L5); recycling (2-L8, 3-L6). Make each build on the last or merge.
**Grade shortfall:** 8 levels per grade against 22 in other subjects.

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| lifeskills-1-level-6 lesson, e2 | "if you see a fire... Tell a grown-up straight away" | P1 SAFETY: omits getting out first (G2 L6 teaches it). | "Get out, shout, never hide". |
| lifeskills-1-level-8 | title "Recognising Coins & Simple Money" | No coin is shown, named or valued. | Add coin pictures and values. |
| lifeskills-3-level-3 lesson, e5 | "a burn... get a grown-up" | No cooling advice; no number to call. | "cool under running water for 20 minutes"; teach the number. |
| lifeskills-3-level-4 | stranger-only safety | Most harm comes from known people. | Teach unsafe secrets and touch, trusted adults. |

All 1-3 levels: replace with "What would you do if..." scenarios with believable wrong choices.

---

# Early Learning (preschool, grade 0)

**Verdict:** not suitable as it stands for a 4-5 year old. Priority HIGH.
**Coverage:** only 2 levels (letters A-C; numbers 1-10). Missing: more letters and oral blending, shapes, colours, size and quantity comparison, patterns, body and senses, living things, weather, feelings, self-care.
**Reading demand:** lessons and question text are read aloud and grade 0 gets no gap-fill (good). Answer options are NOT read automatically (each needs a tap on a small speaker icon), many are full sentences, there are no pictures, and quizzes and exams are timed (180 s / 300 s).

| Ref | Quote | Problem | Fix |
|---|---|---|---|
| earlylearning-0-level-1 lesson, q1, e4 | "The letter A says 'ah', like in apple... 'buh'... 'kuh'" | P1: apple starts with short /a/, not "ah"; added "uh" harms blending. TTS of these spellings is unreliable. | Recorded pure sounds /a/ /b/ /k/. |
| level-1 q4 | "What do we call the letters we use to make words?" | Abstract term; written options. | Picture task: "Tap a letter". |
| level-1 e4 | "What does the letter A say?" | Four phrases to read. | Audio buttons with pictures. |
| level-1 e5 | "Why do we learn letter sounds?" | Needs reading and explanation. | Delete. |
| level-1 q3, e3 | "Which word starts with the letter C?" (and B) | Written words only. | Picture choices with audio. |
| level-2 q2, e2 | "2 apples and get 1 more" | No objects to count. | Show objects (a counting question type already exists). |
| level-2 e5 | "Why do we count one at a time, in order?" | Sentence options; abstract. | Delete; "Count the ducks". |

---

# Order of work
1. Correct the false or ambiguous items marked above (start: G2 L17, L20; G3 L9, L17; G4 L15; G5 L6, L17; G6 L22; G7 L19, L20; life skills fire safety; preschool phonics).
2. Remove marking notes and rewrite borrowed options in science G1-3.
3. Re-map levels to the right grades and merge duplicates.
4. Fill gaps (G6 electricity first), then add pictures, data and calculation questions.
5. Rebuild preschool as picture-and-audio.

---

# Appendices (generated by script, to locate items for the bulk fixes; not individually judged)

## A. Science G1-3: 2 or more wrong options copied from other answers in the level

Most are off-topic; a few are legitimate same-category sets (e.g. seasons), so check each.

- **science-1** (93): L1 q3,e2,e4; L2 q2,q4,e1,e2,e4; L3 q2,q4,e2,e4; L4 q2,q4,e2,e4; L5 q2,q4,e2,e4; L6 q2,q3,q4,e1,e2,e4,e5; L8 q2,q4,e2,e4; L9 q2,q4,e2,e4; L10 q2,q4,e2,e4; L11 q2,q4,e1,e3,e5; L13 q2,q4,e1,e3,e5; L14 q2,q4,e1,e3,e5; L15 q4,e1,e3,e5; L16 q2,e1,e3,e5; L17 q2,q4,e1,e3,e5; L18 q2,q3,q4,q5,e1,e2,e3,e5; L19 q4,e1,e3,e5; L20 q3,q4,e1,e3; L21 q2,q4,e1,e3,e5; L22 q2,q4,e1,e3,e5
- **science-2** (77): L1 q2,e2,e4; L2 q2,q4,e2,e4; L3 q2,q4,e2,e4; L4 q2,e2,e4; L5 q2,q4,e2,e4; L6 q4,e4; L7 q4,e4; L8 q2,q4,e4; L10 q2,q4,e2,e4; L11 q4,e1,e3,e5; L12 q2,q4,e1,e3,e5; L13 q2,q4,e1,e3,e5; L14 q2,e1,e3,e5; L15 e3,e5; L16 q2,q4,e3,e5; L17 q4,e1,e3,e5; L18 e1,e3,e5; L19 e1,e3,e5; L20 q4,e1,e3,e5; L21 q2,q4,e1,e3,e5; L22 q2,q4,e1,e3,e5
- **science-3** (71): L1 q4,e2,e4; L2 q2,q4,e2,e4,e5; L3 q2,q4,e2,e4; L4 q2,q4,e2,e4; L5 q4,e2; L6 q4,e4; L7 q1,q2,q3,q4,e2,e4; L8 q2,q4,e2,e4; L9 q2,e2,e4; L10 q4,e2,e4; L13 q2,q4,e1,e3,e5; L14 q2,q4,e1,e3,e5; L16 q4,e1,e3,e5; L17 q2,q4,e1,e3,e5; L18 q2,e1,e3,e5; L19 q2,e1,e3,e5; L20 q2,q4,e1,e3,e5; L22 e1,e3,e5

## B. Science: 2 or more giveaway wrong options ("never", "nothing", "no connection"...)

Rewrite the options as real misconceptions.

- **science-1** (12): L7 q5; L15 e4; L17 e2,e4; L18 e6; L19 e2,e4; L20 e2; L21 e4; L22 q1,e2,e4
- **science-2** (17): L14 q5,e6; L15 q5,e4,e6; L16 e2,e6; L17 e4; L18 e6; L19 e2,e4; L20 e2,e6; L22 q5,e2,e4,e6
- **science-3** (19): L3 e3; L6 e3; L10 e1; L11 e2; L13 e2,e6; L16 q5,e4; L17 e2,e4,e6; L18 q5,e2,e4; L19 e6; L20 q1,e2,e6; L22 e4
- **science-4** (21): L1 e3; L7 e5; L9 e3; L10 e5; L12 e6; L14 e6; L16 e6; L17 q1,e2,e4,e6; L19 e4,e6; L20 e2,e4,e6; L21 e4,e6; L22 e2,e4,e6
- **science-5** (19): L12 q5; L13 e6; L14 e4; L16 q5,e6; L17 e6; L19 q1,q3,q5,e4,e6; L20 e2,e4,e6; L21 e2,e4,e6; L22 q3,e4
- **science-6** (20): L3 q3; L10 q3; L11 q5,e4; L15 q5,e6; L16 e4,e6; L17 e2,e4,e6; L18 e2,e4; L19 e4; L20 e6; L21 e2,e6; L22 q3,e4,e6
- **science-7** (25): L12 q1,q3; L14 e4; L15 q1,e6; L16 e2,e4; L17 e4,e6; L18 q1,e2,e4,e6; L19 e2,e4; L20 q1,q3,e2,e4; L21 e4,e6; L22 q1,e2,e4,e6
- **science-8** (25): L6 q3; L9 e3; L11 q1,e4; L12 e4; L13 q5; L14 e6; L15 e4; L16 e6; L17 e2,e4,e6; L18 e2,e4; L19 q1,e2,e4,e6; L20 e2,e4,e6; L21 e2,e4,e6; L22 e6
- **science-9** (18): L11 e6; L13 q5; L15 q5,e4,e6; L17 e4,e6; L18 e2,e4; L19 e4,e6; L20 q5,e2,e4; L21 e2,e4,e6; L22 e4
- **science-10** (22): L12 q5; L15 q1,q3,e2,e6; L16 e6; L17 e2,e6; L18 e4; L19 q3,e2,e6; L20 e2,e4,e6; L21 e2,e4,e6; L22 q3,e2,e4,e6

## C. Science: marking note inside the correct answer ("(or ...)", "(any ...)")

Move alternatives to a marking field.

- **science-1** (14): L1 q3,e4; L4 e2; L5 q4; L6 e4; L8 e4; L9 e2; L10 q2,q4,e2,e4; L12 q4; L14 q2; L15 e1
- **science-2** (14): L2 q2,e2; L4 e2; L5 q4; L6 q4,e4; L7 q4; L8 e4; L10 e2,e4; L12 e5; L13 e1; L14 q2,e5
- **science-3** (19): L3 e4; L4 q4,e4; L5 q4,e2; L6 q4,e4; L8 e4; L9 e2; L10 q4,e4; L11 q1; L13 e5; L15 q5,e7; L16 e1,e3; L18 q2; L20 q4
- **science-4** (12): L1 q4; L2 e4; L3 q4; L5 e4; L6 q4,e4; L9 e4; L10 e4; L11 e1; L16 e1; L19 q2,q5
- **science-5** (4): L12 e1,e5; L19 q2,q4
- **science-6** (8): L12 q2; L13 q2,q4; L15 q4; L16 q2,e5; L18 q2; L22 q2
- **science-7** (9): L11 q2,e5; L14 e3; L15 q2,q4; L16 e1,e5; L18 q4; L19 e5
- **science-8** (3): L11 q4,e5; L13 e1
- **science-9** (1): L20 q2
- **science-10** (7): L4 q3; L5 e4; L13 e3; L14 q2; L18 q3; L22 q2,q4
