"""Writes Grade 3 English into the app from units_1.py, units_2.py and activities.py.

    python3 scripts/grade3_english/build.py

Updates src/app/data/db.json, the activity data, the Grade 3 quick-fire game and
the teacher's review sheet in curriculum/.
It stops without writing anything if a unit is malformed.
"""
import json
import random
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
import units_1  # noqa: E402
import units_2  # noqa: E402
from activities import ACTIVITIES as EXTRAS  # noqa: E402

UNITS = units_1.UNITS + units_2.UNITS
assert len(EXTRAS) == len(UNITS), 'activities.py needs one entry per unit'
MC_IN_PRACTICE, MC_IN_EXAM = 4, 6
SUBJECT = 'english-3'
DB = ROOT / 'src/app/data/db.json'
ACTIVITIES = ROOT / 'src/app/utils/conceptVisualRegistry/englishGrade3.json'
GAMES = ROOT / 'src/app/components/games/gamesContentGenerated.js'
REVIEW = ROOT / 'curriculum/grade3-english-review.md'


def shuffle(key, items):
    items = list(items)
    random.Random(key).shuffle(items)
    return items


def choice(question_id, text, answer, *wrong):
    assert len(wrong) == 3 and len({answer, *wrong}) == 4, f'{question_id}: needs 4 different options: {text}'
    return {'questionId': question_id, 'questionText': text, 'correctAnswer': answer,
            'type': 'multiple-choice', 'options': shuffle(question_id, [answer, *wrong])}


def typed(question_id, text, answer):
    # strict: marked by exact match, never by the AI marker, which forgives spelling.
    return {'questionId': question_id, 'questionText': text, 'correctAnswer': answer,
            'type': 'identification', 'strict': True}


def match(question_id, text, lines):
    pairs = [dict(zip(('left', 'right'), line.split(' = ', 1))) for line in lines]
    for side in ('left', 'right'):
        assert len({p[side] for p in pairs}) == len(pairs), f'{question_id}: repeated {side} side'
    # The app builds the child's answer the same way (ActivityAnswers.js).
    return {'questionId': question_id, 'questionText': text, 'type': 'match', 'pairs': pairs,
            'correctAnswer': ', '.join(f"{p['left']} → {p['right']}" for p in pairs)}


def order(question_id, text, sentence):
    assert len(sentence.split()) >= 3, f'{question_id}: too short to build: {sentence}'
    return {'questionId': question_id, 'questionText': text, 'type': 'order',
            'words': sentence.split(), 'correctAnswer': sentence}


def true_false(question_id, text, answer, passage=None):
    question = {'questionId': question_id, 'questionText': text, 'type': 'multiple-choice',
                'correctAnswer': 'True' if answer else 'False', 'options': ['True', 'False']}
    return {**question, 'passage': passage} if passage else question


def lesson_check(level_id, lesson, spec):
    index, answer, *wrong = spec
    sentence = lesson[index]
    assert re.search(rf'(?<![\w\']){re.escape(answer)}(?![\w\'])', sentence), f'{level_id}: "{answer}" not in card {index}'
    return {'sentence': sentence, 'answer': answer, 'options': shuffle(f'{level_id}-{answer}', [answer, *wrong])}


def activity(spec):
    kind = spec[0]
    if kind == 'sort':
        _, prompt, hint, bins, items = spec
        return {'kind': kind, 'rounds': [{'prompt': prompt, 'hint': hint,
                                          'bins': [{'label': l, 'emoji': e} for l, e in bins],
                                          'items': [{'label': l, 'emoji': e, 'binIndex': b} for l, e, b in items]}]}
    if kind == 'pick':
        for prompt, sentence, options, right in spec[1]:
            assert '___' in sentence and 0 <= right < len(options), f'bad round: {sentence}'
        return {'kind': kind, 'rounds': [{'prompt': p, 'sentence': s, 'options': o, 'correctIndex': c}
                                         for p, s, o, c in spec[1]]}
    assert kind == 'build', kind
    return {'kind': kind, 'rounds': [{'prompt': p, 'words': w} for p, w in spec[1]]}


def level(number, unit, locked):
    level_id = f'{SUBJECT}-level-{number}'
    name = unit['name']

    def task(kind, task_name, **more):
        return {'taskId': f'{level_id}-{kind}', 'taskName': task_name, 'type': kind, **more}

    extra = EXTRAS[number - 1]
    quiz_id, exam_id = f'{level_id}-quiz-v3', f'{level_id}-exam-v3'
    word, *others = extra['odd'][1:]
    practice = [choice(f'{level_id}-quiz-v2q{i}', *q) for i, q in enumerate(unit['practice'][:MC_IN_PRACTICE], 1)]
    practice += [match(f'{quiz_id}m1', *extra['match']), choice(f'{quiz_id}o1', extra['odd'][0], word, *others)]
    practice += [order(f'{quiz_id}w{i}', *q) for i, q in enumerate(extra['order'], 1)]
    practice += [true_false(f'{quiz_id}t{i}', *q, extra.get('passage')) for i, q in enumerate(extra['true'], 1)]
    exam = [choice(f'{level_id}-exam-v2q{i}', *q) for i, q in enumerate(unit['exam'][:MC_IN_EXAM], 1)]
    exam += [order(f'{exam_id}w1', *extra['exam'])]
    exam += [typed(f'{level_id}-exam-v2t{i}', *q) for i, q in enumerate(unit['typed'], 1)]
    return {
        'levelId': level_id, 'levelName': name, 'isLocked': locked, 'moduleName': unit['module'],
        'tasks': [
            task('lesson', f'Lesson: {name}', content=' '.join(unit['lesson']),
                 checks=[lesson_check(level_id, unit['lesson'], c) for c in unit['checks']], questions=[]),
            task('quiz', 'Practice Quiz', timeLimit=480, content="Let's practise what we just learned!", yourTurn=extra['turn'], questions=practice),
            task('exam', 'Level Challenge!', timeLimit=420, content='Time to show what you know!', questions=exam),
        ],
    }


