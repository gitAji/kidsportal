# Computing audit: Computer Science and Coding, grades 1-10

Standards used: England computing programme of study, Cambridge Primary and Lower Secondary Computing, CSTA K-12.
Source: src/app/data/db.json (read-only). Reference notation: L3 e2 = level 3, exam question 2 (q = practice quiz). Full levelId = subject-grade-level-N.

## 0. Display bugs that break code (P0, fix before any content work)

These are in the app code, so no content edit alone will cure them. They were found by reading the source; the screens were not run.

1. Lessons lose Python characters. splitSentences in src/app/utils/lessonText.js removes every `*`, `#` and `_` before showing a lesson: `__init__` shows as `init`, `n ** 2` as `n  2`, `# comment` as `comment`, `my_dog` as `mydog`. It also trims each line, so indentation is lost. Fix: render fenced code blocks untouched.
2. List answers are mangled or blank. cleanLabel strips a leading `[...]`. coding-9-level-3 e1 and e2 options are cut to fragments (all four e2 choices become variants of ", [3, 4]]"), so e2 cannot be answered properly. Wherever the correct answer is a list, the "correct answer" feedback is blank (list in Appendix 3). Fix: strip only known tags such as [Quiz].
3. Multi-line code collapses. The question heading (src/app/components/learn/AnswerArea.js, QuestionPrompt) has no whitespace-pre-wrap, so 39 multi-line questions in coding 9-10 and computer science 7-8 show as one line. Fix: monospace block with pre-wrap.
4. Code stored with no line breaks in the data, or with a literal "\n" (Appendix 2).

## A. Faults that run across both subjects (fix these first)

1. Recycled wrong options (P1). Wrong options are copied from other questions' correct answers in the same level. Computer science grades 1-3 have 101 / 97 / 94 of these, coding grades 1-3 have 79 / 82 / 76. Children can answer by elimination, and some items get two defensible answers. Every instance is listed in Appendix 1. Fix: write 3 distractors of the same kind and length as the answer.
2. Open "Name one / Give an example" prompts forced into multiple choice (P1). The keyed option reads "(any one)" or "(or similar)" and other options are often also valid. Fix: ask a closed question ("Which of these is a ...?").
3. Typed full-sentence answers in grades 4-10 (P1). About half of the questions expect a child to type a whole sentence that is then AI-marked. Keep typed answers to a word, a number, a line of code or a predicted output.
4. Definitions instead of application (P1). Most exam items ask "why is X useful" with absurd distractors ("has no purpose", "never"), and the correct option is usually the longest. A pupil can pass without tracing or writing anything. Fix: each level needs predict-the-output, find-the-bug, order-the-steps and complete-the-code items.
5. Appended levels 11-22 (P1). In nearly every grade, levels 1-10 form a course ending in "Review", then levels 11-22 repeat it, usually at an easier level. Fix: merge duplicates, move Review to level 22, and use the freed slots for the missing topics.

## B. Computer Science

### Grade 1
Verdict: topics suitable, reading load far too high (long "Why ...?" items for 6-year-olds). Priority P1.
- Duplicates: L1/L17 computer parts; L2/L12/L16/L19 safety and citizenship; L9/L18 internet; L3/L14 mouse; L3/L15 keyboard; L4/L5/L20/L21 algorithms; L8/L22 saving.
- Missing: predicting what a simple program will do, real floor-robot programming and debugging with arrows (L21 is thin), simple data and pictograms.
- Faults:
  - L1 q3 "Name one device, other than a desktop computer, that has a computer inside it." Key is a list of six devices; other options are unrelated answers. Fix: "Which of these has a computer inside? tablet / spoon / book / chair".
  - L1 e4 "Give one example of an everyday object ... that has a tiny computer inside it." Two correct options (the keyed one and "A laptop, tablet, smartphone, ..."). Same fix.
  - L2 q3 "who should you tell?" Options "A trusted adult" and "Ask a trusted adult" are both right. Remove one.
  - L5 e4 "a computer program that is simply a list of instructions followed one after another" keyed "A sequence". A sequence is the order of instructions, not a name for a program. Fix: "What do we call instructions in order?"
  - L5 q4 and e2 offer "Socks", "Move forward" as options to unrelated questions. Replace.
  - L16 lesson says passwords should never be shared "with people outside your family" and e-item keys "Anyone outside your family". Safeguarding wording is wrong: share only with a parent or carer.
  - L16 q2 "Should a password be something easy to guess?" key "no", options "it is hard for others to guess / Anyone outside your family / anything easy to guess". Nonsense. Use yes/no.
  - L17 q1-q3 reuse each other's answers as options (acceptable only for q1-q3 if casing and format are made consistent).

### Grade 2
Verdict: suitable topics, very little program prediction or debugging. Priority P1.
- Duplicates: L1/L17 algorithms; L3/L19 sequence; L6/L12 internet and networks; L8/L21 passwords and safety; L14 painting repeats Grade 1 L7; L18/L22 input devices.
- Missing: predicting program behaviour from blocks, debugging real code, retrieving and organising data.
- Faults:
  - L3 e2 "If you wanted a loop to make a shape bigger ... what would you change?" key "how many times it repeats, or the distance moved". Wrong: more repeats does not enlarge a square. Key: "the distance moved".
  - L3 e1 distractor "Repeat 1 time: ..., forever" is incoherent. Use "Repeat 2 times: ...".
  - L8 q2 "Who should you share your password with?" say "a parent or carer".
  - L11 q2 key "a folder (directory)" and distractor "A directory": two correct answers.
  - L11 q4 key "a photo (or document/song)" and distractor "A photo": two correct answers.

### Grade 3
Verdict: mixed; several KS3 ideas early and several repeats. Priority P1.
- Out of level: IP addresses and client-server detail; variables and selection (L1-L2) appear before loops (L20).
- Duplicates: L5 and L11 both titled "Introduction to Spreadsheets"; L6/L12/L17 networks; L7/L19 searching and evaluating; L8/L21 safety and passwords.
- Missing: decomposition with programs that use input and output, logical reasoning about algorithms, sequence-selection-repetition traced together.
- Faults:
  - L3 q3 "What are 'inputs' to a program ... an example of?" key "Things the program receives or responds to (inputs)". Circular. Fix: "Is a key press an input or an output?"
  - L14 q4 "What four parts does a typical email include, besides the subject line?" key gives only three (greeting, main message, sign-off). Ask for three.
  - L15 e5 "What do you lose access to cloud files without, besides a working device?" garbled. Fix: "Apart from a device, what do you need to open cloud files?"
  - L16 e5 "work that creators have deliberately made available for free use" keyed "Creative Commons (licensed work)". Inaccurate: CC licences carry conditions; work with no restrictions is public domain. L16 also presents US "Fair Use"; England uses "fair dealing".
  - L22 lesson and q-items speak of "three-letter endings" while using jpeg and docx. Say "a few letters".

### Grade 4
Verdict: reasonable core, heavy repetition. Priority P1.
- Duplicates: L7/L13/L17 all titled "Introduction to Databases"; L11/L19 both "Binary Numbers Introduction"; L3/L15 flowcharts; L8/L12 search; L21 repeats Grade 3 L16; L20 repeats app planning.
- Out of level: binary (L11/L19) is Key Stage 3.
- Missing: services on networks, tracing programs that combine sequence, selection and repetition with variables, using logic to find errors in longer algorithms.
- Faults: L22 treats "analogue and digital methods" vaguely; typed definition items dominate (see A3, A4).

### Grade 5
Verdict: solid L1-L10, then repeats. Priority P2.
- Duplicates: L11/L5 internet; L12/L18 scams; L16/L9 footprint; L19 "Introduction to Variables" long after variables were used; L20/L2 procedures; L21/L6 search; L17 repeats Grade 4 simulations.
- Missing: debugging of given programs, spreadsheet modelling, appending and querying data.
- Faults:
  - L15 (barcodes and QR codes) is trivia with little computing value; replace with bits, images or sound.
  - L15 q "What might a QR code store, besides a website link?" keyed "More information than a barcode", which does not answer the question. Key "text or contact details".

### Grade 6
Verdict: good Python start, but code shown is broken. Priority P0.
- Duplicates: L11/L1 computational thinking; L12/L6 data representation (and Grade 5 L8); L13/L2 Python syntax; L17/L7/L8 hardware and software; L21 repeats Grade 4 databases; L22/L9 web.
- Missing: lists, sorting and searching, Boolean logic circuits, sound and image representation in depth.
- Faults:
  - L4 lesson, q3, e1, e3 and L5 e1, e2: compound statements written on one line after ";" (for example `age = 10; if age >= 13: print("Teen"); else: print("Child")`). This is a SyntaxError in Python, so "Child" is wrong (the answer is an error). Fix: show on separate indented lines.
  - L6 lesson "approximately 1,000 bytes make a kilobyte"; Grade 9 L7 uses 1024. Pick one convention (KB = 1000, KiB = 1024).
  - L15 e5 "responsible and ___?" garbled. Rewrite as two clear options.

### Grade 7
Verdict: good early code tracing; duplication later. Priority P2.
- Duplicates: L4/L12/L21 Boolean logic and gates (three times); L5/L17 images and sound; L6/L13 hardware; L7/L22 IP and DNS; L11 repeats Grade 6 L3; L16 repeats Grade 6 L8.
- Missing: searching and sorting (arrives in Grade 8), physical computing, data modelling with spreadsheets, binary arithmetic.
- Faults: none that are factually wrong were found; L15 cryptography is very thin.

### Grade 8
Verdict: strong L1-L9, then repeats and A-level material. Priority P0 (broken code).
- Duplicates: L11/Grade 6 L5 loops and functions; L12/L9 SQL; L13/Grade 7 L7 protocols; L15/L6 LAN and WAN; L17/L4 compression; L22/Grade 6 L16 Git.
- Out of level: L21 normalisation (A level; lesson is two sentences); L20 recursion is beyond KS3. L10 "GCSE Readiness Review" sits mid-course.
- Faults:
  - L2 lesson, q1, q4, e1, e4: nested loops written on one line (`for i in range(2): for j in range(2): print(i, j)`). SyntaxError. Fix: separate indented lines.
  - L21 exam claims normalisation is a core GCSE topic. It is not.
  - L19 q5 "according to the lesson" asks for something the lesson does not say.

### Grade 9
Verdict: GCSE-level core is sound (sorting, searching, binary addition, file size calculations checked correct); levels 11-22 weak. Priority P0 for display bug, otherwise P1.
- Duplicates: L11 flowcharts (far too easy, repeats Grade 4); L12 programming basics (trivial); L14/Grade 7 L21 gates; L17/L6 CPU; L18/L9 cyber; L20/L1 searching; L21/L1 sorting.
- Missing (OCR J277 / AQA): merge and insertion sort traces, file handling, parameters and return values, SQL with AND/OR and ORDER BY, trace tables, character sets, binary shifts, two's complement or signed numbers where claimed, hexadecimal, testing with normal/boundary/erroneous data, defensive design.
- Faults:
  - L2 e1, e2, e5: literal "\n" characters stored in the question text, so code appears on one line with "\n" visible. Store real line breaks and render with pre-wrap.
  - L4 lesson: the column-by-column carry list for 45 + 19 is garbled. Correct columns from the right: 10, 10, 10, 10, 10, 10, then 1, 0 giving 01000000.
  - L12 q4 "Name one programming building block combined with selection ..." nonsensical; L12 e3 is circular.
  - L13 names two's complement but never teaches it.
  - L15 and L22 exam say normalisation and object-oriented programming are GCSE topics. They are A level.
  - L17 e1 "millions of times per second"; modern CPUs run billions of cycles per second.

### Grade 10
Verdict: L1-L9 strong; L10-L22 largely revision, repeats and exam talk. Priority P0.
- Duplicates: L11/L5 architecture; L12/L9/L7 ethics and security; L14/L7 law; L15 repeats Grade 6 abstraction and decomposition; L17/Grade 9 searching and sorting; L18/L6 translators.
- L13, L16, L19, L22 are exam technique with no computing content. L22 "Final Mock Exam Practice" contains no mock questions.
- Missing: arrays and records, file handling, writing pseudocode and trace tables, network layers, storage calculations, two's complement, binary shifts, merge and insertion sort traces, SQL beyond WHERE.
- Faults:
  - L1 e1, e4 and L2 e1: literal "\n" in question text (same fix as Grade 9).
  - L9 lesson and e5: "passwords should also be changed regularly". Out of date; NCSC advises against forced regular expiry. Key "long, unique, use MFA".
  - L7 lesson and e3 imply consent is required for keeping data; consent is one of six lawful bases under UK GDPR.
  - L15 q4 "What earlier topic does this lesson build on, studied in a previous module?" meta question, delete.
  - L12 q5 distractor "Laws that only apply to businesses selling food"; rewrite.
  - L16 e5 "What four exam strategies does this lesson cover together?" and L13, L19, L22 "according to the lesson" items test the lesson's wording, not computing. Replace with mock questions.

## C. Coding

### Grade 1
Verdict: right topics for age 6, but long lessons and recycled options make quizzes unreadable; L11-22 repeat L2-L9 and drift to text too hard for the age. Priority P1.
- Duplicates: L2/L11 sequencing; L4/L12/L17 loops; L9/L13/L18 animation; L5 only debugging level.
- Out of level: L19 quiz game (ask, if/else, score variable, exact string match) is Grade 3-4; long "Why ...?" items in L17-L22 are unreadable for age 6.
- Missing: predict where the character will end up (logical reasoning), more debugging of given arrow programs.
- Faults:
  - L1 e5 "Name one everyday example ... step-by-step directions." and similar "Name one" items: all distractors are sentences from other questions (L1, L5 e5, L8 q4, L9 e5, L10 q4). Fix: closed choice with picture-like options.
  - L19-L22 options are full paragraphs. Cut to under 8 words.

### Grade 2
Verdict: sound core, heavy repetition. Priority P1.
- Duplicates: L1/Grade 1 L2; L3/L4/L5 then Grade 1 L17; L7/L9 motion and story; L12/L17 variables; L13/L18 costumes; L15 timer repeats later in Grade 3 L22.
- Out of level: L15 countdown, L16 two-player, L19 tempo, L20 if-else, L21 broadcast are Grade 3-4 work for age 7.
- Missing: debugging beyond loops, predicting output of short block programs with pictures.
- Faults:
  - L5 lesson "to spin four times ... repeat 4" without saying each turn is 90 degrees; state the turn.
  - L19-L22 exam options are paragraph length; same fix as Grade 1.

