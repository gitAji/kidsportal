# Maths audit, Grades 1-10 (src/app/data/db.json)

## Scope and method

- Read: all 10 grades, 220 levels, every lesson and all 2,298 quiz and exam questions, with keys and options.
- Arithmetic: checked by reading; 281 routine calculations and 36 equation roots also re-checked by script (no mismatch in the key).
- Standard: England National Curriculum (Grade N = Year N) and Cambridge Primary / Lower Secondary Maths, from my own knowledge of them (not re-fetched).
- **Not done:** no comparison with Sri Lanka NIE topic lists (none is in the repo and I did not fetch them). Lesson-screen visuals added by app code, the app running in a browser, and teacher-admin/database copies of content were not reviewed.
- Read-only: nothing in the repo was changed.

## Fix these first (all grades)

1. **Wrong or unfair marking**: math-9-level-12 e5, math-9-level-5 e3, math-6-level-15 e5, math-6-level-13 e2, math-10-level-7 e3; two correct options in math-2-level-18 e3, math-3-level-20 e3, math-5-level-12 q3/q5/e4, math-8-level-10 q4.
2. **Stripped symbols**: pound signs gone from math-2-level-19; less/greater-or-equal signs gone from math-7-level-18.
3. **Typed answers**: 750 questions in Grades 4-10 are typed. Outside the AI grader (Daily Challenge, or if the AI call fails) they must match letter for letter. See the lists under each grade.
4. **Guessable tests**: in 364 of 422 multiple-choice questions with a sentence answer (86%), the correct option is the longest one. Children can pass "Why" questions without maths. Distractors like "it has no real purpose" are obviously false.
5. **Theory instead of solving**: 206 "Why" questions; in Grades 7-10, 68 to 90 questions per grade have no number in them.
6. **No pictures**: only 3 of 2,298 questions have an image. Shapes, angles, clocks, charts, graphs, coordinates, nets, circle theorems and histograms are all tested in words.
7. **Structure**: levels 13-22 in most grades read as a second, weaker pass over levels 1-12. Merge the repeats and use the freed slots for the missing topics below.

Recommended order of rebuild: Grade 7, Grade 2, Grade 3, Grade 9, Grades 5, 6, 8, then 4, 10, 1.


---

## Grade 1 (Year 1)

**Priority: Medium.** Keys are correct. Closest of all grades to its year, but thin on actual calculating and missing several Year 1 strands.

**Missing:** Capacity and volume; position and direction with whole/half/quarter turns; days, months and dates (days of week sit in Grade 2 L7); reading and writing number words; counting backwards and across 100; a level of plain + and - calculations within 20 with missing numbers (only bonds and word problems); grouping and arrays; quarter of a quantity.

**Out of level:** Too easy: L8 one-to-one matching is Reception work. Too advanced or untaught: odd/even (L22), 'minutes in half an hour' and giving change (Year 2).

**Repeated levels:** No whole level repeated (L15/L16 money is a fair progression). 8 questions appear twice (practice copied into exam): L1 q3=e4, q6=e6; L2 q6=e1; L6 q5=e1; L7 q6=e2; L13 q6=e1; L15 q3=e1; L2 e4 = L22 q2.

**Practice quality / lessons:** L4, L10, L11, L12, L19 are almost entirely word-only (no number, object or picture to work with), with reading-heavy 'Why...' questions for 6 year olds (e.g. L8 e6). Only L1 has pictures (3 counting images). Shapes, clocks, fractions of shapes and position are all asked with no picture.

### Faulty questions (3 listed; q = practice quiz, e = exam, numbers are stored order)

- **[WORDING]** `math-1-level-14` e2 - Sphere is taught as having "no faces". UK/Cambridge primary treats a sphere as having one curved surface; lesson says the same wrong thing. Fix: Ask "Which shape has one curved surface and no edges or vertices?" and correct the lesson.
    - e2: "Which 3D shape has no faces, edges or vertices at all?" (key: Sphere)