def quick_fire_game(text, unit):
    start = text.index('"id": "english-3-quickcheck"')
    title = text.index('"title": ', start)
    text = text[:title] + f'"title": {json.dumps(unit["name"])}' + text[text.index(',\n', title):]
    rounds = []
    for i, q in enumerate(unit['practice'][:5]):
        options = shuffle(f'game-{i}', q[1:])
        rounds.append({'prompt': q[0], 'options': options, 'correctIndex': options.index(q[1])})
    at = text.index('[', text.index('"rounds": ', start))
    _, end = json.JSONDecoder().raw_decode(text, at)
    block = json.dumps(rounds, indent=2, ensure_ascii=False).replace('\n', '\n        ')
    return text[:at] + block + text[end:]


def review_sheet():
    out = ['# Grade 3 English: review sheet', '',
           'Generated by scripts/grade3_english/build.py. Tick each unit, or note what to change.',
           'The first answer shown in **bold** is the one marked correct; the app shuffles the options.', '']
    module = None
    for number, unit in enumerate(UNITS, 1):
        if unit['module'] != module:
            module = unit['module']
            out += [f'## {module}', '']
        out += [f'### Unit {number}. {unit["name"]}', '', '- [ ] Approved', '- Notes:', '', '**Lesson cards**', '']
        out += [f'{i}. {sentence}' for i, sentence in enumerate(unit['lesson'], 1)]
        play = unit['play']
        out += ['', '**Activity**', '']
        if play[0] == 'sort':
            for index, (label, _) in enumerate(play[3]):
                out.append(f'- Sort into "{label}": ' + '; '.join(item for item, _, b in play[4] if b == index))
        elif play[0] == 'pick':
            out += [f'- {prompt}: {sentence} → **{options[right]}** / ' + ' / '.join(o for i, o in enumerate(options) if i != right)
                    for prompt, sentence, options, right in play[1]]
        else:
            out += [f'- {prompt}: ' + ' '.join(words) for prompt, words in play[1]]
        out += ['', '**Gap-fill check**', '']
        out += [f'- Card {i + 1}, hidden word **{answer}** / ' + ' / '.join(wrong) for i, answer, *wrong in unit['checks']]
        extra = EXTRAS[number - 1]

        def listed(questions):
            return [f'{i}. {q[0]} → **{q[1]}** / ' + ' / '.join(q[2:]) for i, q in enumerate(questions, 1)]

        out += ['', '**Practice quiz**', ''] + listed(unit['practice'][:MC_IN_PRACTICE])
        out += ['', f"Match: {extra['match'][0]} " + '; '.join(line.replace(' = ', ' → ') for line in extra['match'][1])]
        out += ['', f"{extra['odd'][0]} → **{extra['odd'][1]}** / " + ' / '.join(extra['odd'][2:])]
        out += [''] + [f'Build: {q} → **{a}**' for q, a in extra['order']]
        if extra.get('passage'):
            out += ['', 'Reading text:', ''] + [f'> {line}' for line in extra['passage'].split('\n')]
        out += [''] + [f"{q} → **{'True' if a else 'False'}**" for q, a in extra['true']]
        out += ['', f"Your turn: {extra['turn']}", '', '**Exam**', ''] + listed(unit['exam'][:MC_IN_EXAM])
        out += ['', f"Build: {extra['exam'][0]} → **{extra['exam'][1]}**", '']
        out += [f'{i}. (typed) {q} → **{a}**' for i, (q, a) in enumerate(unit['typed'], MC_IN_EXAM + 2)]
        out.append('')
    return '\n'.join(out)


def main():
    db = json.loads(DB.read_text(encoding='utf-8'))
    subject = next(s for g in db['grades'] if g['gradeId'] == 'grade-3' for s in g['subjects'] if s['subjectId'] == SUBJECT)
    assert len(UNITS) == len(subject['levels']), f'{len(UNITS)} units for {len(subject["levels"])} levels'
    locked = [l['isLocked'] for l in subject['levels']]
    subject['levels'] = [level(i, unit, locked[i - 1]) for i, unit in enumerate(UNITS, 1)]

    for l in subject['levels']:
        stems = [q['questionText'] for t in l['tasks'] for q in t['questions']]
        assert len(stems) == len(set(stems)), f"{l['levelId']} repeats a question: {[s for s in stems if stems.count(s) > 1]}"
    texts = [q['questionText'] for l in subject['levels'] for t in l['tasks'] for q in t['questions']]
    games = quick_fire_game(GAMES.read_text(encoding='utf-8'), UNITS[0])
    activities = {f'{SUBJECT}-level-{i}-lesson': activity(u['play']) for i, u in enumerate(UNITS, 1)}

    DB.write_text(json.dumps(db, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    ACTIVITIES.write_text(json.dumps(activities, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    GAMES.write_text(games, encoding='utf-8')
    REVIEW.write_text(review_sheet(), encoding='utf-8')
    print(f'{len(UNITS)} units, {len(texts)} questions')


if __name__ == '__main__':
    main()