### Grade 3
Verdict: best of the lower grades in L1-L10 (real Scratch), L11-L22 duplicate and overreach. Priority P1.
- Duplicates: L11/L18 nested loops (also Grade 2 L4, Grade 4 L3); L12/L17 broadcast (also Grade 2 L21, Grade 4 L2); L9/L13 build a game; L7/L20 variables; L21 quiz game; L22 timer (Grade 2 L15).
- Out of level: L14 cloning, L19 platformer gravity for age 8.
- Missing: repeat-until, decomposing a task before coding, trace-and-predict items with real block sequences.
- Faults:
  - L11 q4 "What is the term for the outer loop's repetitions in a nested loop structure?" key "the outer loop". Meaningless; delete.
  - L14 e5 "What coding concept from Module 5 is closely related ..." refers to a module the child never sees. Ask "Which block works like making 10 clones?".
  - L16 e5 "... earlier-learned elements (from Grade 1 and Grade 2 modules) ..." same fault.

### Grade 4
Verdict: good Scratch content; level 2 and 3 repeat earlier grades; L19 and L22 rightly bridge to Python. Priority P2.
- Duplicates: L1/L2/L3/L4 repeat Grade 2-3 costumes, broadcast, nested loops, if-else; L7/L21 lists; L11/L17 custom blocks (same level twice); L16/Grade 3 L19 platformer; L15/L6 score and lives.
- Missing: repeat-until, clear block-code tracing and find-the-bug items with actual scripts.
- Faults:
  - L14 q5 "What coding topic from Computer Science class do these Scratch blocks mirror?" Grade 4 Computer Science has no Boolean logic. Delete.
  - Typed keys are whole sentences (L4 q4, L5 e5, L9 e5, L19 e3, L22 e1 and others). Change to choice or one-word answers.

### Grade 5
Verdict: L1-L10 coherent; L11-L22 jump into Python and repeat themselves. Priority P0 (broken code), otherwise P1.
- Duplicates: L1/Grade 3 L14 cloning; L2/Grade 4 L11 and L17 custom blocks; L3/Grade 4 L14 Boolean; L6, L20/Grade 4 L7 lists; L7/Grade 4 L12 random; L12/L8 debugging; L13/Grade 3 L21 quiz; L14/L4 algorithms; L11/L15/Grade 4 L19/L22 Scratch-to-Python bridge (four times).
- Missing: Python output and data types/casting before input() comparisons, decomposition into procedures in Python, searching a list.
- Faults:
  - L18 lesson and q3: `if age >= 18: print("Adult") else: print("Minor")` on one line is a SyntaxError; key "Minor" is wrong for the code shown. Fix: four indented lines.
  - L3 e1 "A sprite should jump only when it is NOT touching the ground AND the up arrow is pressed" is backwards game logic (that allows only mid-air jumps). Use "touching ground AND up arrow".

### Grade 6
Verdict: two courses glued together (HTML/CSS L1-L10, Python L11-L22). Priority P1.
- Progression: L1, L7 and L10 lessons say Python comes "next year", but L11 starts it the same year. Fix the wording.
- Duplicates: L8/L13 selection and iteration; L17/Grade 5 L20 lists; L20/Grade 5 L19 while loops; L18/Grade 5 L2 custom blocks.
- Missing: casting is only met in L19 (needed by L12, where typed input cannot be added); JavaScript is not needed, but HTML images and HTML lists are.
- Faults:
  - L13 lesson, q5, e1-e3: `if age >= 18: print("Adult") elif age >= 13: print("Teen") else: print("Child")` on one line is a SyntaxError. Fix: indented block.
  - L12 lesson and q5: "a program that adds two numbers the user types in" without int()/float(); input() returns text, so + joins strings. Add casting here.

### Grade 7
Verdict: the right Python course for age 12, but the code questions are unreadable. Priority P0.
- Duplicates: L11/L4/L5 loops; L12/Grade 6 L17 lists; L14/Grade 6 L22 dictionaries; L13/L10 text game; L19/Grade 6 quiz; L20/Grade 3-5 nested loops.
- Out of level: L22 recursion (A level / late GCSE).
- Missing: string slicing and searching, list methods (append, remove) taught with traces, comparing algorithms.
- Faults:
  - Code stored without any line breaks, so it cannot be run or traced: L1 e3, L2 e1, L3 e1, L3 e3, L4 e1, L5 q3, L5 e1, L5 e3 options, L6 e1, L6 e4. Example L3 e3 `age = 10 if age >= 13: print("Teen") else: print("Not a teen")`. Fix: store real newlines and indentation; render in a monospace pre-wrap block.
  - L3 e2 "Why does the score = 85 example above NOT print 'C'" depends on another question being shown first. Include the code in the question.
  - L5 e5 key "The user must enter/guess is updated to equal 7" is garbled. Use "guess must become 7".

### Grade 8
Verdict: L1-L10 is a good Python course; L11-L22 reteach it. Priority P0 (code formatting), then duplicates.
- Duplicates: L11/L3/Grade 7 L7 functions; L12/L2 dictionaries (also Grade 6 L22, Grade 7 L14); L13/L20/L22 classes; L14/Grade 7 L22 recursion; L15/L8 errors; L16/L22 two text adventures; L17/L7 search; L21/Grade 7 L17 files.
- Out of level: classes and recursion are A level or late GCSE.
- Missing: binary search and sort implemented and traced in code, 2D list indexing, testing with test data tables.
- Faults:
  - Code written on one line, with commas or colons standing in for new lines, invalid Python: L4 e2 `def add_points(): points = 10, return points`; L6 q1, e1, e2, q3; L7 q2; L8 e1. Store as indented blocks.

### Grade 9
Verdict: strong long lessons in L1-L10 (code outputs checked are correct); A-level topics mixed into GCSE; L11-L22 are thinner repeats. Priority P1.
- Duplicates: L12/L1 files; L13/L2 errors; L14/Grade 8 L3, L11 functions; L18/L8 debugging; L21/L1 files and functions; L11 repeats L4-L5 algorithms.
- Out of level for GCSE: L6-L9 object-oriented programming, L17 stacks and queues, L20 linked lists.
- Missing (GCSE): string operations (length, substring, concatenation, casting), constants, records, input validation and authentication, normal/boundary/erroneous test data, trace tables, merge and insertion sort, SQL.
- Faults:
  - L6 e3 class definition and calls crammed into one sentence (`def __init__(self, speed): self.speed = speed`). Show as a code block.
  - L22 lesson and e-items describe an assessed "GCSE programming project". OCR and AQA GCSE Computer Science have no coursework project now. Reword as "a practice project".
  - L4 lesson promises merge sort "later"; no coding level teaches it.

### Grade 9 (additional)
- L8 q4 asks for the built-in that shows all attributes, keyed "vars() (or __dict__)". The lesson teaches `dir()` and `self.__dict__`, never `vars()`. Key `dir()` or teach `vars()`.
- L3 e1, e2 and L4 q2: see section 0 (list options mangled or feedback blank).

### Grade 10
Verdict: rich L1-L10, but much of it is A level, and L11-L22 are thin repeats. Priority P0 (display bugs), otherwise P1.
- Out of level for GCSE: L2 recursion, L4 binary search trees, L5 Big O, L17 inheritance and polymorphism. Label as extension.
- Duplicates: L14/Grade 9 L6 classes (easier); L15/L5 Big O (easier); L12/Grade 9 L4-L5 sorting and searching; L21/Grade 9 L2 and L13 errors; L9, L16 and L19 are three capstone projects; L10 and L13 are both exam preparation, with L10 mid-course.
- Missing (GCSE): arrays and records practice, string slicing with casting, file read/process/write exercises, validation and authentication, test tables with normal/boundary/erroneous data, SQL from a program, trace tables, merge and insertion sort traces as typed steps.
- Faults:
  - Lessons L1, L2, L3, L4, L5, L8, L9, L14, L17 lose `*` or `_` on screen (section 0).
  - L1 q1, e1; L3 e2; L10 e2: list answers blank in feedback (section 0).
  - L22 e5 "before submitting a GCSE programming project": there is no submitted coursework project in OCR or AQA GCSE Computer Science.

## D. Practice and exam quality (measured)

Over 40% of exam items in every grade of both subjects start with "Why" (42-52%). Questions that show any code or block script are 0-7% in computer science and 1-18% in coding (pattern match, approximate). In grades 4-10, 36-48% of all questions are typed, and many model answers exceed 8 words. Target per level: at least half of the items should be trace, predict, debug, order or complete-the-code; at most one "why".

## E. Priority order
1. Section 0 display bugs.
2. Invalid one-line Python (computer science 6 and 8; coding 5, 6, 7, 8).
3. Factual errors listed per grade (grade 2 L3 square, grade 6-10 items).
4. Replace recycled distractors (Appendix 1).
5. Rebuild grade 9-10 computer science L22 mock and exam-talk levels.
6. Merge duplicate levels and add the missing topics.
7. Raise the share of code-tracing and writing items; shorten options for grades 1-3.

## Coverage
Every level of computer science and coding, grades 1-10, was reviewed question by question. Some long lessons in coding grades 4-10 (and grade 9-10 especially) were read in shortened form: opening and, for some, closing text, not the middle. Claims that a lesson omits something were spot-checked by text search only for coding-9 L8. Faults are from reading, not from running the code or the app.

## Appendix 1. Recycled wrong options (every instance, found mechanically)
Format: level, item, question start | wrong option(s) that are another item's correct answer in the same level. A few short values (numbers, keywords) may be legitimate distractors. Fix for all others: replace with a distractor written for that question.

