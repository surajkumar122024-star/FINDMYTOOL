import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact FindMyTool",
  description: "Suggest a tool, report an error or get in touch with FindMyTool.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Contact</h1>
      <p className="mb-4 leading-relaxed">
        Email{" "}
        <a href="mailto:support@findmytool.com" className="text-indigo-600 underline">
          support@findmytool.com
        </a>{" "}
        to suggest a tool, report an error or ask about advertising.
      </p>
    </main>
  );
}
