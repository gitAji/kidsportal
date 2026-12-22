// Spreadsheet programs run cells that start with = + - @ as formulas, and much
// of this data is typed by the public, so those are prefixed with a quote.
const cell = (value) => {
    let text = value === null || value === undefined ? '' : String(value);
    if (/^[=+\-@\t\r]/.test(text) && Number.isNaN(Number(text))) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
};

export function toCsv(headers, rows) {
    return [headers, ...rows].map((row) => row.map(cell).join(',')).join('\r\n');
}

export function downloadCsv(filename, headers, rows) {
    // The leading BOM makes Excel read non-English names correctly.
    const blob = new Blob(['\uFEFF', toCsv(headers, rows)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}