### computerscience-1 (266 options)
- L1 q1 "Which part of a computer shows us pictures and words?" | "The keyboard"
- L1 q3 "Name one device, other than a desktop computer, that ha..." | "The keyboard"; "To show pictures and words"; "Writing, drawing, playing games, listeni..."
- L1 q4 "What do we call the device we click and move to point a..." | "The screen (monitor)"; "To show pictures and words"
- L1 e2 "Which of these is NOT a common part of a computer?" | "A mouse"
- L1 e3 "Name one everyday job people use computers for." | "A mouse"; "To show pictures and words"; "A paintbrush"
- L1 e4 "Give one example of an everyday object, other than a de..." | "A laptop, tablet, smartphone, games cons..."; "To show pictures and words"; "The screen (monitor)"
- L2 q3 "If something online makes you feel worried, who should ..." | "Ask a trusted adult"; "Kind"; "False"
- L2 q4 "What should you always be to other people online, just ..." | "Stop and tell a trusted adult"; "Ask a trusted adult"
- L2 e2 "Name one piece of personal information you should never..." | "Ask a trusted adult"; "False"; "Stop and tell a trusted adult"
- L2 e4 "True or false: everything you read on the internet is a..." | "Stop and tell a trusted adult"; "Kind"
- L3 q2 "Which key do we press to leave a space between words?" | "The enter key"; "The backspace key"
- L3 q3 "What do we call the arrow on the screen that moves when..." | "The backspace key"; "The enter key"; "Double-clicking"
- L3 q4 "Which key deletes the letter just before the cursor?" | "Double-clicking"; "The enter key"; "The space bar"
- L3 e2 "Name the part of a mouse we can turn to move up and dow..." | "Clicking"; "The pointer (or cursor)"; "Double-clicking"
- L3 e3 "Which key on the keyboard starts a new line of writing?" | "The space bar"; "The backspace key"
- L3 e4 "What do we call the tool we hold and slide to move the ..." | "Type letters and numbers"; "The backspace key"; "Double-clicking"
- L4 q3 "Give an everyday example of an algorithm, such as steps..." | "So the instructions are followed correct..."; "A set of step-by-step instructions to co..."; "A set of clear instructions in order"
- L4 q4 "What might happen if the steps of an algorithm are put ..." | "So the instructions are followed correct..."; "A set of clear instructions in order"; "Get two slices of bread"
- L4 e2 "Write the missing first step for this algorithm: 1) ___..." | "Wet hands, add soap, rub hands, rinse, d..."; "So the instructions are followed correct..."; "A set of step-by-step instructions to co..."
- L4 e4 "What do we call instructions written so that a computer..." | "Because computers cannot guess what we m..."; "A set of clear instructions in order"; "Wet hands, add soap, rub hands, rinse, d..."
- L5 q3 "Which should come first when getting dressed: putting o..." | "Move forward"
- L5 q4 "What might happen to a task if its steps are put in the..." | "Socks"; "A sequence"; "Pour cereal into a bowl, then pour milk ..."
- L5 e2 "Put these three steps in the correct sequence for brush..." | "The task would not work correctly (it co..."; "Move forward"; "Socks"
- L6 q3 "Is it normal for people to make mistakes when writing i..." | "Check each step one at a time and compar..."; "A bug"; "Carefully check each step to find where ..."
- L6 q4 "What should you do first when debugging a set of instru..." | "Check each step one at a time and compar..."; "Yes, it is normal, even for expert progr..."; "Finding and fixing a mistake"
- L6 e2 "What is the word for the process of finding and fixing ..." | "Finding and fixing a mistake"; "A bug"
- L6 e4 "Name one good way to test whether a set of instructions..." | "Check each step one at a time and compar..."; "A bug"; "Yes, it is normal, even for expert progr..."
- L7 q1 "What tool would you use to colour in a whole shape at o..." | "The eraser tool"
- L7 q3 "Name one tool commonly found in a digital drawing progr..." | "Save it"; "A colour palette"; "You can undo mistakes easily (or edit/mo..."
- L7 q4 "What is one advantage of digital pictures over paper dr..." | "So you can find and open it again later"; "Save it"; "Mistakes can be undone instead of starti..."
- L7 e2 "What is the name for the group of colours you choose fr..." | "The eraser tool"; "A picture made and stored electronically"; "So you can find and open it again later"
- L7 e3 "Which tool would you use to remove a mistake in a digit..." | "The fill tool"
- L7 e4 "Why is it important to save a digital picture with a fi..." | "Save it"; "The fill tool"; "Pencil/brush, fill, eraser, or shape too..."
- L8 q3 "What key can you press to delete a typing mistake?" | "A word processing program"; "Read it, add more to it, or change/edit ..."
- L8 q4 "Name one way you can change how text looks in a documen..." | "A word processing program"; "Save it"; "Read it, add more to it, or change/edit ..."
- L8 e2 "Why is it a good idea to save your work regularly while..." | "Making it bold, italic, underlined, or c..."; "A word processing program"; "The backspace key"
- L8 e4 "Name one thing you can do to a saved document after ope..." | "Save it"; "A word processing program"; "A file name"
- L9 q3 "What should you do if a website asks for your personal ..." | "A trusted adult"; "A search engine"; "Tell a trusted adult"
- L9 q4 "Who should you have nearby when exploring the internet,..." | "Finding information on the internet"; "A search engine"; "Tell a trusted adult"
- L9 e4 "Why should you only visit websites a trusted adult has ..." | "Asking an adult before using a new websi..."; "Tell a trusted adult"; "A web browser"
- L10 q3 "Name one job where people use technology to help them w..." | "It helps us understand how important and..."; "Computers are hidden inside many everyda..."; "A microwave, digital thermometer, traffi..."
- L10 q4 "What does a traffic light use technology to help decide..." | "It can be found hidden inside many every..."; "To keep track of patient information on ..."; "A microwave, digital thermometer, traffi..."
- L10 e2 "Name one everyday device, other than a computer or lapt..." | "It can be found hidden inside many every..."; "To keep track of patient information on ..."; "A microwave"
- L10 e4 "Why is it useful to notice the different types of techn..." | "A microwave"; "Tools and machines invented to help us d..."; "A microwave, digital thermometer, traffi..."
- L11 q2 "What do you do to an app's icon to open it?" | "Performs a specific job or task"
- L11 q4 "What gesture helps you move between screens or scroll a..." | "swiping (or pinching)"; "Smaller and touchscreen-based"
- L11 e1 "Name one thing an app might help you do, besides drawin..." | "Each app is designed for a different spe..."; "swiping (or pinching)"; "tap it"
- L11 e3 "What gesture is often used to zoom in or out on a table..." | "Performs a specific job or task"; "tap it"; "swipe"
- L11 e5 "Besides tapping, name another way you interact with a t..." | "It helps you use many different devices ..."; "Smaller and touchscreen-based"; "Application"
- L12 q2 "Who should you ask before sharing information online?" | "It builds trust, just like in real life"; "It could be seen by many people"
- L12 q4 "What should your messages online be, just like in real ..." | "Being safe and kind online"; "being a good citizen in real life"
- L12 e1 "What real-life value does digital citizenship compare o..." | "Technology use starts young and safe hab..."; "a trusted adult"; "Considering the consequences of an onlin..."
- L12 e3 "What should you consider before sharing personal inform..." | "Being kind, honest and safe when using t..."; "Technology use starts young and safe hab..."; "It could be seen by many people"
- L12 e5 "What could happen to something you post online, that ma..." | "whether it is safe/appropriate to share,..."; "Being kind, honest and safe when using t..."; "being a good citizen in real life"
- L13 q2 "In the pattern red-blue-red-blue-red, what colour comes..." | "4"
- L13 q4 "What computational thinking skill helps you predict wha..." | "Spotting a repeating sequence or rule"; "circle, square, circle, square (or simil..."; "1, 2, 1, 2, 1, 2"
- L13 e1 "In the pattern 2, 4, 2, 4, 2, what comes next?" | "blue"
- L13 e3 "Why might spotting a pattern help you solve a problem f..." | "Computers and code work by following pat..."; "blue"; "A way of solving problems that computers..."
- L13 e5 "Give an example of a simple pattern using shapes." | "pattern recognition"; "A way of solving problems that computers..."; "Computers and code work by following pat..."
- L14 q2 "What does double-clicking usually do?" | "dragging"; "Double-click it"; "a pointer (cursor)"
- L14 q4 "What do we call holding a mouse button down while movin..." | "Extra options"
- L14 e1 "What device, besides a mouse, also lets you control a p..." | "Double-click it"
- L14 e3 "What is the on-screen symbol that a mouse or trackpad c..." | "Selects something"; "Extra options"
- L14 e5 "What mouse action would you use to select multiple icon..." | "a trackpad"; "a pointer (cursor)"
- L15 q2 "What does the backspace key do?" | "Adds a space"; "It helps you type faster and more accura..."; "shift (held with A)"
- L15 q4 "What does the enter/return key often do?" | "It helps you type faster and more accura..."; "Adds a space"; "Type capital letters"
- L15 e1 "Which key would you press to type a capital letter 'A'?" | "start a new paragraph/line"; "You can find and press keys more quickly..."; "Backspace"
- L15 e3 "What might pressing 'enter' do while typing a long essa..." | "special keys (like spacebar, enter, shif..."; "You can find and press keys more quickly..."; "Backspace"
- L15 e5 "What kind of keys, besides letters and numbers, does a ..." | "You can find and press keys more quickly..."; "starts a new line or confirms an action"; "shift (held with A)"
- L16 q2 "Should a password be something easy to guess, like 'pas..." | "it is hard for others to guess"; "Anyone outside your family"; "anything easy to guess"
- L16 q4 "Why might using a different password for each account b..." | "If one account is hacked, all your accou..."; "no"; "to protect an account from unauthorised ..."
- L16 e1 "What should you avoid using as a password, like your ow..." | "If one account is hacked, all your accou..."; "Anyone outside your family"; "To help keep the child safe and manage t..."
- L16 e3 "What makes a password 'good' according to this lesson?" | "to protect an account from unauthorised ..."; "If one account is hacked, all your accou..."; "Anyone outside your family"
- L16 e5 "What is the main purpose of having a password at all?" | "anything easy to guess"; "Keep it hard to guess, private, and diff..."; "no"
- L17 q1 "What part of a computer do you look at to see things?" | "The mouse"
- L17 q2 "What part of a computer do you use for typing?" | "the mouse"; "the tower (or case)"; "The monitor (screen)"
- L17 q4 "What part of a computer holds the important inside part..." | "Each is suited to a different task - typ..."; "It helps you talk about and use a comput..."; "Understanding the hardware helps you kno..."
- L17 e1 "Which computer part would you use to move a cursor arou..." | "the keyboard"
- L17 e3 "Which part of a computer would you look at to read text..." | "the tower (or case)"; "the keyboard"
- L17 e5 "What might happen if a computer's monitor stopped worki..." | "the keyboard"; "To make the computer portable and conven..."; "the tower (or case)"
- L18 q2 "What does the internet let people do, besides send mess..." | "A giant web of roads connecting houses"; "It shows how information travels between..."; "It instantly connects computers across h..."
- L18 e1 "Why might the internet be described as 'huge', rather t..." | "Information"; "share information (and visit websites)"; "A huge network connecting computers all ..."
- L18 e3 "Why can someone in one country use the internet to visi..." | "Understanding how information travels an..."; "It shows how information travels between..."; "A giant web of roads connecting houses"
- L18 e5 "Why might understanding the internet as a 'network' hel..." | "A huge network connecting computers all ..."; "Information"; "A giant web of roads connecting houses"
- L19 q2 "What should you avoid saying to people online, mentione..." | "Without help, the unkind behaviour might..."; "you might not see the other person's rea..."; "Words typed online can still hurt real p..."
- L19 e1 "Why might it sometimes feel easier to say unkind things..." | "It is a good idea just like it would be ..."; "Tell a trusted adult"; "Kind and polite"
- L19 e3 "Why might a trusted adult be able to help if something ..." | "Words typed online can still hurt real p..."; "Tell a trusted adult"; "it reflects respectful, responsible beha..."
- L19 e5 "Why is treating people with kindness online considered ..." | "Without help, the unkind behaviour might..."; "mean things (or making fun of people)"; "Tell a trusted adult"
- L20 q2 "What might happen if instructions are not clear?" | "Telling someone exactly what to do, step..."; "it helps you discover if any step is mis..."; "following steps out of order can change ..."
- L20 e1 "Why might a recipe with steps in the wrong order lead t..." | "the person following them might get conf..."; "a computer"; "Telling someone exactly what to do, step..."
- L20 e3 "Why might you test your instructions by having a friend..." | "it helps build the same skill of breakin..."; "Clear, step-by-step instructions"; "Computer programs are made of a precise ..."
- L20 e5 "Why might practising giving instructions to a friend he..." | "Without a specific distance or detail, t..."; "following steps out of order can change ..."; "a computer"
- L21 q2 "How might you give instructions to a simple toy robot?" | "It shows that computers and robots don't..."; "The robot has no way to know about the w..."; "it builds an understanding that a sequen..."
- L21 q4 "Name one simple action a toy robot might be instructed ..." | "by pressing buttons or arrows in a certa..."; "It might not do what you expected"; "The robot has no way to know about the w..."
- L21 e1 "Why might a toy robot turn the wrong way if you press t..." | "move forward, turn, or make a sound (any..."; "Follow instructions, like moving or maki..."; "it introduces the basic idea of giving o..."
- L21 e3 "Why might testing a toy robot's instructions help you u..." | "it introduces the basic idea of giving o..."; "by pressing buttons or arrows in a certa..."; "The robot has no way to know about the w..."
- L21 e5 "Why might exploring how a simple toy robot works be a g..." | "it builds an understanding that a sequen..."; "The robot has no way to know about the w..."; "by pressing buttons or arrows in a certa..."
- L22 q4 "What might happen to your work if you forget to save it..." | "So it isn't lost"; "a clear, descriptive name helps you reme..."; "organising files into folders makes it e..."
- L22 e1 "Why might naming a file 'My Birthday Picture' be more h..." | "So it isn't lost"; "It builds independence and good habits f..."; "a clear name"
- L22 e3 "Why might it help to save different school subjects' wo..." | "a clear name"; "So it isn't lost"; "organising and saving project files clea..."
- L22 e5 "Why might this basic skill of saving and organising fil..." | "Unsaved work is often only stored tempor..."; "Saving regularly means less work is lost..."; "Saving it in a place you remember"

