// Says in plain words what one recorded step did, from the line that ran and
// what changed. `before` is the last step seen in the same function.
export function explain(step, before, source, printed) {
    const line = (source[step.line - 1] || '').trim();
    const parts = [];
    const changes = Object.entries(step.vars).filter(([name, value]) => before?.vars[name] !== value);
    if (/^def\s/.test(line)) parts.push(`Python remembers the function ${line.slice(4).split('(')[0]}() to use later.`);
    else if (/^class\s/.test(line)) parts.push(`Python sets up the class ${line.slice(6).split(/[(:]/)[0]}.`);
    else if (/^(if|elif)\b/.test(line)) parts.push('Python checks whether this condition is true.');
    else if (/^else\b/.test(line)) parts.push('The condition was not true, so this part runs.');
    else if (/^(for|while)\b/.test(line)) parts.push('This is the top of the loop: go round again, or stop.');
    else if (/^return\b/.test(line)) parts.push('The function sends its answer back.');
    else if (/^import\b|^from\b/.test(line)) parts.push('Python loads a module of ready-made tools.');
    for (const [name, value] of changes.slice(0, 3)) {
        parts.push(before && name in before.vars ? `${name} changed from ${before.vars[name]} to ${value}.` : `${name} is now ${value}.`);
    }
    if (printed.trim()) parts.push(`It showed: ${printed.trim()}`);
    return parts.join(' ') || 'This line ran.';
}
