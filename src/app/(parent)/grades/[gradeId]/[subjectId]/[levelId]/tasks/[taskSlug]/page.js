import { redirect } from "next/navigation";

// Tasks are done in the learning zone, signed in as the child. This keeps old
// task URLs working by sending them to the level's task list.
export default async function TaskRedirectPage({ params }) {
  const { gradeId, subjectId, levelId } = await params;
  redirect(`/grades/${gradeId}/${subjectId}/${levelId}`);
}
