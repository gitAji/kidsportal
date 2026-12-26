// Talks to public/py-worker.mjs. Python is downloaded on the first run only.
// A program still going after the time limit is stopped by ending the worker.
const RUN_LIMIT = 8000;
const LOAD_LIMIT = 90000;

let worker = null;
let next = 0;
let queue = Promise.resolve();

function stop() {
    worker?.terminate();
    worker = null;
}

function send(code, inputs, trace, quiet) {
    return new Promise((resolve) => {
        const id = ++next;
        worker ||= new Worker('/py-worker.mjs', { type: 'module' });
        const finish = (result) => {
            clearTimeout(timer);
            worker?.removeEventListener('message', onMessage);
            worker?.removeEventListener('error', onError);
            resolve(result);
        };
        const fail = (message) => {
            finish({ output: '', steps: [], error: { type: '', message, line: null } });
            stop();
        };
        const onError = () => fail('Python could not start. Check your internet and try again.');
        let started = false;
        const onMessage = ({ data }) => {
            if (data.id !== id) return;
            if (data.started) {
                started = true;
                clearTimeout(timer);
                timer = setTimeout(() => fail('Stopped: this ran for too long. Is there a loop that never ends?'), RUN_LIMIT);
            } else if (data.failed) {
                if (started) fail('Python had to stop. Does a function keep calling itself with no way out?');
                else onError();
            }
            else finish(data.result);
        };
        let timer = setTimeout(onError, LOAD_LIMIT);
        worker.addEventListener('message', onMessage);
        worker.addEventListener('error', onError);
        worker.postMessage({ id, code, inputs, trace, quiet });
    });
}

/** Resolves to { output, error, steps, cut }. Runs one program at a time. */
export function runPython(code, { inputs = [], trace = false, quiet = false } = {}) {
    // The inputs are copied: Python takes them off the list as it reads them.
    const result = queue.then(() => send(code, [...inputs], trace, quiet));
    queue = result;
    return result;
}
