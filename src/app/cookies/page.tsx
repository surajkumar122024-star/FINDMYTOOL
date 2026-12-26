import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE_URL, CONTACT_EMAIL } from "@/data/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "What cookies FindMyTool and its advertising partners may use, and how you can control them.",
  alternates: { canonical: `${SITE_URL}/cookies` },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="December 26, 2026"
      intro="This Cookie Policy explains how cookies and similar technologies may be used on FindMyTool (the Site) and how you can control them. It should be read together with the Privacy Policy."
      sections={[
        {
          heading: "What cookies are",
          paragraphs: [
            "Cookies are small text files that a website or a third-party service stores on your device. They can remember settings, help measure traffic and, in the case of advertising, help show ads that are relevant to you. Similar technologies include local storage, pixels and device identifiers.",
          ],
        },
        {
          heading: "Essential cookies",
          paragraphs: [
            "The Site does not require you to create an account and does not currently set its own cookies to remember logins or preferences. Your hosting provider and your browser may use technical data needed to deliver pages securely.",
          ],
        },
        {
          heading: "Analytics cookies",
          paragraphs: [
            "At the time of writing, the Site does not run its own analytics software. We may look at aggregate search performance data in Google Search Console, which is based on Google Search and not on cookies from this Site. If analytics tools are added later, this policy will be updated.",
          ],
        },
        {
          heading: "Advertising cookies",
          paragraphs: [
            "The Site may display ads from Google AdSense. When ads are active, Google and its advertising partners may use cookies and similar technologies to serve and measure ads, limit how often you see an ad and, where permitted, personalise ads based on your visits to this and other sites. We do not control these cookies and do not receive your personal data from them.",
            "Google explains how it uses data from partner sites at policies.google.com/technologies/partner-sites.",
          ],
        },
        {
          heading: "Third-party cookies and requests",
          list: [
            "Google AdSense and its partners, as described above, when ads are shown.",
            "Tool logos are loaded from Google\u2019s favicon service. Loading an image sends a normal web request to Google, which may include your IP address and browser details.",
            "Links to tool websites take you to third-party sites that have their own cookie practices.",
          ],
        },
        {
          heading: "Your choices and controls",
          list: [
            "Browser settings: you can block or delete cookies in your browser. Blocking all cookies may affect how some sites work.",
            "Personalised ads: manage them at adssettings.google.com, or opt out of many ad networks at aboutads.info, optout.networkadvertising.org or youronlinechoices.eu.",
            "Consent: where the law requires consent for advertising cookies (for example in the European Economic Area and the United Kingdom), a consent message may be shown, and you can change your choice when it is offered.",
            "Private browsing and ad blockers can also limit cookies.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this policy when the Site or the services it uses change. The date at the top shows the latest version.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [`Questions about cookies can be sent to ${CONTACT_EMAIL}.`],
        },
      ]}
    />
  );
}
