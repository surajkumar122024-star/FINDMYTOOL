import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_URL, CONTACT_EMAIL } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use FindMyTool, an independent online tools directory.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 17, 2026"
      intro="These Terms & Conditions govern your use of FindMyTool (the Site), an independent directory of online tools run by Suraj Kumar. By using the Site you agree to these terms. If you do not agree, please do not use the Site."
      sections={[
        {
          heading: "What the Site is",
          paragraphs: [
            "FindMyTool provides information about third-party online tools to help people compare options. We do not own, operate or sell the tools we list, and we are not a party to any agreement between you and a tool\u2019s provider.",
          ],
        },
        {
          heading: "Use of the Site",
          paragraphs: ["You agree to use the Site only for lawful purposes. You must not:"],
          list: [
            "Attempt to disrupt, overload or gain unauthorised access to the Site or its systems.",
            "Copy the Site\u2019s content in bulk, scrape it or republish it as your own without permission.",
            "Use the Site to send spam, malware or misleading content.",
            "Interfere with advertising shown on the Site, including by clicking ads artificially or encouraging others to do so.",
          ],
        },
        {
          heading: "Content and accuracy",
          paragraphs: [
            "We work to keep listings accurate, but tool features, prices and policies change often and we cannot guarantee that information is complete or current. Always check the official website of a tool before signing up, paying or uploading data. Editor\u2019s scores and written opinions are personal views and not statements of fact.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "The original text, layout and code of the Site belong to FindMyTool unless stated otherwise. You may share links to our pages and quote short excerpts with credit.",
            "Tool names, trademarks and logos belong to their respective owners. They appear on the Site only to identify the tools being described, and their use does not imply endorsement by, or affiliation with, those owners.",
          ],
        },
        {
          heading: "Third-party links and services",
          paragraphs: [
            "The Site links to external websites and services we do not control. We are not responsible for their content, availability, security or privacy practices. Your use of any third-party tool is at your own risk and subject to that provider\u2019s own terms.",
          ],
        },
        {
          heading: "Advertising",
          paragraphs: [
            "The Site may display advertising, including ads served by Google AdSense. Ads are provided by third parties, and we do not control or endorse the products they promote. Ads do not influence which tools are listed or how they are described.",
          ],
        },
        {
          heading: "Suggestions and messages",
          paragraphs: [
            "If you send us a tool suggestion, correction or other feedback, you agree that we may use it to improve the Site without obligation or payment to you.",
          ],
        },
        {
          heading: "Disclaimer of warranties",
          paragraphs: [
            "The Site and its content are provided \u201Cas is\u201D and \u201Cas available\u201D without warranties of any kind, express or implied, including accuracy, fitness for a particular purpose and uninterrupted availability. See the Disclaimer page for more details.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            "To the fullest extent permitted by law, FindMyTool and its owner are not liable for any indirect, incidental or consequential loss, or for any loss of data, profit or business, arising from your use of the Site or of any third-party tool you find through it. Nothing in these terms limits liability that cannot be limited by law.",
          ],
        },
        {
          heading: "Changes and availability",
          paragraphs: [
            "We may change, suspend or remove any part of the Site, or update these terms, at any time. The date at the top shows the latest version. Continued use after a change means you accept the updated terms.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the laws that apply in the Site owner\u2019s place of residence, without regard to conflict-of-law rules. Mandatory consumer protection rules in your own country are not affected.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [`Questions about these terms can be sent to ${CONTACT_EMAIL}.`],
        },
      ]}
    />
  );
}
