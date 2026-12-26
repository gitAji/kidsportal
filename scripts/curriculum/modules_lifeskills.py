# Life Skills, Grades 1 to 3: modules 3 and 4.
NEW_SUBJECTS = {}


def L(name, lesson, checks, quiz, exam):
    return {'name': name, 'lesson': lesson, 'checks': checks, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('lifeskills-1', 3, 'Home and School', [
        L('Helping at Home',
          ['Everyone at home can help.', 'You can lay the table before a meal.', 'You can water a plant.', 'You can put your shoes away.', 'Ask a grown-up which job is safe for you.', 'Hot pans and sharp knives are for grown-ups.', 'Helping makes the work finish sooner.', 'Saying thank you makes helpers feel good.'],
          [(1, 'table', 'roof', 'road'), (5, 'knives', 'spoons', 'cushions')],
          """Which job can a child do?|lay the table|fix the wires|drive the car|climb the roof
             What can you water?|a plant|a television|a book|a bed
             Who should use a sharp knife?|a grown-up|a baby|a small child|a puppy
             Where do your shoes go?|in their place|on the table|in the sink|on the stairs
             Why do we help at home?|to share the work|to make a mess|to hide things|to stay up late
             What should you do if a job looks unsafe?|ask a grown-up|try it quickly|do it alone|hide it
             What can you say when someone helps?|thank you|go away|not now|that is mine
             Which is safe to carry?|a few napkins|a boiling pot|a glass tank|a hot iron
             ORDER|Lay the table.|wipe it|put plates|add spoons|bring water
             PAIRS|Match the job to the thing.|water=plant|fold=towel|wipe=table""",
          """Helping at home is the job of|everyone|only one person|only visitors|nobody
             A good job for you is|putting toys away|lighting the stove|using bleach|fixing a plug
             When many people help, work is|finished sooner|never done|much harder|lost
             A spill on the floor should be|wiped up|left there|jumped in|covered with toys
             A dirty plate goes|by the sink|under the bed|in the bag|on the chair
             Before helping with food you|wash your hands|run outside|take off socks|shut your eyes
             Which is not for children?|a hot pan|a soft cloth|a plastic cup|a small basket
             If you break something, you should|tell a grown-up|hide the pieces|blame a friend|pick up glass
             Helping without being asked is|kind|rude|silly|unfair
             ORDER|Water a plant.|fill the can|walk to the pot|pour gently|put it back"""),
        L('Listening and Taking Turns',
          ['Good listeners look at the speaker.', 'They keep their hands still.', 'They wait until the other person finishes.', 'Then they take a turn to speak.', 'In class you can raise your hand.', 'In games everyone gets a turn.', 'Waiting can be hard, but it is fair.', 'If you do not understand, ask a question.'],
          [(4, 'hand', 'foot', 'bag'), (6, 'fair', 'silly', 'loud')],
          """A good listener looks at|the speaker|the floor only|a screen|the window
             In class, to speak you can|raise your hand|shout loudly|stand on a chair|tap a friend
             When a friend is talking you|wait to speak|talk over them|walk away|cover your ears
             Taking turns is|fair|unkind|boring only|against the rules
             In a game, who gets a turn?|everyone|only the winner|only the tallest|the loudest
             If you do not understand you can|ask a question|pretend forever|get angry|leave
             While listening, hands should be|still|banging|waving about|over the eyes
             What helps you wait?|counting quietly|grabbing|stamping|pushing
             ORDER|Join a talk politely.|listen|wait|raise hand|speak
             PAIRS|Match the body part to its job.|ears=listen|eyes=look|mouth=speak""",
          """Listening shows that you|care|are cross|are asleep|are hiding
             If two people talk at once|it is hard to hear|all is clear|the room is quiet|nobody speaks
             Your friend wants the swing too. You|take turns|keep it all day|push them|cry until they go
             After the speaker finishes|you may reply|you must run|you shout|you shut the door
             Which is good listening?|nodding and looking|playing with a toy|humming loudly|turning away
             When someone else is chosen, you|wait for your turn|sulk and shout|take over|stop them
             A question helps you|understand|forget|win a prize|fall asleep
             In a line, the fair thing is to|stay in your place|squeeze to the front|push back|swap bags
             Interrupting often makes others feel|unheard|proud|rested|taller
             ORDER|Play a board game.|sit down|roll on your turn|move your piece|pass the dice"""),
        L('Making Friends',
          ['A friend is someone who is kind to you.', 'You can start by saying hello.', 'Tell them your name.', 'Ask them to play.', 'Friends share and take turns.', 'Friends can like different things.', 'If friends fall out, they can talk calmly.', 'Include someone who is left out.'],
          [(1, 'hello', 'nothing', 'goodbye'), (7, 'left', 'sent', 'paid')],
          """How can you start a friendship?|say hello|take their bag|stay silent forever|frown at them
             What can you tell a new friend?|your name|your secret codes|nothing at all|a rude word
             A kind friend|shares|snatches|teases|leaves you out
             Someone sits alone. You can|ask them to join|laugh at them|move away|point and stare
             Friends can like|different things|only one thing|nothing|your things only
             After an argument, friends can|talk calmly|never speak|hit each other|tear things
             A friend drops their books. You|help pick them up|step over them|kick them|walk off
             Which is unkind?|calling names|sharing crayons|saying sorry|waiting
             ORDER|Meet someone new.|smile|say hello|give your name|ask to play
             PAIRS|Match the deed to the word.|sharing=kind|helping=caring|teasing=unkind""",
          """A good friend listens when you|talk|are not there|sleep|leave
             If your friend wins a game you can|say well done|spoil the board|shout cheat|stop playing
             If you hurt a friend you should|say sorry|blame them|hide|laugh
             It is fine to have|more than one friend|no kind friends|only rich friends|friends who bully
             If a friend asks you to do something unsafe|say no and tell|do it quickly|keep it secret|dare others
             A new child joins your class. You|show them around|ignore them|take their seat|whisper about them
             Friends do not have to be|the same as you|kind|honest|gentle
             Which shows friendship?|taking turns|grabbing|shoving|mocking
             If a game has rules, friends|follow them together|change them to win|break them|hide them
             ORDER|Make up after a quarrel.|calm down|say sorry|listen|play again"""),
        L('Looking After My Things',
          ['My things need care.', 'Put a cap back on a pen so it does not dry.', 'Turn book pages gently.', 'Write your name on your bag.', 'Keep water bottles closed.', 'Return what you borrow.', 'Mend or reuse things when you can.', 'Ask before you use something that is not yours.'],
          [(2, 'gently', 'roughly', 'wetly'), (5, 'borrow', 'break', 'lose')],
          """Why put the cap on a pen?|so it does not dry|so it breaks|so it is lost|so it leaks
             How should you turn pages?|gently|by tearing|with wet hands|by pulling hard
             Why write your name on your bag?|so it can be returned|so it gets heavier|to spoil it|to hide it
             A borrowed pencil should be|returned|kept|thrown away|chewed
             Before using a friend's crayons you|ask first|grab them|hide them|break one
             An open water bottle in a bag can|spill|sing|grow|vanish
             A torn page can be|mended with tape|thrown at others|scribbled on|soaked
             Where do library books belong?|back in the library|in a puddle|under a shoe|in the bin
             ORDER|Put your things away.|check the floor|collect them|pack the bag|hang it up
             PAIRS|Match the thing to its care.|pen=cap it|book=turn gently|bottle=close it""",
          """Looking after things helps them|last longer|break sooner|get lost|smell
             A broken toy may be|mended|stamped on|hidden in food|thrown at a wall
             Something that is not yours is|borrowed or someone else's|yours now|free to break|rubbish
             If you lose a borrowed item you should|tell the owner|say nothing|blame the cat|take another
             Which keeps a book safe?|a clean shelf|the rain|a bath|the floor by the door
             Using both sides of paper|saves paper|wastes paper|tears it|hides it
             A coat should be|hung up|left on the floor|dragged|stood on
             Sharp pencils should be carried|point down|point at friends|in your mouth|while running
             Before going home, check that you|have your things|leave your bag|swap shoes|hide books
             ORDER|Borrow a ruler.|ask|use it|say thank you|give it back"""),
    ]),
    ('lifeskills-1', 4, 'Looking After Myself and Others', [
        L('Sleep and Rest',
          ['Sleep helps your body grow.', 'It helps your brain remember.', 'Children your age need about ten hours each night.', 'Go to bed at the same time each day.', 'Put screens away before bed.', 'A quiet, dark room helps.', 'A bath or a story can help you settle.', 'Rest helps you feel ready to learn.'],
          [(0, 'grow', 'shrink', 'melt'), (4, 'screens', 'pillows', 'teeth')],
          """Sleep helps your body|grow|shrink|itch|freeze
             Before bed it is best to put away|screens|your pillow|your blanket|your pyjamas
             A good place to sleep is|quiet and dark|loud and bright|wet|crowded
             A child your age needs about|ten hours|one hour|two hours|no sleep
             What can help you settle?|a calm story|a loud game|a fizzy drink|jumping
             When you are very tired you may|feel grumpy|learn faster|never yawn|run better
             Bedtime should be|about the same daily|any time|at sunrise|only on Sunday
             Which is a sign you need rest?|yawning|clapping|skipping|singing
             ORDER|Get ready for bed.|bath|pyjamas|brush teeth|story
             PAIRS|Match the time to the action.|morning=wake up|evening=quiet down|night=sleep""",
          """Sleep helps the brain to|remember|forget everything|stop forever|get smaller
             Which is best just before bed?|reading quietly|a scary film|a sugary snack|running
             A bright screen at night can|keep you awake|help you sleep|clean the room|feed you
             If you cannot sleep you can|breathe slowly|jump on the bed|shout|switch on a game
             After good sleep you feel|ready|dizzy|cross|heavy
             Resting is important when you are|ill|winning|eating|drawing
             In the morning it helps to|open the curtains|stay under covers all day|skip breakfast|hide
             Which needs the most sleep?|a baby|a grown-up|a teacher|a parent
             Going to bed very late can make mornings|hard|easy|shorter for others|sunny
             ORDER|Start your day.|wake up|stretch|wash|eat breakfast"""),
        L('Asking for Help',
          ['Everyone needs help sometimes.', 'Asking for help is brave and sensible.', 'Choose a grown-up you trust.', 'A parent or a teacher can help.', 'Say clearly what is wrong.', 'If the first person is busy, tell another.', 'Some problems are too big to solve alone.', 'Keep asking until you are heard.'],
          [(1, 'brave', 'naughty', 'rude'), (2, 'trust', 'fear', 'chase')],
          """Who can help you at school?|a teacher|a stranger outside|a poster|a chair
             Asking for help is|sensible|shameful|naughty|a waste
             You should choose a grown-up you|trust|have never met|are scared of|cannot see
             When asking, say|what is wrong|nothing|a made-up story|only no
             If your teacher is busy you can|wait or tell another|give up|run away|cry in secret
             You are lost in a shop. Ask|a shop worker|someone to drive you|to leave the shop|nobody
             A friend is badly hurt. You|fetch an adult|walk away|move them roughly|laugh
             A secret that makes you worried should be|told to a trusted adult|kept always|shouted at friends|written and lost
             ORDER|Ask for help in class.|raise your hand|wait|explain|say thank you
             PAIRS|Match the problem to the helper.|sum is hard=teacher|tooth hurts=dentist|fire=firefighter""",
          """Big problems should be|shared with an adult|kept inside|ignored|fought alone
             Which is a trusted adult for most children?|a parent or carer|an unknown caller|a passing driver|an online stranger
             If someone does not listen the first time|tell someone else|stop for good|shout rude words|hide all day
             To get help quickly, speak|clearly|in a whisper only|in riddles|with your mouth full
             Grown-ups can help when you are|scared|invisible|a car|a tree
             Which is a good way to start?|I need help with this|You are bad|Go away|Nothing happened
             Helping others get help is|caring|telling tales|unfair|unwise
             If you feel unwell at school you|tell the teacher|hide in the toilet|go home alone|eat more
             It is okay to|not know something|never ask|be rude for help|take over
             ORDER|Get help for a hurt friend.|stay calm|find an adult|say what happened|wait nearby"""),
        L('Caring for Animals',
          ['Animals are living things with feelings.', 'Pets need food and clean water.', 'They need shelter and care.', 'Touch an animal gently.', 'Do not pull tails or ears.', 'Ask the owner before you touch a pet.', 'Leave a sleeping or eating animal alone.', 'Wild animals are best watched from far away.'],
          [(1, 'water', 'paint', 'soap'), (3, 'gently', 'roughly', 'loudly')],
          """What do pets need every day?|food and water|toys made of glass|sweets|loud noise
             How should you touch a pet?|gently|by the tail|by squeezing|with a stick
             Before touching a dog you should|ask the owner|run at it|shout|grab its ears
             A sleeping cat should be|left alone|woken with water|poked|carried off
             Wild animals are best|watched from far|chased|taken home|fed sweets
             Animals have|feelings|wheels|switches|no needs
             A pet's water bowl should be|clean|empty|full of sand|upside down
             Shelter keeps an animal|safe and dry|hungry|awake always|cold
             ORDER|Feed a pet.|wash the bowl|add food|put it down|wash your hands
             PAIRS|Match the animal to its home.|bird=nest|fish=water|dog=kennel""",
          """Which is unkind to animals?|throwing stones|giving water|being quiet|watching calmly
             A dog that growls wants you to|keep away|hug it|pull its fur|sit on it
             After touching an animal you should|wash your hands|rub your eyes|eat at once|lick them
             A bird's nest should be|left as it is|taken apart|carried home|shaken
             If you find a hurt animal|tell a grown-up|pick it up fast|kick it|leave it in the road on purpose
             A pet that is eating should be|left in peace|pulled away|teased|covered
             Living things need|care|to be ignored|to be thrown|to be painted
             Which is a pet?|a kitten|a tiger in the wild|a shark|a crocodile
             Keeping a pet means caring|every day|once a year|only on holidays|when bored
             ORDER|Meet a friendly dog.|ask the owner|stand still|let it sniff|stroke gently"""),
        L('Trying Again',
          ['Nobody does everything right the first time.', 'Mistakes help us learn.', 'Stop and take a breath.', 'Think about what went wrong.', 'Try a different way.', 'Practice makes things easier.', 'Ask for a tip if you are stuck.', 'Be proud of trying.'],
          [(1, 'learn', 'sleep', 'shrink'), (5, 'easier', 'colder', 'heavier')],
          """Mistakes help us|learn|stop|hide|shrink
             When something is hard you can|try again|give up at once|tear it up|blame others
             Practice makes things|easier|impossible|disappear|louder
             If you feel cross, first|take a breath|throw it|shout at a friend|slam the door
             After a mistake, think about|what went wrong|who to blame|hiding it|quitting
             If one way does not work|try another way|do it again the same|stop forever|cry all day
             When stuck you can|ask for a tip|copy without asking|pretend|walk out
             You can be proud of|trying|snatching|not starting|mocking
             ORDER|Try a hard puzzle.|look closely|try a piece|turn it|try again
             PAIRS|Match the thought to a better one.|I can't=I can't yet|It's too hard=I will try a part|I failed=I learned""",
          """Learning to ride a bicycle takes|practice|one second|no effort|luck only
             A friend makes a mistake. You|encourage them|laugh|point|tell everyone
             Which thought helps?|I can get better|I am useless|Never again|It is pointless
             Big jobs are easier when you|take small steps|rush it all|skip parts|close your eyes
             If you spill paint while learning|clean up and go on|stop painting forever|hide it|blame the brush
             Trying something new can feel|a bit scary at first|always easy|like sleeping|wrong
             Being patient means|keeping going calmly|shouting quickly|quitting early|rushing
             Who makes mistakes?|everyone|only children|only teachers|nobody
             A hard word can be read by|sounding it out|skipping the book|guessing wildly|closing it
             ORDER|Fix a fallen block tower.|breathe|make a wide base|add blocks slowly|check it stands"""),
    ]),
    ('lifeskills-2', 3, 'Feelings and Friends', [
        L('Calming Big Feelings',
          ['Everyone feels angry or upset sometimes.', 'Feelings are not wrong, but hurting others is.', 'Notice the signs, like a hot face or tight fists.', 'Stop before you act.', 'Breathe in slowly and count to five.', 'Move to a quiet place if you can.', 'Tell someone what you feel using words.', 'When you are calm, solve the problem.'],
          [(4, 'five', 'zero', 'million'), (6, 'words', 'fists', 'kicks')],
          """Which is a sign of anger?|tight fists|sleepy eyes|cold toes|a slow yawn
             When very angry, first|stop|hit|shout|throw
             Slow breathing helps you|calm down|get angrier|run faster|sleep in class
             It is okay to feel angry but not to|hurt others|say so|breathe|walk away
             A good way to share a feeling is|I feel upset because|You are horrid|a hard push|saying nothing for weeks
             A quiet place helps you|cool off|break things|start a fight|forget to eat
             When should you solve the problem?|when calm|while shouting|while crying hard|never
             Who can help with big feelings?|a trusted adult|a stranger|a television|a pillow only
             ORDER|Calm yourself.|stop|breathe in|count to five|talk
             PAIRS|Match the feeling to a helpful action.|angry=breathe slowly|sad=talk to someone|worried=share the worry""",
          """Feelings are|a normal part of life|always bad|only for babies|to be hidden always
             A friend knocks over your tower. First you|take a breath|knock theirs|scream|bite
             Counting to five gives you time to|think|forget your name|fall over|finish lunch
             Which is safe when angry?|squeezing a cushion|kicking a friend|throwing a chair|slamming fingers
             If someone else is angry you can|give them space|tease them|shout back|laugh
             A calm voice usually|helps others calm|starts a fight|hurts ears|stops listening
             Holding in worries for long can make you feel|worse|lighter|taller|stronger
             After losing your temper you can|say sorry|pretend forever|blame the clock|hide all week
             Which word names a feeling?|frustrated|table|yellow|quickly
             ORDER|Make things right.|calm down|say what happened|say sorry|agree a fix"""),
        L('Being a Good Friend',
          ['Good friends are honest and kind.', 'They keep promises.', 'They listen when you are sad.', 'They cheer when you do well.', 'They do not force you to do unsafe things.', 'Friends can disagree and still be friends.', 'Teasing that hurts is not friendship.', 'You can have new friends and old ones too.'],
          [(1, 'promises', 'secrets', 'sweets'), (6, 'hurts', 'helps', 'heals')],
          """A good friend is|honest|sneaky|cruel|bossy
             Keeping a promise means|doing what you said|forgetting it|changing it in secret|telling lies
             Your friend is sad. You|listen|walk off|laugh|change the game loudly
             Your friend wins a prize. You|cheer for them|spoil it|say it is unfair|stop talking
             A friend who dares you to climb a wall|should be told no|must be obeyed|is being safe|deserves a prize
             Friends who disagree can|still be friends|never meet|fight to decide|take sides to hurt
             Teasing that hurts is|not friendly|a gift|a promise|a good game
             Telling the truth kindly is|helpful|rude always|a trick|teasing
             ORDER|Comfort a friend.|notice|sit with them|listen|offer help
             PAIRS|Match the action to what it shows.|keeping a promise=trust|listening=care|sharing=kindness""",
          """Trust grows when friends|tell the truth|tell lies|gossip|break promises
             If a friend says stop, you|stop|carry on|do it louder|ask others to join
             Leaving someone out on purpose is|unkind|fair|clever|polite
             A friend borrowed your book and tore it. You|talk about it calmly|tear their book|never speak|tell lies about them
             Which is not a mark of friendship?|making you feel small|sharing|waiting for you|helping you
             A secret about danger should be|told to an adult|kept forever|sold|joked about
             To make a new friend you can|join in kindly|take over the game|boast|demand
             Saying well done when you are a bit jealous is|generous|dishonest always|silly|rude
             If friends ask you to be mean to someone|say no|join in|lead it|film it
             ORDER|Sort out a quarrel.|cool down|each speaks|find a fair plan|try it"""),
        L('Respecting Differences',
          ['People look, speak and live in different ways.', 'Families can be big or small.', 'People celebrate different festivals.', 'Some people use a wheelchair, glasses or hearing aids.', 'Everyone deserves respect.', 'It is fine to ask a polite question.', 'Never make fun of how someone looks or talks.', 'Differences make our class interesting.'],
          [(4, 'respect', 'sweets', 'homework'), (6, 'fun', 'soup', 'tea')],
          """Who deserves respect?|everyone|only friends|only adults|only people like me
             Families can be|big or small|only big|only small|all the same
             Someone eats different food at lunch. You|show kind interest|say yuck|hide it|laugh
             A classmate uses a wheelchair. You|include them|push the chair without asking|leave them out|stare and point
             Making fun of an accent is|hurtful|friendly|helpful|polite
             People may celebrate|different festivals|no days at all|only your festival|only birthdays
             If you are curious you can|ask politely|whisper and point|mock|demand
             A class with differences is|interesting|worse|not a class|unsafe
             ORDER|Welcome a new classmate.|smile|greet them|learn their name|include them
             PAIRS|Match the aid to what it helps.|glasses=seeing|hearing aid=hearing|wheelchair=moving""",
          """Saying someone's name correctly shows|respect|anger|boredom|nothing
             If someone speaks another language too|that is a skill|that is wrong|correct them always|ignore them
             Before pushing a wheelchair you|ask first|just push|lift it|sit on it
             Which is unfair?|choosing teams by skin colour|taking turns|sharing|listening to all
             A friend prays in a different way. You|respect it|make fun|stop them|copy to tease
             If others mock someone you can|tell an adult|join in|cheer|film it
             Being different is|normal|a mistake|a fault|against the rules
             A polite question begins with|May I ask|Why are you weird|Tell me now|Stop that
             We can learn from people who are|not the same as us|invisible|imaginary|asleep
             ORDER|Share a festival.|listen|ask politely|join if invited|say thank you"""),
        L('Saying No Safely',
          ['Your body belongs to you.', 'You can say no to a touch you do not like.', 'You can say no to an unsafe dare.', 'Use a clear, loud voice.', 'Move away from the danger.', 'Tell a trusted adult at once.', 'Secrets that make you feel bad should be told.', 'It is never your fault when you ask for help.'],
          [(3, 'loud', 'silent', 'sleepy'), (5, 'adult', 'pet', 'toy')],
          """You can say no to|a touch you dislike|washing your hands|a seat belt|a doctor with your parent nearby
             To say no, use a|clear voice|tiny nod|silent wish|yes and smile
             After saying no, you can|move away|stay close|follow them|keep it secret
             Then you should tell|a trusted adult|nobody|only a toy|the person again only
             A friend dares you to cross a busy road. You|say no|run across|shut your eyes and go|dare them back
             A secret that makes you feel bad is|one to tell|one to keep|a game|a gift
             If something happens, it is|not your fault for telling|your fault for telling|best forgotten|a joke
             Which adult could help?|a teacher|an unknown caller|a stranger online|someone offering gifts
             ORDER|Stay safe.|say no|move away|find an adult|tell what happened
             PAIRS|Match the situation to your answer.|unsafe dare=No, thank you|kind game=Yes, please|unwanted tickle=Stop it""",
          """Your body belongs to|you|your friends|a stranger|nobody
             If someone does not stop when asked|get an adult|give up|laugh along|keep quiet
             A safe surprise is one that|is soon shared and happy|must never be told|makes you scared|hurts
             An adult asks you to keep a worrying secret from your parents. You|tell a trusted adult|promise to keep it|hide|accept a gift
             Saying no to unsafe things is|sensible|rude|cowardly|wrong
             A stranger asks you to help find a puppy. You|say no and go to your adult|get in the car|follow them|give your address
             You should know a grown-up's|name and phone number|shoe size|bank code|favourite colour only
             If the first adult does not listen|tell another|stop trying|blame yourself|run off alone
             Online, if a message makes you uneasy|show an adult|reply with your address|delete and forget|send a photo
             ORDER|If you are lost.|stop|stay in a safe place|find a helper|give your adult's name"""),
    ]),
    ('lifeskills-2', 4, 'Health and Home', [
        L('Balanced Meals',
          ['Food gives us energy to grow and play.', 'Eat many colours of fruit and vegetables.', 'Rice, bread and roti give energy.', 'Beans, eggs, fish and lentils help build the body.', 'Milk and curd help bones and teeth.', 'Water is the best drink.', 'Sweets and fizzy drinks are sometimes foods.', 'Breakfast helps you start the day.'],
          [(4, 'bones', 'shoes', 'hair'), (5, 'Water', 'Syrup', 'Cola')],
          """Which helps build the body?|lentils|candy floss|fizzy pop|ice lolly
             Which gives energy?|rice|water|salt|ice
             Milk helps our|bones and teeth|shoes|shadows|hair colour
             The best drink for thirst is|water|cola|syrup|sweet tea
             Which is a sometimes food?|sweets|carrots|beans|bananas
             Eating many colours means|more kinds of goodness|only red food|painting food|eating crayons
             Which meal starts the day?|breakfast|dinner|supper|late snack
             Which is a vegetable?|spinach|biscuit|cheese|egg
             ORDER|Make a fruit bowl.|wash hands|wash fruit|cut with an adult|serve
             PAIRS|Match the food to its main help.|rice=energy|beans=building|milk=strong bones""",
          """A balanced plate has|different kinds of food|only sweets|only bread|only juice
             Fruit and vegetables help you stay|healthy|sleepy|thirsty|dusty
             Too much sugar can harm your|teeth|shoes|pencils|chair
             When it is very hot you need|more water|less water|salt only|no drinks
             Which is the healthier snack?|an apple|a bag of sweets|a cream cake|fried chips
             Eggs and fish are good for|building the body|cleaning floors|tying laces|nothing
             Before eating you should|wash your hands|run a race|shake the table|skip water
             Skipping breakfast can make you feel|tired|stronger|taller|quicker
             Some people cannot eat certain foods because of|allergies|shoes|weather only|their names
             ORDER|A day of meals.|breakfast|lunch|snack|dinner"""),
        L('Keeping Active',
          ['Our bodies are made to move.', 'Exercise makes the heart and muscles strong.', 'Running, dancing and cycling are exercise.', 'Aim to be active for an hour each day.', 'Warm up before you play hard.', 'Drink water when you exercise.', 'Wear shoes that suit the activity.', 'Rest if you feel dizzy or hurt.'],
          [(1, 'heart', 'hat', 'bag'), (4, 'Warm', 'Sleep', 'Sit')],
          """Exercise makes your heart|strong|flat|smaller|quiet forever
             Which is exercise?|dancing|sitting with a screen|sleeping|reading in bed
             How long should you be active each day?|about an hour|one minute|all night|never
             Before hard play you should|warm up|eat a big meal|hold your breath|sit still
             While exercising, drink|water|fizzy drinks only|nothing|soup boiling hot
             If you feel dizzy you should|rest and tell an adult|run faster|hide it|spin
             Good shoes for running help you|stay safe|slip|trip|lose
             After running, your heart beats|faster|not at all|backwards|more slowly than asleep
             ORDER|Play safely.|warm up|play|slow down|drink water
             PAIRS|Match the activity to what you need.|swimming=swimsuit|cycling=helmet|cricket=bat""",
          """Which gets you moving?|skipping rope|watching television|lying down|texting
             Playing outside helps your body and your|mood|bus ticket|homework fairy|shoe size
             Who needs exercise?|people of all ages|only athletes|only children|only dogs
             A helmet protects your|head|toes|elbow only|bag
             Stretching gently helps your|muscles|hairstyle|lunch box|pencil
             Too much screen time can leave less time to|move and play|breathe|blink|have a name
             If you are hurt during a game|stop and get help|play on|hide it|blame the ball
             When it is very sunny you can play|in the shade|at midnight only|indoors forever|without water
             Walking to a nearby place is|good exercise|harmful always|not moving|a rest
             ORDER|Cool down after sport.|slow to a walk|stretch|drink water|rest"""),
        L('My Name, Address and Emergencies',
          ['Learn your full name.', 'Learn the name of a parent or carer.', 'Learn one phone number by heart.', 'Know the name of your street or village.', 'An emergency is when someone is in danger.', 'Know the emergency number where you live.', 'Stay calm and speak clearly on the phone.', 'Never call emergency numbers as a game.'],
          [(4, 'danger', 'school', 'bed'), (7, 'game', 'job', 'test')],
          """Which should you learn by heart?|a parent's phone number|every bus time|a shop's prices|all car numbers
             An emergency is when someone is|in danger|bored|choosing a toy|a little hungry
             On an emergency call you should speak|clearly|in a silly voice|very fast|not at all
             Calling emergency numbers as a joke is|wrong|funny and fine|a game|helpful
             Who do you call for a fire?|the fire service|a baker|a tailor|a friend to watch
             Knowing your street name helps helpers|find you|forget you|feed a pet|paint it
             In an emergency, first|stay calm and get help|hide under toys|take photos|finish your game
             You should give your address to|an emergency helper|a stranger online|anyone who asks|a passing driver
             ORDER|Make an emergency call.|dial the number|say what happened|say where you are|listen and answer
             PAIRS|Match the helper to the problem.|doctor=illness|police=crime|firefighter=fire""",
          """Emergency numbers differ between|countries|chairs|colours|pencils
             While on an emergency call, hang up|when the helper says|straight away|before speaking|to play
             Which is an emergency?|a house filling with smoke|a lost crayon|a missed cartoon|an untied shoe
             If an adult nearby is free in an emergency|shout for them first|hide from them|wait a day|keep quiet
             Your full name helps others|identify you|cook|sleep|count
             It is safe to tell your address to|a police officer helping you|an unknown game player|a caller selling things|any stranger
             If smoke is in a room you should|get out and tell an adult|open cupboards|go to sleep|collect toys
             A good place to keep important numbers is|near the phone|in the bin|in your shoe|on the floor
             After calling for help you should|stay somewhere safe|wander off|switch off the phone|lock the helpers out
             ORDER|Leave a smoky room.|shout a warning|keep low|get outside|call for help"""),
        L('Saving Water and Power',
          ['Water and electricity are precious.', 'Turn off the tap while brushing your teeth.', 'Switch off lights when you leave a room.', 'Tell a grown-up about a dripping tap.', 'Use a bucket instead of a running hose.', 'Collect rain water for plants if you can.', 'Close the fridge door quickly.', 'Small habits add up.'],
          [(1, 'tap', 'light', 'door'), (2, 'lights', 'taps', 'shoes')],
          """While brushing your teeth, the tap should be|off|running|full blast|left for later
             When leaving a room you should|switch off the light|leave all on|close your eyes|open the fridge
             A dripping tap should be|reported to an adult|left for a year|covered with a book|turned more on
             Which uses less water?|washing with a bucket|a running hose|a very long shower|an open tap
             Rain water can be used for|watering plants|charging phones|cooking without boiling|cleaning teeth straight away
             The fridge door should be|closed quickly|left open|used as a fan|swung
             Electricity is used by|a fan|a wooden spoon|a paper book|a stone
             Saving small amounts often|adds up|does nothing|wastes more|breaks taps
             ORDER|Brush without wasting water.|wet the brush|turn off tap|brush|rinse briefly
             PAIRS|Match the habit to what it saves.|closing the tap=water|switching off the fan=electricity|using both sides=paper""",
          """Clean water is|precious|endless everywhere|useless|only for plants
             Who can save water?|everyone|only farmers|only grown-ups|only schools
             A fan running in an empty room|wastes power|saves power|cools nobody and costs nothing|makes water
             Washing vegetables in a bowl lets you|reuse the water on plants|lose all water|waste more|heat the house
             Which does not need electricity?|reading by a sunny window|television|electric fan|computer
             Never touch a switch with|wet hands|dry hands|a clean finger|an adult nearby
             A shorter shower saves|water|paper|shoes|books
             Charging a full phone all day|wastes power|makes more power|saves money always|fills a tank
             If you see a burst pipe|tell an adult quickly|play in it all day|ignore it|cover your eyes
             ORDER|Check before going out.|taps off|fans off|lights off|shut the door"""),
    ]),
    ('lifeskills-3', 3, 'Thinking and Deciding', [
        L('Setting Goals',
          ['A goal is something you want to achieve.', 'Choose a goal that is clear and small enough.', 'Read one book this week is a clear goal.', 'Break a big goal into steps.', 'Write the steps down.', 'Check your progress often.', 'If you fall behind, change the plan.', 'Celebrate when you reach the goal.'],
          [(3, 'steps', 'jokes', 'snacks'), (6, 'plan', 'name', 'weather')],
          """A goal is something you want to|achieve|forget|hide|avoid
             Which is the clearest goal?|read one book this week|be better|do things|try stuff someday
             A big goal is easier if you|break it into steps|do it all at once|keep it vague|never start
             Writing steps down helps you|remember them|lose them|skip them|hide them
             Checking progress shows|how far you have come|the weather|your height only|nothing
             If the plan is not working|change the plan|blame others|give up at once|hide the goal
             A goal that is too big can feel|discouraging|finished|small|easy
             Who sets your learning goals with you?|you and a helpful adult|a stranger|a television|nobody at all
             ORDER|Work towards a goal.|choose it|plan steps|practise|check progress
             PAIRS|Match the vague goal to a clearer one.|read more=read ten pages a day|be tidy=clear my desk each evening|get fit=skip for five minutes daily""",
          """A good goal tells you|what to do and by when|only a colour|nothing at all|who to blame
             The first step is usually|small and possible|the hardest one|left out|done last
             Reaching a goal often needs|regular practice|luck only|one giant leap|waiting
             If you miss one day you should|carry on the next day|stop for good|tear up the plan|say it failed
             Which is a learning goal?|learn five new words a week|own more toys|eat more sweets|stay up late
             A chart of progress can|keep you motivated|make you forget|do the work|change the goal itself
             Asking for advice about a goal is|wise|cheating|weak|pointless
             Comparing yourself only with others can|make you lose heart|finish your goal|write your steps|save time
             When you succeed you can|set a new goal|stop learning|hide it|undo it
             ORDER|Plan a school project.|pick a topic|find facts|make it|present it"""),
        L('Making Good Choices',
          ['Every day we make choices.', 'Stop and think before you decide.', 'Ask what could happen next.', 'Ask if it is safe, kind and honest.', 'Think about how others will feel.', 'For big choices, talk to a trusted adult.', 'A quick want is not always a good choice.', 'You can learn from a poor choice.'],
          [(1, 'think', 'shout', 'run'), (3, 'honest', 'noisy', 'fast')],
          """Before deciding you should|stop and think|rush|flip a shoe|copy anyone
             A good question to ask is|is it safe|is it loud|is it shiny|is it first
             Thinking about what happens next is called thinking about|consequences|colours|shapes|spellings
             For a big choice you can|talk to a trusted adult|choose in secret|let a stranger decide|guess
             You find money in the classroom. An honest choice is to|hand it to the teacher|pocket it|spend it|hide it
             Homework or games first? A sensible plan is|work, then play|play until midnight|neither ever|tear the homework
             Choosing to include someone is|kind|unsafe|dishonest|selfish
             A poor choice can be|learned from|never discussed|repeated on purpose|hidden forever
             ORDER|Make a decision.|stop|think of options|weigh results|choose
             PAIRS|Match the choice to the result.|sleeping early=feeling fresh|skipping breakfast=feeling hungry|practising=improving""",
          """Which choice is safest near a deep pond?|stay back with an adult|jump in|lean far over|push a friend
             If friends all choose something wrong|choose what is right|follow them|cheer them|blame them after joining
             Listing good and bad points helps you|compare options|avoid thinking|lose time only|forget
             A choice that hurts someone's feelings is|not a kind one|always fair|harmless|brave
             You broke a cup. The honest choice is|tell what happened|blame the cat|hide the pieces|say nothing
             Wanting something right now can|cloud your thinking|make you wiser|stop all mistakes|cost nothing
             Who is responsible for your own choices?|you|your shoes|the weather|the clock
             If unsure whether something is safe|ask first|try it quickly|dare a friend|assume so
             After a good choice you might feel|calm and proud|guilty|worried|ashamed
             ORDER|Solve a problem.|name it|list ideas|try one|see if it worked"""),
        L('Peer Pressure',
          ['Peers are people about your own age.', 'Peer pressure is when they push you to do something.', 'Some pressure is good, like joining a reading club.', 'Some is harmful, like breaking a rule.', 'Say no calmly and clearly.', 'Suggest a different activity.', 'Walk away if they keep pushing.', 'Real friends accept your no.'],
          [(0, 'age', 'house', 'shoes'), (7, 'accept', 'ignore', 'mock')],
          """Peers are people|about your age|much older only|from books|who are your parents
             Peer pressure means others|push you to do things|measure your height|cook for you|teach your class
             Which is good pressure?|encouraging you to practise|daring you to steal|urging you to lie|telling you to bully
             A calm way to refuse is|No, I don't want to|You are all silly|Fine, just once|saying nothing and joining
             If they keep pushing|walk away|give in|push them|cry and join
             Offering another idea can|change the game|start a fight|make it worse always|hide the problem
             Real friends|accept your no|leave you for saying no|force you|mock you
             If you feel pressured online|tell a trusted adult|do what they ask|send your photo|keep it secret
             ORDER|Refuse a bad idea.|think|say no|suggest something else|walk away
             PAIRS|Match the pressure to its kind.|join my study group=helpful|skip class with us=harmful|try our team=helpful""",
          """You may want to follow others so that you|fit in|grow taller|save water|learn to swim
             Which is harmful pressure?|call her names too|come and play chess|share your idea|try the salad
             Standing up for your choice shows|courage|weakness|rudeness|laziness
             A group laughs at someone. You|do not join in|laugh louder|record it|add a joke
             Friends who pressure you to break rules may|get you into trouble|keep you safe|help your marks|follow the rules
             It helps to have friends who|respect your choices|always dare you|never listen|make you lie
             Before agreeing to a dare, ask|could someone get hurt|is it loud|will it be quick|who has the best shoes
             Saying no with a steady voice|shows you mean it|means yes|is impolite|ends all friendships
             If you gave in once|you can still say no next time|you must always agree|it cannot be told|you are bad
             ORDER|Help a friend under pressure.|stand beside them|say let's go|leave together|tell an adult if needed"""),
        L('Learning from Mistakes',
          ['A mistake is not the end.', 'First, admit what happened.', 'Say sorry if someone was hurt.', 'Put right what you can.', 'Ask why it happened.', 'Plan what to do next time.', 'Be as kind to yourself as to a friend.', 'People who learn from mistakes get better.'],
          [(1, 'admit', 'hide', 'sell'), (6, 'kind', 'cruel', 'cold')],
          """The first step after a mistake is to|admit it|hide it|deny it|blame someone
             If someone was hurt you should|say sorry|laugh|walk off|say they are silly
             Putting it right might mean|cleaning up a spill|spilling more|hiding the cloth|leaving it
             Asking why it happened helps you|avoid it next time|feel worse only|forget|blame
             Which is a helpful thought?|next time I will check|I am always bad|it was their fault|I will never try
             Being kind to yourself means|not calling yourself names|not caring at all|skipping the apology|quitting
             A wrong answer in a test shows|what to practise|you cannot learn|the test is bad|you should stop
             Honest people|own their mistakes|invent excuses|change the story|blame the dog
             ORDER|Fix a mistake.|admit it|say sorry|put it right|plan ahead
             PAIRS|Match the mistake to a better habit.|forgot homework=write it in a diary|lost a pencil=keep a case|spoke over others=wait and listen""",
          """Scientists often learn from|tests that fail|never testing|copying|guessing once
             An apology is stronger when you|change what you do|repeat the act|say it while laughing|add but it was your fault
             Hiding a mistake usually makes it|worse|vanish|better|smaller
             A teammate drops a catch. You|say try again|shout at them|remove them|mock them
             Which helps you not forget again?|a reminder note|hoping only|blaming the clock|ignoring it
             After correcting work you should|understand the reason|copy and forget|throw it away|refuse to look
             Feeling bad about a mistake can help you|take care next time|stop learning|hide always|be unkind
             If you cannot fix it alone|ask for help|make it bigger|pretend|run away
             Trying again after failing shows|resilience|carelessness|bad manners|laziness
             ORDER|Improve a drawing.|look at it|spot one thing|change it|compare"""),
    ]),
    ('lifeskills-3', 4, 'Home, Money and Safety', [
        L('Needs and Wants',
          ['A need is something you must have to live well.', 'Food, water, shelter and clothes are needs.', 'A want is something nice but not essential.', 'A new toy is usually a want.', 'Money is limited, so needs come first.', 'Adverts try to make wants look like needs.', 'Wait a day before buying a want.', 'Sharing and repairing can save money.'],
          [(4, 'needs', 'toys', 'games'), (5, 'Adverts', 'Farmers', 'Clouds')],
          """Which is a need?|clean water|a video game|a second football|a sticker set
             Which is usually a want?|a new toy|food|shelter|warm clothes
             When money is limited, buy|needs first|wants first|the shiniest|whatever is advertised
             Adverts try to make you|want things|save everything|sleep|study
             Waiting a day before buying helps you|decide calmly|pay double|lose money|need it more
             A torn bag that can be sewn should be|repaired|thrown away at once|replaced with three|burnt
             Shelter means|a safe place to live|a kind of sweet|a game|a coin
             Needs are things we|must have|never use|only dream of|see on screens
             ORDER|Spend wisely.|list needs|count money|buy needs|save the rest
             PAIRS|Match the item to its kind.|medicine=need|toy drone=want|school shoes=need""",
          """Which pair are both needs?|food and a home|sweets and toys|a game and a comic|stickers and balloons
             A friend has a costly toy. It is|fine to want less|necessary to buy it|a need for all|free
             Borrowing a library book instead of buying|saves money|costs more|wastes paper|is not allowed
             The words only today in an advert aim to|rush you|help you think|give it free|save you time
             Which may be a need for one person and not another?|glasses|a toy sword|a sticker|a candy
             Spending all money on wants can mean|none for needs|more money|a bigger home|free food
             A thoughtful buyer asks|do I really need it|is it the loudest|who else has it|can I hide it
             Sharing a game with a cousin is|a good way to save|wasteful|unsafe|unfair
             Clothes that suit the weather are a|need|luxury only|joke|want only
             ORDER|Decide about a purchase.|notice the want|wait a day|check money|decide"""),
        L('Safety in the Kitchen',
          ['A kitchen has heat and sharp things.', 'Always have a grown-up with you.', 'Wash your hands before touching food.', 'Turn pan handles away from the edge.', 'Use dry oven gloves for hot things.', 'Keep water away from electric sockets.', 'Wipe spills so nobody slips.', 'If something burns you, cool it under running water and tell an adult.'],
          [(3, 'handles', 'spoons', 'curtains'), (6, 'slips', 'sings', 'sleeps')],
          """In the kitchen you should be|with a grown-up|alone with the stove|running|playing ball
             Pan handles should point|away from the edge|out into the room|at your face|to the floor
             For hot dishes use|dry oven gloves|bare hands|a wet tissue|your sleeve
             A small burn should be|cooled under running water|covered in butter|rubbed hard|ignored
             A spill on the floor should be|wiped up|left to dry for days|slid on|covered with paper only
             Before preparing food|wash your hands|stroke the pet|tie your shoes on the table|rub your eyes
             Keep electric things away from|water|air|light|walls
             A sharp knife should be used by|an adult or with close help|any small child alone|a baby|nobody ever
             ORDER|Help make a sandwich.|wash hands|take bread|add filling|clean up
             PAIRS|Match the danger to the safe action.|hot pan=use gloves|spill=wipe it|sharp knife=ask an adult""",
          """Which is a fire risk?|a cloth near a flame|a closed tap|a clean plate|a cold spoon
             Long hair near a stove should be|tied back|left loose|held over the pan|wet with oil
             Raw and cooked food should be|kept apart|mixed in one bowl|left in the sun|stored on the floor
             If a pan catches fire you should|get an adult and keep away|pour water on oil|carry it outside yourself|blow on it
             Which is safe for a child to do?|wash vegetables|fry in hot oil|use a sharp grater alone|drain boiling water
             Food left out too long can|make you ill|taste newer|grow safer|clean itself
             Gas smell in the kitchen means|tell an adult at once|light a match|switch things on|ignore it
             A first-aid kit is used for|small injuries|cooking|washing clothes|storing sweets
             Cupboards with cleaning liquids are|not for children|a play area|a snack shelf|for drinks
             ORDER|Treat a small burn.|move away from heat|cool under water|tell an adult|cover loosely"""),
        L('Looking After Pets',
          ['A pet depends on people.', 'It needs food, clean water and shelter.', 'It needs exercise and company.', 'Clean its home often.', 'Visit a vet when it is ill.', 'Learn what foods are unsafe for it.', 'Handle it gently and wash your hands after.', 'A pet is a promise for many years.'],
          [(4, 'vet', 'chef', 'pilot'), (7, 'years', 'minutes', 'seconds')],
          """Who treats sick animals?|a vet|a chef|a plumber|a tailor
             A pet needs|clean water daily|water once a month|only toys|loud music
             Why clean a pet's home?|to keep it healthy|to make it cry|to waste water|to lose it
             Dogs need|exercise|to sit all week|no company|only treats
             Human chocolate is|unsafe for dogs|a good dog food|needed by fish|best for birds
             After cleaning a cage you should|wash your hands|eat at once|touch your mouth|skip washing
             Getting a pet is a|long promise|one-day game|temporary loan of a toy|way to avoid chores
             A frightened pet should be|given space|chased|held tight|shouted at
             ORDER|Care for a pet each morning.|check on it|give water|give food|clean up
             PAIRS|Match the need to what helps.|thirst=water|illness=vet|boredom=play""",
          """Before choosing a pet a family should think about|time and cost|only its colour|the loudest one|nothing
             Overfeeding a fish can|harm it and dirty the water|make it swim on land|clean the tank|teach it tricks
             A rabbit needs|space to move|a tiny box forever|no water|fizzy drinks
             If you go away, your pet needs|someone to care for it|to be left without food|to live outside alone|nothing
             A sign a pet may be ill is|it stops eating|it plays happily|it sleeps at night|it greets you
             Pets should never be|abandoned|fed|washed when needed|loved
             A bird in a cage needs|clean space and fresh water|darkness always|salt water|sweets
             Being gentle helps a pet|trust you|fear you|bite more|run away
             Vaccinations from a vet help|prevent disease|change fur colour|make pets talk|save food
             ORDER|Bring home a new pet.|prepare its space|welcome it calmly|let it settle|play gently"""),
        L('Road and Bicycle Safety',
          ['Roads need care and attention.', 'Use a footpath where there is one.', 'Cross at a safe crossing.', 'Stop, look and listen before crossing.', 'Know which side traffic uses where you live.', 'Wear a helmet on a bicycle.', 'Check the brakes before you ride.', 'Wear bright clothes so others can see you.'],
          [(5, 'helmet', 'scarf', 'mask'), (6, 'brakes', 'bells', 'songs')],
          """Before crossing a road you should|stop, look and listen|run at once|close your eyes|look at a phone
             On a bicycle wear a|helmet|blindfold|long loose rope|heavy coat over the wheels
             Before riding check the|brakes|clouds|lunch|homework
             Where should you walk?|on the footpath|in the middle of the road|between parked lorries|behind a reversing van
             Bright clothes help drivers|see you|hear you|feed you|count you
             Headphones near traffic can|stop you hearing cars|help you cross|make cars stop|light the road
             A safe place to cross is|a marked crossing|a sharp bend|behind a bus|a hilltop
             At a red light for walkers you|wait|cross quickly|dance|sit on the road
             ORDER|Cross the road.|stop at the edge|look both ways|listen|walk straight across
             PAIRS|Match the light to its meaning.|red=stop|green=go when clear|amber=get ready to stop""",
          """Young children should cross busy roads with|an adult|a ball|nobody|a bicycle they cannot ride
             A loose shoelace near a bicycle chain can|get caught|make you faster|fix the brakes|ring the bell
             Which side of the road traffic uses is|not the same in every country|always left everywhere|always right everywhere|chosen by each driver
             While crossing you should|keep looking|stare at your feet|stop halfway to chat|run backwards
             A ball rolls into the road. You|stop and ask an adult|chase it at once|throw your shoe|run after it
             Riding at dusk needs|lights and reflectors|dark clothes|no brakes|closed eyes
             Getting out of a car, use the side next to|the footpath|passing traffic|the middle of the road|a moving lorry
             In a car you should wear a|seat belt|party hat|backpack only|blindfold
             A helmet should fit|snugly on the head|loosely over the eyes|on your elbow|in your bag
             ORDER|Start a bicycle ride.|check tyres and brakes|fasten helmet|look behind|set off"""),
    ]),
]
