"""Writes a subject's deeper lessons and questions into src/app/data/db.json.

    python3 scripts/curriculum/build.py scripts/curriculum/grade1_math.py

The unit file sets SUBJECT ('math-1') and UNITS, a dict keyed by level number.
Level names, modules and task ids are kept, so children's progress survives.
"""
import importlib.util
import json
import random
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DB = ROOT / 'src/app/data/db.json'
PER_PAPER = 10
# The fuller lessons (Grade 4 up) from before the units were written. They hold
# the explanations and worked examples, so a unit adds to them, not over them.
ORIGINALS = json.loads((Path(__file__).parent / 'original_lessons.json').read_text(encoding='utf-8'))


def shuffle(key, items):
    items = list(items)
    random.Random(key).shuffle(items)
    return items


def M(text, answer, *wrong):
    """Multiple choice with three wrong answers."""
    return ('mc', text, str(answer), [str(w) for w in wrong])


def N(text, answer, unit=''):
    """A number answer; the wrong ones are its near neighbours."""
    near = [n for n in (answer - 1, answer + 1, answer - 2, answer + 2, answer + 10, answer + 3)
            if (n >= 0 or answer < 0) and n != answer]
    wrong = shuffle(text, near[:5])[:3]

    def show(n):
        # £ goes in front; p and c hug the number; other units take a space.
        if unit == '£':
            return f'£{n}'
        if unit in ('', 'p', 'c') or unit.startswith(' '):
            return f'{n}{unit}'
        return f'{n} {unit}'

    return ('mc', text, show(answer), [show(w) for w in wrong])


def R(passage, text, answer, *wrong):
    """Multiple choice about a short reading text."""
    return ('read', text, str(answer), [str(w) for w in wrong], passage)


def T(text, answer, w1, w2, w3, english):
    """A Tamil multiple-choice question, with its English for the translate button."""
    return ('tamil', text, answer, [w1, w2, w3], english)


def O(english, text, *words):
    """A Tamil ordering question, with its English."""
    return ('order', text, list(words), english)


def PAIRS(text, *lines):
    """Match each left to its right: 'left = right'."""
    return ('match', text, [dict(zip(('left', 'right'), line.split(' = ', 1))) for line in lines])


def ORDER(text, *words):
    """Tap the pieces into the right order; give them in that order."""
    return ('order', text, [str(w) for w in words])


def question(spec, question_id):
    kind, text = spec[0], spec[1]
    if kind == 'tamil':
        asked = question(('mc', *spec[1:4]), question_id)
        return {**asked, 'en': {'questionText': spec[4]}}
    if kind == 'read':
        asked = question(('mc', *spec[1:4]), question_id)
        return {**asked, 'passage': spec[4]}
    if kind == 'mc':
        answer, wrong = spec[2], spec[3]
        assert len({answer, *wrong}) == 4, f'{question_id}: needs 4 different options: {text}'
        return {'questionId': question_id, 'questionText': text, 'correctAnswer': answer,
                'type': 'multiple-choice', 'options': shuffle(question_id, [answer, *wrong])}
    if kind == 'match':
        pairs = spec[2]
        for side in ('left', 'right'):
            assert len({p[side] for p in pairs}) == len(pairs), f'{question_id}: repeated {side} side'
        return {'questionId': question_id, 'questionText': text, 'type': 'match', 'pairs': pairs,
                'correctAnswer': ', '.join(f"{p['left']} → {p['right']}" for p in pairs)}
    words = spec[2]
    assert len(words) >= 3, f'{question_id}: too short to build: {text}'
    asked = {'questionId': question_id, 'questionText': text, 'type': 'order',
             'words': words, 'correctAnswer': ' '.join(words)}
    return {**asked, 'en': {'questionText': spec[3]}} if len(spec) > 3 else asked


def check(level_id, lesson, spec):
    index, answer, *wrong = spec
    sentence = lesson[index]
    assert re.search(rf'(?<![\w]){re.escape(answer)}(?![\w])', sentence), f'{level_id}: "{answer}" not in card {index}'
    return {'sentence': sentence, 'answer': answer, 'options': shuffle(f'{level_id}-{answer}', [answer, *wrong])}


def lesson_text(task_id, lines, current=''):
    recap = ' '.join(lines)
    original = ORIGINALS.get(task_id)
    # A lesson that already shows its original keeps it, however long the added detail grows.
    if original and (current.startswith(original.strip()) or len(original.split()) > len(recap.split())):
        return f'{original.strip()}\n\nNow the key points to remember.\n\n{recap}'
    return recap


def main(path):
    spec = importlib.util.spec_from_file_location('units', path)
    units = importlib.util.module_from_spec(spec)
    units.__dict__.update(M=M, N=N, R=R, T=T, O=O, PAIRS=PAIRS, ORDER=ORDER)
    spec.loader.exec_module(units)

    db = json.loads(DB.read_text(encoding='utf-8'))
    subject = next(s for g in db['grades'] for s in g['subjects'] if s['subjectId'] == units.SUBJECT)
    seen = set()
    for level in subject['levels']:
        level_id = level['levelId']
        number = int(level_id.rsplit('-', 1)[1])
        unit = units.UNITS.get(number)
        if unit is None:
            continue
        for task in level['tasks']:
            if task['type'] == 'lesson':
                task['content'] = lesson_text(task['taskId'], unit['lesson'], task.get('content', ''))
                if 'checks' in unit:
                    task['checks'] = [check(level_id, unit['lesson'], c) for c in unit['checks']]
                if 'english' in unit:
                    assert len(unit['english']) == len(unit['lesson']), f'{level_id}: English does not match the Tamil'
                    task['en'] = {**task.get('en', {}), 'content': ' '.join(unit['english'])}
                continue
            # Picture-counting questions are kept; the rest are written here.
            kept = [q for q in task['questions'] if q['type'] == 'counting']
            written = [question(s, f"{level_id}-{task['type']}-v2q{i}") for i, s in enumerate(unit[task['type']], 1)]
            if units.SUBJECT.startswith('tamil'):
                # Without its own English a question is sent to the translator.
                for q in written:
                    if q['type'] == 'match':
                        q.setdefault('en', {'questionText': 'Match the pairs.'})
            if not units.SUBJECT.startswith('tamil'):
                # Written answers, graded on meaning, stay in the paper too.
                kept += [q for q in task['questions'] if q['type'] == 'identification'
                         and not q.get('strict') and len(str(q['correctAnswer']).split()) >= 4][:2]
            # Make room by dropping tapped choices, so matching and ordering stay.
            while len(written) > PER_PAPER - len(kept):
                written.pop(max(i for i, q in enumerate(written) if q['type'] == 'multiple-choice'))
            task['questions'] = kept + written
            assert len(task['questions']) == PER_PAPER, f"{level_id} {task['type']}: {len(task['questions'])} questions"
            task['timeLimit'] = 600
            for q in task['questions']:
                key = (q.get('passage'), q['questionText'], q['correctAnswer'])
                assert key not in seen, f'{level_id}: asked twice: {key}'
                seen.add(key)

    DB.write_text(json.dumps(db, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'{units.SUBJECT}: {len(units.UNITS)} levels, {len(seen)} questions')


if __name__ == '__main__':
    main(sys.argv[1])
