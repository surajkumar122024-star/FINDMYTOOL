# AdSense setup (FindMyTool)

Nothing in the code loads ads until you configure it. This keeps the site clean during review.

## Already in place
- `public/ads.txt` contains the publisher line you already had.
- `google-adsense-account` meta tag and Search Console verification are kept unchanged in `src/app/layout.tsx`.
- `<AdSlot />` (src/components/AdSlot.tsx) renders nothing unless configured.

## After AdSense approves the site
1. In Vercel, open Project -> Settings -> Environment Variables and add:
   - `NEXT_PUBLIC_ADSENSE_CLIENT` = your publisher id (format `ca-pub-XXXXXXXXXXXXXXXX`, from your AdSense account)
   - `NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE` = the ad unit (slot) id you create in AdSense
2. Redeploy. The AdSense script loads and the slots on tool and category pages start showing ads.
3. Rules to keep: no ads on top of content, no more than the slots already placed, never click your own ads.

## Consent (EEA/UK visitors)
Use AdSense -> Privacy & messaging to create Google's consent message. The site does not include its own consent banner.
