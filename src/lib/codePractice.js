// Practical coding for Grades 6 to 10. After the notes, each lesson opens a code
// editor: a working example to run and step through, then a challenge built on
// it. A challenge is passed when the learner's program prints what `solution`
// prints (or, for web pages, when every check holds).
//
// Python entries: py(goal, example, solution, { inputs, needs })
//   inputs  lines given to input(), in order
//   needs   words the program must use, so printing the answer is not enough

const py = (goal, starter, solution, extra = {}) => ({ lang: 'python', goal, starter: starter.trim(), solution: solution.trim(), inputs: [], needs: [], ...extra });
const web = (goal, starter, solution, checks) => ({ lang: 'web', goal, starter: starter.trim(), solution: solution.trim(), inputs: [], needs: [], checks });
const has = (label, selector, min = 1) => ({ label, selector, min });
const styled = (label, selector, property) => ({ label, selector, property });
const code = String.raw;

const PAGE = (head, body) => `<!DOCTYPE html>
<html>
<head>
<style>
${head}
</style>
</head>
<body>
${body}
</body>
</html>`;

export const PRACTICE = {
// ---- Grade 6 ----
'coding-6-level-1': py('Add a third print line that says: Ready to code!', code`
print("Step 1: wake up")
print("Step 2: write code")`, code`
print("Step 1: wake up")
print("Step 2: write code")
print("Ready to code!")`),
'coding-6-level-2': web('Add a second paragraph under the first one.',
    PAGE('', '<h1>My page</h1>\n<p>This is my first paragraph.</p>'),
    PAGE('', '<h1>My page</h1>\n<p>This is my first paragraph.</p>\n<p>This is my second paragraph.</p>'),
    [has('The page has a heading', 'h1'), has('There are two paragraphs', 'p', 2)]),
'coding-6-level-3': web('Add an <h2> heading and a link (<a href="...">) below the paragraph.',
    PAGE('', '<h1>My Favourite Animals</h1>\n<p>Dogs are loyal and friendly.</p>'),
    PAGE('', '<h1>My Favourite Animals</h1>\n<p>Dogs are loyal and friendly.</p>\n<h2>Cats</h2>\n<a href="https://example.com">Read about cats</a>'),
    [has('There is an <h2> heading', 'h2'), has('There is a link with an address', 'a[href]')]),
'coding-6-level-4': web('Give the paragraph a colour, and give the heading a background-color.',
    PAGE('h1 {\n  color: navy;\n}', '<h1>Styled page</h1>\n<p>Make me colourful.</p>'),
    PAGE('h1 {\n  color: navy;\n  background-color: yellow;\n}\np {\n  color: green;\n}', '<h1>Styled page</h1>\n<p>Make me colourful.</p>'),
    [styled('The paragraph has a colour', 'p', 'color'), styled('The heading has a background colour', 'h1', 'background-color')]),
'coding-6-level-5': web('This page is broken: the heading tag is never closed and the style is misspelt. Fix both so the heading is red and the list is normal text.',
    PAGE('h1 {\n  colr: red;\n}', '<h1>Pets\n<ul>\n  <li>Cat</li>\n  <li>Dog</li>\n</ul>'),
    PAGE('h1 {\n  color: red;\n}', '<h1>Pets</h1>\n<ul>\n  <li>Cat</li>\n  <li>Dog</li>\n</ul>'),
    [styled('The heading is coloured', 'h1', 'color'), { label: 'The list is outside the heading', selector: 'h1 ul', max: 0 }, has('The list is still there', 'ul li', 2)]),
'coding-6-level-6': py('The flowchart says: if it is raining take an umbrella, otherwise wear sunglasses. Set raining to False and add the "otherwise" branch so it prints: Wear sunglasses', code`
raining = True
if raining:
    print("Take an umbrella")
print("Leave the house")`, code`
raining = False
if raining:
    print("Take an umbrella")
else:
    print("Wear sunglasses")
print("Leave the house")`, { needs: ['else'] }),
'coding-6-level-7': py('Follow this pseudocode: SET total TO 0, FOR each number 1 to 10, ADD it to total, PRINT total.', code`
total = 0
for number in range(1, 4):
    total = total + number
print(total)`, code`
total = 0
for number in range(1, 11):
    total = total + number
print(total)`, { needs: ['for'] }),
'coding-6-level-8': py('Print only the even numbers from 1 to 10, using a loop and an if.', code`
for number in range(1, 11):
    print(number)`, code`
for number in range(1, 11):
    if number % 2 == 0:
        print(number)`, { needs: ['for', 'if'] }),
'coding-6-level-9': web('Build a page about you: a heading, a paragraph, a list of at least three hobbies, and a colour for the heading.',
    PAGE('', '<h1>About me</h1>'),
    PAGE('h1 {\n  color: purple;\n}', '<h1>About me</h1>\n<p>I like learning to code.</p>\n<ul>\n  <li>Reading</li>\n  <li>Football</li>\n  <li>Drawing</li>\n</ul>'),
    [has('A heading', 'h1'), has('A paragraph', 'p'), has('Three hobbies in a list', 'ul li', 3), styled('The heading has a colour', 'h1', 'color')]),
'coding-6-level-10': py('Make the program greet three friends, one per line, using a list and a loop.', code`
name = "Sam"
print("Hello", name)`, code`
friends = ["Sam", "Mia", "Ali"]
for name in friends:
    print("Hello", name)`, { needs: ['for', '['] }),
'coding-6-level-11': py('Make a variable called score with the value 10, add 5 to it, and print: Score: 15', code`
name = "Sam"
print("Hello,", name)`, code`
score = 10
score = score + 5
print("Score:", score)`, { needs: ['score'] }),
'coding-6-level-12': py('Ask for two numbers and print their total.', code`
age = int(input("How old are you? "))
print("Next year you will be", age + 1)`, code`
a = int(input("First number: "))
b = int(input("Second number: "))
print("Total:", a + b)`, { inputs: ['7', '5'], needs: ['input'] }),
'coding-6-level-13': py('Add an elif so a temperature of 15 prints: Wear a jumper', code`
temperature = 15
if temperature > 25:
    print("T-shirt day")
else:
    print("Wear a coat")`, code`
temperature = 15
if temperature > 25:
    print("T-shirt day")
elif temperature > 10:
    print("Wear a jumper")
else:
    print("Wear a coat")`, { needs: ['elif'] }),
'coding-6-level-14': py('Print the name in capital letters, then how many letters it has.', code`
name = "python"
print(name.title())`, code`
name = "python"
print(name.upper())
print(len(name))`, { needs: ['upper', 'len'] }),
'coding-6-level-15': py('Add a comment (starting with #) that explains the sum, then rename x to price and y to quantity. Finally print: Total cost: 12', code`
x = 4
y = 3
print(x * y)`, code`
# Cost of the whole order
price = 4
quantity = 3
print("Total cost:", price * quantity)`, { needs: ['#', 'price', 'quantity'] }),
'coding-6-level-16': py('Ask for one more word, a colour, and use it in the story: The blue dragon ate a pizza.', code`
animal = input("An animal: ")
food = input("A food: ")
print("The", animal, "ate a " + food + ".")`, code`
colour = input("A colour: ")
animal = input("An animal: ")
food = input("A food: ")
print("The", colour, animal, "ate a " + food + ".")`, { inputs: ['blue', 'dragon', 'pizza'], needs: ['input'] }),
'coding-6-level-17': py('Add "mango" to the list, then print the list length and the last fruit.', code`
fruits = ["apple", "banana"]
print(fruits[0])`, code`
fruits = ["apple", "banana"]
fruits.append("mango")
print(len(fruits))
print(fruits[-1])`, { needs: ['append'] }),
'coding-6-level-18': py('Write a function square(n) that returns n times n, and print square(6).', code`
def greet(name):
    return "Hello " + name

print(greet("Sam"))`, code`
def square(n):
    return n * n

print(square(6))`, { needs: ['def', 'square', 'return'] }),
'coding-6-level-19': py('Add subtract and multiply. For the inputs 8 and 2 print the sum, the difference and the product on three lines.', code`
a = float(input("First number: "))
b = float(input("Second number: "))
print(a + b)`, code`
a = float(input("First number: "))
b = float(input("Second number: "))
print(a + b)
print(a - b)
print(a * b)`, { inputs: ['8', '2'] }),
'coding-6-level-20': py('Change the loop so it counts down 5, 4, 3, 2, 1 and then prints: Lift off!', code`
count = 1
while count <= 5:
    print(count)
    count = count + 1`, code`
count = 5
while count > 0:
    print(count)
    count = count - 1
print("Lift off!")`, { needs: ['while'] }),
'coding-6-level-21': py('Add "swim" to the to-do list, remove "tidy room", then print each task with its number, starting at 1.', code`
tasks = ["homework", "tidy room"]
for task in tasks:
    print("-", task)`, code`
tasks = ["homework", "tidy room"]
tasks.append("swim")
tasks.remove("tidy room")
for number, task in enumerate(tasks, 1):
    print(number, task)`, { needs: ['append', 'remove', 'for'] }),
'coding-6-level-22': py('Add Mia with age 12, then print every name and age.', code`
ages = {"Sam": 11}
print(ages["Sam"])`, code`
ages = {"Sam": 11}
ages["Mia"] = 12
for name, age in ages.items():
    print(name, age)`, { needs: ['Mia', 'for'] }),
// ---- Grade 7 ----
'coding-7-level-1': py('Add a comment, then print your three favourite things on separate lines: books, music, space', code`
# This line is a comment: Python skips it
print("I like coding")`, code`
# My favourite things
print("books")
print("music")
print("space")`, { needs: ['#'] }),
'coding-7-level-2': py('Make a variable called height with the value 1.5, then print the type of each variable.', code`
age = 12
name = "Ravi"
print(name, age)`, code`
age = 12
name = "Ravi"
height = 1.5
print(type(age))
print(type(name))
print(type(height))`, { needs: ['height', 'type'] }),
'coding-7-level-3': py('Give grades: 75 or more is A, 50 or more is B, otherwise C. Print the grade for a mark of 62.', code`
mark = 90
if mark >= 75:
    print("A")`, code`
mark = 62
if mark >= 75:
    print("A")
elif mark >= 50:
    print("B")
else:
    print("C")`, { needs: ['elif', 'else'] }),
'coding-7-level-4': py('Print the 7 times table from 7 x 1 to 7 x 5, one answer per line.', code`
for i in range(5):
    print("Lap", i)`, code`
for i in range(1, 6):
    print(7 * i)`, { needs: ['for', 'range'] }),
'coding-7-level-5': py('Keep doubling money, starting at 1, until it is more than 100. Print the final amount and how many doublings it took.', code`
money = 1
while money < 10:
    money = money * 2
    print(money)`, code`
money = 1
days = 0
while money <= 100:
    money = money * 2
    days = days + 1
print(money)
print(days)`, { needs: ['while'] }),
'coding-7-level-6': py('Ask for a name and a birth year, then print the name and the age in 2030.', code`
name = input("Your name: ")
print("Hi", name)`, code`
name = input("Your name: ")
year = int(input("Birth year: "))
print(name, 2030 - year)`, { inputs: ['Anu', '2014'], needs: ['input', 'int'] }),
'coding-7-level-7': py('Write area(width, height) that returns the area, and print the area of 3 by 4 and of 10 by 2.', code`
def shout(word):
    return word.upper() + "!"

print(shout("go"))`, code`
def area(width, height):
    return width * height

print(area(3, 4))
print(area(10, 2))`, { needs: ['def', 'area', 'return'] }),
'coding-7-level-8': py('This should print the total 60, but it has a bug. Use "Watch it run" to find it, then fix it.', code`
marks = [10, 20, 30]
total = 0
for mark in marks:
    total = mark
print(total)`, code`
marks = [10, 20, 30]
total = 0
for mark in marks:
    total = total + mark
print(total)`, { needs: ['for'] }),
'coding-7-level-9': py('Use the operator: with 6, *, 7 print 42. Support + and * with if.', code`
a = int(input("First: "))
op = input("Operator + or *: ")
b = int(input("Second: "))
print(a, op, b)`, code`
a = int(input("First: "))
op = input("Operator + or *: ")
b = int(input("Second: "))
if op == "+":
    print(a + b)
elif op == "*":
    print(a * b)`, { inputs: ['6', '*', '7'], needs: ['if'] }),
'coding-7-level-10': py('Write is_even(n) returning True or False, then print it for every number from 1 to 4.', code`
def double(n):
    return n * 2

for n in range(1, 4):
    print(n, double(n))`, code`
def is_even(n):
    return n % 2 == 0

for n in range(1, 5):
    print(n, is_even(n))`, { needs: ['def', 'is_even', 'for'] }),
'coding-7-level-11': py('Use a while loop to add the numbers 1 to 100 and print the total.', code`
total = 0
for n in range(1, 6):
    total += n
print(total)`, code`
total = 0
n = 1
while n <= 100:
    total += n
    n += 1
print(total)`, { needs: ['while'] }),
'coding-7-level-12': py('Sort the scores from high to low, then print the list, the highest score and the average.', code`
scores = [42, 77, 65, 90]
print(scores)`, code`
scores = [42, 77, 65, 90]
scores.sort(reverse=True)
print(scores)
print(scores[0])
print(sum(scores) / len(scores))`, { needs: ['sort'] }),
'coding-7-level-13': py('The secret number is 7. Read guesses in a loop, printing Too low, Too high or Correct!', code`
secret = 7
guess = int(input("Guess: "))
print(guess == secret)`, code`
secret = 7
guess = 0
while guess != secret:
    guess = int(input("Guess: "))
    if guess < secret:
        print("Too low")
    elif guess > secret:
        print("Too high")
    else:
        print("Correct!")`, { inputs: ['3', '9', '7'], needs: ['while'] }),
'coding-7-level-14': py('Add "cow": "moo" to the sounds, then print "The cow says moo" style lines for every animal.', code`
sounds = {"cat": "meow", "dog": "woof"}
print(sounds["cat"])`, code`
sounds = {"cat": "meow", "dog": "woof"}
sounds["cow"] = "moo"
for animal, sound in sounds.items():
    print("The", animal, "says", sound)`, { needs: ['cow', 'for'] }),
'coding-7-level-15': py('Unpack the point into x and y, then print x, y and x + y.', code`
point = (3, 8)
print(point[0])`, code`
point = (3, 8)
x, y = point
print(x)
print(y)
print(x + y)`, { needs: ['x, y'] }),
'coding-7-level-16': py('Show the hidden word with _ for letters not guessed yet. The word is PLANET and the guesses are P, A, T.', code`
word = "PLANET"
guesses = ["P"]
for letter in word:
    print(letter)`, code`
word = "PLANET"
guesses = ["P", "A", "T"]
shown = ""
for letter in word:
    if letter in guesses:
        shown += letter
    else:
        shown += "_"
print(shown)`, { needs: ['for', 'if'] }),
'coding-7-level-17': py('Add two more lines to the file (green and blue), then read it back and print how many lines it has.', code`
with open("colours.txt", "w") as f:
    f.write("red\n")

with open("colours.txt") as f:
    print(f.read())`, code`
with open("colours.txt", "w") as f:
    f.write("red\n")
    f.write("green\n")
    f.write("blue\n")

with open("colours.txt") as f:
    print(len(f.readlines()))`, { needs: ['open', 'write'] }),
'coding-7-level-18': py('Each student has a list of marks. Print each name with their total.', code`
marks = {"Sam": [8, 9], "Mia": [10, 7]}
print(marks["Sam"])`, code`
marks = {"Sam": [8, 9], "Mia": [10, 7]}
for name, scores in marks.items():
    print(name, sum(scores))`, { needs: ['for'] }),
'coding-7-level-19': py('Add one point for each right answer and print the score at the end as: Score: 2/2', code`
questions = [("2+2? ", "4"), ("Capital of France? ", "Paris")]
for question, answer in questions:
    print(input(question) == answer)`, code`
questions = [("2+2? ", "4"), ("Capital of France? ", "Paris")]
score = 0
for question, answer in questions:
    if input(question) == answer:
        score += 1
print("Score:", str(score) + "/" + str(len(questions)))`, { inputs: ['4', 'Paris'], needs: ['for', 'input'] }),
'coding-7-level-20': py('Draw a triangle of stars with 4 rows: 1 star, then 2, 3 and 4.', code`
for row in range(3):
    line = ""
    for col in range(3):
        line += "*"
    print(line)`, code`
for row in range(1, 5):
    line = ""
    for col in range(row):
        line += "*"
    print(line)`, { needs: ['for'] }),
'coding-7-level-21': py('Sell 2 pens and add 5 rulers to the stock, then print each item with its count.', code`
stock = {"pen": 10}
print(stock)`, code`
stock = {"pen": 10}
stock["pen"] -= 2
stock["ruler"] = 5
for item, count in stock.items():
    print(item, count)`, { needs: ['ruler', 'for'] }),
'coding-7-level-22': py('Write total(n) that adds 1 + 2 + ... + n by calling itself. Print total(10).', code`
def countdown(n):
    if n == 0:
        print("Go!")
        return
    print(n)
    countdown(n - 1)

countdown(3)`, code`
def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)

print(total(10))`, { needs: ['def', 'total(n - 1'] }),
// ---- Grade 8 ----
'coding-8-level-1': py('Print the first three items, then the list reversed.', code`
nums = [5, 2, 9, 1, 7]
print(nums[0])`, code`
nums = [5, 2, 9, 1, 7]
print(nums[:3])
print(nums[::-1])`, { needs: ['['] }),
'coding-8-level-2': py('Count how many times each letter appears in "banana" and print the dictionary.', code`
word = "banana"
counts = {}
for letter in word:
    counts[letter] = 1
print(counts)`, code`
word = "banana"
counts = {}
for letter in word:
    counts[letter] = counts.get(letter, 0) + 1
print(counts)`, { needs: ['for'] }),
'coding-8-level-3': py('Write min_max(numbers) that returns both the smallest and the largest, and print them for [4, 11, 2].', code`
def add(a, b=10):
    return a + b

print(add(5))`, code`
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([4, 11, 2])
print(low, high)`, { needs: ['def', 'min_max', 'return'] }),
'coding-8-level-4': py('Make add_point() change the global score, call it twice and print the score (2).', code`
score = 0

def add_point():
    score = 1
    print("inside:", score)

add_point()
print("outside:", score)`, code`
score = 0

def add_point():
    global score
    score += 1

add_point()
add_point()
print(score)`, { needs: ['global'] }),
'coding-8-level-5': py('Turn the sentence into its initials: "portable network graphics" should print PNG.', code`
text = "hello world"
print(text.split())`, code`
text = "portable network graphics"
initials = ""
for word in text.split():
    initials += word[0].upper()
print(initials)`, { needs: ['split', 'for'] }),
'coding-8-level-6': py('Print FizzBuzz for 1 to 15: Fizz for multiples of 3, Buzz for 5, FizzBuzz for both.', code`
for n in range(1, 16):
    if n % 3 == 0:
        print("Fizz")
    else:
        print(n)`, code`
for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`, { needs: ['for', 'elif'] }),
'coding-8-level-7': py('Write find(items, target) that returns the position, or -1. Print the results for "cat" and "cow".', code`
pets = ["dog", "fish", "cat"]
for pet in pets:
    print(pet)`, code`
def find(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1

pets = ["dog", "fish", "cat"]
print(find(pets, "cat"))
print(find(pets, "cow"))`, { needs: ['def', 'for', 'return'] }),
'coding-8-level-8': py('The input "ten" crashes this. Catch the ValueError and print: Please type a number', code`
age = int("10")
print("Age:", age)`, code`
text = input("Age: ")
try:
    print("Age:", int(text))
except ValueError:
    print("Please type a number")`, { inputs: ['ten'], needs: ['try', 'except'] }),
'coding-8-level-9': py('Keep score over the three questions and ignore capital letters. Print: You scored 3', code`
quiz = {"Sky colour? ": "blue", "2 x 5? ": "10", "Opposite of hot? ": "cold"}
for question, answer in quiz.items():
    print(input(question) == answer)`, code`
quiz = {"Sky colour? ": "blue", "2 x 5? ": "10", "Opposite of hot? ": "cold"}
score = 0
for question, answer in quiz.items():
    if input(question).lower() == answer:
        score += 1
print("You scored", score)`, { inputs: ['Blue', '10', 'COLD'], needs: ['lower'] }),
'coding-8-level-10': py('From the marks, print a list of only the passing marks (40 or more) and how many failed.', code`
marks = [35, 80, 52, 20, 61]
print(len(marks))`, code`
marks = [35, 80, 52, 20, 61]
passed = []
for mark in marks:
    if mark >= 40:
        passed.append(mark)
print(passed)
print(len(marks) - len(passed))`, { needs: ['for'] }),
'coding-8-level-11': py('Write celsius_to_f(c) and print the results for 0 and 100.', code`
def greet(name="friend"):
    print("Hello", name)

greet()
greet("Zara")`, code`
def celsius_to_f(c):
    return c * 9 / 5 + 32

print(celsius_to_f(0))
print(celsius_to_f(100))`, { needs: ['def', 'celsius_to_f', 'return'] }),
'coding-8-level-12': py('Find the pupil with the highest score and print their name.', code`
scores = {"Ali": 71, "Bea": 88, "Cal": 64}
for name in scores:
    print(name, scores[name])`, code`
scores = {"Ali": 71, "Bea": 88, "Cal": 64}
best = None
for name in scores:
    if best is None or scores[name] > scores[best]:
        best = name
print(best)`, { needs: ['for'] }),
'coding-8-level-13': py('Give the class a second method, birthday(), that adds one to age. Call it, then print the age.', code`
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def bark(self):
        print(self.name, "says woof")

rex = Dog("Rex", 3)
rex.bark()`, code`
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def birthday(self):
        self.age += 1

rex = Dog("Rex", 3)
rex.birthday()
print(rex.age)`, { needs: ['class', 'birthday'] }),
'coding-8-level-14': py('Write power(base, exp) using recursion and print power(2, 8).', code`
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(4))`, code`
def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)

print(power(2, 8))`, { needs: ['def', 'power(base, exp - 1'] }),
'coding-8-level-15': py('Run it: dividing by 0 crashes. Handle both errors, printing "Not a number" or "Cannot divide by zero".', code`
number = int(input("Divide 100 by: "))
print(100 / number)`, code`
try:
    number = int(input("Divide 100 by: "))
    print(100 / number)
except ValueError:
    print("Not a number")
except ZeroDivisionError:
    print("Cannot divide by zero")`, { inputs: ['0'], needs: ['ValueError', 'ZeroDivisionError'], crashes: true }),
'coding-8-level-16': py('Add a "cave" room that you can reach by going north from the forest, then walk north twice and print each room.', code`
rooms = {"gate": {"north": "forest"}, "forest": {}}
here = "gate"
move = input("Move: ")
here = rooms[here].get(move, here)
print(here)`, code`
rooms = {"gate": {"north": "forest"}, "forest": {"north": "cave"}, "cave": {}}
here = "gate"
for turn in range(2):
    move = input("Move: ")
    here = rooms[here].get(move, here)
    print(here)`, { inputs: ['north', 'north'], needs: ['cave'] }),
'coding-8-level-17': py('Finish binary search: print the position of 23 and how many guesses it took.', code`
nums = [2, 5, 8, 12, 16, 23, 38]
for i in range(len(nums)):
    if nums[i] == 23:
        print("found at", i)`, code`
nums = [2, 5, 8, 12, 16, 23, 38]
low, high = 0, len(nums) - 1
guesses = 0
while low <= high:
    mid = (low + high) // 2
    guesses += 1
    if nums[mid] == 23:
        break
    if nums[mid] < 23:
        low = mid + 1
    else:
        high = mid - 1
print(mid)
print(guesses)`, { needs: ['while', 'mid'] }),
'coding-8-level-18': py('This does one pass of bubble sort. Repeat it until the list is fully sorted, then print it.', code`
nums = [5, 1, 4, 2, 8]
for i in range(len(nums) - 1):
    if nums[i] > nums[i + 1]:
        nums[i], nums[i + 1] = nums[i + 1], nums[i]
print(nums)`, code`
nums = [5, 1, 4, 2, 8]
for round in range(len(nums)):
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            nums[i], nums[i + 1] = nums[i + 1], nums[i]
print(nums)`, { needs: ['for'] }),
'coding-8-level-19': py('Count the steps of both methods to add 1 to 100: the loop, and the formula n * (n + 1) // 2. Print each total with its steps.', code`
steps = 0
total = 0
for n in range(1, 11):
    total += n
    steps += 1
print(total, steps)`, code`
steps = 0
total = 0
for n in range(1, 101):
    total += n
    steps += 1
print(total, steps)
print(100 * 101 // 2, 1)`, { needs: ['for'] }),
'coding-8-level-20': py('Build a Rectangle class with area() and perimeter(), and print both for 4 by 6.', code`
class Square:
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side * self.side

print(Square(3).area())`, code`
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

shape = Rectangle(4, 6)
print(shape.area())
print(shape.perimeter())`, { needs: ['class', 'perimeter'] }),
'coding-8-level-21': py('Append a third score (95) to the file, then read all the scores and print their total.', code`
with open("scores.txt", "w") as f:
    f.write("70\n85\n")

with open("scores.txt") as f:
    for line in f:
        print(line.strip())`, code`
with open("scores.txt", "w") as f:
    f.write("70\n85\n")

with open("scores.txt", "a") as f:
    f.write("95\n")

total = 0
with open("scores.txt") as f:
    for line in f:
        total += int(line)
print(total)`, { needs: ['"a"'] }),
'coding-8-level-22': py('Add a Room to the west of the hall called "library", move there and print its description.', code`
class Room:
    def __init__(self, description):
        self.description = description
        self.exits = {}

hall = Room("A dusty hall")
print(hall.description)`, code`
class Room:
    def __init__(self, description):
        self.description = description
        self.exits = {}

hall = Room("A dusty hall")
library = Room("A quiet library")
hall.exits["west"] = library
here = hall.exits["west"]
print(here.description)`, { needs: ['class', 'west'] }),
// ---- Grade 9 ----
'coding-9-level-1': py('Write three names to a file, then read them back numbered 1 to 3.', code`
with open("names.txt", "w") as f:
    f.write("Asha\n")

with open("names.txt") as f:
    print(f.read().strip())`, code`
with open("names.txt", "w") as f:
    f.write("Asha\nBen\nChen\n")

with open("names.txt") as f:
    for number, line in enumerate(f, 1):
        print(number, line.strip())`, { needs: ['open', 'for'] }),
'coding-9-level-2': py('Keep asking until the input is a whole number, then print double it.', code`
text = input("Number: ")
try:
    print(int(text) * 2)
except ValueError:
    print("That was not a number")`, code`
while True:
    try:
        number = int(input("Number: "))
        break
    except ValueError:
        print("That was not a number")
print(number * 2)`, { inputs: ['five', '21'], needs: ['while', 'except'] }),
'coding-9-level-3': py('Print the total of each row, then the total of the first column.', code`
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(grid[1][2])`, code`
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
for row in grid:
    print(sum(row))
print(sum(row[0] for row in grid))`, { needs: ['for'] }),
'coding-9-level-4': py('Make bubble sort stop early when a pass swaps nothing, and print how many passes it needed.', code`
nums = [1, 3, 2, 4, 5]
for i in range(len(nums) - 1):
    if nums[i] > nums[i + 1]:
        nums[i], nums[i + 1] = nums[i + 1], nums[i]
print(nums)`, code`
nums = [1, 3, 2, 4, 5]
passes = 0
swapped = True
while swapped:
    swapped = False
    passes += 1
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            nums[i], nums[i + 1] = nums[i + 1], nums[i]
            swapped = True
print(nums)
print(passes)`, { needs: ['while', 'swapped'] }),
'coding-9-level-5': py('Count the comparisons linear search and binary search each need to find 90, and print both counts.', code`
data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
count = 0
for value in data:
    count += 1
    if value == 30:
        break
print(count)`, code`
data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
linear = 0
for value in data:
    linear += 1
    if value == 90:
        break

binary = 0
low, high = 0, len(data) - 1
while low <= high:
    mid = (low + high) // 2
    binary += 1
    if data[mid] == 90:
        break
    if data[mid] < 90:
        low = mid + 1
    else:
        high = mid - 1
print(linear)
print(binary)`, { needs: ['while', 'for'] }),
'coding-9-level-6': py('Create a second Car and make both drive different distances. Print each car\'s name and miles.', code`
class Car:
    def __init__(self, name):
        self.name = name
        self.miles = 0

mini = Car("Mini")
print(mini.name, mini.miles)`, code`
class Car:
    def __init__(self, name):
        self.name = name
        self.miles = 0

mini = Car("Mini")
jeep = Car("Jeep")
mini.miles += 10
jeep.miles += 25
for car in [mini, jeep]:
    print(car.name, car.miles)`, { needs: ['class', 'Jeep'] }),
'coding-9-level-7': py('Add withdraw(amount) that refuses to go below zero. Deposit 50, try to withdraw 80, then withdraw 20 and print the balance.', code`
class Account:
    def __init__(self):
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

a = Account()
a.deposit(50)
print(a.balance)`, code`
class Account:
    def __init__(self):
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough money")
        else:
            self.balance -= amount

a = Account()
a.deposit(50)
a.withdraw(80)
a.withdraw(20)
print(a.balance)`, { needs: ['withdraw', 'if'] }),
'coding-9-level-8': py('The count never changes. Find the missing word(s) and make it print 3.', code`
class Counter:
    def __init__(self):
        self.count = 0

    def add(self):
        count = self.count + 1

c = Counter()
for i in range(3):
    c.add()
print(c.count)`, code`
class Counter:
    def __init__(self):
        self.count = 0

    def add(self):
        self.count = self.count + 1

c = Counter()
for i in range(3):
    c.add()
print(c.count)`, { needs: ['class', 'for'] }),
'coding-9-level-9': py('Add a Library class that holds books; add two books and print their titles.', code`
class Book:
    def __init__(self, title):
        self.title = title

print(Book("Dune").title)`, code`
class Book:
    def __init__(self, title):
        self.title = title

class Library:
    def __init__(self):
        self.books = []

    def add(self, book):
        self.books.append(book)

library = Library()
library.add(Book("Dune"))
library.add(Book("Holes"))
for book in library.books:
    print(book.title)`, { needs: ['class Library', 'append'] }),
'coding-9-level-10': py('Write stats(numbers) returning the minimum, maximum and mean, and print them for [3, 9, 6, 2].', code`
numbers = [3, 9, 6, 2]
print(max(numbers))`, code`
def stats(numbers):
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

low, high, mean = stats([3, 9, 6, 2])
print(low)
print(high)
print(mean)`, { needs: ['def', 'stats', 'return'] }),
'coding-9-level-11': py('Without using max(), find and print the largest value and its position.', code`
values = [14, 3, 27, 9]
for i, value in enumerate(values):
    print(i, value)`, code`
values = [14, 3, 27, 9]
best = 0
for i in range(1, len(values)):
    if values[i] > values[best]:
        best = i
print(values[best])
print(best)`, { needs: ['for', 'if'] }),
'coding-9-level-12': py('The file holds name,score lines. Print the name with the highest score.', code`
with open("results.csv", "w") as f:
    f.write("Ana,67\nRaj,91\nLee,78\n")

with open("results.csv") as f:
    for line in f:
        print(line.strip().split(","))`, code`
with open("results.csv", "w") as f:
    f.write("Ana,67\nRaj,91\nLee,78\n")

best_name, best_score = "", 0
with open("results.csv") as f:
    for line in f:
        name, score = line.strip().split(",")
        if int(score) > best_score:
            best_name, best_score = name, int(score)
print(best_name)`, { needs: ['split', 'open'] }),
'coding-9-level-13': py('Make safe_divide return None when dividing by zero. Print the results of 10/2 and 5/0.', code`
def safe_divide(a, b):
    return a / b

print(safe_divide(10, 2))`, code`
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(10, 2))
print(safe_divide(5, 0))`, { needs: ['try', 'except'] }),
'coding-9-level-14': py('Write a procedure banner(text, symbol) that prints the text between two symbol lines of the same length. Call it with "Hello" and "=".', code`
def line():
    print("-" * 10)

line()
print("Hi")
line()`, code`
def banner(text, symbol):
    print(symbol * len(text))
    print(text)
    print(symbol * len(text))

banner("Hello", "=")`, { needs: ['def', 'banner', 'len'] }),
'coding-9-level-15': py('Use the math and statistics modules: print the square root of 144 and the median of [3, 1, 9, 7, 5].', code`
import math
print(math.pi)`, code`
import math
import statistics
print(math.sqrt(144))
print(statistics.median([3, 1, 9, 7, 5]))`, { needs: ['import', 'sqrt', 'median'] }),
'coding-9-level-16': py('Add tests for a negative number and zero, so three tests print PASS.', code`
def absolute(n):
    return n if n >= 0 else -n

def test(value, expected):
    print("PASS" if absolute(value) == expected else "FAIL")

test(5, 5)`, code`
def absolute(n):
    return n if n >= 0 else -n

def test(value, expected):
    print("PASS" if absolute(value) == expected else "FAIL")

test(5, 5)
test(-4, 4)
test(0, 0)`, { needs: ['test(-'] }),
'coding-9-level-17': py('Use a list as a stack and a deque as a queue: put A, B, C in both, then print what each removes first.', code`
stack = []
stack.append("A")
stack.append("B")
print(stack.pop())`, code`
from collections import deque

stack = []
queue = deque()
for item in "ABC":
    stack.append(item)
    queue.append(item)
print(stack.pop())
print(queue.popleft())`, { needs: ['pop', 'deque'] }),
'coding-9-level-18': py('The average is wrong. Step through it, fix both bugs and print 20.0', code`
numbers = [10, 20, 30]
total = 0
for i in range(1, len(numbers)):
    total += numbers[i]
print(total / 2)`, code`
numbers = [10, 20, 30]
total = 0
for i in range(len(numbers)):
    total += numbers[i]
print(total / len(numbers))`, { needs: ['for', 'len'] }),
'coding-9-level-19': py('Turn this into Python: INPUT marks until -1, then OUTPUT how many there were and their total.', code`
mark = int(input("Mark: "))
print(mark)`, code`
count = 0
total = 0
mark = int(input("Mark: "))
while mark != -1:
    count += 1
    total += mark
    mark = int(input("Mark: "))
print(count)
print(total)`, { inputs: ['8', '6', '9', '-1'], needs: ['while'] }),
'coding-9-level-20': py('Add a third node (30) to the chain and print every value by following next.', code`
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

first = Node(10)
first.next = Node(20)
print(first.value)`, code`
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

first = Node(10)
first.next = Node(20)
first.next.next = Node(30)
node = first
while node is not None:
    print(node.value)
    node = node.next`, { needs: ['while', 'next'] }),
'coding-9-level-21': py('Write save(names) and load() functions for names.txt, save ["Kim", "Jo"] and print what you load.', code`
def save(name):
    with open("names.txt", "w") as f:
        f.write(name)

save("Kim")
print("saved")`, code`
def save(names):
    with open("names.txt", "w") as f:
        f.write("\n".join(names))

def load():
    with open("names.txt") as f:
        return f.read().split("\n")

save(["Kim", "Jo"])
print(load())`, { needs: ['def save', 'def load'] }),
'coding-9-level-22': py('Plan then build a to-do program with add(task), done(task) and show(). Add "plan" and "code", finish "plan", then show.', code`
tasks = []

def add(task):
    tasks.append(task)

add("plan")
print(tasks)`, code`
tasks = []

def add(task):
    tasks.append(task)

def done(task):
    tasks.remove(task)

def show():
    for task in tasks:
        print("-", task)

add("plan")
add("code")
done("plan")
show()`, { needs: ['def done', 'def show'] }),
// ---- Grade 10 ----
'coding-10-level-1': py('Use a list comprehension to print the squares of the even numbers from 1 to 10.', code`
squares = [n * n for n in range(1, 6)]
print(squares)`, code`
print([n * n for n in range(1, 11) if n % 2 == 0])`, { needs: ['for', 'if', '['] }),
'coding-10-level-2': py('Write fib(n), the nth Fibonacci number, using recursion, and print fib(10).', code`
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(4))`, code`
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(10))`, { needs: ['def fib', 'fib(n - 1)'] }),
'coding-10-level-3': py('Finish merge_sort using merge, and sort [38, 27, 43, 3, 9].', code`
def merge(a, b):
    result = []
    while a and b:
        result.append(a.pop(0) if a[0] <= b[0] else b.pop(0))
    return result + a + b

print(merge([1, 4], [2, 3]))`, code`
def merge(a, b):
    result = []
    while a and b:
        result.append(a.pop(0) if a[0] <= b[0] else b.pop(0))
    return result + a + b

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))

print(merge_sort([38, 27, 43, 3, 9]))`, { needs: ['merge_sort'] }),
'coding-10-level-4': py('Add an in-order walk that prints the tree values from smallest to largest.', code`
class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    else:
        root.right = insert(root.right, value)
    return root

root = None
for v in [50, 30, 70]:
    root = insert(root, v)
print(root.value)`, code`
class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    else:
        root.right = insert(root.right, value)
    return root

def walk(node):
    if node:
        walk(node.left)
        print(node.value)
        walk(node.right)

root = None
for v in [50, 30, 70, 20, 40]:
    root = insert(root, v)
walk(root)`, { needs: ['left', 'def walk'] }),
'coding-10-level-5': py('Count the steps of a single loop and a nested loop for n = 10 and n = 100, printing n, single, nested.', code`
n = 10
steps = 0
for i in range(n):
    steps += 1
print(n, steps)`, code`
for n in [10, 100]:
    single = 0
    nested = 0
    for i in range(n):
        single += 1
        for j in range(n):
            nested += 1
    print(n, single, nested)`, { needs: ['for'] }),
'coding-10-level-6': py('Use assert to test is_leap for 2024, 1900 and 2000, fix the function, then print: all tests passed', code`
def is_leap(year):
    return year % 4 == 0

print(is_leap(1900))`, code`
def is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)

assert is_leap(2024)
assert not is_leap(1900)
assert is_leap(2000)
print("all tests passed")`, { needs: ['assert'] }),
'coding-10-level-7': py('This models commits. Add undo() that removes the newest commit; commit "start", "add menu", "broke it", undo, then print the history.', code`
history = []

def commit(message):
    history.append(message)

commit("start")
print(history)`, code`
history = []

def commit(message):
    history.append(message)

def undo():
    history.pop()

commit("start")
commit("add menu")
commit("broke it")
undo()
for number, message in enumerate(history, 1):
    print(number, message)`, { needs: ['def undo', 'pop'] }),
'coding-10-level-8': py('Rewrite this with clear names, a docstring and a function average(marks). Print: Average: 70.0', code`
x = [60, 70, 80]
print(sum(x) / len(x))`, code`
def average(marks):
    """Return the mean of a list of marks."""
    return sum(marks) / len(marks)

print("Average:", average([60, 70, 80]))`, { needs: ['def average', '"""'] }),
'coding-10-level-9': py('Extend the expense tracker: total(items) and most_expensive(items). Print both.', code`
expenses = [("book", 8), ("bus", 3), ("game", 25)]
for name, cost in expenses:
    print(name, cost)`, code`
def total(items):
    return sum(cost for name, cost in items)

def most_expensive(items):
    return max(items, key=lambda item: item[1])[0]

expenses = [("book", 8), ("bus", 3), ("game", 25)]
print(total(expenses))
print(most_expensive(expenses))`, { needs: ['def total', 'def most_expensive'] }),
'coding-10-level-10': py('Write is_palindrome(word) ignoring capitals, and print it for "Level" and "Python".', code`
word = "Level"
print(word[::-1])`, code`
def is_palindrome(word):
    word = word.lower()
    return word == word[::-1]

print(is_palindrome("Level"))
print(is_palindrome("Python"))`, { needs: ['def is_palindrome', 'lower'] }),
'coding-10-level-11': py('Turn the counter into a mini app: read commands add, add, show, quit and print the count on show.', code`
count = 0
command = input("Command: ")
if command == "add":
    count += 1
print(count)`, code`
count = 0
while True:
    command = input("Command: ")
    if command == "quit":
        break
    if command == "add":
        count += 1
    elif command == "show":
        print(count)`, { inputs: ['add', 'add', 'show', 'quit'], needs: ['while', 'break'] }),
'coding-10-level-12': py('Sort the pupils by score (highest first), then by name, using sorted with a key.', code`
pupils = [("Zed", 80), ("Amy", 92), ("Bo", 80)]
print(sorted(pupils))`, code`
pupils = [("Zed", 80), ("Amy", 92), ("Bo", 80)]
for name, score in sorted(pupils, key=lambda p: (-p[1], p[0])):
    print(name, score)`, { needs: ['sorted', 'key'] }),
'coding-10-level-13': py('Exam style: print the number of vowels in a sentence typed by the user.', code`
text = input("Sentence: ")
print(len(text))`, code`
text = input("Sentence: ")
vowels = 0
for letter in text.lower():
    if letter in "aeiou":
        vowels += 1
print(vowels)`, { inputs: ['Practice makes progress'], needs: ['for', 'input'] }),
'coding-10-level-14': py('Add a __str__ method so printing a Player shows: Ada (level 2), after calling level_up().', code`
class Player:
    def __init__(self, name):
        self.name = name
        self.level = 1

p = Player("Ada")
print(p.name)`, code`
class Player:
    def __init__(self, name):
        self.name = name
        self.level = 1

    def level_up(self):
        self.level += 1

    def __str__(self):
        return self.name + " (level " + str(self.level) + ")"

p = Player("Ada")
p.level_up()
print(p)`, { needs: ['__str__', 'level_up'] }),
'coding-10-level-15': py('Compare checking for a duplicate with a nested loop and with a set. Count each method\'s steps for 100 different numbers.', code`
items = list(range(10))
steps = 0
for i in range(len(items)):
    for j in range(i + 1, len(items)):
        steps += 1
print(steps)`, code`
items = list(range(100))
slow = 0
for i in range(len(items)):
    for j in range(i + 1, len(items)):
        slow += 1

fast = 0
seen = set()
for item in items:
    fast += 1
    seen.add(item)
print(slow)
print(fast)`, { needs: ['set', 'for'] }),
'coding-10-level-16': py('Plan features as functions: add_contact, find_contact and count. Add two contacts, find one and print the count.', code`
contacts = {}

def add_contact(name, phone):
    contacts[name] = phone

add_contact("Mum", "0123")
print(contacts)`, code`
contacts = {}

def add_contact(name, phone):
    contacts[name] = phone

def find_contact(name):
    return contacts.get(name, "not found")

def count():
    return len(contacts)

add_contact("Mum", "0123")
add_contact("Dad", "0456")
print(find_contact("Dad"))
print(count())`, { needs: ['def find_contact', 'def count'] }),
'coding-10-level-17': py('Make Cat inherit from Animal and override speak(). Print what a Dog and a Cat say using one loop.', code`
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof"

print(Dog().speak())`, code`
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    def speak(self):
        return "Meow"

for pet in [Dog(), Cat()]:
    print(pet.speak())`, { needs: ['class Cat(Animal)', 'for'] }),
'coding-10-level-18': py('This pretends to be a weather API. Handle status 404: print the temperature for "Jaffna" and the error for "Atlantis".', code`
def get_weather(city):
    data = {"Jaffna": 31}
    if city in data:
        return {"status": 200, "temp": data[city]}
    return {"status": 404, "error": "city not found"}

print(get_weather("Jaffna"))`, code`
def get_weather(city):
    data = {"Jaffna": 31}
    if city in data:
        return {"status": 200, "temp": data[city]}
    return {"status": 404, "error": "city not found"}

for city in ["Jaffna", "Atlantis"]:
    reply = get_weather(city)
    if reply["status"] == 200:
        print(reply["temp"])
    else:
        print(reply["error"])`, { needs: ['status', 'for'] }),
'coding-10-level-19': py('Build a library app with a class: add, lend and available(). Add two books, lend one and print what is available.', code`
class Library:
    def __init__(self):
        self.books = {}

    def add(self, title):
        self.books[title] = True

lib = Library()
lib.add("Dune")
print(lib.books)`, code`
class Library:
    def __init__(self):
        self.books = {}

    def add(self, title):
        self.books[title] = True

    def lend(self, title):
        self.books[title] = False

    def available(self):
        return [title for title, free in self.books.items() if free]

lib = Library()
lib.add("Dune")
lib.add("Holes")
lib.lend("Dune")
print(lib.available())`, { needs: ['def lend', 'def available'] }),
'coding-10-level-20': py('Read the JSON text, add a second pet, and print the new JSON.', code`
import json

text = '{"pets": ["cat"]}'
data = json.loads(text)
print(data["pets"])`, code`
import json

text = '{"pets": ["cat"]}'
data = json.loads(text)
data["pets"].append("dog")
print(json.dumps(data))`, { needs: ['json.loads', 'json.dumps'] }),
'coding-10-level-21': py('Make your own error: raise ValueError for a negative age, catch it and print its message for -3.', code`
def set_age(age):
    return age

print(set_age(12))`, code`
def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
    return age

for age in [12, -3]:
    try:
        print(set_age(age))
    except ValueError as error:
        print(error)`, { needs: ['raise', 'except'] }),
'coding-10-level-22': py('Refactor: replace the repeated lines with one function and a loop, keeping the same kind of output for Ana, Ben and Cal.', code`
print("Hello, Ana!")
print("You have 3 letters in your name.")
print("Hello, Ben!")
print("You have 3 letters in your name.")`, code`
def greet(name):
    print("Hello, " + name + "!")
    print("You have", len(name), "letters in your name.")

for name in ["Ana", "Ben", "Cal"]:
    greet(name)`, { needs: ['def', 'for'] }),
};

/** The practice for a lesson's task id ("coding-7-level-4-lesson"), or null. */
export const practiceFor = (taskId) => PRACTICE[String(taskId || '').replace(/-lesson$/, '')] || null;
