# Grade 8 Life Skills.
NEW_SUBJECTS = {'lifeskills-8': 'Life Skills'}


def L(name, lesson, checks, quiz, exam):
    return {'name': name, 'lesson': lesson, 'checks': checks, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('lifeskills-8', 1, 'Identity and Resilience', [
        L('Identity and Values',
          ['Identity is made of many parts.', 'Family, culture, interests and beliefs all shape it.', 'Values are what matter most to you.', 'Honesty, fairness and loyalty are examples.', 'Values guide hard choices.', 'They can grow as you learn.', 'You can fit in without giving up your values.', 'Respect that others hold different values.'],
          [(2, 'Values', 'Shoes', 'Marks'), (3, 'Honesty', 'Height', 'Speed')],
          """Values are|what matters most to you|your exam scores|your clothes|your address
             Which is a value?|fairness|a bicycle|eye colour|a timetable
             Identity is shaped by|many parts of life|one test only|your phone model|a single day
             Values help most when|a choice is hard|nothing is happening|you are asleep|shoes are tied
             Over time, values can|grow and deepen|never exist|be bought|be copied exactly
             Fitting in should not require|giving up your values|being friendly|joining a club|learning names
             When others value different things|respect them|mock them|force yours|avoid all
             A friend asks you to cover a lie. A value at stake is|honesty|speed|neatness|strength
             ORDER|Make a value based choice.|name the choice|check your values|weigh effects|act
             PAIRS|Match the value to an action.|honesty=admitting a mistake|loyalty=standing by a friend|fairness=sharing turns equally""",
          """Which best describes identity?|who you are in many ways|only your grades|only your family name|only what others say
             Online profiles show|a chosen part of a person|the whole identity|nothing real|a legal record
             Acting against your values often feels|uncomfortable|natural|restful|like winning
             Culture can give a sense of|belonging|danger|boredom|debt
             A role model is someone whose|qualities you admire|money you want only|face you copy|mistakes you repeat
             Loyalty does not mean|hiding serious harm|being dependable|supporting a friend|keeping a promise
             Exploring new interests helps you|learn about yourself|lose your identity|forget family|avoid choices
             When two values clash you should|think which matters more here|ignore both|let a stranger pick|always pick the easiest
             Who decides your values as you mature?|you, informed by others|only adverts|only one friend|a game
             ORDER|Reflect on a choice.|recall it|ask what value guided it|judge the result|decide for next time"""),
        L('Resilience',
          ['Resilience is recovering after difficulty.', 'It does not mean never feeling upset.', 'Supportive people make a big difference.', 'Look at what you can control.', 'Solve problems one step at a time.', 'Keep routines for sleep and food.', 'Remember past challenges you handled.', 'Asking for help is part of resilience.'],
          [(0, 'recovering', 'hiding', 'winning'), (3, 'control', 'forget', 'buy')],
          """Resilience means|recovering after difficulty|never feeling upset|always winning|hiding feelings
             A strong protector in hard times is|supportive people|isolation|less sleep|secrecy
             It helps to focus on|what you can control|what you cannot change|other people's luck|rumours
             Big problems are handled|one step at a time|all at once|by waiting only|by blaming
             Routines during stress|give stability|add danger|end friendships|waste energy
             Asking for help is|part of resilience|the opposite of it|a failure|childish
             Past challenges show|you have coped before|you always fail|nothing|others are better
             Feeling sad after a loss is|natural|weakness|a mistake|wrong
             ORDER|Cope with a setback.|feel it|talk to someone|plan a step|try again
             PAIRS|Match the thought to the type.|I can ask my teacher=control|The weather ruined it=not in my control|I will practise daily=action""",
          """Which response is resilient after not being picked?|ask how to improve|quit every activity|blame the coach loudly|hide for weeks
             Bouncing back takes|time|no time ever|money|a test
             Which habit supports coping?|regular sleep|skipping meals|staying isolated|doom scrolling
             Saying it is all my fault for everything is|unhelpful thinking|accurate always|resilient|a plan
             Helping others during a hard time can|give a sense of purpose|remove your needs|be wrong|add blame
             A trusted adult can offer|a different view|magic|your grades|silence only
             Writing down three things that went well|helps you see good things|makes every problem vanish|is a waste of your time|only causes you more stress
             If grief or worry feels too heavy|seek professional help|wait alone|deny it|take risks
             Resilience is a skill that|can be developed|is fixed at birth|only adults have|cannot be taught
             ORDER|Build a support list.|think of people|choose who fits each need|save contacts|reach out when needed"""),
        L('Staying Active',
          ['Teenagers should aim for an hour of activity daily.', 'Include heart, muscle and flexibility work.', 'Choose activities you enjoy.', 'Set realistic goals.', 'Increase gradually to avoid injury.', 'Warm up and cool down.', 'Rest days let muscles recover.', 'Pain is a signal to stop and check.'],
          [(0, 'hour', 'minute', 'week'), (4, 'gradually', 'suddenly', 'never')],
          """A daily activity aim for teenagers is about|an hour|five minutes|six hours|none
             Running mainly works the|heart and lungs|ears|eyesight|memory of names
             Press ups mainly build|muscle strength|flexibility only|hearing|balance of money
             Stretching improves|flexibility|height|spelling|appetite only
             To avoid injury, increase effort|gradually|all at once|never|at night
             Rest days help muscles|recover|shrink away|forget|harden to stone
             Sharp pain during exercise means|stop and check|push harder|ignore it|speed up
             You are more likely to keep going if you|enjoy the activity|hate it|are forced|copy an athlete exactly
             ORDER|Do a safe workout.|warm up|main activity|cool down|rehydrate
             PAIRS|Match the activity to the benefit.|cycling=heart fitness|climbing=strength|yoga=flexibility""",
          """A realistic fitness goal is|walk to school three days a week|run a marathon tomorrow|never sit|lift the heaviest weight today
             Warming up raises|muscle temperature|bedtime|test scores directly|bone length
             Which counts as activity?|brisk walking|watching a match|texting|napping
             Exercising in great heat needs|extra water and breaks|thicker coats|no drinks|longer sprints
             Physical activity often improves|mood and sleep|screen time|hunger for risk|eye colour
             Supplements for teenagers should be|discussed with a doctor|taken from adverts|doubled|shared freely
             A sudden return after illness should be|gentle|at full effort|avoided forever|twice as long
             Comparing your body with filtered photos|can mislead you|shows real fitness|is a training plan|builds muscle
             Team sport also teaches|cooperation|cheating|isolation|nothing
             ORDER|Start a new sport.|find a club|check safety kit|join a session|build up"""),
        L('Preparing for Exams',
          ['Start early and plan backwards.', 'Know the exam format and marks.', 'Practise with past style questions.', 'Time yourself per mark.', 'Read each question twice.', 'Underline command words like compare or explain.', 'Show working in calculations.', 'Leave a few minutes to check.'],
          [(1, 'format', 'weather', 'colour'), (7, 'check', 'sleep', 'leave')],
          """Exam planning should work|backwards from the date|from last year|at random|the night before only
             Time per question should follow|its marks|its number|its font|chance
             Command words tell you|what kind of answer is wanted|the pass mark|the exam date|who marks it
             Compare asks you to|show likeness and difference|list just one single thing|copy out the question again|draw a picture and nothing else
             In calculations, showing working can|earn method marks|lose all marks|waste ink only|be forbidden
             If stuck on a question|move on and return|stare for an hour|leave the hall|tear the page
             At the end you should|check answers|close your eyes|change everything|talk to others
             Past style questions help you|practise the format|know the exact paper|skip study|avoid reading
             ORDER|Answer a long question.|read it|underline command word|plan|write
             PAIRS|Match the command word to the task.|explain=give reasons|list=name items|evaluate=judge with reasons""",
          """A mark scheme shows|how answers earn marks|the pupil's address|the timetable|a seating plan
             A 2 mark and an 8 mark question deserve|different amounts of time|equal time|no time|random time
             The evening before an exam|review lightly and sleep|learn a new unit all night|skip dinner|play until dawn
             Bringing spare pens is|sensible preparation|cheating|not allowed ever|pointless
             Evaluate requires|a judgement with reasons|a single word|a copied quote only|a diagram only
             Before writing an essay, a short plan|organises ideas|wastes the exam|loses marks|is banned
             If anxiety rises in the hall|breathe slowly and restart|walk out|copy|give up
             After a mock exam, the most useful step is|analyse mistakes|celebrate only|forget it|file unread
             Revising only favourite topics|leaves gaps|guarantees success|covers all|is required
             ORDER|Use the last minutes.|check unanswered|reread instructions|fix slips|hand in"""),
    ]),
    ('lifeskills-8', 2, 'Respect and Leadership', [
        L('Healthy and Unhealthy Relationships',
          ['Healthy relationships have respect, honesty and freedom.', 'Each person can say no.', 'Unhealthy signs include control and constant checking.', 'Threats and insults are warnings.', 'Jealousy does not prove care.', 'Asking for passwords is a form of control.', 'You deserve to feel safe.', 'Talk to a trusted adult if unsure.'],
          [(0, 'respect', 'fear', 'debt'), (5, 'control', 'kindness', 'courtesy')],
          """A healthy relationship includes|respect and honesty|fear and control|constant checking|insults as jokes
             Demanding your password is|controlling|caring|normal|required
             Jealous behaviour|does not prove care|proves love|should be rewarded|is always harmless
             In a healthy friendship you can|say no safely|never disagree|see no one else|hide your feelings
             A threat to share private things is|serious, tell an adult|a small joke|your fault|best kept secret
             Constant messages demanding replies can be|pressure|respect|privacy|support
             Feeling afraid of someone is|a warning sign|a sign of love|nothing|normal in friendship
             Who can help?|a trusted adult|the person causing fear only|nobody|a rumour
             ORDER|If a friend controls you.|notice the pattern|set a limit|tell an adult|keep safe
             PAIRS|Match the behaviour to its label.|listens to your view=healthy|reads your messages secretly=unhealthy|cheers your success=healthy""",
          """Freedom in a friendship means|you may have other friends|you report every step|you share every password|you never argue
             Insults followed by apologies again and again|form a harmful pattern|are healthy|show honesty|end by themselves
             A good apology comes with|changed behaviour|more threats|blaming you|demands
             If a friend is being controlled|listen and encourage help|tell them it is their fault|spread it online|cut them off at once
             Healthy disagreement|stays respectful|uses threats|means the end|needs a winner
             Keeping someone away from family is|isolating|supportive|polite|safe
             You should never feel you must|send unwanted photos|say thank you to them|arrive somewhere on time|share a library book
             Trust means|not needing to check constantly|checking a phone nightly|testing loyalty|keeping score
             Help lines and counsellors|listen privately and support you|publish your story for all to read|punish you for calling them|are only there to help adults
             ORDER|Support a worried friend.|listen|believe them|suggest help|stay in touch"""),
        L('Consent and Boundaries',
          ['A boundary is a limit on what is okay for you.', 'Consent means freely agreeing.', 'It can be withdrawn at any time.', 'Silence is not a yes.', 'Pressure or fear means it is not freely given.', 'Ask before hugging, borrowing or posting a photo.', 'Accept no without sulking.', 'Tell a trusted adult if a boundary is crossed.'],
          [(1, 'freely', 'loudly', 'quickly'), (3, 'Silence', 'Kindness', 'Homework')],
          """A boundary is|a personal limit|a school fence only|a punishment|a password
             Consent means|freely agreeing|not saying anything|agreeing under threat|being asked later
             Can consent be withdrawn?|yes, at any time|no, never|only next year|only by an adult
             Silence|is not a yes|always means yes|is a contract|ends a boundary
             Agreement given because of fear is|not freely given|full consent|the best kind|required
             Before posting a friend's photo|ask them|post then ask|ask their enemy|do not tell them
             When someone says no, you should|accept it calmly|keep asking|sulk until they agree|mock them
             If someone ignores your no|tell a trusted adult|keep it secret|blame yourself|give in
             ORDER|Ask permission well.|ask clearly|wait|accept the answer|respect changes
             PAIRS|Match the situation to the respectful step.|borrowing a book=ask first|friend steps back from a hug=stop|group photo=check who agrees""",
          """Who decides your boundaries?|you|your loudest friend|an advert|a game
             A boundary might be|please do not read my diary|you must lend me money|I decide your clothes|you have no choice
             Saying maybe means|not yet agreed|yes|forever no to talking|a contract
             Repeatedly asking until someone gives in is|pressure|politeness|consent|fair
             Respecting boundaries builds|trust|fear|confusion|rivalry
             If you crossed someone's boundary|apologise and stop|argue they are wrong|do it again|tell others they are fussy
             An adult asking a child to keep touching secret is|wrong, tell another adult|a normal secret|a game|fine if they are known
             Online, consent matters when|sharing someone's messages|reading your own notes|charging a phone|setting an alarm
             Different people have|different boundaries|identical ones|none|only one each
             ORDER|State a boundary.|be clear|say why if you wish|repeat if needed|get help if ignored"""),
        L('Mediating Conflicts',
          ['A mediator helps two sides reach their own solution.', 'They stay neutral.', 'They set ground rules.', 'Each side speaks without interruption.', 'The mediator summarises.', 'Both sides suggest solutions.', 'Write down the agreement.', 'Serious harm or bullying needs an adult, not mediation alone.'],
          [(1, 'neutral', 'angry', 'absent'), (6, 'agreement', 'weather', 'lunch')],
          """A mediator should be|neutral|on one side|the judge and punisher|silent always
             Ground rules might include|no interrupting|shouting allowed|insults first|one speaker only forever
             Who creates the solution?|the two sides|only the mediator|a passer by|the loudest
             Summarising helps to|check understanding|end talks early|assign blame|add new quarrels
             Writing the agreement|makes it clear|makes it vanish|is forbidden|causes fights
             Bullying cases need|adult support|only peer talk|no action|a vote by pupils
             A neutral phrase is|tell me what happened|you started it|clearly they are wrong|stop whining
             Mediation works best when both|agree to take part|are forced|refuse to speak|leave
             ORDER|Mediate a dispute.|set rules|hear each side|find options|agree
             PAIRS|Match the mediator move to the aim.|open question=understand|summary=check facts|ground rule=safety""",
          """Taking sides as a mediator|loses trust|helps both|speeds fairness|is required
             If tempers rise, the mediator can|call a short pause|shout louder|leave them to fight|pick a winner
             Interests are|the reasons behind demands|bank rates|hobbies only|old quarrels
             A good solution is|specific and fair|vague|one sided|secret from both
             Confidentiality has limits when|someone is at risk|it is boring|a friend asks|lunch starts
             Listening without interrupting helps each side|feel heard|feel judged|forget|win
             Follow up is useful to|check the agreement holds|reopen the fight|assign blame|collect gossip
             Peer mediators should get|training and adult back up|no guidance|the power to punish|secret files
             Win-lose outcomes often|leave resentment|end all conflict|please both|need no follow up
             ORDER|Close a mediation.|read the agreement|both accept|set a check date|thank them"""),
        L('Leadership',
          ['Leadership is helping a group move towards a goal.', 'Good leaders listen.', 'They set a clear direction.', 'They share tasks by strength.', 'They admit mistakes.', 'They give credit to others.', 'They act fairly and with integrity.', 'Anyone can show leadership without a title.'],
          [(1, 'listen', 'shout', 'hide'), (5, 'credit', 'blame', 'homework')],
          """Leadership means|helping a group reach a goal|giving orders only|being oldest|winning alone
             A good leader when wrong|admits it|hides it|blames the team|denies facts
             Credit for success should go to|those who contributed|the leader alone|nobody|the loudest
             Sharing tasks by strength|helps the team|is unfair|wastes skill|ends leadership
             Integrity means|doing right even when unseen|being popular|speaking loudly|keeping secrets
             Can someone without a title lead?|yes|no|only adults|only captains
             A clear direction tells the group|where they are heading|who to blame|nothing|the lunch time
             Listening to quieter members|brings more ideas|slows nothing useful|is pointless|removes the goal
             ORDER|Lead a group task.|agree goal|share roles|support|review
             PAIRS|Match the style to its sign.|fair leader=same rules for all|poor leader=takes all credit|supportive leader=checks in""",
          """A leader who only commands may|lose the team's ideas|get every idea|build trust fast|need no one
             Feedback to a team member is best|specific and private if critical|shouted in front of all|vague|never given
             Favouritism in a team leads to|resentment|fairness|better work|trust
             When the group disagrees, a leader can|invite views and decide fairly|ignore all|quit|pick a friend's idea
             Setting an example means|doing what you ask of others|watching only|arriving late|breaking rules
             Delegating means|trusting others with tasks|doing everything|refusing help|hiding work
             Encouragement during setbacks|keeps motivation|lowers effort|is false always|wastes time
             A leader should seek help when|a problem is beyond them|never|only after failure|it is public
             Which shows service leadership?|helping a teammate who is stuck|taking the best job|skipping clean up|demanding praise
             ORDER|Reflect after a project.|ask the team|note what worked|thank people|improve next time"""),
    ]),
    ('lifeskills-8', 3, 'Safety and Critical Thinking', [
        L('Staying Safe from Online Predators',
          ['Some adults pretend to be young online to gain trust.', 'This is called grooming.', 'Warning signs include secrecy, gifts and flattery.', 'They may ask to move to a private chat.', 'They may ask for photos or a meeting.', 'It is never the child fault.', 'Stop contact, keep evidence and tell an adult.', 'You will not be in trouble for asking for help.'],
          [(1, 'grooming', 'mending', 'gaming'), (2, 'secrecy', 'weather', 'grammar')],
          """Grooming means|building trust to exploit|cleaning a pet|a haircut only|studying together
             A warning sign is being asked to|keep the chat secret|do your homework|tell your parents|take a break
             Moving to a private app is often used to|avoid adults noticing|improve safety|save battery|help study
             Unexpected gifts from an online contact are|a warning|harmless always|a school prize|a right
             If asked for a photo you|refuse and tell an adult|send one|send a friend's|delete all proof first
             Whose fault is grooming?|never the child's|the child's|a friend's|nobody can say
             Evidence should be|kept and shown to an adult|erased|posted publicly|edited
             A stranger online who says they are your age|may be lying|is certainly your age|is safe|is a classmate
             ORDER|If a chat feels wrong.|stop replying|keep evidence|tell an adult|block and report
             PAIRS|Match the sign to what it may mean.|flattery all the time=building trust|tell no one=hiding from adults|let us meet alone=serious danger""",
          """Predators may first appear|friendly and understanding|openly angry|as teachers on posters only|as adverts only
             If you already shared something|you can still get help|it is too late|hide it forever|pay them
             Threats to share photos should be|reported to an adult at once|obeyed|paid|kept secret
             Location sharing with online contacts is|unsafe|polite|required|harmless
             A safe response to meet me secretly is|no, and tell an adult|yes if near home|maybe later|send a time
             Privacy settings|limit who can contact you|remove all risk|are only for adults|share more
             A friend says an older person online is their secret partner. You|tell a trusted adult|promise silence|cheer|join the chat
             Reporting helps|protect you and others|only the predator|no one|the app's adverts
             Trusting your uneasy feeling is|sensible|silly|rude|wrong
             ORDER|Help a friend at risk.|listen|do not promise secrecy|go to an adult together|support them"""),
        L('Thinking Critically about Media',
          ['All media is made by someone with a purpose.', 'It selects what to include and leave out.', 'Camera angles and music shape feelings.', 'Fact can be checked, opinion expresses a view.', 'Bias can show in word choice.', 'Compare sources with different viewpoints.', 'Algorithms show more of what you watch.', 'This can create a narrow bubble.'],
          [(0, 'purpose', 'uniform', 'recipe'), (6, 'Algorithms', 'Teachers', 'Libraries')],
          """All media is made|with a purpose|by accident only|without choices|by machines alone always
             Which is a fact?|the bridge opened in May|it is the best bridge|the bridge is ugly|everyone should love it
             Calling a crowd a mob shows|loaded word choice|neutral reporting|a statistic|a date
             Algorithms tend to show|more of what you watch|all views equally|only schoolwork|nothing new ever and everything
             A filter bubble means|seeing a narrow range of views|cleaning a screen|a safe search|a photo effect
             Music in a video can|shape how you feel|verify the facts|date the story|name the source
             To widen your view|compare different sources|follow one channel|share headlines|mute disagreement
             What is left out of a story|can change its meaning|never matters|is always false|is shown later
             ORDER|Analyse a news clip.|identify maker|note purpose|check facts|compare coverage
             PAIRS|Match the feature to its effect.|sad music=stirs emotion|low camera angle=looks powerful|cropped photo=hides context""",
          """An opinion article should be read as|a viewpoint|a verified record|a law|a timetable
             Bias is|a leaning to one side|complete balance|a type of font|a fact check
             A graph with a shortened axis can|exaggerate differences|hide all numbers|prove honesty|remove bias
             Primary source means|first hand evidence|a popular blog|a retold rumour|an advert
             Who benefits from a message is|worth asking|never relevant|always nobody|a secret law
             Clickbait is a headline that|teases to get clicks|gives all the facts|cites sources|is dated
             Editing several clips together can|change what seems to have happened|never mislead|add proof|keep full context always
             A claim many sources repeat from one origin|still rests on one source|is proven many times|is a law|needs no check
             Critical thinking does not mean|rejecting everything|asking questions|checking evidence|weighing views
             ORDER|Break out of a bubble.|notice your feed|seek another view|read it fairly|reflect"""),
        L('CPR Awareness',
          ['Cardiac arrest means the heart stops pumping effectively.', 'The person is unresponsive and not breathing normally.', 'Shout for help and call emergency services.', 'Ask someone to fetch a defibrillator.', 'Push hard and fast in the centre of the chest.', 'The rate is 100 to 120 compressions a minute.', 'Follow the instructions of the call handler.', 'Take a certified course to learn it properly.'],
          [(3, 'defibrillator', 'calculator', 'thermometer'), (7, 'course', 'picnic', 'game')],
          """In cardiac arrest the person is|not responding or breathing right|sneezing again and again|talking to you very clearly|only lightly asleep in a chair
             First you should|call for emergency help|give water|sit them up|wait ten minutes
             Compressions go on the|centre of the chest|left ankle|throat|forehead
             The rate of compressions per minute is|100 to 120|10 to 20|300 to 400|1 to 2
             An AED is a|defibrillator|type of bandage|phone app for games|medicine
             A defibrillator is designed to be|used by following its prompts|used only by surgeons|charged by hand|used on the legs
             To learn CPR properly|take a certified course|watch one cartoon|guess|practise on a friend's chest
             Occasional gasps in a collapsed person are|not normal breathing|normal breathing|a sign of sleep|a cough
             ORDER|Act in a cardiac arrest.|check response|call for help|start compressions|use the AED
             PAIRS|Match the step to the reason.|calling early=help arrives sooner|compressions=keep blood moving|AED=may restart a normal rhythm""",
          """Cardiac arrest is|a life threatening emergency|a mild cramp|a skin rash|a headache
             Compressions should be|hard and fast|very light|slow and rare|on the stomach
             If you are unsure whether to call|call emergency services|wait and see|message a friend|post online
             A call handler can|guide you through CPR|diagnose by text only|send food|end the need to help
             Practice compressions on a real conscious person is|unsafe|fine|required|helpful
             Who can learn basic CPR?|most teenagers and adults|doctors only|nobody|only athletes
             Before approaching, check that|the area is safe|your hair is neat|a camera is on|they have a bag
             When help arrives you should|tell them what happened|leave silently|argue|hide the AED
             Delay in starting CPR|lowers chances of survival|raises them|has no effect|is advised
             ORDER|Make the area ready.|check danger|clear space|send for AED|begin help"""),
        L('Independent Travel',
          ['Plan the route and check timetables.', 'Keep your phone charged and carry some money.', 'Tell an adult your plan and arrival time.', 'Have a backup route.', 'Stay aware of surroundings.', 'Sit near the driver or others if uneasy.', 'Do not accept rides from strangers.', 'If plans change, send a message.'],
          [(1, 'charged', 'painted', 'locked'), (3, 'backup', 'secret', 'longer')],
          """Before travelling alone, check|timetables and route|a horoscope|shoe brands|cartoon times
             A backup route is useful if|a service is cancelled|you are hungry|it is sunny|you have homework
             Who should know your plan?|a trusted adult|every follower|a stranger|no one
             If you feel uneasy on a bus|move near the driver|hide at the back alone|get off anywhere dark|ignore everything
             A charged phone helps you|call if plans change|skip the fare|drive|hide
             Loud headphones at crossings|reduce awareness|improve it|are required|warn drivers
             A ride offered by a stranger|refuse|accept|accept if friendly|pay and go
             Carrying a little money helps if|you need another fare|you want to show it|a stranger asks|you lose interest
             ORDER|Make a solo journey.|plan|tell an adult|travel|confirm arrival
             PAIRS|Match the problem to the response.|missed bus=check the next and tell home|phone low=charge before leaving|followed=go to a busy place""",
          """Posting your live location publicly while travelling|can be unsafe|keeps you safe|is required|saves money
             If you are lost in a new town|ask staff in a shop or station|follow a stranger home|walk down empty lanes|wait in a parked car
             Valuables are best|kept out of sight|held up|left on a seat|given to others to hold
             Night travel calls for|extra planning|less care|dark hiding places|no phone
             A travel card should be|kept safe|shared with strangers|left in the gate|posted online
             If someone follows you|go where there are people and call|run down an alley|go straight home alone unseen|confront them
             Reading the emergency signs on transport|helps in a problem|wastes time always|is forbidden|is for drivers only
             Arriving safely message|reassures your family|is childish|costs a fare|reveals a password
             Trusting your instincts is|useful for safety|foolish|impolite|irrelevant
             ORDER|Change plans safely.|pause|check options|message an adult|continue"""),
    ]),
    ('lifeskills-8', 4, 'Money, Careers and Citizenship', [
        L('Borrowing and Interest',
          ['A loan is money borrowed that must be repaid.', 'Interest is the cost of borrowing.', 'A higher rate means paying more.', 'A longer loan usually costs more interest in total.', 'Example: borrow 1000 at 10 percent simple interest for 2 years.', 'The interest is 200 and you repay 1200.', 'Missing payments adds fees and harms credit.', 'Borrow only what you can repay.'],
          [(1, 'borrowing', 'cooking', 'sleeping'), (7, 'repay', 'lose', 'hide')],
          """Interest on a loan is|the cost of borrowing|a gift|your salary|a discount
             1000 at 10 percent simple interest for 2 years gives interest of|200|100|20|1200
             Total repaid in that example is|1200|1000|200|1100
             A higher interest rate means|you pay more|you pay less|nothing changes|the loan vanishes
             A longer loan at the same rate usually|costs more in total|costs nothing|is always cheaper|has no interest
             Missing payments can|add fees and harm credit|lower the debt|earn rewards|cancel the loan
             Before borrowing, ask|can I repay it|how shiny is the offer|who else borrowed|can I hide it
             A lender is one who|gives the loan|receives the loan|writes adverts only|pays your tax
             ORDER|Decide about a loan.|check need|compare rates|plan repayments|decide
             PAIRS|Match the term to its meaning.|principal=amount borrowed|interest=cost of borrowing|repayment=money paid back""",
          """Simple interest on 500 at 4 percent for 3 years is|60|20|12|560
             Borrowing 200 and repaying 260 means interest of|60|260|200|460
             Which loan is cheaper for 1000 over one year?|8 percent|18 percent|25 percent|40 percent
             Buy now pay later is|a form of borrowing|free money|a savings account|a gift
             A very fast loan with huge rates is|risky|ideal|free|a grant
             Saving first instead of borrowing|avoids interest|adds interest|costs more|is impossible
             Reading loan terms shows|fees and penalties|lottery numbers|your grades|the weather
             A credit record affects|future borrowing|your height|school subjects|eye colour
             Borrowing from a friend should also have|a clear agreement|no plan|secrecy|no repayment
             ORDER|Handle repayment trouble.|face it early|contact the lender|seek advice|make a plan"""),
        L('Exploring Careers',
          ['A career is your journey through work and learning.', 'Think about interests, strengths and values.', 'Research what people actually do in a job.', 'Check the skills and qualifications needed.', 'Talk to people who do the work.', 'Try clubs, volunteering or shadowing.', 'Jobs change, so keep learning.', 'There is more than one route.'],
          [(1, 'interests', 'receipts', 'recipes'), (6, 'learning', 'sleeping', 'waiting')],
          """A career is|a journey of work and learning|one job forever always|only a salary|a school subject
             Choosing well begins with|knowing yourself|copying a friend|a coin toss|the job's logo
             Job shadowing means|watching someone at work|doing their job alone|hiding|a school test
             Qualifications needed should be|checked early|guessed|ignored|invented
             Talking to a worker shows|the daily reality|the exam answers|nothing|only pay day
             Why keep learning?|jobs and skills change|schools require it forever|to forget|to avoid work
             Routes into work include|apprenticeships and study|only one university|only luck|only family
             Volunteering can show|what you enjoy|your blood type|tax rates|nothing useful
             ORDER|Research a career.|list interests|find jobs|check entry needs|talk to someone
             PAIRS|Match the interest to a field.|helping people=health and care|building things=engineering|writing stories=media""",
          """A transferable skill is|useful in many jobs|used in one job only|a type of bus pass|a subject code
             Which is transferable?|communication|a specific machine part number|a shoe size|a house key
             An apprenticeship combines|work and training|holiday and rest|only lectures|unpaid waiting
             Gender should|not limit career choice|decide all jobs|choose your subjects|set your pay
             A job advert lists|duties and requirements|your future|exam papers|a diary
             If your interests change|explore again|you are stuck|you failed|stop learning
             Salary is|one factor among several|the only factor|never relevant|fixed for all
             Reliable career information comes from|official careers services|rumours|an advert|a game
             Skills you gain from a club can include|teamwork|none|only trophies|only uniforms
             ORDER|Set a career exploring goal.|pick one field|read about it|try an activity|reflect"""),
        L('Local Government',
          ['Local government runs services in an area.', 'Examples are roads, water, waste and parks.', 'Names and duties differ between countries.', 'Councils are often elected.', 'Taxes and grants pay for services.', 'Residents can report problems.', 'They can attend meetings or give views.', 'Young people can join youth forums.'],
          [(0, 'services', 'holidays', 'cartoons'), (4, 'Taxes', 'Games', 'Songs')],
          """Local government runs|services in an area|the whole world|private homes|cartoon studios
             Which is often a local service?|waste collection|national defence alone|space travel|printing school books for the world
             Services are paid for mainly by|taxes and grants|wishes|adverts only|pupils
             Councillors are often|elected|drawn from cartoons|appointed by pupils|chosen by shops
             A broken street light can be|reported to the council|ignored forever|fixed by a child|sold
             Duties of councils|differ between countries|are identical everywhere|do not exist|change hourly
             Young people can share views through|youth forums|secret codes|adverts|exam papers
             Attending a public meeting lets you|hear and raise issues|set your own taxes|skip laws|sell roads
             ORDER|Report a local problem.|note details|find the right office|send report|follow up
             PAIRS|Match the problem to the service.|overflowing bins=waste team|broken swing in park=parks team|blocked drain=drainage team""",
          """Why does a community need local government?|to organise shared services|to end all rules|to sell schools|to stop voting
             A budget for a council must|balance many needs|fund one street only|be secret|have no limit
             A public consultation asks|residents for views|for exam marks|who to arrest|for passwords
             An elected councillor should represent|the people of the area|only friends|a company alone|themselves
             Which is a civic action for a teenager?|joining a clean-up|damaging a sign|faking a petition|shouting at staff
             Transparency in government means|decisions can be seen|meetings are hidden|records are burnt|nobody asks
             Taxes are|shared contributions|optional presents|fines only|school fees only
             A petition is stronger with|a clear request and true names|lots of invented names|rude words about people|no topic at all
             Public libraries are often|a local service|a private club only|illegal|a tax office
             ORDER|Campaign for a safer crossing.|collect facts|gather support|present to council|track the reply"""),
        L('Sustainable Choices',
          ['Sustainability means meeting needs without harming the future.', 'It links environment, society and economy.', 'A product has a life cycle.', 'It uses materials, energy and transport.', 'Buying less and choosing durable items helps.', 'Repair before replacing.', 'Fast fashion creates much waste.', 'Fair trade aims for better conditions for producers.'],
          [(0, 'future', 'past', 'weekend'), (5, 'Repair', 'Burn', 'Hide')],
          """Sustainability means meeting needs|without harming the future|by using all resources now|only for adults|once a year
             The three linked areas are|environment, society, economy|food, games, films|past, present, maps|roads, taps, bins
             A product life cycle includes|making, use and disposal|only the shop shelf|only adverts|only the price
             Before replacing a broken item|try to repair it|throw it in a river|buy three|burn it
             Fast fashion often leads to|a lot of waste|less waste|longer lasting clothes|no transport
             Fair trade aims to|improve producers' conditions|lower their pay|end all trade|hide origins
             A durable item|lasts longer|breaks sooner|cannot be used|adds more waste
             Food transported very far may|need more energy|need none|clean the air|grow itself
             ORDER|Choose a sustainable purchase.|ask if needed|check durability|check origin|buy or repair
             PAIRS|Match the action to the area helped.|saving water=environment|fair wages=society|buying local produce=local economy""",
          """Which is the most sustainable first step?|use what you already have|buy a new eco item|order many|discard old ones
             Greenwashing means|misleading green claims|washing green clothes|planting trees|recycling paper
             A reusable bag is better when|used many times|used once|left at home always|thrown after a week
             Who bears the cost of pollution?|often whole communities|no one|only factories' owners always|only tourists
             Sharing or renting tools|reduces the need to make more|doubles waste|is impossible|harms society
             Electronic items contain|materials worth recovering|only paper|nothing harmful ever|food
             A sustainable city might offer|good public transport|no parks|more traffic only|less recycling
             Small changes matter because|many people add up|they end all problems|they are compulsory|nobody else can act
             Companies can help by|designing products to last|making them break|hiding sources|adding packaging
             ORDER|Audit classroom waste.|collect a sample|sort it|measure|plan reductions"""),
    ]),
]
