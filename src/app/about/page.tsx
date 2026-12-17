import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About FindMyTool",
  description: "What FindMyTool is, how tools are chosen and how the site is funded.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">About FindMyTool</h1>
      <p className="mb-4 leading-relaxed">
        FindMyTool is a small directory of online tools for writing, design, coding, video, audio, SEO and productivity.
        Each listing has its own page with an overview, who it suits, pros, cons and alternatives, so you can compare
        options before visiting the tool&apos;s own site.
      </p>
      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">How tools are chosen</h2>
      <p className="mb-4 leading-relaxed">
        The directory is written and edited by one person, Suraj Kumar. Listings are based on the official site and,
        where a free plan exists, on trying the product. The directory is small today and grows as new listings are
        written and checked.
      </p>
      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Pricing labels and scores</h2>
      <p className="mb-4 leading-relaxed">
        Free, Paid and Free / Paid labels are a snapshot, since vendors change plans often. Scores are the
        editor&apos;s own opinion, not a vote by users. Always confirm details on the official site.
      </p>
      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">How the site is funded</h2>
      <p className="mb-4 leading-relaxed">
        The site may show advertising, including Google AdSense. Ads do not decide which tools are listed or what is
        written about them. See the <a href="/privacy" className="text-indigo-600 underline">privacy policy</a> for details.
      </p>
      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Suggest a tool or report a mistake</h2>
      <p className="leading-relaxed">
        Use the <a href="/contact" className="text-indigo-600 underline">contact page</a>.
      </p>
    </main>
  );
}