### coding-1 (211 options)
- L1 q4 "What do we call the steps a computer follows, written b..." | "Being clear, exact, and in order"
- L1 e5 "Name one everyday example from the lesson where you giv..." | "Giving a computer step-by-step direction..."; "The computer gets confused"; "Because it cannot guess what you mean"
- L2 q4 "Give one example from the lesson of a sequence with ste..." | "A list of steps done in order, one after..."; "The character might do something strange..."; "The result can be wrong or confusing, ev..."
- L2 e5 "What activity did the lesson suggest to practice sequen..." | "Brushing teeth (toothpaste, brush, rinse..."; "A train of connected cars"; "The result can be wrong or confusing, ev..."
- L3 q4 "Name the four directional commands from the lesson." | "Up, up, right"; "A floor-cleaning robot"; "Up"
- L3 e5 "What kind of character was used in the lesson's grid ex..." | "Up, up, right"; "Words that tell a character which way to..."; "The mouse could end up in a completely d..."
- L4 q4 "Name one real-life example of something that repeats, m..." | "To avoid writing the same step over and ..."; "An instruction that repeats a set of ste..."; "A block that wraps around other blocks"
- L4 e5 "What activity did the lesson suggest to help find repea..." | "A block that wraps around other blocks"; "Repeat jump, spin, 3 times"; "Jumping up and down 5 times in a row"
- L5 q4 "What question can help you debug, according to the less..." | "Finding and fixing a mistake"; "Patience and careful thinking"; "It told you to spread peanut butter befo..."
- L5 e5 "Name one activity mixed-up direction example mentioned ..." | "It told you to spread peanut butter befo..."; "Finding and fixing a mistake"; "Take out the bread"
- L6 q4 "What toy were code blocks compared to in the lesson?" | "ScratchJr"
- L6 e5 "What did the lesson ask students to practice with prete..." | "You do not need to remember exact spelli..."; "Say something"; "A colorful puzzle piece that represents ..."
- L7 q4 "What helpful trick did the lesson suggest before snappi..." | "Because moving a character is fun to wat..."; "It moves a character around the screen"; "The character might walk past the goal o..."
- L7 e5 "Why are motion blocks often one of the first blocks new..." | "So the character moves the way we actual..."; "Act out the movements yourself first"; "Snap several "move forward" blocks toget..."
- L8 q4 "Give an example of an event block phrase mentioned in t..." | "That an event (pressing the button) star..."; "Building a block sequence that starts on..."; "Flipping a light switch to turn on a lam..."
- L8 e5 "What activity did the lesson suggest to practice using ..." | "They just sit there and nothing happens"; "Flipping a light switch to turn on a lam..."; "Something that happens, like a tap or cl..."
- L9 q4 "What skill do we use if part of our animation does not ..." | "An event, like a tap"
- L9 e5 "Name one example animation idea mentioned in the lesson..." | "Plan out the animation on paper first"; "A loop that repeats "change costume""; "Use debugging skills to find and fix the..."
- L10 q4 "Name one coding idea you can use in your mini project, ..." | "Debug it: find the mistake and fix it"; "What event starts the code, what sequenc..."; "How to fly a real airplane"
- L10 e5 "Name one example mini project idea given in the lesson." | "Any of: sequencing, loops, events, motio..."; "It lets an action, like flapping wings o..."; "Plan your steps on paper"
- L11 q2 "What everyday activity is sequencing compared to in thi..." | "The task may not complete correctly"; "The character won't end up where you wan..."; "Walk forward, walk forward, stop"
- L11 q4 "What might be used instead of typed code to show a sequ..." | "sequencing"; "Walk forward, walk forward, stop"; "Walk forward, turn left, walk forward"
- L11 e1 "Why is order important when sequencing steps?" | "putting instructions in the correct logi..."; "Walk forward, turn left, walk forward"; "Walk forward, walk forward, stop"
- L11 e3 "What is the general coding term for arranging steps in ..." | "following a recipe"; "The task may not complete correctly"
- L11 e5 "What foundational coding skill does 'sequencing' teach,..." | "wrong order can lead to the wrong result"; "Putting steps in the correct order"; "Walk forward, turn left, walk forward"
- L12 q2 "What block type lets you repeat an action a set number ..." | "Repeats the same action multiple times"; "a loop"
- L12 q4 "In 'repeat 3 times: clap', how many times will the char..." | "A repeat block set to 4"; "a loop"; "The number in the repeat block"
- L12 e1 "What is the main benefit of using loops instead of repe..." | "using a loop"; "You only need to change one number inste..."; "The number in the repeat block"
- L12 e5 "What is the opposite of writing the same instruction re..." | "a repeat block"
- L13 q2 "What visual element shows a character 'saying' somethin..." | "Plan the beginning, middle and end"; "the background"
- L13 q4 "What can you change in an animation, besides characters..." | "It can show a change in location or scen..."; "A movement block"; "a character talking/dialogue"
- L13 e1 "What three story parts should you plan before creating ..." | "A simple animated story"; "a character talking/dialogue"; "It can show a change in location or scen..."
- L13 e3 "What real-world skill does planning an animated story's..." | "It makes it easier to know which blocks ..."; "Combining movement, speech and planning ..."; "a character talking/dialogue"
- L13 e5 "What do speech bubbles in a coding animation typically ..." | "It can show a change in location or scen..."; "Plan the beginning, middle and end"; "a speech bubble"
- L14 q2 "Give an example of a sound a block might play, mentione..." | "audio feedback/atmosphere"
- L14 q4 "What might a 'play sound until done' block wait for, be..." | "Playing a 'ding' sound when a player sco..."; "meow (or pop)"
- L14 e1 "If you wanted your character to make a noise when click..." | "meow (or pop)"; "It makes the project feel more alive and..."; "the sound finishing"
- L14 e3 "Why might a game use different sounds for winning and l..." | "The right sounds enhance the player's ex..."; "'Until done' waits for the sound to fini..."; "Playing a 'ding' sound when a player sco..."
- L14 e5 "What project element, besides movement and costumes, ca..." | "How loud or quiet it is"; "meow (or pop)"; "to give the player clear audio feedback ..."
- L15 q2 "What do we call figuring out the correct sequence of mo..." | "Walls"
- L15 q4 "What might you need to do if a planned path hits a wall..." | "Moves a character step by step towards a..."; "random movement is unlikely to reliably ..."; "pathfinding"
- L15 e1 "Why might a maze need a specific sequence of moves rath..." | "Walls"; "Moves a character step by step towards a..."; "up, up, right, right"
- L15 e3 "What strategy helps you solve a maze if your first atte..." | "up, up, right, right"; "Debugging"; "pathfinding"
- L15 e5 "What two things must a maze-solving program balance: re..." | "up, up, right, right"
- L16 q2 "Give an example message a greeting card might display." | "Background, character, message text, and..."; "to build a fun, personal digital creatio..."; "Your message and visuals"
- L16 q4 "What might you add to a greeting card, besides text and..." | "Background, character, message text, and..."; "It helps you build a fun, personal digit..."; "Happy Birthday! (or similar)"
- L16 e1 "What coding concept would you use to make text appear, ..." | "It helps you build a fun, personal digit..."; "to build a fun, personal digital creatio..."; "To make the card feel more lively and en..."
- L16 e3 "Why might coding a greeting card be a good practice pro..." | "Your message and visuals"; "Combining visuals, text, sound and plann..."; "Background, character, message text, and..."
- L16 e5 "What is the main purpose of coding a greeting card proj..." | "Happy Birthday! (or similar)"; "a sound or animation"; "To make the card feel more lively and en..."
- L17 q2 "What is another word used for a 'repeat' block, mention..." | "easier to read"
- L17 q4 "What do loops help make programs, besides shorter?" | "The same action multiple times"
- L17 e1 "Why does using 'repeat 4 [move forward]' save time comp..." | "Moves the sprite forward 4 times"; "They are used constantly in programming ..."; "a loop"
- L17 e3 "Why might changing the number inside a repeat block (e...." | "The same action multiple times"; "a loop"; "They are used constantly in programming ..."
- L17 e5 "Why might a beginner coder be tempted to copy and paste..." | "Loops clearly show that an action repeat..."; "it achieves the same result with far few..."; "They are used constantly in programming ..."
- L18 q2 "What everyday object is compared to this kind of animat..." | "a loop lets the costume-changing sequenc..."; "Changing costumes quickly, one after ano..."; "Smooth, repeating animations"
- L18 q4 "Give an example of a motion that could be animated this..." | "Smooth, repeating animations"; "It introduces the core idea of combining..."; "both create the illusion of movement by ..."
- L18 e1 "Why is a flipbook a good comparison for how sprite anim..." | "Smooth, repeating animations"; "It introduces the core idea of combining..."; "a flipbook of pictures"
- L18 e3 "Why might a loop be useful for a walking animation that..." | "Changing costumes quickly, one after ano..."; "Even a simple alternation between two di..."; "a flipbook of pictures"
- L18 e5 "Why might an animation look 'jumpy' or unnatural if the..." | "It introduces the core idea of combining..."; "a walking (or flying) motion"; "a loop lets the costume-changing sequenc..."
- L19 q2 "What type of block checks if the answer matches the cor..." | "The 'ask' block"
- L19 q4 "What variable could be used to keep track of how many q..." | "Correct!"
- L19 e1 "Why is the 'ask' block essential for building an intera..." | "It gives the player a clear summary of t..."; "Correct!"; "It lets the program give different feedb..."
- L19 e3 "Why might a score variable need to increase by 1 only w..." | "It gives the player a clear summary of t..."; "it lets the player actively respond by t..."; "a score variable"
- L19 e5 "Why might the exact spelling of a typed answer matter w..." | "it lets the player actively respond by t..."; "a score variable"; "an 'if/else' block"
- L20 q2 "Why might you use a wait block before a character speak..." | "It helps the actions happen in a way tha..."; "Without any pauses, all the actions coul..."; "The idea of controlling exactly when som..."
- L20 q4 "What might happen if you forget to add a wait block bet..." | "Without any pauses, all the actions coul..."; "testing lets you see if the timing actua..."; "It moves to the next block"
- L20 e1 "Why might a 2-second wait make more sense than a 10-sec..." | "a longer wait gives the audience more ti..."; "testing lets you see if the timing actua..."; "It moves to the next block"
- L20 e3 "Why might testing your project with the wait times you ..." | "a longer wait gives the audience more ti..."; "Each wait block pauses between showing e..."; "The idea of controlling exactly when som..."
- L20 e5 "Why might you change a wait time from 1 second to 3 sec..." | "so the action doesn't happen immediately..."; "a shorter wait keeps the story moving at..."; "the actions might happen all at once, to..."
- L21 q2 "What can changing costumes quickly help create for a ch..." | "an event like clicking the green flag ca..."; "Combining visual movement with sound cre..."; "It lets you creatively apply loops, even..."
- L21 q4 "Why might you use more than one character in a dance pa..." | "the appearance of dancing or moving"; "A continuous dancing animation"; "a loop lets you repeat the same instruct..."
- L21 e1 "Why might using a loop to repeat a dance move be more e..." | "Faster costume changes can make the danc..."; "an event like clicking the green flag ca..."; "Music or sound blocks"
- L21 e3 "Why might coordinating multiple characters to start dan..." | "A continuous dancing animation"; "Combining visual movement with sound cre..."; "the appearance of dancing or moving"
- L21 e5 "Why might this dance party project combine several codi..." | "It lets you creatively apply loops, even..."; "A continuous dancing animation"; "a loop lets you repeat the same instruct..."
- L22 q2 "Name one person you might share your coding project wit..." | "Sharing often invites curiosity, and que..."; "Clearly explaining your work shows a dee..."; "What it does and how you made it"
- L22 q4 "Why might explaining your project help YOU, not just th..." | "a family member or classmate (any one)"; "putting your process into words helps re..."; "Sharing often invites curiosity, and que..."
- L22 e1 "Why might explaining HOW you made something help you re..." | "Showing it to someone else"; "a family member or classmate (any one)"; "Sharing often invites curiosity, and que..."
- L22 e3 "Why might sharing your project with someone else give y..." | "it builds confidence and habits of clear..."; "What it does and how you made it"; "Even in professional settings, clearly c..."
- L22 e5 "Why might practising sharing and explaining a simple pr..." | "Sharing often invites curiosity, and que..."; "another person might notice something yo..."; "it helps you remember and better underst..."

### computerscience-2 (262 options)
- L1 q3 "What do we call the special instructions a computer can..." | "Executing (running) the program"
- L1 q4 "Give an example of an algorithm that is NOT a computer ..." | "Code (a program)"; "Executing (running) the program"; "Every program starts as an algorithm, bu..."
- L1 e2 "What word describes a computer carrying out the instruc..." | "An algorithm written in a way a computer..."; "Every program starts as an algorithm, bu..."; "Writing move forward, then turn as block..."
- L1 e4 "Why can a computer not follow a recipe written on a car..." | "Writing move forward, then turn as block..."; "An algorithm written in a way a computer..."; "Every program starts as an algorithm, bu..."
- L2 q3 "What does each block in block-based coding usually repr..." | "Sequence, loops (repetition), or selecti..."; "By dragging and connecting blocks"
- L2 q4 "In what order does a computer follow a stack of blocks?" | "By dragging and connecting blocks"; "One instruction"; "Motion blocks, looks blocks, or sound bl..."
- L2 e2 "Name one category of blocks, such as blocks used for mo..." | "It builds real working programs quickly ..."; "Sequence, loops (repetition), or selecti..."; "Clicking the green flag (event block)"
- L2 e4 "Name one big idea used in both block-based coding and t..." | "To help stop simple mistakes when buildi..."; "From the top block to the bottom block"; "By dragging and connecting blocks"
- L3 e2 "If you wanted a loop to make a shape bigger without rew..." | "It makes the program shorter, tidier, an..."; "A forever loop"; "The blocks inside the loop will run exac..."
- L3 e4 "Give an example of a task in a program that would suit ..." | "It makes the program shorter and easier ..."; "The blocks inside the loop will run exac..."; "Repeats a group of instructions"
- L4 q3 "Why might using the number 100 instead of 10 in a move ..." | "Run it and compare what actually happens..."; "Blocks being in the wrong order (a seque..."; "Blocks being in the wrong order"
- L4 q4 "What is one good way to find a bug in a program?" | "Blocks being in the wrong order"; "Finding out why it is not working and fi..."; "Because everybody creates bugs by accide..."
- L4 e2 "Name one type of common bug in a block-based program, r..." | "There are fewer new blocks to check each..."; "The character would move much too far, p..."; "Run it and compare what actually happens..."
- L4 e4 "A character is meant to move then turn, but instead tur..." | "A wait block"; "Finding out why it is not working and fi..."; "The character would move much too far, p..."
- L5 q3 "What do we call the containers on a computer that keep ..." | "Software"; "Delete it (remove that slide)"
- L5 q4 "Name one type of software mentioned that helps us creat..." | "Delete it (remove that slide)"; "Keeping each slide clear and not too cro..."; "So they are easier to find again later"
- L5 e2 "Why is it helpful to give files sensible names and save..." | "Delete it (remove that slide)"; "Word processing software"; "To present information as a set of separ..."
- L5 e3 "Which of these is NOT a type of software mentioned for ..." | "Word processing software"
- L5 e4 "What can you do to a slideshow if you decide you no lon..." | "To present information as a set of separ..."; "So they are easier to find again later"; "Word processing software"
- L6 e2 "Give one benefit of connecting devices to a local netwo..." | "The internet"; "Wi-Fi"; "A smaller network connecting nearby devi..."
- L6 e4 "What might happen if computers were never connected to ..." | "Devices can share things like an interne..."; "The internet"; "It is made up of millions of smaller net..."
- L7 q3 "If you are not sure whether information on a website is..." | "volcano facts for children"; "Adverts"; "Sell something"
- L7 q4 "What are adverts in search results trying to do, rather..." | "volcano facts for children"
- L7 e2 "Why should you be careful about clicking any website th..." | "A website that helps you find informatio..."; "Check the same fact on more than one tru..."; "Adverts"
- L7 e4 "Name one thing to be cautious about that sometimes appe..." | "Use a few clear keywords"
- L8 q3 "Name one feature of a strong password." | "A secret word or characters used to prov..."; "A trusted adult"; "Keeping certain information just for peo..."
- L8 q4 "What does 'privacy' mean in relation to personal inform..." | "It is long, uses a mix of letters/number..."; "Because it would be easier for someone e..."; "Only a trusted adult, if needed"
- L8 e2 "What should you do if you think someone else has found ..." | "A trusted adult"; "Only a trusted adult, if needed"; "They could pretend to be you or see your..."
- L8 e4 "Give one example of personal information that should be..." | "They could pretend to be you or see your..."; "Tell a trusted adult straight away"; "Only a trusted adult, if needed"
- L9 q3 "Name one type of media that can be combined to make mul..." | "Websites, educational apps, television p..."; "So the picture supports and explains the..."; "Making sure each part works together and..."
- L9 q4 "Why should a picture in multimedia content usually rela..." | "Making sure each part works together and..."; "To share information or tell a story in ..."; "Images, sound, or video"
- L9 e2 "Give one example of where multimedia is used in everyda..." | "A poster combining a heading, facts, and..."; "Making sure each part works together and..."; "It can become confusing rather than help..."
- L9 e4 "What should sound in a multimedia presentation do, idea..." | "So the picture supports and explains the..."; "Websites, educational apps, television p..."; "Using more than one type of media togeth..."
- L10 q3 "Name one way technology is used to help keep people hea..." | "Cars, trains, and planes use computers t..."; "A washing machine that follows a program..."; "Computers, tablets, or interactive white..."
- L10 q4 "Give one example of how technology has changed transpor..." | "To scan and add up prices at checkouts, ..."; "It is likely that even more parts of dai..."; "Computers, tablets, or interactive white..."
- L10 e2 "Name one way technology helps teachers or pupils at sch..." | "Storing patient records, controlling med..."; "It is involved in homes, schools, shops,..."; "Cars, trains, and planes use computers t..."
- L10 e4 "What might happen to the role of technology in daily li..." | "Paying with a card or phone instead of o..."; "To scan and add up prices at checkouts, ..."; "A washing machine that follows a program..."
- L11 q2 "What do we call a container used to organise and group ..." | "A directory"; "A photo"; "It makes them much easier to find later"
- L11 q4 "Give an example of a type of file." | "a folder in a filing cabinet"; "to keep things organised"; "A photo"
- L11 e1 "What real-world object is a computer folder similar to?" | "It saves time and reduces frustration wh..."; "A single piece of digital information"; "a folder (directory)"
- L11 e3 "What might happen if you don't name your files clearly?" | "a folder (directory)"; "A photo"; "A single piece of digital information"
- L11 e5 "What is the purpose of grouping related files into one ..." | "A single piece of digital information"; "A directory"; "a folder in a filing cabinet"
- L12 q2 "What program do you use to visit websites, like Chrome ..." | "Share information with each other"
- L12 q4 "What do we call the address that tells a browser which ..." | "images (or videos, links)"; "Share information with each other"; "the internet"
- L12 e1 "What is a real-world comparison used to explain a web a..." | "A collection of linked pages you can vis..."; "the internet"; "It tells the browser exactly which page ..."
- L12 e3 "What connects computers all around the world, allowing ..." | "a web browser"; "Chrome (or Safari)"
- L12 e5 "What kind of content might a website contain, besides t..." | "It connects many computers together so t..."; "A collection of linked pages you can vis..."; "a street address (tells you where to fin..."
- L13 q2 "What do we call the part of a pictogram that explains w..." | "understanding the key/legend"; "It's more visual and intuitive to interp..."
- L13 q4 "If one apple symbol represents 2 apples, how many apple..." | "A certain number of items"; "understanding the key/legend"
- L13 e1 "Why does a pictogram need a key?" | "Data (counts or amounts)"; "understanding the key/legend"; "It makes data quicker and easier to unde..."
- L13 e3 "If one star symbol represents 5 books, how many books d..." | "A certain number of items"
- L13 e5 "What skill does reading a pictogram require, besides co..." | "It's more visual and intuitive to interp..."; "to explain what each symbol represents"; "6"
- L14 q1 "What tool lets you colour in a whole area at once in a ..." | "Undo"
- L14 q2 "What tool lets you remove part of your digital drawing?" | "the shapes tool"
- L14 q3 "What feature lets you reverse a mistake in a digital dr..." | "Fill"
- L14 q4 "What tool lets you add circles and rectangles easily to..." | "Undo"
- L14 e1 "What happens to a paper drawing if you make a mistake, ..." | "It can be undone, resized, and saved wit..."; "to make it fit a specific space or need,..."; "the shapes tool"
- L14 e3 "What might happen if you save a digital drawing?" | "They offer flexibility like undoing, res..."; "the shapes tool"; "the eraser"
- L14 e5 "Why might resizing a digital picture be useful?" | "the eraser"; "It can be undone, resized, and saved wit..."; "you can use/open it again later"
- L15 q2 "Give an example of sorting mentioned in this lesson." | "Putting similar items together"; "Putting information in a specific order"; "Putting all red toys in one box and blue..."
- L15 q4 "Give an example of grouping mentioned in this lesson." | "Putting information in a specific order"; "They can process large amounts of inform..."; "arranging names alphabetically (or numbe..."
- L15 e1 "What is the opposite order of 'smallest to largest' whe..." | "Putting all red toys in one box and blue..."; "a list of names"; "Putting information in a specific order"
- L15 e3 "Why might organising data help us find information more..." | "Putting information in a specific order"; "Putting similar items together"; "Putting all red toys in one box and blue..."
- L15 e5 "Give an example of data that could be sorted alphabetic..." | "Putting all red toys in one box and blue..."; "They can process large amounts of inform..."; "sorting toys by colour or type"
- L16 q2 "Give an example of a simple robot mentioned in this les..." | "Robotic arms"; "It performs a narrower, more basic set o..."; "They can carry out repetitive or precise..."
- L16 q4 "What do robots often sense, to help them react appropri..." | "a robot vacuum cleaner"
- L16 e1 "How does a robot vacuum avoid bumping into furniture?" | "their surroundings"; "Robotic arms"; "It performs a narrower, more basic set o..."
- L16 e3 "What does it mean that a robot 'follows instructions'?" | "their surroundings"; "a robot vacuum cleaner (simple) and robo..."; "Robots carry out tasks based on programs..."
- L16 e5 "What two examples of robots are given in this lesson, o..." | "it senses obstacles in its surroundings ..."; "a robot vacuum cleaner"; "They can carry out repetitive or precise..."
- L17 q2 "What everyday example is used to explain an algorithm, ..." | "computers cannot guess or interpret vagu..."; "there can be more than one valid sequenc..."; "Some steps need to happen before others,..."
- L17 q4 "What might happen if a step in an algorithm is missing ..." | "Nearly all computer programs rely on alg..."; "it gives a clear, ordered set of steps t..."; "A set of step-by-step instructions for c..."
- L17 e1 "Why is a recipe considered a good real-life example of ..." | "Exactly, step by step, in order"; "It helps them think through the exact st..."; "Nearly all computer programs rely on alg..."
- L17 e3 "Why do computers need algorithms to be extremely precis..." | "Exactly, step by step, in order"; "a recipe for baking a cake"; "it gives a clear, ordered set of steps t..."
- L17 e5 "Why might two different algorithms both successfully so..." | "Each step often depends on the previous ..."; "Exactly, step by step, in order"; "the algorithm might not work correctly"
- L18 q4 "Name an output device mentioned in the lesson." | "it takes information from the computer a..."; "A touchscreen"; "It helps you know which devices are need..."
- L18 e1 "Why is a microphone classified as an input device?" | "Send information OUT of a computer for u..."; "It helps you know which devices are need..."; "Send information INTO a computer"
- L18 e3 "Why do speakers count as an output device rather than a..." | "Send information OUT of a computer for u..."; "A touchscreen"; "Send information INTO a computer"
- L18 e5 "Why might a printer be classified as an output device?" | "It helps you know which devices are need..."; "they send sound information OUT of the c..."; "Send information INTO a computer"
- L19 q4 "What is 'sequence' described as, in terms of coding con..." | "One after another, in order"; "checking each step in order can reveal e..."; "algorithms"
- L19 e1 "Why might a program that tells a robot to 'turn right' ..." | "one of the most basic coding concepts"; "Both concepts are about carrying out ord..."; "Running steps in the wrong order can giv..."
- L19 e3 "Why might testing a program step by step help you spot ..." | "the robot would end up facing and walkin..."; "the robot would carry out the steps exac..."; "One after another, in order"
- L19 e5 "Why might a recipe-following robot fail if a sequencing..." | "Instructions are carried out one after a..."; "the robot would end up facing and walkin..."; "Both concepts are about carrying out ord..."
- L20 q2 "What does a quiz character do, besides asking a questio..." | "testing helps make sure the quiz behaves..."; "it lets you focus on getting the questio..."; "The program can show it is correct"
- L20 q4 "Why might planning your questions first make building t..." | "it lets you focus on getting the questio..."; "the program may be checking for an exact..."; "A simple quiz"
- L20 e1 "Why might writing down your quiz questions on paper fir..." | "Plan your quiz questions first"; "the program may be checking for an exact..."; "checks if the answer typed is correct"
- L20 e3 "Why might a quiz with only one hard-coded correct spell..." | "This comparison is how the program decid..."; "Plan your quiz questions first"; "it helps you know exactly what blocks an..."
- L20 e5 "Why might you want to test your quiz with a few differe..." | "the program may be checking for an exact..."; "Plan your quiz questions first"; "Checking an answer and giving a differen..."
- L21 q2 "What should you avoid including in a safe username?" | "A fun made-up nickname with no personal ..."; "The risk of sharing personal information..."; "children are often more vulnerable onlin..."
- L21 q4 "What is a username?" | "To use apps and websites without sharing..."; "a trusted adult can help check that the ..."; "children are often more vulnerable onlin..."
- L21 e1 "Why might using your real full name as a username onlin..." | "The risk of sharing personal information..."; "An avatar lets you represent yourself wi..."; "To use apps and websites without sharing..."
- L21 e3 "Why might an adult you trust help you choose a safe use..." | "A fun made-up nickname with no personal ..."; "An avatar lets you represent yourself wi..."; "Combined with other details, this inform..."
- L21 e5 "Why is understanding safe usernames and avatars an impo..." | "To use apps and websites without sharing..."; "Combined with other details, this inform..."; "your real full name or personal details"
- L22 q2 "What can you do with a mouse?" | "A keyboard"
- L22 q4 "What can you do with a touchscreen?" | "A physical keyboard often allows faster,..."; "A mouse or pen tablet allows more precis..."; "point and click"
- L22 e1 "Why might a touchscreen device, like a tablet, not need..." | "each input device is designed to be bett..."; "A physical keyboard often allows faster,..."; "Type letters and numbers"
- L22 e3 "Why do different tasks sometimes need different input d..." | "it helps you pick a device suited to wha..."; "tap and swipe directly on the screen"; "Type letters and numbers"
- L22 e5 "Why is understanding different input devices useful whe..." | "tap and swipe directly on the screen"; "A keyboard"; "A physical keyboard often allows faster,..."

