# Pre-school: short sentences a grown-up or the voice can read aloud.
NEW_SUBJECTS = {'math-0': 'Math'}


def L(name, lesson, quiz, exam):
    return {'name': name, 'lesson': lesson, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('math-0', 1, 'Counting', [
        L('One, Two, Three', ['This is one star.', 'These are two shoes.', 'Count with me: one, two, three.'],
          """COUNT|How many stars can you count?|star|1
             COUNT|Tap and count the fish.|fish|2
             COUNT|How many balloons are there?|balloon|3
             What comes after one?|two|three|five""",
          """COUNT|Count the ducks.|duck|2
             How many noses do you have?|one|two|three
             How many hands do you have?|two|one|five
             What comes after two?|three|one|six"""),
        L('Four and Five', ['After three comes four.', 'After four comes five.', 'One hand has five fingers.'],
          """COUNT|How many apples can you count?|red-apple|4
             COUNT|Tap and count the butterflies.|butterfly|5
             What comes after three?|four|two|six
             How many fingers are on one hand?|five|three|ten""",
          """COUNT|Count the bananas.|banana|4
             COUNT|Count the strawberries.|strawberry|5
             What comes after four?|five|two|one
             Which is the bigger number?|5|2|1"""),
        L('Six and Seven', ['Five and one more is six.', 'Six and one more is seven.'],
          """COUNT|How many ducks can you count?|duck|6
             COUNT|Tap and count the stars.|star|7
             What comes after five?|six|four|nine
             What comes after six?|seven|five|two""",
          """COUNT|Count the fish.|fish|6
             COUNT|Count the balloons.|balloon|7
             Which number is six?|6|9|3
             Which number is seven?|7|1|4"""),
        L('Eight, Nine and Ten', ['After seven come eight and nine.', 'Then comes ten.', 'Two hands have ten fingers.'],
          """COUNT|How many apples can you count?|red-apple|8
             COUNT|Tap and count the stars.|star|9
             What comes after nine?|ten|six|two
             How many fingers are on two hands?|ten|five|three""",
          """COUNT|Count the butterflies.|butterfly|10
             COUNT|Count the bananas.|banana|8
             What comes after seven?|eight|three|ten
             Which number is ten?|10|1|7"""),
    ]),
    ('math-0', 2, 'Shapes and Sizes', [
        L('Circles and Squares', ['A circle is round.', 'A square has four sides.', 'The sides of a square are the same.'],
          """Which shape is round?|circle|square|triangle
             How many sides does a square have?|four|one|two
             Which thing is round like a circle?|a ball|a book|a door
             Which shape has corners?|square|circle|a ring""",
          """A wheel is shaped like a|circle|square|triangle
             Which shape has four sides?|square|circle|triangle
             How many corners does a circle have?|none|four|three
             A window pane can be a|square|cloud|banana"""),
        L('Triangles and Rectangles', ['A triangle has three sides.', 'A rectangle has two long sides and two short sides.'],
          """How many sides does a triangle have?|three|two|five
             Which is shaped like a rectangle?|a door|a ball|an egg
             Which shape has three corners?|triangle|square|circle
             How many sides does a rectangle have?|four|three|one""",
          """A slice of pizza looks like a|triangle|circle|square
             A book looks like a|rectangle|circle|triangle
             Which shape has three sides?|triangle|rectangle|circle
             Which has no corners?|circle|triangle|rectangle"""),
        L('Big and Small', ['An elephant is big.', 'An ant is small.', 'Big things take up more room.'],
          """Which is big?|elephant|ant|seed
             Which is small?|ant|bus|house
             Which is bigger, a bus or a shoe?|a bus|a shoe|they match
             Which is smaller, a cat or a mouse?|a mouse|a cat|they match""",
          """Which is the biggest?|a house|a cup|a spoon
             Which is the smallest?|a button|a car|a cow
             A whale is|big|tiny|flat
             A grain of rice is|small|huge|tall"""),
        L('Long, Short and Tall', ['A giraffe is tall.', 'A train is long.', 'A baby is short.'],
          """Which animal is tall?|giraffe|frog|snail
             Which is long?|a train|a button|a ball
             Who is shorter?|a baby|a father|a tree
             A snake is|long|square|tall""",
          """Which is taller?|a tree|a flower|a stone
             Which is shorter?|a crayon stub|a new crayon|a broom
             Which is longer?|a rope|a coin|a bead
             A tall tower goes|high up|under water|round and round"""),
    ]),
    ('math-0', 3, 'More and Fewer', [
        L('More and Fewer', ['Three apples are more than one apple.', 'Fewer means not as many.'],
          """Which is more?|5|2|1
             Which is fewer?|1|4|6
             Which hand has more, three coins or one coin?|three coins|one coin|no coins
             Two cats and four dogs. There are more|dogs|cats|cows""",
          """Which is more?|8|3|4
             Which is fewer?|2|7|9
             Fewer means|not as many|a lot more|very big
             Zero means|none|ten|lots"""),
        L('One More', ['Add one more and count again.', 'Two and one more make three.'],
          """One more than two is|three|one|five
             One more than four is|five|three|two
             One duck, then one more duck. How many?|two|one|four
             One more than six is|seven|five|ten""",
          """One more than one is|two|zero|three
             One more than three is|four|two|six
             One more than five is|six|four|one
             Two balls and one more ball make|three|two|nine"""),
        L('One Less', ['Take one away and count again.', 'Three take away one leaves two.'],
          """One less than three is|two|four|five
             One less than five is|four|six|two
             You have two sweets and eat one. How many are left?|one|two|three
             One less than one is|zero|two|ten""",
          """One less than four is|three|five|one
             One less than ten is|nine|eight|two
             Three birds, one flies away. How many stay?|two|four|three
             One less than seven is|six|eight|three"""),
        L('Patterns', ['Red, blue, red, blue is a pattern.', 'A pattern repeats again and again.'],
          """Red, blue, red, ... What comes next?|blue|red|green
             Circle, square, circle, ... What comes next?|square|circle|star
             Clap, tap, clap, ... What comes next?|tap|clap|jump
             Big, small, big, ... What comes next?|small|big|tall""",
          """1, 2, 1, 2, 1, ... What comes next?|2|1|5
             Sun, moon, sun, ... What comes next?|moon|sun|rain
             A pattern is something that|repeats|hides|melts
             Up, down, up, ... What comes next?|down|up|left"""),
    ]),
    ('english-0', 2, 'First Sounds', [
        L('The Sounds s, a, t', ['S says sss, like sun.', 'A says a, like ant.', 'T says t, like top.'],
          """Which word starts with s?|sun|ant|top
             Which word starts with a?|ant|sock|tap
             Which word starts with t?|top|apple|sand
             Which letter starts "sock"?|s|a|t""",
          """Which letter starts "apple"?|a|t|s
             Which letter starts "tap"?|t|s|a
             Which word starts like "sun"?|sand|ant|tin
             Put s, a and t together. What word?|sat|pin|dog"""),
        L('The Sounds p, i, n', ['P says p, like pig.', 'I says i, like in.', 'N says n, like net.'],
          """Which word starts with p?|pig|net|ink
             Which word starts with n?|net|pan|ant
             Which letter starts "pen"?|p|n|i
             Which letter starts "nose"?|n|p|s""",
          """Which word starts like "pig"?|pot|net|sun
             Which word starts like "nut"?|nap|pin|top
             Put p, i and n together. What word?|pin|sat|cup
             Which letter is in the middle of "pin"?|i|p|n"""),
        L('Words that Rhyme', ['Rhyming words end with the same sound.', 'Cat and hat rhyme.', 'Dog and log rhyme.'],
          """Which rhymes with cat?|hat|dog|sun
             Which rhymes with dog?|log|cup|bed
             Which rhymes with sun?|bun|car|pig
             Which rhymes with bee?|tree|book|fish""",
          """Which rhymes with pig?|big|pot|net
             Which rhymes with bed?|red|bag|top
             Which rhymes with star?|car|sock|moon
             Which rhymes with ball?|wall|bird|egg"""),
        L('Big and Little Letters', ['Every letter has a big shape and a little shape.', 'Big A and little a are the same letter.'],
          """Which is the little letter for A?|a|e|o
             Which is the little letter for B?|b|d|p
             Which is the big letter for c?|C|G|O
             Which is the big letter for m?|M|N|W""",
          """Which is the little letter for D?|d|b|q
             Which is the little letter for S?|s|z|c
             Which is the big letter for t?|T|L|I
             A name begins with a|big letter|full stop|number"""),
    ]),
    ('english-0', 3, 'My World', [
        L('Food I Eat', ['I eat rice.', 'I eat bread.', 'I drink milk and water.', 'Fruit is good for me.'],
          """Which one is a fruit?|banana|chair|shoe
             Which one do we drink?|water|bread|rice
             Which one is food?|bread|pencil|clock
             Milk is usually|white|green|blue""",
          """Which is a drink?|milk|spoon|plate
             Which one is a vegetable?|carrot|ball|hat
             We eat soup with a|spoon|shoe|brush
             When we are hungry we|eat|sleep|hop"""),
        L('My Body', ['This is my head.', 'These are my hands.', 'These are my feet.', 'I have two eyes and two ears.'],
          """What do you clap with?|hands|feet|ears
             What do you walk with?|feet|eyes|nose
             Where does a hat go?|head|foot|hand
             How many eyes do you have?|two|one|four""",
          """What do you hear with?|ears|knees|hands
             What do you smell with?|nose|elbow|toes
             Shoes go on your|feet|head|ears
             You chew with your|teeth|hair|fingers"""),
        L('At School', ['This is my school.', 'I have a bag, a book and a pencil.', 'My teacher helps me.'],
          """What do you write with?|pencil|spoon|pillow
             What do you read?|book|shoe|cup
             Who helps you learn at school?|teacher|pilot|baby
             Where do you keep your books?|bag|bath|fridge""",
          """A crayon is for|colouring|eating|sleeping
             We sit on a|chair|plate|cloud
             At school we|learn|cook dinner|sleep all day
             When the teacher talks we|listen|shout|hide"""),
        L('My Clothes', ['I wear a shirt.', 'I wear shoes on my feet.', 'A hat keeps the sun off.'],
          """What goes on your feet?|shoes|hat|gloves
             What goes on your head?|hat|socks|belt
             What goes on your hands?|gloves|shoes|cap
             When it rains we wear a|raincoat|swimsuit|blanket""",
          """Socks go on|feet|ears|hands
             When it is cold we wear a|sweater|paper bag|leaf
             We sleep in|pyjamas|boots|a helmet
             Which one can you wear?|shirt|table|apple"""),
    ]),
    ('science-0', 2, 'Animals and Plants', [
        L('Farm Animals', ['A cow gives us milk.', 'A hen lays eggs.', 'A sheep gives us wool.'],
          """Which animal gives milk?|cow|hen|fish
             Which animal lays eggs?|hen|cow|dog
             Wool comes from a|sheep|frog|duck
             Which one lives on a farm?|goat|shark|whale""",
          """Eggs come from a|hen|horse|cat
             Which animal can we ride?|horse|hen|fish
             A duck likes to|swim|drive|read
             Which is an animal?|pig|cup|chair"""),
        L('Where Animals Live', ['A bird lives in a nest.', 'A fish lives in water.', 'A dog can live in a kennel.'],
          """Where does a fish live?|water|nest|sand hill
             Who lives in a nest?|bird|fish|cow
             Where do people live?|house|hive|pond
             Bees live in a|hive|shoe|river""",
          """Which animal lives in water?|fish|lion|goat
             A spider makes a|web|nest of eggs|boat
             A rabbit digs a|burrow|cloud|bridge
             Which can fly to its home?|bird|frog|snake"""),
        L('Parts of a Plant', ['A plant has roots, a stem and leaves.', 'Roots drink water.', 'Some plants have flowers.'],
          """Which part is under the soil?|roots|flower|leaf
             Which part is often green and flat?|leaf|root|soil
             What do roots drink?|water|juice|paint
             Bees like to visit|flowers|stones|spoons""",
          """A plant grows from a|seed|coin|button
             Which holds the plant up?|stem|petal|seed
             Plants need water and|sunlight|sweets|toys
             Which one is a plant?|tree|car|ball"""),
        L('Baby Animals', ['A baby dog is a puppy.', 'A baby cat is a kitten.', 'A baby hen is a chick.'],
          """A baby dog is called a|puppy|chick|calf
             A baby cat is called a|kitten|puppy|lamb
             A baby hen is called a|chick|cub|kid
             A baby cow is called a|calf|kitten|duckling""",
          """A baby sheep is called a|lamb|calf|foal
             A baby duck is called a|duckling|puppy|cub
             A baby lion is called a|cub|chick|calf
             Baby animals grow|bigger|smaller|into stones"""),
    ]),
    ('science-0', 3, 'Me and the Weather', [
        L('Day and Night', ['The sun shines in the day.', 'At night it is dark.', 'We can see the moon and stars.'],
          """When do we see the sun?|in the day|at night|never
             When do most people sleep?|at night|at lunch|in class
             Which shines at night?|moon|rainbow|leaf
             Night is|dark|bright|green""",
          """In the morning we|wake up|go to bed|switch off the sun
             Which do we see in the night sky?|stars|fish|flowers
             Which helps us see at night?|a lamp|a spoon|a sock
             The day is|light|dark|cold ice"""),
        L('Kinds of Weather', ['Some days are sunny.', 'Some days are rainy.', 'Some days are windy.'],
          """What falls from clouds on a wet day?|rain|sand|leaves
             What can fly a kite?|wind|a spoon|a shoe
             On a sunny day it is often|warm|icy|dark
             What do we hold in the rain?|umbrella|pillow|drum""",
          """A rainbow can come after|rain|bedtime|lunch
             Which is soft and white in the sky?|cloud|stone|road
             On a windy day, leaves|blow about|sing|turn to glass
             On a hot day we drink more|water|sand|glue"""),
        L('Healthy Me', ['Fruit and vegetables help me grow.', 'Water is good to drink.', 'Sleep helps me rest.'],
          """Which is healthy to eat?|apple|a box of sweets|a crayon
             What is good to drink?|water|soap|paint
             What helps your body rest?|sleep|shouting|spinning
             Before eating, we wash our|hands|shoes|books""",
          """Which is a vegetable?|carrot|candy|cake
             Running and jumping make us|strong|dirty only|small
             We clean our teeth with a|toothbrush|fork|comb
             When you are tired you should|rest|run more|skip water"""),
        L('Float and Sink', ['Some things float on water.', 'Some things sink to the bottom.', 'A leaf floats and a stone sinks.'],
          """What sinks in water?|stone|leaf|paper boat
             What floats on water?|leaf|key|coin
             A boat stays on top. It|floats|sinks|melts
             A coin in water will|sink|float|fly""",
          """Which will float?|a plastic duck|a rock|a nail
             Which will sink?|a spoon of metal|a feather|a dry leaf
             Sink means to go|down|up|round
             Float means to stay on|top|the floor under it|fire"""),
    ]),
    ('earlylearning-0', 2, 'My Day', [
        L('Good Morning', ['I wake up in the morning.', 'I brush my teeth.', 'I wash my face and get dressed.'],
          """What do you do first in the morning?|wake up|go to sleep|eat dinner
             What do you brush?|teeth|shoes only|the sky
             What do you say in the morning?|good morning|good night|goodbye forever
             What do you wash?|face|bread|bed legs""",
          """You put on clothes to get|dressed|wet|lost
             The first meal of the day is|breakfast|dinner|supper
             A toothbrush cleans|teeth|floors|plates
             In the morning the sun|comes up|goes out|falls down"""),
        L('Meal Times', ['I sit down to eat.', 'I wash my hands first.', 'I say thank you for my food.'],
          """Before a meal, wash your|hands|bag|toys
             Where does food go?|on a plate|in a shoe|on the floor
             What do you say when given food?|thank you|go away|no one
             What do you drink from?|cup|hat|sock""",
          """We eat lunch in the|middle of the day|middle of the night|bathtub
             Food we drop goes in the|bin|bed|bag
             We chew food|slowly|while running|while asleep
             We eat soup with a|spoon|crayon|brush"""),
        L('Bedtime', ['I have a bath.', 'I put on my pyjamas.', 'I hear a story and go to sleep.'],
          """What do you wear to bed?|pyjamas|raincoat|boots
             What do you say at bedtime?|good night|good morning|hello class
             What do you sleep on?|bed|table|stairs
             When do you sleep?|at night|at snack time|while eating""",
          """Before bed we brush our|teeth|shoes|windows
             A bedtime story is something we|listen to|eat|wear
             We rest our head on a|pillow|plate|ball
             Sleep helps us|grow|shrink|stay grumpy"""),
        L('Tidying Up', ['I put my toys away.', 'Books go on the shelf.', 'Rubbish goes in the bin.'],
          """Where do toys go after playing?|toy box|the road|the sink
             Where do books go?|shelf|bath|fridge
             Where does rubbish go?|bin|bed|bag of books
             Who can help you tidy?|family|nobody ever|a cloud""",
          """A tidy floor is|safe to walk on|full of traps|wet
             Dirty clothes go in the|basket|oven|garden
             Shoes go|by the door in a row|on the table|in bed
             When we finish colouring we|put crayons away|throw them|eat them"""),
    ]),
    ('earlylearning-0', 3, 'Playing Together', [
        L('Taking Turns', ['We take turns when we play.', 'First you, then me.', 'Waiting is kind.'],
          """One swing and two friends. They should|take turns|push|cry
             While a friend has a turn you|wait|grab|shout
             "First you, then me" is|sharing turns|hiding|sleeping
             When your turn ends you|let a friend try|keep going|run off with it""",
          """A kind child|waits|snatches|hits
             At the slide we|line up|push in front|block it
             Sharing means|others get some too|I keep it all|no one plays
             If you want a toy, first|ask|grab|kick"""),
        L('Kind Words', ['Please is a kind word.', 'Thank you is a kind word.', 'Sorry helps when we hurt someone.'],
          """When asking, say|please|now|mine
             When given something, say|thank you|more|go
             If you bump a friend, say|sorry|so what|move
             When you meet someone, say|hello|go away|no""",
          """Which is a kind word?|please|yuck|stop it you
             When you leave, say|goodbye|be quiet|mine
             To get past someone, say|excuse me|get out|push
             A friend is sad. You can|be gentle|laugh at them|take their toy"""),
        L('How I Feel', ['Sometimes I am happy.', 'Sometimes I am sad or cross.', 'I can tell a grown-up how I feel.'],
          """A smiling face is|happy|sad|cross
             A crying face is|sad|happy|sleepy
             When you are upset, tell a|grown-up you trust|shoe|wall only
             When you are tired you feel|sleepy|bouncy|wet""",
          """A gift may make you feel|happy|hungry|cold
             A loud bang may make you feel|scared|full|tall
             To calm down you can|breathe slowly|throw things|hit
             Every feeling is|okay to talk about|bad|a secret always"""),
        L('Safe Play', ['I stay near my grown-up.', 'I do not touch hot things.', 'I look before I run.'],
          """Which is hot and should not be touched?|stove|teddy|pillow
             At the road you hold|a grown-up's hand|a balloon only|nothing and run
             Which is safe to play with?|soft ball|knife|matches
             If you are lost, ask|a helper in uniform|to run away|to hide""",
          """Sharp things are for|grown-ups|babies|toys
             Near water, stay with|a grown-up|a paper boat|a toy car
             Medicine is given by|a grown-up|yourself|a friend
             Small beads should not go in your|mouth|box|jar"""),
    ]),
]
