"""Adds new modules (and new subjects) to src/app/data/db.json.

    python3 scripts/curriculum/add_modules.py scripts/curriculum/modules_preschool.py

The file sets MODULES: a list of (subject id, module number, module name,
levels). Levels already there by name are left alone, so it is safe to rerun.

Question lines:
    question|right answer|wrong|wrong[|wrong]
    COUNT|question|picture|number
    ORDER|question|first|second|third...
    PAIRS|question|left=right|left=right...
    Tamil question|right|wrong|wrong;;English question|right|wrong|wrong
"""
import importlib.util
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from build import DB, check, shuffle  # noqa: E402


def question(line, question_id):
    line, _, english = line.partition(';;')
    kind, *rest = line.split('|')
    if kind == 'COUNT':
        text, picture, number = rest
        n = int(number)
        options = [str(i) for i in range(max(1, n - 2), max(1, n - 2) + 4)]
        return {'questionId': question_id, 'questionText': text, 'correctAnswer': number,
                'type': 'counting', 'imageUrl': f'/images/lesson/{picture}.svg', 'options': options}
    if kind == 'ORDER':
        text, *words = rest
        return {'questionId': question_id, 'questionText': text, 'type': 'order',
                'words': words, 'correctAnswer': ' '.join(words)}
    if kind == 'PAIRS':
        text, *lines = rest
        pairs = [dict(zip(('left', 'right'), pair.split('=', 1))) for pair in lines]
        return {'questionId': question_id, 'questionText': text, 'type': 'match', 'pairs': pairs,
                'correctAnswer': ', '.join(f"{p['left']} → {p['right']}" for p in pairs)}
    text, answers = kind, rest
    assert len(answers) in (3, 4) and len(set(answers)) == len(answers), f'{question_id}: {line}'
    asked = {'questionId': question_id, 'questionText': text, 'correctAnswer': answers[0],
             'type': 'multiple-choice', 'options': shuffle(question_id, answers)}
    if english:
        en_text, *en_answers = english.split('|')
        assert len(en_answers) == len(answers), f'{question_id}: English does not match'
        asked['en'] = {'questionText': en_text, 'options': dict(zip(answers, en_answers))}
    return asked


def make_level(subject_id, number, module_number, module_name, spec):
    name, lines, quiz, exam = spec['name'], spec['lesson'], spec['quiz'], spec['exam']
    level_id = f'{subject_id}-level-{number}'
    tamil = subject_id.startswith('tamil')
    preschool = subject_id.endswith('-0')
    lesson = {'taskId': f'{level_id}-lesson', 'taskName': f'பாடம்: {name}' if tamil else f'Lesson: {name}',
              'type': 'lesson', 'content': ' '.join(lines), 'questions': []}
    if tamil:
        assert len(spec['english']) == len(lines), f'{level_id}: English does not match the Tamil'
        lesson['en'] = {'content': ' '.join(spec['english']), 'taskName': f"Lesson: {spec['title']}"}
    if 'checks' in spec:
        lesson['checks'] = [check(level_id, lines, c) for c in spec['checks']]
    tasks = [lesson]
    papers = [
        ('quiz', quiz, 'பயிற்சி வினாக்கள்' if tamil else 'Practice Quiz', 'நாம் கற்றதைப் பயிற்சி செய்வோம்!' if tamil else "Let's practice what we just learned!", 180),
        ('exam', exam, 'நிலை சவால்!' if tamil else 'Level Challenge!', 'நீங்கள் கற்றதைக் காட்டுங்கள்!' if tamil else 'Time to show what you know!', 300),
    ]
    for kind, asked, task_name, intro, seconds in papers:
        questions = [question(line.strip(), f'{level_id}-{kind}-q{i}')
                     for i, line in enumerate(asked.strip().splitlines(), 1)]
        if not preschool:
            assert len(questions) == 10, f'{level_id} {kind}: {len(questions)} questions'
        tasks.append({'taskId': f'{level_id}-{kind}', 'taskName': task_name, 'type': kind,
                      'timeLimit': seconds if preschool else 600, 'content': intro, 'questions': questions})
    level = {'levelId': level_id, 'levelName': name, 'moduleName': f'Module {module_number}: {module_name}',
             'isLocked': False, 'tasks': tasks}
    if tamil:
        level['moduleNameTa'] = f'தொகுதி {module_number}: {module_name}'
    return level


def main(path):
    loaded = importlib.util.spec_from_file_location('modules', path)
    data = importlib.util.module_from_spec(loaded)
    loaded.loader.exec_module(data)

    db = json.loads(DB.read_text(encoding='utf-8'))
    added = 0
    for subject_id, module_number, module_name, levels in data.MODULES:
        grade = next(g for g in db['grades'] if g['gradeId'] == f"grade-{subject_id.rsplit('-', 1)[1]}")
        subject = next((s for s in grade['subjects'] if s['subjectId'] == subject_id), None)
        if subject is None:
            subject = {'subjectId': subject_id, 'subjectName': data.NEW_SUBJECTS[subject_id], 'levels': []}
            grade['subjects'].insert(1 if subject_id.startswith('math') else len(grade['subjects']), subject)
        for spec in levels:
            if any(l['levelName'] == spec['name'] for l in subject['levels']):
                continue
            subject['levels'].append(make_level(subject_id, len(subject['levels']) + 1, module_number, module_name, spec))
            added += 1
    DB.write_text(json.dumps(db, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'{Path(path).name}: {added} levels added')


if __name__ == '__main__':
    main(sys.argv[1])