- **[WORDING]** `math-1-level-21` e5 - Back-to-front wording ("the number before a number is 16") is very hard for a 6 year old. Fix: "16 comes just before which number?"
    - e5: "If the number before a number is 16, what is that number?" (key: 17)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-1-level-22` q4 - Odd/even is never taught in any Grade 1 lesson. Fix: Add an odd/even lesson or replace with a taught item.
    - q4: "Is 24 an odd or an even number?" (key: Even)

---

## Grade 2 (Year 2)

**Priority: HIGH.** Largely written one year too high while core Year 2 arithmetic is absent; one whole money level is unreadable.

**Missing:** Two-digit addition and subtraction (the heart of Year 2); number facts to 20 and 100; odd and even; counting in 2s, 3s, 5s and tens from any number; length and height in m/cm; temperature; quarter past; minutes in an hour and hours in a day; lines of symmetry; position, direction and turns; pictograms and block diagrams.

**Out of level:** Year 3 or later: L1 place value to 1,000; L2 three-digit column methods; L3 8 times table; L4 tenths and equivalent fractions; L5 perimeter; L8 degrees, acute/obtuse (Year 4-5); L12 fractions such as 2/3 and 3/5. Too easy: L7 days of the week (Year 1); L20 solid shapes repeats Grade 1.

**Repeated levels:** L14 repeats L3 (3 and 4 times tables); L18 'Introducing halves and quarters' comes after L4 and L12 have already gone further; L21 repeats L13 (mass); L19 overlaps L6 (money).

**Practice quality / lessons:** L7, L8, L15, L20, L21, L22 are mostly definitions or opinions ('Why are tally charts useful?'). No bar chart, tally chart, shape or clock is ever shown. Perimeter, angles and fractions have no diagrams.

### Faulty questions (28 listed; q = practice quiz, e = exam, numbers are stored order)

- **[TWO CORRECT OPTIONS]** `math-2-level-18` e3 - Options "1/2 (one half)" and "1/2" are both correct. Fix: Delete the "1/2" distractor; use 1/4.
    - e3: "What fraction is left if you cut a cake in half and eat one half?" (key: 1/2 (one half))
- **[WORDING]** `math-2-level-19` q2, q4, q5, e1, e2, e3, e4, e5 - Currency symbols have been stripped from the data ("one 5 note and one 2 coin"; answers "7", "2.50", "10.50"). The lesson has the same fault ("A 10 note is worth 1000p (or 10 pounds)"). Fix: Restore the pound signs in lesson, questions, options and keys.
    - q2: "What is the total of one 5 note and one 2 coin?" (key: 7)
    - q4: "What is the total of two 1 coins and one 50p coin?" (key: 2.50)
    - q5: "What is the total of one 10 note and one 5 note?" (key: 15)
    - e1: "What is the total of one 10 note, one 2 coin and one 1 coin?" (key: 13)
    - e2: "You have a 5 note and 3 x 1 coins. How much do you have in total?" (key: 8)
    - e3: "What is the total of two 5 notes and one 50p coin?" (key: 10.50)
    - e4: "If something costs 12 and you pay with a 20 note, how much change do you get?" (key: 8)
    - e5: "What is the total of one 10 note, one 5 note and two 1 coins?" (key: 17)
- **[WORDING]** `math-2-level-18` q4 - "one whole half" is meaningless. Fix: "How many quarters make one half?"
    - q4: "How many quarters make one whole half?" (key: 2)
- **[WORDING]** `math-2-level-4` e2 - Distractor 3/5 is also equivalent to 3/5; only the phrase "in tenths" rules it out. Fix: Replace distractor with 2/10.
    - e2: "What fraction, in tenths, is equivalent to 3/5?" (key: 6/10)
- **[BAD OPTIONS]** `math-2-level-4` q4 - Fraction options (1/2, 2/10, 6/10) for "how many tenths". Fix: Use 1, 5, 100.
    - q4: "How many tenths make one whole?" (key: 10)
- **[BAD OPTIONS]** `math-2-level-12` q2, q4, e3, e5 - Bare fractions (1/2, 3/4) offered as answers to "fraction of an amount". Fix: Use whole-number distractors.
    - q2: "What is 1/2 of 12?" (key: 6)
    - q4: "What is 1/3 of 9?" (key: 3)
    - e3: "What is 2/3 of 9?" (key: 6)
    - e5: "What is 1/4 of 24?" (key: 6)
- **[BAD OPTIONS]** `math-2-level-13` q2, q4, e1, e3 - Options mix g, kg and unitless numbers in ml/gram questions (e.g. "750 g" for millilitres). Fix: Same unit on every option.
    - q2: "How many millilitres are in 1 litre?" (key: 1000)
    - q4: "How many grams is half a kilogram?" (key: 500)
    - e1: "How many millilitres is half a litre?" (key: 500)
    - e3: "How many grams are in 3 kilograms?" (key: 3000)
- **[BAD OPTIONS]** `math-2-level-1` e1 - Only one option is an expression (others are 354, 526, 635), so no place-value thinking is needed. Fix: Options: 700+30+8, 70+30+8, 700+80+3.
    - e1: "Partition 738 into hundreds, tens and ones (e.g. 500 + 20 + 3)." (key: 700 + 30 + 8)
- **[BAD OPTIONS]** `math-2-level-8` q4 - Key "obtuse" is lower case, all distractors capitalised: gives itself away. Fix: Capitalise consistently.
    - q4: "An angle bigger than a right angle but less than a straight line is called an ___ angle. (one word)" (key: obtuse)
- **[BAD OPTIONS]** `math-2-level-21` e5 - A distractor is a true statement copied from another answer. Fix: Write a plainly false distractor.
    - e5: "Why is it useful to have both grams and kilograms as units of weight?" (key: it lets both very light and much heavier objects be measured using a sensibly sized number)
- **[BAD OPTIONS]** `math-2-level-22` q4, e5 - Distractors are whole answers lifted from other questions (e5 includes a true statement about tallies). Fix: Write real distractors.
    - q4: "What do you do once all the tallies are recorded?" (key: count them up to find the total for each category)
    - e5: "Why might a tally chart be a useful first step before making a bar chart from the same data?" (key: the tally chart's totals for each category can be used directly to decide the height of each bar)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-2-level-8` e1, e4 - 180 degrees and "right angles in a full turn" are not in the lesson (and degrees are Year 5). Fix: Remove or move up.
    - e1: "How many degrees are in a straight line?" (key: 180)
    - e4: "How many right angles make a full turn?" (key: 4)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-2-level-21` q4 - Tests memory of "according to the lesson", not measurement. Fix: "Which is the best estimate for the mass of an apple?"
    - q4: "About how much does an apple weigh, in grams, according to the lesson?" (key: about 150 g)

---

## Grade 3 (Year 3)

**Priority: HIGH.** Calculation keys are all correct, but much of it is Year 4, two strands are missing altogether and the data/area levels are badly written.

**Missing:** Division (2-digit by 1-digit, remainders); length (mm, cm, m) and mass; telling analogue time to the minute; angles, turns and right angles; horizontal, vertical, parallel and perpendicular lines; 3D shapes; fractions of a set and comparing unit fractions; counting in 4s, 8s, 50s and 100s; estimating and checking with the inverse.

**Out of level:** Year 4: L1 to 10,000; L2 negatives; L3 up to 12x12; L4 hundredths; L5 and L20 area; L8 coordinates; L9 discrete/continuous data; L22 Roman numerals beyond the clock (I to XII). L20 (counting squares) comes after L5 has taught length x width.

**Repeated levels:** L19 repeats L13 (24-hour clock, 3 identical questions); L21 has the same name and topic as L10; L15 repeats L5 perimeter; L20 repeats L5 area.

**Practice quality / lessons:** L9, L16, L20, L22 are mostly definitions. L16 'Bar Charts & Pictograms' shows no chart or pictogram. L17 asks 'What are equivalent fractions?' style items alongside good ones.

### Faulty questions (27 listed; q = practice quiz, e = exam, numbers are stored order)

- **[TWO CORRECT OPTIONS]** `math-3-level-20` e3 - The distractor "It builds a concrete understanding of what area actually represents..." is also correct (it is the key to e6). Fix: Delete the question; ask for an area count from a picture.
    - e3: "Why is counting squares considered a good first way to learn about area, before learning length x width?" (key: it directly shows what area means (covered space) in a visual, hands-on way before introducing a formula)
- **[WORDING]** `math-3-level-21` e3 - Teaches "solve the first calculation in order" as a method, and tests no calculation. Fix: Replace with a real 2-3 step problem.
    - e3: "What is the first step you should do in a multi-step problem?" (key: Solve the first calculation in order)
- **[BAD OPTIONS]** `math-3-level-20` q2, q4, e1 - Options are recycled answers ("20 square units" as a unit name; "By counting how many whole squares it covers" as an area). Fix: Rewrite options.
    - q2: "What are the units used for area called?" (key: square units)
    - q4: "What does this counting method help build understanding of, before learning formulas?" (key: area)
    - e1: "If a rectangle covers 4 rows of 5 squares each, what is its total area?" (key: 20 square units)
- **[BAD OPTIONS]** `math-3-level-16` q2, q4, e1, e3 - Recycled sentences as options ("A bar chart" as the thing to check). Fix: Rewrite; better, show a chart and ask for values.
    - q2: "What should you check to read the exact value of a bar?" (key: the scale on the axis)
    - q4: "If one bar is taller than another, what does that tell you?" (key: that category has a bigger amount/value)
    - e1: "What is the main visual element used in a bar chart to show data?" (key: bars (rectangles))
    - e3: "What must you know to correctly read how many each pictogram symbol represents?" (key: the key (legend))
- **[BAD OPTIONS]** `math-3-level-9` q2, q4, e2, e4 - "Discrete or continuous?" offers "line graph", "Bar chart", "Number of pupils in a class" as options; e2 does not even offer "discrete". Fix: Two options only: discrete / continuous.
    - q2: "Is the number of cars in a car park discrete or continuous data? (one word)" (key: discrete)
    - q4: "Which type of chart best shows how temperature changes continuously over a day: bar chart or line graph?" (key: line graph)
    - e2: "Is a person's height discrete or continuous data? (one word)" (key: continuous)
    - e4: "Is the number of goals scored in a match discrete or continuous? (one word)" (key: discrete)
- **[BAD OPTIONS]** `math-3-level-13` e5 - The question contains the answer ("12:00 midday ... => 12:00"). Fix: "What is quarter past midday in 24-hour time?" (12:15).
    - e5: "What is 12:00 midday in 24-hour time?" (key: 12:00)
- **[BAD OPTIONS]** `math-3-level-2` q2, e4 - Options mix plain numbers and degrees C. Fix: Make units consistent.
    - q2: "What number is 4 less than 0?" (key: -4)
    - e4: "What number is 7 less than -1?" (key: -8)
- **[BAD OPTIONS]** `math-3-level-8` q4 - Coordinate pairs offered for "how many units up". Fix: Options 2, 6, 8, 4.
    - q4: "A point is at (2,6). How many units up from the x-axis is it?" (key: 6)
- **[BAD OPTIONS]** `math-3-level-10` q3, e3 - A money option (£5) in an apples / seats question. Fix: Numeric distractors from likely errors.
    - q3: "A shop had 120 apples. It sold 45 in the morning and 38 in the afternoon. How many apples are left?" (key: 37)
    - e3: "A cinema has 8 rows with 14 seats each. 63 seats are taken. How many seats are empty?" (key: 49)
- **[BAD OPTIONS]** `math-3-level-18` q2 - "1.5 litres" offered as a unit. Fix: Offer litres, ml, grams, metres.
    - q2: "What unit is used to measure smaller amounts of liquid?" (key: millilitres (ml))
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-3-level-21` q1, q2 - Refer to "the delivery" and "the example", which are only in the lesson; questions are shuffled and shown on their own. Fix: State the whole problem in the question.
    - q1: "A shop has 48 apples, sells 15, then sells 12 more. How many are left after both sales (before the delivery)?" (key: 21)
    - q2: "In the example, what is the final answer after all three steps?" (key: 41)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-3-level-7` e4 - Months in a year are not taught in the lesson. Fix: Add to lesson.
    - e4: "How many months are in 2 years?" (key: 24)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-3-level-8` q3, e1, e5 - Symmetry of rectangle, triangle and circle is not taught (lesson covers only the square). Fix: Extend the lesson with diagrams.
    - q3: "How many lines of symmetry does a rectangle (non-square) have?" (key: 2)
    - e1: "How many lines of symmetry does an equilateral triangle have?" (key: 3)
    - e5: "How many lines of symmetry does a circle have?" (key: Infinite)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-3-level-22` e4 - "according to the lesson" recall. Fix: Show a clock face with Roman numerals and ask the time.
    - e4: "Where can Roman numerals still commonly be seen today, according to the lesson?" (key: On clocks (and in some book chapters))

---

## Grade 4 (Year 4)

**Priority: Medium-high.** Arithmetic keys verified correct. Much is Year 5-6, and typed answers are fragile.

**Missing:** Counting in 6s, 7s, 9s, 25s and 1,000s and times-table recall as a Year 4 level; factor pairs; unit conversions (km/m, hours/minutes, kg/g); equivalent fractions; comparing acute and obtuse angles; completing a symmetric figure; bar charts; area of rectilinear shapes.

**Out of level:** Year 5-6: L1 to 1,000,000; L3 2-digit x 2-digit; L4 different denominators; L5 percentages; L6 volume; L7 and L13 angle sums; L8 reflections into negative coordinates.

**Repeated levels:** L17 repeats L4 (same-denominator fractions, q4=q2 of L4); L22 repeats L8 translation; L21 repeats L8/Grade 3 coordinates; L15 repeats L6 area; L14, L19, L20 are three decimal levels after L5; L2 repeats Grade 3 Roman numerals; angle-sum questions repeated in L7 and L13.

**Practice quality / lessons:** Second half (L13-L22) is noticeably easier and more wordy than the first; L18 and L22 test almost no doing. No shapes, grids, line graphs or symmetry pictures.

### Faulty questions (13 listed; q = practice quiz, e = exam, numbers are stored order)

- **[WORDING]** `math-4-level-18` q4 - Garbled ("What is a shape with no lines of symmetry at all an example of?"). Fix: "Which shape has no lines of symmetry?" with pictures.
    - q4: "What is a shape with no lines of symmetry at all an example of?" (key: a scalene triangle (or an irregular shape))
- **[WORDING]** `math-4-level-20` q1, q3, e1 - Uses dollars and cents; the rest of the course uses pounds and pence. Fix: Use one currency.
    - q1: "In $3.45, what do the digits after the decimal point represent?" (key: Cents)
    - q3: "How many decimal digits are typically used to represent cents in money?" (key: 2)
    - e1: "What is $5.00 plus $2.75?" (key: $7.75)
- **[BAD OPTIONS]** `math-4-level-14` e2 - Option "0.50 is wrong" is nonsense, and 0.50 is in fact correct. Fix: Options 0.5, 0.05, 5.0, 0.005.
    - e2: "What is 50/100 written as a decimal?" (key: 0.5)
- **[TYPED ANSWER CANNOT MATCH]** `math-4-level-4` q4, e4 - Typed answer must be the unsimplified 3/6 or 2/4; a child typing 1/2 is marked wrong when the AI grader is not running. Fix: Accept equivalents.
    - q4: "What is 5/6 - 2/6?" (key: 3/6)
    - e4: "What is 3/4 - 1/4?" (key: 2/4)
- **[TYPED ANSWER CANNOT MATCH]** `math-4-level-17` e5 - Typed key is "2/12 (or 1/6)". Fix: Store accepted answers as a list.
    - e5: "What is 7/12 - 5/12?" (key: 2/12 (or 1/6))
- **[TYPED ANSWER CANNOT MATCH]** `math-4-level-18` e5 - Typed key "the letter A (or M, T, U, V, W, Y)". Fix: Multiple choice.
    - e5: "What letter of the alphabet is a good example of a shape with exactly one line of symmetry (vertical)?" (key: the letter A (or M, T, U, V, W, Y))
- **[TYPED ANSWER CANNOT MATCH]** `math-4-level-1` q2, q4, e1, e3 - Typed keys have no commas (466789, 900000, 1000500, 3500000); "900,000" fails the exact-match fallback although the lesson writes numbers with commas. Fix: Ignore commas and spaces when comparing numbers.
    - q2: "What is 10,000 more than 456,789?" (key: 466789)
    - q4: "What is 100,000 less than 1,000,000?" (key: 900000)
    - e1: "What is 1,000 more than 999,500?" (key: 1000500)
    - e3: "Round 3,482,650 to the nearest hundred thousand." (key: 3500000)

**Also faulty - typed answer of 4+ words (13 questions).** The child must type a sentence or phrase; the Daily Challenge and the fallback when the AI grader fails compare it letter for letter. Fix: make them multiple choice or replace with a calculation.
- `math-4-level-15`: q4 "What units is area typically measured in?"
- `math-4-level-16`: q2 "Give an example of a situation where a negative number is used, besides temperature."; q4 "What does a temperature of -5 degrees mean?"
- `math-4-level-18`: q4 "What is a shape with no lines of symmetry at all an example of?"; e5 "What letter of the alphabet is a good example of a shape with exactly one line of symmetry (vertical)?"
- `math-4-level-19`: q4 "What digit do you check to decide whether to round up or down?"
- `math-4-level-20`: q2 "In 2.5 metres, what does the .5 represent?"; q4 "What do decimal digits in a measurement, like 2.5 m, show?"
- `math-4-level-21`: q2 "What does the y-value in a coordinate show?"; e3 "Why is the origin written as (0, 0)?"
- `math-4-level-22`: e1 "If a triangle is translated 4 right and 1 down, what happens to each of its three corners?"; e3 "Why does a translated shape look identical to the original, just in a different position?"; e5 "Why might translating every point of a shape by the exact same amount be important for keeping the shape's form unchanged?"

---

## Grade 5 (Year 5)

**Priority: High.** Three marking errors in one level. In effect a Year 6 course with several Year 5 topics missing.

**Missing:** Square and cube numbers; adding and subtracting fractions with different denominators; mixed numbers and improper fractions; decimals to thousandths, rounding and calculating with decimals; negative numbers; division with remainders; measuring and drawing angles, reflex angles; reflection and translation; line graphs and timetables; regular and irregular polygons.

**Out of level:** Year 6+: L1 to 10,000,000; L4 and L14 ratio; L5 algebra; L9 pie charts and mean; L18 four quadrants. Year 7-8: L7 semicircle area with pi; L12 dividing a fraction by a fraction. Module names are wrong ('GCSE Foundations', 'Probability' for a grade with neither).

**Repeated levels:** Volume: L13 and L20 (same topic and name). Mean: L9, L16, L21. Ratio: L4 and L14. Fractions/decimals/percentages: L3, L19, partly L17. L22 repeats L5.

**Practice quality / lessons:** L1-L12 are solid. L14-L22 lean on definitions ('What is a formula?', 'What does volume measure?'). No pie chart, shape or graph is drawn.

### Faulty questions (8 listed; q = practice quiz, e = exam, numbers are stored order)

- **[TWO CORRECT OPTIONS]** `math-5-level-12` q3, q5 - Options 1/2 and 6/12 are both correct. Fix: Replace 6/12 with 6/7 (or ask "in simplest form" and say so).
    - q3: "What is 2/3 x 3/4?" (key: 1/2)
    - q5: "What is 3/4 x 2/3?" (key: 1/2)
- **[TWO CORRECT OPTIONS]** `math-5-level-12` e4 - Options 2/5 and 6/15 are both correct. Fix: Replace 6/15 with 5/15.
    - e4: "What is 3/5 x 2/3?" (key: 2/5)
- **[WORDING]** `math-5-level-11` q4 - "List all factors of 10 and give the largest" - the largest factor is always the number itself. Fix: "How many factors does 10 have?"
    - q4: "List all factors of 10 and give the largest one." (key: 10)
- **[BAD OPTIONS]** `math-5-level-12` q1 - Two distractors (2/6 and 1/3) are the same number. Fix: Use 2/5.
    - q1: "What is 1/2 x 1/3?" (key: 1/6)
- **[BAD OPTIONS]** `math-5-level-3` e3 - Two distractors (0.7 and 7/10) are the same number. Fix: Use 0.705 or 72%.
    - e3: "Which of these is the largest: 3/4, 0.7, 65%, or 7/10?" (key: 3/4)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-5-level-11` e1, e5 - Lowest common multiple is not taught in the lesson. Fix: Add it to the lesson.
    - e1: "What is the smallest common multiple of 3 and 4?" (key: 12)
    - e5: "What is the smallest common multiple of 2 and 5?" (key: 10)

