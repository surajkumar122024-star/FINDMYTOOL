import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact FindMyTool",
  description: "Suggest a tool, report an error, ask about advertising or get in touch with FindMyTool.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

const EMAIL = CONTACT_EMAIL;

const topics = [
  {
    id: "suggest",
    title: "Suggest a tool",
    text: "Tell us the tool name, its website and what it is good for. Include why it deserves a place in the directory.",
    subject: "Tool suggestion",
  },
  {
    id: "correction",
    title: "Report an error",
    text: "Found a wrong price, broken link or outdated detail? Send the page address and what should change.",
    subject: "Correction",
  },
  {
    id: "business",
    title: "Advertising and partnerships",
    text: "For advertising or business questions. Note that listings and scores are not for sale.",
    subject: "Business enquiry",
  },
  {
    id: "privacy",
    title: "Privacy requests",
    text: "To ask about data we hold, or to request access or deletion, write to us with the email address involved.",
    subject: "Privacy request",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-slate-800 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Contact</h1>
      <p className="mt-5 leading-relaxed text-slate-600">
        The fastest way to reach us is email at{" "}
        <a href={`mailto:${EMAIL}`} className="font-semibold text-indigo-600 underline">
          {EMAIL}
        </a>
        . FindMyTool is run by one person, so replies can take a few days.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {topics.map((t) => (
          <section key={t.id} id={t.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">{t.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.text}</p>
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(`FindMyTool: ${t.subject}`)}`}
              className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:underline"
            >
              Email about this
            </a>
          </section>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-bold text-slate-900">Before you write</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
        <li>We cannot give personal support for the tools we list. Contact the tool&apos;s own support team for that.</li>
        <li>We do not remove honest criticism or change scores on request, but we do fix factual mistakes.</li>
        <li>Please do not send passwords, payment details or other sensitive information by email.</li>
      </ul>
    </main>
  );
}
