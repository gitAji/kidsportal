// The built-in lessons, one class at a time. Pages in the browser use this
// instead of importing db.json, which would download every class at once.
const loaded = new Map();

// Resolves to the class, or null when there is no such class. Rejects when the
// lessons could not be fetched, so a page can offer to try again.
export function loadGrade(gradeId) {
  const number = String(gradeId ?? '').match(/\d+/)?.[0];
  if (number === undefined) return Promise.resolve(null);
  const id = `grade-${number}`;
  if (!loaded.has(id)) {
    const request = fetch(`/api/curriculum/${id}`).then((res) => {
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`Lessons for ${id} did not load (${res.status})`);
      return res.json();
    });
    request.catch(() => loaded.delete(id));
    loaded.set(id, request);
  }
  return loaded.get(id);
}

export function findSubject(grade, subjectId) {
  return grade?.subjects?.find((s) => s.subjectId === subjectId);
}