**Also faulty - typed answer of 4+ words (7 questions).** The child must type a sentence or phrase; the Daily Challenge and the fallback when the AI grader fails compare it letter for letter. Fix: make them multiple choice or replace with a calculation.
- `math-5-level-14`: q4 "What does a ratio compare?"
- `math-5-level-18`: e3 "What does the y value in a coordinate (x, y) tell you?"
- `math-5-level-20`: q2 "What is the formula for the volume of a cube or cuboid?"; e5 "Why might knowing a box's volume be useful before shipping it?"
- `math-5-level-21`: q4 "What is the first step in finding a mean?"; e5 "Why might a teacher calculate the mean test score of a class?"
- `math-5-level-22`: q2 "What does the formula P = 4s calculate?"

---

## Grade 6 (Year 6)

**Priority: High.** Two wrong keys. No long multiplication or long division anywhere; many levels are second copies.

**Missing:** Long multiplication and long division (4-digit by 2-digit); multiplying and dividing fractions and decimals; unit conversion; factors, multiples and primes; coordinates, translation and reflection; line graphs; converting mixed numbers.

**Out of level:** KS3 (acceptable only if following Cambridge Lower Secondary): constructions and loci, circle area and circumference, combined probability, nth term, equations with x on both sides. L17 (one-step equations) comes after L9's harder equations.

