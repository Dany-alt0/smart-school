"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PracticePage } from "../../components/PlatformPages";

function PracticeRoute() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "";
  return <PracticePage key={initialSubject} initialSubject={initialSubject} />;
}

export default function Page() {
  return <Suspense fallback={<main className="mx-auto max-w-5xl px-5 py-12 text-slate-600 sm:px-8">Preparing practice questions...</main>}><PracticeRoute /></Suspense>;
}
