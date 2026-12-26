# Grade 9 Life Skills.
NEW_SUBJECTS = {'lifeskills-9': 'Life Skills'}


def L(name, lesson, checks, quiz, exam):
    return {'name': name, 'lesson': lesson, 'checks': checks, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('lifeskills-9', 1, 'Wellbeing and Decisions', [
        L('Mental Health Awareness',
          ['Everyone has mental health, just as everyone has physical health.', 'It can be good one week and poor another.', 'Common difficulties include anxiety and low mood.', 'Signs include changes in sleep, appetite and interest.', 'Stigma stops people asking for help.', 'Listening without judging is powerful.', 'Never promise to keep a danger secret.', 'Urgent risk needs emergency help at once.'],
          [(0, 'mental', 'spare', 'school'), (4, 'Stigma', 'Kindness', 'Exercise')],
          """Mental health is something|everyone has|only ill people have|only adults have|nobody can affect
             Stigma often|stops people seeking help|makes help faster|cures low mood|improves sleep
             A possible sign of difficulty is|losing interest in usual things|one tired morning|liking a new song|finishing homework
             When a friend opens up, first|listen without judging|give a lecture|share it widely|change the subject
             If a friend is in immediate danger|get emergency help at once|wait a few weeks|keep it secret|post about it
             Which is a helpful support?|a school counsellor|a rumour page|being mocked|staying alone
             Low mood lasting weeks|deserves support|is laziness|should be hidden|always passes unaided
             Promising secrecy about self-harm is|not safe|loyal|required|helpful
             ORDER|Support a friend.|listen|take it seriously|tell a trusted adult|stay in touch
             PAIRS|Match the myth to the fact.|only weak people struggle=anyone can|talking makes it worse=talking often helps|it never improves=support helps recovery""",
          """Physical and mental health are|closely linked|completely unrelated|opposites|the same illness
             Which habit supports wellbeing?|regular sleep|all night gaming|skipping meals|isolation
             A respectful way to ask is|you seem down, want to talk?|what is wrong with you|stop being dramatic|cheer up now
             Comparing troubles to say yours are worse|shuts the talk down|shows care|solves it|builds trust
             Professional help is|a sensible step|a sign of failure|only a last resort for adults|useless
             If you cannot reach a trusted adult in an emergency|call emergency services|do nothing|wait for morning alone|ask a game chat
             Looking after your own wellbeing while helping|matters too|is selfish|is not allowed|makes you unhelpful
             Words such as crazy used as insults|add to stigma|reduce stigma|are medical terms|help recovery
             Exercise, friends and time outdoors can|support mood|replace all treatment|cause illness|end every worry
             ORDER|Look after your own mood.|notice changes|talk to someone|keep routines|get help if it lasts"""),
        L('Making Decisions',
          ['A good decision starts by naming the choice.', 'List your options, including waiting.', 'Think about short and long term effects.', 'Gather reliable facts.', 'Consider your values and who is affected.', 'Strong feelings can cloud judgment.', 'Choose, then review the result.', 'You can change course when you learn more.'],
          [(2, 'long', 'tall', 'wide'), (5, 'cloud', 'clean', 'count')],
          """The first step in a decision is to|name the choice|act at once|ask for likes|flip a coin
             Waiting can be|a real option|never allowed|the same as refusing all|a mistake always
             Good decisions consider|long term effects|only tonight|only others' dares|nothing
             Strong anger can|cloud judgment|sharpen facts|remove risk|add options always
             After choosing, it helps to|review the outcome|forget it|blame others|never change
             Who should be considered?|people affected|only yourself|no one|strangers online only
             A reliable fact comes from|a trustworthy source|a rumour|a meme|a guess
             Changing course after new facts is|sensible|weak|dishonest|impossible
             ORDER|Decide well.|define choice|list options|weigh effects|choose and review
             PAIRS|Match the trap to its meaning.|rushing=acting before thinking|herd choice=copying the crowd|wishful thinking=seeing only what you hope""",
          """A pros and cons list helps you|compare options|avoid deciding forever|hide facts|copy others
             Choosing a subject only because a friend did is|following the crowd|research|reflection|goal setting
             For a big decision it helps to|sleep on it|decide in a second|ask a stranger|ignore effects
             Sunk cost thinking means|staying because you paid|saving your money wisely|quitting something early|planning well ahead of time
             Which question tests a choice?|how will I feel in a year|is it very loud in here|does the choice rhyme|who will clap for me
             Asking an experienced adult can|add a view you missed|remove your responsibility|make it risk free|slow all learning
             A risk is|a chance of harm or loss|a certain gain|a kind of fact|a rule
             If every option has drawbacks|pick the best balance|do anything at all|give up|let chance decide
             Peer approval is|one factor, not the only one|the only test|never relevant|a fact
             ORDER|Review a decision.|recall the goal|check what happened|note a lesson|adjust"""),
        L('Advanced Study Strategies',
          ['Metacognition means thinking about how you learn.', 'Set a clear aim for each session.', 'Use retrieval and spacing.', 'Link new ideas to what you know.', 'Draw diagrams to show relationships.', 'Practise applying ideas to new problems.', 'Use feedback to change strategy.', 'Balance study with sleep and breaks.'],
          [(0, 'learn', 'dress', 'travel'), (6, 'feedback', 'weather', 'music')],
          """Metacognition means|thinking about how you learn|memorising without sense|studying while asleep|copying answers
             A clear session aim might be|solve ten ratio problems|study stuff|look at books|be clever
             Linking new ideas to old ones|aids memory|causes forgetting|wastes time|is cheating
             Applying ideas to new problems shows|understanding|luck only|neat writing|speed of reading
             If a method is not working|change strategy|repeat it longer|quit the subject|hide the marks
             Spacing means|returning to it over time|one long night|bigger handwriting|empty lines
             Diagrams help show|relationships|the price|only colours|nothing
             Sleep after study|helps consolidate memory|erases it|is optional for recall|replaces practice
             ORDER|Run a study session.|set aim|recall old work|practise new|check progress
             PAIRS|Match the strategy to its use.|flashcards=key terms|concept map=links between ideas|past paper=exam application""",
          """Feeling familiar with a page|is not the same as knowing it|proves mastery|guarantees marks|ends revision
             A wrong answer in practice is|useful information|a disaster|to be erased unread|proof to stop
             Interleaving means mixing|problem types|drinks|rooms|pens
             Explaining why an answer is right|deepens understanding|wastes effort|is rote copying|is not allowed
             Phones face down in another room|improve focus|lower recall|cause stress always|add marks directly
             A weekly review should|revisit older topics|only cover today's|skip mistakes|be avoided
             Setting tiny goals helps to|start and keep going|delay|confuse|reduce learning
             Comparing study hours with friends|says little about learning quality|shows who knows more|is the best measure|is required
             When stuck for long, you should|ask for help|copy|give up silently|guess and move on forever
             ORDER|Learn from a test.|sort errors by type|find cause|practise that type|retest"""),
        L('Healthy Habits',
          ['Habits are actions repeated until automatic.', 'A cue triggers a routine that gives a reward.', 'Start very small.', 'Link a new habit to an existing one.', 'Make good choices easy and bad ones harder.', 'Track progress.', 'Missing one day is not failure.', 'Restart the next day.'],
          [(1, 'cue', 'cup', 'coin'), (3, 'existing', 'imaginary', 'expensive')],
          """A habit is an action|repeated until automatic|done once|forced by law|forgotten
             A habit loop has cue, routine and|reward|receipt|rule|risk
             The best way to start is|very small|huge|all at once|secretly
             Linking a habit to brushing teeth uses|an existing routine|a penalty|a new phone|luck
             To eat more fruit, you can|keep it visible|hide it away|buy none|lock it up
             Missing one day means|restart tomorrow|give up|you failed forever|double everything
             Tracking progress|shows consistency|adds calories|stops habits|is pointless
             A cue for scrolling might be|feeling bored|brushing teeth twice a year|a blue pen|a closed door
             ORDER|Build a reading habit.|choose cue|read two pages|mark it|grow slowly
             PAIRS|Match the goal to a design.|less phone at night=charge outside room|drink more water=keep a bottle handy|regular study=same time each day""",
          """Why start small?|it is easier to repeat|it gives no result|it removes cues|it is slower for no reason
             To break a habit, it helps to|change the cue|make it easier|reward it more|do it daily
             A replacement habit|meets the same need in a better way|adds another bad one|removes all needs|is impossible
             Which is a realistic habit?|stretch for two minutes after waking|train five hours daily from today|never use screens again|sleep in class
             Support from family can|make habits easier|cancel progress|end all habits|replace your effort
             A streak should not|make you ill to keep it|be counted|motivate|be shared
             Rewards work best when|soon after the action|a year later|never linked|random and harmful
             Environment affects habits because|cues surround us|walls talk|habits are random|nothing changes behaviour
             Good habits for health include|regular meals and activity|skipping sleep|constant snacking|no water
             ORDER|Review a habit after two weeks.|look at tracker|notice barriers|adjust|continue"""),
    ]),
    ('lifeskills-9', 2, 'Working with Others', [
        L('Team Communication',
          ['Teams need clear goals and roles.', 'Messages should be specific.', 'Confirm who does what by when.', 'Give feedback about actions, not character.', 'Listen to quieter members.', 'Raise problems early.', 'Choose the right channel for the message.', 'Thank people for their work.'],
          [(3, 'actions', 'clothes', 'names'), (5, 'early', 'never', 'late')],
          """A specific message is|send the slides by Tuesday|do something soon|you know what to do|hurry
             Feedback should focus on|actions|character|looks|family
             Problems are best raised|early|after the deadline|never|by gossip
             A sensitive issue is best discussed|privately and calmly|in a public chat|by shouting|with emojis only
             Confirming roles prevents|duplicated or missed work|all talking|deadlines|teamwork
             Quieter members|may have valuable ideas|have nothing to add|should be skipped|must speak first always
             A group chat is poor for|resolving a serious conflict|sharing a meeting time|a file link|a reminder
             Thanking others|builds goodwill|wastes time|shows weakness|ends the team
             ORDER|Run a team meeting.|state goal|discuss|assign tasks|confirm dates
             PAIRS|Match the problem to the fix.|unclear task=ask for detail|missed deadline=talk and replan|one person dominates=invite others""",
          """You never help is weak feedback because it|is vague and blaming|is specific|names an action|offers a fix
             Better feedback is|please label the chart|your work is really bad|just try being smarter|whatever you like then
             Written instructions help when|details matter|nothing matters|you want confusion|the task is over
             Tone in text messages|can be misread|is always clear|never matters|is illegal
             If you will miss a deadline|warn the team in advance|say nothing|blame the app|delete the chat
             Agreeing meeting norms|sets shared expectations|removes freedom of thought|is pointless|ends meetings
             Summarising at the end|checks the next steps|repeats all the gossip|shares out the blame|forgets the team goal
             A role such as timekeeper|keeps discussion on track|judges people|replaces the leader always|stops ideas
             Trust in a team grows when|people keep commitments|promises are broken|information is hidden|credit is taken
             ORDER|Resolve a team delay.|state the facts|hear reasons|agree a new plan|follow up"""),
        L('Against Discrimination',
          ['Discrimination is unfair treatment based on who someone is.', 'It can be about race, religion, disability, sex and more.', 'It may be direct or indirect.', 'Indirect means a rule that seems equal but disadvantages a group.', 'Many countries have laws against it.', 'Bystanders can support the target.', 'Record what happened.', 'Report it to someone responsible.'],
          [(2, 'indirect', 'invisible', 'instant'), (6, 'Record', 'Forget', 'Share')],
          """Discrimination is|unfair treatment based on identity|any disagreement|a fair test|a free choice of food
             A rule that seems equal but disadvantages a group is|indirect discrimination|a kindness|a safety drill|empathy
             Which is direct discrimination?|refusing someone because of their religion|a test everyone can take with support|a ramp at a door|learning names
             A bystander can|support the person targeted|join in|film for laughs|leave them alone always
             Keeping a record helps|report accurately|start rumours|forget|punish the target
             Laws against discrimination exist in|many countries|no country|only one city|only schools of art
             Harassment includes|repeated hurtful behaviour|a single polite question|fair feedback|an invitation
             Positive steps such as a ramp|remove barriers|discriminate against walkers|are illegal|add stigma
             ORDER|Respond as a witness.|check safety|support the target|note facts|report
             PAIRS|Match the example to its type.|no hats rule affecting faith=indirect|insult about disability=harassment|hearing loop fitted=inclusion""",
          """Saying just a joke about someone's race|does not remove the harm|makes it fine|ends the issue|is a legal defence
             Who is responsible for a fair school?|everyone|only the target|only visitors|nobody
             Victim blaming means|blaming the person harmed|supporting the person harmed|reporting what happened|learning the facts first
             Unconscious bias is|a leaning we may not notice|a deliberate law|a medical test|a type of vote
             Fair recruitment looks at|skills and suitability|accent|skin colour|family name
             Using someone's chosen name and pronouns|shows respect|is discrimination|is harassment|is irrelevant to dignity
             If a teacher is told of discrimination they should|act on it|hide it|mock it|tell the target to accept it
             Allyship means|actively supporting others|speaking over them|keeping silent|claiming credit
             Diversity in a team often brings|a wider range of ideas|only conflict|no ideas|unfairness
             ORDER|Improve a club rule.|find who it excludes|ask them|change it|review"""),
        L('Family Responsibility',
          ['Teenagers can take on more at home.', 'Cooking, cleaning and caring are life skills.', 'Agree fair shares.', 'Follow through without reminders.', 'Money and time are family resources.', 'Some young people are carers.', 'Carers may need extra support.', 'School should not be sacrificed without help being sought.'],
          [(5, 'carers', 'drivers', 'voters'), (2, 'fair', 'secret', 'loud')],
          """A young carer is a child who|looks after a family member|owns a car|teaches at a school|runs a shop
             Young carers may need|extra support|more chores|no rest|to hide it
             Following through means|doing the task without reminders|promising only|waiting to be told|handing it on
             Cooking a simple meal is|a useful life skill|for adults only|unsafe always|a waste
             A fair share of chores considers|time and ability|gender only|who complains least|luck
             If caring affects school, you should|tell a trusted adult|drop school quietly|hide it|blame the relative
             Saving energy at home helps|family resources|nothing|only neighbours|waste
             Respecting shared spaces means|cleaning up after yourself|leaving a mess|taking all the space|locking rooms
             ORDER|Cook a meal safely.|wash hands|prepare|cook with care|clean up
             PAIRS|Match the task to the skill.|laundry=reading care labels|shopping=budgeting|cooking=food safety""",
          """Gender and chores: fairness means|anyone can do any task|girls cook only|boys never clean|parents do all forever
             Food safety includes|keeping raw meat apart from ready food|using one board for all unwashed|leaving rice out all night|tasting raw chicken
             A care label on clothes tells|how to wash them|their price next year|who owns them|the weather
             Agreeing a rota|reduces arguments|creates more always|removes duties|is childish
             A young carer can get help from|school and support staff|nobody at all, ever|a television advert|a computer game
             Independence grows through|practising real tasks|avoiding them|being waited on|complaining
             Asking to learn how to repair something|builds skill|is a burden always|is unsafe to ask|wastes time
             Elderly relatives often value|time and patience|being ignored|loud rushing|secrets
             Balancing study and home tasks needs|planning|no sleep|quitting one|blame
             ORDER|Plan a week of help.|list tasks|pick yours|set days|check in"""),
        L('Being an Active Bystander',
          ['A bystander sees something wrong happen.', 'People often assume someone else will act.', 'Your safety comes first.', 'You can distract, delegate, document or delay.', 'Distract by changing the focus.', 'Delegate by getting help from someone in charge.', 'Document facts if safe.', 'Delay means checking on the person afterwards.'],
          [(1, 'someone', 'no', 'every'), (5, 'Delegate', 'Delete', 'Deny')],
          """The bystander effect is|assuming someone else will act|helping instantly|watching a match|leaving school
             Before stepping in, think about|your safety|your hairstyle|your likes|the weather
             Distract means|change the focus safely|start a fight|record and post|walk off
             Delegate means|get someone in charge to help|do it all alone|ignore it|blame the victim
             Delay means|check on them afterwards|wait and then forget it|arrive late to the lesson|post about it next week
             Filming should be|only if safe and used responsibly|posted for views|done instead of getting help always|aimed at the hurt person for fun
             A simple supportive act is|sitting with the person|laughing|staring|leaving
             Physical fighting to stop it is|risky and best avoided|always best|required|safe
             ORDER|Act on something wrong.|notice|judge safety|choose a way|follow up
             PAIRS|Match the approach to an example.|distract=ask the target about homework|delegate=fetch a teacher|delay=send a kind message later""",
          """If many people are watching, each may|feel less responsible|act faster|feel obliged to lead|leave at once safely
             When you cannot intervene safely|get help|join in|do nothing at all ever|cheer
             Asking are you okay later|can matter a lot|is too late to help|is rude|reopens nothing useful ever
             Sharing a video of bullying|can deepen harm|protects the target|is reporting|is required
             Online, a bystander can|report and message support|add to the pile on|share it wider|like the insult
             Saying that is not okay calmly|shows it is not okay|makes you the guilty one|is a form of aggression|is completely useless
             Which adult could you delegate to?|a teacher|a random advert|a game bot|no one
             Courage here means|acting despite nerves, safely|having no fear|fighting|shouting insults
             The target may appreciate|not being alone|being photographed|being blamed|silence from all
             ORDER|Support after an incident.|check they are safe|listen|offer to report together|stay around"""),
    ]),
    ('lifeskills-9', 3, 'Information and Safety', [
        L('Data Privacy',
          ['Personal data is information that can identify you.', 'Names, location, photos and IDs are examples.', 'Companies collect data to run services and to advertise.', 'Permissions control what apps can access.', 'Share the minimum needed.', 'Many laws give rights to see or delete data.', 'Breaches can expose passwords.', 'Use two-step sign in.'],
          [(0, 'identify', 'entertain', 'feed'), (6, 'Breaches', 'Holidays', 'Updates')],
          """Personal data is information that|can identify you|is about the weather|is fictional|is on a cereal box only
             Which is personal data?|your location|the boiling point of water|a public holiday|a times table
             App permissions control|what the app can access|your marks|the battery size|app colour
             A good rule is to share|the minimum needed|everything|your ID widely|friends' data too
             After a data breach you should|change affected passwords|share the leak|ignore it|reuse the password
             Two-step sign in|adds protection|removes passwords from all risk forever|shares data|is only for banks by law everywhere
             A torch app asking for contacts is|suspicious|necessary|normal always|a legal duty
             Many laws let people|request their data|take others' data|ban all apps|hide crimes
             ORDER|Check a new app.|read what it wants|deny what is not needed|set privacy|review later
             PAIRS|Match the data to the risk.|birthday and school=impersonation|live location=being followed|password reuse=many accounts taken""",
          """Free services are often paid for by|advertising using data|nothing|schools|the weather
             Cookies can|remember what you do|bake food in an oven|delete your accounts|print paper money
             A privacy policy explains|how data is used|the recipe|the school timetable|game cheats
             Incognito mode|does not make you anonymous|hides you from everyone|encrypts all life|removes all tracking
             Sharing a friend's number without asking|affects their privacy|is your right|is harmless always|is required
             Old accounts you no longer use|are best closed|protect you|should be shared|hold no data
             A strong recovery method is|a current private email or phone|a public answer|your pet name posted online|none
             Children's data often gets|extra protection in law|no protection anywhere|public listing|automatic sale by right
             Before entering details on a site|check it is genuine|trust the colours|ignore the address|type fast
             ORDER|Respond to a leaked password.|change it|change reused ones|turn on two-step|watch the account"""),
        L('AI and Online Information',
          ['AI tools can write text and make images.', 'They predict patterns and can be wrong.', 'They may invent facts or sources.', 'Check important answers elsewhere.', 'Bias in data can lead to biased output.', 'Do not put private information into tools.', 'Use AI to support learning, not replace thinking.', 'Say when you have used it if rules require.'],
          [(2, 'invent', 'verify', 'refuse'), (4, 'Bias', 'Paper', 'Speed')],
          """AI generated answers|can be wrong|are always correct|are laws|cite only real sources
             Invented references mean you should|verify sources exist|copy them|trust them|add more
             Biased training data can|produce biased output|remove all bias|fix facts|do nothing ever
             Private information should be|kept out of AI tools|typed in freely|posted first|shared by others
             Using AI to support learning means|asking it to explain, then trying yourself|submitting its essay as yours|skipping practice|copying marks
             A deepfake is|a faked image, audio or video|a deep lake|a true recording|a school rule
             If school rules require it, you should|say you used AI|hide it|lie|blame a friend
             A realistic photo online|may be generated|is certainly real|proves events|cannot be edited
             ORDER|Use AI for a study question.|ask|read critically|check elsewhere|write in your words
             PAIRS|Match the risk to the check.|invented fact=find a reliable source|fake voice call=call back on a known number|one sided answer=ask for other views""",
          """AI text sounds confident|even when mistaken|only when correct|never|only when unsure
             Relying on it for every task may|weaken your own skills|guarantee mastery|improve memory most|replace exams
             A relative's voice asking urgently for money by phone|could be cloned, so verify|must be real|should be paid at once|cannot be faked
             Copyright matters because|others' work has owners|everything online is free|AI cannot copy|images have no authors
             A good prompt is|clear and specific|random letters|private data|an insult
             Who is responsible for what you submit?|you|the tool alone|no one|the internet
             Fairness of an AI system should be|questioned and tested|assumed|ignored|decided by likes
             Which task needs most care?|medical advice|a rhyme idea|a colour choice|a name for a pet
             Checking the date of information|matters as facts change|is pointless|is done by AI always|is illegal
             ORDER|Check a suspicious video.|pause|find the original|check reliable news|decide"""),
        L('Substances and Gambling',
          ['Alcohol and drugs affect the developing brain.', 'They impair judgment and reaction.', 'Mixing substances is especially dangerous.', 'Medicines should be used only as directed.', 'Gambling is designed so the operator profits.', 'Losses can lead to chasing more bets.', 'Game loot boxes can feel like gambling.', 'Help is available without shame.'],
          [(1, 'impair', 'improve', 'ignore'), (5, 'chasing', 'saving', 'planning')],
          """Alcohol and drugs|impair judgment|sharpen reactions|help the brain grow|remove risk
             Gambling is designed so that|the operator profits|players always win|no one loses|luck can be trained
             Chasing losses means|betting more to win back|saving carefully|stopping at once|asking for help
             Medicines should be taken|only as directed|from friends|doubled if slow|with alcohol
             Loot boxes are like gambling because|you pay for a random result|you choose the item|they are free|they teach maths
             If a friend is unwell after taking something|call emergency help|let them sleep it off alone|give more|hide it
             Saying no can be|short and firm|impossible|a long apology only|rude always
             Problem gambling can affect|money, mood and relationships|nothing|only height|only marks in art
             ORDER|Help in a substance emergency.|check breathing|call emergency services|place on side if unresponsive but breathing|stay with them
             PAIRS|Match the belief to the truth.|a win is due=each result is separate|I can stop anytime=addiction can grip|medicines are always safe=only as directed""",
          """After five losses, the chance of winning next on a fair roll|does not change|goes up|becomes certain|doubles
             Teen brains are more|vulnerable to addiction|immune to it|fully mature|unaffected by alcohol
             Vaping or drug offers from friends|can still be refused|must be accepted|are always safe|are tests of loyalty you owe
             A warning sign of gambling harm is|hiding spending|saving regularly|sleeping well|planning a budget
             Free spins offers aim to|draw you into paying|give lasting profit|teach saving|protect players
             Prescription medicine for another person|should never be taken|is safe|is fine once|helps exams
             When calling emergency services, honesty about what was taken|helps treatment|gets in the way|is unnecessary|delays care
             Healthier ways to feel excitement include|sport and creative projects|betting apps|drinking|risky dares
             Support can come from|a doctor, counsellor or helpline|the betting site's adverts|nobody|a rumour
             ORDER|Refuse an offer.|say no|suggest something else|leave|tell someone if worried"""),
        L('Road Safety as a Young Adult',
          ['Speed greatly affects how badly people are hurt.', 'Stopping distance includes thinking and braking.', 'Wet or icy roads increase it.', 'Distraction slows reaction.', 'Never ride with a driver who has been drinking.', 'Cyclists need helmets and lights.', 'Passengers can speak up.', 'Know the rules where you live.'],
          [(1, 'braking', 'parking', 'washing'), (4, 'drinking', 'singing', 'reading')],
          """Stopping distance is thinking distance plus|braking distance|parking distance|walking distance|the car length only
             On a wet road, stopping distance|increases|decreases|vanishes|stays identical
             A driver who has been drinking|should not be ridden with|is fine if slow|is safe on short trips|is better at night
             Phone use while driving|slows reaction|speeds it|helps focus|is required
             Higher speed in a crash means|more severe injury|less injury|no difference|safer impact
             A cyclist at night needs|lights|dark clothes only|headphones|no brakes
             A passenger who feels unsafe can|ask the driver to slow or stop|grab the wheel|stay silent always|film only
             Thinking distance grows when|tired or distracted|alert|rested|focused
             ORDER|Cycle safely.|check brakes|wear helmet|use lights|signal turns
             PAIRS|Match the hazard to the action.|drunk driver=find another way home|icy road=slow down and leave space|phone buzzing=wait until stopped""",
          """Doubling speed makes braking distance roughly|four times longer|the same|half|twice shorter
             Seat belts|reduce injury risk|cause most injuries|are only for front seats by physics|replace brakes
             Fatigue can affect driving|like alcohol can|not at all|only in daylight|by improving it
             Before a night out, plan|a safe way home|who will race|no return|a long walk on a motorway
             Pedestrians wearing something bright|are easier to see|become invisible|cause crashes|need not look
             Peer pressure to speed should be|resisted openly|obeyed|cheered|recorded for likes
             A helmet works best when|fitted and fastened|loose|carried in the bag|cracked
             At an accident, first|check danger to yourself|run into traffic|move everyone at once|take photos
             Learner drivers must|follow local licence rules|drive alone at once|skip lessons|borrow any car
             ORDER|At a crash scene.|stay safe|warn traffic if safe|call for help|reassure the injured"""),
    ]),
    ('lifeskills-9', 4, 'Money, Work and Rights', [
        L('Payslips and Taxes',
          ['A payslip shows earnings and deductions.', 'Gross pay is before deductions.', 'Net pay is what you take home.', 'Tax funds public services.', 'Other deductions may include pension or insurance.', 'Example: gross 1000, deductions 200, net 800.', 'Check hours and rate.', 'Tax rules differ between countries.'],
          [(1, 'before', 'after', 'without'), (2, 'home', 'away', 'apart')],
          """Gross pay is|pay before deductions|pay after deductions|a tax refund|a bonus only
             Net pay is|take home pay|total before tax|the tax itself|an expense
             In the example, net pay is|800|1000|200|1200
             Taxes commonly help fund|public services|private holidays|adverts|nothing
             A payslip should be|checked for errors|thrown away unread|shared publicly|edited
             10 hours at 80 per hour gives gross pay of|800|90|80|8000
             Deductions are|amounts taken from pay|extra gifts|interest earned|shop discounts
             Tax rules|differ between countries|are identical everywhere|do not exist|change daily by the minute
             ORDER|Check a payslip.|check hours|check rate|check deductions|compare net with bank
             PAIRS|Match the term to the meaning.|gross=before deductions|net=after deductions|deduction=amount taken off""",
          """Gross 2000 with 25 percent deductions gives net|1500|500|2500|1975
             Overtime paid at 1.5 times a rate of 100 is|150|101.5|50|250
             If your payslip is wrong, first|raise it with your employer|say nothing|quit at once|post it online
             Keeping payslips helps with|proof of income|cooking|passwords|timetables
             A pension deduction is|saving for later life|a fine|a shop fee|lost money always
             Cash work with no record can|leave you without protection|give extra rights|be safest|count as pension
             Minimum wage laws where they exist|set the lowest legal pay|limit top pay|remove tax|apply to prices
             Public services funded by tax may include|roads and schools|your personal phone|private parties|game credits
             Your tax or ID number should be|kept private|posted on a profile|given to adverts|used as a password
             ORDER|Start a first job sensibly.|read the contract|give required details|track hours|check first payslip"""),
        L('Careers and Skills',
          ['Employers look for skills and attitude.', 'Hard skills are technical abilities.', 'Soft skills include communication and reliability.', 'Evidence shows you have a skill.', 'School projects and volunteering give evidence.', 'Network by talking to people respectfully.', 'Keep learning as jobs change.', 'Choose experiences that test your interests.'],
          [(2, 'communication', 'accounting', 'welding'), (3, 'Evidence', 'Luck', 'Height')],
          """A hard skill is|a technical ability|being friendly|patience|honesty
             A soft skill is|teamwork|programming syntax|bricklaying technique|a licence number
             Evidence of reliability could be|a term of regular attendance|saying I am reliable|a new bag|a username
             Networking means|building respectful contacts|collecting likes|installing wifi|asking for money
             Volunteering can provide|experience and a reference|nothing|a salary by law|a degree
             Jobs change over time, so|keep learning|stop at school|avoid new tools|wait
             A reference is|someone who can vouch for you|a library only|a tax form|a game code
             Work experience helps you|test your interests|avoid choices|replace all study|skip skills
             ORDER|Show a skill with evidence.|name the skill|give a situation|say what you did|state the result
             PAIRS|Match the skill to evidence.|teamwork=played in a school team|organisation=planned an event|technical=built a simple website""",
          """Which answer shows evidence?|I ran a drive for 120 books|I am a very organised person|you can simply trust me on it|everyone I know says that
             Attitude includes|willingness to learn|hair style|phone brand|home size
             When contacting an adult about work experience|tell a parent first|meet them alone in secret|demand that they hire you|send them private photos
             A skill you can improve with practice is|public speaking|your birthday|your blood group|your birthplace
             Fake experience on an application|can lose trust and offers|is harmless|is expected|adds skill
             Online professional profiles should be|accurate and appropriate|full of insults|invented|anonymous
             Labour market information tells|which work is in demand|exam answers|your future exactly|a lucky number
             A gap between your skills and a job means|you can plan how to learn them|never apply to anything|lie|give up learning
             Curiosity at work is|valued|forbidden|irrelevant|a fault
             ORDER|Explore a pathway.|research|talk to people|try a taster|reflect"""),
        L('Writing a CV',
          ['A CV is a short summary of you for work or study.', 'Include contact details, education and experience.', 'Show skills with examples.', 'Keep it clear, often one or two pages.', 'Use action verbs like organised and led.', 'Tailor it to the role.', 'Check spelling carefully.', 'Be honest.'],
          [(4, 'action', 'secret', 'colour'), (7, 'honest', 'vague', 'long')],
          """A CV is|a short summary for work or study|a diary|a tax form|a school report written by others only
             A strong CV line begins with|an action verb|sorry|I think maybe|no words
             Which belongs on a CV?|relevant skills with examples|your bank PIN|family gossip|passwords
             Tailoring means|matching it to the role|adding pictures of clothes|making it longer|copying another
             Spelling errors|give a poor impression|help you stand out well|are expected|do not matter
             A teenager's CV usually should be about|one or two pages|ten pages|one word|a whole book
             Contact details should include|a sensible email address|your password|an ID number for all|a friend's address
             Claims on a CV should be|true|exaggerated|invented|copied
             ORDER|Write a CV.|list experience|choose relevant parts|draft with examples|proofread
             PAIRS|Match the section to its content.|education=schools and subjects|experience=volunteering and jobs|skills=abilities with examples""",
          """Which verb is strongest?|organised|did stuff|was there|went
             An email address for applications should be|simple and professional|a joke nickname|someone else's|random insults
             A cover letter|explains why you suit this role|repeats your password|replaces honesty|is a poem
             Recruiters often scan quickly, so|use clear headings|hide key facts|write one block|use tiny text
             Referees should be|asked for permission first|named without asking|invented|your best friend only
             Sensitive details like ID numbers|are usually left off|go at the top|are bolded|are required by all
             Proofreading works better if you|read aloud or ask someone|skip it|trust autocorrect only|send first
             A gap with no job can still show|activities and learning|nothing at all ever|dishonesty|fault
             Saving the file with your name|helps the reader find it|hides it|breaks it|shares passwords
             ORDER|Apply for a role.|read the advert|tailor CV|write a note|send and record"""),
        L('Rights and Responsibilities at Work',
          ['Young workers have legal protections.', 'Rules limit hours and dangerous work.', 'Employers must provide a safe workplace.', 'Workers should follow safety rules.', 'You should be paid as agreed.', 'Harassment is not acceptable.', 'Raise concerns with a manager or trusted adult.', 'Laws differ by country, so check locally.'],
          [(2, 'safe', 'loud', 'cold'), (5, 'Harassment', 'Training', 'Lunch')],
          """Young workers often have|limits on hours|no protections|fewer safety rights|unlimited night work
             Who must provide a safe workplace?|the employer|the customer only|no one|only the youngest worker
             A worker's duty is to|follow safety rules|skip training|hide accidents|take stock home
             Pay should be|as agreed and lawful|whatever the boss feels|in promises only|optional
             Harassment at work|is not acceptable|is part of the job|must be endured|is a training step
             If something is unsafe you should|report it|keep going silently|film and laugh|ignore it
             A written agreement helps because|terms are clear|it removes all duties|it lowers pay|it is secret from you
             Laws about young workers|differ by country|are the same everywhere|do not exist|only apply to adults
             ORDER|Raise a workplace concern.|note facts|speak to a manager|get adult support|follow formal steps
             PAIRS|Match the right or duty.|right=safety training|duty=arrive on time|right=agreed pay""",
          """An unpaid trial that lasts many weeks|may be unlawful, so check|is always fine|is a right of employers everywhere|gives you pension
             If asked to use dangerous equipment without training|refuse and ask for training|try it anyway|guess|film it
             Confidentiality at work means|keeping private data private|hiding accidents from staff|lying to family about safety|keeping harassment a secret
             Accidents at work should be|recorded and reported|forgotten|blamed on others|posted online
             A contract before starting|should be read|is signed unread|is never given|is optional to keep
             Equal treatment means|no unfair difference based on identity|same job for all|same pay whatever the work|no rules
             Breaks during a shift|are often required by law|are a favour never required|are banned|count as theft
             A trade union can|support members on work issues|set your school marks|run your bank|choose your friends
             Being punctual and honest are|responsibilities|rights only|optional|penalties
             ORDER|Leave a job properly.|give notice|finish duties|return items|ask for a reference"""),
    ]),
]