### coding-2 (219 options)
- L1 e5 "Name one everyday task, besides planting a seed, that c..." | "Sequencing"; "Dropping in the seed"; "What would happen if steps were swapped ..."
- L2 q4 "List two example commands mentioned in the lesson." | "Because a computer cannot guess or use h..."; "They can create complex behaviors, like ..."; "Say hello"
- L2 e5 "What activity did the lesson describe for writing out c..." | "Small commands combine, like words, to b..."; "A single instruction that tells a charac..."; "Any two of: move, turn, say, wait, play ..."
- L3 q4 "What is the main benefit of using a repeat loop instead..." | "Four times"; "A repeat loop has an exact number of rep..."; "It tells the computer exactly how many t..."
- L3 e5 "Write a repeat loop command that would make a character..." | "A number telling how many times to repea..."
- L4 q4 "If the outer loop repeats 5 times and the inner loop re..." | "Each window on a house (4 windows)"; "6"
- L4 e5 "What activity did the lesson suggest for practicing nes..." | "The inner loop runs completely before th..."; "To describe patterns that repeat inside ..."; "6"
- L5 q4 "If a loop was supposed to say "jump" but instead says "..." | "Does the number of repeats match what I ..."; "A small mistake, like a wrong number, ca..."; "What is my favorite color?"
- L5 e5 "What activity did the lesson suggest for practicing loo..." | "Using the wrong number of repeats"; "A small mistake, like a wrong number, ca..."; "The wrong command was placed inside the ..."
- L6 q4 "Give an example of something that could be used as a sp..." | "A character or object in a coding projec..."; "Matching sprites to backgrounds that mak..."; "The actors"
- L6 e5 "What activity did the lesson ask students to do involvi..." | "It is the picture that fills the space b..."; "A character or object in a coding projec..."; "The scenery painted on the wall behind t..."
- L7 q4 "Why does order still matter when combining movement and..." | "It lets us build more interesting and ex..."; "The dog moved forward toward the bone"; "Move forward blocks, then a say "yummy" ..."
- L7 e5 "What did the lesson ask students to build and test as a..." | "Because putting them in the wrong order ..."; "The dog would talk before it even reache..."; "Move forward blocks, then a say "yummy" ..."
- L8 q4 "Name one type of event mentioned in the lesson besides ..." | "It often starts the whole project at onc..."; "One sprite bumping into another sprite"; "A sprite might jump"
- L8 e1 "In the example project, what starts when the space bar ..." | "The cat meows"
- L8 e5 "In the example project, tapping the cat sprite triggers..." | "One sprite bumping into another sprite"
- L9 q2 "In the turtle story, what did the turtle say at the ver..." | ""I made it!""
- L9 q4 "What can you do if part of your coded story is not work..." | "At least one sprite, one background, and..."; "Who are the characters, where does it ha..."; ""Oh no, I'm late!""
- L9 e3 "What did the turtle say once it reached the school?" | ""Oh no, I'm late!""
- L9 e5 "What did the lesson ask students to include in their ow..." | "Revise it, moving blocks around or addin..."; "Sprites (characters), a background (sett..."; ""I made it!""
- L10 q4 "What should you check when debugging your mini project,..." | "Any reasonable answer naming a skill cov..."; "Share it with a partner and explore what..."; "Sprites, a background, at least one loop..."
- L10 e5 "Name one coding skill from this year that you feel most..." | "Planning: choosing sprites and backgroun..."; "Building a real physical robot from scra..."; "Share it with a partner and explore what..."
- L11 q2 "What two keywords are used in a basic conditional state..." | "the 'then' part"
- L11 q4 "Why are conditionals useful in coding?" | "They let programs respond differently to..."; "Make a decision based on a condition"; "If the light is red, then stop"
- L11 e1 "What is the general coding term for an 'if...then' deci..." | "Make a decision based on a condition"; "if and then"; "If the light is red, then stop"
- L11 e3 "What kind of behaviour do conditionals allow a program ..." | "Touching the wall"; "The same way every time, regardless of t..."; "They let programs respond differently to..."
- L11 e5 "What part of a conditional describes the action taken w..." | "Make a decision based on a condition"; "if and then"
- L12 q2 "What might a game use a variable called 'score' to trac..." | "It increases by 1"; "any changeable data (e.g. lives, time, n..."; "A named container that stores informatio..."
- L12 q4 "What number might a score variable typically start at?" | "a variable"; "the player's points/score"; "6"
- L12 e1 "What coding concept lets a game track and update a play..." | "the player's points/score"; "0"
- L12 e2 "If a score variable is at 5 and increases by 1, what do..." | "0"
- L12 e3 "What kind of value can a variable hold, besides a score..." | "a variable"; "6"; "They let the program 'remember' informat..."
- L12 e5 "What would you call a variable that keeps track of a pl..." | "any changeable data (e.g. lives, time, n..."
- L13 q2 "What effect can switching costumes quickly create?" | "A different look for a character"; "They are how your program knows when to ..."; "a walking animation (moving legs)"
- L13 q4 "Give an example of an event mentioned in this lesson." | "costume animation"; "They are how your program knows when to ..."; "the illusion of animation"
- L13 e1 "What might a walking character use costume changes to s..." | "the green flag"; "when this sprite is clicked (or when the..."; "Clicking the green flag to start the pro..."
- L13 e3 "What do we call quickly switching between different cha..." | "the illusion of animation"
- L13 e5 "What starts most Scratch-style programs when clicked by..." | "A different look for a character"; "the illusion of animation"; "a walking animation (moving legs)"
- L14 q2 "What does the 'pen up' block do?" | "movement blocks and loops"; "It lets you repeat a drawing action to f..."; "Repeat 4 times: move forward, turn 90 de..."
- L14 q4 "What two block types do you combine with pen blocks to ..." | "Draw in different colours"; "Starts drawing a trail as the sprite mov..."; "It requires planning a repeated pattern ..."
- L14 e1 "What would happen if you moved a sprite without first u..." | "Repeat 4 times: move forward, turn 90 de..."; "the 'pen up' block"; "It requires planning a repeated pattern ..."
- L14 e3 "Why might a programmer prefer coding a drawing instead ..." | "it would move with no visible trail/draw..."; "It lets you repeat a drawing action to f..."; "the 'pen up' block"
- L14 e5 "What should you use to stop a drawing trail once you're..." | "stops the drawing trail"; "it would move with no visible trail/draw..."; "Draw in different colours"
- L15 q2 "What might a timer be useful for in a game?" | "10"
- L15 q4 "What block helps a countdown decrease once per second?" | "a loop and a 'wait 1 second' block"; "Change variable by -1"; "How much time has passed since it starte..."
- L15 e1 "What two coding elements are combined to make a countdo..." | "Change variable by -1"; "It lets the program detect exactly when ..."; "a 'wait 1 second' block (combined with a..."
- L15 e3 "Why might a game use a countdown timer rather than lett..." | "A variable set to a starting number"; "Something happens, like the game ending"; "10"
- L15 e5 "What starting value might a 10-second countdown variabl..." | "a time limit"
- L16 q4 "What might a two-player game check for, to determine th..." | "W/A/S/D"; "Its own movement code listening for its ..."; "win conditions (conditionals) and possib..."
- L16 e1 "Why might player confusion happen if both sprites liste..." | "W/A/S/D"; "checking which sprite reaches the goal f..."; "They can track each player's score separ..."
- L16 e3 "What game feature would let two players race to see who..." | "W/A/S/D"; "both sprites would move together, since ..."; "Separate, correctly mapped controls for ..."
- L16 e5 "What two broad coding concepts does a two-player game c..." | "So each player's input only controls the..."; "They can track each player's score separ..."; "By different sets of keys"
- L17 q2 "What example variable is given in the lesson, which mig..." | "Yes"
- L17 q4 "What do variables let your program do, according to the..." | "the label (name) tells you and the progr..."; "It lets the program track and update how..."; "points"
- L17 e1 "Why is a variable described as a 'labelled' storage box..." | "points"; "Most interactive projects need to track ..."; "A labelled storage box that holds a valu..."
- L17 e3 "Why might displaying a variable's value on the screen b..." | "a clear name immediately explains what t..."; "Yes"; "the label (name) tells you and the progr..."
- L17 e5 "Why might giving a variable a clear name, like 'score' ..." | "It increases"; "remember and update information as it ru..."; "Most interactive projects need to track ..."
- L18 q2 "Give an example from the lesson of an event that could ..." | "Other blocks, like when clicked or when ..."; "the loop handles the repeating part, whi..."; "It visually communicates important game ..."
- L18 q4 "What might trigger a costume change based on a variable..." | "it requires combining multiple coding co..."; "being clicked (or a variable reaching a ..."; "Other blocks, like when clicked or when ..."
- L18 e1 "Why might making a sprite's costume change 'when clicke..." | "it requires combining multiple coding co..."; "Respond to what's happening in the game"; "It visually communicates important game ..."
- L18 e3 "Why is combining costume changes with other blocks (lik..." | "the loop handles the repeating part, whi..."; "the variable reaching a certain value"; "being clicked (or a variable reaching a ..."
- L18 e5 "Why might combining a loop with an 'if' condition allow..." | "being clicked (or a variable reaching a ..."; "It builds on the basic concept of changi..."; "it requires combining multiple coding co..."
- L19 q2 "What do you combine to compose a short melody, accordin..." | "Each note needs to be placed in a specif..."; "different instrument sounds can change t..."; "The project starting, or a sprite being ..."
- L19 q4 "What is 'tempo' in the context of Scratch's music block..." | "A faster or slower tempo can make the sa..."; "it lets sound respond directly to a spec..."; "A specific pitch and duration"
- L19 e1 "Why does the order of 'play note' blocks matter when co..." | "a sequence of 'play note' blocks"; "Choose instruments and set tempo (speed)"; "Each note needs to be placed in a specif..."
- L19 e3 "Why might a game use a short melody triggered by 'when ..." | "Each note needs to be placed in a specif..."; "It combines creative expression (composi..."; "A specific pitch and duration"
- L19 e5 "Why might choosing a different instrument sound for the..." | "A faster or slower tempo can make the sa..."; "a sequence of 'play note' blocks"; "Each note needs to be placed in a specif..."
- L20 q2 "What happens in a simple 'if' block (without 'else') wh..." | "an 'if' block only responds to the true ..."; "if-else introduces the basic idea of han..."; "If-else explicitly defines what happens ..."
- L20 q4 "How many possible outcomes does an if-else block cover?" | "If-else covers both the true AND false c..."; "It says 'Keep Trying'"; "Choosing correctly ensures your program ..."
- L20 e1 "Why might a simple 'if' block (without an else) leave a..." | "If-else guarantees that exactly one of t..."; "two (the true case and the false case)"; "it ensures the game always responds in o..."
- L20 e3 "Why might a game use if-else to check 'if the player to..." | "two (the true case and the false case)"; "If-else covers both the true AND false c..."; "if-else introduces the basic idea of han..."
- L20 e5 "Why might understanding if-else now help you understand..." | "an 'if' block only responds to the true ..."; "it ensures the game always responds in o..."; "nothing happens (the program skips that ..."
- L21 q2 "What must another sprite do to react to a broadcast mes..." | "different messages let the game clearly ..."; "It lets them react together without bein..."; "a single broadcast message can trigger m..."
- L21 q4 "Give an example of a message a sprite might broadcast t..." | "Without a matching 'when I receive' bloc..."; "Sends a message that other sprites can r..."; "The broadcast message acts like a shared..."
- L21 e1 "Why might broadcasting a 'start game' message be more e..." | "It can help synchronise actions across m..."; "It lets them react together without bein..."; "Sends a message that other sprites can r..."
- L21 e3 "Why might a game use different broadcast messages, like..." | "The broadcast message acts like a shared..."; "'start game' (or similar)"; "Without a matching 'when I receive' bloc..."
- L21 e5 "Why is understanding broadcasting a useful step towards..." | "It can help synchronise actions across m..."; "It does not react to that particular mes..."; "The broadcast message acts like a shared..."
- L22 q2 "What might you use sprites for in a memory game?" | "comparing the two selected cards is nece..."; "A complete game project requires combini..."; "it gives the player clear, satisfying fe..."
- L22 q4 "What might you use events for in a memory game?" | "it gives the player clear, satisfying fe..."; "Remember and match things"; "The game needs to respond specifically t..."
- L22 e1 "Why might a memory game need a variable to track how ma..." | "the cards (or items to match)"; "Remember and match things"; "Flipping cards to find matching pairs"
- L22 e3 "Why might you need to design a way to check if two 'fli..." | "it gives the player clear, satisfying fe..."; "the variable keeps count of progress, wh..."; "The game needs to respond specifically t..."
- L22 e5 "Why might you want to add a message like 'You Win!' onc..." | "Tracking matches found"; "A complete game project requires combini..."; "comparing the two selected cards is nece..."