**Repeated levels:** Negative numbers: L1, L11, L22. Expressions: L2 and L14. Equations: L9 and L17. Volume of cuboids: L10 and L18 (also Grade 5 twice, Grade 4). Ratio: L4 and L20. Probability: L7 and L21. Percentages: L3 and L12. Pie charts again from Grade 5.

**Practice quality / lessons:** L13 constructions is recall of tool names - no construction is done. L19 nets and L16 pie charts show nothing. L14-L22 carry many 'Why...' items.

### Faulty questions (15 listed; q = practice quiz, e = exam, numbers are stored order)

- **[WRONG / IMPOSSIBLE KEY]** `math-6-level-15` e5 - Asks for 1 decimal place but the key is 18.84 (2 d.p.). A child answering 18.8 is wrong against the key. Fix: Key 18.8.
    - e5: "What is the circumference of a circle with radius 3 cm? (use pi = 3.14, give to 1 decimal place)" (key: 18.84)
- **[WRONG / IMPOSSIBLE KEY]** `math-6-level-13` e2 - The locus equidistant from two points is the perpendicular bisector; key only says "A straight line" (any line). Fix: Key and options: perpendicular bisector / angle bisector / circle / parallel line.
    - e2: "The locus of points equidistant from two fixed points forms what?" (key: A straight line)
