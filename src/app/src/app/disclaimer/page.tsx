import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_ACTION, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Disclaimer about the accuracy of information, editorial opinions, advertising and third-party tools listed on FindMyTool.",
  alternates: { canonical: `${SITE_URL}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      updated="December 17, 2026"
      intro="FindMyTool is an independent directory that describes third-party online tools. Please read this disclaimer so you know what to expect from the information on the Site."
      sections={[
        {
          heading: "General information only",
          paragraphs: [
            "Content on FindMyTool is provided for general information. It is not legal, financial, security or professional advice. We try to keep listings accurate, but we make no promise that they are complete, current or error-free.",
          ],
        },
        {
          heading: "Prices, plans and features change",
          paragraphs: [
            "Vendors change prices, free limits and features without notice. Labels such as Free, Paid or Free / Paid are a snapshot taken when a listing was written. Always confirm current details on the tool\u2019s official website before you sign up or pay.",
          ],
        },
        {
          heading: "Editorial opinions and how listings are written",
          paragraphs: [
            "Pros, cons, best-for notes and the editor’s rating (out of 5) are editorial opinions based on public information. They are not test results and not an average of user votes. Some text is drafted with the help of AI writing tools, so errors are possible. Read the methodology page to see how listings are researched, and confirm important details on the official website.",
          ],
        },
        {
          heading: "No affiliation or endorsement",
          paragraphs: [
            "FindMyTool is not owned by, sponsored by or affiliated with the tools it lists, unless a page clearly says so. All product names, trademarks and logos are the property of their owners and are used only to identify the tools discussed. Listing a tool is not an endorsement, and leaving a tool out is not a criticism.",
          ],
        },
        {
          heading: "Advertising and compensation",
          paragraphs: [
            "The Site may show advertising, including Google AdSense. Ads are served by third parties and do not decide which tools are listed or how they are described. At the time of writing, tool pages do not contain paid placements or affiliate links. If that changes, those links will be clearly marked and this page will be updated.",
          ],
        },
        {
          heading: "Using third-party tools at your own risk",
          paragraphs: [
            "Tools on this Site are run by other companies. Before using one, read its terms and privacy policy. Be careful when uploading files or sharing personal, financial or confidential information to any online service. We are not responsible for data loss, security incidents, charges or other problems that result from using a third-party tool.",
          ],
        },
        {
          heading: "External links",
          paragraphs: [
            "Links to other sites are provided for convenience. We do not control those sites and are not responsible for their content or availability.",
          ],
        },
        {
          heading: "Corrections",
          paragraphs: [
            `If you spot an error, an outdated price or a broken link, or you are a tool owner who wants a factual correction, ${CONTACT_ACTION}. We review such requests and fix factual mistakes, but we do not remove honest criticism or change scores on request.`,
          ],
        },
      ]}
    />
  );
}
