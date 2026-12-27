import Link from "next/link";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800 [overflow-wrap:anywhere] sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
      <p className="mt-6 leading-relaxed">{intro}</p>

      {sections.map((s, i) => (
        <section key={s.heading}>
          <h2 className="mb-3 mt-10 text-xl font-semibold text-slate-900">
            {i + 1}. {s.heading}
          </h2>
          {s.paragraphs?.map((p) => (
            <p key={p} className="mb-3 leading-relaxed">
              {p}
            </p>
          ))}
          {s.list && (
            <ul className="mb-3 list-disc space-y-1.5 pl-6 leading-relaxed">
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <p className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
        Questions? See the <Link href="/contact" className="text-indigo-600 underline">contact page</Link>. Related:{" "}
        <Link href="/privacy" className="text-indigo-600 underline">Privacy Policy</Link>,{" "}
        <Link href="/terms" className="text-indigo-600 underline">Terms &amp; Conditions</Link>,{" "}
        <Link href="/disclaimer" className="text-indigo-600 underline">Disclaimer</Link>.
      </p>
    </main>
  );
}