### computerscience-3 (253 options)
- L1 q3 "In the example 'if touching edge, then turn around', wh..." | "Selection only runs certain instructions..."; "It says what to do if the condition is f..."; "The program says 'you win'"
- L1 q4 "How is selection different from a simple sequence of in..." | "The program says 'you win'"; "Because they can respond differently dep..."; "Runs certain instructions only when a co..."
- L1 e2 "What is the name of the special block used to make a pr..." | "Runs certain instructions only when a co..."; "Selection only runs certain instructions..."; "The program says 'you win'"
- L1 e4 "Write a simple if-then rule for a game: if the player t..." | "Whether the character is touching the ed..."; "A question that is either true or false,..."; "Selection only runs certain instructions..."
- L2 q3 "What can you do to the value stored in a variable while..." | "To keep track of the player's score as i..."; "A named place that stores a piece of inf..."; "3"
- L2 q4 "Why is it better to name a variable 'score' rather than..." | "Keep track of changing information, like..."; "Like a labelled box that holds a value w..."; "To keep track of the player's score as i..."
- L2 e2 "What is a helpful way to think of a variable, using an ..." | "Keep track of changing information, like..."; "3"; "To keep track of the player's score as i..."
- L2 e4 "Give one example of information a game program might st..." | "3"; "It makes the program easier to read, und..."; "Like a labelled box that holds a value w..."
- L3 q3 "What are 'inputs' to a program, such as key presses or ..." | "Planning gives a strong starting point, ..."; "It clarifies exactly what the program ne..."; "Outputs, such as sounds, messages, or a ..."
- L3 q4 "Can a program's design change after planning has starte..." | "It helps avoid mistakes and confusion, s..."; "Things the program receives or responds ..."; "It becomes easier to compare what the pr..."
- L3 e2 "Name one thing you should think about when planning a p..." | "To sketch what the program's screen shou..."; "Writing down the program's purpose in a ..."; "It clarifies exactly what the program ne..."
- L3 e4 "What is one benefit of having a clear plan once you sta..." | "To sketch what the program's screen shou..."; "Outputs, such as sounds, messages, or a ..."; "It helps avoid mistakes and confusion, s..."
- L4 q3 "Give an example of a smaller part you might break a qui..." | "Breaking a large problem down into small..."; "Breaking down tidying a bedroom into sma..."; "Breaking a big cleaning job into smaller..."
- L4 q4 "Give an everyday, non-computing example of decompositio..." | "Smaller parts are usually much easier to..."; "Breaking a large problem down into small..."; "Decomposition"
- L4 e4 "Why might trying to solve a large, complicated problem ..." | "Splitting the program into showing quest..."; "Decomposition"; "Smaller parts are usually much easier to..."
- L5 q3 "What does the cell address B3 mean?" | "A column letter and a row number"; "It automatically finds the total without..."; "Organising, calculating and displaying i..."
- L5 q4 "What is a formula in a spreadsheet used for?" | "You do not need to recalculate the answe..."; "A cell"; "It automatically finds the total without..."
- L5 e4 "What two things make up a cell's address in a spreadshe..." | "Keeping a list of pupils' names with the..."; "Organising, calculating and displaying i..."; "A cell"
- L6 q3 "What do we call a computer, like your laptop, that requ..." | "An IP address"
- L6 q4 "Name one physical way that information travels across t..." | "It helps us see the internet as an organ..."; "As a network of cables, wireless signals..."; "Because it helps identify and locate a s..."
- L6 e2 "Why is an IP address compared to a postal address in th..." | "A powerful computer that stores informat..."; "Your device sends a request across the n..."; "It helps us see the internet as an organ..."
- L6 e4 "What is the relationship between a client and a server ..." | "An IP address"; "Cables (including underwater cables) or ..."; "Your device sends a request across the n..."
- L7 q3 "Why is it helpful to check when a website was last upda..." | "If several reliable sources agree, the i..."; "Check the source, check the date, compar..."; "Because it can quickly become out of dat..."
- L7 q4 "What should you do if you are unsure whether a website ..." | "Because it can quickly become out of dat..."; "Check the source, check the date, compar..."; "A government or museum website with a na..."
- L7 e2 "Name one warning sign that a website's information migh..." | "To judge carefully whether the informati..."; "Because it can quickly become out of dat..."; "Ask a trusted adult or teacher"
- L7 e4 "Why might information about a fast-changing topic, like..." | "Ask a trusted adult or teacher"; "If several reliable sources agree, the i..."; "It is published by a well-known, trusted..."
- L8 q3 "Give one example of something that contributes to a per..." | "Your home address or school name"; "Would I be comfortable with a trusted ad..."; "Pausing to think carefully before postin..."
- L8 e2 "What good question can you ask yourself before posting ..." | "Because it shows a trail of what someone..."; "It could be copied, shared further, or s..."; "Your home address or school name"
- L8 e4 "Why is a digital footprint compared to footprints left ..." | "Messages, photographs, comments, or webs..."; "A trusted adult"; "Pausing to think carefully before postin..."
- L9 q3 "What do we call each single image shown in a sequence d..." | "Cartoons or animated films"
- L9 q4 "Why can changing images too much between each frame mak..." | "A frame"; "Making still pictures appear to move usi..."; "Our eyes and brain blend the quick serie..."
- L9 e2 "Write a short program plan, using a loop, to make a cha..." | "Costumes"; "A frame"; "Changing its position slightly, over and..."
- L9 e4 "Name one everyday example of animation people are famil..." | "Repeat several times: switch to next cos..."; "It helps make the final movement look mo..."; "Our eyes and brain blend the quick serie..."
- L10 q3 "Why is it helpful to keep project files organised in cl..." | "A drawing program"; "What each part of the project will need,..."; "A word processing program or a slideshow..."
- L10 q4 "Name one thing you should plan before combining softwar..." | "A polished, well-organised project that ..."; "So each program can be used for the job ..."; "A drawing program"
- L10 e2 "Why might it be a poor idea to force one single program..." | "A polished, well-organised project that ..."; "A drawing program"; "Drawing pictures, writing explanations, ..."
- L10 e4 "Give one example of a software tool, other than a drawi..." | "What each part of the project will need,..."; "It helps decide what pictures, text, and..."; "A drawing program"
- L11 q2 "Which chart type is best for comparing amounts?" | "Pie chart"
- L11 q3 "Which chart type shows how a whole is split into parts?" | "Bar chart"
- L11 e1 "You want to compare how many books 5 pupils read. Which..." | "A pie chart"
- L11 e2 "You want to show favourite ice cream flavours as parts ..." | "A bar chart"
- L12 q2 "What does 'LAN' stand for (a network within one buildin..." | "A huge network of networks connecting th..."; "Wi-Fi"
- L12 q4 "Name one way computers can connect to a network, beside..." | "a printer (or internet connection)"; "cables"; "Local Area Network"
- L12 e1 "What resource might a shared network let multiple compu..." | "The internet connects many networks worl..."; "Connecting computers within one building..."; "They let computers share information and..."
- L12 e3 "What wireless technology commonly connects devices to a..." | "Local Area Network"
- L12 e5 "Besides Wi-Fi, what physical connection can link comput..." | "a printer (or internet connection)"
- L13 q2 "What should presentation text usually be, rather than l..." | "a diagram (or chart)"; "to share information visually/clearly"; "it looks organised/professional and is e..."
- L13 q4 "Why should a presentation's design stay consistent acro..." | "a diagram (or chart)"; "Slides alone don't guarantee a confident..."; "Support the message"
- L13 e1 "What might a presentation include, besides text and ima..." | "Slides alone don't guarantee a confident..."; "clear and brief/short"; "Support the message"
- L13 e3 "What does 'consistent design' mean for a set of slides?" | "Slides alone don't guarantee a confident..."; "Clear, brief text supported by relevant ..."; "to share information visually/clearly"
- L13 e5 "What is the main purpose of a presentation?" | "Slides alone don't guarantee a confident..."; "Clear, brief text supported by relevant ..."; "the slides share a similar style/look th..."
- L14 q2 "What do we call a file, like a photo, sent along with a..." | "Summarises the topic of the message"
- L14 q4 "What four parts does a typical email include, besides t..." | "It tends to be more formal, especially t..."; "it lets them quickly understand what the..."; "Clear subject line, polite tone, organis..."
- L14 e1 "Why might you attach a file to an email instead of just..." | "A more polite, clear style"; "Clear subject line, polite tone, organis..."; "Best regards, [Your name]"
- L14 e3 "Why is a clear subject line helpful for the person rece..." | "A more polite, clear style"; "an attachment"; "It tends to be more formal, especially t..."
- L14 e5 "What is the main purpose of digital communication tools..." | "a greeting, the main message, and a sign..."; "Summarises the topic of the message"; "it lets them quickly understand what the..."
- L15 q2 "What do you need to access files saved in cloud storage..." | "It provides reliable backup and easy acc..."; "they remain safely accessible since they..."; "They could be lost"
- L15 q4 "What important safety benefit does cloud storage provid..." | "Saving files on the internet instead of ..."; "it offers backup and access from multipl..."; "they remain safely accessible since they..."
- L15 e1 "Why might someone prefer cloud storage over saving file..." | "You can access the same files from diffe..."; "an internet connection"; "They could be lost"
- L15 e3 "What happens to cloud-stored files if your own device i..." | "Saving files on the internet instead of ..."; "a backup of your files, so they aren't l..."; "They could be lost"
- L15 e5 "What do you lose access to cloud files without, besides..." | "Saving files on the internet instead of ..."; "a backup of your files, so they aren't l..."; "They could be lost"
- L16 q2 "What do you usually need before copying or sharing some..." | "Creative Commons (licensed work)"
- L16 q4 "What should you do before using something you found onl..." | "Creative Commons (licensed work)"; "to respect copyright and avoid using wor..."; "Creative work like images, music and wri..."
- L16 e1 "Why is it important to check permissions before using o..." | "Always check permissions and give credit..."; "it could be against the law/copyright ru..."; "Creative work like images, music and wri..."
- L16 e3 "What might happen if you use copyrighted work without p..." | "Creative Commons (licensed work)"; "A copyrighted photo found online"; "check if you have permission/the right l..."
- L16 e5 "What term describes work that creators have deliberatel..." | "it could be against the law/copyright ru..."; "It acknowledges the original creator's e..."; "Always check permissions and give credit..."
- L17 q2 "What can devices on a network share with each other, be..." | "it lets computers share resources, like ..."; "Access the internet at the same time"; "It lets devices communicate and share in..."
- L17 q4 "What can a laptop send to a printer on a home network, ..." | "without the network connection, the lapt..."; "A network specifically involves multiple..."; "A group of connected computers or device..."
- L17 e1 "Why might a home network let multiple family members br..." | "Access the internet at the same time"; "A group of connected computers or device..."; "A network specifically involves multiple..."
- L17 e3 "Why might a school use a network to connect all of its ..." | "It lets devices communicate and share in..."; "Many everyday devices rely on networks t..."; "without the network connection, the lapt..."
- L17 e5 "Why might losing a network connection stop a laptop fro..." | "Many everyday devices rely on networks t..."; "A laptop, phone and printer connected to..."; "A group of connected computers or device..."
- L18 q2 "What is a good debugging strategy, mentioned in the les..." | "Even experienced programmers"; "Mistakes are a normal part of writing pr..."; "sometimes one mistake can mask or preven..."
- L18 q4 "Is debugging a normal and expected part of programming?" | "Even experienced programmers"
- L18 e1 "Why is checking a program step by step an effective way..." | "going through the program step by step, ..."; "Where something goes wrong in a program"; "Even experienced programmers"
- L18 e3 "Why might fixing one bug sometimes reveal another bug t..." | "Mistakes are a normal part of writing pr..."; "Finding and fixing mistakes (bugs) in a ..."; "Writing complex instructions is difficul..."
- L18 e5 "Why might testing small parts of a program separately h..." | "yes"; "Mistakes can happen at any skill level, ..."; "Even experienced programmers"
- L19 q4 "Who should you ask if you're unsure about something you..." | "If it looks trustworthy"
- L19 e1 "Why might using specific keywords, rather than vague on..." | "an adult can help explain or verify info..."; "More specific keywords narrow down the s..."; "specific keywords"
- L19 e3 "Why might asking a trusted adult about something confus..." | "Billions of webpages"; "More specific keywords narrow down the s..."; "Not all information online is accurate o..."
- L19 e5 "Why is it important to think critically about search re..." | "a trusted adult"; "It helps them find reliable, useful info..."; "an adult can help explain or verify info..."
- L20 q2 "What is the name of a Scratch block that repeats instru..." | "Runs instructions endlessly"
- L20 q4 "Why are loops useful when you want a character to move ..." | "Loops are a fundamental programming conc..."; "an inner loop can repeat a full cycle mu..."; "A 'repeat' block stops after a set numbe..."
- L20 e1 "Why is using a 'repeat 10' block more efficient than wr..." | "the 'repeat' block"; "A 'forever' block"; "Loops are a fundamental programming conc..."
- L20 e3 "Why could using a 'forever' block by mistake cause prob..." | "Loops reduce the amount of code needed a..."; "A 'repeat' block stops after a set numbe..."; "Runs instructions endlessly"
- L20 e5 "Why might nesting one loop inside another (a loop insid..." | "Runs instructions endlessly"; "A 'repeat' block stops after a set numbe..."; "a 'forever' loop keeps running endlessly..."
- L21 q2 "Who, besides yourself, might you share a password with ..." | "no, never"; "A mix of letters, numbers and symbols th..."; "these are extremely common and easy for ..."
- L21 e1 "Why might a password like '1234' or 'password' be consi..." | "If that one password is ever discovered,..."; "a trusted parent or guardian"; "they may need to help you manage your ac..."
- L21 e3 "Why should you never share your password with a strange..." | "no, never"; "It combines letters, numbers and symbols..."; "A mix of letters, numbers and symbols th..."
- L21 e5 "Why might a trusted parent or guardian sometimes need t..." | "these are extremely common and easy for ..."; "If that one password is ever discovered,..."; "real companies never need your actual pa..."
- L22 q2 "Name one common file format used for images." | "It connects to understanding how data is..."; "an MP3 file contains sound data, not ima..."; "The type of file, based on what it conta..."
- L22 q3 "Which file format is often used for documents?" | "MP3"
- L22 e1 "Why might a photo-editing program not be able to open a..." | "it helps you pick a format that suits ho..."; "Some formats or settings compress the im..."; "MP3"
- L22 e3 "Why does the three-letter ending of a filename, like '...." | "The type of file, based on what it conta..."; "It connects to understanding how data is..."; "PDF (or DOC)"
- L22 e5 "Why might understanding file formats help you choose th..." | "PDF files are generally harder to edit d..."; "JPG or PNG (any one)"; "Some formats or settings compress the im..."

