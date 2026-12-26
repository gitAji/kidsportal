// Runs a learner's Python off the main thread, so a loop that never ends can be
// stopped. With `trace` on it also records every step, for "Watch it run".
import { loadPyodide } from '/pyodide/pyodide.mjs';

const RUNNER = `
import contextlib, io, json, os, sys, tempfile, types

MAX_STEPS = 300
MAX_OUTPUT = 20000

class Console(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > MAX_OUTPUT:
            raise RuntimeError('This printed too much. Is there a loop that never ends?')
        return super().write(text)

def show(value):
    try:
        text = repr(value)
    except Exception:
        text = '...'
    if text.startswith('<') and ' object at ' in text:
        text = type(value).__name__ + ' object'
    return text if len(text) <= 60 else text[:57] + '...'

def variables(frame):
    found = {}
    for name, value in list(frame.f_locals.items()):
        if name.startswith('__') or name in ('self', 'input') or isinstance(value, (types.ModuleType, types.FunctionType, type)):
            continue
        found[name] = show(value)
        if len(found) == 12:
            break
    return found

def run(code, inputs_json, trace, quiet):
    answers = json.loads(inputs_json)
    out = Console()
    steps = []
    waiting = [None]
    count = [0]
    cut = [False]

    def ask(prompt=''):
        if not answers:
            raise EOFError('Your program asked for more typed answers. Add one more line to "Typed answers".')
        value = answers.pop(0)
        # Checking compares only what was printed, not how the question was asked.
        if not quiet:
            out.write(str(prompt) + value + '\\n')
        return value

    def close(frame):
        if waiting[0] is None:
            return
        step = waiting[0]
        waiting[0] = None
        name = frame.f_code.co_name
        # co_flags bit 2 marks a function; a class body has no brackets.
        step['scope'] = '' if name == '<module>' else name + ('()' if frame.f_code.co_flags & 2 else '')
        step['vars'] = variables(frame)
        step['out'] = len(out.getvalue())
        steps.append(step)

    def tracer(frame, event, arg):
        # Comprehensions and lambdas run as part of their own line.
        if frame.f_code.co_filename != '<student>' or (frame.f_code.co_name.startswith('<') and frame.f_code.co_name != '<module>'):
            return None
        if event == 'line':
            count[0] += 1
            if count[0] > 100000:
                raise RuntimeError('This ran for too long. Is there a loop that never ends?')
            close(frame)
            if len(steps) < MAX_STEPS:
                waiting[0] = {'line': frame.f_lineno}
            else:
                cut[0] = True
        elif event == 'return':
            close(frame)
        return tracer

    error = None
    last = None
    # Each run gets an empty folder, so files never carry over.
    os.chdir(tempfile.mkdtemp())
    try:
        program = compile(code, '<student>', 'exec')
        space = {'__name__': '__main__', 'input': ask}
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            if trace:
                sys.settrace(tracer)
            try:
                exec(program, space)
            finally:
                sys.settrace(None)
    except SystemExit:
        pass
    except SyntaxError as e:
        error = {'type': type(e).__name__, 'message': e.msg, 'line': e.lineno}
    except BaseException as e:
        tb = e.__traceback__
        while tb:
            if tb.tb_frame.f_code.co_filename == '<student>':
                last = tb.tb_lineno
            tb = tb.tb_next
        error = {'type': type(e).__name__, 'message': str(e), 'line': last}
    return json.dumps({'output': out.getvalue(), 'error': error, 'steps': steps, 'cut': cut[0]})
`;

const ready = loadPyodide({ indexURL: '/pyodide/' }).then((python) => {
    python.runPython(RUNNER);
    return python;
});

self.onmessage = async ({ data }) => {
    const { id, code, inputs, trace, quiet } = data;
    try {
        const python = await ready;
        self.postMessage({ id, started: true });
        const run = python.globals.get('run');
        const result = run(code, JSON.stringify(inputs), trace, quiet);
        run.destroy();
        self.postMessage({ id, result: JSON.parse(result) });
    } catch (error) {
        self.postMessage({ id, failed: String(error?.message || error) });
    }
};
