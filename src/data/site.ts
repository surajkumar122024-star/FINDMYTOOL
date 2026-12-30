// Single place for site-wide facts. Edit here and every page updates.
export const SITE_NAME = "FindMyTool";
export const SITE_URL = "https://findmytool-eight.vercel.app"; // change when you add a custom domain
export const OWNER_NAME = "Suraj Kumar";

// Public contact email, shown on the Contact page, footer and legal pages.
// You can override it without a code change by setting NEXT_PUBLIC_CONTACT_EMAIL in Vercel.
const DEFAULT_CONTACT_EMAIL = "qrcodexcontact@gmail.com";
export const CONTACT_EMAIL: string = process.env.NEXT_PUBLIC_CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL;
export const HAS_CONTACT_EMAIL = CONTACT_EMAIL.length > 0;
// Reusable sentence fragment: "email x@y.com" or "use the contact page".
export const CONTACT_ACTION = HAS_CONTACT_EMAIL ? `email ${CONTACT_EMAIL}` : "use the contact page";

// AdSense is only loaded when these environment variables are set in Vercel.
// See docs/ADSENSE.md. Nothing is hardcoded here on purpose.
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT; // e.g. ca-pub-XXXXXXXXXXXXXXXX