### coding-3 (209 options)
- L1 q3 "What color category are Motion blocks in Scratch?" | "Orange"
- L1 q4 "Name the four main parts of the Scratch interface menti..." | "The blocks palette"; "Click on that sprite in the sprite list"; "Drag blocks from the palette into the co..."
- L1 e5 "What color are Control blocks in Scratch, according to ..." | "Blue"
- L2 q4 "What does the "glide" block do differently than the "go..." | "Moves the sprite forward 10 steps in the..."; "How far left/right (x) and up/down (y) a..."; "To let a sprite move repeatedly, like tr..."
- L2 e5 "What activity did the lesson suggest to help understand..." | "It moves the sprite smoothly over time i..."; "Blue"; ""Point in direction""
- L3 q4 "When would you use a repeat block instead of a forever ..." | "Orange (Control)"; "It repeats the blocks inside it endlessl..."; "A sprite that should always follow the m..."
- L3 e5 "What should you consider before choosing between a repe..." | "They never run, because the forever loop..."; "It repeats the blocks inside it endlessl..."; "Orange (Control)"
- L4 q4 "What happens if a stack of blocks has no event block at..." | "Starts the attached code when someone cl..."; "Yes, a project usually has many scripts,..."; "A script"
- L4 e5 "What activity did the lesson suggest for practicing wit..." | ""When key pressed""; "The green flag event starts code for the..."; "A script"
- L5 q4 "Why is it important to choose sounds that match the moo..." | "A pinkish-magenta color"; "The scene would feel like a totally diff..."; ""Start sound""
- L5 e5 "What activity did the lesson suggest for exploring soun..." | ""Play sound until done" waits for the so..."; "The built-in sound library, a recorded m..."; "It can make a sound sound higher or lowe..."
- L6 q4 "Why are if-then blocks often placed inside a forever lo..." | "They are skipped, and the script continu..."; "Touching the treasure sprite"; "It runs certain blocks only if a conditi..."
- L6 e5 "What activity did the lesson suggest to practice if-the..." | "Because they let projects respond differ..."; "They are skipped, and the script continu..."; "Control"
- L7 q3 "What block would you use to add one point to a score va..." | ""Set score to 0""
- L7 q4 "Name one other thing, besides a score, that a variable ..." | "A simple point-scoring game using a scor..."; ""Change score by 1""; ""Set score to 0""
- L7 e1 "What block would you use to make sure a score variable ..." | ""Change score by 1""
- L7 e5 "What did the lesson ask students to build using a varia..." | ""Set score to 0""; "A labeled box that stores a piece of inf..."; "An if-then block checking "touching coin..."
- L8 e5 "What did the lesson ask students to practice with sampl..." | "Run just that part of the script to help..."; "The if-then block only checks its condit..."; "Whether the variables are changing the w..."
- L9 q4 "What order does the lesson suggest for building a game:..." | "Sketch a simple game idea on paper and l..."; "Arrow key events"; "An idea, not blocks"
- L9 e5 "What did the lesson ask students to do before building ..." | "Building and testing one piece at a time..."; "Arrow key events"; "The game could end, or a lives variable ..."
- L10 e5 "Name one thing you noticed that was different between y..." | "A variable"; "If-then blocks for making decisions"; "To make sure they behave the way you exp..."
- L11 q2 "What can nested loops help you build, compared to a sin..." | "the outer loop"; "10"; "the inner loop"
- L11 q4 "What is the term for the outer loop's repetitions in a ..." | "the inner loop"; "complex geometric patterns/shapes"
- L11 e1 "What do we call the loop that sits inside another loop?" | "the outer loop"; "10"
- L11 e3 "What kind of shapes or patterns can nested loops help c..." | "the inner loop"; "the outer loop"; "10"
- L11 e5 "What must you carefully plan when using nested loops, t..." | "To repeat a sequence of actions multiple..."; "more complex, structured patterns"; "complex geometric patterns/shapes"
- L12 q2 "What might sprites do when they 'receive' a broadcast m..." | "So they can coordinate behaviour togethe..."; "'game over'"; "to let sprites communicate and coordinat..."
- L12 q4 "What is the purpose of broadcasting messages between sp..." | "So they can coordinate behaviour togethe..."; "they receive it and run their programmed..."; "react to it (e.g. change behaviour)"
- L12 e1 "What coding concept lets separate sprites communicate w..." | "to let sprites communicate and coordinat..."; "So they can coordinate behaviour togethe..."; "'game over'"
- L12 e3 "Give an example of when a game might use a broadcast me..." | "A way for sprites to send and receive me..."; "to let sprites communicate and coordinat..."; "So they can coordinate behaviour togethe..."
- L12 e5 "What happens to sprites programmed to listen for 'game ..." | "when the game ends (or a level starts)"; "So they can coordinate behaviour togethe..."; "to let sprites communicate and coordinat..."
- L13 q2 "What coding concept reacts to events like touching an e..." | "sequencing"; "A loop"
- L13 q4 "What should you plan before coding a game, regarding it..." | "loops"; "Variables"; "A loop"
- L13 e1 "What concept structures the overall flow of a game's co..." | "Variables"
- L13 e3 "Why is planning a game's rules before coding helpful?" | "A loop"; "Games need sequencing, repetition, decis..."; "Combining sequencing, loops, conditional..."
- L13 e5 "What might a variable named 'lives' be used for in a si..." | "sequencing"; "Variables"; "conditionals"
- L14 q2 "Give an example of something cloning might be useful fo..." | "It creates copies automatically through ..."; "Copies of a sprite while the program run..."; "loops"
- L14 q4 "What block lets you give special instructions just to c..." | "it would create 10 clones"; "Spawning many falling raindrops in a wea..."; "Efficiently creating multiple copies of ..."
- L14 e1 "Can a clone have its own separate position, different f..." | "it would create 10 clones"; "multiple enemies (or raindrops)"
- L14 e3 "What might happen if you used 'create clone' inside a l..." | "Efficiently creating multiple copies of ..."; "'when I start as a clone'"; "Create clone"
- L14 e5 "What coding concept from Module 5 is closely related to..." | "it would create 10 clones"; "yes"
- L15 q2 "Give an example of something a list might store, mentio..." | "a list keeps related data organised toge..."; "They help organise and work with groups ..."; "to go through each question in the list ..."
- L15 q4 "What similar concept in a text-based language is a Scra..." | "Multiple pieces of information together"; "a list"
- L15 e3 "What might you use a loop for, together with a list, in..." | "high scores (or quiz questions)"; "Storing a set of quiz questions together..."; "Store, organise, and work with multiple ..."
- L15 e5 "Why might a list be a better choice than many separate ..." | "Storing a set of quiz questions together..."; "They help organise and work with groups ..."; "It lets you retrieve exactly the piece o..."
- L16 q2 "What do sprites do in an animation storybook?" | "Speech bubbles"; "they can signal multiple sprites/backgro..."; "speech bubbles/costume changes, and broa..."
- L16 e1 "Why might planning a storybook 'like a comic strip' hel..." | "A background"; "act out the story"; "speech bubbles/costume changes, and broa..."
- L16 e3 "Why might broadcasts be the right tool for moving betwe..." | "Speech bubbles"; "Plan your story's pages, like a comic st..."; "Backgrounds and broadcasts triggered by ..."
- L16 e5 "What two earlier-learned elements (from Grade 1 and Gra..." | "Speech bubbles"; "they can signal multiple sprites/backgro..."; "broadcasts"
- L17 q2 "What does one sprite do to send a message using these b..." | "coordinating actions across multiple spr..."; "Each sprite can have its own script resp..."; "Starting a game (or triggering a shared ..."
- L17 q4 "What is broadcast and receive useful for, according to ..." | "it lets a single broadcast trigger a coo..."; "Starting a game (or triggering a shared ..."; "the broadcast is sent out generally, and..."
- L17 e1 "Why is broadcast and receive useful when multiple sprit..." | "Starting a game (or triggering a shared ..."; "broadcast (a message)"; "Responds to the broadcast message"
- L17 e3 "Why don't sprites using broadcast and receive need to b..." | "broadcast (a message)"; "it lets a single broadcast trigger a coo..."; "Starting a game (or triggering a shared ..."
- L17 e5 "Why might a quiz game use a broadcast to signal 'next q..." | "broadcast (a message)"; "Many interesting projects need multiple ..."; "the broadcast is sent out generally, and..."
- L18 q2 "What example is given in the lesson, of a shape drawn u..." | "A loop placed inside another loop"; "Complex repeating patterns from simple b..."; "It requires understanding how two separa..."
- L18 e1 "Why might drawing a square need its own loop (for the 4..." | "It requires understanding how two separa..."; "the inner loop controls how many sides a..."; "They let you build complicated repeating..."
- L18 e3 "Why might changing the inner loop's repeat number chang..." | "It requires understanding how two separa..."; "the inner loop handles the repeated step..."; "6 times"
- L18 e5 "Why might understanding a single loop well be an import..." | "a square (drawn using a loop of 4 sides,..."; "It requires understanding how two separa..."; "the inner loop handles the repeated step..."
- L19 q2 "What effect does 'gravity-like code' create for a jumpi..." | "Move left and right"; "a 'touching' block"; "Other sprites or parts of the backdrop"
- L19 e1 "Why does a jumping sprite need to 'gradually fall back ..." | "It lets the program check, in real time,..."; "Move left and right"; "A platformer naturally needs movement (l..."
- L19 e3 "Why might a platformer game need to constantly check if..." | "a 'touching' block"; "Without correctly detecting the platform..."; "A platformer naturally needs movement (l..."
- L19 e5 "Why might designing platforms as separate sprites, rath..." | "It lets the program check, in real time,..."; "the sprite's position changes continuous..."; "gradual falling creates a more realistic..."
- L20 q2 "What usually happens to the lives variable when somethi..." | "A 'change variable by -1' block"
- L20 q4 "What number might a lives variable commonly start at?" | "Without resetting, the game might start ..."; "it decreases"; "checking the value is how the game knows..."
- L20 e1 "Why does a game need to CHECK the lives variable's valu..." | "3 (or another small starting number)"; "Without resetting, the game might start ..."; "more lives give the player more chances ..."
- L20 e3 "Why might a game show the current number of lives on sc..." | "This lets the game react specifically an..."; "The lives variable's value changes as th..."; "it decreases"
- L20 e5 "Why might designing a game with MORE starting lives (li..." | "This lets the game react specifically an..."; "A 'change variable by -1' block"; "3 (or another small starting number)"
- L21 q2 "What might you use to check if the player's answer matc..." | "in the answer box that appears"; "A score variable"
- L21 q4 "Where does the player type their answer when using an '..." | "The score variable could increase"; "an if-then block"; "If the program only checks for an identi..."
- L21 e1 "Why does a quiz game need to compare the player's typed..." | "in the answer box that appears"; "testing with both cases helps confirm th..."; "seeing the score increase gives the play..."
- L21 e3 "Why might using a score variable alongside the correct-..." | "testing with both cases helps confirm th..."; "an if-then block"; "The score variable could increase"
- L21 e5 "Why might testing your quiz game with both correct and ..." | "an if-then block"; "comparing the two values lets the progra..."; "A score variable"
- L22 q4 "What might happen when a countdown timer reaches 0?" | "It creates urgency to finish a task befo..."; "Every second"; "Knowing there is a limited amount of tim..."
- L22 e1 "Why might a timer variable need a wait block of exactly..." | "Knowing there is a limited amount of tim..."; "an inaccurate timer could unfairly give ..."; "A count-up timer can measure and show ex..."
- L22 e3 "Why might you want to display the timer's value on the ..." | "The timer adds a time-based challenge di..."; "A count-up timer can measure and show ex..."; "Every second"
- L22 e5 "Why is it useful to test that your timer actually count..." | "It creates urgency to finish a task befo..."; "the 1-second wait inside the loop makes ..."; "The timer adds a time-based challenge di..."

