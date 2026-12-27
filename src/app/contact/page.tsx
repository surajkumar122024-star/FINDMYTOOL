import type { Metadata } from "next";
import { CONTACT_EMAIL, HAS_CONTACT_EMAIL, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact FindMyTool",
  description: "Suggest a tool, report an error or get in touch with FindMyTool.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

const topics = [
  {
    id: "suggest",
    title: "Suggest a tool",
    text: "Include the tool name, its official website and what it is good for.",
    subject: "Tool suggestion",
  },
  {
    id: "correction",
    title: "Report an error",
    text: "Send the page address and what should change, for example a wrong price or a broken link.",
    subject: "Correction",
  },
  {
    id: "business",
    title: "Advertising and partnerships",
    text: "For business questions. Listings and ratings are not for sale, and tools cannot pay to change what we write.",
    subject: "Business enquiry",
  },
  {
    id: "privacy",
    title: "Privacy requests",
    text: "To ask about data we hold, or to request access or deletion, include the email address involved.",
    subject: "Privacy request",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Contact</h1>

      {HAS_CONTACT_EMAIL ? (
        <p className="mt-5 leading-relaxed text-slate-600">
          The best way to reach us is email at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-indigo-600 underline">
            {CONTACT_EMAIL}
          </a>
          . Replies can take a few days.
        </p>
      ) : (
        <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          A public contact address is being set up for this site. Until it is published, the topics below show what to
          include when you write.
        </p>
      )}

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {topics.map((t) => (
          <section key={t.id} id={t.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">{t.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.text}</p>
            {HAS_CONTACT_EMAIL && (
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`FindMyTool: ${t.subject}`)}`}
                className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:underline"
              >
                Email about this
              </a>
            )}
          </section>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-bold text-slate-900">Before you write</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
        <li>We cannot give personal support for the tools we list. Contact the tool&apos;s own support team for that.</li>
        <li>We fix factual mistakes, but we do not remove fair criticism at a vendor&apos;s request.</li>
        <li>Please do not send passwords, payment details or other sensitive information by email.</li>
      </ul>
    </main>
  );
}
