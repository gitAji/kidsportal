import db from '../../../data/db.json';

// The built-in lessons for one class, so a child's device downloads only the
// class it is showing. Written out at build time and served as plain files.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return db.grades.map(({ gradeId }) => ({ gradeId }));
}

export async function GET(_request, { params }) {
  const { gradeId } = await params;
  const grade = db.grades.find((g) => g.gradeId === gradeId);
  return grade ? Response.json(grade) : new Response('Not found', { status: 404 });
}