- **[WORDING]** `math-6-level-13` q5 - Garbled ("the exact midpoint construction of a line called"). Fix: "What is the line that cuts another line in half at 90 degrees called?"
    - q5: "What do we call the exact midpoint construction of a line called?" (key: Perpendicular bisector)
- **[WORDING]** `math-6-level-13` e6 - Points "within 4 cm" form the filled circle (region), not a circle. Fix: "A circle and everything inside it".
    - e6: "What shape is formed by the locus of points within 4 cm of a point?" (key: A circle)
- **[WORDING]** `math-6-level-16` e2 - "roughly" 120 degrees: it is exactly 120. Fix: Delete "roughly".
    - e2: "If a category makes up 1/3 of the data, roughly how many degrees is its slice?" (key: 120 degrees)
- **[WORDING]** `math-6-level-22` e4 - Circular answer ("by the rules of signed numbers") teaches nothing. Fix: Replace with a calculation in context.
    - e4: "Why does multiplying a positive and a negative number give a negative result?" (key: Combining a positive and negative quantity in multiplication consistently produces a negative outcome, by the rules of signed numbers)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-6-level-1` e4, e6 - Multiplying negatives and rounding are not in the lesson. Fix: Extend the lesson.
    - e4: "What is (-4) x 3?" (key: -12)
    - e6: "Round 748,362 to the nearest 10,000." (key: 750,000)
- **[TYPED ANSWER CANNOT MATCH]** `math-6-level-17` q2, q4, e1, e3, e5 - Typed key is "x = 7" style (bare "7" fails the fallback), while level 9 expects just "7". Fix: Accept both.
    - q2: "Solve x + 5 = 12." (key: x = 7)
    - q4: "Solve 2x + 3 = 11." (key: x = 4)
    - e1: "Solve x - 4 = 9." (key: x = 13)
    - e3: "Solve 4x + 1 = 21." (key: x = 5)
    - e5: "Solve x/3 = 6." (key: x = 18)
- **[TYPED ANSWER CANNOT MATCH]** `math-6-level-21` e1, e3 - Typed key includes the working, e.g. "1/4 (1/2 x 1/2)". Fix: Key = the number only.
    - e1: "What is the combined probability of flipping heads AND flipping heads again on a second coin flip?" (key: 1/4 (1/2 x 1/2))
    - e3: "What is the combined probability of rolling an even number AND rolling a number greater than 4 on two separate dice rolls?" (key: 1/2 x 1/3 = 1/6)

**Also faulty - typed answer of 4+ words (5 questions).** The child must type a sentence or phrase; the Daily Challenge and the fallback when the AI grader fails compare it letter for letter. Fix: make them multiple choice or replace with a calculation.
- `math-6-level-15`: q2 "What is the formula for a circle's circumference using diameter?"
- `math-6-level-18`: q2 "What is the formula for the volume of a cuboid?"; q4 "What units is volume typically measured in?"
- `math-6-level-21`: q2 "How do you find the combined probability of two independent events both happening?"; e5 "Why does multiplying two fractions, like 1/2 x 1/6, give a smaller number than either fraction alone?"

---

## Grade 7 (Year 7)

**Priority: HIGHEST.** Nine of the 22 levels are repeats and the Year 7 number curriculum is not there at all.

**Missing:** Fractions, decimals and percentages (no level at all); order of operations; primes, HCF and LCM; rounding and significant figures; area, perimeter, volume and surface area; angle facts, parallel lines and polygons; averages and charts (scatter only); substitution and unit conversion.

**Out of level:** Year 9-10: L13 quadratics by factorising. Year 8-9: inverse proportion, congruence/similarity, combined probability. L15 'Probability basics' comes after L6 combined events.

**Repeated levels:** L16=L1 standard form; L20=L2 factorising; L11=L3 proportion; L21=L5 scatter graphs; L15=L6 probability; L14=L7 linear graphs; L18=L9 inequalities; L19=L10 compound measures; L22=L12 congruence and similarity.

**Practice quality / lessons:** L21 (11/11) and L22 (11/11) contain not one question with a number - all description, much of it typed sentences. No scatter graph, grid or shape is ever shown.

### Faulty questions (10 listed; q = practice quiz, e = exam, numbers are stored order)

- **[WORDING]** `math-7-level-18` q5 - The symbol was stripped: question reads "the symbol (less-than-or-equal-to)" and names its own answer. The lesson has lost both symbols too. Fix: Restore the symbols in lesson and questions.
    - q5: "What does the symbol (less-than-or-equal-to) mean?" (key: Less than or equal to)
- **[WORDING]** `math-7-level-2` e4 - Says "Factorise" but other options are also valid (partial) factorisations: 3(3x^2+2x), x(9x+6). Fix: "Factorise fully".
    - e4: "Factorise 9x^2 + 6x." (key: 3x(3x + 2))
- **[WORDING]** `math-7-level-13` q1, q3, e2, e4 - "Factorise x^2+7x+12 = 0. What are the two brackets?" mixes factorising an expression with solving an equation. Fix: "Factorise x^2+7x+12".
    - q1: "Factorise x^2 + 7x + 12 = 0. What are the two brackets?" (key: (x + 3)(x + 4))
    - q3: "Factorise x^2 - 5x + 6 = 0. What are the two brackets?" (key: (x - 2)(x - 3))
    - e2: "Factorise x^2 + 3x - 10 = 0. What are the two brackets?" (key: (x + 5)(x - 2))
    - e4: "Factorise x^2 - x - 6 = 0. What are the two brackets?" (key: (x - 3)(x + 2))
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-7-level-6` e3 - Assumes knowledge of a 52-card deck (13 hearts), not taught. Fix: State the numbers in the question.
    - e3: "A card is drawn from a standard 52-card deck, replaced, then another is drawn. What is the probability both are hearts, as a fraction?" (key: 1/16)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-7-level-21` e1 - "as mentioned in the lesson" recall. Fix: Show a scatter graph.
    - e1: "Why might height and shoe size show positive correlation, as mentioned in the lesson?" (key: as a person's height increases, their shoe size also tends to increase, so both variables tend to rise together)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-7-level-22` q5 - Recall of the lesson example. Fix: Give two shapes with side lengths to classify.
    - q5: "What example is given in the lesson of similar (but not congruent) shapes?" (key: A photo enlarged to a bigger size, compared to the original)