### computerscience-4 (10 options)
- L3 q1 "What shape in a flowchart usually shows a decision, lik..." | "An oval"; "A rectangle"
- L3 q2 "What shape in a flowchart usually shows the start or en..." | "A diamond"; "A rectangle"
- L3 e1 "In a flowchart, what shape would you use to show the st..." | "A diamond"; "An oval"
- L7 q2 "What do we call one row in a database table, representi..." | "A field"
- L11 q1 "How many digits does the binary number system use?" | "5"
- L16 q1 "What does a .txt file hold?" | "Audio"
- L16 q3 "What does a .mp3 file hold?" | "Plain text"

### coding-4 (9 options)
- L1 e3 "Which block would you use to show an exact costume, lik..." | ""Next costume""
- L2 q2 "Which block sends out a message to the whole project?" | ""When I receive message""
- L2 q3 "Which block starts a script when a chosen message arriv..." | ""Broadcast message""
- L7 q2 "What block adds a new item to the end of a list?" | ""Delete __ of list""; ""Item __ of list""
- L7 e1 "Which block would you use to remove an item from a spec..." | ""Add __ to list""; ""Item __ of list""
- L7 e2 "What block lets you look up what is stored at a specifi..." | ""Add __ to list""; ""Delete __ of list""

### computerscience-5 (11 options)
- L3 q3 "A program runs without crashing but gives the wrong ans..." | "A syntax error"
- L3 e1 "A program crashes while running because it tries to use..." | "A syntax error"
- L5 e1 "What term describes a network that connects devices acr..." | "A local area network (LAN)"
- L7 e3 "Which software would be most suitable for creating a se..." | "Spreadsheet software"
- L10 q1 "What is the name for breaking a large problem into smal..." | "Abstraction"
- L10 q3 "Noticing that several different parts of a problem coul..." | "Decomposition"
- L10 e1 "A programmer uses a simplified diagram of a process ins..." | "Decomposition"
- L13 q3 "What tag is used for a paragraph in HTML?" | "<h1>"; "<a>"
- L13 e2 "What tag might be used for a main heading on a webpage?" | "<p>"; "<a>"

### coding-5 (12 options)
- L4 q2 "In a flowchart, what shape represents a yes/no decision..." | "An oval"; "A rectangle"
- L4 q3 "What shape marks the start and end points of a flowchar..." | "A rectangle"; "A diamond"
- L4 e2 "In a flowchart, what shape would you use for the instru..." | "A diamond"; "An oval"
- L6 q2 "Which block adds a new item to the end of a list?" | "delete (item) of (list)"; "length of (list)"
- L6 e3 "Which block tells you how many items are currently stor..." | "add (thing) to (list)"; "delete (item) of (list)"
- L15 q3 "What does a Scratch 'if/else' block become in Python?" | "for i in range(5):"
- L20 q5 "In scores = [10, 20, 30], what is the value at index 0?" | "0"

### computerscience-6 (11 options)
- L1 q2 "A road map leaves out shop fronts and tree positions be..." | "Decomposition"
- L1 e1 "A quiz program is split into 'ask question', 'check ans..." | "Abstraction"
- L3 q3 "What does the Python expression "5" + "3" evaluate to?" | "8"
- L3 e3 "What is the result of the Python expression 5 + 3?" | ""53""
- L5 q3 "A loop that never stops repeating because its condition..." | "A for loop"
- L6 q1 "What is the largest denary number that can be represent..." | "256"
- L6 e1 "How many different values can be represented using 8 bi..." | "255"
- L8 q1 "What is the main example of system software that manage..." | "A word processor"
- L8 q3 "Which of these is an example of application software?" | "The operating system"; "A device driver"
- L8 e1 "What type of software helps maintain a computer, such a..." | "A device driver"

### coding-6 (17 options)
- L3 q1 "Which tag represents the biggest, most important headin..." | "<a>"
- L3 q2 "Which tag is used to create a clickable link?" | "<h2>"
- L3 e4 "Which tag would you use for a smaller subsection headin..." | "<h1>"; "<a>"
- L4 q3 "Which CSS property changes the size of text?" | "background-color"
- L8 q2 "Which programming concept does "IF / ELSE" represent?" | "Sequencing"; "Iteration"
- L8 e1 ""REPEAT 5 TIMES: OUTPUT 'Hooray!'" is an example of whi..." | "Selection"; "Sequencing"
- L8 e2 "A program checks a grade and outputs "A," "B," or "C or..." | "Iteration"; "Sequencing"
- L13 q5 "In the age example, what would print if age = 15?" | "Adult"; "Child"
- L13 e2 "In the age example, what would print if age = 10?" | "Adult"; "Teen"
- L14 q5 "What does 'hello'.upper() return?" | "5"
- L14 e2 "What does 'WORLD'.lower() return?" | "5"

### computerscience-7 (15 options)
- L1 q1 "What keyword is used to define a function in Python?" | "return"
- L3 q1 "What does s.upper() return if s = "Hello World"?" | ""Hello World""; "11"
- L3 q3 "What does "Hello World".split(" ") return?" | ""Hello World""
- L3 e1 "What does "Hello World".replace("World", "Python") retu..." | ""HELLO WORLD""
- L4 q1 "What does the Python expression True and False evaluate..." | "True"
- L4 q3 "What does not True evaluate to in Python?" | "True"; "0"
- L5 e1 "Using 8 bits for each of red, green and blue to store a..." | "The sample rate"
- L10 q1 "What is the first stage of the project life cycle, wher..." | "Testing"
- L10 q4 "During which stage does a creator check whether the fin..." | "Analysis"; "Design"
- L10 e4 "Which stage involves decomposing the problem into small..." | "Testing"
- L12 e4 "If condition A is true and condition B is false, what d..." | "False"
- L19 q5 "What keyword in the example query sets a condition (lik..." | "SELECT"

### coding-7 (8 options)
- L2 q2 "What data type is 3.14 in Python?" | "A string"
- L2 q3 "What data type is "hello" in Python?" | "A float"
- L6 q3 "Which function would you use to convert user input into..." | "str()"
- L6 e3 "If a program needs to accept a decimal number, like a p..." | "int()"; "str()"
- L12 q3 "In colours = ["red", "blue", "green"], what is colours[..." | ""blue""; ""green""; "0"

### computerscience-8 (12 options)
- L3 q1 "Which file mode is used to add new content to the end o..." | ""r" (read)"
- L6 q3 "What piece of networking hardware allows devices to joi..." | "A switch"; "A data centre"
- L6 e3 "Which piece of hardware connects multiple wired devices..." | "A wireless access point"; "A data centre"
- L6 e5 "What kind of facility stores the servers that hold webs..." | "A switch"; "A wireless access point"
- L8 e3 "Which environmental impact of computing relates specifi..." | "The Computer Misuse Act"
- L9 q3 "Which SQL statement is used to retrieve data from a tab..." | "INSERT INTO"
- L9 e3 "Which SQL statement would be used to add a brand new re..." | "SELECT"
- L10 e3 "Which area of study covers packets, protocols, malware ..." | "Data representation"
- L11 q3 "What kind of loop repeats until a condition becomes fal..." | "A for loop"

### coding-8 (5 options)
- L1 q2 "Which method adds a new item to the end of a list?" | ".remove()"
- L1 q3 "What does len(fruits) return if fruits = ["apple", "ban..." | "0"
- L3 q1 "What does calculate_area(5, 3) return, given def calcul..." | "None"
- L3 e2 "What does the same function return for greet("Sam", "He..." | ""Hello, Sam!""
- L12 e2 "What would student["age"] return, based on the example ..." | ""Sam""

### computerscience-9 (14 options)
- L1 q1 "What is the time complexity of binary search on a sorte..." | "O(n²)"
- L1 e2 "What is the worst-case time complexity of bubble sort?" | "O(log n)"
- L2 q1 "What is the output of print(3 ** 2)?" | "5"
- L2 q2 "What is the output of print(7 // 2)?" | "1"
- L2 e1 "What is printed by the following code? nums = [3, 7, 2,..." | "9"
- L2 e5 "What is the output of the following code? x = 5\ny = 2\..." | "2"; "3"
- L4 q1 "How many different values can be represented by an 8-bi..." | "255"
- L5 q1 "What term describes the number of bits used to represen..." | "Resolution"
- L6 q2 "Which CPU component performs arithmetic and logical ope..." | "Control Unit (CU)"; "Cache"
- L6 e3 "Which CPU component manages the fetch-decode-execute cy..." | "Arithmetic Logic Unit (ALU)"; "Cache"
- L10 q1 "Which SQL keyword is used to choose which fields (colum..." | "WHERE"

### coding-9 (5 options)
- L2 e3 "Which block runs only if no exception was raised in the..." | "finally"
- L12 q3 "What mode letter opens a file for writing in Python?" | "r"
- L13 e2 "What Python keyword defines what happens if an error oc..." | "try"
- L17 q1 "What does a stack data structure follow?" | "FIFO (First In, First Out)"
- L17 q3 "What does a queue data structure follow?" | "LIFO (Last In, First Out)"

### computerscience-10 (22 options)
- L1 q1 "Which Python keyword is used to define a function or pr..." | "return"
- L2 e3 "What is the Big O time complexity of bubble sort in the..." | "O(log n)"
- L2 e5 "What is the Big O time complexity of binary search on a..." | "O(n²)"
- L3 q1 "What is the output of an AND gate when both of its inpu..." | "0"
- L3 q2 "What is the output of an OR gate when both of its input..." | "1"
- L3 e1 "What is the output of a NAND gate when both of its inpu..." | "1"
- L3 e3 "Which single logic gate is equivalent to an AND gate im..." | "XOR gate"
- L3 e5 "A circuit has the logic Q = (A OR B) AND (NOT C). What ..." | "1"
- L5 e2 "Which register temporarily holds data or an instruction..." | "Current Instruction Register (CIR)"
- L5 e3 "Which bus is used to carry a memory address from the CP..." | "Data bus"
- L6 q1 "What type of translator converts and executes source co..." | "Compiler"; "Assembler"
- L6 q2 "What type of translator converts an entire program into..." | "Interpreter"; "Assembler"
- L7 q1 "Which UK law makes it a criminal offence to gain unauth..." | "Data Protection Act 2018"; "Copyright, Designs and Patents Act 1988"
- L7 q2 "Which UK law controls how organisations must collect, s..." | "Computer Misuse Act 1990"; "Copyright, Designs and Patents Act 1988"
- L7 e3 "A company keeps a customer's personal data for far long..." | "Computer Misuse Act 1990"; "Copyright, Designs and Patents Act 1988"
- L8 q2 "Which web technology is primarily used to control the v..." | "JavaScript"
- L8 e4 "Which web technology is primarily used to add interacti..." | "CSS"

### coding-10 (4 options)
- L5 q3 "What is the time complexity of this function? def get_f..." | "O(n^2)"
- L5 e1 "What is the time complexity of the has_duplicate functi..." | "O(n log n)"
- L5 e4 "Which time complexity would you expect for merge sort, ..." | "O(n^2)"; "O(1)"

## Appendix 2. Code with missing line breaks or literal "\n"
- computerscience-6: L4 lesson, q3, e1, e3; L5 e1, e2
- computerscience-8: L2 lesson, q1, q4, e1, e4
- computerscience-9: L2 e1, e2, e5 (literal "\n")
- computerscience-10: L1 e1, e4; L2 e1 (literal "\n")
- coding-5: L18 lesson, q3
- coding-6: L13 lesson, q5, e1, e2, e3
- coding-7: L1 e3; L2 e1; L3 e1, e3; L4 e1; L5 q3, e1, e3; L6 e1, e4
- coding-8: L4 e2; L6 q1, q3, e1, e2; L7 q2; L8 e1
- coding-9: L6 e3 (class written inline)

## Appendix 3. Items whose list answers the label cleaner damages
- computerscience-7: L2 e1, L2 e3, L3 q3
- computerscience-8: L1 e3
- computerscience-9: L1 e1
- coding-9: L3 e1, L3 e2, L4 q2
- coding-10: L1 q1, L1 e1, L3 e2, L10 e2
