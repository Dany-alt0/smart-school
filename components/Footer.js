import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p><span className="font-bold text-slate-800">Smart School</span> · Learn steadily. Go further.</p>
        <div className="flex gap-5">
          <Link href="/subjects" className="hover:text-emerald-800">Subjects</Link>
          <Link href="/practice" className="hover:text-emerald-800">Practice</Link>
          <Link href="/register" className="hover:text-emerald-800">Create account</Link>
        </div>
      </div>
    </footer>
  );
}