- **[TYPED ANSWER CANNOT MATCH]** `math-7-level-15` e1 - Typed key "1/2 (3/6)". Fix: Key 1/2, accept 3/6 and 0.5.
    - e1: "What is the probability of rolling an even number on a fair six-sided dice?" (key: 1/2 (3/6))

**Also faulty - typed answer of 4+ words (17 questions).** The child must type a sentence or phrase; the Daily Challenge and the fallback when the AI grader fails compare it letter for letter. Fix: make them multiple choice or replace with a calculation.
- `math-7-level-15`: q2 "What does a probability of 1 mean?"; q4 "How do you calculate a simple probability?"
- `math-7-level-16`: q4 "What does a positive power of 10 in standard form indicate about the number?"
- `math-7-level-18`: e3 "Solve 3x + 1 is less than or equal to 16."; e5 "Solve x divided by 2 is greater than or equal to 6."
- `math-7-level-19`: q2 "What is the formula for speed?"; q4 "What is the formula for density?"
- `math-7-level-21`: q2 "What does a scatter graph help show, between two variables?"; q4 "What does negative correlation mean?"; e1 "Why might height and shoe size show positive correlation, as mentioned in the lesson?"; e3 "Why might the outdoor temperature and the amount of hot chocolate sold show negative correlation?"; e5 "Why might a scatter graph showing points scattered randomly, with no clear pattern, indicate 'no correlation'?"
- `math-7-level-22`: q2 "What does it mean for two shapes to be similar?"; q4 "In similar shapes, what must be true about their corresponding sides?"; e1 "Why can an enlarged photo be similar to, but not congruent with, the original photo?"; e3 "Why are two congruent shapes always also similar, but two similar shapes are not always congruent?"; e5 "If two triangles have all equal angles but one triangle's sides are twice as long as the other's, are the triangles congruent or similar?"

---

## Grade 8 (Year 8)

**Priority: High.** Arithmetic correct, but this is GCSE Higher (Year 10-11) content labelled Year 8, with KS3 topics missing.

**Missing:** Fractions and percentages (increase, decrease, reverse); ratio sharing; area and volume of prisms and cylinders; angles in parallel lines and polygons; straight-line graphs; sequences; averages (including grouped data); transformations; index laws; significant figures.

**Out of level:** GCSE Higher: surds, quadratics, algebraic fractions, circle theorems, trigonometric graphs, histograms with frequency density, stratified sampling.

**Repeated levels:** Simultaneous equations three times (L3, L14, L20); trigonometry L4 and L18; vectors L9 and L15; brackets L2 and L17; standard form L1 and L22 (also Grade 7 twice); L19 repeats Grade 7 proportion; L21 repeats Grade 6 circles.

**Practice quality / lessons:** L18 has no calculation at all (11/11 names and 'Why') despite being trigonometry; L20 'solving graphically' plots nothing; L13 histograms shows none. Trig levels never ask a child to find an angle.

### Faulty questions (11 listed; q = practice quiz, e = exam, numbers are stored order)

- **[TWO CORRECT OPTIONS]** `math-8-level-10` q4 - "Simplify the square root of 32": distractor 2 root 8 has the same value and is partly simplified. Fix: Say "fully simplify".
    - q4: "Simplify the square root of 32." (key: 4√2)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-8-level-22` e4 - "as in the previous question" - questions are shuffled. Fix: Make self-contained.
    - e4: "Why might multiplying the 'A' values sometimes result in needing to adjust the power of 10, as in the previous question?" (key: If the A values multiply to a number of 10 or more, it must be rewritten in proper standard form, adjusting the power accordingly)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-8-level-8` e5 - Cyclic quadrilaterals are not taught in the lesson. Fix: Add to lesson.
    - e5: "A cyclic quadrilateral has opposite angles that always add up to how many degrees?" (key: 180)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-8-level-5` e3 - Sampling bias is not taught in the lesson. Fix: Add to lesson.
    - e3: "A researcher only surveys people leaving a gym about exercise habits. What sampling issue does this best illustrate?" (key: Sampling bias)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-8-level-14` q2 - "mentioned in this lesson" recall. Fix: Give a pair of equations to solve.
    - q2: "What is one method for solving simultaneous equations, mentioned in this lesson?" (key: elimination)
