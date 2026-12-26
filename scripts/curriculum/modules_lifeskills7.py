# Grade 7 Life Skills.
NEW_SUBJECTS = {'lifeskills-7': 'Life Skills'}


def L(name, lesson, checks, quiz, exam):
    return {'name': name, 'lesson': lesson, 'checks': checks, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('lifeskills-7', 1, 'Mind and Body', [
        L('Growth Mindset',
          ['A growth mindset is the belief that abilities can improve.', 'Improvement needs effort, good methods and help.', 'Effort alone is not enough if the method is wrong.', 'Add the word yet: I cannot do this yet.', 'Treat feedback as information.', 'Example: Meera changed her revision method after a low mark.', 'Her next result improved.', 'Praise the process, not only the talent.'],
          [(3, 'yet', 'now', 'never'), (4, 'information', 'insult', 'noise')],
          """A growth mindset believes abilities can|improve|never change|be bought|vanish
             Besides effort, progress needs|good methods|luck only|silence|new shoes
             Which sentence shows growth thinking?|I cannot do it yet|I will never do it|I was born bad at it|There is no use trying
             Feedback is best treated as|information|an attack|a joke|a grade only
             In the example, Meera changed her|revision method|school|name|subject
             Working hard with the wrong method|may not help|always wins|is impossible|removes mistakes
             Praise of the process notices|strategy and effort|natural talent|appearance|luck
             A hard task is a chance to|learn something|prove you are weak|give up|hide
             ORDER|Learn from a low mark.|read feedback|find the gap|change method|try again
             PAIRS|Match the fixed thought to a growth one.|I am no good=I am still learning|This is too hard=I need a new way|They are just clever=They have practised""",
          """A growth mindset does not mean|success comes instantly|practice can help you|your methods matter|help can be useful
             Asking for help is|a smart strategy|cheating|giving up|weakness
             After success it helps to ask|what worked|who lost|why bother now|how to stop
             A friend says I am just bad at sport. You|suggest one small skill|agree with them fully|laugh at what they said|tell them to give up
             Mistakes show|where to focus next|that you should stop|nothing at all|who is best
             Which goal shows growth thinking?|improve my sprint start|be born faster|never lose|avoid races
             Talent without practice|often stalls|always grows|needs no feedback|is the whole story
             Comparing with your past self|shows progress|is pointless|causes failure|is unfair
             Which praise helps most?|you tried a clever method|you are a genius|you never fail|you are better than them
             ORDER|Master a new skill.|set a goal|practise|get feedback|adjust"""),
        L('Anger and Anxiety',
          ['Anger and anxiety are natural alarm feelings.', 'The body prepares to fight or escape.', 'Breathing slowly tells the body it is safe.', 'Grounding means noticing what you can see, hear and touch.', 'Anxiety often imagines the worst case.', 'Ask what is likely, not only what is possible.', 'Avoiding every fear can make it grow.', 'Seek help if it affects daily life.'],
          [(2, 'safe', 'late', 'tall'), (6, 'grow', 'shrink', 'sleep')],
          """Anger and anxiety are|alarm feelings|illnesses always|choices only|signs of failure
             Slow breathing tells the body|it is safe|to run|to freeze|to shout
             Grounding uses|the senses|a calculator|a map|a mirror only
             Anxious thoughts often|imagine the worst|predict exactly|are always facts|help sleep
             Avoiding every fear can make it|grow|disappear at once|funny|useful
             When anger rises, a safe action is to|walk away briefly|throw something|send a message|slam a door
             A useful question for a worry is|how likely is it|who caused it|how loud is it|is it new
             Help is needed when feelings|disrupt daily life|last one minute|are named|come before a test
             ORDER|Ground yourself.|stop|look around|name what you sense|breathe
             PAIRS|Match the sign to the feeling.|clenched jaw=anger|racing worries=anxiety|slow yawns=tiredness""",
          """The body's alarm can make the heart|beat faster|stop|shrink|sleep
             Facing a small fear step by step|builds confidence|makes it worse always|is unsafe|does nothing
             Venting by insulting someone|hurts and escalates|calms everyone|solves it|is grounding
             Which helps before a speech?|practising aloud|skipping meals|imagining failure|staying up late
             A panic feeling usually|passes with time|lasts forever|means you are weak|must be hidden
             Writing worries down can|get them out of your head|make them real|erase the test|raise your voice
             Who can help with ongoing anxiety?|a counsellor or doctor|an advert|a rumour|nobody
             Physical activity can|release tension|create fear|replace sleep|end all problems
             When calm again after anger, it is wise to|repair any harm|forget it happened|blame others|repeat it
             ORDER|Manage a worry.|notice it|check the facts|plan a step|let it pass"""),
        L('Food and Energy',
          ['Food gives energy measured in calories.', 'Carbohydrates are a main energy source.', 'Proteins help growth and repair.', 'Fats are needed in small amounts.', 'Vitamins and minerals protect health.', 'Fibre helps digestion.', 'Iron carries oxygen in the blood.', 'No single food gives everything, so eat a variety.'],
          [(2, 'repair', 'colour', 'sleep'), (6, 'oxygen', 'sugar', 'water')],
          """Which nutrient mainly helps repair?|protein|sugar|salt|water
             A main source of energy is|carbohydrate|vitamin|fibre|water
             Iron helps the blood carry|oxygen|salt|light|fibre
             Fibre helps|digestion|hearing|eyesight only|hair colour
             Fats are needed|in small amounts|not at all|as most of each meal|only at night
             Calories measure|energy|weight|taste|price
             Which is a good source of iron?|leafy greens and lentils|fizzy drinks|boiled sweets|white sugar
             Eating a variety gives|a range of nutrients|one nutrient only|no energy|less health
             ORDER|Plan a lunch.|choose a grain|add protein|add vegetables|pick water
             PAIRS|Match the nutrient to its job.|protein=repair|calcium=bones|carbohydrate=energy""",
          """Calcium is important for|bones|tasting|hearing colours|hair dye
             Vitamin D can come from|sunlight on skin|darkness|plastic|salt
             Skipping meals to change shape is|risky for growth|healthy|needed|harmless
             Water helps the body|control temperature|gain calcium|make iron|replace food
             A diet with too much salt may raise|blood pressure|height|eyesight|memory
             Wholegrain foods have more|fibre|added sugar|plastic|air
             Energy drinks often contain|much caffeine and sugar|only water|fibre|iron
             Vegetarians can get protein from|beans and dairy|lettuce alone|oil|salt
             Claims that one food fixes everything are|not reliable|proven|official|scientific laws
             ORDER|Compare two snacks.|read labels|check sugar|check salt|choose"""),
        L('Priorities and Time',
          ['A priority is something that matters most now.', 'Urgent tasks have near deadlines.', 'Important tasks move you towards goals.', 'Do urgent and important tasks first.', 'Schedule important but not urgent ones.', 'Limit time wasters.', 'Say no to extra things when your plate is full.', 'Review the plan each week.'],
          [(1, 'deadlines', 'colours', 'prices'), (7, 'week', 'decade', 'second')],
          """A priority is what|matters most now|is most fun|was done last|costs most
             Urgent means|it has a near deadline|it is large|it is easy|it is optional
             Which comes first?|urgent and important|neither|fun only|far off and minor
             Important but not urgent tasks should be|scheduled|forgotten|refused|done at midnight
             Revising for a test next month is|important, not urgent yet|unimportant|already late|a time waster
             When your week is full you can|say no politely|accept everything|skip sleep|hide
             A weekly review helps you|adjust the plan|forget goals|add stress only|lose tasks
             A common time waster is|aimless scrolling|a planned rest|a short walk|packing your bag
             ORDER|Sort your tasks.|list them|mark urgent|mark important|schedule
             PAIRS|Match the task to its group.|project due tomorrow=urgent|learning an instrument=long-term goal|random videos=time waster""",
          """Leaving important tasks until urgent causes|pressure|calm|better quality always|free time
             Doing hard work when most alert is|sensible|wasteful|wrong|impossible
             Multitasking on study and chat usually|slows both|doubles speed|improves memory|saves effort
             Breaking a task into steps helps you|start|delay|forget|panic
             A realistic plan includes|rest and travel time|no breaks|36 hour days|only work
             If a plan fails one day|reschedule|abandon all|blame the clock|do nothing
             A deadline on Friday for a three part task means|start early in the week|begin on Friday night|skip two parts|wait for a reminder
             Telling someone your plan can|help you stick to it|cancel it|hide it|make it urgent for them
             Sleep should be treated as|a fixed priority|spare time|optional|a time waster
             ORDER|Plan an evening.|meal|urgent homework|goal practice|bedtime"""),
    ]),
    ('lifeskills-7', 2, 'Social Skills', [
        L('Refusing Pressure',
          ['Pressure may be spoken or unspoken.', 'Wanting to belong makes it powerful.', 'Decide your limits before you need them.', 'Say no clearly.', 'You can repeat the same answer calmly.', 'Use an exit plan, like calling home.', 'Choose friends who respect limits.', 'Tell an adult if anyone is in danger.'],
          [(2, 'limits', 'games', 'prices'), (5, 'exit', 'entry', 'exam')],
          """Unspoken pressure can be|feeling you must copy others|a written law|a test paper|a kind offer
             It helps to decide limits|in advance|after harm|never|for others only
             Repeating the same calm answer|holds your position|starts fights|means yes|is rude
             An exit plan is|a way to leave safely|a school door|a game level|a type of test
             Pressure feels strong because we want to|belong|sleep|count|study
             A clear refusal is|no, I am not doing that|well, maybe|if you say so|fine, once
             A code message to a parent can|help you leave|increase pressure|share secrets|cost marks
             Good friends|respect your limits|test them daily|mock them|ignore them
             ORDER|Handle a risky dare.|pause|say no|suggest or leave|tell someone
             PAIRS|Match the pressure to a reply.|just try it=No, not for me|everyone does it=I am not everyone|you are scared=Think what you like""",
          """The claim everyone does it is usually|exaggerated|proven|a fact|a rule
             Before joining a group challenge, ask|what could go wrong|how many likes|who films|is it new
             Being pressured to share someone's photo, you|refuse|share once|edit it first|ask for more
             Standing with one other person who says no|makes it easier|changes nothing|is unsafe always|is cheating
             Pressure can also be positive, like|encouraging practice|daring theft|urging lies|pushing to skip class
             If someone threatens you to take part|get adult help|obey|keep it secret|threaten back
             Changing the subject is|one way out|always rude|useless|a lie
             Leaving a situation shows|judgment|cowardice|bad manners|guilt
             After refusing, feeling shaky is|normal|proof you were wrong|a reason to give in|rare
             ORDER|Make a personal safety plan.|list risks|choose replies|pick a contact|agree a code"""),
        L('Empathy and Inclusion',
          ['Inclusion means everyone can take part.', 'Exclusion can be loud or quiet.', 'Notice who is missing from a plan.', 'Ask what would help, do not assume.', 'Make activities accessible.', 'Use respectful words.', 'Speak up when someone is shut out.', 'Small invitations matter.'],
          [(0, 'take', 'give', 'break'), (3, 'assume', 'assist', 'arrive')],
          """Inclusion means everyone can|take part|win|lead at once|agree
             Quiet exclusion might be|never inviting someone|an open invitation|a team list with all|a greeting
             Before helping someone with a disability|ask what helps|take over|decide for them|avoid them
             An accessible activity is one|many people can join|only experts join|that is hidden|with no rules
             Noticing who is missing shows|consideration|nosiness|boredom|pride
             Respectful words are|ones the person accepts|nicknames they dislike|labels by rumour|mockery
             If a group shuts someone out, you can|invite them in|watch silently|join the group|laugh
             Empathy helps inclusion by|seeing their view|keeping score|avoiding talk|copying insults
             ORDER|Include a new member.|greet|introduce|explain|invite
             PAIRS|Match the barrier to a change.|steps only=add a ramp|small print=larger text|fast speech=slow down""",
          """A group chat planning without one classmate on purpose is|exclusion|teamwork|accessibility|kindness
             Which is inclusive in a game?|adapting rules so all can play|picking the same captain always|leaving the slowest out|hiding the ball
             Assuming what someone cannot do|limits them|helps them|is polite|is fact
             A translator or picture card can|help a newcomer join|exclude them|confuse everyone|replace friendship
             Inclusion benefits|the whole group|one person only|nobody|adults only
             If you are excluded, you can|tell someone you trust|blame yourself|take revenge|stop attending
             Jokes that rely on mocking a group|push people out|bring all in|teach facts|are inclusive
             Asking for quieter ideas before loud ones|gives more people a voice|wastes time only|ends debate|is unfair
             Courage in inclusion often looks like|one small action|a long speech only|a fight|silence
             ORDER|Plan an inclusive event.|list needs|choose venue|adapt activities|invite all"""),
        L('Public Speaking',
          ['A good talk has an opening, middle and end.', 'Know your audience and purpose.', 'Start with a question, story or fact.', 'Use a few key points.', 'Speak slowly and pause.', 'Look around the room.', 'Practise aloud and time yourself.', 'Nerves are normal and can give energy.'],
          [(1, 'audience', 'building', 'price'), (6, 'aloud', 'silently', 'never')],
          """A talk is usually built as|opening, middle, end|end only|a list of names|one long sentence
             First consider your|audience and purpose|shoes|lunch|seat
             A strong opening could be|a surprising fact|an apology for being bad|silence for minutes|your address
             Pauses help listeners|take in ideas|fall asleep|leave|forget
             Practising aloud helps with|timing and flow|spelling only|height|marks in maths
             Reading every word with head down|loses the audience|is best|adds eye contact|calms them
             Too many points can|overwhelm|clarify|shorten it|add pauses
             Nerves can|give energy|always ruin a talk|be seen as fraud|mean you should quit
             ORDER|Prepare a talk.|choose purpose|plan points|practise|deliver
             PAIRS|Match the part to its job.|opening=grab interest|middle=explain points|ending=sum up""",
          """A good ending|sums up the message|starts a new topic|trails off|lists apologies
             Visual aids should|support what you say|replace you|be crowded with text|distract
             A clear voice needs|steady breathing|whispering|rushing|chewing
             If you lose your place|pause and check notes|run out|cry it off|restart the whole day
             Looking at different parts of the room|includes listeners|is rude|wastes time|breaks focus
             Key word notes are better than a script because|you sound natural|they are longer|you read faster|they hide facts
             When asked a question you cannot answer|say you will find out|invent an answer|ignore it|blame them
             Timing matters because|others need their turn|clocks are pretty|long is always better|short is failure
             Filler words can be reduced by|pausing instead|speaking faster|shouting|adding more
             ORDER|Answer a question after a talk.|listen|repeat it briefly|answer|check it helped"""),
        L('Negotiation',
          ['Negotiation is talking to reach an agreement.', 'Know what you need and what you can give.', 'Separate the person from the problem.', 'Ask why the other side wants something.', 'Look for options that help both.', 'Stay calm and honest.', 'Example: you agree to more chores for a later weekend bedtime.', 'Keep what you promise.'],
          [(0, 'agreement', 'argument', 'exam'), (3, 'why', 'when', 'who')],
          """Negotiation aims to reach|an agreement|a winner and a loser only|silence|a punishment
             Before negotiating, know|your needs and limits|their shoe size|the weather|nothing
             Asking why they want something reveals|their real interest|their weakness to mock|the date|nothing
             Separate the person from|the problem|the room|the agreement|the promise
             A win-win option|helps both sides|helps one only|ends talks|hides facts
             Threats usually|damage trust|build trust|speed fairness|teach listening
             In the example, more chores are exchanged for|a later weekend bedtime|a new phone|no school|less food
             After agreeing you should|keep your word|change it quietly|boast|forget
             ORDER|Negotiate fairly.|state needs|listen|suggest options|agree
             PAIRS|Match the move to its effect.|asking why=finds interests|offering a trade=builds agreement|insulting=ends goodwill""",
          """If you cannot agree today you can|pause and return|shout|give up all needs|trick them
             Honesty in negotiation|builds trust|weakens you always|is unnecessary|ends talks
             A compromise means both sides|give something|lose everything|get all they want|stop talking
             Which opening is constructive?|can we find a way that works for both|you always get your way|do it or else|I will not listen
             Some things should not be negotiated, such as|your safety|a film choice|chore days|a game rule
             Listening carefully helps you|make better offers|forget needs|talk over them|lose facts
             Two people want the last orange; one wants juice, one the peel. They can|share by need|cut and waste|fight|throw it away
             A clear agreement states|who does what by when|only feelings|nothing specific|a secret rule
             Staying calm when offered little means|you can counter politely|you accept at once|you walk off shouting|you give up
             ORDER|Follow up an agreement.|write it down|do your part|check progress|review together"""),
    ]),
    ('lifeskills-7', 3, 'Digital Life and Safety', [
        L('Digital Wellbeing',
          ['Technology should serve your goals.', 'Apps use notifications to pull you back.', 'Turn off the ones you do not need.', 'Notice how you feel after using an app.', 'Curate what you follow.', 'Make device free times.', 'Online life shows edited moments.', 'Take a break if it affects sleep or mood.'],
          [(1, 'notifications', 'recipes', 'uniforms'), (6, 'edited', 'all', 'boring')],
          """Notifications are designed to|pull you back|help you sleep|save data only|end use
             To reduce distraction|turn off extra alerts|add more alerts|keep phone in hand|sleep with it on
             Curating your feed means|choosing what you follow|following everyone|posting hourly|deleting your name
             Online posts often show|edited moments|complete lives|only problems|nothing real ever
             A device free time could be|a family meal|a video lesson|a map search|an emergency call
             If an app leaves you feeling worse|limit or leave it|use it more|post angrily|hide it from adults
             Which affects sleep?|late night scrolling|morning walks|paper books|dim light
             Technology should|serve your goals|set your goals|replace friends|fill all time
             ORDER|Reset your phone habits.|check screen time|choose a change|apply it|review
             PAIRS|Match the problem to a fix.|constant buzzing=mute alerts|endless scrolling=set a timer|upsetting posts=unfollow""",
          """Infinite scroll removes|a natural stopping point|all adverts|the screen|your choice forever
             Comparing yourself with highlight reels can|lower mood|raise skill|add facts|improve sleep
             A healthy check is|did this help me|how long can I stay|who has more likes|is it loud
             Streaks in apps encourage|daily return|longer sleep|deleting|breaks
             Which is a sign of overuse?|hiding use from family|setting a limit|reading a map|calling a relative
             Using technology to learn an instrument is|a purposeful use|always harmful|a time waster|unsafe
             Keeping phones out of the bedroom helps|rest|buzzing|late chats|eye strain
             If friends expect instant replies|explain your offline times|never sleep|reply at 3 am|quit friendships
             Grey scale or focus modes can|make phones less tempting|add colour|speed scrolling|send messages
             ORDER|Start a focus session.|silence phone|set timer|work|take a break"""),
        L('Misinformation',
          ['Misinformation is false information, shared by mistake or not.', 'Disinformation is shared to deceive on purpose.', 'Strong emotion is a warning to slow down.', 'Check the source.', 'Find another reliable report.', 'Check the date.', 'Images and video can be faked.', 'Do not share what you cannot verify.'],
          [(1, 'purpose', 'accident', 'paper'), (5, 'date', 'colour', 'font')],
          """Disinformation is false information shared|on purpose to deceive|by accident only|as a test|with a source
             A warning to slow down is|a strong emotional reaction|a calm fact|a named author|a date
             Check a story by|finding another reliable report|counting likes|reading only the headline|asking the poster to insist
             An old photo reshared as new can|mislead|prove the event|update itself|be harmless always
             Videos|can be faked|are always real|cannot be edited|prove motives
             Before sharing|verify it|share first|add drama|remove the source
             A reliable source usually|names evidence|hides authors|uses only rumours|asks you to forward
             A headline alone|may not match the article|tells the whole story|is the evidence|is a law
             ORDER|Check a claim.|pause|find the source|compare reports|decide to share
             PAIRS|Match the check to the question.|source=who says it|date=when was it|evidence=how do they know""",
          """Why does false news spread fast?|it often triggers emotion|it is always checked|it is boring|nobody shares it
             A screenshot of a message is|easy to fake|legal proof always|impossible to edit|a primary record always
             Satire is|joke news that looks real|an official news report|a science journal paper|a new government law
             Reverse image search helps find|where a picture came from|your location|passwords|homework
             If you shared something false|correct it|delete friends|insist it was true|ignore it
             An expert speaking outside their field|may not be reliable there|is always right|proves it|cannot be checked
             Sponsored articles are|paid content|independent news|exam papers|public records
             A statistic without a source|should be questioned|is certain|is the best kind|cannot mislead
             Confirmation bias means|liking what we already think|checking every side fairly|refusing to trust anyone|forgetting all the facts
             ORDER|Correct a mistake online.|admit it|post the right fact|link a source|thank the person"""),
        L('Saying No to Tobacco and Vapes',
          ['Tobacco harms the lungs and heart.', 'Vapes usually contain nicotine.', 'Nicotine is addictive.', 'Young brains can become addicted quickly.', 'Sweet flavours do not make vapes safe.', 'Smoke from others can also harm.', 'Refuse offers and leave if you need to.', 'Help is available for people who want to stop.'],
          [(2, 'addictive', 'healthy', 'invisible'), (4, 'flavours', 'colours', 'names')],
          """Nicotine is|addictive|a vitamin|harmless|a food
             Tobacco harms the|lungs and heart|hair only|shoes|memory of names only
             Sweet flavours in vapes|do not make them safe|remove risk|add vitamins|stop addiction
             Young people can become addicted|quickly|never|only after forty|only if adults
             Smoke from other people|can harm you|is filtered air|helps breathing|is harmless
             If offered a vape|say no|try once|take it home|hide it
             People who want to stop can|get help|not be helped|wait forever|only hide it
             Adverts for such products may target|young people|no one|only pets|doctors only
             ORDER|Refuse an offer.|say no|give no debate|walk away|tell someone if worried
             PAIRS|Match the fact to the idea.|nicotine=addiction|second-hand smoke=harms others|flavouring=hides harshness""",
          """Addiction means|finding it hard to stop|liking a subject|a short habit of one day|a sport
             Vapour from a vape is|not just water|pure water|clean air|medicine for children
             Why do companies want young users?|they may buy for years|to improve health|for charity|by law
             A friend vapes and asks you to keep it secret. You|encourage them to get help|join in|sell it|mock them publicly
             Lung damage from smoking|can be serious and lasting|heals in an hour|is impossible|affects only the old
             Choosing not to smoke also saves|money|sleep hours only|paper|water
             A good reply to it will relax you is|there are safer ways to relax|you are right|give me two|maybe daily
             Selling these products to children is|illegal in many places|encouraged|required|a school rule to do
             Which is a healthy way to handle stress?|exercise|smoking|vaping|chewing tobacco
             ORDER|Help a friend who wants to stop.|listen|encourage|find adult help|check in"""),
        L('Responding to Emergencies',
          ['Stay calm and check for danger.', 'Check if the person responds.', 'Check for normal breathing.', 'Call for emergency help at once.', 'If unresponsive but breathing, place them on their side.', 'Keep the airway clear.', 'Stay with them until help arrives.', 'Never put anything in the mouth during a seizure.'],
          [(4, 'side', 'front', 'feet'), (7, 'seizure', 'picnic', 'sneeze')],
          """The first thing to check is|danger|their homework|the time|their name tag
             Unresponsive but breathing: place them|on their side|sitting on a stool|face down in water|standing
             During a seizure|put nothing in the mouth|hold them down hard|give water|insert a spoon
             After calling for help|stay with them|leave quietly|take photos|hide
             Why keep the airway clear?|so they can breathe|to stop talking|to save water|to wake them fast
             To check response you can|speak and gently tap|shake violently|pour juice|shout insults
             During a seizure you should|move hard objects away|restrain limbs|stand them up|feed them
             An emergency caller needs|your location|your timetable|your favourite game|your height
             ORDER|Help a collapsed person.|check danger|check response|check breathing|call for help
             PAIRS|Match the situation to the action.|breathing but unresponsive=recovery position|seizure=clear the space|heavy bleeding=press firmly""",
          """If someone is not breathing normally|call help and start CPR if trained|give them a drink|wait an hour|sit them up to sleep
             CPR compressions are given on the|centre of the chest|stomach|neck|back of the head
             The adult compression rate is about|100 to 120 a minute|10 a minute|500 a minute|one a minute
             A defibrillator gives|spoken instructions|food|water|a map
             Choking and unable to cough or speak needs|urgent help|a nap|a snack|waiting
             A fainted person who recovers should|rise slowly|run at once|skip water forever|stand on one leg
             A head injury with confusion needs|medical care|more sport|ignoring|a loud game
             If a scene is unsafe you should|keep clear and call help|rush in|bring friends in|film closer
             Learning a first aid course|prepares you to help|is pointless|is only for doctors|replaces calling help
             ORDER|Make the emergency call.|dial|give location|describe condition|follow instructions"""),
    ]),
    ('lifeskills-7', 4, 'Money, Community and Rights', [
        L('Spending Plans',
          ['A spending plan sets limits before money is spent.', 'Income is money received.', 'Fixed costs stay the same each time.', 'Variable costs change.', 'Save first, then spend.', 'An emergency fund covers surprises.', 'Track spending for a month.', 'Adjust the plan when life changes.'],
          [(2, 'Fixed', 'Funny', 'Free'), (5, 'emergency', 'holiday', 'lunch')],
          """Income is money|received|spent|borrowed only|lost
             A fixed cost|stays the same|changes daily|is always zero|is a saving
             A variable cost might be|snacks|a set monthly fee|the same rent|a fixed subscription
             Save first means|put savings aside first|spend it all and hope|never spend any at all|borrow money to save
             An emergency fund is for|surprises|daily treats|adverts|games
             Tracking spending shows|where money goes|others' secrets|the weather|your marks
             You receive 1000 and save 20 percent. You save|200|20|800|120
             A plan should be changed when|circumstances change|a friend says so|it is raining|never
             ORDER|Build a plan.|list income|list costs|set savings|track
             PAIRS|Match the term to an example.|fixed cost=monthly bus pass|variable cost=snacks|income=pocket money""",
          """Income 800, costs 650. The surplus is|150|1450|650|50
             Spending more than income creates|a shortfall|a profit|savings|interest earned
             To close a shortfall you can|cut variable costs|ignore it|spend more|lose receipts
             An impulse buy is|unplanned|budgeted|necessary|a saving
             Saving 50 a week for 12 weeks gives|600|62|500|1200
             Small daily purchases|can add up to a lot|never matter|are free|raise income
             A goal helps saving because|it gives a reason|it spends money|it removes costs|it is compulsory
             Which is a need in a student budget?|school transport|a limited edition skin|extra snacks|a second case
             Comparing plan with actual spending lets you|improve next month|change the past|skip saving|hide costs
             ORDER|Handle a surprise cost.|check the fund|pay what is needed|refill the fund|review"""),
        L('Consumer Choices and Advertising',
          ['Advertising uses emotion as well as facts.', 'Targeted adverts use data about you.', 'Scarcity claims create urgency.', 'Social proof says many others like it.', 'Influencers should label paid content.', 'Ask what the advert leaves out.', 'Wait before buying.', 'Your values can guide your choices.'],
          [(1, 'data', 'water', 'music'), (2, 'urgency', 'silence', 'fairness')],
          """Targeted adverts use|data about you|random guesses only|your thoughts directly|school timetables only
             Only two left is a|scarcity claim|refund promise|safety label|warranty
             Social proof means saying|many others like it|it is safe by law|it is free|it is new
             Paid influencer content should be|labelled|hidden|called news|always trusted
             A good question is what|the advert leaves out|colour it uses|music plays|font is used
             Waiting before buying|reduces impulse spending|raises the price always|is impolite|removes choice
             Choosing a product for how it was made shows|values guiding choice|copying|confusion|pressure
             An advert showing happy friends sells|a feeling|a fact|a law|a warranty
             ORDER|Resist an impulse.|pause|ask if needed|compare|decide later
             PAIRS|Match the technique to its example.|scarcity=ends in one hour|social proof=millions bought it|celebrity=star wears it""",
          """A free app may make money through|adverts and data|nothing|magic|school fees
             Product placement is|a brand shown inside a show|a shop shelf rule only|a type of refund|a tax
             A before and after photo may be|staged or edited|scientific proof|legally perfect|unchangeable
             Loot boxes are risky because|you pay for a random result|they are always free|they teach you to save|they always pay you back
             To protect your data you can|limit app permissions|share contacts|accept all|post your birthday
             A claim of up to 70 percent off means|some items may have less|all items are 70 off|prices doubled|nothing is reduced
             Buying secondhand can|save money and reduce waste|always cost more|add new waste|be illegal
             A brand name alone|does not prove quality|proves quality|lowers price|is a warranty
             Which helps a fair comparison?|price, quality and need|the loudest advert|the longest queue|a friend's envy
             ORDER|Judge an influencer post.|check for paid label|find independent reviews|compare|decide"""),
        L('Planning a Community Project',
          ['A project starts with a real need.', 'Talk to people affected.', 'Set a clear and achievable goal.', 'List resources and permissions.', 'Share roles and dates.', 'Think about safety.', 'Measure what changed.', 'Thank helpers and report back.'],
          [(0, 'need', 'prize', 'logo'), (6, 'Measure', 'Forget', 'Hide')],
          """A project should start from|a real need|a wish for fame|a random idea only|a prize
             Talk first to|people affected|strangers online only|no one|competitors
             An achievable goal is|clear and realistic|huge and vague|secret|impossible
             Before using a space you need|permission|a trophy|a slogan|a loud speaker
             Sharing roles prevents|one person doing everything|teamwork|progress|safety
             Safety planning means|spotting risks early|ignoring hazards|removing adults|rushing
             To know if it worked|measure change|guess|count posters only|ask no one
             At the end it is good to|thank helpers|take all credit|vanish|hide results
             ORDER|Run a project.|find the need|plan|act|review
             PAIRS|Match the planning item to an example.|resource=gloves and bags|permission=head teacher's approval|measure=weight of litter collected""",
          """Assuming what people need can lead to|help that misses the point|perfect results|less work|automatic success
             A timeline shows|when tasks happen|who is tallest|the price of food|nothing
             A small budget can be raised by|an approved fundraiser|borrowing from strangers|taking items|secret fees
             If volunteers drop out|reassign tasks|cancel without telling|blame people|double nothing
             A risk at a clean-up might be|sharp objects|too many gloves|clear labels|a first aid kit
             Reporting back builds|trust|confusion|suspicion|rules
             Lasting impact comes from|a plan to maintain it|one photo|a single speech|a logo
             Which goal is clearest?|plant ten native saplings by June|make the world nice|do something green|help somehow
             Feedback from the community helps you|improve|stop listening|skip review|win awards only
             ORDER|Present a proposal.|state the need|explain the plan|list costs|ask for approval"""),
        L('Human Rights',
          ['Human rights belong to every person.', 'The Universal Declaration of Human Rights was adopted in 1948.', 'Rights include life, education and freedom of belief.', 'Rights come with respect for others.', 'Governments have a duty to protect them.', 'Some people still face abuses.', 'Organisations and citizens work to defend rights.', 'Learning about rights helps you act.'],
          [(1, '1948', '1848', '2008'), (4, 'Governments', 'Shops', 'Cartoons')],
          """Human rights belong to|every person|only citizens of rich countries|only adults|only leaders
             The Universal Declaration was adopted in|1948|1848|2008|1918
             Which is a human right?|education|a free holiday|winning games|a new car
             The main duty to protect rights is held by|governments|shoppers|cartoon makers|only children
             Freedom of belief means people may|hold their own faith or none|force their faith on others|ban all others|harm non-believers
             Your right to speak does not include|inciting violence|sharing an opinion|asking questions|writing a letter
             Abuses of rights|still happen|ended forever in 1948|are imaginary|cannot be reported
             Citizens can defend rights by|peaceful action|violence|spreading lies|ignoring all
             ORDER|Respond to unfairness.|learn the facts|speak to someone|raise it formally|follow up
             PAIRS|Match the right to its meaning.|education=chance to learn|privacy=freedom from needless intrusion|fair trial=hearing before judgment""",
          """Universal means the rights apply|to everyone everywhere|only at school|only in one country|only to voters
             A right that is often linked to elections is|to vote|to skip taxes|to own a school|to win
             Child labour that blocks schooling|violates rights|is a right|helps learning|is encouraged by the declaration
             Equality before the law means|the same law protects all|judges choose friends|children are excluded|rich people are exempt
             Which organisation adopted the declaration?|the United Nations|a sports club|a phone company|a film studio
             Refugees are people who|fled danger to seek safety|are on holiday|choose a new school|sell goods abroad
             A free press helps by|informing the public|hiding facts|punishing voters|writing laws
             Rights and responsibilities are|linked|unrelated|opposites|the same as rules of a game
             Which respects another's rights?|letting them share a different view|shouting them down|reading their diary|excluding them for belief
             ORDER|Run a rights awareness day.|pick a right|research|make displays|share"""),
    ]),
]
