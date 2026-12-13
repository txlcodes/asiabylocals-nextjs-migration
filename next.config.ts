import type { NextConfig } from 'next';
import { SLUG_REDIRECTS } from './lib/redirectedSlugs';
import { CITY_URL_MAP } from './lib/cityCountryMap';

const nextConfig: NextConfig = {
  // Keep all URLs identical — no trailing slashes added
  trailingSlash: false,

  // The Render build started failing with "Ran out of memory (used over
  // 8GB)" once the China+Malaysia authority-page content files landed -
  // dozens of large per-city content modules get pulled into every one of
  // Next's parallel static-generation workers, and that multiplies with
  // worker count. Capping workers to 1 makes generation serial instead of
  // parallel, trading build time for a flat, bounded memory footprint. This
  // is very likely why Malaysia and Singapore's earlier fixes never actually
  // went live either - not a billing or domain-binding issue, a build OOM
  // that silently failed every deploy since before this was diagnosed.
  experimental: {
    cpus: 1,
  },

  // Without this, Next streams metadata for on-demand pages (every /fr, /de,
  // /es, /it, /zh tour and guide) and the canonical tag lands in <body>, where
  // Google ignores it: "Duplicate without user-selected canonical" in GSC.
  // Matching every user agent keeps metadata in <head>.
  htmlLimitedBots: /.*/,

  images: {
    // Skip on-demand optimization in dev only — optimizing many remote images live
    // hangs `next dev`. Production keeps optimization (pre-cached at the edge).
    unoptimized: process.env.NODE_ENV === 'development',
    // Serve AVIF first (50% smaller), fall back to WebP — applies to all Next.js <Image> components
    formats: ['image/avif', 'image/webp'],
    // Tour photos never change once uploaded to Cloudinary, so cache each optimized
    // variant for a year instead of re-optimizing on the default 60s TTL. This is the
    // main lever that keeps image cost/latency flat as the catalogue grows.
    minimumCacheTTL: 31536000,
    // These must stay identical to the WIDTHS ladder in lib/cloudinaryLoader.ts.
    // Every stored width is a file on R2 and, while still on Cloudinary, a
    // billable transformation. A width that next/image asks for but the ladder
    // does not hold gets rounded up, so 1080 here would quietly serve the
    // 1600 file on every phone-sized gallery image.
    // 128 avatars, 384 card thumbnails, 640 cards and phones, 1600 heroes.
    deviceSizes: [640, 1600],
    imageSizes: [128, 384],
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      // Pre-resized WebP on Cloudflare R2, addressed by the Cloudinary
      // public_id. See lib/cloudinaryLoader.ts and NEXT_PUBLIC_IMAGE_HOST.
      { protocol: 'https', hostname: 'images.asiabylocals.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'www.asiabylocals.com' },
      { protocol: 'https', hostname: 'cdn.getyourguide.com' },
    ],
  },

  // Pass API URL to the client safely
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3001',
  },

  // 301 Redirects: Old slugs → New SEO-friendly slugs
  async redirects() {
    const slugRedirects = SLUG_REDIRECTS;

    // Redirects have to fire under /fr, /de and /es as well. Every source
    // below starts with a literal country segment, so a translated duplicate
    // such as /fr/india/agra/<old-slug> never matched: it stayed live with its
    // own canonical while the English original had 308'd away months earlier,
    // and Google filed the pair as duplicates. That is the bulk of the
    // translated URLs sitting in "Crawled - currently not indexed".
    //
    // An optional :lang? param reads better but breaks the destination: with
    // the param absent, "/:lang/india/agra/x" renders as "//india/agra/x".
    // Each rule is therefore emitted twice, plain and language-prefixed.
    type Rule = { source: string; destination: string; permanent: boolean };
    const inEveryLanguage = (rules: Rule[]): Rule[] =>
      rules.flatMap(r => [
        r,
        {
          ...r,
          source: `/:lang(fr|de|es|it|zh)${r.source}`,
          // /explore has no translated route, so those land on the English page.
          destination: r.destination.startsWith('/explore')
            ? r.destination
            : `/:lang${r.destination}`,
        },
      ]);

    // There is no translated home or cruises page, yet translated breadcrumbs
    // link to /fr, /de... and Google filed those as 404s. Kept outside
    // inEveryLanguage, which would add a second language prefix.
    const untranslatedPages: Rule[] = [
      { source: '/:lang(fr|de|es|it|zh)', destination: '/', permanent: true },
      { source: '/:lang(fr|de|es|it|zh)/cruises-and-yachts', destination: '/cruises-and-yachts', permanent: true },
    ];

    return untranslatedPages.concat(inEveryLanguage([
      // Retired page: send visitors and old links to the home page.
      { source: '/getyourguide-viator-alternative', destination: '/', permanent: true },
      // "Bali" is the island, not a city: its hub is the country page.
      { source: '/indonesia/bali', destination: '/indonesia', permanent: true },
      { source: '/bali', destination: '/indonesia', permanent: true },
      { source: '/bali/:path*', destination: '/indonesia/:path*', permanent: true },
      // Agra guide slugs once leaked under other cities' paths (GSC 404s since March).
      { source: '/:country(japan|thailand|sri-lanka|vietnam|uae|nepal|indonesia)/:city/:slug(taj-mahal-ticket-price-2026|taj-mahal-opening-time|is-taj-mahal-closed-on-friday|1-day-agra-itinerary|delhi-to-agra|places-to-visit-in-agra|things-to-do-in-agra|same-day-agra-tour-from-delhi|best-time-to-visit-agra|agra-travel-guide-2026)', destination: '/india/agra/:slug', permanent: true },
      // Deleted tours with no close replacement: send the visitor to the city page rather than a 404.
      { source: '/thailand/chiang-mai/:slug(huai-kaeo-waterfall-guided-tour|bua-tong-sticky-waterfall-adventure-tour)', destination: '/thailand/chiang-mai', permanent: true },
      { source: '/thailand/phuket/:slug(panak-island-guided-tour|phuket-kathu-food-tour)', destination: '/thailand/phuket', permanent: true },
      { source: '/thailand/bangkok/ancient-city-and-erawan-museum-entrance-tickets-entry-ticket', destination: '/thailand/bangkok', permanent: true },
      { source: '/india/agra/:slug(taj-mahal-tour-with-female-guide|female-guide-for-taj-mahal|taj-mahal-food-tour|agra-fort-guided-tour|heritage-walk-in-agra|taj-mahal-sunrise-secrets-with-a-professional-historian|taj-mahal-agra-sunrise-tour|undefined)', destination: '/india/agra', permanent: true },
      // 2026-10-31: trimmed the Agra question pages from 100 to the 50 strongest buyer-intent ones; the rest go to the hub.
      { source: '/india/agra/:slug(best-agra-tuk-tuk-tour|best-bharatpur-bird-sanctuary-tour-from-agra|best-ranthambore-tiger-safari-from-agra|best-taj-mahal-tour-with-hotel-pickup|best-akbars-tomb-sikandra-tour|best-taj-mahal-tour-with-mehtab-bagh|can-i-build-my-own-agra-itinerary-with-a-private-car|best-agra-to-varanasi-and-khajuraho-tour|is-the-mohabbat-the-taj-show-in-agra-worth-it|best-agra-shopping-tour-marble-inlay-workshop|best-agra-walking-tour|best-agra-elephant-sanctuary-tour|can-i-wear-a-saree-to-the-taj-mahal-tour|best-agra-cooking-class|best-taj-mahal-tour-with-chinese-speaking-guide|book-a-government-approved-guide-for-the-taj-mahal|best-taj-mahal-tour-from-rishikesh-or-haridwar|best-agra-tour-from-lucknow|best-day-trips-from-agra-beyond-the-taj|best-taj-mahal-tour-from-hyderabad-bangalore-or-goa-with-flights|best-7-day-india-tour-with-taj-mahal|best-golden-triangle-tour-with-amritsar|best-2-day-agra-tours-with-mathura-or-bharatpur|best-agra-evening-tour|best-taj-mahal-moonlight-tour|best-kannauj-perfume-tour-from-agra|best-agra-workshops-and-experiences|best-skip-the-line-taj-mahal-tour-from-delhi|best-offbeat-agra-tour|best-jaipur-to-delhi-via-taj-mahal-tour|best-agra-tour-in-winter-fog-season|best-agra-tour-in-summer-heat|best-agra-tour-in-monsoon-season|skip-the-line-vs-regular-taj-mahal-ticket-is-it-worth-it|agra-fort-or-fatehpur-sikri-which-to-visit|taj-mahal-or-agra-fort-which-first|best-agra-tour-for-older-travellers|best-agra-tour-for-solo-travellers|best-taj-mahal-tour-for-groups-of-friends-or-big-families|best-value-taj-mahal-tour-from-delhi|best-instant-booking-taj-mahal-tours|best-agra-sunrise-half-day-tour|best-taj-mahal-sunrise-tour-with-breakfast-from-delhi|best-mathura-vrindavan-day-tour-from-delhi-or-agra|is-a-private-fatehpur-sikri-tour-with-guide-worth-it|best-agra-three-unesco-sites-tour|best-taj-mahal-tour-by-high-speed-train-from-delhi|best-bharatpur-bird-sanctuary-tour-from-delhi-or-jaipur|best-taj-mahal-sunrise-and-fatehpur-sikri-day-tour|best-agra-fort-and-fatehpur-sikri-day-trip-from-agra)', destination: '/india/agra/agra-tours-by-question', permanent: true },
      // india-gate-private-tour removed from this list 2026-11-19: the slug
      // was reused by a new, unrelated, currently-approved tour (id 653, an
      // 8-day Golden Triangle & Rajasthan tour) after the original deleted
      // tour that this redirect was written for. This stale rule was 308ing
      // that live, approved, sitemap-submitted tour straight to the bare
      // city hub — found via the full-sitemap 404/redirect sweep. Verified
      // via GET /api/public/tours/by-slug/india-gate-private-tour (200,
      // approved) vs the other three slugs below (still genuinely gone,
      // confirmed 404 from the backend) before removing only this one.
      { source: '/india/delhi/:slug(india-gate-half-day-tour|india-gate-india-guided-tour|delhi-mahal-evening-tour|undefined)', destination: '/india/delhi', permanent: true },
      { source: '/india/jaipur/:slug(hawa-mahal-evening-tour|hawa-mahal-sightseeing-guided-tour)', destination: '/india/jaipur', permanent: true },
      // A non-Indian city under /india/ (Phuket guides were indexed at /india/phuket/*).
      ...Object.entries(CITY_URL_MAP)
        .filter(([slug, m]) => m.country !== 'india' && slug === m.city)
        .flatMap(([slug, m]) => [
          { source: `/india/${slug}`, destination: `/${m.country}/${slug}`, permanent: true },
          { source: `/india/${slug}/:path*`, destination: `/${m.country}/${slug}/:path*`, permanent: true },
        ]),
      // Country pages that never existed but were linked from an old homepage list.
      // Cambodia came OFF this list when it launched in September 2026 with 487
      // tours across Siem Reap and Phnom Penh - leaving it here 308s the whole
      // country to /explore, including every tour, guide and itinerary page.
      // Malaysia (830 tours), Singapore (318 tours), China (1,628 tours),
      // Hong Kong (197 tours), Philippines (677 tours, Manila+Cebu) and
      // Taiwan (157 tours, Taipei) launched 2026-10-03 through 2026-10-12
      // and came off this list the same way each time - every one of their
      // live tour pages was 308-redirecting to /explore until this line was
      // caught. Hong Kong and Philippines were BOTH still sitting here well
      // after launch, caught only when this comment was next revisited -
      // grep this file for the launched country's slug before assuming a
      // launch is live. Make this the LAST step of every country launch,
      // not an afterthought.
      // South Korea (570 tours, Seoul+Busan) launched 2026-10-13 and came off
      // this list the same way. Myanmar stays here deliberately - the only
      // GYG listing for it turned out to be 100% Thailand Chiang Rai/Chiang
      // Mai border-region content with zero genuine Myanmar tours, so it has
      // nothing to launch.
      { source: '/:c(macau|myanmar)', destination: '/explore', permanent: true },
      { source: '/:c(macau|myanmar)/:path*', destination: '/explore', permanent: true },
      // City hubs with no supply (GSC held 25 of them as noindex for months). Send them to
      // the live country page until they get tours; delete the line when a city launches.
      { source: '/india/:c(bangalore|leh-ladakh|mysore)', destination: '/india', permanent: true },
      { source: '/thailand/:c(ko-lanta|hua-hin|ayutthaya|ko-samui)', destination: '/thailand', permanent: true },
      { source: '/indonesia/yogyakarta', destination: '/indonesia', permanent: true },
      // Lumbini came OFF this list 2026-10-13 when Nepal's relaunch gave it 20
      // live tours - leaving it here would have 308'd every one of them to
      // /nepal, the exact bug that hit China/Malaysia/Singapore/Hong Kong/
      // Philippines/Taiwan/South Korea's launches this same session.
      { source: '/nepal/:c(chitwan)', destination: '/nepal', permanent: true },
      ...Object.entries(slugRedirects).map(([oldSlug, newSlug]) => ({
        source: `/:country/:city/${oldSlug}`,
        destination: `/:country/:city/${newSlug}`,
        permanent: true,
      })),
    ]));
  },

  // Headers for SEO & security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // HTTPS only, this host only (no includeSubDomains, no preload).
          { key: 'Strict-Transport-Security', value: 'max-age=15552000' },
        ],
      },
      {
        // Static art (logo, hero banners, city photos) is versioned by filename,
        // so it can be cached immutably instead of revalidated on every page view.
        source: '/:path*.(webp|avif|png|jpg|jpeg|svg|ico)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