- **[TYPED ANSWER CANNOT MATCH]** `math-8-level-1` q1, q3, e1, e3, e5 - Typed keys contain the root sign; a child is unlikely to be able to type it. Fix: Multiple choice, or accept "6 root 2" / "6sqrt2".
    - q1: "Simplify the square root of 72 to the form a times the square root of b, in simplest form." (key: 6√2)
    - q3: "Simplify the square root of 45." (key: 3√5)
    - e1: "Simplify the square root of 98." (key: 7√2)
    - e3: "Simplify the square root of 20 plus the square root of 45." (key: 5√5)
    - e5: "Simplify the square root of 75." (key: 5√3)
- **[TYPED ANSWER CANNOT MATCH]** `math-8-level-22` e3 - Typed key is a whole sentence of working. Fix: Key "2.5 x 10^5".
    - e3: "What is (5 x 10^2) x (5 x 10^2)?" (key: 2.5 x 10^5 (since 5x5=25=2.5x10, giving 2.5 x 10^(2+2+1)))

**Also faulty - typed answer of 4+ words (17 questions).** The child must type a sentence or phrase; the Daily Challenge and the fallback when the AI grader fails compare it letter for letter. Fix: make them multiple choice or replace with a calculation.
- `math-8-level-7`: q1 "Find the roots of y = x^2 - 9 (where y = 0)."; e1 "Find the roots of y = x^2 - 16."; e5 "Find the roots of y = x^2 - 5x."
- `math-8-level-15`: q4 "How do you add two vectors together?"
- `math-8-level-16`: q4 "What is the first step when extending Pythagoras into 3D?"; e3 "What operation do you perform on (a^2 + b^2 + c^2) to find the final diagonal length?"
- `math-8-level-17`: q2 "What does the acronym FOIL stand for?"; e5 "In (x - 2)(x + 5), what are the two 'Inner' and 'Outer' terms added together before simplifying?"
- `math-8-level-20`: q4 "What does solving graphically give you, alongside algebraic methods?"; e1 "If two lines on a graph are parallel and never cross, what does that tell you about the simultaneous equations?"; e3 "Why might solving simultaneous equations graphically be less precise than solving them algebraically?"; e5 "Why does plotting both equations on the SAME graph, rather than separate graphs, matter for this method?"
- `math-8-level-21`: q2 "What is the formula for the circumference of a circle, using radius?"; e5 "Why is being comfortable rearranging the area formula (A = pi x r2) to solve for r an important problem-solving skill?"
- `math-8-level-22`: q4 "When dividing standard form numbers, what do you do with the powers of 10?"; e3 "What is (5 x 10^2) x (5 x 10^2)?"; e5 "Why are the rules for multiplying and dividing powers of 10 (adding or subtracting the powers) useful shortcuts?"

---

## Grade 9 (Year 9)

**Priority: HIGH.** Two questions that punish correct children, plus heavy repetition. Lessons L1-L10 are the best written in the course (worked examples).

**Missing:** Straight-line graphs; sequences; inequalities; area, volume, arcs and sectors; angles and polygons; right-angled trigonometry and Pythagoras; transformations; similarity; averages; reverse percentages.

**Out of level:** GCSE Higher, late Year 10-11: sine and cosine rules, composite and inverse functions, completing the square, vector proof.

**Repeated levels:** Sine/cosine rule three times (L5, L11, L21); surds L1 and L16; quadratics L2 and L17; circle theorems L4 and L18; histograms L6 and L22 (and Grade 8); function notation L10 and L14; graph transformations L10 and L15; L19 and L20 repeat Grade 8 trig graphs and algebraic fractions.

**Practice quality / lessons:** L11, L15, L21, L22 are recall of rules. L21 'Sine and cosine rules' (11/11) never calculates a side or angle. No histogram, circle diagram or triangle is drawn although L4 and L18 are circle theorems.

### Faulty questions (7 listed; q = practice quiz, e = exam, numbers are stored order)

- **[WRONG / IMPOSSIBLE KEY]** `math-9-level-12` e5 - Asks for TWO values of x where (x+1)^2 - 9 = 0; key is only "2". The answers are 2 and -4, so a correct child is marked wrong. Fix: Key "x = 2 or x = -4" (multiple choice).
    - e5: "For (x + 1)^2 - 9, what are the two values of x when the expression equals 0?" (key: 2)
- **[WRONG / IMPOSSIBLE KEY]** `math-9-level-5` e3 - Unanswerable: "the triangle from the previous question" - the app shuffles exam questions and no lengths are given. Fix: Put 8 km, 5 km and the 90 degree angle in the question.
    - e3: "Using the triangle from the previous question, find the direct distance AC to 2 decimal places (use Pythagoras since angle B = 90 degrees)." (key: 9.43 km)
- **[WORDING]** `math-9-level-1` e1 - "Simplify sqrt(48)": distractor 2sqrt(12) has the same value. Fix: Say "simplify fully".
    - e1: "Simplify sqrt(48)." (key: 4sqrt(3))
- **[WORDING]** `math-9-level-16` q2 - Garbled: "Why or why not (in one word - rational or irrational)?" Fix: "Is root 2 rational or irrational?"
    - q2: "Is the square root of 2 a surd? Why or why not (in one word - rational or irrational)?" (key: irrational)
- **[BAD OPTIONS]** `math-9-level-2` e1 - "(2x+3)(x+1)" and "(x+1)(2x+3)" are the same option twice. Fix: Replace one with (2x+1)(x-3).
    - e1: "Factorise 2x^2 + 7x + 3." (key: (2x + 1)(x + 3))
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-9-level-21` q4 - "according to the lesson" recall. Fix: Give a triangle and ask which rule.
    - q4: "When is the Cosine Rule typically used, according to the lesson?" (key: when you know two sides and the angle between them (or all three sides))
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-9-level-22` q5 - "according to the lesson" recall. Fix: Ask for a frequency from a drawn histogram.
    - q5: "What does a histogram look similar to, according to the lesson?" (key: A bar chart)

