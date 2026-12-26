# Grade 6 Life Skills.
NEW_SUBJECTS = {'lifeskills-6': 'Life Skills'}


def L(name, lesson, checks, quiz, exam):
    return {'name': name, 'lesson': lesson, 'checks': checks, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('lifeskills-6', 1, 'Understanding Yourself', [
        L('Changes in Adolescence',
          ['Adolescence is the time between childhood and adulthood.', 'The body, brain and feelings all change.', 'The part of the brain used for planning is still developing.', 'So strong feelings can arrive before careful thought.', 'Pausing before acting helps.', 'Sleep needs stay high, about nine hours or more.', 'Wanting more independence is normal.', 'Trusted adults can still guide you.'],
          [(2, 'planning', 'smelling', 'digesting'), (4, 'Pausing', 'Rushing', 'Shouting')],
          """Adolescence comes between childhood and|adulthood|infancy|birth|old age
             Which part of development is still going on?|planning in the brain|growing first teeth|learning to crawl|nothing changes
             A useful habit when feelings are strong is to|pause first|act at once|post it online|slam a door
             Teenagers usually need about|nine hours sleep|four hours sleep|two hours sleep|no sleep
             Wanting more independence is|normal|a fault|an illness|rare
             With more independence comes more|responsibility|homework only|height|luck
             Changes happen to different people at|different times|exactly one time|night only|school only
             Who can still guide a teenager?|trusted adults|no one at all|only friends|only adverts
             ORDER|Handle a strong feeling.|notice it|pause|think|respond
             PAIRS|Match the change to an example.|body=growth spurt|feelings=quick mood shifts|social life=friends matter more""",
          """Because planning skills are still developing, teens may|take quick risks|never feel anything|stop learning|sleep less safely
             Feeling awkward about change is|common|strange|harmful|impossible
             A good response to a parent's safety rule you dislike is to|discuss it calmly|break it secretly|shout|leave home
             Screens late at night often|delay sleep|add sleep|improve memory|grow muscles
             Which is a sign of growing maturity?|owning a mistake|blaming others|never helping|hiding plans
             Comparing bodies online can|lower confidence|guarantee health|speed growth|teach facts
             Exercise during these years helps|body and mood|nothing|only height|only marks
             If low mood lasts for weeks|seek help|wait years|hide it|skip meals
             Who can explain body changes accurately?|a school nurse|an advert|a game character|a rumour
             ORDER|Agree a new freedom.|ask|listen to concerns|agree rules|keep your word"""),
        L('Emotional Intelligence',
          ['Emotional intelligence means understanding and managing feelings.', 'First name the feeling exactly.', 'Annoyed, anxious and disappointed are different.', 'A trigger is something that sets off a feeling.', 'Notice your triggers.', 'Choose a response instead of reacting.', 'Read others by their words, face and tone.', 'Feelings are information, not orders.'],
          [(3, 'trigger', 'ladder', 'receipt'), (7, 'information', 'rubbish', 'commands')],
          """A trigger is something that|sets off a feeling|ends all feelings|measures mood|hides a face
             Why name a feeling exactly?|to choose a fitting response|to sound clever|to hide it|to blame others
             Which is more precise than bad?|disappointed|thing|very|stuff
             Feelings are best treated as|information|orders|enemies|secrets
             Reacting means acting|without thinking|after planning|very slowly|with help
             To read others, notice|face and tone|shoe size|bag colour|house number
             A common trigger is|being interrupted|a blank wall|the alphabet|a dry spoon
             Managing a feeling does not mean|pretending it is absent|breathing|talking|taking time
             ORDER|Respond wisely.|notice the feeling|name it|consider choices|act
             PAIRS|Match the feeling to a likely cause.|anxious=a test tomorrow|proud=finishing a hard task|jealous=a friend's new award""",
          """Anger often hides another feeling such as|hurt|hunger only|sleep|colour
             A message feels rude. First you|consider other meanings|reply angrily|forward it|block everyone
             Noticing your triggers lets you|prepare for them|avoid all people|stop feeling|win arguments
             Which shows emotional intelligence?|asking how someone is|mocking tears|ignoring tone|blaming quickly
             Body signals of worry include|a tight stomach|longer nails|new freckles|sharper pencils
             A mood journal helps you|spot patterns|forget days|avoid feelings|get marks
             When a friend is upset, first|listen|fix it fast|change subject|compare troubles
             It is healthy to|talk about feelings|bury them all|act on each one|deny them
             A friend snaps at you before a test. It may be|nerves|a new height|hunger for praise|a fire drill
             ORDER|Calm before replying.|stop typing|breathe|reread|reply kindly"""),
        L('Sleep, Screens and Health',
          ['Your body clock is affected by light.', 'Bright screens at night can delay sleep.', 'Endless feeds have no natural stopping point.', 'Set your own stopping point.', 'Charge your phone outside the bedroom.', 'Daylight and exercise in the day help sleep.', 'Caffeine can keep you awake for hours.', 'Regular meals keep energy steady.'],
          [(0, 'light', 'sound', 'paper'), (6, 'Caffeine', 'Water', 'Rice')],
          """Your body clock is strongly affected by|light|clothes|names|books
             Which can keep you awake for hours?|caffeine|plain water|a warm bath|a quiet story
             A good place to charge a phone at night is|outside the bedroom|under the pillow|in your hand|on your face
             Endless feeds make it|hard to stop|easy to sleep|quick to finish|impossible to read
             Daytime exercise usually|helps sleep|prevents sleep all week|stops growth|causes hunger to vanish
             A regular bedtime helps the body|expect sleep|forget rest|stay alert|skip meals
             Skipping meals often leads to|low energy|better focus|more height|extra sleep
             Which drink often contains caffeine?|cola|milk|water|fresh juice
             ORDER|Wind down at night.|finish screens|wash|read|lights out
             PAIRS|Match the habit to its effect.|late screen use=delayed sleep|morning daylight=alert morning|regular meals=steady energy""",
          """Lack of sleep can weaken|concentration|eye colour|height already grown|spelling of your name
             A timer or app limit helps you|stop on purpose|scroll longer|sleep less|charge faster
             Weekend lie-ins that are very long can|upset your body clock|fix all sleep loss|add memory|replace exercise
             Which is a sign of too much screen time?|missing meals and sleep|finishing chores|meeting friends outdoors|reading a chapter
             Feeling you must reply at once is|pressure you can limit|a law|healthy always|unavoidable
             Good posture matters because|strain builds up|screens need it|it saves power|it speeds typing only
             To rest your eyes from a screen, you can|look far away|stare much closer|rub them very hard|dim all the lights
             Sleep supports the brain in|storing memories|losing all facts|printing notes|making noise
             Which habit helps sleep most?|a regular bedtime|a midnight snack of cola|a phone in bed|long evening naps
             ORDER|Cut late scrolling.|notice the habit|set a limit|move the phone|try for a week"""),
        L('Effective Revision',
          ['Memory fades unless you revisit ideas.', 'Spaced repetition means reviewing after growing gaps.', 'Retrieval practice means recalling without looking.', 'Mixing topics helps you choose the right method.', 'Summarise a page in a few key points.', 'Use practice papers under timed conditions.', 'Study your mistakes.', 'Plan backwards from the test date.'],
          [(1, 'gaps', 'meals', 'colours'), (2, 'looking', 'sleeping', 'eating')],
          """Spaced repetition means reviewing|after growing gaps|only once|all in one night|never
             Retrieval practice means|recalling without looking|copying neatly|reading aloud once|buying books
             Mixing topics helps you|choose the right method|forget quickly|avoid thinking|study less
             A summary should be|short key points|the whole page again|one drawing only|blank
             Timed practice prepares you for|exam conditions|cooking|games|holidays
             Mistakes should be|studied|hidden|ignored|erased from memory
             Plan revision backwards from the|test date|your birthday|last year|lunch hour
             Without review, memory usually|fades|doubles|stays perfect|moves away
             ORDER|Revise with retrieval.|study|close notes|recall|check
             PAIRS|Match the method to its description.|spacing=review over days|retrieval=recall from memory|interleaving=mix topics""",
          """Rereading alone often feels easy but|teaches less|teaches most|is illegal|erases notes
             Ten days before a test, the best plan is|a little each day|nothing until night nine|one all-night session|only buying pens
             After a practice paper|check and correct|throw it away|record the date only|stop
             A topic you find easy still needs|brief review|no thought ever|all your time|a new book
             Explaining to a friend reveals|gaps in understanding|their address|your height|nothing
             A quiet, tidy desk|reduces distraction|adds marks itself|replaces study|stops memory
             Breaks in a long session|keep focus|waste learning|cause failure|are cheating
             The night before a test|sleep well|stay up late|start new topics|skip dinner
             Which is retrieval practice?|a quiz from memory|highlighting a page|copying headings|buying a folder
             ORDER|Make a revision plan.|list topics|count days|assign topics|review progress"""),
    ]),
    ('lifeskills-6', 2, 'Friends, Family and Society', [
        L('Changing Friendships',
          ['Friendships often change at secondary age.', 'Interests and classes may differ.', 'It can hurt, but it is normal.', 'Healthy friendships have trust and respect.', 'Unhealthy ones use control or put-downs.', 'You can have several friend groups.', 'Join clubs to meet new people.', 'End a harmful friendship calmly and safely.'],
          [(3, 'trust', 'fear', 'debt'), (6, 'clubs', 'queues', 'banks')],
          """A healthy friendship is built on|trust and respect|fear and control|money|secrets from family
             Which is a warning sign?|regular put-downs|kind honesty|different hobbies|saying no politely
             Friendships changing over time is|normal|a failure|unnatural|forbidden
             A good way to meet people is to|join a club|wait in silence|copy strangers|avoid lunch
             A friend who says you may talk to no one else is|controlling|caring|generous|fair
             Having several friend groups is|healthy|disloyal|impossible|rude
             To end a harmful friendship|step back calmly|spread stories|post their secrets|threaten
             Feeling sad when friends drift is|understandable|silly|a fault|strange
             ORDER|Reconnect with a friend.|send a kind message|suggest a plan|listen|meet
             PAIRS|Match the behaviour to the type.|keeps your confidence=healthy|mocks you daily=unhealthy|respects your no=healthy""",
          """Real friends are happy when you|do well|fail|are alone|owe them
             Jealousy in a friendship is best|talked about|acted out|hidden for years|used to control
             A friend asks you to lie to your parents. You|refuse|agree at once|add to the lie|keep quiet forever
             Online friends you have never met should|be treated with caution|be given your address|be met alone|know your passwords
             Being left out of a plan once|may not be deliberate|proves hatred|ends all friendship|needs revenge
             Which keeps a friendship strong?|making time to listen|keeping score|gossiping|testing loyalty
             Trust can be rebuilt by|keeping promises|new lies|demanding it|ignoring the harm
             If you feel unsafe with a friend|tell an adult|stay quiet|meet alone|send money
             Joining a new friend group means you|can still be kind to old friends|must drop old friends|owe them money|change your name
             ORDER|Raise a problem with a friend.|pick a calm time|say how you feel|hear them|agree a change"""),
        L('Active Listening',
          ['Active listening means giving full attention.', 'Put devices away.', 'Use small signals like nodding.', 'Do not interrupt or judge at once.', 'Reflect back what you heard.', 'Example: so you felt ignored when the plan changed?', 'Ask open questions.', 'Open questions cannot be answered with just yes or no.'],
          [(0, 'attention', 'money', 'advice'), (6, 'open', 'closed', 'trick')],
          """Active listening means giving|full attention|quick advice|a long speech|half a glance
             Which is an open question?|how did that feel?|are you fine?|did you go?|is it Monday?
             Reflecting back means|saying what you understood|copying to mock|changing topic|correcting grammar
             During listening, devices should be|put away|held up|used for games|played loudly
             Which signal shows you follow?|nodding|yawning|turning away|sighing loudly
             Judging at once can make a speaker|stop sharing|share more|feel safe|speak faster
             So you felt ignored? is an example of|reflecting|arguing|blaming|joking
             Advice is best given|when it is wanted|before they speak|in the first second|always and at length
             ORDER|Listen actively.|face them|let them speak|reflect back|ask a question
             PAIRS|Match the action to what it does.|nodding=shows you follow|open question=invites more|summary=checks understanding""",
          """Planning your reply while they talk means you|miss things|hear more|help them|remember all
             A pause after someone speaks|gives them room|is always rude|ends the talk|shows boredom
             Which is a closed question?|did you finish?|what happened next?|how was your day?|why do you think so?
             If you did not catch something|ask them to repeat|pretend|nod anyway|change subject
             Listening well during disagreement can|lower tension|raise it always|end learning|prove you wrong
             Good listeners notice|feelings behind words|only spelling|only volume|nothing
             Comparing with your own story too soon|shifts the focus|is the best help|shows patience|is reflecting
             A speaker shares a serious worry. You|listen and get adult help|post it|joke about it|promise secrecy
             Eye contact while listening should be|natural and comfortable|a hard stare|never used|upwards only
             ORDER|Summarise a discussion.|listen to all|note main points|say them back|correct mistakes"""),
        L('Family Relationships',
          ['Families take many forms.', 'Each member has needs and duties.', 'Disagreements are part of family life.', 'Choose a calm time to talk.', 'Say what you need and listen to theirs.', 'Helping at home shows care.', 'Big changes like moving or separation are hard.', 'No child should feel unsafe at home.'],
          [(3, 'calm', 'noisy', 'busy'), (7, 'unsafe', 'happy', 'rested')],
          """Families|take many forms|are all identical|must be large|have no duties
             The best time to raise an issue is|a calm moment|during a shout|as they leave|at midnight
             Helping at home shows|care|weakness|fear|boredom
             Disagreements in families are|common|proof of no love|forbidden|rare anywhere
             If parents separate, the children are|not to blame|the cause|in charge|unaffected always
             A child who feels unsafe should|tell a trusted adult|stay silent|handle it alone|hide forever
             Listening to a parent's concern helps|reach agreement|start a fight|end talking|waste time only
             Big changes can cause|mixed feelings|no feelings|only joy|only height
             ORDER|Discuss a house rule.|pick a time|share your view|hear theirs|agree a trial
             PAIRS|Match the need to a helpful action.|quiet to study=agree a homework hour|shared chores=make a rota|privacy=knock before entering""",
          """A chores list shared fairly|spreads the work|punishes one|removes duties|causes hunger
             Younger siblings often need|patience|mockery|to be ignored|your things taken
             Spending time together without screens|strengthens bonds|wastes days|causes quarrels always|is unsafe
             When a grandparent is unwell, you can|offer small help|make noise|ignore them|complain
             Saying I feel crowded, may I have some time? is|a clear request|rude|a threat|a lie
             Trust at home grows with|honesty|secrets|broken promises|shouting
             Money worries at home are|not a child's job to fix|solved by a child alone|a reason to hide|never real
             Outside help for family problems can come from|a counsellor|an advert|a stranger online|nobody
             A new baby in the family often means|routines change|chores vanish|nothing changes|school stops
             ORDER|Cool a family argument.|take a break|calm down|return|talk it through"""),
        L('Stereotypes and Prejudice',
          ['A stereotype is a fixed belief about a group.', 'Prejudice is judging before knowing.', 'Discrimination is acting on prejudice.', 'Example: assuming an old person cannot use a phone is a stereotype.', 'Refusing to teach them because of it would be discrimination.', 'Media can repeat stereotypes.', 'Check your own assumptions.', 'Speak up safely for fairness.'],
          [(1, 'before', 'after', 'without'), (2, 'acting', 'sleeping', 'singing')],
          """Prejudice means|judging before knowing|learning first|treating equally|asking politely
             Discrimination is|acting on prejudice|a private hobby|a kind word|a fair test
             A stereotype is a|fixed belief about a group|single proven fact|school rule|type of poem
             Assuming all old people dislike phones is|a stereotype|a fact|empathy|fairness
             Refusing someone a place because of their group is|discrimination|inclusion|kindness|curiosity
             Media can|repeat stereotypes|never affect views|only report facts|remove all bias
             To check an assumption, ask|what is my evidence|who will agree|how fast can I decide|is it popular
             Everyone can have|unnoticed assumptions|no bias ever|only facts|the same views
             ORDER|Challenge a biased joke.|stay calm|say it is unfair|support the person|tell an adult
             PAIRS|Match the term to the example.|stereotype=boys never cry|prejudice=disliking before meeting|discrimination=barring from a team""",
          """Meeting people from a group often|reduces prejudice|creates it always|has no effect ever|removes facts
             A film shows every villain with a foreign accent. This can|build unfair links|teach fairness|prove accents are bad|help nobody notice
             Fair selection for a role uses|skills needed|appearance|family name|where they pray
             A person who stays silent about unfairness may|let it continue|stop it|end it quickly|prove it fair
             Which challenges a gender stereotype?|a girl leading the robotics team|saying dolls are only for girls|saying boys cannot nurse|choosing by gender
             Generalising from one person is|unreliable|scientific|respectful|accurate
             Respecting others includes|using their correct name|inventing nicknames|mocking food|copying accents
             Laws in many countries protect people from|discrimination|homework|weather|sleep
             A news story blames one group for a problem. You|check the evidence|believe it at once|share it widely|add to it
             ORDER|Rethink a first impression.|notice the judgment|question it|learn more|update your view"""),
    ]),
    ('lifeskills-6', 3, 'Safety', [
        L('Your Digital Footprint',
          ['A digital footprint is the trail you leave online.', 'Posts, likes and searches can be recorded.', 'Deleted posts may still exist as copies.', 'Schools or employers may see public posts.', 'Check privacy settings often.', 'Think before you post.', 'Do not tag others without consent.', 'A positive footprint can show your interests.'],
          [(0, 'trail', 'shoe', 'song'), (6, 'consent', 'money', 'sound')],
          """A digital footprint is|your trail online|a shoe print|a password|a screen size
             Deleted posts|may still be copied|always vanish|return to you only|cannot be seen ever
             Who might see public posts?|employers|nobody|only you|only pets
             Before tagging a friend|get consent|do it quietly|add their address|make it public
             Privacy settings should be|checked often|ignored|set by strangers|removed
             Which adds to a footprint?|a search|a paper diary|a thought|a pencil note
             A good test before posting is|would I be happy later|is it late|will it be loud|is it long
             A positive footprint might show|your project work|your home key|your password|rude replies
             ORDER|Tidy your footprint.|search your name|review posts|change settings|remove what you can
             PAIRS|Match the action to the risk.|posting location=people know where you are|weak password=account taken|public photo=copied by others""",
          """Apps that are free often earn money from|your data and attention|nothing|your homework|your sleep only
             A private account|reduces but does not end risk|makes copying impossible|hides from the app company|is never needed
             Posting a holiday live can reveal|that your home is empty|your blood type|your grades|nothing
             If someone posts your photo without consent|ask and report it|post theirs back|ignore forever|share it more
             Screenshots mean that messages|can outlast deletion|cannot be saved|self destroy|are private forever
             Two-step sign in adds|extra protection|more adverts|less safety|public access
             A school uniform in a photo may show|where to find you|your age only|your thoughts|your marks
             Kind posts and comments|shape how others see you|are invisible|are illegal|delete old posts
             Search results about you can include|old public posts|your private thoughts|your dreams|unsent notes
             ORDER|Join a new platform safely.|check age limit|use a new strong password|set privacy|add known people"""),
        L('Scams and Passwords',
          ['A scam tricks people out of money or information.', 'Phishing uses fake messages that look real.', 'Warning signs are urgency, prizes and threats.', 'Check the sender and the web address.', 'Do not click unknown links.', 'Use a different strong password for each account.', 'A long passphrase is strong and memorable.', 'No real company needs your password by message.'],
          [(1, 'fake', 'paper', 'printed'), (6, 'passphrase', 'nickname', 'birthday')],
          """Phishing means|fake messages that trick you|a water sport|a type of password|a safe site
             A common warning sign is|urgent demands|clear known sender|no links|a calm face to face talk
             You win a phone you never entered for. It is likely|a scam|real|a school test|a gift from the bank
             A strong password is|long and unique|your birthday|1234|reused everywhere
             A passphrase is|several words together|one letter|your name|a number on your bag
             A real company will|not ask your password by message|ask for it often|need your bank code by chat|threaten you
             Before clicking, check the|web address|font colour|time of day|screen size
             If you fell for a scam|tell an adult at once|keep it secret|send more money|delete nothing and wait
             ORDER|Check a suspicious message.|do not click|look at the sender|ask an adult|report it
             PAIRS|Match the sign to the trick.|act now=urgency|you have won=fake prize|pay or lose it=threat""",
          """Why use different passwords?|one leak will not open all|it is faster|sites require poems|to forget them
             A web address with odd spelling may be|a copy site|the safest site|government proof|older software
             A friend's account asks for money. You|check with them another way|send it|share the request|give a card number
             A password manager helps|store unique passwords|post passwords|remove security|guess others'
             Free game coins links often|steal accounts|give real coins safely|improve skills|are official
             One-time codes sent to you should be|told to no one|read to callers|posted|emailed to sellers
             Updating software helps|fix security holes|add scams|delete accounts|slow all safety
             Public wifi is a poor place for|banking|reading a saved book|using a calculator|listening offline
             A message says your account closes today unless you click. You|do not click and check|click quickly|reply with a password|forward it to all
             ORDER|If your account is taken.|tell an adult|reset the password|check other accounts|warn contacts"""),
        L('First Aid: Burns and Bleeding',
          ['Check for danger before helping.', 'Call for adult or emergency help.', 'For heavy bleeding, press firmly with a clean cloth.', 'Keep pressing and do not remove soaked layers.', 'Cool burns under cool running water for twenty minutes.', 'Remove rings or tight items near a burn if not stuck.', 'Cover a cooled burn loosely with clean film or cloth.', 'Do not burst blisters.'],
          [(0, 'danger', 'money', 'music'), (7, 'blisters', 'balloons', 'bottles')],
          """Before helping you should|check for danger|take a photo|run away|move the person
             Heavy bleeding needs|firm pressure|cold drinks|shaking|butter
             If the cloth soaks through|add another on top|peel it off|stop pressing|wash the wound hard
             Cool a burn for about|twenty minutes|twenty seconds|one hour in ice|no time
             Blisters should be|left whole|burst|scrubbed|picked
             Cover a cooled burn with|clean film or cloth|cotton wool|butter|soil
             Rings near a swelling burn should be|removed if not stuck|pushed tighter|left and twisted|cut from the skin
             For a large or deep burn|call emergency help|wait a week|use cream only|do nothing
             ORDER|Help a bleeding cut.|check danger|call for help|press firmly|keep pressing
             PAIRS|Match the injury to the action.|burn=cool with water|heavy bleeding=press firmly|blister=leave it""",
          """Ice or iced water on a burn can|cause more damage|heal it faster|seal it safely|be required
             To protect yourself from blood, use|gloves or a plastic bag|bare hands always|your mouth|a tissue only
             A burn on clothing stuck to skin|is not pulled off|should be ripped away|is scrubbed|is ignored
             Signs of shock include|pale, cold and faint|rosy and lively|hungry and loud|taller
             A person in shock should|lie down and keep warm|run about|stand in the sun|eat a big meal
             An object stuck in a wound should be|left in place|pulled out|twisted|pushed deeper
             When calling for help, say|where and what happened|only your own name|nothing at all to them|a long funny story
             Chemical burns are usually rinsed with|lots of running water|another chemical|oil|a dry brush
             Before touching an injured person, ask|can I help you|where is my phone|who will pay me|what is for lunch
             ORDER|Treat a small burn.|stop the source|cool with water|cover loosely|get advice"""),
        L('Fire and Electrical Safety',
          ['Fire needs heat, fuel and oxygen.', 'Removing one of them stops a fire.', 'Never leave cooking unattended.', 'Do not overload sockets.', 'Damaged wires should not be used.', 'Never use water on electrical or oil fires.', 'Test smoke alarms regularly.', 'In a fire, get out, stay out and call for help.'],
          [(0, 'oxygen', 'water', 'sand'), (3, 'sockets', 'pockets', 'baskets')],
          """A fire needs heat, fuel and|oxygen|water|sand|ice
             To stop a fire you can|remove one of the three|add fuel|fan it|add heat
             Water on an oil fire|makes it spread|puts it out safely|cools it gently|is advised
             An overloaded socket can|overheat|save power|charge faster safely|stop fires
             A frayed charger cable should be|replaced|taped and hidden under a rug|used in the bath|pulled harder
             Smoke alarms should be|tested regularly|covered|removed for cooking|ignored
             Cooking should be|watched|left to run|started before leaving|covered with cloth
             Once out of a burning building|stay out|go back for a phone|use the lift|hide in the hall
             ORDER|React to a fire.|raise the alarm|get out|call for help|wait at the meeting point
             PAIRS|Match the hazard to the safe step.|loose wire=tell an adult|candle=keep away from curtains|hot pan=turn handle inward""",
          """A fire blanket works by|cutting off oxygen|adding fuel|adding heat|making wind
             Electricity and water are|a dangerous mix|safe together|needed for charging|harmless
             Before unplugging a smoking device|switch off power if safe|pour water|pull by the wire|blow on it
             A heater should be kept|well away from cloth|under a blanket|beside papers|on the bed
             Charging a phone under a pillow can|trap heat|cool it|save battery|be safest
             Flammable liquids belong|away from flames|by the stove|near matches|in the oven
             Closing doors behind you in a fire|slows the spread|speeds it|traps helpers always|does nothing
             A blocked escape route should be|cleared before any fire|decorated|locked|ignored
             If someone's clothes catch fire, they should|stop, drop and roll|run for water|wave their arms|hide in a cupboard
             ORDER|Make a home fire check.|walk each room|spot hazards|tell the family|fix them"""),
    ]),
    ('lifeskills-6', 4, 'Money, Rights and Planet', [
        L('Banks and Saving',
          ['A bank keeps money and records it.', 'A savings account may pay interest.', 'Interest is extra money paid on savings.', 'Example: 5 percent of 200 is 10 for a year.', 'A deposit puts money in.', 'A withdrawal takes money out.', 'Keep your card and PIN private.', 'Check statements for mistakes.'],
          [(4, 'deposit', 'ticket', 'receipt'), (6, 'private', 'public', 'painted')],
          """Interest on savings is|extra money paid to you|a bank fee only|your pocket money|a tax on shoes
             A deposit means|putting money in|taking money out|losing money|printing notes
             A withdrawal means|taking money out|putting money in|earning interest|closing a shop
             5 percent of 200 is|10|5|50|205
             A PIN should be|kept private|written on the card|told to friends|posted
             A statement shows|money in and out|your marks|the weather|bank jokes
             Saving in a bank is safer than|loose cash at home|a locked vault|an insured account|a careful record
             If you see a payment you did not make|report it quickly|ignore it|make another|wait a year
             ORDER|Open a saving habit.|set a goal|choose an amount|deposit regularly|check the balance
             PAIRS|Match the word to the meaning.|balance=money in the account|interest=extra earned|statement=list of transactions""",
          """You deposit 300 then withdraw 120. The balance is|180|420|120|300
             10 percent interest on 500 for one year is|50|10|5|510
             After that year the total is|550|500|50|600
             Someone rings asking for your PIN. You|refuse and hang up|tell them|text it|give half
             Which helps money grow?|saving and leaving interest|spending at once|losing the card|hiding coins in a bin
             A debit card spends|your own money|borrowed money always|free money|the bank's gift
             Fees are|charges a bank may take|presents|interest to you|savings goals
             Keeping receipts helps you|check the statement|get more interest|avoid saving|hide spending
             An account that pays interest is for|saving|burning|lending shoes|printing
             ORDER|Use a cash machine safely.|shield the keypad|enter PIN|take cash|take the card"""),
        L('Being a Smart Consumer',
          ['A consumer buys goods or services.', 'Compare quality, price and need.', 'Unit price helps compare different sizes.', 'Keep receipts and warranties.', 'A warranty promises repair or replacement for a time.', 'Faulty goods can usually be returned.', 'Read terms before paying.', 'Beware of hidden costs like delivery or subscriptions.'],
          [(2, 'sizes', 'colours', 'shops'), (4, 'warranty', 'poster', 'budget')],
          """A consumer is someone who|buys goods or services|makes all laws|owns every shop|prints money
             Unit price lets you compare|different sizes fairly|two colours|shop names|box art
             A warranty is a promise to|repair or replace|double your money|lower all prices|teach you
             Which is a hidden cost?|delivery charge at checkout|the price on the tag|a free leaflet|a smile
             A free trial may|turn into a paid subscription|always stay free|pay you|need no details ever
             Faulty goods should be|taken back with the receipt|hidden|thrown away at once|repaired with glue always
             500 g for 100 compared with 1 kg for 180. Better value is|1 kg|500 g|equal|neither has a price
             Before agreeing to terms|read them|tap at once|close eyes|share your password
             ORDER|Buy something wisely.|decide need|compare|check terms|keep receipt
             PAIRS|Match the document to its use.|receipt=proof of purchase|warranty=cover for faults|label=product details""",
          """An influencer praising a product may be|paid to do so|always neutral|a scientist|the maker's judge
             A sale price is a bargain only if|you needed it|it is red|others bought it|it ends tonight
             Two for one helps if|you will use both|one will spoil|you needed none|it costs triple
             To cancel a subscription you should|check how before joining|hope it ends|lose the card|ignore emails
             Online reviews can be|fake or paid|always true|written by law|proof of safety
             A second-hand item should be|checked before paying|paid without seeing|bought from anyone alone|assumed new
             Ethical buying considers|how it was made|only the logo|only the queue|the bag colour
             A complaint is strongest when it is|calm with evidence|angry and vague|posted with insults|made years later
             Which should you do before a big purchase?|compare sellers|pay the first one|skip the terms|lose the receipt
             ORDER|Return a faulty item.|find receipt|go to the seller|explain the fault|agree a fix"""),
        L('Rules, Laws and Democracy',
          ['Laws are rules made for a whole country or area.', 'They protect people and settle disputes.', 'In a democracy, people choose representatives by voting.', 'A fair election is free and secret.', 'Courts decide if a law was broken.', 'Police help enforce laws.', 'Free speech still has limits to prevent harm.', 'Citizens can raise concerns peacefully.'],
          [(2, 'voting', 'racing', 'trading'), (4, 'Courts', 'Shops', 'Libraries')],
          """In a democracy, people choose leaders by|voting|racing|buying|guessing
             A secret ballot means|no one sees your choice|the result is hidden|votes are lies|only one votes
             Who decides if a law was broken?|courts|shops|cartoons|neighbours alone
             Laws aim to|protect and settle disputes|sell goods|end all choice|favour the loudest
             A peaceful way to raise concern is|writing to a representative|damaging property|threats|spreading rumours
             Police help to|enforce laws|write all textbooks|set prices of sweets|choose winners
             Free speech does not allow|threatening people|sharing a fair opinion|asking a question|writing a poem
             A fair election needs|free choice|forced votes|one candidate by law|bribes
             ORDER|Run a class election.|nominate|hear ideas|vote secretly|count
             PAIRS|Match the body to its role.|parliament=makes laws|courts=judge cases|police=enforce laws""",
          """A representative should|serve the people|serve only friends|never listen|keep office forever
             Offering money for a vote is|bribery|campaigning fairly|democracy|a duty
             Everyone being equal before the law means|laws apply to all|leaders are exempt|the rich decide|children have no protection
             A school council resembles democracy because|members are chosen to speak|teachers vanish|there are no rules|one pupil rules
             If you disagree with a law you may|campaign peacefully|break any law|harm officials|fake votes
             Why should votes be counted openly?|to build trust|to change them|to shame voters|to delay
             Voting age is|set by each country's law|the same as school entry|chosen by each voter|never fixed
             Rights of minorities in a democracy|still need protection|disappear after a vote|do not exist|are for majorities
             A referendum is a vote on|a particular question|a favourite song|a school uniform size only|the weather
             ORDER|Make a new school rule.|identify problem|consult pupils|draft it|agree and review"""),
        L('Climate Action',
          ['Climate is the usual weather over many years.', 'Burning fossil fuels adds greenhouse gases.', 'These gases trap heat and warm the planet.', 'Effects include heatwaves, floods and rising seas.', 'We can save energy and waste less food.', 'Walking, cycling and buses cut emissions.', 'Trees absorb carbon dioxide.', 'Big change needs governments and businesses too.'],
          [(2, 'heat', 'sound', 'salt'), (6, 'carbon', 'oxygen', 'nitrogen')],
          """Climate means|usual weather over many years|today's weather|one storm|the time of day
             Greenhouse gases|trap heat|cool the sun|make soil|stop rain always
             A main source of these gases is|burning fossil fuels|planting trees|cycling|sleeping
             Which cuts emissions?|taking a bus|a car for one, always|leaving lights on|wasting food
             Trees absorb|carbon dioxide|plastic|metal|noise only
             A warming world can bring|rising seas|no change ever|less heat|fewer floods everywhere
             Wasting food also wastes|the energy used to make it|nothing|only the plate|sunlight forever
             Who has a part to play?|everyone|no one|only children|only farmers
             ORDER|Reduce energy at home.|check use|switch off waste|use efficient items|review
             PAIRS|Match the action to its effect.|cycling=less exhaust|planting trees=absorbs carbon|repairing=less waste""",
          """Weather differs from climate because weather is|short term|over decades|never measured|only indoors
             Which energy source emits least while running?|wind|coal|diesel|petrol
             Line drying clothes instead of using a machine|saves electricity|uses more fuel|adds smoke|wastes water
             Planning meals helps|reduce food waste|warm the planet|use more plastic|spoil food
             Why is one person's action still worthwhile?|many actions add up|it solves everything|it changes weather today|it is compulsory
             Adapting to climate change includes|flood defences|ignoring warnings|building on riverbeds|cutting all trees
             A claim that a product is green should be|checked|trusted at once|shared|ignored as always false
             Which is a government action?|cleaner public transport|closing your own tap|packing your bag|choosing a snack
             Which saves the most fuel for a short trip?|walking|driving alone|a taxi|a motorbike
             ORDER|Start a school green project.|survey waste|choose a goal|act|report results"""),
    ]),
]
