# Grade 10 Life Skills.
NEW_SUBJECTS = {'lifeskills-10': 'Life Skills'}


def L(name, lesson, checks, quiz, exam):
    return {'name': name, 'lesson': lesson, 'checks': checks, 'quiz': quiz, 'exam': exam}


MODULES = [
    ('lifeskills-10', 1, 'Self and Future', [
        L('Managing Exam Stress',
          ['Some nervousness before exams is normal.', 'It can sharpen focus.', 'Too much stress blocks recall.', 'A realistic timetable reduces panic.', 'Keep sleeping, eating and moving.', 'Challenge thoughts like one exam decides everything.', 'There are usually other routes.', 'Ask for help early.'],
          [(2, 'recall', 'height', 'hearing'), (5, 'thoughts', 'shoes', 'clocks')],
          """A little exam nervousness|can sharpen focus|always ruins results|means you are unready|is an illness
             Very high stress can|block recall|improve all memory|replace revision|add marks
             A realistic timetable|reduces panic|removes exams|adds stress always|ignores rest
             The thought one exam decides my life is|worth challenging|a proven fact|a study method|helpful
             During exam season, keep|sleep and meals|only caffeine|all night revision|no breaks
             When should you ask for help?|early|after results only|never|during the paper aloud
             In the hall, if your mind goes blank|breathe and move on|walk out of the hall|copy a neighbour|tear up the paper
             Physical activity during revision|helps mood and focus|wastes all time|erases memory|is forbidden
             ORDER|Reset during an exam.|put pen down|breathe slowly|read the question again|start with what you know
             PAIRS|Match the worry to a response.|I will forget=practise recall|there is too much=plan in parts|I cannot sleep=set a wind down time""",
          """Sleeping less to study more usually|harms memory|improves it|has no effect|guarantees marks
             Comparing revision with friends can|raise worry without helping|show true ability|replace study|lower stress always
             Catastrophising means|expecting the worst outcome|planning carefully|taking breaks|asking for help
             A helpful self statement is|I can do this step by step|I will fail anyway|it is hopeless|I must be perfect
             Energy drinks before an exam may|increase jitters|give lasting calm|improve sleep|add knowledge
             Persistent panic or sleeplessness|needs support from an adult|should be hidden|is a study skill|ends on its own always
             After a hard paper|let it go and prepare the next|replay it all night|skip the next|argue answers for hours
             Results day can be easier if you|know your options beforehand|avoid everyone|decide nothing exists|expect one outcome only
             Perfectionism can|cause avoidance and stress|guarantee success|remove pressure|save time
             ORDER|Build a calm routine.|set wake time|plan study blocks|add exercise|fix bedtime"""),
        L('Knowing Yourself',
          ['Self awareness is noticing your strengths, limits and values.', 'Feedback reveals things you miss.', 'Reflection turns experience into learning.', 'Ask what happened, why and what next.', 'Interests can guide choices.', 'Strengths can be overused.', 'Limits can be worked on.', 'You keep changing.'],
          [(0, 'awareness', 'service', 'defence'), (2, 'Reflection', 'Rushing', 'Copying')],
          """Self awareness is|noticing your strengths|never changing at all|pleasing everyone else|memorising many facts
             Reflection turns experience into|learning|money|noise|rules
             Which is a reflective question?|what would I do differently?|who is to blame only?|why bother?|is it lunch?
             Feedback from others can|show blind spots|replace your judgment fully|only hurt|never help
             A strength overused might be|confidence turning into not listening|honesty|patience with no effect|reading
             Your interests can|guide choices|fix your future forever|be ignored always|decide marks
             A limit is|something you can work on|a permanent label|shameful|unreal
             Over time, people|keep changing|stay exactly the same|stop learning|lose values always
             ORDER|Reflect on an event.|describe it|notice feelings|analyse why|plan next step
             PAIRS|Match the source to what it gives.|journal=patterns over time|mentor=experienced view|trying a club=new interests""",
          """A personal strengths list is stronger with|examples|adjectives only|others' strengths|no detail
             If feedback feels unfair|ask for an example and think it over|reject all feedback forever|insult back|believe it blindly
             Values clash when|two things you value clash|you fall asleep in a lesson|a long school test ends|nothing at all matters
             A journal helps by|recording thoughts to review|deciding for you|posting publicly|removing feelings
             Which shows low self awareness?|never noticing how your words land|asking for feedback|reflecting|admitting a gap
             Strengths like empathy|are useful in many roles|have no value at work|are only for carers|cannot grow
             Choosing a path to impress others may|leave you unfulfilled|always satisfy|improve skills most|remove doubt
             A realistic self view includes|strengths and gaps|only your flaws|only your praise|only wild guesses
             Change in interests is|normal at your age|a failure|not allowed|a sign of dishonesty
             ORDER|Use feedback.|listen|thank them|decide what fits|act on it"""),
        L('Balancing Study and Life',
          ['Balance means making room for what matters.', 'Block fixed commitments first.', 'Protect sleep.', 'Schedule study when you focus best.', 'Keep time for friends and hobbies.', 'Part time work must fit around study.', 'Say no to overload.', 'Review balance each term.'],
          [(2, 'sleep', 'noise', 'debt'), (6, 'overload', 'breakfast', 'exercise')],
          """Balance means|making room for what matters|doing only schoolwork|equal minutes for all|no plans
             What goes into a plan first?|fixed commitments|free time wishes|games|adverts
             Sleep should be|protected|sacrificed first|optional|split into five minute naps
             Hard study is best|when you focus well|at 3 am|during a party|while asleep
             Hobbies during exam year|help recovery|must all stop|are a waste|lower ability
             A part time job should|fit around study|replace school without thought|run past midnight nightly|be hidden
             Saying no to extra plans can|protect your health|end all friendships|be rude always|cause failure
             A term review helps you|adjust commitments|forget goals|add everything|skip rest
             ORDER|Plan a week.|add fixed times|add sleep|add study blocks|add leisure
             PAIRS|Match the sign to the need.|always tired=more sleep|no time with friends=rebalance|missed deadlines=better planning""",
          """Burnout is|exhaustion from long stress|a sports drink|a short nap|a timetable
             A sign of overload is|dreading things you like|feeling well rested|finishing work early|sleeping very well
             Trading all exercise for study|often lowers focus|raises focus forever|is required|has no effect
             Quality of study time|matters more than hours alone|does not matter|is measured by pages coloured|equals screen time
             When a job clashes with exams|talk to the employer early|skip the exam|say nothing|quit school
             Short rest days|help you sustain effort|mean you are lazy|lose all knowledge|are banned
             A shared family calendar|avoids clashes|adds conflict always|removes privacy of diaries|is pointless
             Which is a fixed commitment?|a scheduled class|scrolling|a daydream|a wish
             Flexibility in a plan|handles surprises|breaks it|shows weakness|means no plan
             ORDER|Cut an overload.|list commitments|rank them|drop or reduce one|tell those affected"""),
        L('Goals after School',
          ['Options include further study, training, work or a gap year with purpose.', 'Each route has entry requirements.', 'Check deadlines early.', 'Costs and funding differ.', 'Visit open days or talk to students.', 'Set a main plan and a backup.', 'Break the goal into steps.', 'Changing direction later is possible.'],
          [(2, 'deadlines', 'recipes', 'uniforms'), (5, 'backup', 'secret', 'second job')],
          """After school, options include|study, training or work|only university|only work|nothing else
             Deadlines should be|checked early|ignored|guessed|left to a friend
             A backup plan is|a sensible second option|a sign of no confidence|cheating|useless
             Open days help you|see what a place is like|sit your exams|earn pay|skip requirements
             Entry requirements tell you|what you need to be accepted|where to live|the canteen menu|future salary exactly
             Funding options may include|grants, loans or scholarships|only cash in hand|nothing anywhere|lottery
             A gap year works best with|a clear purpose|no plan at all|hiding|only sleeping
             Changing direction later|is possible|is banned|ruins life|means failure
             ORDER|Apply for a course.|research|check requirements|prepare application|submit on time
             PAIRS|Match the route to a feature.|apprenticeship=earn while training|university=degree study|job=work and pay""",
          """A SMART goal includes|a clear measure and a date|a vague wish|no deadline|someone else's dream
             Which is the most specific goal?|apply to 3 courses by May|do well at something soon|get somewhere nice one day|be very successful in life
             Choosing only because of a family expectation|may need an honest talk|is the only way|guarantees joy|removes risk
             Speaking to current students gives|a real view of the course|official exam answers|a place for sure|free fees
             If you miss the grades|try your backup plan|give up study forever|hide your results|forge a certificate
             A loan for study|must usually be repaid|is free money always|is a scholarship|never has terms
             A personal statement should|show real interest|copy one from online|list a few insults|be left quite blank
             Labour market information helps you|see demand for skills|know your marks|choose shoes|avoid research
             Monthly check ins on your plan|keep it on track|waste effort|change requirements|delay everything
             ORDER|Break down a long goal.|state the goal|find milestones|set dates|start the first step"""),
    ]),
    ('lifeskills-10', 2, 'Professional Skills', [
        L('Interview Skills',
          ['Research the role and organisation.', 'Prepare examples of your skills.', 'Use situation, task, action and result.', 'Arrive early.', 'Greet politely and listen carefully.', 'Ask a thoughtful question at the end.', 'Honesty beats a memorised act.', 'Thank them afterwards.'],
          [(2, 'result', 'receipt', 'recipe'), (3, 'early', 'late', 'quietly')],
          """Before an interview you should|research the role|memorise their passwords|arrive unprepared|skip breakfast and sleep
             STAR stands for situation, task, action and|result|reason|rule|reward
             You should arrive|a little early|exactly late|an hour late|the next day
             A good closing question is|what does a typical week look like?|can I leave now?|how little can I do?|what is your password?
             If you do not understand a question|ask politely to repeat it|guess wildly|stay silent|argue
             Eye contact and posture|show engagement|are irrelevant|are rude|replace answers
             Inventing experience|can cost you the role|is expected|is harmless|helps trust
             After an interview|send a short thank you|demand an answer at once|post complaints|forget the name
             ORDER|Answer with STAR.|describe situation|state task|explain action|give result
             PAIRS|Match the question to what it tests.|tell us about a team task=teamwork|a time you made a mistake=learning|why this role=motivation""",
          """A strong example is|about your own actions|very vague and general|about what a friend did|completely made up
             When asked about a weakness|a real one you work on|that you have none at all|an insult about yourself|that you will not answer
             Phones during an interview should be|switched off|answered|on speaker|used to search answers
             For a video interview|test the camera and sound first|sit in the dark|join from a noisy street|leave it muted
             Dressing for an interview should be|neat and suitable|a fancy dress outfit|your night pyjamas|anything that is dirty
             If nervous, it helps to|pause and breathe before answering|speak as fast as possible|leave|read from your phone
             Speaking badly of a past teacher or boss|gives a poor impression|shows honesty best|is required|helps you
             Questions about protected traits such as religion|are often not allowed|must be answered|decide hiring fairly|are the main test
             Practising with a friend|builds confidence|makes you dishonest|wastes all effort|is banned
             ORDER|Prepare the night before.|check the time and place|choose clothes|review examples|sleep"""),
        L('Professional Communication',
          ['Professional messages are clear and polite.', 'Use a subject line that says the purpose.', 'Greet the person by name.', 'State your request early.', 'Keep it short.', 'Check spelling and attachments.', 'Reply within a reasonable time.', 'Think before using reply all.'],
          [(1, 'subject', 'secret', 'party'), (5, 'attachments', 'weather', 'games')],
          """A good subject line|states the purpose|says hi only|is blank|is in all capitals
             The main request should appear|early|at the very end after a story|in a second email only|nowhere
             A suitable greeting is|Dear Ms Raman|yo|oi|no greeting and a demand
             Before sending, check|spelling and attachments|your horoscope|the font's age|nothing
             Reply all should be used|only when everyone needs it|always|to complain|for jokes
             Writing in all capitals can seem like|shouting|politeness|a signature|a title only
             If you are angry, it is best to|wait before sending|send at once|copy everyone|add insults
             A polite ending includes|your name and thanks|an ultimatum|nothing|a meme
             ORDER|Write a formal email.|add subject|greet|state request|sign off
             PAIRS|Match the channel to its use.|email=formal record|phone call=urgent or sensitive talk|group chat=quick team notes""",
          """Which request is professional?|please send it by Friday|send it to me right now!!|form. now. no excuses.|hey you, where is it then
             A missing attachment should be|sent with a short apology|ignored|blamed on them|denied
             Emails can be|forwarded, so write carefully|unsent forever from all inboxes|private by law in all cases|read only once
             Slang and emojis in a first formal email|are best avoided|show respect|are required|fix errors
             Summarising a meeting in writing|keeps a shared record|wastes it|causes dispute|removes actions
             When you cannot meet a request|say so and offer another|ignore the whole message|promise it falsely anyway|complain about it publicly
             A signature usually includes|name and how to contact you|password|home key|bank details
             Phishing emails often|demand urgent action|use your correct formal process only|come with no links ever|are safe
             Tone is easier to judge|in conversation than in text|in text than in person|never|only by emoji
             ORDER|Handle a difficult reply.|read fully|wait|draft calmly|check and send"""),
        L('Ethical Decisions',
          ['Ethics is about what is right and fair.', 'Legal and ethical are not always the same.', 'Ask who could be harmed.', 'Ask whether you would be happy if it were public.', 'Consider rules, outcomes and character.', 'Conflicts of interest can bias choices.', 'Speak up about wrongdoing through proper channels.', 'Integrity is consistency between values and action.'],
          [(1, 'same', 'useful', 'written'), (7, 'Integrity', 'Popularity', 'Speed')],
          """Ethics concerns|what is right and fair|only what is profitable|only the law|fashion
             Legal and ethical are|not always the same|always identical|opposites always|unrelated to people
             A useful test is|is it fine if all know?|will it get lots of likes?|is it the fastest way?|can I be sure none know?
             A conflict of interest is when|personal gain may bias a duty|two friends argue|you have two hobbies|a clock is wrong
             Integrity means|acting in line with your values|agreeing with everyone|winning|hiding doubts
             Copying work and claiming it is|dishonest|fine if unnoticed|a skill|sharing
             Reporting wrongdoing is best done|through proper channels|by rumour|by threats|by revenge
             Considering outcomes means|who is helped or hurt|how to ignore effects|how many pages it has|what the adverts say
             ORDER|Work through a dilemma.|state facts|find who is affected|compare options|choose and explain
             PAIRS|Match the lens to its question.|rules=what duties apply?|outcomes=who is helped or harmed?|character=what would an honest person do?""",
          """Finding money in a corridor, the honest step is|hand it in|keep it quietly|split it with a friend|spend it fast
             Peer approval for something harmful|does not make it right|makes it ethical|changes facts|removes harm
             A referee judging their own team has|a conflict of interest|no issue|more fairness|a duty to win
             Whistleblowing means|reporting serious wrongdoing|spreading gossip|playing music|breaking rules for fun
             Using someone's idea without credit is|unfair to them|research|teamwork|required
             When values conflict, you should|weigh them and explain your choice|ignore both|choose the easiest always|let others decide all
             A company that hides a safety fault is acting|unethically|wisely|fairly|kindly
             Small dishonesty repeated|can become a habit|has no effect ever|builds trust|is integrity
             Fairness includes|applying the same standard to friends|favouring friends|changing rules to win|hiding rules
             ORDER|Raise a concern.|gather facts|choose the right person|report calmly|follow up"""),
        L('Leadership and Service',
          ['Service means using your skills to help others.', 'Servant leaders put the team needs first.', 'Plan with the people you aim to serve.', 'Delegate and support.', 'Handle conflict early.', 'Measure impact.', 'Share credit.', 'Hand over so the work continues.'],
          [(1, 'first', 'last', 'aside'), (5, 'impact', 'height', 'noise')],
          """Servant leadership puts|the team's needs first|the leader's image first|rules above people always|speed over all
             Service projects should be planned|with those being helped|for them without asking|only by one person|in secret
             Delegating well includes|giving support and clear aims|dumping tasks|checking nothing|taking all credit
             Impact is measured by|what actually changed|number of photos|the leader's mood|poster size
             Conflict in a team is best handled|early and respectfully|by ignoring it|by gossip|by punishment only
             A handover note helps|the work continue|end the project|hide problems|remove roles
             Good leaders under pressure|stay calm and communicate|blame others|disappear|shout
             Volunteers stay motivated when|their work is valued|they are ignored|roles are unclear|credit is taken
             ORDER|Launch a service project.|listen to needs|form a team|act|evaluate
             PAIRS|Match the action to the quality.|admitting an error=accountability|asking opinions=inclusiveness|finishing a promise=reliability""",
          """Leading by example means|doing what you ask of others|giving orders from home|avoiding hard tasks|arriving late
             When a plan fails, a leader|reviews and adjusts|hides it|blames a volunteer|quits silently
             A diverse team|offers varied strengths|cannot agree ever|slows all work|needs no listening
             Setting clear expectations|prevents confusion|limits everyone|is unkind|wastes time
             Good service respects|dignity of those helped|the helper's fame|photos without consent|quick fixes only
             Feedback from the community|should shape the project|can be ignored|is an insult|comes too late always
             A leader who never delegates may|burn out and limit others|grow the team fastest|be most trusted|save time
             Recognising others' work|builds commitment|lowers effort|divides teams|is unnecessary
             Sustainability of a project means|it can carry on|it ends after one photo|it costs most|one person runs it
             ORDER|Hand over a role.|write notes|meet successor|share contacts|step back"""),
    ]),
    ('lifeskills-10', 3, 'Health and Safety', [
        L('First Aid Refresher',
          ['Check danger, response and breathing.', 'Call emergency services early.', 'CPR is for someone not breathing normally.', 'Press firmly on heavy bleeding.', 'Cool burns with running water for twenty minutes.', 'For a nosebleed, sit forward and pinch the soft part.', 'Suspected stroke: face, arm, speech, time.', 'Severe allergy needs an adrenaline pen and emergency help.'],
          [(5, 'forward', 'backward', 'upside down'), (6, 'speech', 'height', 'hearing')],
          """For a nosebleed you should|lean forward and pinch|tip your head right back|lie down flat and sniff|blow the nose very hard
             The F in the stroke test is|face|foot|finger|fever
             Stroke signs need|emergency help at once|a nap|waiting a day|a drink first
             A severe allergic reaction needs|adrenaline and help|a warm blanket only|a small sweet snack|a gentle walk out
             Heavy bleeding needs|firm direct pressure|washing for an hour|tight rope round the neck|ice only
             A burn should be cooled for|twenty minutes|two seconds|not at all|under ice
             CPR is for someone who is|not breathing normally|talking|sneezing|sitting and crying
             First check for|danger|their wallet|their marks|the time
             ORDER|Approach a casualty.|check danger|check response|open airway and check breathing|call for help
             PAIRS|Match the condition to the first action.|choking=back blows if trained|fainting=lay down and raise legs|burn=cool water""",
          """CPR compression depth for an adult is about|5 to 6 centimetres|1 millimetre|20 centimetres|no depth
             The compression rate is|100 to 120 a minute|40 a minute|200 a minute|10 a minute
             Someone unresponsive but breathing goes into the|recovery position|sitting position|standing position|face down in a pillow
             For a suspected spinal injury|keep them still if safe|sit them up straight away|make them walk about now|twist their neck to check
             A diabetic who is conscious and shaky may need|a sugary drink or food|salt water|insulin from a friend|nothing
             During a seizure|guard the head only|hold on to the tongue|pour water over them|pin down both arms
             Heatstroke with confusion is|an emergency|a mild tiredness|cured by a jacket|best ignored
             Asthma attack: help them|sit up and use inhaler|lie down flat on the floor|go for a run to clear it|hold their breath tightly
             Good Samaritan style rules|differ between countries|forbid all help|are identical everywhere|apply only to doctors
             ORDER|Help a suspected stroke.|check face|check arms|check speech|call emergency"""),
        L('Digital Reputation',
          ['Your online actions shape how others see you.', 'Search results can show old posts.', 'Selectors and employers may look.', 'Review privacy and tags.', 'Do not post in anger.', 'Share achievements honestly.', 'Respect others online.', 'Ask for removal of harmful content.'],
          [(1, 'old', 'new', 'no'), (4, 'anger', 'daylight', 'winter')],
          """Digital reputation is|how you appear online|the brand of your phone|the speed of your wifi|how long your password is
             Old posts|can reappear in searches|vanish after a week|are unseen forever|delete on birthdays
             Posting in anger often|leads to regret|improves reputation|is forgotten at once|is private
             To check your footprint|search your own name|ask a stranger|guess|delete your phone
             A tagged photo you dislike|ask to remove the tag or post|post a worse one of them|ignore always|threaten
             Honest sharing of achievements|can help applications|is banned|is bragging always|harms privacy always
             Comments mocking others|reflect on you|are invisible|help careers|cannot be traced
             Private accounts|limit but do not stop copying|stop all screenshots|hide from the platform|remove data
             ORDER|Clean up your presence.|search name|list concerns|remove or restrict|check again later
             PAIRS|Match the content to its effect.|volunteering post=positive evidence|abusive comment=damages trust|location tags=privacy risk""",
          """Before posting a joke, consider|how it reads to someone who does not know you|only your best friend's reaction|the likes|the hour
             A false post about you should be|reported and evidence saved|answered with abuse|shared widely|ignored until lost
             Anonymous accounts|can sometimes still be traced|are fully untraceable always|remove all responsibility|are lawful for abuse
             Defamation means|harming a name with lies|praising someone in public|quoting the facts fairly|writing in a private diary
             Sharing intimate images of anyone under 18 is|illegal and serious|a private joke|allowed between friends|fine if asked
             If someone threatens to share a private image|tell an adult at once|pay them what they ask|send them more images|keep it a total secret
             Consistency across profiles|helps people trust you|is quite impossible to do|hides you from everyone|removes all your searches
             A professional photo is best for|job applications|a funny meme page|a gaming avatar|nothing at all
             Deleting an account|may leave copies behind|erases every single copy|is never possible at all|improves your exam marks
             ORDER|Respond to a harmful post.|do not retaliate|save evidence|report|seek adult help"""),
        L('Avoiding Financial Scams',
          ['Scammers target young people too.', 'Common tricks include fake jobs, investments and prizes.', 'Guaranteed high returns are a warning.', 'Money mules move stolen money for others.', 'Being a mule is a crime.', 'Never share bank details or codes.', 'Slow down and verify.', 'Report scams quickly.'],
          [(2, 'returns', 'uniforms', 'lessons'), (3, 'mules', 'coaches', 'referees')],
          """A guaranteed high return is|a warning sign|normal saving|a bank promise|a tax rule
             A money mule is someone who|moves stolen money for others|saves coins|works with animals in banking|budgets well
             Receiving money to pass on for a fee|may be a crime|is a safe job|is charity|is legal everywhere
             A job asking you to pay first is|suspicious|standard|generous|a contract right
             One time codes should be|shared with no one|read to callers|posted|emailed
             Pressure to act now is meant to|stop you checking|help you save|protect you|add interest
             If you sent money to a scammer|contact your bank at once|wait a month|send more to recover|delete proof
             To verify a company|use official contact details you find yourself|use the number in the message|trust the logo|ask the sender
             ORDER|Check a money offer.|pause|research|ask a trusted adult|refuse and report
             PAIRS|Match the scam to its sign.|fake job=pay a fee to start|fake investment=sure profit|fake bank call=asks for your code""",
          """A stranger online offers to double your money in a day. You|refuse and report|send a little|send all|invite friends
             Romance scams often|build trust then ask for money|give you money|are face to face only|are harmless
             Pyramid schemes rely on|recruiting more people who pay|selling real goods only|bank interest|government grants
             Crypto or trading tips from influencers|need great caution|are always sound|are insured|cannot lose
             Lending your account to a friend of a friend|can lead to a criminal record|is a kindness|earns legal interest|is normal banking
             A genuine bank will never ask you to|move money to a safe account|check your statement|use two-step sign in|update the app
             Scam victims should|report without shame|hide it|blame only themselves|pay a recovery agent upfront
             Recovery services that ask for fees after a scam|are often another scam|always return money|are run by police|are free
             A link that looks almost right may be|a copy site|the official site|an app store|safer
             ORDER|Recover after a scam.|stop contact|call bank|change passwords|report"""),
        L('Health Choices as You Grow',
          ['You are taking more charge of your health.', 'Know when to see a doctor.', 'Keep vaccinations up to date.', 'Sleep, food and activity are foundations.', 'Sun protection lowers skin damage.', 'Sexual health information should come from trusted services.', 'Your health records are confidential.', 'Ask questions until you understand.'],
          [(2, 'vaccinations', 'passwords', 'uniforms'), (6, 'confidential', 'public', 'optional')],
          """Taking charge of health includes|booking care when needed|ignoring symptoms|self prescribing|avoiding all doctors
             Vaccinations|help prevent some diseases|cause all illness|replace sleep|are only for infants
             Sun protection helps reduce|skin damage|broken bones|poor hearing|flu
             Reliable health advice comes from|health professionals|random online videos|television adverts|playground rumours
             A symptom that persists should be|checked by a doctor|hidden|treated with others' medicine|ignored for years
             Antibiotics work against|bacteria|all viruses|sunburn|tiredness
             At an appointment it helps to|note your questions first|stay silent|guess answers|leave early
             Health records are generally|confidential|public|sold freely|posted at school
             ORDER|Visit a doctor.|note symptoms|book|explain clearly|follow the advice
             PAIRS|Match the habit to the benefit.|hand washing=less infection|regular sleep=better focus|activity=heart health""",
          """Taking leftover antibiotics is|unsafe|sensible|prescribed by default|a vaccine
             Regular dental checks|catch problems early|cause cavities|are only for adults|replace brushing
             Hearing damage can come from|long loud music|quiet reading|drinking water|walking
             A balanced diet|includes a variety of foods|is one food only|means skipping meals|needs no vegetables
             If a friend asks for your inhaler medicine to try|refuse|share it|sell it|double it
             Online symptom searches|cannot replace a diagnosis|are always accurate|cure illness|are records
             Mental health care is|part of health care|separate and shameful|only for emergencies|not real care
             Screening and check ups can|find problems before symptoms|cause the disease|replace vaccines|end sleep needs
             Consent for your treatment|matters, and grows with age|does not matter at any age|is given by your friends|is decided by people online
             ORDER|Manage a long term condition.|learn about it|follow the plan|note changes|review with a doctor"""),
    ]),
    ('lifeskills-10', 4, 'Money and Citizenship', [
        L('Budgeting for Independence',
          ['Living on your own brings new costs.', 'Rent is often the largest.', 'Include bills, food, transport and phone.', 'A deposit may be needed up front.', 'Aim for savings of a few months costs.', 'Track and review monthly.', 'Example: income 3000 and costs 2600 leaves 400.', 'Put surplus into goals and emergencies.'],
          [(1, 'largest', 'smallest', 'free'), (3, 'deposit', 'discount', 'dividend')],
          """For many people the largest monthly cost is|rent|stationery|apps|haircuts
             In the example the surplus is|400|600|5600|200
             A rental deposit is|money held as security|the monthly rent amount|a gift from a landlord|interest paid by a bank
             An emergency fund should ideally cover|a few months of costs|one snack|nothing|ten years
             Which is often forgotten in a first budget?|utility bills|rent|food|salary
             If costs exceed income you should|cut or earn more|borrow without plan|ignore bills|stop tracking
             Splitting bills with flatmates needs|a clear agreement|trust alone and no record|one payer always|secrecy
             Reviewing monthly|catches changes|wastes time|raises rent|ends saving
             ORDER|Set up a budget.|list income|list fixed costs|estimate variable costs|plan savings
             PAIRS|Match the cost to its type.|rent=fixed|groceries=variable|broken phone=unexpected""",
          """Income 2500, rent 900, other costs 1200. Left over is|400|1600|2100|300
             Saving 250 a month for a year gives|3000|2500|300|250
             Which cuts costs without harm?|cooking at home|skipping rent|not paying bills|selling your documents
             Before signing a tenancy|read terms and check the place|pay cash to a stranger|sign unseen|skip the inventory
             A subscription you never use should be|cancelled|doubled|shared with strangers|ignored
             Late bill payments can|add fees and affect credit|earn rewards|lower prices|have no effect
             Insurance helps by|covering some large unexpected losses|removing all risk|paying your rent always|giving free money
             An inventory on moving in|protects your deposit|raises rent|is for landlords' food|is optional to read
             A realistic food budget comes from|tracking real spending|guessing a low number|copying from adverts|ignoring your snacks
             ORDER|Handle a shortfall.|identify the gap|cut optional spending|contact the provider|make a plan"""),
        L('Credit and Debt',
          ['Credit lets you buy now and pay later.', 'Credit cards charge interest on unpaid balances.', 'Paying only the minimum makes debt last.', 'The annual percentage rate shows yearly cost.', 'Compound interest adds interest on interest.', 'A credit history affects future borrowing.', 'Prioritise essential and high cost debts.', 'Free debt advice exists in many places.'],
          [(2, 'minimum', 'maximum', 'whole'), (4, 'Compound', 'Common', 'Coloured')],
          """Credit lets you|buy now and pay later|get free goods|earn a salary|avoid all costs
             Paying only the minimum|keeps debt going longer|clears it fast|removes interest|improves nothing and costs nothing
             APR shows|the yearly cost of borrowing|your income|a shop discount|the card colour
             Compound interest is|interest on interest|one flat fee|a type of card|a tax refund
             1000 at 10 percent compounded for 2 years becomes|1210|1200|1100|1020
             A good credit history|can help you borrow on better terms|makes debt vanish|raises interest always|is irrelevant
             If debts are piling up|seek free debt advice early|take a bigger loan secretly|ignore letters|move money to friends
             A guarantor is|one who pays if you fail|the one who lends it|an officer who sets tax|an assistant in a shop
             ORDER|Deal with debt.|list debts|prioritise|contact lenders|follow a plan
             PAIRS|Match the term to its meaning.|balance=amount owed|APR=yearly cost rate|default=failure to repay""",
          """Interest on 500 owed at 2 percent a month for one month is|10|2|50|100
             Which costs least over time?|paying the full balance each month|paying the minimum|missing payments|taking another card
             A very high cost short loan can|trap borrowers in repeat debt|be the cheapest choice|build savings|lower APR
             Borrowing to invest in a tip|is very risky|is sure profit|is saving|is insured
             Credit checks look at|your repayment record|your school marks|your height|your favourite food
             Before using buy now pay later|check you can meet each payment|assume it is free forever|use it for everything|ignore dates
             Lending your name for a friend's loan|can make you pay it|carries no risk at all|is only a kind gesture|earns you some interest
             Saving for a purchase instead|avoids interest|adds fees|harms credit always|is impossible
             Ignoring debt letters|usually makes things worse|ends the debt|lowers the amount|is advised
             ORDER|Choose a credit product.|check need|compare APR|read fees|decide"""),
        L('Voting and Citizenship',
          ['Citizens have rights and responsibilities.', 'Voting chooses representatives.', 'You often need to register first.', 'Read what candidates propose.', 'Check claims from several sources.', 'A secret ballot protects your choice.', 'Citizenship also means volunteering and speaking up.', 'Age and rules differ by country.'],
          [(2, 'register', 'retire', 'travel'), (5, 'secret', 'public', 'spoken')],
          """Voting lets citizens|choose representatives|write every law alone|skip taxes|pick teachers
             In many places you must first|register|pay a fee to a candidate|join a party|pass a sport test
             Before voting, it helps to|read the proposals|copy a friend|choose by poster colour|believe one advert
             A secret ballot protects|free choice|the winner|adverts|turnout counts
             Offering gifts for votes is|bribery|campaigning|a duty|fair play
             Citizenship also includes|helping the community|only paying fines|staying silent|avoiding neighbours
             The voting age|is set by each country's law|is the same everywhere|is chosen by voters|does not exist
             Election claims should be|checked with several sources|shared at once|trusted if popular|ignored as all false
             ORDER|Take part in an election.|register|learn the candidates|go to vote|follow the results
             PAIRS|Match the act to the form of citizenship.|voting=choosing leaders|petition=raising an issue|clean-up=community service""",
          """A manifesto is|a statement of plans|a ballot paper|a court order|a tax form
             Turnout means|the share of voters who voted|who won|the number of parties|the campaign cost
             If you cannot vote yet you can|join debates and campaigns|vote for a parent|use a false age|damage posters
             A free press matters because|voters need information|it chooses the winner|it writes ballots|it counts votes alone
             Jury service, where it exists, is|a civic duty|a paid hobby|a school club|optional gossip
             Disagreeing respectfully in debate|strengthens decisions|ends democracy|is weak|is banned
             An independent electoral body|helps elections stay fair|picks candidates|runs adverts|taxes voters
             Targeted political adverts online|should be viewed critically|are always neutral|are verified facts|cannot persuade
             Paying taxes is|a civic responsibility|a vote|a right to skip|optional charity
             ORDER|Start a petition.|define the issue|write a clear ask|gather signatures|submit it"""),
        L('Starting an Enterprise',
          ['An enterprise solves a problem that people will pay for or support.', 'Talk to possible customers first.', 'Test a small version.', 'Calculate costs and price.', 'Profit is revenue minus costs.', 'Follow laws on selling, age and safety.', 'Treat customers honestly.', 'Learn from failure and adjust.'],
          [(1, 'customers', 'competitors', 'cartoons'), (4, 'minus', 'plus', 'times')],
          """A good enterprise idea|solves a real problem|copies a logo|needs no customers|ignores costs
             Before building much, you should|talk to possible customers|buy an office|print thousands|hire a crowd
             Profit equals|revenue minus costs|costs minus revenue|price plus tax|sales only
             You sell 20 items at 50 each. Revenue is|1000|70|500|2050
             If costs are 600 and revenue 1000, profit is|400|1600|600|40
             A small test version helps you|learn cheaply|spend everything|skip feedback|avoid risk fully
             Social enterprises aim to|trade for a social purpose|avoid all money|break rules|only give gifts
             Selling food usually needs|following food safety rules|no checks ever|secrecy|no labels
             ORDER|Start small.|find a problem|test an idea|price it|sell and review
             PAIRS|Match the term to its meaning.|revenue=money from sales|cost=money spent|profit=what remains""",
          """Break even is when|revenue equals costs|profit is highest|nothing is sold ever|costs are zero
             An item costs 30 to make and sells at 45. Profit per item is|15|75|30|45
             With fixed costs of 300 and 15 profit per item, to break even you sell|20|15|300|45
             Honest marketing means|no false claims|any claim that sells|copying reviews|hiding faults
             Using another brand's logo without permission|can be illegal|is advertising|is required|is free
             Customer complaints should be|listened to and acted on|deleted|mocked|ignored
             A failed test can|teach what to change|prove you can never succeed|be hidden from partners|end learning
             Keeping records helps you|see whether you make money|avoid customers|skip costs|hide sales from law
             Partners should agree|roles and shares in writing|nothing at all|only verbally in a rush|after a quarrel
             ORDER|Pitch an idea.|state the problem|show your solution|explain the numbers|ask for support"""),
    ]),
]
