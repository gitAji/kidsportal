# Grade 5 Life Skills.
NEW_SUBJECTS = {'lifeskills-5': 'Life Skills'}


def L(name, lesson, checks, quiz, exam):
    return {'name': name, 'lesson': lesson, 'checks': checks, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('lifeskills-5', 1, 'Confidence and Wellbeing', [
        L('Self-Esteem',
          ['Self-esteem is how you value yourself.', 'It grows when you try, learn and help.', 'Praise is nice, but effort matters too.', 'Talk to yourself as you would to a friend.', 'Change I always fail into I am still learning.', 'Everyone makes mistakes.', 'Spend time with people who treat you well.', 'Ask for support when you feel low for a long time.'],
          [(0, 'value', 'sell', 'hide'), (4, 'learning', 'losing', 'hiding')],
          """Self-esteem is how you|value yourself|measure your height|spell words|count money
             Which is kind self-talk?|I am still learning|I am hopeless|I ruin everything|Nobody can stand me
             Self-esteem often grows when you|try new things|never try|compare all day|hide from others
             If you feel low for many weeks|tell a trusted adult|keep it secret|stop eating|blame yourself
             A friend who always mocks you|does not help your confidence|is the best kind|must be copied|builds you up
             Effort matters because it helps you|improve|stay the same|avoid all work|forget
             Comparing your start with another's finish is|unfair to yourself|always useful|how to learn|required
             Helping others can make you feel|useful|smaller|invisible|afraid
             ORDER|Turn a bad thought around.|notice it|question it|say a kinder one|act on it
             PAIRS|Match the thought to a kinder one.|I am bad at maths=I can practise maths|No one likes me=I can reach out|I messed up=I can fix it""",
          """Praise for effort encourages you to|keep trying|stop working|avoid risks|boast
             Which is a healthy way to feel proud?|noticing your progress|putting others down|hiding your mistakes|claiming others' work
             A mistake in a performance means|you can practise and improve|you should never perform|you are worthless|others are to blame
             Online pictures often show|only chosen moments|the whole truth|bad days only|nothing at all
             You can support a friend's confidence by|noticing what they do well|teasing gently each day|ignoring them|beating them
             Saying no to something you dislike shows|self-respect|weakness|rudeness|fear
             Body shape and size are|different for everyone|a test to pass|what gives you worth|to be mocked
             Keeping a list of things that went well helps you|see the good|forget the good|compete|sleep less
             Who has moments of self-doubt?|most people|only children|only failures|no one
             ORDER|Prepare for something scary.|plan|practise|breathe|do it"""),
        L('Managing Stress',
          ['Stress is the body reacting to pressure.', 'Your heart may beat fast or your tummy may ache.', 'A little stress can help you focus.', 'Too much can stop you sleeping or thinking.', 'Try slow breathing: in for four, out for six.', 'Exercise, rest and talking all help.', 'Break a big worry into small actions.', 'Get adult help if stress does not go away.'],
          [(1, 'heart', 'hair', 'bag'), (4, 'breathing', 'shouting', 'spinning')],
          """Stress is the body reacting to|pressure|sunshine only|sleep|lunch
             A sign of stress can be|a fast heartbeat|longer hair|new shoes|a clean desk
             A little stress can sometimes|help you focus|break your bones|make you invisible|stop you needing food
             A calming way to breathe is|slowly, with a longer breath out|very fast and shallow|holding it for a minute|only through shouting
             Which helps reduce stress?|talking to someone|bottling it up|skipping sleep|more sugar late at night
             A big worry is easier if you|split it into small actions|think of it all night|hide it|make it bigger
             If stress goes on and on|ask an adult for help|wait for years|blame a friend|stop all activity
             Too much stress can affect|sleep|the colour of the sky|your birthday|the alphabet
             ORDER|Calm down before a test.|sit comfortably|breathe in|breathe out slowly|read the first question
             PAIRS|Match the stressor to a helpful step.|test next week=make a revision plan|quarrel with a friend=talk calmly|too many clubs=drop or pause one""",
          """Which is an unhelpful way to cope?|staying up all night worrying|going for a walk|writing it down|asking for advice
             Physical activity helps because it|releases tension|adds homework|stops breathing|causes quarrels
             Before a performance, butterflies in the tummy are|a normal feeling|a serious illness always|a sign to quit|impossible
             A worry you cannot control is best|shared and then set aside|solved alone at midnight|shouted about|ignored until you break
             Which is a grounding activity?|naming five things you can see|imagining the worst|skipping meals|refreshing a screen
             A balanced week includes|work, rest and play|work only|screens only|no sleep
             Speaking to a counsellor is|a sensible choice|only for adults|a punishment|shameful
             Preparing early for a deadline|lowers stress|raises it greatly|changes nothing|causes illness
             A friend seems very stressed. You|listen and get help|laugh at it|tell the class|add pressure
             ORDER|Handle a big worry.|name it|list what you can do|do one step|tell someone"""),
        L('Study Skills',
          ['Good study is active, not just reading.', 'Make notes in your own words.', 'Test yourself without looking.', 'Spread practice over several days.', 'Short, focused sessions work better than one long cram.', 'Teach the idea to someone else.', 'Check the answers and fix mistakes.', 'Sleep helps you remember.'],
          [(1, 'own', 'secret', 'long'), (3, 'days', 'shoes', 'rooms')],
          """Which is active study?|testing yourself|staring at a page|colouring the cover|owning the book
             Notes are best written|in your own words|copied without reading|in invisible ink|by a friend only
             Practice spread over several days|helps memory|wastes time|erases learning|is cheating
             Teaching someone else shows|what you understand|who is taller|nothing|your handwriting only
             After testing yourself you should|check and correct|throw the answers away|stop studying|guess again blindly
             A night of sleep|helps you remember|erases lessons|replaces study|has no effect
             Cramming all night before a test often|leaves you tired|guarantees full marks|improves sleep|is the best plan
             A focused session has|no distractions|a loud television|a phone buzzing|a party nearby
             ORDER|Revise a topic.|read it|close the book|recall it|check gaps
             PAIRS|Match the method to what it does.|flashcards=quick recall|mind map=shows links|practice paper=exam practice""",
          """To remember spellings, you can|look, cover, write, check|read once only|hope|trace the air with eyes shut only
             A mind map starts with|the main idea in the middle|a random corner word|the last detail|a blank page forever
             Which is a good question to ask yourself?|can I explain this without notes|is the page pretty|how thick is the book|who else has it
             Studying a hard topic first, when fresh, is|often helpful|never possible|harmful|unfair
             Short breaks during study|restore attention|end learning|cause forgetting of all|are cheating
             If you keep getting one type of question wrong|practise that type|skip it forever|blame the paper|stop revising
             A study timetable should include|rest time|no sleep|only one subject|phone games during work
             Highlighting every line|does not show what matters|is the best method|saves all the time|proves understanding
             Reading aloud can help some people|take in information|grow taller|avoid thinking|sleep in class
             ORDER|Plan a week of revision.|list topics|choose days|study and test|review weak ones"""),
        L('Growing Up',
          ['Puberty is when a child body starts becoming an adult body.', 'It begins at different ages.', 'Growth spurts, body hair and voice changes can happen.', 'Skin may get oily and spots can appear.', 'Feelings can change quickly too.', 'Daily washing and clean clothes help.', 'Your body is private.', 'Ask a parent, carer, nurse or teacher your questions.'],
          [(1, 'ages', 'schools', 'shops'), (6, 'private', 'public', 'plastic')],
          """Puberty is when|the body starts to grow up|you first start at school|your first teeth appear|you first learn to walk
             Puberty starts|at different ages|at exactly eight for all|only at twenty|on one set day
             Which can happen in puberty?|a growth spurt|shrinking to half size|losing all senses|never sweating
             Spots can appear because skin may be|oily|made of wool|frozen|invisible
             Mood changes at this time are|common|a sign of being bad|impossible|only for adults
             Your body is|private|for others to comment on|public property|unimportant
             Good hygiene during puberty includes|daily washing|wearing damp clothes|never brushing|sharing razors
             For questions, ask|a trusted adult|a stranger online|no one|an advert
             ORDER|A morning routine.|wash|dry|use clean clothes|brush teeth
             PAIRS|Match the change to the care.|more sweat=wash daily|oily skin=gentle face washing|feeling moody=rest and talk""",
          """Comparing your growth with friends|can worry you needlessly|shows who is better|speeds it up|is required
             Making fun of a classmate's voice breaking is|unkind|helpful|healthy|funny and harmless
             A balanced diet and sleep|support healthy growth|stop growth|replace washing|cause spots always
             Which adult can give accurate health information?|a school nurse|an unknown caller|a game character|an online advert
             If someone asks to see or touch your body|say no and tell an adult|agree and stay quiet|keep it a secret|feel that you must
             Squeezing spots hard can|harm the skin|cure them|clean the pores safely|stop new ones
             Feeling shy about body changes is|normal|wrong|a disease|rare in everyone
             Deodorant helps with|body odour|broken bones|poor sight|homework
             Every body grows|at its own pace|in the same week|backwards|only in summer
             ORDER|Ask a sensitive question.|choose a trusted adult|find a quiet time|ask|listen"""),
    ]),
    ('lifeskills-5', 2, 'Relationships', [
        L('Solving Conflicts',
          ['A conflict is a disagreement.', 'It can be solved without hurting anyone.', 'Cool down first.', 'Each person says what happened without interrupting.', 'Say what you feel and need.', 'Look for a solution good for both.', 'Example: two friends share one ball by taking ten minute turns.', 'Agree and try it.'],
          [(0, 'disagreement', 'celebration', 'meal'), (5, 'both', 'neither', 'one')],
          """A conflict is a|disagreement|present|holiday|skill test
             The first step in a heated quarrel is to|cool down|shout louder|push|leave forever
             While the other person speaks you should|listen without interrupting|plan insults|walk away|laugh
             A good solution works for|both people|only the stronger|only you|neither
             In the example, how is the ball shared?|ten minute turns|one keeps it|they cut it|nobody plays
             Saying I need some quiet states a|need|blame|threat|joke
             Bringing up old quarrels usually|makes things worse|solves it|calms people|ends it kindly
             If you cannot solve it, you can|ask an adult to help|fight|spread rumours|never speak of it and stew
             ORDER|Solve a quarrel.|cool down|tell both sides|suggest ideas|agree
             PAIRS|Match the phrase to its use.|I feel left out when=share a feeling|What if we=suggest a solution|So you mean=check understanding""",
          """Winning at all costs can|damage a friendship|build trust|solve everything|calm others
             Which is a compromise?|we take turns to choose|you never get to choose|I am the one who chooses|nobody plays ever again
             Name calling during an argument|hurts and distracts|shows the facts|solves the issue|is fair
             A mediator is someone who|helps both sides talk|takes one side|punishes both|decides by guessing
             Body language that helps is|open and relaxed|pointing in the face|turning your back|clenched fists
             After solving it, it is good to|keep your side of the deal|break it quietly|boast that you won|tell others it was silly
             Some disagreements are about|opinions that can differ|facts anyone can measure|nothing that anyone said|whether people breathe
             Writing down your feelings first can|help you explain calmly|make you forget words|start a fight|waste all day
             If someone threatens you|get to safety and tell an adult|compromise with them alone|fight back|keep it secret
             ORDER|Apologise well.|admit what you did|say sorry|ask how to fix it|do it"""),
        L('Being Assertive',
          ['Assertive means saying what you think clearly and respectfully.', 'Passive means keeping quiet when you should speak.', 'Aggressive means forcing or hurting.', 'Stand straight and look at the person.', 'Use a calm, firm voice.', 'Example: I do not want to, and I will not.', 'You can refuse without giving a long reason.', 'Respect other people saying no too.'],
          [(0, 'respectfully', 'angrily', 'secretly'), (2, 'hurting', 'helping', 'sharing')],
          """Being assertive means speaking|clearly and respectfully|loudly and rudely|not at all|behind backs
             Keeping quiet when you should speak is|passive|aggressive|assertive|brave
             Shoving someone to get your way is|aggressive|passive|assertive|polite
             An assertive voice is|calm and firm|a whisper|a scream|mocking
             Which reply is assertive?|No thank you, I will not|Um, maybe, if you insist|Get lost, idiot|saying nothing and doing it
             Refusing something does not require|a long excuse|clear words|a calm voice|confidence
             When others say no you should|respect it|keep pushing|mock them|trick them
             Assertiveness protects|your rights and others'|only loud people|secrets|game scores
             ORDER|Speak up.|stand tall|look at them|say it clearly|stay calm
             PAIRS|Match the style to the reply.|passive=Whatever you want|aggressive=Do it or else|assertive=I would prefer this""",
          """Someone takes your place in a queue. An assertive reply is|Please go behind me|Stay there, I will hide|Move or I push you|You are so horrible
             Always saying yes when you mean no can|leave you unhappy|make you strong|solve problems|earn true friends
             Aggression often makes others|defensive or scared|feel safe|want to help|understand better
             Asking for what you need is|reasonable|selfish always|rude|forbidden
             A friend wants to copy your homework. You|offer to explain it|let them copy it|tear up your page|call them names
             Practising in front of a mirror can|build confidence|reduce courage|make you rude|waste water
             Eye contact and a steady posture|support your words|cancel them|frighten everyone|mean nothing
             Which is true of assertive people?|they listen as well as speak|they never listen|they always win|they avoid all talk
             If assertiveness does not stop a problem|get help from an adult|turn aggressive|give in forever|hide
             ORDER|Refuse a request.|say no|give a short reason if you like|suggest another idea|stick to it"""),
        L('Cyberbullying',
          ['Cyberbullying is bullying through phones or the internet.', 'It can follow someone home.', 'It includes cruel messages and sharing embarrassing photos.', 'Do not reply in anger.', 'Save screenshots as evidence.', 'Block and report the account.', 'Tell a trusted adult.', 'Do not forward hurtful content.'],
          [(0, 'internet', 'kitchen', 'garden'), (4, 'evidence', 'fun', 'decoration')],
          """Cyberbullying happens through|phones and the internet|only the playground|library books|letters from long ago only
             Which is cyberbullying?|posting cruel comments about someone|sending a birthday wish|sharing homework dates|asking about a match
             Replying in anger usually|makes it worse|ends it kindly|removes the post|protects you
             Screenshots are useful as|evidence|art|passwords|games
             After saving evidence you should|block and report|send it to more friends|post your own insult|delete all proof
             A cruel photo arrives in a group. You|keep it back and tell an adult|send it on to other groups|add a joke underneath it|print copies for your friends
             Why can it feel hard to escape?|it can reach you at home|it happens once a year|phones never work|messages vanish at once
             Who should you tell?|a trusted adult|the bully's fans|nobody|a stranger online
             ORDER|Respond to a cruel message.|do not reply|save it|block|tell an adult
             PAIRS|Match the action to its purpose.|screenshot=keep proof|block=stop contact|report=alert the platform""",
          """Typing behind a screen can make people|say things they would not face to face|always kind|unable to type|honest and gentle only
             Leaving someone out of a group chat on purpose to hurt is|a form of bullying|good manners|a safety step|required
             Sharing a private photo without permission is|wrong and may be illegal|a harmless joke|fine among friends|a way to help
             If a friend is targeted you can|support them and report|like the post|ignore them at school|reply with threats
             Privacy settings help you|control who can contact you|stop all learning|share more widely|remove your friends
             Before posting, a good test is|would I say this to their face|will it get the most likes|is it short|can I deny it
             Feeling upset by online messages is|understandable|silly|your own fault|impossible
             Which password habit protects accounts?|keeping it private|sharing with friends|using your name|writing it on your bag
             Deleting an app may stop messages but|keep the evidence first|proof is never needed|adults cannot help after|it solves everything
             ORDER|Help a friend online.|listen|save proof together|report|tell an adult"""),
        L('Fairness and Diversity',
          ['People differ in culture, faith, ability and more.', 'Fair treatment means everyone gets a chance.', 'Sometimes fair means different help for different needs.', 'A stereotype is a fixed idea about a whole group.', 'Stereotypes are often wrong.', 'Get to know people as individuals.', 'Discrimination is treating someone unfairly because of who they are.', 'Challenge it safely and tell an adult.'],
          [(3, 'stereotype', 'telescope', 'timetable'), (6, 'unfairly', 'kindly', 'equally')],
          """A stereotype is|a fixed idea about a whole group|a type of music player|a fair rule|a single fact about one person
             Fairness sometimes means|different help for different needs|the same shoe size for all|helping only friends|no help for anyone
             Treating someone unfairly because of who they are is|discrimination|empathy|teamwork|curiosity
             Which is a stereotype?|girls cannot be good at science|some people like science|she likes science|science has experiments
             The best way to learn about someone is to|get to know them|guess from their looks|ask others to judge|ignore them
             A ramp beside steps is an example of|fair access|wasted money|unfair favour|decoration only
             If you see discrimination you can|tell a trusted adult|join in|cheer|look away always
             Different cultures and faiths deserve|respect|mockery|silence only|removal
             ORDER|Question a stereotype.|notice it|ask if it is true|think of examples against it|speak up
             PAIRS|Match the need to fair help.|poor eyesight=larger print|new language=picture support|broken leg=extra time to move""",
          """All children in a class should have|a chance to take part|different worth|no voice|only one right
             Boys can cook and girls can fix things. This|challenges a stereotype|is impossible|breaks a safety rule|is a stereotype itself
             Judging someone by their clothes is|often mistaken|always accurate|polite|required
             Inclusion means|making sure people can join in|keeping groups separate|choosing favourites|doing everything alone
             A joke about someone's background|can hurt people|is always fine|helps everyone|has no effect
             A library with books in several languages|welcomes more readers|is unfair to all|causes confusion only|is a stereotype
             Equal means the same; equitable means|what each needs to succeed|less for some|the same for one group only|nothing
             Asking respectfully about a festival|builds understanding|is always rude|is discrimination|causes harm
             Who benefits from a fair community?|everyone|only one group|nobody|only leaders
             ORDER|Include someone.|notice them|invite|make space|value their idea"""),
    ]),
    ('lifeskills-5', 3, 'Safety and Information', [
        L('Travel Safety',
          ['Plan your route and tell an adult.', 'Know when you are expected home.', 'On a bus, hold on and stay seated if you can.', 'Wait until the bus has stopped before you get off.', 'Always wear a seat belt where there is one.', 'Never cross just in front of a large vehicle.', 'Stay with your group on a trip.', 'If lost, go to a safe public place and ask for help.'],
          [(3, 'stopped', 'moved', 'turned'), (4, 'belt', 'hat', 'bag')],
          """Before going out, tell an adult|where you are going|your shoe size|a secret code|nothing
             Get off a bus only when it has|stopped|started|sped up|turned a corner
             In a car, wear a|seat belt|scarf|helmet with no straps|blindfold
             Crossing just in front of a lorry is dangerous because|the driver may not see you|it is too quiet|the road is soft|lorries cannot stop raining
             On a school trip you should|stay with the group|wander alone|swap with strangers|leave early
             If you are lost, go to|a safe public place|a dark lane|a stranger's car|an empty building
             Headphones loud near roads|stop you hearing danger|help you cross|warn drivers|light the way
             An adult should know your|expected return time|favourite colour|lunch box|pencil brand
             ORDER|Get on a bus.|wait at the stop|let others off|board|hold on or sit
             PAIRS|Match the transport to the safety step.|bicycle=helmet|car=seat belt|boat=life jacket""",
          """A stranger offers a lift in the rain. You|refuse and go to your adult|accept|wait in their car|give your address
             Walking where there is no footpath, you should|keep well to the side|walk in the middle|run with eyes shut|kick a ball about
             Reflective strips are useful|in poor light|under water only|in bed|at noon only
             At a railway crossing with barriers down|wait|duck under|race the train|stand on the tracks
             A family password can be used to|check who your parents sent|open a game on a phone|unlock the family car|pay the fare on a bus
             Looking both ways is still needed|even when it is green|never at any time|only late at night|only when alone
             A good travel plan includes|a phone number to call|a list of toys|a secret route|no return time
             Playing on a platform edge is|very dangerous|safe if fast|allowed for children|a good game
             If your bus is missed, first|contact a trusted adult|accept any ride|walk an unknown route|hide
             ORDER|If you get separated.|stop|stay calm|find a helper|give your contact"""),
        L('Being Ready for Disasters',
          ['Some places face floods, storms or earthquakes.', 'Learn which risks your area has.', 'Listen to official warnings.', 'A go bag holds water, torch, medicine and documents.', 'In an earthquake, drop, cover and hold on.', 'In a flood, move to higher ground.', 'Never walk or drive through flood water.', 'Check on neighbours when it is safe.'],
          [(4, 'cover', 'run', 'jump'), (5, 'higher', 'lower', 'wetter')],
          """In an earthquake you should|drop, cover and hold on|run down the stairs at once|stand by a window|use the lift
             During a flood, move to|higher ground|the riverbank|a basement|a low field
             Walking through flood water is|dangerous|good exercise|cooling and safe|the quickest safe way
             A go bag should include|a torch and water|toys only|fresh ice cream|a television
             Warnings should come from|official sources|rumours|a game|an unknown forwarded note
             Before a storm it helps to|charge torches and phones|open every window wide|tie kites|go swimming
             Which risk you face depends on|where you live|your name|your age|your school bag
             After a disaster, help neighbours|when it is safe|during the worst shaking|by entering damaged buildings|never
             ORDER|Prepare a family plan.|learn the risks|pick a meeting place|pack a bag|practise
             PAIRS|Match the hazard to the action.|flood=go higher|earthquake=drop and cover|strong storm=stay indoors""",
          """A meeting point helps the family|find each other|store food|make warnings|stop the rain
             Documents in a go bag should be kept|dry in a waterproof bag|loose and wet|left on the roof|folded into boats
             Candles during a gas leak are|dangerous|helpful|required|safe outdoors and in
             A forwarded message with no source says a dam broke. You|check official news|share it widely|panic and run anywhere|add details
             Lifts in an emergency should be|avoided|used first|crowded|used to play
             Flood water may hide|open drains and live wires|clean towels|safe paths|fresh drinks
             Drinking water after a flood should be|treated or from a safe supply|scooped from the street|any puddle|left uncovered
             Practising a drill helps people|act calmly|forget what to do|get hurt|delay
             Emergency numbers should be|written and easy to find|kept secret from family|memorised by pets|thrown away
             ORDER|When a flood warning comes.|listen for advice|gather the go bag|move higher|stay informed"""),
        L('Reading Food Labels',
          ['Labels tell us what is in food.', 'Ingredients are listed from most to least.', 'Check the use by date for safety.', 'Best before is mainly about quality.', 'Allergens are often shown in bold.', 'Compare sugar per 100 grams between products.', 'A large front claim does not tell the whole story.', 'Choose with the whole label in mind.'],
          [(1, 'most', 'least', 'random'), (4, 'bold', 'code', 'pictures')],
          """Ingredients are usually listed from|most to least|least to most|A to Z|cheapest to dearest
             A use by date is about|safety|colour|price|packaging
             Best before is mainly about|quality|danger at once|weight|the maker's age
             Allergens are often shown|in bold|in invisible ink|on the receipt only|never
             To compare sugar fairly, look at amount per|100 grams|packet of any size|shop|advert
             If sugar is first in the list, the food has|a lot of sugar|no sugar|only water|less sugar than salt for sure
             A front label saying natural|may not mean healthy|proves it is healthy|means no sugar|replaces the ingredient list
             Someone with a nut allergy should|read the allergen list every time|guess from the picture|trust the colour|taste a little
             ORDER|Check a snack.|read the date|check allergens|compare sugar|decide
             PAIRS|Match the label part to what it tells.|ingredients=what is inside|use by date=when it is unsafe after|net weight=how much there is""",
          """Food A has 5 g sugar per 100 g and food B has 30 g. Lower in sugar is|A|B|both the same|neither has any
             Food past its use by date should be|thrown away|eaten quickly|given to a baby|cooked for a party
             Salt is often listed because too much|can harm health|makes food cold|removes vitamins at once|is illegal
             A serving size on a pack|may be smaller than what you eat|is always your plate|is the whole pack|is a price
             A bent, swollen tin should be|not used|opened and tasted|frozen and eaten|shaken
             Fibre in food helps|digestion|eyesight only|hair colour|sleep walking
             Storage instructions tell you|how to keep food safe|how to cook the box|who bought it|where to play
             Adverts showing sports stars with a snack|do not prove it is healthy|prove it builds muscle|replace labels|lower the sugar
             May contain milk on a label matters to someone with|a milk allergy|short hair|good hearing|a new bicycle
             ORDER|Store leftovers.|cool a little|cover|refrigerate|eat soon"""),
        L('Adverts and Media',
          ['Media includes television, websites, videos and posters.', 'Adverts try to persuade you to buy or believe.', 'Some videos are paid promotions.', 'Look for words like ad or sponsored.', 'Music, stars and bright colours grab attention.', 'Ask who made it and why.', 'Check important claims in another trusted place.', 'You can enjoy media and still question it.'],
          [(1, 'persuade', 'punish', 'measure'), (3, 'sponsored', 'folded', 'silent')],
          """The main aim of an advert is to|persuade|give homework|test eyesight|report weather only
             A paid promotion is often marked|sponsored|boiled|private diary|answer key
             A famous person holding a product means|it may be paid advertising|it is surely the best|it is free|it is safe for all
             A useful question about any message is|who made this and why|is it colourful|how long is the tune|can I sing it
             To check a claim you can|look at another trusted source|count the likes|read it louder|trust the first post
             Only five left today is meant to|make you hurry|help you compare|save you money for certain|teach counting
             Which is media?|a poster|a spoon|a shoe|a pillow
             Questioning media means|thinking carefully about it|never watching anything|believing all of it|breaking the screen
             ORDER|Judge an advert.|notice it is an advert|find the claim|check it|decide
             PAIRS|Match the trick to an example.|celebrity=a star holds the drink|urgency=sale ends tonight|free gift=toy inside the box""",
          """A news report should ideally|state facts and sources|sell a toy|hide who wrote it|use only rumours
             A photo online can be|edited to mislead|trusted every time|never changed|proof of everything
             A game that offers coins for watching adverts is|earning money from you|giving to a charity|setting a school test|doing it for no reason
             Before buying inside an app|ask a parent|tap quickly|guess the password|share the card
             An opinion is different from a fact because it|is what someone thinks or feels|can always be measured|is never stated|is always false
             Which sentence is an opinion?|this is the tastiest drink ever|the bottle holds 500 ml|it costs 50|it contains water
             Seeing many likes means a claim is|popular, not proven|certainly true|checked by experts|safe
             Headlines in capitals with many exclamation marks|try to grab emotion|are the most accurate|prove the story|are legal documents
             A balanced view comes from|more than one good source|one favourite channel only|adverts|guesses
             ORDER|Before sharing a story.|read it all|find the source|check elsewhere|share only if true"""),
    ]),
    ('lifeskills-5', 4, 'Money and Community', [
        L('Budgeting for an Event',
          ['A budget lists money coming in and going out.', 'Start with how much you have.', 'List what the event needs.', 'Find the price of each thing.', 'Example: you have 500, food costs 250 and decorations 100.', 'That leaves 150 for games or saving.', 'Keep receipts.', 'If costs are too high, reduce or swap items.'],
          [(0, 'out', 'up', 'away'), (6, 'receipts', 'balloons', 'games')],
          """A budget shows money|in and out|colour and shape|time and temperature|only saved
             In the example, after food and decorations, how much is left?|150|250|100|350
             First you should know|how much money you have|the guests' shoe sizes|the weather last year|a favourite song
             If costs are more than money, you should|reduce or swap items|ignore it|spend anyway|lose the list
             Receipts help you|check what was spent|make food|invite guests|earn interest
             Food costs 250 out of 500. That is|half|a quarter|all of it|a tenth
             Making your own decorations can|save money|cost more always|remove the event|waste receipts
             A wise budget keeps|a little spare|nothing spare and hopes|no list|only treats
             ORDER|Plan a class party.|count money|list needs|price them|adjust and buy
             PAIRS|Match the word to the meaning.|income=money coming in|expense=money going out|balance=what is left""",
          """You have 300 and need items costing 120, 90 and 60. Left over is|30|90|270|0
             Which is a need for a picnic?|drinking water|a fireworks display|matching hats|a gold banner
             Prices should be checked|before you decide|after spending everything|never|by guessing
             Splitting a cost of 400 among 8 friends means each pays|50|40|80|400
             A discount of 10 on an item priced 80 makes it|70|90|10|8
             Buying in bulk saves money only if|you will use it all|it goes to waste|it costs more each|no one wants it
             An unexpected cost is easier with|a small spare amount|no plan|more adverts|losing receipts
             Who should know the budget for a group event?|those organising it|nobody|a stranger|only the newest guest
             Recording each expense helps avoid|overspending|saving|sharing|planning
             ORDER|After the event.|collect receipts|add them up|compare with budget|learn for next time"""),
        L('Volunteering',
          ['Volunteering is giving time to help without pay.', 'You can help at school, at home or nearby.', 'Choose something safe for your age.', 'Always have adult permission.', 'Turn up when you say you will.', 'Listen to what people actually need.', 'Helping teaches new skills.', 'Small regular acts matter.'],
          [(0, 'pay', 'food', 'sleep'), (3, 'permission', 'music', 'money')],
          """Volunteering means helping|without being paid|only for money|to avoid school|by force
             Before volunteering outside home you need|adult permission|a passport for all|a salary|nothing
             A suitable task for your age is|sorting donated books|driving a van|fixing power lines|giving medicine
             Being reliable means|doing what you said|arriving whenever|quitting quietly|sending someone unknown
             Volunteers should first ask|what people need|what they will be paid|who is watching|how to be famous
             Volunteering can teach|new skills|nothing|how to avoid people|only counting
             Which is a volunteering act?|helping plant trees at school|buying yourself a toy|sleeping in|watching a film
             Small acts done often|add up|have no value|are not allowed|always fail
             ORDER|Start a helping project.|find a need|get permission|plan|help
             PAIRS|Match the need to the help.|messy library=sorting shelves|litter in a park=clean-up|lonely neighbour=a visit with family""",
          """Giving broken, dirty items to a collection is|unhelpful|generous|the best gift|required
             If you cannot attend as promised|tell the organiser early|just do not go|blame others|send no word
             Helping should treat people with|dignity|pity and jokes|photos without asking|impatience
             Which brings benefit to both sides?|reading with younger pupils|teasing them|taking their snack|ignoring them
             Taking photos of people you help needs|their permission|no one's consent|a loud voice|payment from them
             A fundraiser's money should be|recorded and handed over|kept in your pocket|spent on sweets|left on a bench
             Working with others on a project builds|teamwork|quarrels only|laziness|fear
             A good reason to volunteer is|to help the community|to force others|to skip safety|to get paid more
             Cleaning a beach also protects|wildlife|adverts|litter|drains from water
             ORDER|Run a book collection.|announce it|collect|sort|deliver"""),
        L('Children’s Rights',
          ['Rights are protections and freedoms everyone should have.', 'The United Nations made a Convention on the Rights of the Child.', 'It covers safety, health and education.', 'Children have a right to be heard.', 'Rights belong to all children equally.', 'Adults and governments must protect them.', 'Children should respect the rights of others.', 'If a right is being broken, tell a trusted adult.'],
          [(2, 'education', 'fashion', 'cooking'), (4, 'equally', 'rarely', 'later')],
          """The Convention on the Rights of the Child was made by the|United Nations|post office|a toy company|a football club
             Which is a child's right?|education|a new phone every month|to hurt others|to skip all rules
             Rights belong to|all children equally|only top pupils|only one country|only older children
             The right to be heard means children can|give their views|always get their way|shout at any time|make all the laws
             Who must protect children's rights?|adults and governments|only children|shopkeepers only|nobody
             With rights comes|respect for others' rights|permission to bully|no duties of any kind|free money
             If a right is being broken, tell|a trusted adult|no one|an online stranger|only a pet
             Which right is linked to seeing a doctor?|health|play only|voting|driving
             ORDER|Raise a concern.|notice it|choose a trusted adult|explain|follow up
             PAIRS|Match the right to an example.|education=going to school|health=seeing a doctor|play=time and space for games""",
          """A right is different from a treat because|everyone should have it|you must buy it|only winners get it|it lasts a day
             Making a child work instead of attending school|goes against their rights|is a right|helps education|is always fine
             Freedom to have an opinion still requires|respect for others|insults|silence|secrecy
             Privacy is a right that means|others should not pry without good reason|you may read any diary|no adult can ever keep you safe|secrets about harm stay hidden
             Children with disabilities have|the same rights as all|fewer rights than others|no right to go to school|rights only at home
             A school council is one way to|let pupils be heard|set adult salaries|avoid learning|punish
             Which is a responsibility linked to education?|letting others learn|leaving class at will|copying work|damaging books
             Protection from harm means adults should|act if a child is unsafe|ignore it|blame the child|keep it quiet
             Where can a child turn for help?|a teacher or a child helpline|a stranger's car|an advert|nowhere
             ORDER|Make a class charter.|discuss rights|add duties|agree together|display it"""),
        L('Using Resources Wisely',
          ['Resources are things we use, like water, fuel and land.', 'Some are renewable and can be replaced.', 'Sunlight and wind are renewable.', 'Coal and oil are not renewable.', 'Saving energy reduces pollution.', 'Communities can share resources.', 'A library shares books among many.', 'Each choice affects others.'],
          [(2, 'wind', 'coal', 'oil'), (6, 'library', 'factory', 'market')],
          """Which is renewable?|wind|coal|oil|petrol
             Which is not renewable?|coal|sunlight|wind|rain
             Saving energy helps reduce|pollution|sunlight|friendship|daylight hours
             A library is an example of|sharing resources|wasting paper|burning fuel|private ownership only
             Resources are things we|use|imagine only|never need|draw only
             Sharing a ride can|use less fuel|use double fuel|make more roads|waste time for all
             Water is a resource we should|use carefully|leave running|pollute|sell to drains
             Solar panels use|sunlight|coal|petrol|wood smoke
             ORDER|Cut energy use at school.|measure use|find waste|agree actions|check again
             PAIRS|Match the source to its type.|sunlight=renewable|oil=non-renewable|compost=recycled nutrients""",
          """Why does it matter that oil is not renewable?|it can run out|it grows back in a week|it is made of light|it cannot be burnt
             Which saves water at school?|fixing leaking taps|hosing the yard daily|leaving taps open|water fights
             A shared garden lets neighbours|grow food together|waste soil|avoid each other|make litter
             Turning a fan off in an empty room|saves electricity|uses more|makes pollution|does nothing
             Overfishing means|taking too many fish|feeding wild fish|cleaning up rivers|counting fishing boats
             Forests should be managed so that|new trees replace those cut|all are cut at once|none grow again|animals leave
             Buying something that lasts longer|reduces waste|increases waste|uses no resources|is never possible
             Our choices today can affect|people in the future|only yesterday|no one|only ourselves for an hour
             Public transport helps by|carrying many people together|using one car each|adding more smoke per person|stopping travel
             ORDER|Start a swap shelf.|ask permission|set rules|collect items|share"""),
    ]),
]
