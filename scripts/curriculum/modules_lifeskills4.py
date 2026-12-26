# Grade 4 Life Skills.
NEW_SUBJECTS = {'lifeskills-4': 'Life Skills'}


def L(name, lesson, checks, quiz, exam):
    return {'name': name, 'lesson': lesson, 'checks': checks, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('lifeskills-4', 1, 'Knowing and Managing Myself', [
        L('My Strengths',
          ['A strength is something you do well.', 'Strengths can be skills, like drawing.', 'They can be qualities, like patience.', 'Everyone has a different mix.', 'Things you find hard are areas to grow.', 'Example: Nila is good at sharing ideas but finds waiting hard.', 'Nila practises listening before she speaks.', 'Knowing yourself helps you choose your next step.'],
          [(2, 'patience', 'bicycles', 'weather'), (4, 'grow', 'hide', 'sell')],
          """A strength is something you|do well|own|wear|buy
             Which is a quality?|patience|a pencil|a football|a ladder
             Which is a skill?|drawing|height|eye colour|age
             Things you find hard are|areas to grow|things to hide|proof you failed|not worth trying
             In the example, what does Nila practise?|listening|painting|running|cooking
             Who has strengths?|everyone|only winners|only adults|only quiet people
             A good way to find a strength is to|notice what goes well|copy a friend|guess a number|wait years
             Comparing yourself all the time can|lower your confidence|make you taller|finish your work|teach spelling
             ORDER|Grow a weak area.|choose one|practise|ask for feedback|try again
             PAIRS|Match the strength to an example.|kindness=sharing lunch|courage=speaking up|patience=waiting calmly""",
          """Feedback from others helps you|see what you miss|stop learning|win every time|avoid work
             Which statement shows a growth attitude?|I can improve with practice|I will never get it|Only clever people can|There is no point
             Asha helps a new pupil settle in. This shows|kindness|speed|strength of arm|memory
             A goal for an area to grow should be|small and clear|secret and vague|impossible|chosen by a stranger
             Your strengths can help others when you|share them|boast about them|hide them|mock others
             Two people with different strengths can|work well together|never agree|not be friends|only compete
             If you struggle with reading aloud you can|practise with someone kind|refuse forever|laugh at readers|hide the book
             Being proud of yourself is|healthy|always boasting|wrong|unfair
             After trying something new, ask|what did I learn|who can I blame|why bother|where is my prize
             ORDER|Give kind feedback.|say what went well|suggest one change|offer help"""),
        L('Organising Time and Homework',
          ['Time is limited, so plan it.', 'Write your tasks in a list.', 'Put the most urgent task first.', 'Break long work into short parts.', 'Example: a 30 minute project can be three parts of 10 minutes.', 'Work in a quiet place without screens.', 'Take a short break between parts.', 'Tick each task when you finish it.'],
          [(2, 'urgent', 'colourful', 'noisy'), (6, 'break', 'test', 'nap')],
          """Which task should usually come first?|the most urgent|the most fun|the longest ago|any at random
             A 30 minute project in three equal parts gives|10 minutes each|3 minutes each|15 minutes each|30 minutes each
             A good homework place is|quiet|beside a television|in a moving queue|on a football field
             A list of tasks helps you|remember and plan|forget faster|avoid work|spend money
             A short break helps you|stay fresh|finish without working|lose the book|sleep all evening
             Screens while working often|distract you|do the work|save time|improve focus
             Homework due tomorrow is|urgent|optional|finished|a long way off
             Ticking a finished task feels good and shows|progress|the weather|your age|nothing
             ORDER|Do your homework.|list tasks|choose the first|work|check it
             PAIRS|Match the problem to the fix.|too much to do=make a list|keep forgetting=write it down|keep getting distracted=put the phone away""",
          """Leaving everything until bedtime usually|causes stress|saves time|improves work|helps sleep
             A weekly planner is useful for|seeing what is coming|hiding tasks|drawing only|counting money
             If a task is confusing, you should|ask for help early|wait until the deadline|skip it silently|copy a friend
             Homework starts at 5:00 and takes 45 minutes. It ends at|5:45|5:30|6:15|4:15
             Which is a sensible order of the evening?|snack, homework, play|play until sleep, then work|sleep, school, snack|none of these matter
             Checking your work at the end helps you|find mistakes|make the page longer|forget it|add noise
             Doing one thing at a time usually|improves focus|wastes the day|causes errors|is impossible
             Planning free time is|a healthy part of the day|a waste|not allowed|only for adults
             A reminder can be set on|a note or calendar|a pillow|a shoe|a cloud
             ORDER|Finish a week-long project.|read the task|research|make it|hand it in"""),
        L('Healthy Screen Habits',
          ['Screens can help us learn and stay in touch.', 'Too long on a screen can tire your eyes.', 'Every 20 minutes, look at something far away.', 'Sit upright with the screen at eye level.', 'Keep meals and bedtime screen free.', 'Balance screens with play, reading and family time.', 'Notice how a game or video makes you feel.', 'Stop and tell an adult if something upsets you.'],
          [(1, 'eyes', 'shoes', 'books'), (4, 'bedtime', 'playtime', 'homework')],
          """Screens can help us|learn|grow wings|skip sleep safely|cook food
             To rest your eyes you should look|far away|closer to the screen|at a bright lamp|at the sun
             A screen should be about|at eye level|on your feet|behind you|under the chair
             Which time is best kept screen free?|meals|a video call with family|an online lesson|typing a report
             Too much screen time may|disturb sleep|improve posture|make eyes stronger|save energy for play
             If a video upsets you|stop and tell an adult|watch it again|send it to friends|keep it secret
             A balanced day includes|active play|only videos|no rest|games all night
             Noticing how you feel helps you|choose better|scroll longer|forget time|buy more
             ORDER|Take an eye break.|pause|look far away|blink|return
             PAIRS|Match the habit to its benefit.|screens off at bedtime=better sleep|sitting upright=less back strain|outdoor play=a fitter body""",
          """A helpful use of a screen is|practising spelling|staying up all night|teasing others|ignoring family
             Games are often designed to|keep you playing|make you stop early|teach you to sleep|save electricity
             A timer can help you|stick to a limit|play twice as long|skip meals|hide the screen
             Lying in bed with a bright phone can|keep your brain alert|bring sleep faster|rest your eyes|warm the room
             Which is a sign to take a break?|sore or dry eyes|feeling rested|a finished chore|a full glass
             Before downloading a new app|ask a parent|tap accept at once|share your address|hide the phone
             Family screen rules work best when|everyone agrees them|only children follow them|nobody knows them|they change every minute
             Time online with a friend is|fine within limits|always harmful|better than all sleep|the same as exercise
             If you feel cross when asked to stop|take a breath and pause|throw the device|shout|lie about the time
             ORDER|Plan an afternoon.|finish homework|play outside|short screen time|dinner"""),
        L('Hygiene as I Grow',
          ['As you grow, your body changes.', 'You may sweat more than before.', 'Bathe regularly and wear clean clothes.', 'Brush twice a day and visit a dentist.', 'Wash your hands to stop germs spreading.', 'Cover coughs and sneezes.', 'Change socks daily to keep feet fresh.', 'Ask a trusted adult if you have questions.'],
          [(1, 'sweat', 'sing', 'read'), (5, 'coughs', 'books', 'doors')],
          """As children grow they may|sweat more|stop needing sleep|never need washing|lose all germs
             How often should teeth be brushed?|twice a day|once a week|once a month|only before visits
             Germs on hands are best removed with|soap and water|a dry shake|perfume|more soil
             When you sneeze, you should|cover your nose and mouth|face a friend|sneeze on food|hold the door
             Clean socks each day help stop|bad smell|hunger|tiredness|homework
             A dentist helps look after your|teeth|shoes|hair|eyesight
             Questions about body changes go to|a trusted adult|a stranger online|no one ever|a shop sign
             Sharing a towel can|spread germs|clean germs|save teeth|do nothing at all
             ORDER|Wash your hands well.|wet|lather|scrub|rinse|dry
             PAIRS|Match the item to its use.|toothbrush=teeth|nail clipper=nails|shampoo=hair""",
          """Body changes happen|at different ages for different people|to everyone on one day|only to adults|only on holidays
             Which should you keep to yourself?|your toothbrush|a football|a library|a classroom
             After sport it is sensible to|wash and change|keep the wet clothes on|skip water|sleep in your kit
             Long dirty nails can|carry germs|stop colds|clean food|make you faster
             A used tissue should be|binned|left on a desk|passed to a friend|kept in a lunch box
             Before eating, you should|wash your hands|comb your shoes|run a lap|shake crumbs
             Teasing someone about their body is|unkind|helpful|healthy|funny for all
             Drinking water and washing help your body|stay healthy|stop growing|need no food|feel nothing
             A doctor or nurse can|answer health questions|mend a television|drive every bus|mark homework
             ORDER|Care for your teeth.|add paste|brush all sides|spit|rinse the brush"""),
    ]),
    ('lifeskills-4', 2, 'Getting On with Others', [
        L('Empathy',
          ['Empathy means imagining how someone else feels.', 'Look at their face and body.', 'Listen to their words and tone.', 'Ask gently, do not guess too fast.', 'Example: Ravi is quiet after losing a match.', 'His friend says, that must feel disappointing.', 'Then she waits and listens.', 'Kind action follows understanding.'],
          [(0, 'feels', 'runs', 'writes'), (6, 'listens', 'leaves', 'laughs')],
          """Empathy means|imagining how others feel|winning arguments|doing as you please|keeping score
             In the example, why is Ravi quiet?|he lost a match|he won a prize|he is asleep|he is eating
             A good empathetic reply is|that sounds hard|get over it|who cares|you always moan
             Body language includes|how someone sits or looks|their school marks|their address|their shoe brand
             Before guessing feelings it helps to|ask gently|announce it to all|laugh|walk away
             Which shows empathy?|noticing someone is left out|ignoring tears|copying to mock|talking only of yourself
             Tone of voice can show|how someone feels|their age exactly|the date|their homework
             After understanding, you can|offer help|tell their secret|compete|leave at once
             ORDER|Show empathy.|notice|ask|listen|help
             PAIRS|Match the sign to a likely feeling.|tears=sadness|clenched fists=anger|wide smile=joy""",
          """Two people can feel differently about|the same event|nothing at all|only food|numbers only
             If you do not understand why someone is upset|ask and listen|decide they are silly|tell them to stop|ignore it forever
             Interrupting a sad friend with your own story|takes the focus away|shows deep care|solves it|is always best
             A new pupil speaks little English. You|use gestures and smile|speak louder and laugh|avoid them|copy their words
             Empathy does not need you to|agree with it all|care|listen|pay attention
             A classmate is nervous before reading aloud. You|encourage them quietly|giggle|groan|stare and point
             Understanding others helps to|prevent quarrels|start gossip|win games unfairly|avoid learning
             Online, before posting about someone, ask|how would they feel|will it get likes|is it quick|can I delete later
             Who can learn empathy?|anyone with practice|only teachers|only babies|nobody
             ORDER|Respond to bad news.|stay calm|listen|say you are sorry|ask what would help"""),
        L('Working as a Team',
          ['A team shares one goal.', 'Agree who does each job.', 'Let everyone give ideas.', 'Listen even if you disagree.', 'Do your part on time.', 'Example: for a poster, one researches, one draws and one writes.', 'Praise good effort.', 'Solve problems by talking, not blaming.'],
          [(0, 'goal', 'shoe', 'desk'), (7, 'blaming', 'singing', 'drawing')],
          """A team works towards|one shared goal|many secret goals|no goal|one person's wish only
             In the poster example, jobs are|shared out|done by one person|skipped|chosen by strangers
             Who should give ideas?|everyone|only the loudest|only the leader|nobody
             If you disagree you should|listen and explain calmly|shout|leave the team|spoil the work
             Finishing your part on time helps|the whole team|nobody|only you|the other teams
             When something goes wrong, the team should|find a fix together|blame one person|quit|hide it
             A good leader|includes others|does everything|ignores ideas|picks favourites only
             Praise helps people feel|valued|unwanted|confused|hungry
             ORDER|Start a team task.|agree the goal|share jobs|work|check together
             PAIRS|Match the role to the job.|researcher=finds facts|artist=draws pictures|writer=writes the text""",
          """A quiet member has not spoken. You|ask what they think|skip them|answer for them|laugh
             Taking over everyone's job can|make others feel left out|help them learn|build trust|save friendships
             Voting is one way to|choose between ideas|avoid choosing|cheat|finish homework alone
             If you cannot finish your part|tell the team early|hide it until the end|blame the artist|do nothing
             Different skills in a team are|useful|a problem|unfair|to be hidden
             After the project, a team can ask|what worked well|who was worst|why try again|how to blame
             Compromise means|each side gives a little|one side gets all|nobody gets anything|ignoring the issue
             Respect in a team includes|not mocking ideas|talking over others|keeping information back|doing nothing
             A clear plan helps avoid|confusion|teamwork|progress|success
             ORDER|Solve a team disagreement.|pause|hear each view|find options|agree one"""),
        L('Standing Up to Bullying',
          ['Bullying is hurting someone on purpose, again and again.', 'It can be words, hitting, leaving out or online messages.', 'It is never the fault of the person bullied.', 'Stay calm and move to safety.', 'Tell a trusted adult.', 'Keep a note of what happened and when.', 'If you see it, do not join in.', 'Stay with the person and get help.'],
          [(0, 'purpose', 'holiday', 'paper'), (4, 'adult', 'pet', 'shop')],
          """Bullying is hurting someone|on purpose and repeatedly|once by accident|during a fair game|while asleep
             Which can be bullying?|leaving someone out again and again|disagreeing once politely|losing a fair race|asking for a turn
             Whose fault is bullying?|not the person bullied|the person bullied|the teacher always|nobody can say
             If it happens to you|tell a trusted adult|hide it forever|hit back hard|stop going to school
             A note of what happened helps adults|understand and act|forget|laugh|delay forever
             If you see bullying you should not|join in|get help|stand by the person|tell an adult
             Unkind messages sent online are|a form of bullying|always jokes|not real|harmless
             Telling an adult about bullying is|the right thing|telling tales|weak|pointless
             ORDER|If you are bullied.|stay calm|move away|tell an adult|write it down
             PAIRS|Match the type to an example.|verbal=name calling|physical=pushing|online=cruel messages""",
          """A bystander who laughs|makes it worse|stops it|is being kind|is not involved at all
             If the first adult does not help|tell another|give up|fight|keep silent
             Online, you should save evidence and|block and report|reply with insults|forward it|delete your account at once
             Which is a safe way to support a friend?|sit with them|confront a group alone|take revenge|spread rumours
             A single argument between friends is|not the same as bullying|always bullying|a crime|to be ignored if hurtful
             People who are bullied may feel|lonely and afraid|always fine|proud|sleepy only
             A kind class rule is|everyone is included|the strongest decides|secrets are kept|teasing is fine
             Someone who bullies also needs|to stop and get help|a prize|an audience|more friends to join
             Speaking up takes|courage|no effort|money|a loud machine
             ORDER|Help someone being picked on.|do not join in|go to them|leave together|report it"""),
        L('Speaking Clearly',
          ['Communication is sharing a message.', 'Think about what you want to say.', 'Use simple, clear words.', 'Look at your listener.', 'Keep a calm, steady voice.', 'Example: I need more time, may I hand it in tomorrow?', 'This is polite and exact.', 'Check that you were understood.'],
          [(2, 'clear', 'secret', 'long'), (7, 'understood', 'paid', 'timed')],
          """Good communication means your message is|understood|very long|whispered|hidden
             Before speaking it helps to|think about your point|shout first|look away|talk about everything
             Which request is clear and polite?|May I borrow your ruler, please?|Give it.|You know what I want.|Thing, now.
             Looking at your listener shows|interest|anger|boredom|fear only
             A calm voice helps others|listen|run away|argue|sleep
             In the example, what is asked for?|more time|more food|a new desk|a holiday
             To check understanding you can|ask if it makes sense|walk off|repeat louder only|say nothing
             Crossed arms and rolled eyes can seem|unfriendly|welcoming|helpful|happy
             ORDER|Make a request.|greet|say what you need|explain why|say thank you
             PAIRS|Match the situation to a good phrase.|you bumped someone=I am sorry|you need help=Could you help me?|someone helped=Thank you so much""",
          """An I statement begins with|I feel|You always|You never|They say
             Which is an I statement?|I feel upset when I am interrupted|You are so rude|Nobody likes you|Why are you like this
             Speaking too fast can make you|hard to follow|clearer|quieter always|more polite
             When someone speaks to you, you should|listen fully|plan your reply only|check a phone|turn away
             A message to a teacher should be|polite and clear|full of slang|in capital letters only|unsigned and rude
             If you were misunderstood|explain another way|get angry|give up|blame them
             Volume should suit|the place|your height|the day of the week|your age only
             Asking a question shows you|want to understand|were not there|are being rude|know everything
             Words typed in anger are best|left until you are calm|sent at once|sent to more people|printed out
             ORDER|Give a short talk.|plan points|greet the class|speak|invite questions"""),
    ]),
    ('lifeskills-4', 3, 'Staying Safe', [
        L('First Aid for Small Injuries',
          ['First aid is the first help given to an injured person.', 'Always tell an adult.', 'Wash a small cut with clean water.', 'Press gently with a clean cloth if it bleeds.', 'Cool a burn under cool running water for twenty minutes.', 'Never put butter or toothpaste on a burn.', 'For a nosebleed, sit up, lean forward and pinch the soft part.', 'For a serious injury, call for emergency help.'],
          [(2, 'water', 'soil', 'oil'), (6, 'forward', 'backward', 'sideways')],
          """First aid is|the first help given|a type of medicine shop|a school test|a game
             A small cut should be|washed with clean water|covered in soil|left dirty|rubbed hard
             A burn should be cooled with|cool running water|butter|toothpaste|hot water
             How long should a burn be cooled?|about twenty minutes|two seconds|all night|not at all
             During a nosebleed you should lean|forward|right back|upside down|on your stomach
             To stop a small cut bleeding|press with a clean cloth|wave your arm|blow on it|add salt
             Who should you tell about an injury?|an adult|nobody|only a toy|a passer-by you do not know
             For a serious injury you should|get emergency help|wait a week|move them quickly|give sweets
             ORDER|Treat a small cut.|tell an adult|wash it|dry gently|cover it
             PAIRS|Match the injury to the first action.|burn=cool with water|cut=clean it|nosebleed=pinch the soft part""",
          """Putting toothpaste on a burn is|harmful|helpful|required|cooling and safe
             Ice directly on skin can|damage it|heal a burn fast|stop all pain safely|clean a cut
             Before touching someone's wound, wash hands or wear gloves to|stop germs spreading|look official|keep warm|save time
             A nosebleed that goes on a long time needs|medical help|more running|ignoring|a hot drink
             Someone falls and cannot move their arm. You|keep it still and get an adult|pull it straight|make them exercise it|hide
             A first aid kit might contain|plasters and dressings|sweets and toys|paint|seeds
             Your own safety matters, so first|check for danger|rush into a road|touch a live wire|climb after them
             A person who is hurt should be|reassured|shouted at|filmed|left alone at once
             After first aid, a deep cut may need|a doctor or nurse|nothing|more dirt|a longer game
             ORDER|Help with a small burn.|move from the heat|cool under water|tell an adult|cover loosely"""),
        L('Water Safety',
          ['Water can be fun but also dangerous.', 'Swim only where an adult is watching.', 'Check signs and flags before going in.', 'Rivers can have strong currents under a calm surface.', 'Never push anyone into water.', 'Wear a life jacket in a boat.', 'If someone is in trouble, shout for help.', 'Throw something that floats instead of jumping in.'],
          [(3, 'currents', 'flowers', 'tables'), (7, 'floats', 'sinks', 'burns')],
          """Children should swim|where an adult watches|alone at night|in any river|near boat engines
             A calm looking river may have|strong currents|no water|a solid floor everywhere|warm sand only
             In a boat you should wear|a life jacket|heavy boots|a long scarf|nothing special
             Flags and signs at a beach tell you|where it is safe|the price of fish|the time of school|who is swimming
             If a friend struggles in water, first|shout for help|jump in after them|walk home|film it
             Which can help someone float?|a sealed empty container|a brick|a metal pan full of water|a stone
             Pushing people into water is|dangerous|a safe joke|helpful|allowed in rivers
             After heavy rain, rivers are often|faster and deeper|safer|empty|frozen solid
             ORDER|Help from the bank.|shout for help|stay on land|throw a float|call emergency
             PAIRS|Match the place to a risk.|river=currents|beach=big waves|pool=slippery edges""",
          """Running beside a pool can cause|slips|better swimming|clean water|shade
             Before diving, you must know|the water is deep enough|the colour of tiles|who is hungry|your homework
             Swimming with a buddy means|you watch out for each other|racing until tired|one stays home|no adult is needed
             Very cold water can|weaken your muscles quickly|make you swim for longer|stop all risk|warm you
             Standing water in a well or tank should be|covered and fenced|left open|used for diving|played around
             A warning sign says no swimming. You|stay out|go in quickly|take it down|swim at the edge
             If you feel tired while swimming|get out and rest|swim further out|hold your breath|close your eyes
             Why not jump in to save someone?|you could both be in danger|water is private|it is too easy|nobody needs help
             Learning to swim is|a useful safety skill|only for athletes|pointless|unsafe always
             ORDER|Go swimming safely.|tell an adult|check the signs|enter carefully|leave when called"""),
        L('Privacy Online',
          ['Private information identifies or locates you.', 'It includes your address, school and phone number.', 'Passwords are private too.', 'Ask before you share a photo of someone.', 'People online may not be who they say.', 'Never agree to meet them alone.', 'Use a nickname that does not reveal your name or age.', 'Show a trusted adult anything that worries you.'],
          [(2, 'Passwords', 'Colours', 'Games'), (5, 'alone', 'loudly', 'slowly')],
          """Which is private information?|your home address|your favourite colour|a cartoon you like|the weather
             A password should be shared with|a parent only|your whole class|an online player|a shop sign
             Before posting a friend's photo|ask them|post it first|add their address|send it to strangers
             Someone online says they are ten. They|might not be|must be ten|are your classmate|cannot lie
             If an online contact wants to meet|say no and tell an adult|go secretly|send your location|take a bus
             A safe nickname|does not reveal who you are|is your full name|includes your school|shows your birthday
             A worrying message should be|shown to an adult|answered in secret|forwarded to friends|kept hidden
             A school badge in a photo can reveal|where you learn|your favourite food|the time|your shoe size
             ORDER|If a message worries you.|stop replying|keep the message|tell an adult|block the sender
             PAIRS|Match the information to private or not.|phone number=private|favourite animal=fine to share|password=secret""",
          """A strong password is|long and hard to guess|your pet's name|123456|the word password
             A free gift link asks for your address. You|do not fill it in|type it at once|add your parent's card|share the link
             Once a photo is posted it can be|copied by others|always erased fully|seen only by you|never saved
             Location sharing should be|off unless a parent agrees|on for everyone|sent to strangers|used as a game
             Pretending to be someone else online is|dishonest|polite|required|always safe
             A friend asks for your password. You|politely say no|write it on the board|send it by text|change it to theirs
             Public computers need you to|log out after use|stay signed in|save passwords|tell the next user
             If you shared something by mistake|tell an adult quickly|hide the device|do nothing|post more
             An app asks to use your camera. You|check with a parent|always allow|cover your address|send photos
             ORDER|Join a new website.|ask a parent|check the age rule|make a safe password|keep details private"""),
        L('Emergencies at Home',
          ['An emergency needs help at once.', 'Fire, gas and serious injury are examples.', 'Know two ways out of your home.', 'In a fire, shout, get out and stay out.', 'Keep low under smoke.', 'If you smell gas, do not switch anything on or off.', 'Leave and tell an adult from outside.', 'Never touch someone who is still in contact with electricity.'],
          [(2, 'two', 'ten', 'zero'), (4, 'low', 'high', 'still')],
          """How many ways out should you know?|at least two|none|only the window upstairs|one is never needed
             In a smoky room you should keep|low|on tiptoe|standing on a chair|still under the bed
             After getting out of a fire|stay out|go back for toys|hide inside|open every door
             If you smell gas|do not touch switches|light a match|turn on the fan|cook as normal
             A person touching a live wire should|not be touched by you|be pulled by hand|be splashed with water|be hugged
             Which is an emergency?|a kitchen fire|a lost pencil|a missed programme|a dull game
             A family fire plan includes|a meeting place outside|a place to hide inside|a list of toys|a secret door only
             Matches and lighters are for|adults|play|small children|drying paper
             ORDER|Escape a fire.|shout fire|leave quickly|meet outside|call for help
             PAIRS|Match the danger to the action.|smoke=crawl low|gas smell=go outside|broken glass=call an adult""",
          """Why not go back inside a burning building?|smoke and fire spread fast|the door is locked|toys do not burn|it is raining
             Before opening a door in a fire|feel if it is hot|kick it|open it wide at once|lean on it
             Water on an electrical fire is|dangerous|the best choice|needed|harmless
             If clothes catch fire|stop, drop and roll|run around|wave your arms|jump on the bed
             A smoke alarm|warns you early|makes smoke|cooks food|locks doors
             Electrical sockets should be used with|dry hands|wet hands|a fork|a metal ruler
             In an emergency call, give your|address clearly|favourite song|class timetable|pet's age
             A torch is useful during|a power cut|a sunny picnic|swimming|lunch
             After an earthquake shake, check for|damage and leave if unsafe|new toys|the television guide|homework
             ORDER|Deal with a gas smell.|do not touch switches|leave the house|tell an adult|wait outside"""),
    ]),
    ('lifeskills-4', 4, 'Money and Community', [
        L('Earning, Saving and Spending',
          ['People earn money by working.', 'Money can be spent, saved or shared.', 'A budget is a plan for money.', 'Example: you get 100 each week and save 20.', 'After five weeks you have saved 100.', 'Saving helps you buy bigger things later.', 'Keep a record of what you spend.', 'Compare prices before you buy.'],
          [(2, 'budget', 'story', 'recipe'), (7, 'prices', 'shoes', 'clocks')],
          """A budget is|a plan for money|a kind of bank note|a shop|a prize
             If you save 20 each week, after five weeks you have|100|25|20|120
             People usually earn money by|working|wishing|sleeping|losing things
             Saving means|keeping money for later|spending it now|giving it all away|tearing it
             Before buying you should|compare prices|buy the first one|close your eyes|pay twice
             A spending record shows|where money went|the weather|your height|who is taller
             Which is sharing money?|giving some to help others|buying sweets for yourself|losing a coin|saving in a tin
             You have 100 and spend 65. You have left|35|45|165|65
             ORDER|Make a simple budget.|count money|list needs|set savings|spend the rest
             PAIRS|Match the word to its meaning.|earn=get by working|save=keep for later|spend=use to buy""",
          """A toy costs 150 and you save 30 a week. You can buy it after|5 weeks|3 weeks|10 weeks|1 week
             A bank can|keep savings safe|print your homework|grow vegetables|fix toys
             Borrowing money means you|must pay it back|keep it free|double it|can forget it
             Which is a wise habit?|save a little regularly|spend all at once|lend to strangers|guess your balance
             A cheaper item is best only if it|does the job well|is pink|has a big box|is advertised most
             If money is short, pay first for|needs|treats|extra stickers|games
             A receipt is|proof of what you paid|a kind of coin|a savings goal|a loan
             Two packs cost 40 and 70. The difference is|30|110|40|70
             A savings goal helps you|stay motivated|forget money|earn nothing|spend faster
             ORDER|Save for a bicycle.|find the price|decide weekly saving|save regularly|buy it"""),
        L('Being a Good Citizen',
          ['A citizen is a member of a community.', 'Communities have rules to keep people safe and fair.', 'Rights are things everyone should have.', 'Responsibilities are things we should do.', 'You have a right to learn.', 'You have a responsibility to let others learn.', 'Care for shared places like parks.', 'Speak up politely when something is unfair.'],
          [(1, 'fair', 'loud', 'fast'), (6, 'parks', 'pockets', 'secrets')],
          """A citizen is a member of a|community|recipe|timetable|library shelf only
             Rules help keep people|safe and fair|bored|apart|confused
             Which is a right?|to learn|to take others' things|to push in|to litter
             Which is a responsibility?|to care for shared places|to break benches|to be served first|to shout in class
             A shared place is|a public park|your own pocket|a private diary|your toothbrush
             If something is unfair you can|speak up politely|break things|stay rude|cheat too
             Who helps make a community better?|everyone|only leaders|only visitors|no one
             Queuing is a way of being|fair|greedy|unsafe|lazy
             ORDER|Change something politely.|notice a problem|talk with others|suggest an idea|help do it
             PAIRS|Match the right with a responsibility.|to be safe=to follow safety rules|to be heard=to listen to others|to play=to share the space""",
          """Without rules on a road there would likely be|more accidents|more safety|less noise|free food
             Litter in a park should be|put in a bin|kicked aside|left for animals|buried
             Voting is a way to|help make decisions|skip work|hide opinions|win money
             A library book should be|returned on time|kept forever|drawn in|lent to strangers
             Respecting a public wall means|not drawing on it|painting your name|sticking gum|breaking tiles
             A neighbour who is elderly may need|a helping hand|to be ignored|loud music|their gate broken
             Rights belong to|all people|only the rich|only adults|only one country
             Community helpers include|nurses and cleaners|cartoon villains|toys|clouds
             A good way to disagree in a meeting is|to explain your reason calmly|to shout down others|to leave crying|to mock
             ORDER|Organise a clean-up.|choose a place|ask an adult|gather people|collect litter"""),
        L('Caring for the Environment',
          ['Our environment gives us air, water and food.', 'Reduce means use less.', 'Reuse means use again.', 'Recycle means make into something new.', 'Reducing comes first because it prevents waste.', 'Example: carry a water bottle instead of buying new ones.', 'Food scraps can become compost.', 'Trees give shade and clean the air.'],
          [(2, 'again', 'never', 'loudly'), (6, 'compost', 'plastic', 'metal')],
          """Reduce means|use less|use again|make new|throw away
             Reuse means|use again|use less|burn|bury
             Recycle means|make into something new|keep in a drawer|buy more|wash once
             Which should come first?|reduce|recycle|burn|buy
             Food scraps can become|compost|glass|metal|cement
             Which reduces plastic waste?|a refillable bottle|a new bottle each time|more wrappers|extra bags
             Trees give us shade and help|clean the air|make plastic|warm the sea|stop rain forever
             Burning rubbish|pollutes the air|cleans the air|makes compost|is recycling
             ORDER|Sort household waste.|rinse items|separate types|put in bins|take for collection
             PAIRS|Match the item to what to do.|fruit peel=compost|old jar=reuse|clean newspaper=recycle""",
          """Which is an example of reuse?|a jar used to hold pencils|a can melted down|buying fewer sweets|throwing clothes away
             Turning off unused lights|saves energy|uses more fuel|pollutes rivers|warms the fridge
             Litter in rivers can|harm animals|feed fish well|clean water|grow trees
             Walking instead of a short car ride|reduces pollution|adds smoke|wastes fuel|harms plants
             Compost helps|soil and plants|plastic grow|taps drip|lights shine
             Before buying something new, ask|do I really need it|is it wrapped twice|will it break soon|can I hide it
             Old clothes in good condition can be|passed on|burnt|dropped in a drain|left on a road
             Planting native trees helps|local wildlife|factories smoke|litter spread|floods start
             Electronic waste should be|taken to a proper collection|thrown in a pond|burnt at home|buried in the garden
             ORDER|Make compost.|collect scraps|add dry leaves|turn the pile|use on soil"""),
        L('Respecting Rules and Resolving Unfairness',
          ['Good rules have reasons.', 'Ask what a rule protects.', 'A fair rule applies to everyone.', 'Sometimes a rule needs to change.', 'Raise concerns with the right person.', 'Explain the problem and suggest a fix.', 'Listen to other views.', 'Accept a fair decision even if it is not your choice.'],
          [(0, 'reasons', 'colours', 'prices'), (2, 'everyone', 'nobody', 'one')],
          """A good rule has|a reason|a secret|no purpose|a price
             A fair rule applies to|everyone|only new pupils|only the shortest|only visitors
             If a rule seems wrong you can|raise it politely|break it secretly|encourage others to shout|ignore all rules
             Who is the right person for a class rule?|the class teacher|a bus driver|a shopkeeper|an online stranger
             When suggesting a change, also|offer a fix|make threats|refuse to listen|blame everyone
             A rule about walking indoors protects|people from falls|the paint colour|the lunch menu|homework
             Listening to other views helps|reach a fair decision|delay forever|start fights|hide facts
             If the decision is not what you wanted|accept it if it is fair|sulk and disrupt|cheat|quit school
             ORDER|Ask for a rule change.|think of the reason|talk to the teacher|suggest a fix|hear the answer
             PAIRS|Match the rule to what it protects.|wash hands=health|wear a helmet=head|take turns=fairness""",
          """Rules in a game are needed so that|play is fair|one person wins always|nobody plays|it ends at once
             If a rule applies to some but not others without reason it is|unfair|perfect|safe|helpful
             A class council lets pupils|share ideas|skip lessons|set exam answers|punish others
             Breaking a safety rule can|hurt someone|make everyone safer|save lives|have no effect ever
             When two pupils want the same book|agree turns|tear it|hide it|fight
             A petition is|a polite request with support|a type of test|a punishment|a secret note
             Honesty when you broke a rule|builds trust|removes all rules|is foolish|harms others
             Different places may have|different rules|no people|identical rules in every case|no reasons
             A leader making a decision should|hear people first|choose friends only|decide in anger|keep it secret
             ORDER|Settle a playground dispute.|stop|each explain|recall the rule|agree fairly"""),
    ]),
]
