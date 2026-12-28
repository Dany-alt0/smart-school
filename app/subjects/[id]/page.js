import { Suspense } from "react";
import { SubjectDetail } from "../../../components/PlatformPages";
import { subjects } from "../../../data/school";

export function generateStaticParams() {
  return subjects.map((subject) => ({ id: subject.id }));
}

async function SubjectPage({ params }) {
  const { id } = await params;
  return <SubjectDetail subjectId={id} />;
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-5xl px-5 py-12 text-slate-600 sm:px-8">Loading subject materials...</main>}>
      <SubjectPage params={params} />
    </Suspense>
  );
}