**Also faulty - typed answer of 4+ words (20 questions).** The child must type a sentence or phrase; the Daily Challenge and the fallback when the AI grader fails compare it letter for letter. Fix: make them multiple choice or replace with a calculation.
- `math-9-level-13`: q2 "In the formula amount x (1 + rate/100)^n, what does n represent?"
- `math-9-level-15`: q2 "What does y = f(x - a) do to a graph?"; q4 "What does recognising these transformation patterns let you avoid doing?"; e1 "What does y = f(x + a) do to a graph (note the plus sign inside)?"; e3 "If y = f(x) is shifted up by 3, how would you write the new equation?"
- `math-9-level-16`: q4 "What type of factor do you look for to simplify a surd, like in square root of 12 = square root of (4 x 3)?"; e1 "Simplify the square root of 18."; e3 "Simplify the square root of 20."; e5 "Simplify the square root of 50."
- `math-9-level-20`: e3 "Why must you factorise before cancelling, rather than cancelling terms directly from an unfactorised expression?"; e5 "Why is simplifying algebraic fractions a useful skill before solving more complex algebraic equations?"
- `math-9-level-21`: q2 "What is the Sine Rule used to find?"; q4 "When is the Cosine Rule typically used, according to the lesson?"; e1 "Why are SOHCAHTOA's ratios not sufficient for solving a triangle with no right angle?"; e3 "Why might you use the Cosine Rule instead of the Sine Rule if you know all three sides of a triangle but no angles?"; e5 "Why might surveyors or navigators find the Sine and Cosine Rules useful in real-world work?"
- `math-9-level-22`: q2 "Do the bars in a histogram touch each other, or have gaps?"; e1 "Why might ages be grouped into ranges, like 0-9, 10-19, 20-29, for a histogram, rather than shown individually?"; e3 "Why might a histogram with unequal group widths need to use bar AREA, rather than just height, to represent frequency accurately?"; e5 "Why is understanding histograms useful background for later statistics topics, like estimating the mean of grouped data?"

---

## Grade 10 (Year 10)

**Priority: Medium-high.** Calculations checked and correct; content is broadly GCSE/IGCSE Higher with repeats and some A-level material.

**Missing:** Arcs and sectors (missing in every grade); perpendicular lines and equation of a circle; quadratic and geometric sequences (missing in every grade); quadratic inequalities and regions; right-angled and non-right-angled trigonometry practice; surds and indices; probability trees practised beyond the lesson.

**Out of level:** A-level: L18 integration. L14, L17, L20 differentiation is IGCSE/Additional Maths, not England GCSE - label as extension.

**Repeated levels:** L15 repeats L5 (identical name); L16 repeats L1 proof; L9 repeats L7 transformations; L22 repeats L7 iteration; L19 repeats L11 vectors.

**Practice quality / lessons:** L15, L22 (10 of 11 with no number) and much of L16 and L21 are descriptions. L22 'iterative methods' never performs an iteration. L5/L15 never show a graph or box plot.

### Faulty questions (4 listed; q = practice quiz, e = exam, numbers are stored order)

- **[WRONG / IMPOSSIBLE KEY]** `math-10-level-7` e3 - Broken premise: "starting value ... towards a root near x = 3". The only real root is about 2.21; there is none near 3, and "show suitability" from f(2), f(3) is not what is asked. Fix: "f(x) = x^3 - 4x - 2. Work out f(2) and f(3). What does the sign change tell you?"
    - e3: "Show that x = 3 is a suitable starting value to iterate towards a root of x^3 - 4x - 2 = 0 near x = 3, by finding the sign of f(2) and f(3). What is f(3)?" (key: 13)
- **[WORDING]** `math-10-level-9` e1 - "a horizontal translation of 4" does not say which direction. Fix: "4 units to the right and 2 down".
    - e1: "For f(x) = x^2, state the equation of the graph after a horizontal translation of 4 and a vertical translation of -2." (key: y = (x - 4)^2 - 2)
- **[NOT TAUGHT / NOT SELF-CONTAINED]** `math-10-level-14` e4 - Asks what level of study the lesson mentions - not mathematics. Fix: Replace with "Differentiate y = 3x^2".
    - e4: "What level of study does this lesson say differentiation is foundational to?" (key: GCSE/A-level)
- **[TYPED ANSWER CANNOT MATCH]** `math-10-level-21` e1 - Typed key includes the explanation "2x + 3 (apply g first...)". Fix: Key "2x + 3".
    - e1: "If f(x) = x + 3 and g(x) = 2x, what is fg(x)?" (key: 2x + 3 (apply g first to get 2x, then add 3))

**Also faulty - typed answer of 4+ words (24 questions).** The child must type a sentence or phrase; the Daily Challenge and the fallback when the AI grader fails compare it letter for letter. Fix: make them multiple choice or replace with a calculation.
- `math-10-level-5`: q4 "What are the five values shown on a box plot, in order?"
- `math-10-level-9`: q4 "For y = a f(x + b) + c, which transformation should be applied first?"
- `math-10-level-11`: q2 "To show three points are collinear using vectors, what must be true about AB and BC?"
- `math-10-level-15`: q2 "What are 'quartiles'?"; q4 "What do the 'whiskers' of a box plot extend to?"; e5 "What does the interquartile range measure?"
- `math-10-level-16`: q4 "Why is 2n always an even number, for any whole number n?"; e1 "If you wanted to prove something about three consecutive numbers, how would you represent them algebraically?"; e5 "What must a valid algebraic proof show about the statement?"
- `math-10-level-17`: e1 "What is the derivative of y = 5x^3 + 2x^2?"; e5 "A gradient of 0 at a particular x value on a curve often indicates what kind of point?"
- `math-10-level-18`: q2 "What is the rule for integrating x^n (add to the power, then do what)?"
- `math-10-level-19`: q2 "What is the formula for the midpoint M between points A and B, using position vectors?"
- `math-10-level-20`: q2 "What is true about the gradient at a curve's turning point?"; e3 "Once you know the x-value of a turning point, how do you find the corresponding y-value?"; e5 "Why might a business use differentiation to find the maximum point of a profit function?"
- `math-10-level-21`: q2 "In fg(x), which function is applied first?"; e1 "If f(x) = x + 3 and g(x) = 2x, what is fg(x)?"; e3 "Why does finding an inverse function often involve swapping x and y, then rearranging for y?"; e5 "Why must f(f^-1(x)) = x be true for f^-1 to be a genuine inverse of f?"
- `math-10-level-22`: q2 "What does an iterative method do with each answer it calculates?"; e1 "Why is an initial guess needed to start an iterative method?"; e3 "Why does repeating the iterative process multiple times generally improve the accuracy of the approximation?"; e5 "Why are iterative methods particularly useful in computing and engineering, where exact formulas might not exist?"
