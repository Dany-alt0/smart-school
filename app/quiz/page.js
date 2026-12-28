"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { QuizPage } from "../../components/PlatformPages";

function QuizRoute() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "";
  return <QuizPage key={initialSubject} initialSubject={initialSubject} />;
}

export default function Page() {
  return <Suspense fallback={<main className="mx-auto max-w-5xl px-5 py-12 text-slate-600 sm:px-8">Preparing your quiz...</main>}><QuizRoute /></Suspense>;
}
