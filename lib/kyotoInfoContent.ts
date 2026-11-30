// Kyoto authority pages (2026-08). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getKyotoInfoContent() -> getCityInfoContent().
import type { CityInfoData } from './cityInfoContent';

const K_CLASSIC = {
  slug: 'kyoto-classic-guided-tour',
  title: 'KYOTO Classic Tour',
  description: 'A top-rated Kyoto experience, bookable directly through AsiaByLocals.',
  price: 'From USD 290',
  duration: '7 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497411/asiabylocals/tours/kyoto-kyoto-classic-tour/img0.jpg',
};

const K_MORNING = {
  slug: 'kyoto-morning-tour',
  title: 'Early Morning in Kyoto',
  description: 'A top-rated Kyoto experience, bookable directly through AsiaByLocals.',
  price: 'From USD 326',
  duration: '4 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497407/asiabylocals/tours/kyoto-early-morning-in-kyoto/img0.jpg',
};

const K_FOLIAGE = {
  slug: 'kyoto-foliage-guided-tour',
  title: "Kyoto's Autumn Poem: A Fall Foliage Tour",
  description: 'A top-rated Kyoto experience, bookable directly through AsiaByLocals.',
  price: 'From USD 260',
  duration: '4 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497413/asiabylocals/tours/kyoto-kyoto-s-autumn-poem-a-fall-foliage-tour/img0.webp',
};

const K_NIGHT = {
  slug: 'kyoto-night-evening-tour',
  title: 'Kyoto Magical Night English Tour: Gion & Fushimi Inari',
  description: 'A top-rated Kyoto experience, bookable directly through AsiaByLocals.',
  price: 'From USD 38',
  duration: 'Full day',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497353/asiabylocals/tours/kyoto-kyoto-magical-night-english-tour-gion-fushimi-inari/img0.jpg',
};

const K_BIKE = {
  slug: 'kyoto-bike-tour',
  title: 'Kyoto Bike Tour',
  description: 'A top-rated Kyoto experience, bookable directly through AsiaByLocals.',
  price: 'From USD 114',
  duration: '3.5 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497446/asiabylocals/tours/kyoto-kyoto-bike-tour/img0.jpg',
};

const K_NISHIKI = {
  slug: 'kyoto-food-tour',
  title: 'Kyoto: Nishiki Market and Depachika Food Tour',
  description: 'A top-rated Kyoto experience, bookable directly through AsiaByLocals.',
  price: 'From USD 49',
  duration: '2 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497333/asiabylocals/tours/kyoto-kyoto-nishiki-market-and-depachika-food-tour/img0.jpg',
};

const K_FOOD = {
  slug: 'kyoto-food-food-tour',
  title: 'Kyoto Food Tour',
  description: 'A top-rated Kyoto experience, bookable directly through AsiaByLocals.',
  price: 'From USD 452',
  duration: '3 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497394/asiabylocals/tours/kyoto-kyoto-food-tour/img0.webp',
};

const K_EVENING = {
  slug: 'kyoto-evening-evening-tour',
  title: "Evening Food Tour of Kyoto's Pontocho & Gion Shirakawa",
  description: 'A top-rated Kyoto experience, bookable directly through AsiaByLocals.',
  price: 'From USD 246',
  duration: '3 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497447/asiabylocals/tours/kyoto-evening-food-tour-of-kyoto-s-pontocho-gion-shirakawa/img0.jpg',
};


const TOUR_CARD_UJI_TEA = {
    slug: 'uji-tea-museum-and-matcha-grinding-experience',
    title: "Grind Your Own Matcha in Uji",
    description: 'Tea museum entry plus stone-mill matcha grinding, and you drink what you make.',
    price: 'From $28',
    duration: '1 hour',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788733889/asiabylocals/tours/uji-tea-museum-and-matcha-grinding-experience/img0.jpg',
};


const TOUR_CARD_NINJA_KYOTO = {
    slug: 'kyoto-kid-friendly-ninja-class-museum',
    title: "Family Ninja Class in Kyoto",
    description: 'Costumes, stealth training, a blowgun and throwing stars, with museum entry included.',
    price: 'From $74',
    duration: '2 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788733961/asiabylocals/tours/kyoto-kid-friendly-ninja-class-museum/img0.jpg',
};


const TOUR_CARD_KYOTO_BAR = {
    slug: 'kyoto-kawaramachi-izakaya-and-bar-crawl',
    title: "Kawaramachi Bar Crawl with a Local",
    description: "Three hours through Kyoto's izakaya lanes with someone who can read the menu.",
    price: 'From $46',
    duration: '3 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788728723/asiabylocals/tours/kyoto-kawaramachi-izakaya-and-bar-crawl/img0.jpg',
};


const TOUR_CARD_KNIFE = {
    slug: 'kyoto-blacksmith-knife-making-workshop',
    title: "Forge a Japanese Kitchen Knife in Kyoto",
    description: 'Three hours at a working forge north of the city, with the blade boxed to take home.',
    price: 'From $184',
    duration: '3 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788733820/asiabylocals/tours/kyoto-blacksmith-knife-making-workshop/img0.jpg',
};

export function getKyotoInfoContent(slug: string): CityInfoData | null {
    switch (slug) {
        case "best-time-to-visit-kyoto":
            return {
        title: "Best Time to Visit Kyoto: A Season-by-Season Guide to Weather, Cherry Blossoms & Autumn Colors",
        seoTitle: "Best Time to Visit Kyoto | Weather & Season Guide",
        description: "Plan your Kyoto trip around real JMA climate data, historical cherry blossom timing, and peak autumn foliage weeks - plus the exact weeks to avoid.",
        fastFacts: [
          {
            icon: "Thermometer",
            label: "Hottest month",
            value: "August, ~34°C avg high",
          },
          {
            icon: "Snowflake",
            label: "Coldest month",
            value: "January, ~1.5°C avg low",
          },
          {
            icon: "Flower2",
            label: "Cherry blossom peak",
            value: "Late March - early April",
          },
          {
            icon: "Leaf",
            label: "Autumn foliage peak",
            value: "Mid-late November",
          },
        ],
        sections: [
          {
            title: "Why Kyoto's Weather Is More Extreme Than Tokyo's",
            icon: "MapPin",
            content: "Kyoto sits in a basin, ringed by mountains on three sides, and this geography is the single biggest reason its climate feels harsher than Tokyo's despite being further south. The surrounding hills trap heat and humidity in summer and trap cold air in winter, so Kyoto reliably runs hotter in summer and colder in winter than Tokyo, even though the two cities are at similar latitudes. Locals openly joke that Kyoto has the worst weather of any major Japanese city for exactly this reason.\n\nIn practice this means: expect Kyoto's July-August humidity to feel noticeably heavier than Tokyo's, expect winter mornings (especially January) to carry a damp, penetrating cold, and expect very little snow accumulation in the city center itself - but light dustings on temple roofs do happen a few times most winters. If you're comparing a Tokyo-then-Kyoto itinerary, pack for a wider temperature swing than you would for Tokyo alone.",
          },
          {
            title: "Kyoto Weather Month by Month",
            icon: "Cloud",
            content: "Based on Japan Meteorological Agency climate normals for the Kyoto observation station, here is what to expect (average high / average low / approximate monthly rainfall):\n\nWinter (Dec-Feb): ~9-12°C highs, ~1-4°C lows, drier than summer but damp and raw. Least crowded season; illuminated temple gardens run in December.\n\nSpring (Mar-May): Temperatures climb quickly from ~14°C highs in March to ~24°C by May. March and April carry moderate rain; this is cherry blossom season, and the single busiest tourist window of the year.\n\nSummer (Jun-Aug): June is the rainy season (tsuyu), with the heaviest monthly rainfall of the year - often 200mm+. July and August are hot and humid, with highs regularly hitting 33-35°C and overnight lows staying near 24°C, giving little relief.\n\nAutumn (Sep-Nov): September stays warm and can bring typhoon-related rain; October and November cool rapidly and offer the year's most comfortable, driest sightseeing conditions, culminating in peak foliage.",
          },
          {
            title: "Cherry Blossom Season in Kyoto",
            icon: "Flower2",
            content: "Kyoto's someiyoshino cherry trees historically reach first bloom around March 26-29 and full bloom around April 1-5, based on multi-decade JMA averages - typically a few days to about a week later than Tokyo. Actual dates shift year to year with spring temperatures, so treat any single-year forecast as provisional until the Japan Weather Association's rolling forecasts are issued and revised as the season approaches.\n\nPeak viewing (mankai) typically lasts only 4-7 days before petals begin falling, though the following 'sakura snow' period along the Philosopher's Path and Kamo River is its own draw. Key spots: Maruyama Park and Gion-Shirakawa for evening illuminations, the Philosopher's Path for a quieter canal-side walk, and Arashiyama for blossoms framed against the bamboo grove and river.\n\nBook accommodation 3-6 months ahead for the last week of March through the first week of April - hotel rates in Kyoto during peak bloom are among the highest of the year.",
          },
          {
            title: "Autumn Koyo (Fall Foliage) Season",
            icon: "Leaf",
            content: "Kyoto's fall foliage (koyo) is widely considered on par with, or better than, its cherry blossoms for photography, thanks to the way maple reds pair with temple architecture. Peak color typically runs from mid-to-late November, with many of the most famous gardens - Tofuku-ji, Eikando, Kiyomizu-dera, and the Arashiyama hillsides - often holding vivid color into early December.\n\nAs with cherry blossoms, the exact peak shifts with autumn temperatures, so treat 'mid-to-late November' as a reliable planning anchor rather than a fixed date. Late-October color starts in the higher elevations around Kyoto (Kurama, Takao) before working down into the city center through November.\n\nNight illuminations at temples like Kodai-ji and Eikando during peak koyo draw crowds comparable to peak sakura season - arrive at temple gates before opening if you want photos without crowds in frame.",
          },
          {
            title: "Weeks to Avoid (or Plan Around)",
            icon: "Calendar",
            content: "Three windows turn Kyoto from busy into genuinely difficult to navigate:\n\nGolden Week (April 29 - May 5): A cluster of four national holidays means most of Japan travels domestically at once. Expect standing-room-only buses and inflated hotel rates.\n\nObon (mid-August, typically around August 13-16): A major holiday for family visits. Combined with peak summer heat, this week brings crowded trains and the famous Gozan no Okuribi bonfire ceremony (August 16), which draws huge crowds to viewing spots.\n\nNew Year (roughly December 29 - January 3): Many shops and restaurants close for several days; major shrines like Fushimi Inari and Yasaka become extremely crowded with hatsumode (first shrine visit) crowds, especially January 1-3.\n\nIf your dates are flexible, shoulder weeks just before or after these windows often deliver 80% of the appeal with a fraction of the crowds.\n\nOnce your dates are set, our [3-day Kyoto itinerary](/japan/kyoto/kyoto-3-day-itinerary) maps the sights day by day, and the [getting around Kyoto guide](/japan/kyoto/getting-around-kyoto) covers the buses and IC cards you'll rely on once you land.",
            tourCard: {
              slug: "kyoto-best-guided-tour",
              title: "Best of Kyoto Day Tour",
              description: "A full-day small-group tour hitting Kyoto's headline sites in one outing.",
              price: "From USD 202.80",
              duration: "9.5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497351/asiabylocals/tours/kyoto-best-of-kyoto-day-tour/img0.jpg",
            },
          },
        ],
        faqs: [
          {
            q: "What is the single best month to visit Kyoto?",
            a: "November is often cited as the best all-round month: comfortable temperatures, low rainfall, and peak autumn foliage in the second half of the month. Early-to-mid April (post-peak-bloom, pre-Golden-Week) is a close second for spring.",
          },
          {
            q: "Is Kyoto colder than Tokyo in winter?",
            a: "Yes. Kyoto's basin geography traps cold air, and its winter lows are typically a few degrees colder and feel damper than Tokyo's, despite Kyoto being at a similar or slightly lower latitude.",
          },
          {
            q: "How hot does Kyoto get in summer?",
            a: "Kyoto is regularly among the hottest cities in mainland Japan during July and August, with average highs commonly reaching the low-to-mid 30s°C and high humidity that makes it feel hotter than the number suggests.",
          },
          {
            q: "When exactly do the cherry blossoms bloom in Kyoto?",
            a: "Historically, first bloom lands around late March and full bloom about a week later, typically a few days to a week behind Tokyo. Exact dates vary by year, so check the current year's forecast closer to your travel dates.",
          },
          {
            q: "Is rainy season (tsuyu) in June a reason to avoid Kyoto?",
            a: "It's Kyoto's wettest month, but not necessarily a dealbreaker - rain tends to come in bursts, temples are far less crowded, and moss gardens are famously at their best right after rain. Pack a compact umbrella and it's a workable window.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "What is the single best month to visit Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "November is often cited as the best all-round month: comfortable temperatures, low rainfall, and peak autumn foliage in the second half of the month. Early-to-mid April (post-peak-bloom, pre-Golden-Week) is a close second for spring."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is Kyoto colder than Tokyo in winter?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes. Kyoto's basin geography traps cold air, and its winter lows are typically a few degrees colder and feel damper than Tokyo's, despite Kyoto being at a similar or slightly lower latitude."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How hot does Kyoto get in summer?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Kyoto is regularly among the hottest cities in mainland Japan during July and August, with average highs commonly reaching the low-to-mid 30s°C and high humidity that makes it feel hotter than the number suggests."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "When exactly do the cherry blossoms bloom in Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Historically, first bloom lands around late March and full bloom about a week later, typically a few days to a week behind Tokyo. Exact dates vary by year, so check the current year's forecast closer to your travel dates."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is rainy season (tsuyu) in June a reason to avoid Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "It's Kyoto's wettest month, but not necessarily a dealbreaker - rain tends to come in bursts, temples are far less crowded, and moss gardens are famously at their best right after rain. Pack a compact umbrella and it's a workable window."
                                                  }
                                        }
                              ]
                    }
          ]
},
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497351/asiabylocals/tours/kyoto-best-of-kyoto-day-tour/img0.jpg",
      };

        case "getting-around-kyoto":
            return {
        title: "Getting Around Kyoto: Buses, Subway, IC Cards & Taxis Explained",
        seoTitle: "Getting Around Kyoto: Bus, Subway & IC Card Guide",
        description: "A practical guide to Kyoto's city bus network, limited subway lines, ICOCA/Suica IC cards, day passes, taxis, and the best way to reach Arashiyama, Fushimi Inari and Higashiyama.",
        fastFacts: [
          {
            icon: "Bus",
            label: "Primary transit mode",
            value: "Kyoto City Bus network",
          },
          {
            icon: "Train",
            label: "Subway lines",
            value: "2 lines: Karasuma & Tozai",
          },
          {
            icon: "CreditCard",
            label: "IC cards accepted",
            value: "ICOCA, Suica & other nationwide IC cards",
          },
          {
            icon: "MapPin",
            label: "Fushimi Inari access",
            value: "JR Nara Line, 2 stops / ~5 min from Kyoto Station",
          },
        ],
        sections: [
          {
            title: "Bus vs Subway: Why Buses Do the Heavy Lifting in Kyoto",
            icon: "Bus",
            content: "Unlike Tokyo or Osaka, Kyoto never built out an extensive subway network - historic preservation concerns and the shallow, temple-dense street grid limited underground construction. The result is just two subway lines: the north-south Karasuma Line (running from Kokusaikaikan through Kyoto Station down to Takeda) and the east-west Tozai Line (crossing central Kyoto near Higashiyama).\n\nThat leaves huge swaths of the city's most-visited sightseeing districts - Higashiyama's temple lanes, Kinkaku-ji, Ginkaku-ji, much of Arashiyama - without direct subway access. The extensive Kyoto City Bus network, along with private operators like Kyoto Bus, fills this gap and is genuinely the backbone of tourist transit in the city. Most first-time visitors will use buses far more than the subway, particularly the 100 and 206 series routes that loop past major Higashiyama sights.\n\nThe tradeoff is that buses run in mixed traffic and get seriously congested at peak season, especially around Kyoto Station, Kiyomizu-dera, and Gion. Budget extra time, and consider walking or the subway for city-center hops where a direct rail option exists.",
          },
          {
            title: "Day Passes: What's Changed",
            icon: "Ticket",
            content: "Kyoto has historically offered day passes bundling unlimited bus and/or subway rides, and these remain a good value if you're taking 3+ rides in a day. However, Kyoto City discontinued its long-standing bus-only one-day pass in spring 2023, citing overcrowding on tourist bus routes and a push to shift visitors toward the subway and trains instead. A bus/subway combined day pass has continued to be sold as the main alternative.\n\nDo not treat any specific yen figure as current - pass pricing and structure have changed multiple times in recent years. Verify current pass names, coverage, and pricing directly on the Kyoto City Bus/Subway official site or at a tourist information counter (Kyoto Station has a well-staffed one) before buying. As a rule of thumb: if your day includes only 2 short rides, tapping an IC card per-ride is often cheaper than a day pass; heavier multi-stop sightseeing days favor the pass.",
          },
          {
            title: "IC Cards: ICOCA, Suica, and Tap-to-Ride",
            icon: "CreditCard",
            content: "ICOCA is JR West's regional IC card (the Kansai/Kyoto-Osaka equivalent of Tokyo's Suica), but thanks to nationwide IC card interoperability, Suica, Pasmo, and other major regional IC cards all work interchangeably on Kyoto's buses, subway, and JR/private rail lines - you don't need to buy ICOCA specifically if you already have Suica from a Tokyo leg of your trip.\n\nFor most visitors, an IC card is simpler than paper tickets: tap on, tap off, and the fare is deducted automatically. Cards can be loaded and topped up at station machines and many convenience stores. Mobile wallet versions (Apple Pay Suica, etc.) work identically and let you top up without finding a machine.\n\nOne Kyoto-specific note: because bus fares within the city are largely flat-rate, tapping is simple, but if a route crosses into a distance-based fare zone (some longer suburban routes), tap on and off is required - watch what other passengers do, or ask the driver.",
          },
          {
            title: "Taxis: When They're Worth It",
            icon: "Car",
            content: "Taxis are widely available in central Kyoto - there are almost always cabs queued at Kyoto Station, and they're easy to hail or find at taxi stands near Gion, Kawaramachi, and major hotels. Fares are metered and start with a base charge. Ride-hailing apps such as GO work well in Kyoto for summoning a cab without waiting at a stand, particularly late at night.\n\nTaxis make the most sense for: early morning or late evening travel when bus frequency drops, trips with heavy luggage (especially to/from Kyoto Station), groups of 3-4 where the per-person cost rivals transit fares, and reaching sights with poor bus connections. For straightforward point-to-point sightseeing during the day, transit or walking is usually faster and cheaper given Kyoto's traffic congestion in tourist season.",
          },
          {
            title: "Reaching Arashiyama, Fushimi Inari & Higashiyama",
            icon: "MapPin",
            content: "Arashiyama: The fastest and most reliable option is the JR Sagano (San-in) Line from Kyoto Station to Saga-Arashiyama Station, around 15-20 minutes. Alternatives include the scenic Randen (Keifuku) tram and the Hankyu Arashiyama Line from Katsura. Buses reach Arashiyama too but are slower and more exposed to traffic.\n\nFushimi Inari Taisha: This is Kyoto's easiest major sight to reach - JR Nara Line to Inari Station is just 2 stops (~5 minutes) from Kyoto Station, putting you right at the shrine's entrance. The Keihan Main Line's Fushimi Inari Station is a similarly short walk away. No bus or taxi needed here - rail is unambiguously the best option.\n\nHigashiyama (Kiyomizu-dera, Gion, Yasaka Shrine, Kodai-ji): This is bus-and-foot territory. The Tozai subway line gets you close (Higashiyama Station) but the classic sightseeing route through the preserved lanes is really a walking circuit best started via bus routes 100 or 206, or by walking up from the Keihan Kiyomizu-Gojo or Gion-Shijo stations.\n\nWith transport sorted, see when to actually come in our [best time to visit Kyoto guide](/japan/kyoto/best-time-to-visit-kyoto), or jump straight to planning your days with the [3-day Kyoto itinerary](/japan/kyoto/kyoto-3-day-itinerary).",
            tourCard: {
              slug: "kyoto-private-tour",
              title: "Kyoto Private Day Tour",
              description: "Skip the transit puzzle entirely with a private English-speaking driver for the day.",
              price: "From JPY 65,000+",
              duration: "6-10 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497402/asiabylocals/tours/kyoto-kyoto-private-day-tour/img0.jpg",
            },
          },
        ],
        faqs: [
          {
            q: "Should I take the subway or bus in Kyoto?",
            a: "Use the subway (Karasuma or Tozai lines) when your route happens to align with one of the two lines - it's fast and rarely crowded. For most sightseeing, especially Higashiyama, Kinkaku-ji, and Ginkaku-ji, the bus network is unavoidable since the subway doesn't reach them directly.",
          },
          {
            q: "Is the Kyoto bus day pass still available?",
            a: "Kyoto discontinued its old bus-only one-day pass in 2023 due to overcrowding on tourist routes; a bus/subway combined pass has been the main replacement. Pass names and pricing change periodically, so confirm current options at Kyoto Station's tourist information counter before your trip.",
          },
          {
            q: "Can I use my Tokyo Suica card in Kyoto?",
            a: "Yes. Suica, ICOCA, Pasmo, and the other major Japanese IC cards are interoperable nationwide, including on Kyoto's buses, subway, and rail lines. You don't need a separate Kyoto-specific card.",
          },
          {
            q: "What's the fastest way to Fushimi Inari from Kyoto Station?",
            a: "The JR Nara Line to Inari Station, which is only 2 stops and about 5 minutes from Kyoto Station, dropping you right at the shrine entrance. It's faster and cheaper than a taxi for this specific trip.",
          },
          {
            q: "Do I need a private car or tour to see Kyoto, or is public transit enough?",
            a: "Public transit (bus, subway, and JR/private rail) comfortably covers Kyoto's major sights on your own. Private taxi or van tours add convenience for time-limited visitors or for consolidating a cluster of stops in one area, but they're a comfort upgrade rather than a necessity.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "Should I take the subway or bus in Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Use the subway (Karasuma or Tozai lines) when your route happens to align with one of the two lines - it's fast and rarely crowded. For most sightseeing, especially Higashiyama, Kinkaku-ji, and Ginkaku-ji, the bus network is unavoidable since the subway doesn't reach them directly."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is the Kyoto bus day pass still available?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Kyoto discontinued its old bus-only one-day pass in 2023 due to overcrowding on tourist routes; a bus/subway combined pass has been the main replacement. Pass names and pricing change periodically, so confirm current options at Kyoto Station's tourist information counter before your trip."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can I use my Tokyo Suica card in Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes. Suica, ICOCA, Pasmo, and the other major Japanese IC cards are interoperable nationwide, including on Kyoto's buses, subway, and rail lines. You don't need a separate Kyoto-specific card."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What's the fastest way to Fushimi Inari from Kyoto Station?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "The JR Nara Line to Inari Station, which is only 2 stops and about 5 minutes from Kyoto Station, dropping you right at the shrine entrance. It's faster and cheaper than a taxi for this specific trip."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Do I need a private car or tour to see Kyoto, or is public transit enough?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Public transit (bus, subway, and JR/private rail) comfortably covers Kyoto's major sights on your own. Private taxi or van tours add convenience for time-limited visitors or for consolidating a cluster of stops in one area, but they're a comfort upgrade rather than a necessity."
                                                  }
                                        }
                              ]
                    }
          ]
},
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497402/asiabylocals/tours/kyoto-kyoto-private-day-tour/img0.jpg",
      };

        case "kyoto-3-day-itinerary":
            return {
        title: "The Perfect Kyoto 3-Day Itinerary: A Local's Route Through Higashiyama, Arashiyama, and Fushimi Inari",
        seoTitle: "Kyoto 3-Day Itinerary: Best Route & Local Tips",
        description: "A realistic 3-day Kyoto itinerary covering Higashiyama, Arashiyama, and Fushimi Inari with real timing, transit notes, and lesser-known local spots.",
        sections: [
          {
            title: "Day 1: Higashiyama, Gion & Kiyomizu-dera",
            icon: "MapPin",
            content: "Start at Kiyomizu-dera by 8am when the temple opens - its wooden veranda jutting over the hillside is genuinely crowd-free for the first hour, and the walk up Matsubara-dori and Sannenzaka/Ninenzaka (the stone-stepped lanes below the temple) is far more atmospheric before the tour buses arrive around 10am. Budget 90 minutes for the temple grounds plus the approach streets.\n\nFrom Kiyomizu-dera, walk north through Higashiyama - a 20-30 minute stroll through Ninenzaka into Yasaka Shrine and Gion, all walkable. Cut through Kodai-ji temple's bamboo grove and rock garden (a quieter alternative to Arashiyama's) before rejoining the main path.\n\nFor lunch, look for a small teishoku (set-meal) counter one block off Ninenzaka - Higashiyama is full of 8-10 seat family-run spots serving obanzai set lunches for ¥1,200-1,800.\n\nEnd the day in Gion around 5-6pm, walking Hanami-koji street and the Shirakawa canal area - this is when teahouses light up and you have the best respectful chance of spotting a geiko or maiko heading to an appointment. Do not chase or photograph them up close; it's now legally restricted on private lanes.\n\nNijo Castle sits between this day and Day 2 and rewards a guide more than most Kyoto sites — our [ninety-minute small-group tour](/japan/kyoto/kyoto-nijo-castle-small-group-guided-tour) includes admission and finishes in the room where the shogunate was handed back to the Emperor in 1867.",
          },
          {
            title: "Day 2: Arashiyama, Kinkaku-ji & Ryoan-ji",
            icon: "Camera",
            content: "Arashiyama is on the opposite side of the city - take the JR Sagano/San-in Line from Kyoto Station to Saga-Arashiyama Station (about 15-20 minutes). Arrive at the Bamboo Grove by 8am; it's free and a short walk-through, but becomes a shoulder-to-shoulder photo queue by mid-morning.\n\nNext door is Tenryu-ji, a UNESCO-listed Zen temple with one of Kyoto's best strolling gardens - pay the small extra fee to enter the garden itself. Most visitors skip Iwatayama Monkey Park because of the uphill hike, which is exactly why it's worth doing - free-roaming macaques and a panoramic view over the Katsura River.\n\nFor lunch, Arashiyama's riverside area has several yudofu (hot tofu) specialty restaurants - the traditional local dish, tied to the area's temple history.\n\nIn the afternoon, head across town to Kinkaku-ji (Golden Pavilion) - go later (2:30-4pm) when the morning rush has thinned. Finish at Ryoan-ji, home to Japan's most famous rock garden - sit on the veranda for at least 10 minutes rather than just photographing it.",
          },
          {
            title: "Day 3: Fushimi Inari, Nishiki Market & Day Trip Option",
            icon: "Sunrise",
            content: "This is the most important early start of the trip. Take the JR Nara Line to Inari Station (5 minutes) and arrive by 6:30-7am. Fushimi Inari is open 24/7 and free, and the difference between arriving at 7am versus 10am is having the torii tunnels to yourself versus shuffling through crowds. Most visitors only walk the first 20 minutes to the Okusha Okumiya viewpoint and turn back, missing the quieter upper mountain paths entirely.\n\nBy late morning, head to Nishiki Market (\"Kyoto's Kitchen\"), a covered arcade of food stalls - good for a grazing lunch of skewered wagyu, tamagoyaki, fresh yuba, and pickles. Go before noon; it gets packed by early afternoon.\n\nWith the rest of the day, choose one: Nara (JR Nara Line, ~45 minutes) for Todai-ji's Great Buddha Hall and free-roaming deer, or the quieter Uji (~20 minutes), home to Byodo-in Temple and some of Japan's best matcha. Uji is the better pick if you want a genuinely local, uncrowded afternoon.\n\nTwo day trips almost nobody takes: [Kyoto by the sea](/japan/kyoto/kyoto-by-the-sea-day-tour-sightseeing-train), which runs north to the Sea of Japan coast and a panoramic coastal train, and the [Miho Museum and Shirahige Shrine](/japan/kyoto/miho-museum-shirahige-shrine-shiga-day-tour) in Shiga.",
          },
          {
            title: "Getting Around: Transit Notes",
            icon: "Clock",
            content: "Kyoto's historic core (Higashiyama, Gion) is walkable and best explored on foot. Arashiyama and Fushimi Inari require the JR Sagano and JR Nara lines respectively, both covered by a standard IC card (ICOCA/Suica) or a Kyoto City Bus & Subway one-day pass if you're combining bus travel. Kinkaku-ji is not on a rail line, so budget for a bus (City Bus 101/205) or taxi. Avoid renting a car - parking is scarce and traffic in the historic districts is often slower than walking.",
          },
          {
            title: "Practical Tips Most Guides Skip",
            icon: "Star",
            content: "Coin lockers at Kyoto Station (multiple sizes, ¥300-700) let you drop luggage before heading out for the day. Convenience store breakfasts (7-Eleven, Lawson, FamilyMart) are genuinely good and let you start walking by 6:30am. Many temples close ticket counters 10-30 minutes before stated closing time - don't cut it close. Finally, cash still matters: small restaurants, temple donation boxes, and market stalls are often cash-only, so carry ¥5,000-10,000 in small bills.\n\nFor deeper dives on the headline stops in this itinerary, see our [Fushimi Inari guide](/japan/kyoto/fushimi-inari-guide), the [Arashiyama bamboo forest guide](/japan/kyoto/arashiyama-bamboo-forest-guide), and the [Gion geisha district guide](/japan/kyoto/gion-geisha-district-guide).",
            tourCard: {
              slug: "kyoto-classic-guided-tour",
              title: "KYOTO Classic Tour",
              description: "The efficient, first-timer-friendly route covering Kyoto's three essential sights in one day.",
              price: "From JPY 36,300",
              duration: "7 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497411/asiabylocals/tours/kyoto-kyoto-classic-tour/img0.jpg",
            },
          },
        ],
        faqs: [
          {
            q: "Is 3 days enough to see Kyoto?",
            a: "Three days covers Kyoto's essential sights well if you start early each day and accept you won't see everything - the city has over 1,600 temples. This itinerary prioritizes the highest-value areas (Higashiyama, Arashiyama, Fushimi Inari) and leaves Day 3's afternoon flexible for a day trip to Nara or Uji.",
          },
          {
            q: "What is the best order to do a Kyoto itinerary in?",
            a: "Group sights by geography, not by fame. Higashiyama's temples cluster together and are walkable; Arashiyama and Kinkaku-ji sit on the west/northwest side; Fushimi Inari is south near Kyoto Station. Doing them out of order wastes hours in transit.",
          },
          {
            q: "Do I need reservations for Kyoto temples?",
            a: "Most major temples (Kiyomizu-dera, Kinkaku-ji, Ryoan-ji, Tenryu-ji, Fushimi Inari) don't require advance reservations and are pay-on-entry.",
          },
          {
            q: "What's the best way to avoid crowds in Kyoto?",
            a: "Arrive at major sites within 30 minutes of opening (or by 7am for Fushimi Inari, since it's always open). Tour buses and day-trippers typically arrive between 10am and 2pm.",
          },
          {
            q: "Should I do Nara or Uji as a day trip from Kyoto?",
            a: "Nara is the classic choice for its Great Buddha and free-roaming deer. Uji is quieter, less touristy, and known for matcha and the Byodo-in Temple - a better fit for a calmer afternoon.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "Is 3 days enough to see Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Three days covers Kyoto's essential sights well if you start early each day and accept you won't see everything - the city has over 1,600 temples. This itinerary prioritizes the highest-value areas (Higashiyama, Arashiyama, Fushimi Inari) and leaves Day 3's afternoon flexible for a day trip to Nara or Uji."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What is the best order to do a Kyoto itinerary in?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Group sights by geography, not by fame. Higashiyama's temples cluster together and are walkable; Arashiyama and Kinkaku-ji sit on the west/northwest side; Fushimi Inari is south near Kyoto Station. Doing them out of order wastes hours in transit."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Do I need reservations for Kyoto temples?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Most major temples (Kiyomizu-dera, Kinkaku-ji, Ryoan-ji, Tenryu-ji, Fushimi Inari) don't require advance reservations and are pay-on-entry."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What's the best way to avoid crowds in Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Arrive at major sites within 30 minutes of opening (or by 7am for Fushimi Inari, since it's always open). Tour buses and day-trippers typically arrive between 10am and 2pm."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Should I do Nara or Uji as a day trip from Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Nara is the classic choice for its Great Buddha and free-roaming deer. Uji is quieter, less touristy, and known for matcha and the Byodo-in Temple - a better fit for a calmer afternoon."
                                                  }
                                        }
                              ]
                    }
          ]
},
        fastFacts: [
          {
            icon: "Clock",
            label: "Ideal Trip Length",
            value: "3 full days",
          },
          {
            icon: "MapPin",
            label: "Core Districts",
            value: "Higashiyama, Arashiyama, Fushimi",
          },
          {
            icon: "Sunrise",
            label: "Best Start Time",
            value: "7-8am daily",
          },
          {
            icon: "Train",
            label: "Getting Around",
            value: "Walk + JR/subway, no car needed",
          },
        ],
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497411/asiabylocals/tours/kyoto-kyoto-classic-tour/img0.jpg",
      };

        case "fushimi-inari-guide":
            return {
        title: "Fushimi Inari Taisha: The Complete Guide to Kyoto's Mountain of Torii Gates",
        seoTitle: "Fushimi Inari Guide: Hike, History & Best Times",
        description: "A complete guide to Fushimi Inari Taisha - the Mt. Inari hike, torii gate history, best times to avoid crowds, and nearby sake-district sights.",
        sections: [
          {
            title: "History: The Shrine of Inari, God of Rice and Business",
            icon: "Star",
            content: "Fushimi Inari Taisha was founded in 711 AD, well over 1,300 years old, and sits at the base of Mt. Inari in southern Kyoto. It's the head shrine of some 30,000 Inari shrines across Japan, dedicated to Inari, the Shinto deity of rice, agriculture, and business. Each torii gate is donated by an individual or company as an offering for success in business, a tradition that continues today - donors' names and dates are inscribed in black ink on the back of each gate.\n\nThe fox (kitsune) statues throughout the grounds are considered Inari's messengers, not deities themselves, which is why they're depicted holding a key or a jewel rather than being worshipped directly. The main shrine buildings near the entrance date largely from 1499, rebuilt after a 15th-century conflict.",
          },
          {
            title: "The Full Hike: What Most Visitors Miss",
            icon: "Mountain",
            content: "The famous torii tunnels begin immediately behind the main shrine buildings, and this is where most visitors turn around - usually within the first 20-30 minutes, having reached the Okusha Okumiya inner shrine and left. That's a mistake, because it means most people never see the mountain the shrine is built on.\n\nThe complete hike to the summit of Mt. Inari (233 meters) and back is roughly 4 kilometers round trip, taking approximately 2-3 hours at a comfortable pace. Past the Okusha Okumiya, the crowds thin dramatically within another 10-15 minutes of climbing, the gates become older and more weathered, and the path opens into forest with occasional views over Kyoto. Small sub-shrines and teahouses are scattered the entire way up.\n\nThe path is stone steps and paved inclines, moderately strenuous but manageable in normal walking shoes; comfortable closed-toe shoes are recommended, especially after rain when steps get slick.",
          },
          {
            title: "The Yotsutsuji Intersection: The Best Viewpoint",
            icon: "Camera",
            content: "About 30-45 minutes into the climb, roughly halfway to the summit, you reach the Yotsutsuji intersection - a four-way junction with the single best panoramic view on the mountain, overlooking Kyoto city and, on clear days, out toward Osaka.\n\nIf you only have time for a partial hike, Yotsutsuji is the realistic turnaround point that rewards the extra effort - far enough to have shed nearly all the crowds and gives you the payoff view, without the full 2-3 hour round trip to the summit. The summit itself is anticlimactic - a small shrine with no view, enclosed by forest. The journey and the Yotsutsuji view are the real destination.",
          },
          {
            title: "Best Time to Visit: Early Morning or Evening",
            icon: "Sunrise",
            content: "Fushimi Inari is open 24 hours a day, 365 days a year, and admission is free - no gates, tickets, or opening hours to work around. Arrive between 6-7am and the first several hundred meters of torii tunnels, normally packed by mid-morning, will be nearly empty.\n\nThe shrine is also excellent in the evening, particularly around sunset - the lower gates are lit and the atmosphere turns quieter, though the upper mountain paths get dark quickly and aren't well-lit, so evening visits are best kept to the lower shrine complex. Midday (10am-3pm), especially on weekends and during cherry blossom or autumn foliage season, is the busiest window.",
          },
          {
            title: "Nearby Food: The Birthplace of Inari-zushi",
            icon: "Utensils",
            content: "The area around Fushimi Inari is closely tied to inari-zushi - sushi rice wrapped in sweet, seasoned fried tofu pouches - which takes its name directly from this shrine, since foxes are traditionally said to favor fried tofu. Several small shops along the approach to the shrine and near Inari Station sell inari-zushi and kitsune udon, one of the more thematically fitting meals you can eat anywhere in Kyoto.",
          },
          {
            title: "Extend Your Visit: The Fushimi Sake District",
            icon: "MapPin",
            content: "Fushimi is one of Japan's three great sake-brewing regions, thanks to its exceptionally soft, mineral-rich groundwater. About a 20-25 minute walk south of the shrine, the historic Fushimi sake district is worth combining into the same day.\n\nThe centerpiece is the Gekkeikan Okura Sake Museum, housed in a preserved Edo/Meiji-era brewery building, with a tasting of several Gekkeikan varieties. Nearby, the Horikawa/Fushimi canal, lined with white-walled sake warehouses, is a genuinely photogenic and quiet walk, with occasional sightseeing boats still running along the historic waterway.\n\nPair the shrine with an evening in the old town using our [Gion geisha district guide](/japan/kyoto/gion-geisha-district-guide), and slot both into the [3-day Kyoto itinerary](/japan/kyoto/kyoto-3-day-itinerary).",
            tourCard: {
              slug: "kyoto-walking-evening-tour",
              title: "Kyoto Fushimi-Inari Night Walking Tour",
              description: "See the torii gates lantern-lit after the daytime crowds are long gone.",
              price: "From USD 39.23",
              duration: "2 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497318/asiabylocals/tours/kyoto-kyoto-fushimi-inari-night-walking-tour/img0.jpg",
            },
          },
        ],
        faqs: [
          {
            q: "How long does it take to hike Fushimi Inari?",
            a: "The full round trip to the summit of Mt. Inari and back is roughly 4 kilometers and takes about 2-3 hours at a relaxed pace. If you only want the highlight views, the Yotsutsuji intersection halfway up is about 30-45 minutes each way.",
          },
          {
            q: "Is Fushimi Inari free to enter?",
            a: "Yes. Fushimi Inari Taisha has no admission fee and no ticket gates, and it's open 24 hours a day, every day of the year.",
          },
          {
            q: "How many torii gates are at Fushimi Inari?",
            a: "The exact number is often debated and changes over time as gates are added, replaced, or removed. What's certain is that there are thousands of gates forming continuous tunnels up the mountain, each donated as an offering to Inari.",
          },
          {
            q: "Do I need to hike all the way to the top?",
            a: "No. Most visitors only walk the first 20-30 minutes and never see the crowds thin out. The Yotsutsuji intersection about halfway up is a realistic, rewarding turnaround point. The actual summit has no view since it's enclosed by forest.",
          },
          {
            q: "What should I wear or bring for the Fushimi Inari hike?",
            a: "Comfortable closed-toe walking shoes, since the path is stone steps and paved inclines that can get slippery after rain. Teahouses along the route sell drinks and snacks. Layers help, since the forested upper paths are noticeably cooler.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "How long does it take to hike Fushimi Inari?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "The full round trip to the summit of Mt. Inari and back is roughly 4 kilometers and takes about 2-3 hours at a relaxed pace. If you only want the highlight views, the Yotsutsuji intersection halfway up is about 30-45 minutes each way."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is Fushimi Inari free to enter?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes. Fushimi Inari Taisha has no admission fee and no ticket gates, and it's open 24 hours a day, every day of the year."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How many torii gates are at Fushimi Inari?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "The exact number is often debated and changes over time as gates are added, replaced, or removed. What's certain is that there are thousands of gates forming continuous tunnels up the mountain, each donated as an offering to Inari."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Do I need to hike all the way to the top?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "No. Most visitors only walk the first 20-30 minutes and never see the crowds thin out. The Yotsutsuji intersection about halfway up is a realistic, rewarding turnaround point. The actual summit has no view since it's enclosed by forest."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What should I wear or bring for the Fushimi Inari hike?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Comfortable closed-toe walking shoes, since the path is stone steps and paved inclines that can get slippery after rain. Teahouses along the route sell drinks and snacks. Layers help, since the forested upper paths are noticeably cooler."
                                                  }
                                        }
                              ]
                    }
          ]
},
        fastFacts: [
          {
            icon: "Clock",
            label: "Full Hike Round Trip",
            value: "~2-3 hours, 4km",
          },
          {
            icon: "Sunrise",
            label: "Best Visiting Hours",
            value: "Open 24/7, free entry",
          },
          {
            icon: "Mountain",
            label: "Summit Elevation",
            value: "233 meters",
          },
          {
            icon: "MapPin",
            label: "Key Viewpoint",
            value: "Yotsutsuji intersection",
          },
        ],
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497318/asiabylocals/tours/kyoto-kyoto-fushimi-inari-night-walking-tour/img0.jpg",
      };

        case "arashiyama-bamboo-forest-guide":
            return {
        title: "Arashiyama Bamboo Forest Guide: Sagano Bamboo Grove, Tenryu-ji & Beyond",
        seoTitle: "Arashiyama Bamboo Forest Guide (Sagano Bamboo Grove)",
        description: "Complete Arashiyama guide: when to visit the free Sagano Bamboo Grove, Tenryu-ji Temple, Iwatayama Monkey Park, the Romantic Train, and how to pair it with Kinkaku-ji.",
        fastFacts: [
          {
            icon: "Clock",
            label: "Bamboo Grove Hours",
            value: "24/7, Free",
          },
          {
            icon: "Star",
            label: "Best Time",
            value: "Before 8:00 AM",
          },
          {
            icon: "MapPin",
            label: "District",
            value: "Western Kyoto, Sagano",
          },
          {
            icon: "Camera",
            label: "Must-See",
            value: "Togetsukyo Bridge",
          },
        ],
        sections: [
          {
            title: "Sagano Bamboo Grove: Why It's Free and Open 24/7",
            icon: "Clock",
            content: "The Sagano Bamboo Grove - locally called Chikurin no Michi (\"the path of bamboo\") - isn't a ticketed attraction or a park with gates. It's a public path that cuts through a working bamboo forest, which is why it costs nothing and never closes. There's no entrance, no ticket booth, and no official closing time. The grove itself is a roughly 500-meter stretch running between the Tenryu-ji Temple's north gate and the Okochi Sanso Villa entrance, with stalks rising 20+ meters overhead that filter light into a green-gold haze. Because it's unmanaged tourist infrastructure, it also means there's no crowd control. By mid-morning on any day between March and November, the path becomes a slow-moving single-file shuffle of tour groups, rickshaws, and photographers. The trade-off for the \"free and open\" nature is that you're managing your own experience: arrive early, or accept the crowds. There are no restrooms directly on the path itself - the nearest are at Tenryu-ji Temple or near Arashiyama Station.",
          },
          {
            title: "Best Time to Visit: Beat the Crowds Before 8 AM",
            icon: "Star",
            content: "If you take away one thing from this guide: be on the bamboo path by 7:30-8:00 AM. Tour buses and rickshaw operators start bringing groups through around 9-9:30 AM, and by 10 AM the main stretch near the Tenryu-ji north gate can be genuinely difficult to photograph without dozens of people in frame. Arriving at dawn gets you a nearly empty path, softer light filtering through the stalks, and a much quieter walk. Early morning also means Tenryu-ji Temple opens right around 8:30 AM in most seasons, so you can walk the grove, then be first in line at the temple gate. If early mornings aren't realistic, the next-best window is late afternoon, roughly 4:30-5:30 PM, when day-trip crowds start heading back toward Kyoto Station. Avoid weekends and Japanese national holidays if you can - Golden Week and autumn foliage season (mid-to-late November) turn the path into standing-room-only. Winter is the quietest season overall, though the bamboo canopy is equally striking year-round since it's evergreen.",
          },
          {
            title: "Tenryu-ji Temple: UNESCO Garden Just Steps Away",
            icon: "MapPin",
            content: "Tenryu-ji sits directly at the entrance to the bamboo grove and is one of Kyoto's five great Zen temples (the Kyoto Gozan), plus a UNESCO World Heritage Site. The main draw is the Sogenchi Garden, a strolling pond garden designed in the 14th century by the priest-gardener Muso Soseki - one of the very few Japanese gardens from that era that survives essentially in its original layout. The pond uses \"borrowed scenery\" (shakkei), framing the wooded slopes of Arashiyama and Mt. Ogura behind it so the garden appears to extend into the mountains. Entry to the garden runs roughly ¥500, with an additional small fee if you want to walk inside the temple's main hall buildings - most visitors find the garden-only ticket sufficient. Budget 30-45 minutes for a proper walk around the pond loop. There's also a north gate that opens directly onto the bamboo grove, meaning you can combine both in a single loop without backtracking.",
          },
          {
            title: "Togetsukyo Bridge and Iwatayama Monkey Park",
            icon: "Camera",
            content: "Togetsukyo Bridge (\"Moon Crossing Bridge\") spans the Katsura River about a 10-minute walk south of the bamboo grove and is the postcard image of Arashiyama - wooden-railed bridge with forested mountains as backdrop. It's a functioning road/pedestrian bridge, free to cross, busiest at midday. Right at the south end of the bridge is the trailhead for Iwatayama Monkey Park, home to around 120 wild Japanese macaques. It's a genuine hike - about 20 minutes uphill on a dirt path - but it delivers one of Kyoto's best skyline views at the top. The twist here is the \"reverse zoo\" setup: monkeys roam freely outside, while visitors buy small bags of food and feed them from inside a wire-mesh feeding hut. Entry is roughly ¥550 for adults. Note the park sometimes closes with short notice during monkey mating/birthing season, so it's worth checking same-day.",
          },
          {
            title: "Sagano Romantic Train and the Hozugawa River Boat Return",
            icon: "MapPin",
            content: "The Sagano Scenic Railway (often called the \"Romantic Train\") is a slow, open-window sightseeing train that runs about 25 minutes one-way from Torokko Saga Station to Torokko Kameoka Station, tracing the Hozugawa river gorge - spectacular in autumn color and cherry blossom season. Tickets run around ¥880 one-way and should be booked in advance during peak seasons. The classic way to do this as a loop: ride the train to Kameoka, then take the Hozugawa River Boat Ride back - a roughly 2-hour, 16-km traditional wooden boat trip poled and rowed by boatmen back down the same gorge to a dock near Togetsukyo Bridge. The boat ride costs more (around ¥6,000-6,800 per adult) and takes longer, but it's a genuinely different, more immersive experience. Combining train-up, boat-down easily fills a 3-hour block.\n\nTwo guided ways to do it: the [train, boat and onsen loop](/japan/kyoto/kyoto-arashiyama-sagano-train-hozugawa-boat-onsen), which includes both hard-to-book tickets, or [white water rafting the same gorge](/japan/kyoto/kyoto-hozugawa-white-water-rafting) if you would rather be in the rapids than above them.",
          },
          {
            title: "Combining Arashiyama with Kinkaku-ji and Ryoan-ji",
            icon: "Users",
            content: "Arashiyama sits in western Kyoto, and Kinkaku-ji (the Golden Pavilion) and Ryoan-ji (the famous rock garden) are both in the northwest - close enough to chain into one day, but not walkable between each other. The most efficient sequence: start at Arashiyama at dawn (bamboo grove, then Tenryu-ji as it opens), spend the mid-morning on the monkey park or river area, then take a taxi or bus (roughly 20-30 minutes) to Ryoan-ji first, since its rock garden is best appreciated without crowds, then finish at Kinkaku-ji. Public transit between the two zones is doable via Kyoto City Bus but a taxi is far more time-efficient - expect ¥2,000-3,000 and about 20 minutes. Realistically, budget a full day (8+ hours) for this combination. Trying to add Fushimi Inari or Gion on top of this same day is overly ambitious.\n\nArashiyama pairs naturally with a food-focused afternoon back in town - see the [Kyoto food guide](/japan/kyoto/kyoto-food-guide) - and timing the grove for an empty walk is covered in our [best time to visit Kyoto guide](/japan/kyoto/best-time-to-visit-kyoto).",
            tourCard: {
              slug: "kyoto-around-bike-tour",
              title: "Cycle Around Kyoto 1-Day Private E-Bike Tour with Hotel Pickup",
              description: "A full-day e-bike route through Higashiyama, Gion and Arashiyama's bamboo grove.",
              price: "From JPY 20,000+",
              duration: "~6 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497404/asiabylocals/tours/kyoto-cycle-around-kyoto-1-day-private-e-bike-tour-with-hotel-pick/img0.jpg",
            },
          },
        ],
        faqs: [
          {
            q: "Is the Sagano Bamboo Grove really free to visit?",
            a: "Yes. The Bamboo Grove (Chikurin no Michi) is a public walking path with no entrance fee and no set hours - it's open 24 hours a day, every day. You only pay if you enter adjacent attractions like Tenryu-ji Temple.",
          },
          {
            q: "What time should I arrive to avoid crowds at Arashiyama?",
            a: "Arrive by 7:30-8:00 AM for a near-empty bamboo path. Crowds build steadily from 9 AM onward and peak from late morning through mid-afternoon, especially on weekends and during cherry blossom and fall foliage seasons.",
          },
          {
            q: "How long does it take to walk through the Bamboo Grove?",
            a: "The main path is about 500 meters and takes 10-15 minutes to walk at a relaxed pace. Most visitors spend 20-30 minutes total once you factor in photos and slower crowd-shuffle pace during busier hours.",
          },
          {
            q: "Do I need to book the Sagano Romantic Train in advance?",
            a: "During cherry blossom and autumn foliage seasons, yes - tickets frequently sell out days ahead. Outside peak seasons you can often buy same-day, but booking online in advance is safer year-round.",
          },
          {
            q: "Can I visit Arashiyama and Kinkaku-ji in the same day?",
            a: "Yes, they're both in western/northwest Kyoto and are commonly combined. Start at Arashiyama early morning, then taxi or bus to Ryoan-ji and Kinkaku-ji by early-to-mid afternoon.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "Is the Sagano Bamboo Grove really free to visit?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes. The Bamboo Grove (Chikurin no Michi) is a public walking path with no entrance fee and no set hours - it's open 24 hours a day, every day. You only pay if you enter adjacent attractions like Tenryu-ji Temple."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What time should I arrive to avoid crowds at Arashiyama?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Arrive by 7:30-8:00 AM for a near-empty bamboo path. Crowds build steadily from 9 AM onward and peak from late morning through mid-afternoon, especially on weekends and during cherry blossom and fall foliage seasons."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How long does it take to walk through the Bamboo Grove?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "The main path is about 500 meters and takes 10-15 minutes to walk at a relaxed pace. Most visitors spend 20-30 minutes total once you factor in photos and slower crowd-shuffle pace during busier hours."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Do I need to book the Sagano Romantic Train in advance?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "During cherry blossom and autumn foliage seasons, yes - tickets frequently sell out days ahead. Outside peak seasons you can often buy same-day, but booking online in advance is safer year-round."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can I visit Arashiyama and Kinkaku-ji in the same day?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes, they're both in western/northwest Kyoto and are commonly combined. Start at Arashiyama early morning, then taxi or bus to Ryoan-ji and Kinkaku-ji by early-to-mid afternoon."
                                                  }
                                        }
                              ]
                    }
          ]
},
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497404/asiabylocals/tours/kyoto-cycle-around-kyoto-1-day-private-e-bike-tour-with-hotel-pick/img0.jpg",
      };

        case "gion-geisha-district-guide":
            return {
        title: "Gion Geisha District Guide: Geiko, Maiko & Kyoto Etiquette You Need to Know",
        seoTitle: "Gion Geisha District Guide: Geiko & Maiko Etiquette",
        description: "A culturally accurate Gion guide covering geiko vs maiko, Hanamikoji-dori, ochaya culture, Kyoto's photography restrictions, and where to respectfully spot geiko heading to appointments.",
        fastFacts: [
          {
            icon: "Users",
            label: "Correct Terms",
            value: "Geiko & Maiko",
          },
          {
            icon: "MapPin",
            label: "Main Street",
            value: "Hanamikoji-dori",
          },
          {
            icon: "Clock",
            label: "Best Sighting Time",
            value: "5:30-6:30 PM",
          },
          {
            icon: "AlertCircle",
            label: "Photo Rule",
            value: "No photos on private alleys",
          },
        ],
        sections: [
          {
            title: "Geiko vs Maiko: The Correct Kyoto Terms",
            icon: "Users",
            content: "The word \"geisha\" is the general Japanese term, but Kyoto has its own dialect - and locally, a fully trained professional entertainer is called a geiko, not a geisha. An apprentice, typically training for several years before becoming a geiko, is called a maiko. This distinction matters and using the correct terms shows real respect for the culture. Maiko are usually the more visually elaborate of the two - longer, more colorful kimono with trailing sleeves, an elaborately styled wig with ornate kanzashi hairpins, and distinctive okobo (tall wooden sandals). Geiko dress more subtly, with simpler kimono and a more understated presentation reflecting their senior status. Both geiko and maiko are highly trained professional artists - skilled in traditional dance, shamisen, tea ceremony, and conversation - who are hired to entertain at private banquets called ozashiki. They are not sex workers, performers-for-hire on the street, or tourist photo subjects, and treating them as such is one of the most common and damaging misunderstandings visitors bring to Gion.",
          },
          {
            title: "Hanamikoji-dori and the Ochaya Teahouse System",
            icon: "MapPin",
            content: "Hanamikoji-dori is Gion's main preserved street, running roughly north-south between Shijo-dori and Kenninji Temple, lined with traditional wooden machiya buildings, many of them ochaya (teahouses) where geiko and maiko entertain guests. This street, along with the parallel Shirakawa canal area, is what most people picture when they think of \"old Kyoto.\" The reason tourists can't simply walk into an ochaya is that these are members-only, appointment-based establishments running on a trust system built over years - bookings are traditionally made only through an existing relationship with the house, not by walking up as a stranger. This isn't snobbery so much as a business model built on privacy and long-term relationships with regular patrons. A small number of ochaya and tea-culture experiences have opened English-language, prepaid tourist programs in recent years that offer a legitimate, bookable evening with tea, refreshments, and an entertainment segment - but these are distinct, purpose-built tourist products, not the same as the private ozashiki system locals use.",
          },
          {
            title: "Kyoto's Photography Restrictions: What You Need to Know",
            icon: "AlertCircle",
            content: "Following years of complaints about tourists grabbing, blocking, chasing, and aggressively photographing maiko and geiko on their way to appointments, the Gion district introduced local restrictions on private streets and alleys (as opposed to the main public thoroughfares). The rule bans photography on certain narrow private lanes within Gion - violators can be fined and asked to leave by patrolling wardens. The restriction applies specifically to those posted private alleys, not to the whole neighborhood - Hanamikoji-dori itself and other public streets remain open to photography, though harassing or blocking a geiko/maiko anywhere is treated as unacceptable behavior regardless of the exact street. The broader, safe guidance is unambiguous: never touch, block, chase, or photograph a geiko/maiko up close without permission, treat every sighting as watching a professional going to work, and keep a respectful distance. Always check current posted signage in Gion, as exact rules and boundaries can be updated.",
          },
          {
            title: "Where and When to Legitimately Spot Geiko and Maiko",
            icon: "Clock",
            content: "The most reliable and respectful way to see a real geiko or maiko is by chance, in the early evening, as they walk briskly from their okiya (lodging house) to an ozashiki appointment. The best window is roughly 5:30-6:30 PM, when appointments typically begin. Good spots to simply be present include the Shirakawa canal area near Tatsumi Bridge - a quieter, picturesque stretch with willow trees - and the public sections of Hanamikoji-dori itself. They move quickly and purposefully because they're on a schedule, so a genuine sighting typically lasts seconds, not minutes. Respectful etiquette: never step in front of them, never touch or grab their kimono, never use flash, keep any photo taken from a distance, and never ask them to pose. If a geiko or maiko waves you off or asks you to stop, comply immediately. Weekday evenings tend to have more genuine sightings and fewer crowds than weekends.\n\nThe straightforward alternative is to watch one perform. The [Gion Kagai Art Museum](/japan/kyoto/kyoto-gion-geiko-maiko-dance-museum) stages a fifteen-minute Kyomai dance by a geiko or maiko several times a day, museum entry included, for a fraction of the cost of a teahouse banquet — and it puts money into the district rather than taking photographs out of it.",
          },
          {
            title: "Yasaka Shrine: Gion's Anchor Landmark",
            icon: "MapPin",
            content: "Yasaka Shrine sits at the eastern end of Shijo-dori, right where Gion effectively begins, and functions as the neighborhood's spiritual and geographic anchor. It's free to enter, open 24 hours, and its vermillion gate and lantern-lined main hall are lit beautifully at night. The shrine is the home of the Gion Matsuri, one of Japan's most famous festivals, held throughout July with its climax in the massive float processions on July 17 and 24. Just behind and above the shrine sits Maruyama Park, Kyoto's oldest public park, popular for cherry blossom viewing in spring, centered on a large weeping cherry tree illuminated at night during the bloom. Practically, Yasaka Shrine is a useful orientation point for a Gion evening walk: start there around sunset, then work west along Shijo-dori and down into Hanamikoji-dori and the Shirakawa canal area as dusk sets in.",
          },
          {
            title: "Real Geiko Sightings vs. Paid Kimono/Maiko Transformation Experiences",
            icon: "Camera",
            content: "One of the biggest sources of confusion in Gion is that the vast majority of kimono-clad women tourists see walking around midday are not geiko or maiko at all - they're tourists who've paid for a maiko/kimono transformation experience at one of dozens of studios in the area. These studios apply full traditional-style makeup and hairstyling and rent an elaborate kimono for a few hours, letting visitors walk around Gion or pose for professional photos looking like a maiko. There's nothing wrong with this experience, but the volume of tourists doing it is exactly why real sightings have become both rarer to spot and more disruptive when they happen. Simple ways to tell the difference: real geiko and maiko move quickly and purposefully with clear destinations and rarely stop for photos; they're usually alone or with one companion, not in groups; and they're most commonly seen only in the early-evening appointment window, not midday, when almost all kimono-clad people in Gion are tourists in a rented outfit.\n\nGion is at its best in the evening after a day at [Fushimi Inari](/japan/kyoto/fushimi-inari-guide), and the surrounding lanes hold some of the city's best eating - see the [Kyoto food guide](/japan/kyoto/kyoto-food-guide).",
            tourCard: {
              slug: "kyoto-photoshoot-photography-tour",
              title: "Gion Kyoto Maiko Geisha Photoshoot",
              description: "Full maiko-style makeup, kimono and a tatami-room photoshoot in a genuine Taisho-era teahouse.",
              price: "From JPY 18,100",
              duration: "2 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497397/asiabylocals/tours/kyoto-gion-kyoto-maiko-geisha-photoshoot/img0.jpg",
            },
          },
        ],
        faqs: [
          {
            q: "Is 'geisha' the wrong word to use in Kyoto?",
            a: "It's understood everywhere, but Kyoto's own term for a fully trained entertainer is 'geiko,' with 'maiko' for an apprentice. Using the local terms is a small but meaningful sign of respect when discussing the culture in Kyoto specifically.",
          },
          {
            q: "Can tourists visit an ochaya (teahouse) in Gion?",
            a: "Traditional ochaya operate on an appointment-only, introduction-based system and generally aren't open to walk-in tourists. A small number of tea houses now offer separate, prepaid English-language tourist programs.",
          },
          {
            q: "Is it true you can be fined for taking photos in Gion?",
            a: "Kyoto introduced local restrictions banning photography on certain private alleys in Gion after complaints about tourists harassing geiko and maiko, with fines for violators. Treat any private, narrow alley as off-limits for photos and check posted signage for current rules.",
          },
          {
            q: "What's the best time to see a real geiko or maiko in Gion?",
            a: "Early evening, roughly 5:30-6:30 PM, when they're walking from their okiya to an ozashiki appointment. Good areas to simply be present in include Hanamikoji-dori and the Shirakawa canal near Tatsumi Bridge. Sightings are brief - never block or chase them.",
          },
          {
            q: "How do I know if I'm looking at a real geiko or a tourist in costume?",
            a: "Most kimono-clad women seen in Gion during the day are tourists who paid for a maiko transformation experience. Real geiko and maiko are typically seen only in the early evening, move quickly with purpose, and rarely stop for photos.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "Is 'geisha' the wrong word to use in Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "It's understood everywhere, but Kyoto's own term for a fully trained entertainer is 'geiko,' with 'maiko' for an apprentice. Using the local terms is a small but meaningful sign of respect when discussing the culture in Kyoto specifically."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can tourists visit an ochaya (teahouse) in Gion?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Traditional ochaya operate on an appointment-only, introduction-based system and generally aren't open to walk-in tourists. A small number of tea houses now offer separate, prepaid English-language tourist programs."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is it true you can be fined for taking photos in Gion?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Kyoto introduced local restrictions banning photography on certain private alleys in Gion after complaints about tourists harassing geiko and maiko, with fines for violators. Treat any private, narrow alley as off-limits for photos and check posted signage for current rules."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What's the best time to see a real geiko or maiko in Gion?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Early evening, roughly 5:30-6:30 PM, when they're walking from their okiya to an ozashiki appointment. Good areas to simply be present in include Hanamikoji-dori and the Shirakawa canal near Tatsumi Bridge. Sightings are brief - never block or chase them."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How do I know if I'm looking at a real geiko or a tourist in costume?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Most kimono-clad women seen in Gion during the day are tourists who paid for a maiko transformation experience. Real geiko and maiko are typically seen only in the early evening, move quickly with purpose, and rarely stop for photos."
                                                  }
                                        }
                              ]
                    }
          ]
},
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497397/asiabylocals/tours/kyoto-gion-kyoto-maiko-geisha-photoshoot/img0.jpg",
      };

        case "kyoto-food-guide":
            return {
        title: "The Complete Kyoto Food Guide: What to Eat in Kyoto, From Nishiki Market to Kaiseki",
        seoTitle: "Kyoto Food Guide 2026: What to Eat in Kyoto",
        description: "A local's Kyoto food guide covering Nishiki Market stalls, kaiseki and shojin ryori, yudofu in Arashiyama, obanzai cooking, and Uji matcha - with real prices and neighborhoods.",
        sections: [
          {
            title: "Nishiki Market: The Kitchen of Kyoto",
            icon: "ShoppingBag",
            content: "Stretching about 400 meters through a narrow, covered arcade one block north of Shijo-dori, Nishiki Market has earned its nickname 'Kyoto's Kitchen' over centuries of trading in the city's freshest ingredients. It began as a wholesale fish market and has since evolved into a dense strip of stalls selling ready-to-eat street food alongside pickles, knives, and dried goods.\n\nLook for tako tamago - a whole baby octopus stuffed with a quail egg, skewered and glazed. Yuba (fresh tofu skin) shows up plain, dipped in soy, and folded into skewered bites. For something sweet, stalls sell matcha soft-serve, matcha dango, and warabimochi dusted in kinako. Go mid-morning on a weekday to beat crowds and catch stalls before popular items sell out.",
          },
          {
            title: "Kaiseki: Kyoto's Tea-Ceremony Cuisine",
            icon: "Star",
            content: "Kaiseki is Kyoto's signature contribution to Japanese haute cuisine, rooted in the tea ceremony. The earliest form, cha-kaiseki, was a modest light meal served before formal tea, designed to settle the stomach ahead of matcha's bitterness. It evolved into today's multi-course fine dining: appetizer, sashimi, a simmered dish, a grilled dish, steamed course, rice with pickles, and a seasonal dessert, plated to reflect the exact week of the year.\n\nKyoto kaiseki leans on kyo-yasai (heirloom vegetables), local tofu and yuba, and Kyoto's soft groundwater, which shapes the delicate dashi under nearly every course. Reserve well in advance for the respected counters in Gion and Pontocho.",
          },
          {
            title: "Shojin Ryori: Buddhist Temple Vegetarian Cooking",
            icon: "Coffee",
            content: "Shojin ryori is Kyoto's Buddhist temple cuisine - entirely plant-based, developed by Zen monks under precepts that forbid killing and pungent alliums like garlic and onion. It relies on tofu, seasonal vegetables, wild mountain plants, seaweed, and kombu dashi to build flavor without meat, fish, or animal stock.\n\nThe best place to try it is at or near the temples themselves. Tenryu-ji in Arashiyama has a well-known shojin ryori restaurant overlooking its Sogenchi Pond garden. Temples around Nanzen-ji and northern Higashiyama also have shojin-affiliated restaurants nearby. Portions are deliberately modest and mindful rather than filling.",
          },
          {
            title: "Yudofu: Simmered Tofu in Arashiyama and Nanzen-ji",
            icon: "Utensils",
            content: "Yudofu - blocks of tofu gently simmered tableside in a kombu-dashi hot pot and dipped in ponzu with scallion and bonito - is Kyoto's most understated specialty. Kyoto's soft groundwater is credited with producing an unusually delicate, silky tofu, and monks at Zen temples adopted it as a protein-rich staple compatible with Buddhist dietary restrictions.\n\nTwo neighborhoods are the classic settings: the approach to Nanzen-ji has a cluster of yudofu restaurants along the tree-lined path to the temple gate, several with garden seating; and Arashiyama, especially around Tenryu-ji and the bamboo grove, serves yudofu as part of a set course with river or garden views.",
          },
          {
            title: "Obanzai: Kyoto Home Cooking",
            icon: "Utensils",
            content: "Obanzai is Kyoto's everyday home cooking - built on using every part of a vegetable and wasting nothing. A typical spread is a table of small shared dishes: simmered kabocha squash, sesame-dressed greens, hijiki seaweed, nishin with eggplant, and tsukemono pickles, rotating daily based on what's in season.\n\nObanzai restaurants, many clustered around Pontocho, Kiyamachi-dori, and the backstreets of Nishijin, typically let you point at dishes on display or pick from a printed list - one of the more affordable, approachable ways to eat well in Kyoto without a reservation.",
          },
          {
            title: "Matcha Culture, Pontocho Nightlife, and Practical Dining Notes",
            icon: "MapPin",
            content: "Just south of Kyoto, the town of Uji is widely regarded as one of Japan's foremost matcha-producing regions, supplying much of the ceremonial-grade matcha used in Kyoto's cafes and sweets. Matcha shows up in parfaits, soft-serve, and traditional wagashi sweets served with a bowl of whisked tea.\n\nFor dinner and drinks, Pontocho - a narrow lantern-lit alley between Shijo and Sanjo along the Kamo River - and neighboring Kiyamachi-dori have Kyoto's densest concentration of izakaya and riverside dining, including seasonal kawadoko platforms over the river in summer.\n\nTipping is not customary in Japan. For budgeting: a casual meal runs roughly ¥1,000-2,000; a solid mid-range dinner ¥3,000-6,000; and a formal kaiseki dinner ¥10,000-30,000+ per person.\n\nWork these stops into your days with the [3-day Kyoto itinerary](/japan/kyoto/kyoto-3-day-itinerary), and use the [getting around Kyoto guide](/japan/kyoto/getting-around-kyoto) to hop between food neighborhoods without losing time.\n\nFor the evening, the [Kawaramachi bar crawl](/japan/kyoto/kyoto-kawaramachi-izakaya-and-bar-crawl) gets you through doors that are hard to open without Japanese. For something louder, the [sumo show with chanko hot pot and a geisha dance](/japan/kyoto/kyoto-sumo-show-chanko-hot-pot-geisha-dance) is all-you-can-eat and all-you-can-drink in the middle of the Shinkyogoku arcades.",
            tourCard: {
              slug: "kyoto-food-tour",
              title: "Kyoto: Nishiki Market and Depachika Food Tour",
              description: "A guided tasting walk through Kyoto's Kitchen and a department-store food hall.",
              price: "From USD 49.27",
              duration: "2 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497333/asiabylocals/tours/kyoto-kyoto-nishiki-market-and-depachika-food-tour/img0.jpg",
            },
          },
        ],
        faqs: [
          {
            q: "What is the best food to try in Kyoto?",
            a: "Prioritize yudofu (simmered tofu) near Nanzen-ji or Arashiyama, a kaiseki or shojin ryori set meal, obanzai home-style dishes in Pontocho, and street snacks like tako tamago and yuba at Nishiki Market.",
          },
          {
            q: "Is Nishiki Market worth visiting for food?",
            a: "Yes - it's a roughly 400-meter covered arcade of specialty food stalls where you can sample small bites like tako tamago, yuba, and matcha sweets without committing to a full sit-down meal. Go on a weekday morning to avoid the heaviest crowds.",
          },
          {
            q: "What is the difference between kaiseki and shojin ryori?",
            a: "Kaiseki is a multi-course fine-dining format rooted in the tea ceremony and can include fish and meat; shojin ryori is strictly Buddhist temple vegetarian cuisine, avoiding meat, fish, and pungent alliums, typically eaten at or near temples.",
          },
          {
            q: "Do you tip at restaurants in Kyoto?",
            a: "No. Tipping is not customary in Japan and is not expected at restaurants, izakaya, or even high-end kaiseki establishments.",
          },
          {
            q: "Where is the best area in Kyoto for dinner and drinks?",
            a: "Pontocho alley and neighboring Kiyamachi-dori, both near the Kamo River, have Kyoto's densest concentration of izakaya and riverside dining, including seasonal kawadoko platforms over the river in summer.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "What is the best food to try in Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Prioritize yudofu (simmered tofu) near Nanzen-ji or Arashiyama, a kaiseki or shojin ryori set meal, obanzai home-style dishes in Pontocho, and street snacks like tako tamago and yuba at Nishiki Market."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is Nishiki Market worth visiting for food?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes - it's a roughly 400-meter covered arcade of specialty food stalls where you can sample small bites like tako tamago, yuba, and matcha sweets without committing to a full sit-down meal. Go on a weekday morning to avoid the heaviest crowds."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What is the difference between kaiseki and shojin ryori?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Kaiseki is a multi-course fine-dining format rooted in the tea ceremony and can include fish and meat; shojin ryori is strictly Buddhist temple vegetarian cuisine, avoiding meat, fish, and pungent alliums, typically eaten at or near temples."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Do you tip at restaurants in Kyoto?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "No. Tipping is not customary in Japan and is not expected at restaurants, izakaya, or even high-end kaiseki establishments."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Where is the best area in Kyoto for dinner and drinks?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Pontocho alley and neighboring Kiyamachi-dori, both near the Kamo River, have Kyoto's densest concentration of izakaya and riverside dining, including seasonal kawadoko platforms over the river in summer."
                                                  }
                                        }
                              ]
                    }
          ]
},
        fastFacts: [
          {
            icon: "MapPin",
            label: "Nishiki Market length",
            value: "~400m covered arcade",
          },
          {
            icon: "Utensils",
            label: "Signature dish",
            value: "Yudofu (simmered tofu)",
          },
          {
            icon: "Coffee",
            label: "Nearby matcha region",
            value: "Uji",
          },
          {
            icon: "Star",
            label: "Mid-range dinner",
            value: "¥3,000-6,000 / person",
          },
        ],
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787497333/asiabylocals/tours/kyoto-kyoto-nishiki-market-and-depachika-food-tour/img0.jpg",
      };
        case "kinkaku-ji-guide":
      return {
        title: "Kinkaku-ji: The Golden Pavilion Is Seventy Years Old",
        seoTitle: "Kinkaku-ji Golden Pavilion Guide",
        description: "The building you photograph was finished in 1955, after a monk burned the original down in 1950. What that means for the visit, and how to see it without the crowd.",
        fastFacts: [
          { icon: "flame", label: "The original", value: "Burned down on 2 July 1950, deliberately, by a novice monk" },
          { icon: "hammer", label: "What stands now", value: "A 1955 reconstruction — the gold leaf was renewed again in 1987" },
          { icon: "clock", label: "Time needed", value: "45 minutes. The route is one-way and does not let you linger" },
          { icon: "users", label: "Best hour", value: "At opening, around 9am, or in the last hour before closing" },
        ],
        sections: [
          {
            title: "The Building Burned Down and Nobody Mentions It",
            icon: "flame",
            content: "Kinkaku-ji is on every Kyoto list and almost none of them tell you the central fact: **the pavilion you are looking at was completed in 1955.**\n\nOn 2 July 1950 a 22-year-old novice monk at the temple set fire to it and attempted to take his own life on the hill behind. The pavilion, and the statues inside it, were destroyed. The reconstruction was completed five years later, and the gold leaf was renewed and thickened again in 1987.\n\nThe event became one of the most examined incidents in modern Japanese culture — Yukio Mishima's novel *The Temple of the Golden Pavilion* is built on it, as is Mizoguchi's film *Conflagration*. Knowing this changes the visit. What you are seeing is not a fourteenth-century survival; it is a country's decision about how to respond to losing one.\n\nThat is not a reason to skip it. It is a reason to look at it properly rather than photographing it and moving on.",
            tourCard: K_CLASSIC,
          },
          {
            title: "How the Visit Actually Works",
            icon: "footprints",
            content: "Kinkaku-ji is a **one-way loop, and a short one**. You enter, follow a fixed path around the pond, get the famous view from the near shore, continue up past the Sekkatei teahouse and out through the exit. There is no wandering and no going back for a second look.\n\nYou also cannot enter the pavilion. It has never been open to visitors in the modern era — it is a reliquary hall, not a building you walk through. The whole visit is exterior.\n\nThat is why it takes about forty-five minutes and why people who allow two hours end up confused. Plan it as a stop, not a destination. The admission ticket, incidentally, is printed as a paper *ofuda* charm rather than a ticket stub — keep it.",
            tourCard: K_MORNING,
          },
          {
            title: "Timing Is the Whole Game",
            icon: "clock",
            content: "The pond-side viewpoint is a single narrow spot with a railing, and everyone funnels through it. Between about 10am and 3pm it is three deep and you will queue to stand at the front.\n\n**Go at opening.** Kinkaku-ji opens at 9am, earlier than most Kyoto temples, and the first thirty minutes are a different experience — particularly on a still morning, when the pond gives the full reflection that most photographs are actually of.\n\nThe late slot before closing works too and is less well known. What does not work is the middle of the day in autumn, when Kinkaku-ji, Kiyomizu-dera and Arashiyama are all simultaneously at capacity.\n\nIn **snow**, this is arguably the single best sight in Japan — gold on white — and Kyoto gets a handful of settling snowfalls most winters. If you are here and it snows overnight, drop your plans and go.",
            tourCard: K_MORNING,
          },
          {
            title: "What to Combine It With",
            icon: "route",
            content: "Kinkaku-ji sits in the **north-west** of the city, away from the Higashiyama and Gion cluster on the east side. Crossing between them eats an hour, so pair it with what is nearby rather than with the big eastern sights.\n\n**Ryoan-ji**, with the famous fifteen-stone dry garden, is a fifteen-minute walk or a short bus. **Ninna-ji** is just beyond it. Those three make a coherent north-west morning and almost nobody does all three, despite them being in a line.\n\nThe city bus is the standard way here and it is often full. A bike changes this — Kyoto is flat, and the north-west temples are far more pleasant to reach by bicycle than by standing on a packed bus for thirty-five minutes.",
            tourCard: K_BIKE,
          },
        ],
        faqs: [
          { q: "Is Kinkaku-ji the original building?", a: "No. A novice monk burned the pavilion down on 2 July 1950. What stands today is a reconstruction completed in 1955, with the gold leaf renewed again in 1987." },
          { q: "Can you go inside the Golden Pavilion?", a: "No. Kinkaku-ji is a reliquary hall and is not open to visitors — the entire experience is from the outside, on a one-way path around the pond." },
          { q: "How long does Kinkaku-ji take?", a: "About 45 minutes. The route is a fixed one-way loop with no backtracking, so it is a stop rather than a half-day destination." },
          { q: "What is the best time to visit Kinkaku-ji?", a: "At opening, around 9am, when the pond is still and the reflection is clearest, or in the final hour before closing. Between 10am and 3pm the single pond-side viewpoint is heavily congested." },
          { q: "What can I combine with Kinkaku-ji?", a: "Ryoan-ji and Ninna-ji, both a short walk or bus away in the same north-west corner. Avoid pairing it with Higashiyama or Gion in the same block of time — they are on opposite sides of the city." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Kinkaku-ji the original building?", acceptedAnswer: { "@type": "Answer", text: "No. A novice monk burned the pavilion down on 2 July 1950. What stands today is a reconstruction completed in 1955, with the gold leaf renewed again in 1987." } },
            { "@type": "Question", name: "Can you go inside the Golden Pavilion?", acceptedAnswer: { "@type": "Answer", text: "No. Kinkaku-ji is a reliquary hall and is not open to visitors — the entire experience is from the outside, on a one-way path around the pond." } },
            { "@type": "Question", name: "How long does Kinkaku-ji take?", acceptedAnswer: { "@type": "Answer", text: "About 45 minutes. The route is a fixed one-way loop with no backtracking, so it is a stop rather than a half-day destination." } },
            { "@type": "Question", name: "What is the best time to visit Kinkaku-ji?", acceptedAnswer: { "@type": "Answer", text: "At opening, around 9am, when the pond is still and the reflection is clearest, or in the final hour before closing. Between 10am and 3pm the single pond-side viewpoint is heavily congested." } },
            { "@type": "Question", name: "What can I combine with Kinkaku-ji?", acceptedAnswer: { "@type": "Answer", text: "Ryoan-ji and Ninna-ji, both a short walk or bus away in the same north-west corner. Avoid pairing it with Higashiyama or Gion in the same block of time — they are on opposite sides of the city." } },
          ],
        },
        heroImage: K_CLASSIC.image,
      };

    case "kiyomizu-dera-guide":
      return {
        title: "Kiyomizu-dera: The Stage, the Water, and the Hill You Climb First",
        seoTitle: "Kiyomizu-dera Guide",
        description: "A wooden stage thirteen metres up built without nails, a waterfall you queue to drink from, and the steepest tourist approach in Kyoto. How to do it properly.",
        fastFacts: [
          { icon: "landmark", label: "The stage", value: "Roughly 13 m above the hillside, on a joined timber frame using no nails" },
          { icon: "droplet", label: "Otowa waterfall", value: "Three streams; you are meant to drink from one, not all three" },
          { icon: "mountain", label: "The approach", value: "A steep 10-15 minute climb up Matsubara-dori from the bus stop" },
          { icon: "clock", label: "Best hour", value: "Opens at 6am — the earliest major temple in Kyoto" },
        ],
        sections: [
          {
            title: "It Opens at Six in the Morning",
            icon: "sunrise",
            content: "This is the most useful fact about Kiyomizu-dera and it is buried in most guides: **the temple opens at 6:00am**, hours before anything else in Kyoto.\n\nThat single detail solves the biggest problem with the place. By ten in the morning the approach streets are shoulder to shoulder, the stage is a slow-moving queue, and photographs are of other people's phones. At six-thirty the same hill is nearly empty, the light is coming up over the city, and you can stand on the stage alone.\n\nIt is genuinely worth the alarm. If you do one early start in Kyoto, do this one — not Fushimi Inari, which is open twenty-four hours and can be done at any odd hour, and not Kinkaku-ji, which does not open until nine.",
            tourCard: K_MORNING,
          },
          {
            title: "The Stage, and Why It Has No Nails",
            icon: "landmark",
            content: "The main hall's veranda — the *butai*, or stage — projects out over the hillside about thirteen metres up, carried on a lattice of zelkova pillars joined without a single nail. The joinery is the structure.\n\nIt was built for performance: sacred dance and music offered towards the Kannon enshrined inside, with the city as the backdrop. The Japanese expression *Kiyomizu no butai kara tobioriru* — 'to jump off the stage at Kiyomizu' — means to take a decisive leap, and it comes from an Edo-period belief that surviving the jump would grant a wish. Records suggest a few hundred people actually tried it. It was banned in the 1870s.\n\nThe hall came through a multi-year roof restoration that finished around 2020, so the cypress-bark roof you see now is freshly rebuilt rather than weathered. If you saw photos of it wrapped in scaffolding, that period is over.",
            tourCard: K_CLASSIC,
          },
          {
            title: "The Waterfall: Pick One Stream",
            icon: "droplet",
            content: "Below the stage, the **Otowa waterfall** splits into three channels, and there is usually a queue with long-handled cups.\n\nThe three streams are popularly associated with longevity, success in study, and fortune in love. The convention is that you drink from **one** — choosing all three is considered greedy and, by the same folklore, cancels the benefit. Whether you take that seriously or not, drinking from one and moving on is also what keeps the queue moving.\n\nThe temple's name comes from this water: *kiyomizu* means pure water, and the spring is why a temple was founded on this spot in 778, long before the stage or the city around it.",
            tourCard: K_NIGHT,
          },
          {
            title: "The Approach Is Half the Visit",
            icon: "footprints",
            content: "You reach Kiyomizu-dera by climbing, and the climb is the part people remember. **Matsubara-dori**, and the lanes of **Sannenzaka** and **Ninenzaka** that branch off it, are preserved stone-paved streets of wooden shopfronts — pottery, pickles, yatsuhashi cinnamon sweets, matcha soft serve.\n\nIt is steep and it is busy. Sannenzaka literally means 'three-year slope', and local superstition holds that a fall there brings three years of bad luck — a joke with a practical basis, because the stones are worn smooth and genuinely slippery in rain.\n\nDo the climb slowly on the way up and shop on the way down. Coming down these lanes towards Yasaka Shrine and Gion in the late afternoon is one of the best walks in the city, and it links the whole eastern side into a single route rather than three separate bus journeys.",
            tourCard: K_BIKE,
          },
        ],
        faqs: [
          { q: "What time does Kiyomizu-dera open?", a: "6:00am — the earliest of Kyoto's major temples. Arriving between 6 and 7:30 means an almost empty stage and approach, compared with heavy crowds from mid-morning." },
          { q: "Was Kiyomizu-dera really built without nails?", a: "The main hall's stage is carried on a frame of zelkova pillars joined by traditional joinery rather than nails. The hall completed a multi-year roof restoration around 2020, so the cypress-bark roof is newly rebuilt." },
          { q: "How many streams should I drink from at Otowa waterfall?", a: "One. The three streams are associated with longevity, study and love, and drinking from all three is traditionally considered greedy — and it holds up the queue." },
          { q: "Is the walk up to Kiyomizu-dera steep?", a: "Yes — 10 to 15 minutes uphill from the bus stop along Matsubara-dori, with the Sannenzaka and Ninenzaka stone lanes branching off. The stones are worn and slippery in rain." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What time does Kiyomizu-dera open?", acceptedAnswer: { "@type": "Answer", text: "6:00am — the earliest of Kyoto's major temples. Arriving between 6 and 7:30 means an almost empty stage and approach, compared with heavy crowds from mid-morning." } },
            { "@type": "Question", name: "Was Kiyomizu-dera really built without nails?", acceptedAnswer: { "@type": "Answer", text: "The main hall's stage is carried on a frame of zelkova pillars joined by traditional joinery rather than nails. The hall completed a multi-year roof restoration around 2020, so the cypress-bark roof is newly rebuilt." } },
            { "@type": "Question", name: "How many streams should I drink from at Otowa waterfall?", acceptedAnswer: { "@type": "Answer", text: "One. The three streams are associated with longevity, study and love, and drinking from all three is traditionally considered greedy — and it holds up the queue." } },
            { "@type": "Question", name: "Is the walk up to Kiyomizu-dera steep?", acceptedAnswer: { "@type": "Answer", text: "Yes — 10 to 15 minutes uphill from the bus stop along Matsubara-dori, with the Sannenzaka and Ninenzaka stone lanes branching off. The stones are worn and slippery in rain." } },
          ],
        },
        heroImage: K_MORNING.image,
      };

    case "kyoto-autumn-foliage-guide":
      return {
        title: "Kyoto in Autumn: When the Colour Peaks and Where to Stand",
        seoTitle: "Kyoto Autumn Foliage Guide",
        description: "Kyoto's autumn is later than most of Japan and shorter than people expect. When it actually peaks, which temples light up at night, and how to handle the crowds.",
        fastFacts: [
          { icon: "leaf", label: "Peak", value: "Mid to late November in the city; earlier in the northern hills" },
          { icon: "mountain", label: "Hills first", value: "Ohara and Kurama turn roughly a week before the city centre" },
          { icon: "moon", label: "Night illuminations", value: "Many temples open after dark for a few weeks only, with separate tickets" },
          { icon: "users", label: "Crowds", value: "Kyoto's single busiest tourist period, alongside cherry blossom" },
        ],
        sections: [
          {
            title: "Kyoto Turns Late, and That Is the Useful Part",
            icon: "calendar",
            content: "Autumn colour sweeps Japan from north to south over about two months. Hokkaido turns in early October; Kyoto is near the end of the sequence, usually **peaking mid to late November** and often holding into the first days of December.\n\nThat lateness is genuinely useful for planning. A trip that is too late for the Japanese Alps or Tohoku can still be perfectly timed for Kyoto, which is why so many autumn itineraries finish here rather than starting here.\n\nWithin Kyoto there is a second layer of sequencing by elevation. The northern hill villages — **Ohara**, **Kurama**, **Takao** — turn roughly a week ahead of the city floor. If you arrive and the city maples are still green, go north for a day; if you arrive late and the city has dropped, the low-lying gardens hold longer. Either way you are rarely completely out of luck within a two-week window.",
            tourCard: K_FOLIAGE,
          },
          {
            title: "The Night Illuminations Are a Separate Event",
            icon: "moon",
            content: "For a few weeks each autumn a number of temples reopen after dark and light the maples. This is not a general policy — it is specific temples, specific date ranges published each year, and usually a **separate admission** from the daytime ticket.\n\nThe experience is genuinely different: the trees are lit from below and reflected in dark ponds, and the crowd, while large, moves along a defined route. **Kiyomizu-dera**, **Kodai-ji** and **Eikan-do** are among the best known for it; the northern Ohara temples and Arashiyama also run their own.\n\nTwo practical points. Dates change every year with the forecast, so check the current season rather than an old blog. And queues form before opening — being in line fifteen minutes early is the difference between walking in and standing on a street for forty minutes.",
            tourCard: K_NIGHT,
          },
          {
            title: "Where to Go When Everywhere Is Full",
            icon: "users",
            content: "Autumn is Kyoto's busiest period alongside cherry blossom, and the famous places behave accordingly. **Tofuku-ji**'s Tsutenkyo bridge is the most photographed autumn view in the city and consequently is a managed one-way queue at peak, with photography stopped on the bridge itself.\n\nThe workable strategy is time, not place. Almost every major temple is calm for the first hour after opening and again in the last hour, and brutal from 10am to 3pm. If your only free time is midday, deliberately choose the second tier — **Shoren-in**, **Konchi-in**, the garden temples around Nanzen-ji — which have real maples and a fraction of the load.\n\nThe northern hills are the other release valve. **Ohara**, an hour out by bus, gives you Sanzen-in's moss and maple garden in something close to quiet even at the height of the season.",
            tourCard: K_MORNING,
          },
          {
            title: "What Else November Gets You",
            icon: "sparkles",
            content: "Beyond the leaves, November is arguably the best month to be in Kyoto full stop. Daytime temperatures sit in a comfortable range for walking all day, humidity has gone, and the light is low and warm from mid-afternoon.\n\nIt is also the month when Kyoto's seasonal food is at its most distinctive — matsutake mushrooms, chestnut sweets, hot *yudofu* tofu hotpot at the temple restaurants around Nanzen-ji, which exists precisely because it suits this weather.\n\nThe trade is cost and availability. Accommodation prices in Kyoto in late November behave like a festival period, and the good ryokan sell out months out. If November is the plan, book the room before you book anything else.",
            tourCard: K_FOOD,
          },
        ],
        faqs: [
          { q: "When is the best time to see autumn colour in Kyoto?", a: "Mid to late November for the city, often holding into early December. The northern hill areas — Ohara, Kurama, Takao — turn about a week earlier, so you have a two-week window overall." },
          { q: "Do Kyoto temples light up the autumn leaves at night?", a: "Some do, for a few weeks each year, with published date ranges and a separate admission from the daytime ticket. Kiyomizu-dera, Kodai-ji and Eikan-do are among the best known. Dates change annually, so check the current season." },
          { q: "How do I avoid the autumn crowds in Kyoto?", a: "Go in the first hour after opening or the last before closing — most temples are calm then and heaving from 10am to 3pm. For midday, choose second-tier gardens like Shoren-in and the Nanzen-ji sub-temples, or head an hour north to Ohara." },
          { q: "Is Kyoto's autumn later than the rest of Japan?", a: "Yes. Colour moves north to south over about two months, and Kyoto sits near the end of it. A trip too late for Tohoku or the Alps is often perfectly timed for Kyoto." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "When is the best time to see autumn colour in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "Mid to late November for the city, often holding into early December. The northern hill areas — Ohara, Kurama, Takao — turn about a week earlier, so you have a two-week window overall." } },
            { "@type": "Question", name: "Do Kyoto temples light up the autumn leaves at night?", acceptedAnswer: { "@type": "Answer", text: "Some do, for a few weeks each year, with published date ranges and a separate admission from the daytime ticket. Kiyomizu-dera, Kodai-ji and Eikan-do are among the best known. Dates change annually, so check the current season." } },
            { "@type": "Question", name: "How do I avoid the autumn crowds in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "Go in the first hour after opening or the last before closing — most temples are calm then and heaving from 10am to 3pm. For midday, choose second-tier gardens like Shoren-in and the Nanzen-ji sub-temples, or head an hour north to Ohara." } },
            { "@type": "Question", name: "Is Kyoto's autumn later than the rest of Japan?", acceptedAnswer: { "@type": "Answer", text: "Yes. Colour moves north to south over about two months, and Kyoto sits near the end of it. A trip too late for Tohoku or the Alps is often perfectly timed for Kyoto." } },
          ],
        },
        heroImage: K_FOLIAGE.image,
      };

    case "kyoto-cherry-blossom-guide":
      return {
        title: "Cherry Blossom in Kyoto: A One-Week Window and How to Use It",
        seoTitle: "Kyoto Cherry Blossom Guide",
        description: "Kyoto's sakura peak usually lands in the first week of April and lasts about a week. Where to go on each day of it, and what to do if you have arrived at the wrong time.",
        fastFacts: [
          { icon: "flower", label: "Typical peak", value: "Around late March to the first week of April, varying yearly" },
          { icon: "clock", label: "How long", value: "Roughly a week from full bloom to petal fall, weather permitting" },
          { icon: "wind", label: "The risk", value: "One day of hard rain or wind can end it early" },
          { icon: "calendar", label: "Backup", value: "Late-blooming varieties at Ninna-ji and Mount Yoshino extend the season" },
        ],
        sections: [
          {
            title: "The Window Is Short and the Forecast Moves",
            icon: "clock",
            content: "Kyoto's cherry blossom is not a season, it is roughly **a week**. Full bloom typically arrives around the end of March or the first days of April, and the trees hold for about seven days before the petals go — faster if there is heavy rain or wind.\n\nThe date moves year to year by up to a fortnight depending on the winter, and the official forecasts are only issued and refined a few weeks out. This creates the central planning problem: flights and hotels are booked months ahead, and the blossom is not confirmed until long after.\n\nThe honest advice is to **book the first week of April and accept the variance**, then use the sequencing tricks below if you land early or late. Anyone promising you an exact date in January is guessing.",
            tourCard: K_MORNING,
          },
          {
            title: "If You Are Early or Late, There Are Answers",
            icon: "lightbulb",
            content: "Not all cherries bloom together, and Kyoto's planting is varied enough to buy you days at either end.\n\n**Early**: weeping cherries (*shidarezakura*) generally come out before the standard Somei-Yoshino. Maruyama Park's great weeping cherry and the gardens at the Imperial Palace are the classic early options.\n\n**Late**: **Ninna-ji** is the famous one — its Omuro cherries are a low-growing, late-flowering variety that typically peaks a week or more after the rest of the city has finished. If everything else has dropped, go there.\n\n**Later still**: **Mount Yoshino** in Nara, about ninety minutes away, has 30,000 trees banded up a mountainside that bloom in sequence from bottom to top, stretching its own season to a fortnight. It is the standard rescue plan for a mistimed Kansai trip.",
            tourCard: K_CLASSIC,
          },
          {
            title: "Where to Actually Stand",
            icon: "map-pin",
            content: "The **Philosopher's Path** — a canal-side walk between Ginkaku-ji and Nanzen-ji, lined the whole way with cherry trees — is the signature Kyoto sakura walk and it is packed at peak. Go at dawn; at 7am it is transformed.\n\n**Maruyama Park** beside Yasaka Shrine is where Kyoto goes to picnic under the trees, and its lit weeping cherry at night is the city's most famous single tree. It is loud, food-stalled and social rather than serene, which is the point of *hanami*.\n\n**Arashiyama** puts blossom along the Katsura river against the mountains, and the **Keage Incline** — a disused railway slope near Nanzen-ji — is free, walkable on the sleepers, and photogenic in a way the temple gardens are not.\n\nFor the least crowded good option, the **Kamo river** banks run for kilometres through the middle of the city with cherries most of the way and no admission, no gate and no queue.",
            tourCard: K_BIKE,
          },
          {
            title: "What Peak Season Costs You",
            icon: "wallet",
            content: "Sakura week is the most expensive and most crowded week of Kyoto's year, alongside late November. Hotel rates multiply, the good ryokan are gone months ahead, and the trains from Tokyo run full.\n\nIt also overlaps with the tail of Japan's own domestic travel, so you are competing with a large local crowd, not just international visitors. Restaurant reservations in Gion and Pontocho need to be made well in advance rather than on the day.\n\nIf the blossom is not the specific reason for the trip, **do not come this week**. Kyoto in mid-May or early June — after the crowds, with the fresh maple green and the moss gardens at their best — is a far better city to actually spend time in, and costs a fraction of it.",
            tourCard: K_EVENING,
          },
        ],
        faqs: [
          { q: "When do cherry blossoms bloom in Kyoto?", a: "Usually from around the end of March into the first week of April, with full bloom lasting roughly a week. The exact date shifts year to year by up to two weeks and is only forecast a few weeks in advance." },
          { q: "What if I arrive after the cherry blossom has finished in Kyoto?", a: "Go to Ninna-ji, whose late-flowering Omuro cherries typically peak a week or more after the rest of the city. Failing that, Mount Yoshino in Nara blooms in elevation bands over about a fortnight and is roughly ninety minutes away." },
          { q: "Where is the best cherry blossom spot in Kyoto?", a: "The Philosopher's Path for the classic walk, Maruyama Park for night viewing and picnics, Arashiyama for blossom against the mountains, and the Kamo river banks for the least crowded option with no admission." },
          { q: "Is Kyoto worth visiting outside cherry blossom season?", a: "Yes, and it is a better city to spend time in. Mid-May and early June bring fresh maple green and the moss gardens at their peak, with a fraction of the crowds and cost of sakura week." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "When do cherry blossoms bloom in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "Usually from around the end of March into the first week of April, with full bloom lasting roughly a week. The exact date shifts year to year by up to two weeks and is only forecast a few weeks in advance." } },
            { "@type": "Question", name: "What if I arrive after the cherry blossom has finished in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "Go to Ninna-ji, whose late-flowering Omuro cherries typically peak a week or more after the rest of the city. Failing that, Mount Yoshino in Nara blooms in elevation bands over about a fortnight and is roughly ninety minutes away." } },
            { "@type": "Question", name: "Where is the best cherry blossom spot in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "The Philosopher's Path for the classic walk, Maruyama Park for night viewing and picnics, Arashiyama for blossom against the mountains, and the Kamo river banks for the least crowded option with no admission." } },
            { "@type": "Question", name: "Is Kyoto worth visiting outside cherry blossom season?", acceptedAnswer: { "@type": "Answer", text: "Yes, and it is a better city to spend time in. Mid-May and early June bring fresh maple green and the moss gardens at their peak, with a fraction of the crowds and cost of sakura week." } },
          ],
        },
        heroImage: K_MORNING.image,
      };

    case "nishiki-market-guide":
      return {
        title: "Nishiki Market: What to Eat, and the Rule That Changed",
        seoTitle: "Nishiki Market Guide",
        description: "Four hundred metres of covered food stalls in central Kyoto. What is actually worth eating, and why you should not walk and eat at the same time.",
        fastFacts: [
          { icon: "map-pin", label: "Where", value: "A covered arcade running about 400 m, one block north of Shijo-dori" },
          { icon: "clock", label: "Hours", value: "Most stalls roughly 9am to 6pm; individual closing days vary" },
          { icon: "alert-triangle", label: "Etiquette", value: "Eat at the stall you bought from — walking while eating is discouraged" },
          { icon: "utensils", label: "Age", value: "A fish market on this site for centuries; 'Kyoto's kitchen'" },
        ],
        sections: [
          {
            title: "Do Not Walk and Eat",
            icon: "alert-triangle",
            content: "This is the thing to know before you arrive. Nishiki has actively discouraged **walking while eating** — *tabearuki* — for years now, with signs along the arcade asking people to eat at or beside the stall they bought from.\n\nIt is not arbitrary. The arcade is narrow, it gets extremely dense, and a moving crowd holding open skewers and sauce produces exactly the mess and damage you would expect. Many stalls now provide a small standing counter or a bin next to the shop for precisely this reason.\n\nSo the correct rhythm is: buy one thing, stand, eat it, bin the stick, move on. It is slower than grazing and it is the difference between being a welcome customer and being the problem the signs are about.",
            tourCard: K_NISHIKI,
          },
          {
            title: "What Is Actually Worth Eating",
            icon: "utensils",
            content: "Nishiki has both genuinely old Kyoto food businesses and stalls that exist purely for tourists. The distinction is usually visible: the specialists sell one category and sell it deep.\n\nThe things worth queuing for are the Kyoto specialities rather than the generic street food. **Tsukemono** — Kyoto's pickles, the city's most serious preserved-food tradition, sold by the tub with tasting slices offered. **Tamagoyaki**, rolled omelette cut warm and eaten in slices. **Yuba**, the delicate skin lifted from simmering soymilk, which is a Kyoto temple-cuisine staple and hard to find fresh anywhere else. **Fresh soy milk doughnuts**, **matcha** in every form, and grilled skewers of seafood.\n\nWhat to skip: anything wrapped in plastic that could have come from a convenience store, and the whole-crab-on-a-stick style items that photograph better than they taste.",
            tourCard: K_FOOD,
          },
          {
            title: "Go Before Eleven",
            icon: "clock",
            content: "Nishiki is 400 metres long and about three and a half metres wide in places. From late morning it fills to the point where you shuffle, and by mid-afternoon in peak season it can be genuinely unpleasant.\n\nMost stalls open around **9am** and the first two hours are the good ones — stock is fresh, the shopkeepers have time to explain things, and you can see the produce rather than the back of someone's head.\n\nNote also that individual stalls take their own closing days, often mid-week, and it is a market rather than a food court — plenty of shops sell raw fish, knives, dashi and pickles to cook with, not snacks. That mix is exactly what makes it a real market, but it means not every shop is there to feed you on the spot.",
            tourCard: K_NISHIKI,
          },
          {
            title: "What Is Around It",
            icon: "route",
            content: "Nishiki runs parallel to **Shijo-dori**, Kyoto's main shopping street, and ends near **Teramachi** and **Shinkyogoku**, two covered shopping arcades that cross it. That whole block is the commercial heart of the city and is walkable in an afternoon.\n\nAt the eastern end sits **Nishiki Tenmangu**, a small shrine wedged tightly between shopfronts with lanterns down both sides — an easy thing to miss and a good marker for the end of the arcade.\n\nFrom there **Pontocho**, the narrow lane of restaurants along the Kamo river, is a few minutes' walk and is where to go for dinner after grazing here in the morning. Doing Nishiki early, the city-centre arcades in the afternoon and Pontocho at night is one of the better non-temple days in Kyoto.",
            tourCard: K_EVENING,
          },
        ],
        faqs: [
          { q: "Can you eat while walking in Nishiki Market?", a: "It is discouraged, with signs along the arcade asking visitors not to. The arcade is narrow and gets very crowded. Buy one item, eat it at or beside the stall, dispose of the stick there, then move on." },
          { q: "What should I eat at Nishiki Market?", a: "Kyoto specialities rather than generic street food — tsukemono pickles, tamagoyaki rolled omelette, fresh yuba tofu skin, soy milk doughnuts and matcha. Skip anything pre-wrapped that could have come from a convenience store." },
          { q: "What time should I go to Nishiki Market?", a: "Around opening, roughly 9am. The first two hours are the least crowded and the stock is freshest. From late morning the 400-metre arcade fills to a shuffle." },
          { q: "Is Nishiki Market only for tourists?", a: "No. It is a working market that has been on this site for centuries and still sells raw fish, dashi, knives and pickles to people cooking at home, alongside the snack stalls." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Can you eat while walking in Nishiki Market?", acceptedAnswer: { "@type": "Answer", text: "It is discouraged, with signs along the arcade asking visitors not to. The arcade is narrow and gets very crowded. Buy one item, eat it at or beside the stall, dispose of the stick there, then move on." } },
            { "@type": "Question", name: "What should I eat at Nishiki Market?", acceptedAnswer: { "@type": "Answer", text: "Kyoto specialities rather than generic street food — tsukemono pickles, tamagoyaki rolled omelette, fresh yuba tofu skin, soy milk doughnuts and matcha. Skip anything pre-wrapped that could have come from a convenience store." } },
            { "@type": "Question", name: "What time should I go to Nishiki Market?", acceptedAnswer: { "@type": "Answer", text: "Around opening, roughly 9am. The first two hours are the least crowded and the stock is freshest. From late morning the 400-metre arcade fills to a shuffle." } },
            { "@type": "Question", name: "Is Nishiki Market only for tourists?", acceptedAnswer: { "@type": "Answer", text: "No. It is a working market that has been on this site for centuries and still sells raw fish, dashi, knives and pickles to people cooking at home, alongside the snack stalls." } },
          ],
        },
        heroImage: K_NISHIKI.image,
      };
    case "uji-tea-guide":
      return {
        title: "Uji: The Town That Made Japanese Tea, Twenty Minutes from Kyoto",
        seoTitle: "Uji Tea Guide, Kyoto (2026)",
        description: "Where matcha and gyokuro were invented, why shading the plants changes everything, and how to spend half a day in Uji without joining a queue.",
        fastFacts: [
          { icon: "Train", label: "From Kyoto Station", value: "About 20 minutes by JR Nara line" },
          { icon: "Star", label: "Known for", value: "Matcha, gyokuro and Byodo-in" },
          { icon: "Clock", label: "Time needed", value: "Half a day" },
          { icon: "Wallet", label: "Tea museum experience", value: "From about $28" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "Uji is twenty minutes south of Kyoto Station on the JR Nara line, and it is where Japanese tea as the world knows it was worked out. Tea plants arrived from China with Buddhist monks; **the techniques that produce matcha and gyokuro were developed here**, and the town has supplied the tea used in formal ceremony for centuries.\n\nMost visitors come for **Byodo-in**, the eleventh-century Phoenix Hall that is on the back of the ten-yen coin, spend an hour, and leave without engaging with the tea at all. That is a missed opportunity, because the tea is the more distinctive thing — Byodo-in is one great building among many in the Kyoto area, while Uji tea has no real equivalent anywhere.\n\nHalf a day covers both comfortably: the temple, the riverside, a tea experience, and a walk down the shopping street where every second shop sells matcha in some form.\n\nThe most useful thing you can do here is **grind your own matcha on a stone mill**. It takes far longer than anyone expects, and doing it once explains the price of good matcha permanently. Our [Chazuna tea museum session](/japan/kyoto/uji-tea-museum-and-matcha-grinding-experience) includes museum entry and the grinding, and you drink what you make.",
            tourCard: TOUR_CARD_UJI_TEA,
          },
          {
            title: "Why Uji Tea Is Different: Shading",
            icon: "Info",
            content: "The technique that separates Uji's tea from ordinary green tea is **covering the plants before harvest**. For roughly three to four weeks, the bushes are shaded from direct sun with reed screens or cloth.\n\nDeprived of light, the plant produces more chlorophyll and more of the amino acid theanine, and converts less of it into catechins. The practical result is a deeper green colour, a much stronger savoury sweetness — umami — and far less of the bitterness and astringency you get in unshaded tea.\n\nThat single process produces the two premium categories:\n\n| Tea | What it is | How it is drunk |\n|---|---|---|\n| **Gyokuro** | Shaded leaf, rolled and dried | Brewed as leaf, at low temperature, very concentrated |\n| **Matcha** | Shaded leaf, deveined, dried flat as tencha, then stone-ground | Whisked into water — you drink the whole leaf |\n| **Sencha** | Unshaded leaf | Brewed hotter, brisker, more astringent |\n\nMatcha is the one where the difference is most obvious, because you consume the leaf rather than an infusion of it. It is also why matcha has a shelf life measured in weeks after opening and should be bought in small tins.",
          },
          {
            title: "The Stone Mill, and What It Explains",
            icon: "Clock",
            content: "Ceremonial matcha is not powdered in a machine. It is ground between two granite stones, slowly, because heat and speed destroy the aroma and dull the colour.\n\nThe number that changes people's minds is the rate: **a stone mill produces roughly forty grams of matcha in an hour**. Turn the handle yourself for ten minutes and you have made a few grams, your arm aches, and the economics of a 4,000-yen tin of good matcha suddenly make complete sense.\n\nThat is the argument for doing the grinding rather than just drinking the tea. It is also, incidentally, the best explanation of why cheap matcha is cheap — it is either machine-ground, made from unshaded leaf, or both.\n\nThe [tea museum at Chazuna](/japan/kyoto/uji-tea-museum-and-matcha-grinding-experience) in the Historical Park of Tea runs this with an instructor in English or Japanese, alongside hands-on exhibits on how the leaf is grown and processed, for about the price of two coffees in central Kyoto.",
          },
          {
            title: "What Else to Do in Uji",
            icon: "MapPin",
            content: "**Byodo-in.** The Phoenix Hall dates from 1053 and survives largely intact, which is rare — most of Kyoto's great buildings are rebuilds. It sits on a reflecting pond and was designed to represent the Pure Land paradise. The separate museum holds the original phoenix figures and bodhisattva carvings. Entry to the grounds and to the hall's interior are ticketed separately.\n\n**The Uji River.** The bridge here is one of the oldest crossing points in Japan and the riverbank walk is genuinely pleasant, with the Ujigami Shrine — a UNESCO listing, and among the oldest surviving shrine buildings in the country — on the far bank.\n\n**Byodo-in Omotesando**, the approach street, is lined with tea shops. Free tasting is common, the good shops will explain the grades, and this is a considerably better place to buy matcha than a Kyoto department store.\n\n**Matcha in everything** is a local industry: soba, soft-serve, parfait, warabimochi. The soft-serve is the low-risk introduction; the parfait is the commitment.",
          },
          {
            title: "Planning It",
            icon: "Train",
            content: "**Getting there.** JR Nara line from Kyoto Station to Uji, about twenty minutes on a rapid service. The Keihan line from Gion-Shijo also runs to Keihan Uji, which is convenient if you are staying in Higashiyama.\n\n**Combining it.** Uji sits between Kyoto and Nara, so it works as a stop on a day that ends in Nara rather than as a there-and-back. Several coach day trips use it that way, including our [Nara Deer Park and Uji tea town coach trip](/japan/nara/nara-park-coach-full-day-tour) from Osaka.\n\n**Timing.** Mornings are quieter at Byodo-in. The tea shops are open through the afternoon.\n\n**Buying tea to take home.** Matcha oxidises quickly once opened — buy a small tin, keep it sealed and cold, and use it within a few weeks. Gyokuro and sencha keep far better and travel more forgivingly, so if you want one thing that will still be good in three months, buy leaf rather than powder.",
          },
        ],
        faqs: [
          { q: "How do I get to Uji from Kyoto?", a: "**About twenty minutes on the JR Nara line** from Kyoto Station, or the Keihan line from Gion-Shijo to Keihan Uji if you are staying in Higashiyama." },
          { q: "Why is Uji tea considered the best?", a: "The plants are **shaded for three to four weeks before harvest**, which raises theanine and lowers catechins — deeper colour, much more umami, far less bitterness. That single technique produces both gyokuro and matcha." },
          { q: "What is the difference between matcha and gyokuro?", a: "Both come from shaded leaf. **Gyokuro is brewed as leaf** at low temperature; **matcha is deveined, dried as tencha and stone-ground**, then whisked into water — so you drink the whole leaf rather than an infusion." },
          { q: "How long does it take to grind matcha?", a: "A stone mill produces **roughly forty grams an hour**. Grinding it yourself for ten minutes is the fastest way to understand why good matcha costs what it does." },
          { q: "Is Byodo-in worth it?", a: "Yes — the Phoenix Hall dates from 1053 and survives largely intact, which is unusual in the Kyoto area where most great buildings are reconstructions. Grounds and hall interior are ticketed separately." },
          { q: "Should I buy matcha or leaf tea to take home?", a: "**Leaf, if you want it to last.** Matcha oxidises within weeks of opening — buy a small tin and use it quickly. Gyokuro and sencha keep far better and survive a long trip home." },
          { q: "Can I combine Uji with Nara?", a: "Yes, and it is the efficient way to do it — Uji sits between Kyoto and Nara. Several coach day trips take that route." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How do I get to Uji from Kyoto?", acceptedAnswer: { "@type": "Answer", text: "**About twenty minutes on the JR Nara line** from Kyoto Station, or the Keihan line from Gion-Shijo to Keihan Uji if you are staying in Higashiyama." } },
            { "@type": "Question", name: "Why is Uji tea considered the best?", acceptedAnswer: { "@type": "Answer", text: "The plants are **shaded for three to four weeks before harvest**, which raises theanine and lowers catechins — deeper colour, much more umami, far less bitterness. That single technique produces both gyokuro and matcha." } },
            { "@type": "Question", name: "What is the difference between matcha and gyokuro?", acceptedAnswer: { "@type": "Answer", text: "Both come from shaded leaf. **Gyokuro is brewed as leaf** at low temperature; **matcha is deveined, dried as tencha and stone-ground**, then whisked into water — so you drink the whole leaf rather than an infusion." } },
            { "@type": "Question", name: "How long does it take to grind matcha?", acceptedAnswer: { "@type": "Answer", text: "A stone mill produces **roughly forty grams an hour**. Grinding it yourself for ten minutes is the fastest way to understand why good matcha costs what it does." } },
            { "@type": "Question", name: "Is Byodo-in worth it?", acceptedAnswer: { "@type": "Answer", text: "Yes — the Phoenix Hall dates from 1053 and survives largely intact, which is unusual in the Kyoto area where most great buildings are reconstructions. Grounds and hall interior are ticketed separately." } },
            { "@type": "Question", name: "Should I buy matcha or leaf tea to take home?", acceptedAnswer: { "@type": "Answer", text: "**Leaf, if you want it to last.** Matcha oxidises within weeks of opening — buy a small tin and use it quickly. Gyokuro and sencha keep far better and survive a long trip home." } },
            { "@type": "Question", name: "Can I combine Uji with Nara?", acceptedAnswer: { "@type": "Answer", text: "Yes, and it is the efficient way to do it — Uji sits between Kyoto and Nara. Several coach day trips take that route." } },
          ],
        },
        heroImage: TOUR_CARD_UJI_TEA.image,
      };
    case "kyoto-with-kids":
      return {
        title: "Kyoto with Kids: Temples Are a Hard Sell, So Here Is What Works Instead",
        seoTitle: "Kyoto with Kids (2026 Guide)",
        description: "Kyoto's great sights are quiet, crowded and largely about looking at buildings. What to do with children instead, and how to keep the temples in without ruining the day.",
        fastFacts: [
          { icon: "Clock", label: "Realistic pace", value: "One temple, one activity, one park" },
          { icon: "Train", label: "Getting around", value: "Buses are slow and crowded; use trains where possible" },
          { icon: "Star", label: "Reliable winner", value: "A hands-on workshop, one hour" },
          { icon: "MapPin", label: "Best day out", value: "Nara's deer, 45 minutes away" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "Kyoto is a harder city to bring children to than Tokyo or Osaka, and it is worth being honest about why. Its attractions are temples and gardens: quiet, contemplative, largely visual, and frequently crowded. A seven-year-old will tolerate two of them and resent the third.\n\nThe fix is not to skip the temples. It is to structure days so that each contains **one temple, one hands-on thing, and one place to run around**, and to accept that you will see less than a childless traveller would.\n\nKyoto is extremely well set up for the hands-on part. It has more craft workshops open to visitors than any other Japanese city, most run an hour, most cost less than a museum ticket, and children finish them holding something they made. That single hour buys goodwill for the rest of the day.\n\nThe other structural advantage is Nara, forty-five minutes away, where **the deer are free-roaming and will eat out of your hand**. For most families that is the day of the trip.\n\nOne practical warning: Kyoto's buses are slow, crowded and the main way tourists move around. With children, use the JR and subway lines where they exist and take taxis over buses more often than you would elsewhere.",
            tourCard: TOUR_CARD_NINJA_KYOTO,
          },
          {
            title: "Workshops That Work, by Length",
            icon: "Star",
            content: "Kyoto's craft sessions are the reliable currency of a family trip here. All of the following take an hour or less unless noted, and all end with the child keeping what they made.\n\n| Activity | Age it suits | Length |\n|---|---|---|\n| [Chopstick making in Arashiyama](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) | 6+, hand plane under supervision | 1 hour |\n| [Temari ball with kimono fabric](/japan/kyoto/kyoto-gion-temari-ball-workshop-kimono-fabric) | 5+, nothing sharp or hot | 1 hour |\n| [Ninja class at the samurai museum](/japan/kyoto/kyoto-kid-friendly-ninja-class-museum) | 4+, costumes and throwing stars | 2 hours |\n| [Sushi making](/japan/kyoto/kyoto-sushi-making-class-with-footbath) | 7+, and they eat what they make | 1.5 hours |\n\nThe ninja class is the one to book first if your children are between five and eleven. Everyone changes into costume, the training covers stealth movement, and it finishes with a blowgun and shuriken throwing. The group caps at five, so nobody waits in a queue for a turn.\n\nThe chopstick workshop is the cheapest hands-on hour in the city and works well as an Arashiyama afternoon after the bamboo grove, when everyone has had enough of walking.",
          },
          {
            title: "Which Temples Actually Hold Their Attention",
            icon: "MapPin",
            content: "Not all of Kyoto's sights are equally hard work with children. Three do considerably better than the rest.\n\n**Fushimi Inari.** The thousands of vermilion gates form tunnels, and walking through them feels like a game rather than a viewing. Go early — by ten the lower path is shoulder to shoulder. You do not need to climb the whole mountain; the first twenty minutes contain the best of it.\n\n**Arashiyama bamboo grove.** Short, outdoors, unmistakably strange, and next to a river and a monkey park. Go before nine if you want photographs without crowds.\n\n**Kinkaku-ji.** Golden, immediately impressive, and the route is a single loop of about twenty minutes, which is exactly the right length.\n\n**What to skip with young children:** the rock gardens. Ryoan-ji is a masterpiece and it is fifteen stones in gravel. Adults sit with it for half an hour; children last ninety seconds, and you will spend the time managing them rather than looking.\n\nA useful tactic is to combine a temple with movement — our [eastern Kyoto e-bike route](/japan/kyoto/kyoto-ebike-tour-ginkakuji-philosophers-path) covers Ginkaku-ji and the Philosopher's Path with garden entry included, and cycling between sites keeps older children far happier than walking between them.",
          },
          {
            title: "The Nara Day",
            icon: "Users",
            content: "If one day of your Kyoto trip is going to be the one your children talk about afterwards, it is probably the Nara day.\n\nAround a thousand sika deer live freely in and around Nara Park. They are wild but entirely habituated, they bow when they want food, and you can buy licensed shika senbei crackers to feed them from stalls in the park. For most children this is better than any temple in Japan.\n\nThe practical points matter. **Feed with a flat hand and hold the crackers high until you are ready**, because a deer that can see food will push. Minor nips and shoved backpacks are the usual complaints. During the **October to December rutting season** the bucks are more assertive and the park posts warnings — that is the one period to be more careful with small children.\n\nTodai-ji is right there, and the Great Buddha is one of the few statues large enough to impress a child who has grown bored of temples — fifteen metres of eighth-century bronze in the largest wooden building of its kind.\n\nNara is forty-five minutes from Kyoto by train, and easily done independently. If you would rather not manage the logistics, our [shared Fushimi Inari and Nara day](/japan/nara/kyoto-nara-fushimi-inari-deer-park-day-tour) covers both with a guide.",
          },
          {
            title: "Food, Crowds and the Practical Stuff",
            icon: "Info",
            content: "**Food is easier than in most of Japan.** Nishiki Market is a covered street of stalls where everyone can eat something different, conveyor sushi is everywhere, and department store basements have vast food halls with seating.\n\n**Dashi contains fish** and appears in almost everything that looks vegetarian, including many vegetable dishes and most noodle broths. If that matters, ask directly rather than assuming.\n\n**Crowds are the real enemy.** Kyoto's central sights between 10:00 and 16:00 in spring and autumn are genuinely unpleasant with a stroller. Front-load the morning, take the middle of the day indoors or in a workshop, and go back out after four.\n\n**Buses.** Kyoto's tourist bus routes are slow and standing-room-only in season. With children, prefer the JR and subway lines, and take taxis for short hops — they are cheaper than in most Western cities and save an hour of misery.\n\n**Accommodation.** Machiya townhouse rentals suit families better than hotel rooms, which in Kyoto tend to be small. Look for one with a washing machine; it changes what you need to pack.",
          },
          {
            title: "A Three-Day Shape That Holds",
            icon: "Calendar",
            content: "**Day 1 — East.** Fushimi Inari at opening, then breakfast. Higashiyama and Kiyomizu-dera late morning. Afternoon: a [workshop in Gion](/japan/kyoto/kyoto-gion-temari-ball-workshop-kimono-fabric) while the streets are at their worst. Evening walk through Pontocho.\n\n**Day 2 — West.** Arashiyama before nine for the bamboo. The monkey park or the river. Lunch, then the [chopstick workshop](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop). Back into the city mid-afternoon; Kinkaku-ji if there is energy left, the hotel if not.\n\n**Day 3 — Nara.** The whole day. Deer, Todai-ji, and Nara Park, which is large enough for children to run in. Home by late afternoon.\n\nIf you have a fourth day, use it on the [ninja class](/japan/kyoto/kyoto-kid-friendly-ninja-class-museum) and a slow morning rather than adding a fourth set of temples.",
          },
        ],
        faqs: [
          { q: "Is Kyoto good for children?", a: "It is harder than Tokyo or Osaka, because its attractions are quiet temples and gardens. It works if you structure each day as **one temple, one hands-on activity and one place to run around** rather than three temples." },
          { q: "Which Kyoto temples do children actually like?", a: "**Fushimi Inari** (the gate tunnels feel like a game), **Arashiyama's bamboo grove** (short, outdoors, strange) and **Kinkaku-ji** (immediately impressive, twenty-minute loop). Skip the rock gardens." },
          { q: "What is the single best activity for kids in Kyoto?", a: "A hands-on workshop. The [ninja class](/japan/kyoto/kyoto-kid-friendly-ninja-class-museum) for ages five to eleven, or the [chopstick](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) and [temari](/japan/kyoto/kyoto-gion-temari-ball-workshop-kimono-fabric) workshops, which take an hour and end with something they made." },
          { q: "Is feeding the deer in Nara safe for children?", a: "Generally yes. Buy only the licensed shika senbei, **feed with a flat hand**, and keep crackers out of sight until you are ready. Be more careful during the **October to December rutting season**, when bucks are more assertive." },
          { q: "How do we get around Kyoto with kids?", a: "**Avoid the tourist buses** — they are slow and standing-room-only in season. Use the JR and subway lines where they go, and take taxis for short hops more often than you would elsewhere." },
          { q: "When is Kyoto worst with children?", a: "**Between 10:00 and 16:00 in cherry blossom and autumn seasons.** Do the sights early, put a workshop or a meal in the middle of the day, and go back out after four." },
          { q: "How long should we spend in Kyoto with children?", a: "Three days works well: one eastern day, one western day, and a full day in Nara for the deer. A fourth day is better spent slowing down than adding more temples." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Kyoto good for children?", acceptedAnswer: { "@type": "Answer", text: "It is harder than Tokyo or Osaka, because its attractions are quiet temples and gardens. It works if you structure each day as **one temple, one hands-on activity and one place to run around** rather than three temples." } },
            { "@type": "Question", name: "Which Kyoto temples do children actually like?", acceptedAnswer: { "@type": "Answer", text: "**Fushimi Inari** (the gate tunnels feel like a game), **Arashiyama's bamboo grove** (short, outdoors, strange) and **Kinkaku-ji** (immediately impressive, twenty-minute loop). Skip the rock gardens." } },
            { "@type": "Question", name: "What is the single best activity for kids in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "A hands-on workshop. The [ninja class](/japan/kyoto/kyoto-kid-friendly-ninja-class-museum) for ages five to eleven, or the [chopstick](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) and [temari](/japan/kyoto/kyoto-gion-temari-ball-workshop-kimono-fabric) workshops, which take an hour and end with something they made." } },
            { "@type": "Question", name: "Is feeding the deer in Nara safe for children?", acceptedAnswer: { "@type": "Answer", text: "Generally yes. Buy only the licensed shika senbei, **feed with a flat hand**, and keep crackers out of sight until you are ready. Be more careful during the **October to December rutting season**, when bucks are more assertive." } },
            { "@type": "Question", name: "How do we get around Kyoto with kids?", acceptedAnswer: { "@type": "Answer", text: "**Avoid the tourist buses** — they are slow and standing-room-only in season. Use the JR and subway lines where they go, and take taxis for short hops more often than you would elsewhere." } },
            { "@type": "Question", name: "When is Kyoto worst with children?", acceptedAnswer: { "@type": "Answer", text: "**Between 10:00 and 16:00 in cherry blossom and autumn seasons.** Do the sights early, put a workshop or a meal in the middle of the day, and go back out after four." } },
            { "@type": "Question", name: "How long should we spend in Kyoto with children?", acceptedAnswer: { "@type": "Answer", text: "Three days works well: one eastern day, one western day, and a full day in Nara for the deer. A fourth day is better spent slowing down than adding more temples." } },
          ],
        },
        heroImage: TOUR_CARD_NINJA_KYOTO.image,
      };
    case "where-to-stay-in-kyoto":
      return {
        title: "Where to Stay in Kyoto: The Five Areas, and Who Each One Suits",
        seoTitle: "Where to Stay in Kyoto (2026)",
        description: "Kyoto's transport is the reason your neighbourhood matters more here than in Tokyo. What each area is actually like, and the trade-off you are making.",
        fastFacts: [
          { icon: "MapPin", label: "Best all-round", value: "Downtown, around Karasuma-Oike" },
          { icon: "Train", label: "Best for day trips", value: "Kyoto Station" },
          { icon: "Star", label: "Most atmospheric", value: "Higashiyama and Gion" },
          { icon: "Wallet", label: "Book ahead", value: "6-9 months for April and November" },
        ],
        sections: [
          {
            title: "Why This Matters More in Kyoto Than Elsewhere",
            icon: "Star",
            content: "In Tokyo you can stay almost anywhere on the Yamanote line and the trains will fix it. Kyoto does not work that way.\n\nThe city has **only two subway lines** — one north-south, one east-west — and they cross in the middle. Almost everything else runs on buses, and Kyoto's tourist bus routes are slow, crowded and standing-room-only through cherry blossom and autumn. A hotel that looks fifteen minutes from a temple on a map can be forty minutes on a bus in November.\n\nThat makes the choice of area the single biggest practical decision of a Kyoto trip, and it comes down to one trade-off: **atmosphere or transport**. The most beautiful places to stay are the worst connected, and the best connected are the least atmospheric.\n\nThe five options in short:\n\n| Area | Best for | Trade-off |\n|---|---|---|\n| **Downtown / Karasuma** | Most people | Less atmospheric than Higashiyama |\n| **Kyoto Station** | Day trips to Nara, Osaka, Uji | Feels like a transport hub, because it is |\n| **Higashiyama / Gion** | Atmosphere, early temple access | Poor transport, expensive, quiet at night |\n| **Arashiyama** | A quiet base, families | Far from everything else |\n| **Northern Kyoto** | Long stays, budget | Bus-dependent |",
            tourCard: TOUR_CARD_KYOTO_BAR,
          },
          {
            title: "Downtown and Karasuma: The Default Answer",
            icon: "MapPin",
            content: "If you are unsure, stay here. The area around **Karasuma-Oike, Shijo-Karasuma and Kawaramachi** sits where the two subway lines cross, which is the only genuinely well-connected point in the city.\n\n**What it gets you:** both subway lines, the Hankyu and Keihan lines for Osaka, most of the city's restaurants, Nishiki Market, and the ability to walk home after dinner. Pontocho and Kawaramachi's drinking lanes are here, which matters more than people expect — Kyoto's sights close early, and the evening is when the city belongs to the people who live in it.\n\n**What it costs you:** it looks like a normal Japanese city centre. If your image of Kyoto is wooden houses and lanterns, this is not that, and you will need to travel to find it.\n\n**Who it suits:** first-time visitors, anyone staying three nights or fewer, and anyone who wants to eat well without planning it.\n\nOur [Kawaramachi bar crawl](/japan/kyoto/kyoto-kawaramachi-izakaya-and-bar-crawl) starts from here, which tells you something about where the evening happens.",
          },
          {
            title: "Higashiyama and Gion: Atmosphere, at a Price",
            icon: "Star",
            content: "This is the Kyoto of the photographs — the eastern hills, the wooden machiya, Kiyomizu-dera, Yasaka Shrine, the Gion lanes.\n\n**What it gets you:** the single biggest advantage is being able to walk to Kiyomizu-dera or Yasaka at seven in the morning, before the coaches. Kyoto's most photographed streets are genuinely magical empty and genuinely miserable at eleven, and staying here is the only reliable way to see the first version.\n\n**What it costs you:** transport. There is no subway. Buses are the main option and they are the worst-affected in season. It is also the most expensive area, and it goes quiet early — restaurant options after nine are thin.\n\n**Who it suits:** returning visitors, couples, photographers, and anyone whose priority is the early morning rather than the evening.\n\n**A note on Gion specifically:** parts of the private lanes have banned photography, with fines, after years of visitors harassing geiko and maiko on their way to work. The main streets are fine. If you want the experience properly, our [maiko photoshoot](/japan/kyoto/kyoto-photoshoot-photography-tour) and the [machiya tea ceremony](/japan/kyoto/kyoto-machiya-table-style-tea-ceremony-fushimi) are the ways to engage with it that do not involve chasing someone down an alley.",
          },
          {
            title: "Kyoto Station: Unromantic and Very Practical",
            icon: "Train",
            content: "Staying at the station is a decision people make for a reason and regret only if they wanted charm.\n\n**What it gets you:** Shinkansen to Tokyo and Hiroshima, JR to Nara and Uji, the airport train, the main bus terminal, and every coach day tour departing from outside your door. If your Kyoto trip includes day trips — and most good ones do — this saves an hour a day.\n\n**What it costs you:** it is a station district. Large, functional, and the ten minutes between your hotel and anything atmospheric is real.\n\n**Who it suits:** anyone doing Nara, Osaka, Uji, Hiroshima or Amanohashidate as day trips; travellers with heavy luggage; and people on a tight schedule.\n\nMost of our coach departures leave from here or nearby, including the [full-day Kyoto bus tour](/japan/kyoto/kyoto-full-day-bus-tour-bamboo-grove-golden-pavilion) and the [Amanohashidate day trip](/japan/nara/amanohashidate-ine-funaya-day-tour-from-osaka-kyoto).",
          },
          {
            title: "Arashiyama and Northern Kyoto",
            icon: "Info",
            content: "**Arashiyama** is a village at the western edge of the city with the bamboo grove, the river, Tenryu-ji and the monkey park. Staying there gets you the bamboo grove at seven in the morning, which is the only time it is worth photographing, and a quiet evening by the river.\n\nThe cost is distance: it is a twenty to thirty minute train ride from the centre, and coming back for dinner is a decision rather than a stroll. It suits families and second visits.\n\n**Northern Kyoto** — around Kitaoji, Nishijin and the university area — is where a lot of the city actually lives. Prices are lower, the machiya rentals are better value, and Kinkaku-ji and the northern temples are close. It is bus-dependent, which is the whole caveat.\n\nNishijin is also the weaving district and where the [ikebana session](/japan/kyoto/kyoto-ikebana-class-nishijin-machiya) is, in a preserved merchant house — a good indication of the character of the area.\n\n**A word on machiya rentals.** A restored townhouse is the best accommodation experience in Kyoto if you are three or more, and often cheaper per head than hotel rooms, which in Kyoto are small. Check for a washing machine and confirm the check-in process, since many are unstaffed.",
          },
          {
            title: "Booking, Timing and Money",
            icon: "Wallet",
            content: "**Book far ahead for April and November.** Cherry blossom and autumn colour are the two weeks a year when Kyoto genuinely runs out of rooms, and prices double or worse. Six to nine months is not excessive for those windows. The rest of the year, six to eight weeks is usually enough.\n\n**Consider staying in Osaka instead** if you are travelling with children or on a budget. Osaka is fifteen to thirty minutes away, hotels are cheaper and larger, and the city is far less demanding about quiet — see our [Osaka with kids guide](/japan/osaka/osaka-with-kids). The trade-off is losing the early mornings, which are Kyoto's best hours.\n\n**Ryokan.** Worth one night rather than a week for most travellers. Dinner and breakfast are usually included and served at fixed times, which constrains a sightseeing day. Treat it as an experience, not a base.\n\n**Luggage.** Kyoto hotel rooms are small and station coin lockers fill by mid-morning in season. The luggage forwarding services between hotels are cheap, reliable and the standard local solution — use them rather than dragging a case around.\n\n**Tax.** Kyoto levies an accommodation tax per person per night, charged at the hotel and not usually shown in online rates. Budget for it.",
          },
        ],
        faqs: [
          { q: "What is the best area to stay in Kyoto?", a: "**Downtown around Karasuma and Kawaramachi** for most visitors — it is where the two subway lines cross, it has the restaurants, and you can walk home after dinner. Higashiyama is more atmospheric but poorly connected." },
          { q: "Is it worth staying near Kyoto Station?", a: "Yes if your trip includes day trips. The Shinkansen, the Nara and Uji lines, the airport train and most coach departures are all there, which saves an hour a day. It has no atmosphere at all." },
          { q: "Should I stay in Higashiyama or Gion?", a: "Only if the early morning matters more to you than transport. Staying there lets you reach Kiyomizu-dera at seven, before the crowds — but there is no subway, it is expensive, and it goes quiet early." },
          { q: "How far ahead should I book?", a: "**Six to nine months for April and November**, when Kyoto genuinely sells out and prices double. Six to eight weeks is usually enough the rest of the year." },
          { q: "Can I stay in Osaka and visit Kyoto?", a: "Yes — Osaka is 15 to 30 minutes away, hotels are cheaper and bigger, and it is easier with children. You lose Kyoto's early mornings, which are its best hours." },
          { q: "Is a machiya rental worth it?", a: "For three or more people, usually yes — a restored townhouse beats Kyoto's small hotel rooms and often costs less per head. Check for a washing machine and confirm the check-in process, as many are unstaffed." },
          { q: "Why does the area matter so much in Kyoto?", a: "Because Kyoto has **only two subway lines** and everything else runs on buses that are slow and packed in season. A hotel fifteen minutes from a temple on the map can be forty minutes away in November." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is the best area to stay in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "**Downtown around Karasuma and Kawaramachi** for most visitors — it is where the two subway lines cross, it has the restaurants, and you can walk home after dinner. Higashiyama is more atmospheric but poorly connected." } },
            { "@type": "Question", name: "Is it worth staying near Kyoto Station?", acceptedAnswer: { "@type": "Answer", text: "Yes if your trip includes day trips. The Shinkansen, the Nara and Uji lines, the airport train and most coach departures are all there, which saves an hour a day. It has no atmosphere at all." } },
            { "@type": "Question", name: "Should I stay in Higashiyama or Gion?", acceptedAnswer: { "@type": "Answer", text: "Only if the early morning matters more to you than transport. Staying there lets you reach Kiyomizu-dera at seven, before the crowds — but there is no subway, it is expensive, and it goes quiet early." } },
            { "@type": "Question", name: "How far ahead should I book?", acceptedAnswer: { "@type": "Answer", text: "**Six to nine months for April and November**, when Kyoto genuinely sells out and prices double. Six to eight weeks is usually enough the rest of the year." } },
            { "@type": "Question", name: "Can I stay in Osaka and visit Kyoto?", acceptedAnswer: { "@type": "Answer", text: "Yes — Osaka is 15 to 30 minutes away, hotels are cheaper and bigger, and it is easier with children. You lose Kyoto's early mornings, which are its best hours." } },
            { "@type": "Question", name: "Is a machiya rental worth it?", acceptedAnswer: { "@type": "Answer", text: "For three or more people, usually yes — a restored townhouse beats Kyoto's small hotel rooms and often costs less per head. Check for a washing machine and confirm the check-in process, as many are unstaffed." } },
            { "@type": "Question", name: "Why does the area matter so much in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "Because Kyoto has **only two subway lines** and everything else runs on buses that are slow and packed in season. A hotel fifteen minutes from a temple on the map can be forty minutes away in November." } },
          ],
        },
        heroImage: TOUR_CARD_KYOTO_BAR.image,
      };
    case "kyoto-workshops-and-crafts":
      return {
        title: "Kyoto Workshops: Knives, Chopsticks, Temari, Ikebana and Sword Work",
        seoTitle: "Kyoto Workshops and Craft Classes (2026)",
        description: "Kyoto has more craft sessions open to visitors than any other Japanese city. Which ones are worth the money, how long each takes, and where they sit in a day.",
        fastFacts: [
          { icon: "Clock", label: "Most sessions", value: "One to three hours" },
          { icon: "Wallet", label: "Range", value: "$16 to $190" },
          { icon: "Calendar", label: "Book ahead", value: "Weeks in April and November" },
          { icon: "Star", label: "Best use of one", value: "Early afternoon, when the sights are worst" },
        ],
        sections: [
          {
            title: "Why a Workshop Is the Best Middle of a Kyoto Day",
            icon: "Star",
            content: "Kyoto's sights are at their best before ten and after four, and at their worst in between — which is exactly when most visitors are out in them, queueing.\n\nA workshop solves that. Between one and three in the afternoon you are indoors, sitting down, doing something with your hands, while Kiyomizu-dera is at its most crowded. Come out at three and the city has started to empty.\n\nThe city has an unusual concentration of these sessions because it has an unusual concentration of surviving crafts — the imperial court was here for a thousand years and the trades that supplied it never fully left. Textiles in Nishijin, blades in the north, confectionery, ceramics, joinery.\n\n| Workshop | What you make | Length | From |\n|---|---|---|---|\n| [Chopstick making in Arashiyama](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) | A planed and oiled pair | 1 hour | $16 |\n| [Temari ball in Gion](/japan/kyoto/kyoto-gion-temari-ball-workshop-kimono-fabric) | A silk ball from kimono fabric | 1 hour | $43 |\n| [Sushi making](/japan/kyoto/kyoto-sushi-making-class-with-footbath) | Nigiri and maki, then you eat them | 1.5 hours | $73 |\n| [Ikebana in Nishijin](/japan/kyoto/kyoto-ikebana-class-nishijin-machiya) | An arrangement, photographed in the garden | 1 hour | $146 |\n| [Chambara sword work](/japan/kyoto/kyoto-samurai-sword-chambara-filming-experience) | A filmed sequence in kimono | 1 hour | $152 |\n| [Knife forging](/japan/kyoto/kyoto-blacksmith-knife-making-workshop) | A Japanese kitchen knife | 3 hours | $184 |",
            tourCard: TOUR_CARD_KNIFE,
          },
          {
            title: "The Knife Workshop Is the One to Prioritise",
            icon: "Star",
            content: "If you only do one, make it this one.\n\nJapanese kitchen knives are what happened when sword smiths lost their market. The Meiji government banned the wearing of swords in 1876, and the families who had spent generations forge-welding hard steel to soft turned to kitchen blades — which is why a good Japanese knife is laminated the way a katana is, and why it holds an edge nothing European will.\n\nThe [three-hour session in Yase](/japan/kyoto/kyoto-blacksmith-knife-making-workshop), on the northern edge of the city, is the real process: you change into a smith's uniform, learn the tools, and forge and grind your own blade under working knife professionals. It is hot, physical and considerably more absorbing than any other craft session in the city, because the material fights back.\n\nA premium option upgrades the handle to wood, which is worth it if you intend to cook with it rather than display it.\n\n**One practical thing:** a knife cannot travel in cabin baggage. It goes in the hold, and the studio boxes it for that.\n\nIf you want the same tradition without three hours and a forge, the [Arashiyama chopstick workshop](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) uses a hand plane on wood and costs a fraction as much — it is the cheapest hands-on hour in Kyoto and works well with children.",
          },
          {
            title: "The Quiet Ones",
            icon: "Info",
            content: "Three sessions in Kyoto are less about making something than about slowing down, and they are the ones travellers most often say changed the trip.\n\n**[Zazen with a monk](/japan/kyoto/kyoto-zazen-meditation-private-temple-with-monk).** Ninety minutes inside a Higashiyama temple that is not open to the public, with a monk teaching seated meditation properly — posture, breath, and what the practice is actually for. Almost nobody manages it on a first attempt and the monk will say so. Tea in the garden afterwards.\n\n**[A sound bath on Japanese singing rings](/japan/kyoto/kyoto-private-japanese-sound-bath).** Private, two or three people, in a tatami room five minutes from Kyoto Station. Not a temple activity and not pretending to be — ninety minutes of deliberate stillness, best booked in the middle of a trip rather than at the start.\n\n**[Tea ceremony in a Fushimi machiya](/japan/kyoto/kyoto-machiya-table-style-tea-ceremony-fushimi).** Performed in the ryurei table-and-chair style, so there is no kneeling and no numb legs to distract from it. Premium Uji matcha, seasonal wagashi, and you whisk your own bowl. A personalised calligraphy souvenir comes with it.\n\nThe common thread is that all three are small — capped between two and ten people — and none of them is in the tourist centre.",
          },
          {
            title: "How to Choose and Book",
            icon: "Calendar",
            content: "**Match the session to the day, not the other way round.** A workshop near where you already are beats a better workshop across the city — Kyoto's buses will cost you more time than the difference in quality.\n\n- **Arashiyama day:** the [chopstick workshop](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop), which is minutes from the bamboo grove.\n- **Higashiyama day:** [zazen](/japan/kyoto/kyoto-zazen-meditation-private-temple-with-monk), which meets at Kodaiji Park, or [temari in Gion](/japan/kyoto/kyoto-gion-temari-ball-workshop-kimono-fabric).\n- **Central day:** [sushi making](/japan/kyoto/kyoto-sushi-making-class-with-footbath) near Nishiki Market.\n- **Northern day:** [ikebana in Nishijin](/japan/kyoto/kyoto-ikebana-class-nishijin-machiya) or the [knife forge in Yase](/japan/kyoto/kyoto-blacksmith-knife-making-workshop).\n\n**Book ahead in April and November.** Kyoto's craft sessions fill weeks in advance during cherry blossom and autumn colour. The rest of the year a few days is usually enough.\n\n**Check what language it runs in.** Several are taught in Japanese with English support or a translator. For a hands-on craft this genuinely works — the instruction is demonstrated — but it is better known in advance.\n\n**What travels home.** Chopsticks, temari, a knife (in the hold) and calligraphy all travel well. Ikebana arrangements do not — cut flowers cannot cross a border, which is why that session photographs your work in the garden instead.\n\n**If Kyoto is booked out**, Nara is forty-five minutes away and its sessions are smaller, cheaper and rarely full — see our [Nara workshops guide](/japan/nara/nara-workshops-and-crafts).",
          },
        ],
        faqs: [
          { q: "What is the best workshop in Kyoto?", a: "The [knife forging session](/japan/kyoto/kyoto-blacksmith-knife-making-workshop) if you want the most substantial three hours — a real forge, working knife professionals, and a blade you made. The [chopstick workshop](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) is the best cheap hour." },
          { q: "When in the day should I do a workshop?", a: "**Early afternoon.** Kyoto's sights are worst between ten and four, so being indoors and sitting down through that window is the best use of the day." },
          { q: "Can I take a knife home on a plane?", a: "Only in hold luggage, never in the cabin. The studio boxes it for travel." },
          { q: "Are the workshops taught in English?", a: "Many are. Several run in Japanese with English support or a translator, which works well for hands-on craft since the instruction is demonstrated — but check before booking." },
          { q: "How far ahead should I book?", a: "**Weeks ahead in April and November**, when Kyoto's sessions fill during cherry blossom and autumn colour. A few days is usually enough the rest of the year." },
          { q: "Which workshop is best with children?", a: "The [chopstick workshop](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) and the [temari ball session](/japan/kyoto/kyoto-gion-temari-ball-workshop-kimono-fabric) — both an hour, nothing hot or sharp, and they leave holding the result. The [kid-friendly ninja class](/japan/kyoto/kyoto-kid-friendly-ninja-class-museum) is the other reliable one." },
          { q: "What if everything is fully booked?", a: "Go to Nara. It is forty-five minutes away and its craft sessions are smaller, cheaper and rarely full." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is the best workshop in Kyoto?", acceptedAnswer: { "@type": "Answer", text: "The [knife forging session](/japan/kyoto/kyoto-blacksmith-knife-making-workshop) if you want the most substantial three hours — a real forge, working knife professionals, and a blade you made. The [chopstick workshop](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) is the best cheap hour." } },
            { "@type": "Question", name: "When in the day should I do a workshop?", acceptedAnswer: { "@type": "Answer", text: "**Early afternoon.** Kyoto's sights are worst between ten and four, so being indoors and sitting down through that window is the best use of the day." } },
            { "@type": "Question", name: "Can I take a knife home on a plane?", acceptedAnswer: { "@type": "Answer", text: "Only in hold luggage, never in the cabin. The studio boxes it for travel." } },
            { "@type": "Question", name: "Are the workshops taught in English?", acceptedAnswer: { "@type": "Answer", text: "Many are. Several run in Japanese with English support or a translator, which works well for hands-on craft since the instruction is demonstrated — but check before booking." } },
            { "@type": "Question", name: "How far ahead should I book?", acceptedAnswer: { "@type": "Answer", text: "**Weeks ahead in April and November**, when Kyoto's sessions fill during cherry blossom and autumn colour. A few days is usually enough the rest of the year." } },
            { "@type": "Question", name: "Which workshop is best with children?", acceptedAnswer: { "@type": "Answer", text: "The [chopstick workshop](/japan/kyoto/kyoto-arashiyama-chopstick-making-workshop) and the [temari ball session](/japan/kyoto/kyoto-gion-temari-ball-workshop-kimono-fabric) — both an hour, nothing hot or sharp, and they leave holding the result. The [kid-friendly ninja class](/japan/kyoto/kyoto-kid-friendly-ninja-class-museum) is the other reliable one." } },
            { "@type": "Question", name: "What if everything is fully booked?", acceptedAnswer: { "@type": "Answer", text: "Go to Nara. It is forty-five minutes away and its craft sessions are smaller, cheaper and rarely full." } },
          ],
        },
        heroImage: TOUR_CARD_KNIFE.image,
      };
    case "kyoto-tea-ceremony-guide":
      return {
        title: "Tea Ceremony in Kyoto: What a Session Includes, Where the Real Tea Houses Are, and How to Choose Between 45 Minutes and a Full Chaji",
        seoTitle: "Kyoto Tea Ceremony Guide 2026",
        description: "Kyoto is where the tea ceremony was codified, and it has more sessions for visitors than any city. What you actually do in one, the difference between a tourist session and a formal chaji, the neighbourhoods, prices and etiquette.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/karasuma-shijo-kimono-tea-ceremony-with-matcha-and-sweets-in-kyoto/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Tourist session", value: "45 to 60 minutes" },
          { icon: "ticket", label: "Price", value: "USD 25 to 50 group, USD 70 to 150 private" },
          { icon: "map", label: "Where", value: "Gion, Higashiyama, Arashiyama, Uji" },
          { icon: "landmark", label: "Origin", value: "Sen no Rikyu, 16th century, Kyoto" },
          { icon: "shield", label: "Kneeling", value: "Optional; chairs or stools offered" },
          { icon: "calendar", label: "Book", value: "1 to 3 days ahead, more in November" },
        ],
        sections: [

          {
            title: "Why Kyoto for tea",
            icon: "landmark",
            content: "The tea ceremony as it exists today was shaped in Kyoto in the 16th century by Sen no Rikyu, and the three schools that descend from his family, Urasenke, Omotesenke and Mushakojisenke, still have their headquarters in the city. Kyoto is also next door to Uji, where the highest-grade matcha is grown under shade. That is why a session here has weight that one in a hotel elsewhere does not: many hosts are trained in a Kyoto school, and the tea is from the hills you can see. The [Uji tea guide](/japan/kyoto/uji-tea-guide) covers the growing side.",
            tourCard: {
              slug: "karasuma-shijo-kimono-tea-ceremony-with-matcha-and-sweets-in-kyoto",
              title: "Karasuma Shijo: Kimono Tea Ceremony with Matcha and Sweets in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 70.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/karasuma-shijo-kimono-tea-ceremony-with-matcha-and-sweets-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "What happens in a session",
            icon: "cup",
            content: "You enter a tatami room, usually through a low door that makes everyone bow, and sit on a cushion or a stool. The host explains the utensils, the scroll and flower in the alcove, and the four principles: harmony, respect, purity, tranquillity. A seasonal sweet is served; you eat it before the tea. The host whisks a bowl of thin tea for a guest, you watch the folded movements, and then you whisk your own. Forty-five minutes, in English, photos at the end. Some sessions add a short kimono dressing, which extends it to ninety minutes.",
            tourCard: {
              slug: "private-japanese-tea-ceremony-with-matcha-and-sweets-in-kyoto",
              title: "Private Japanese Tea Ceremony with Matcha and Sweets in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 102.00",
              duration: "45 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-japanese-tea-ceremony-with-matcha-and-sweets-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Choosing a level",
            icon: "book",
            content: "Three tiers exist. Group sessions of six to twenty in Gion and near Kiyomizu are the cheapest and are a good introduction. Private sessions in a real tea house, often a machiya with its own small garden, cost more and give you the quiet the ceremony was designed for. A formal chaji, with a kaiseki meal, thick tea and thin tea, runs four hours and is offered by a handful of hosts to small groups by arrangement; it is expensive and it is the real thing. For most visitors the private session is the sweet spot.",
            tourCard: {
              slug: "traditional-tea-ceremony-with-matcha-and-sweets-in-gion",
              title: "Traditional Tea Ceremony with Matcha and Sweets in Gion",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 38.00",
              duration: "1 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/traditional-tea-ceremony-with-matcha-and-sweets-in-gion/img0/1600.webp",
            },
          },
          {
            title: "Where",
            icon: "map",
            content: "Gion and the streets behind Kiyomizu-dera have the highest density of tea houses taking visitors, and pair naturally with the [Gion guide](/japan/kyoto/gion-geisha-district-guide) walk. Arashiyama sessions sit beside the bamboo grove and are quieter in the afternoon. Temple sub-temples, notably in the Daitoku-ji complex, occasionally open for tea with a monk. Uji, thirty minutes south, offers tea sessions at growers with a matcha grinding add-on. Avoid the hotel-lobby versions unless time is very short.",
            tourCard: {
              slug: "maikoya-nishiki-kimono-tea-ceremony-with-matcha-and-sweet-kyoto",
              title: "Maikoya Nishiki: Kimono Tea Ceremony with Matcha and Sweet (Kyoto)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 70.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/maikoya-nishiki-kimono-tea-ceremony-with-matcha-and-sweet-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Etiquette in one paragraph",
            icon: "shield",
            content: "Bow when the bowl is placed in front of you. Pick it up with the right hand, rest it on the left palm, turn it two small turns clockwise so you do not drink from the front, drink in three or four sips, and turn it back before setting it down. Eat the sweet with the wooden pick provided. Do not step on the edges of the tatami mats. Phones stay away until invited. Say the tea was delicious; it is expected and it costs nothing.",
            tourCard: {
              slug: "discover-kinkaku-ji-and-ginkaku-ji-in-one-tour",
              title: "Discover Kinkaku-ji and Ginkaku-ji in One Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 134.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/discover-kinkaku-ji-and-ginkaku-ji-in-one-tour/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How long is a tea ceremony in Kyoto?", a: "Forty-five to sixty minutes for a visitor session. A full chaji with a meal runs about four hours and is booked privately." },
          { q: "Do I need to kneel?", a: "No. Every visitor session offers a stool or chair, and hosts prefer you comfortable to you in pain." },
          { q: "Where is the best area for a tea ceremony in Kyoto?", a: "Gion and the Higashiyama streets below Kiyomizu-dera have the most tea houses; Arashiyama is quieter." },
          { q: "How much does it cost?", a: "USD 25 to 50 in a group, USD 70 to 150 private, and several hundred for a formal chaji with kaiseki." },
        ],
      };

    case "kyoto-geisha-maiko-experiences":
      return {
        title: "Meeting a Maiko in Kyoto: Dinners, Dances, Photo Sessions, and What Is Real",
        seoTitle: "Kyoto Maiko & Geisha Experiences 2026",
        description: "How visitors can actually meet a geiko or maiko in Kyoto, from the Gion Corner show to private ozashiki dinners, what each costs, and how to tell a real maiko from a tourist in costume.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/geiko-or-maiko-dance-and-gion-museum-visit/img0/1600.webp",
        fastFacts: [
          { icon: "users", label: "Real count", value: "About 250 geiko and maiko across five districts" },
          { icon: "ticket", label: "Gion Corner", value: "Around 5,500 yen, 50-minute show" },
          { icon: "ticket", label: "Private dinner", value: "USD 400 to 1,000+ per group" },
          { icon: "clock", label: "Best sighting time", value: "17:30 to 18:30 in Gion's lanes" },
          { icon: "shield", label: "Photos", value: "Never stop or touch a maiko on her way to work" },
          { icon: "calendar", label: "Public dances", value: "April (Miyako Odori), autumn (Gion Odori)" },
        ],
        sections: [

          {
            title: "Who they are",
            icon: "landmark",
            content: "Kyoto's geiko (the Kyoto word for geisha) and maiko (apprentices, usually 15 to 20 years old) are professional entertainers trained in dance, song, shamisen and conversation, working from five hanamachi districts: Gion Kobu, Gion Higashi, Pontocho, Miyagawacho and Kamishichiken. There are roughly 250 in total. They are not hostesses and the ozashiki, the banquet room where they perform, is by introduction. Everything below is a way in that did not exist thirty years ago, and the [Gion district guide](/japan/kyoto/gion-geisha-district-guide) covers the streets themselves.",
            tourCard: {
              slug: "geiko-or-maiko-dance-and-gion-museum-visit",
              title: "Geiko or Maiko Dance and Gion Museum Visit",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 33.50",
              duration: "15 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/geiko-or-maiko-dance-and-gion-museum-visit/img0/1600.webp",
            },
          },
          {
            title: "The tiers",
            icon: "ticket",
            content: "Gion Corner is the entry point: a nightly 50-minute stage of kyo-mai dance, tea ceremony, koto and bunraku excerpts, with maiko on stage for the dance segment. Cheap and short. Next are group dinners, often 10 to 30 guests in a restaurant, where a maiko dances, plays a drinking game and moves between tables; these run USD 100 to 200 a head. Then the private ozashiki, arranged through a tea house or an agency, two hours with a maiko and a geiko for your group alone, kaiseki included, USD 400 to over 1,000 per group. The seasonal public dances (Miyako Odori in April, Kamogawa Odori in May, Gion Odori in November) are the best value: a full theatre production by the districts themselves, tickets USD 30 to 60.",
            tourCard: {
              slug: "maiko-dance-shozan-garden-dinner-and-night-view-tour-in-kyoto",
              title: "Maiko Dance, Shozan Garden Dinner and Night View Tour in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 94.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/maiko-dance-shozan-garden-dinner-and-night-view-tour-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Photo sessions and the costume question",
            icon: "camera",
            content: "Many visitors in Gion are tourists dressed as maiko by makeover studios, wig and white makeup included, for USD 80 to 200. The studios are open about it and the results are good. A real maiko has her own hair (not a wig, which is why the long-hair styles matter), a longer hanging obi with the house crest, and is walking with purpose at dusk to an engagement, not posing on Hanamikoji. Photo sessions with a real maiko exist through the same agencies that arrange dinners, at USD 150 to 300 for thirty minutes, and are a fair way to get the portrait without the dinner.",
            tourCard: {
              slug: "gion-geisha-district-night-walking-tour",
              title: "Gion Geisha District Night Walking Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gion-geisha-district-night-walking-tour/img0/1600.webp",
            },
          },
          {
            title: "Manners on the street",
            icon: "shield",
            content: "Since 2019 Gion's private lanes carry signs banning photography, with fines, after years of maiko being chased and touched. Photograph from the public street, never block a maiko's path, and do not ask her to stop; she is late for work. Hanamikoji at 17:45 is where you are most likely to see one crossing to an appointment. The best behaviour is the one that keeps this open to visitors at all.",
            tourCard: {
              slug: "kyoto-gion-night-tour-geisha-district-sake-and-hidden-gems-by-local-operator",
              title: "Kyoto Gion Night Tour: Geisha District, Sake and Hidden Gems by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 50.00",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-gion-night-tour-geisha-district-sake-and-hidden-gems-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Booking",
            icon: "calendar",
            content: "Gion Corner sells at the door. Group dinners need a few days' notice; private ozashiki need one to three weeks, and more in cherry blossom and November. The public dance seasons sell out weeks ahead for good seats. If the budget is tight, do the April or November dance plus an early-evening walk on Hanamikoji, and you will have seen the real thing twice for under USD 60.",
            tourCard: {
              slug: "gion-geisha-district-and-higashiyama-night-walk",
              title: "Gion Geisha District and Higashiyama Night Walk",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 50.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gion-geisha-district-and-higashiyama-night-walk/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can tourists meet a geisha in Kyoto?", a: "Yes, through Gion Corner's nightly show, group maiko dinners, private ozashiki arranged by agencies, and the seasonal public dances." },
          { q: "How much does a private maiko dinner cost?", a: "USD 400 to over 1,000 per group for two hours with kaiseki, depending on the number of performers." },
          { q: "How do I tell a real maiko from a tourist in costume?", a: "Real maiko use their own hair and walk quickly to appointments at dusk; costumed visitors wear wigs and pose for photos in daylight." },
          { q: "Is it legal to photograph maiko in Gion?", a: "From public streets, yes. The private lanes off Hanamikoji ban photography and fine offenders. Never block or touch a maiko." },
        ],
      };

    case "kyoto-kimono-rental-guide":
      return {
        title: "Kimono Rental in Kyoto: Where to Rent, What It Costs, the Best Streets to Walk In One, and the Mistakes That Ruin the Photos",
        seoTitle: "Kyoto Kimono Rental Guide 2026",
        description: "Kyoto is the kimono capital for visitors. How rental works, prices from basic to silk, the neighbourhoods that look right in the photos, how to walk and sit in one, and the timing that avoids the queues.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kimono-rental-classic-and-traditional-selection-in-kyoto/img0/1600.webp",
        fastFacts: [
          { icon: "ticket", label: "Basic plan", value: "USD 20 to 40 including dressing" },
          { icon: "ticket", label: "Premium", value: "USD 60 to 120, silk, hair, accessories" },
          { icon: "clock", label: "Return", value: "By 17:30 to 18:30, or next-day plans" },
          { icon: "map", label: "Best streets", value: "Higashiyama, Gion, Arashiyama" },
          { icon: "calendar", label: "Yukata", value: "June to September, lighter and cheaper" },
          { icon: "shield", label: "Left over right", value: "Always; right over left is for funerals" },
        ],
        sections: [

          {
            title: "How it works",
            icon: "landmark",
            content: "Rental shops cluster below Kiyomizu-dera, around Gion and at Arashiyama. You pick a kimono from racks priced by tier, staff dress you in twenty minutes with all the layers, obi, socks and sandals, and you walk out until the return hour. Bags are stored. Hair sets and accessory upgrades are add-ons. Men's kimono and hakama are stocked at most larger shops; children's sizes at some. A next-day return option lets you keep the kimono for an evening in Gion and bring it back the following morning.",
            tourCard: {
              slug: "kimono-rental-classic-and-traditional-selection-in-kyoto",
              title: "Kimono Rental - Classic and Traditional Selection in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 35.00",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kimono-rental-classic-and-traditional-selection-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Prices and what changes with them",
            icon: "ticket",
            content: "The cheap plans use polyester, which is fine in photographs and better in rain. Mid plans add hair styling and a wider choice of obi. The top plans are silk, antique or furisode (the long-sleeved formal kimono) and come with a dresser who spends longer on the fit. For a day of walking the mid plan is the right buy; for a photo session in Gion the top plan shows. Expect USD 20 to 40, USD 40 to 60 and USD 60 to 120 for the three tiers.",
            tourCard: {
              slug: "kyoto-kimono-tea-ceremony-and-city-car-tour-with-photos-by-local-operator",
              title: "Kyoto Kimono, Tea Ceremony and City Car Tour with Photos by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.50",
              duration: "1 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-kimono-tea-ceremony-and-city-car-tour-with-photos-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Where it looks right",
            icon: "map",
            content: "Higashiyama's stone lanes, Ninenzaka and Sannenzaka, climbing to Kiyomizu-dera; the Yasaka pagoda street; Gion's Hanamikoji and Shirakawa canal; the Philosopher's Path in cherry season; Arashiyama's bamboo grove and the Togetsukyo bridge. All of these are within a short walk of rental shops, and all are empty before 9:00 and dense after 11:00. The [Kiyomizu-dera guide](/japan/kyoto/kiyomizu-dera-guide) has the timing for that hill.",
            tourCard: {
              slug: "best-of-kyoto-guided-full-day-or-half-day-tour-with-a-local-by-local-operator",
              title: "Best of Kyoto: Guided Full-Day or Half-Day Tour with a Local by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 122.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/best-of-kyoto-guided-full-day-or-half-day-tour-with-a-local-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Walking, sitting, eating",
            icon: "shield",
            content: "Short steps, toes slightly inward, and hold the sleeves when you reach for anything. Sit on the front edge of chairs so the obi knot is not crushed, and on trains stand if you can. Carry a small bag in the hand, not over the shoulder. Eat lightly; the obi is tight, and a soup or noodle lunch in a kimono is a test of nerve. Rain ponchos are provided by the shops, and the sandals are surprisingly stable on cobbles.",
            tourCard: {
              slug: "gion-night-walking-tour-with-local-guide",
              title: "Gion Night Walking Tour with Local Guide",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 41.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gion-night-walking-tour-with-local-guide/img0/1600.webp",
            },
          },
          {
            title: "Timing",
            icon: "clock",
            content: "Dress at 9:00 and be on the Higashiyama lanes by 9:30 for empty photos; by 11:00 the same lanes are full of other people in kimono. Return by 17:30. Book two to seven days ahead for late March to early April and mid to late November; walk-ins work the rest of the year on weekdays. Pair the day with a [tea ceremony](/japan/kyoto/kyoto-tea-ceremony-guide), which most tea houses welcome in kimono.",
            tourCard: {
              slug: "1-hour-geisha-show-performance-q-and-a-photos-in-kyoto-by-local-operator",
              title: "1-Hour Geisha Show (Performance, Q and A, Photos) in Kyoto by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 100.50",
              duration: "1 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/1-hour-geisha-show-performance-q-and-a-photos-in-kyoto-by-local-operator/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How much is kimono rental in Kyoto?", a: "USD 20 to 40 for a basic polyester plan with dressing, up to USD 60 to 120 for silk with hair styling." },
          { q: "Where is the best place to walk in a kimono in Kyoto?", a: "The Higashiyama lanes to Kiyomizu-dera, Gion and Shirakawa, and Arashiyama's bamboo grove, all before 10:00." },
          { q: "Can I keep the kimono overnight?", a: "Many shops offer a next-day return plan for a small extra fee." },
          { q: "Can men rent kimono in Kyoto?", a: "Yes. Most larger shops have men's kimono and hakama sets at the same prices." },
        ],
      };

    case "kyoto-cycling-guide":
      return {
        title: "Cycling in Kyoto: Why It Is the Best Way Around the City, the Routes That Work, and the Rules",
        seoTitle: "Kyoto Cycling & Bike Tours Guide 2026",
        description: "Kyoto is flat, gridded and compact, and a bike beats the bus on most days. The classic routes through the east side, along the Kamo river and out to Arashiyama, e-bike versus city bike, rental costs and the parking rules the city enforces.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/best-of-kyoto-ginkakuji-and-path-of-philosophy-e-bike-tour-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "bike", label: "Terrain", value: "Flat grid, gentle rise to the east and north" },
          { icon: "clock", label: "Tour length", value: "3 hours half day, 5 to 6 full day" },
          { icon: "ticket", label: "Tour price", value: "USD 50 to 120" },
          { icon: "ticket", label: "Rental", value: "USD 8 to 25 a day" },
          { icon: "map", label: "Routes", value: "Kamo river, Higashiyama, Arashiyama, Fushimi" },
          { icon: "shield", label: "Parking", value: "Only in racks; the city tows from streets" },
        ],
        sections: [

          {
            title: "Why a bike beats the bus",
            icon: "bike",
            content: "Kyoto's sights sit in a ring around a flat grid, and the buses that serve them are slow and full for most of the day. A bike does the Kamo riverbank from Demachiyanagi to Shijo in fifteen minutes, reaches the eastern temples along quiet residential lanes, and gets you to Arashiyama in 40 minutes on the Katsura river path. The only climbs are the short ramps up to Kiyomizu-dera and Ginkaku-ji, which e-bikes remove. Most guided tours use e-bikes for exactly this reason. The [getting around Kyoto](/japan/kyoto/getting-around-kyoto) page compares it with the bus and subway.",
            tourCard: {
              slug: "best-of-kyoto-ginkakuji-and-path-of-philosophy-e-bike-tour-by-local-operator",
              title: "Best of Kyoto: Ginkakuji and Path of Philosophy E-Bike Tour by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 113.00",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/best-of-kyoto-ginkakuji-and-path-of-philosophy-e-bike-tour-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Routes",
            icon: "map",
            content: "East side classic: the Kamo river path north to the Shimogamo shrine forest, across to Ginkaku-ji, down the Philosopher's Path to Nanzen-ji and Heian shrine, then Gion. Arashiyama: west along the Katsura river path to the Togetsukyo bridge and the bamboo grove, back through the quiet temple lanes of Sagano. Fushimi: south along the Kamo to Fushimi Inari's lower shrine and on to the sake district's canals. Northwest: Kinkaku-ji, Ryoan-ji and Ninna-ji along the Kinukake road. Each is a half day; a full-day tour joins two.",
            tourCard: {
              slug: "best-of-kyoto-the-bamboo-forest-and-golden-temple-e-bike-tour-by-local-operator",
              title: "Best of Kyoto: the Bamboo Forest and Golden Temple E-Bike Tour by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 138.00",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/best-of-kyoto-the-bamboo-forest-and-golden-temple-e-bike-tour-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Tours",
            icon: "users",
            content: "Half-day guided rides of three hours cover one route with temple stops and cost USD 50 to 80 in a group, USD 100 to 120 private. Full-day rides add lunch and a second area. The guide's value is the lanes: Kyoto's pleasure is the residential backstreets between the sights, and a guide strings them together in a way a map does not. Night rides along the river and through Gion run in summer.",
            tourCard: {
              slug: "city-secrets-ebike-tour-in-kyoto",
              title: "City Secrets eBike Tour in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 165.50",
              duration: "225 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/city-secrets-ebike-tour-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Renting and the rules",
            icon: "shield",
            content: "Rental shops near Kyoto station, Demachiyanagi and Arashiyama rent city bikes for USD 8 to 15 a day and e-bikes for USD 20 to 25; hotels often have a few. Ride on the left, on the road or the wider pavements, at walking pace where people are. Kyoto is strict on parking: bikes left on streets in the centre are removed within hours and cost a fee and a trip to a pound to recover. Use the paid racks (a coin or two) near stations and major temples; guides know where they are, which is a hidden reason to take a tour first.",
            tourCard: {
              slug: "full-day-city-highlights-bike-tour-with-light-lunch-in-kyoto",
              title: "Full-Day City Highlights Bike Tour with Light Lunch in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 233.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-city-highlights-bike-tour-with-light-lunch-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Season",
            icon: "calendar",
            content: "October to early December and March to May are ideal. July and August are hot and humid, so mornings only; December to February is cold but dry and the roads are empty. Cherry blossom along the Kamo and the Philosopher's Path in early April is the single best cycling week of the year, and the tours sell out for it. The [best time to visit](/japan/kyoto/best-time-to-visit-kyoto) page has the month-by-month.",
            tourCard: {
              slug: "kyoto-temples-shrines-and-cherry-blossom-day-trip",
              title: "Kyoto Temples, Shrines and Cherry Blossom Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 142.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-temples-shrines-and-cherry-blossom-day-trip/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Kyoto good for cycling?", a: "Yes. It is flat, gridded and compact, and a bike beats the bus for most of the eastern and western sights." },
          { q: "How much is a Kyoto bike tour?", a: "USD 50 to 80 for a three-hour group ride, USD 100 to 120 private, USD 120+ for a full day with lunch." },
          { q: "Where can I park a bike in Kyoto?", a: "Only in designated racks near stations and temples. Bikes left on central streets are towed within hours." },
          { q: "Do I need an e-bike in Kyoto?", a: "Not for the river or the centre. E-bikes help for the eastern temple ramps and for Arashiyama round trips." },
        ],
      };

    case "kyoto-night-tours-guide":
      return {
        title: "Kyoto at Night: Gion After Dark, Illuminated Temples, Pontocho, and the Night Walks Worth Taking",
        seoTitle: "Kyoto Night Tours & Evening Guide 2026",
        description: "Kyoto closes early and then becomes its most beautiful. The Gion and Pontocho walks, the seasonal temple illuminations, Fushimi Inari after dark, food streets that stay open, and what a guided night tour adds.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-night-walk-fushimi-inari-s-lantern-lit-torii-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "moon", label: "Temples close", value: "Mostly 17:00; illuminations run to 21:00 in season" },
          { icon: "map", label: "Night areas", value: "Gion, Pontocho, Kiyamachi, Fushimi Inari" },
          { icon: "clock", label: "Tour length", value: "2 to 3 hours from 18:00" },
          { icon: "ticket", label: "Price band", value: "USD 40 to 90 group, USD 120 to 200 private" },
          { icon: "calendar", label: "Illuminations", value: "Late March to mid-April, mid-November to early December" },
          { icon: "utensils", label: "Late food", value: "Pontocho and Kiyamachi until 23:00" },
        ],
        sections: [

          {
            title: "Kyoto's night is different",
            icon: "moon",
            content: "Kyoto is not a nightlife city in the Tokyo or Osaka sense. Temples shut around 17:00, shops by 20:00, and the streets empty. What remains is the lantern light on Gion's wooden facades, the Kamo river with restaurant terraces above it, Pontocho's alley of paper lanterns, and, in two seasons a year, temples opened after dark with their gardens lit. That quiet is the reason to go out, and it is why night walks are among the best-reviewed things in the city.",
            tourCard: {
              slug: "kyoto-night-walk-fushimi-inari-s-lantern-lit-torii-by-local-operator",
              title: "Kyoto Night Walk: Fushimi Inari's Lantern-Lit Torii by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 78.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-night-walk-fushimi-inari-s-lantern-lit-torii-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "The classic walk",
            icon: "map",
            content: "Start at Yasaka shrine at dusk, walk Hanamikoji to see maiko heading to engagements around 17:45, cross into Shirakawa's canal lane where the willows are lit, then over the Kamo by the Shijo bridge into Pontocho. Two hours at an easy pace. A guide adds the stories of the tea houses and the etiquette of the district; the [Gion guide](/japan/kyoto/gion-geisha-district-guide) has the streets if you go alone. Finish with dinner on Pontocho or a bar on Kiyamachi, the parallel street of izakaya and small bars.",
            tourCard: {
              slug: "gion-geisha-district-and-higashiyama-night-walk",
              title: "Gion Geisha District and Higashiyama Night Walk",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 50.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gion-geisha-district-and-higashiyama-night-walk/img0/1600.webp",
            },
          },
          {
            title: "Fushimi Inari at night",
            icon: "landmark",
            content: "The shrine never closes and the torii tunnels are lit by lanterns after dark. From about 19:00 the crowds are gone, the paths up the mountain are quiet, and it is a different place: the walk to the Yotsutsuji viewpoint takes 40 minutes each way with a torch on the phone. Night tours run this with a guide who knows the loop and the fox lore; solo it is safe but easy to take a wrong fork. The [Fushimi Inari guide](/japan/kyoto/fushimi-inari-guide) covers the mountain.",
            tourCard: {
              slug: "kyoto-evening-fushimi-inari-gion-and-foodie-en-fr-de-guide-by-local-operator",
              title: "Kyoto Evening: Fushimi Inari, Gion and Foodie EN/FR/DE Guide by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 125.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-evening-fushimi-inari-gion-and-foodie-en-fr-de-guide-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Illuminations",
            icon: "calendar",
            content: "Twice a year, in cherry blossom season (late March to mid-April) and autumn (mid-November to early December), temples such as Kiyomizu-dera, Kodai-ji, Eikan-do and Shoren-in open until 21:00 with their gardens lit, and Kiyomizu's stage over the lit maples is the image Kyoto uses of itself. Queues form; enter after 19:30 when the first wave leaves. Outside these windows, the Yasaka pagoda street and Kodai-ji's approach are lit year-round and empty after 20:00.",
            tourCard: {
              slug: "geiko-or-maiko-dance-and-gion-museum-visit",
              title: "Geiko or Maiko Dance and Gion Museum Visit",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 33.50",
              duration: "15 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/geiko-or-maiko-dance-and-gion-museum-visit/img0/1600.webp",
            },
          },
          {
            title: "Tours and what they add",
            icon: "users",
            content: "Night tours run two to three hours from 18:00: the Gion walk, Gion plus Pontocho food, or Fushimi Inari's mountain. Group prices USD 40 to 90, private USD 120 to 200. The value is the guide's knowledge of which lanes are private, which restaurants take walk-ins in English, and the district's rules. Bar-hopping versions run on Kiyamachi and include two or three drinks. Kyoto is safe at night and the last subway is around midnight.",
            tourCard: {
              slug: "maiko-dance-shozan-garden-dinner-and-night-view-tour-in-kyoto",
              title: "Maiko Dance, Shozan Garden Dinner and Night View Tour in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 94.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/maiko-dance-shozan-garden-dinner-and-night-view-tour-in-kyoto/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What is there to do in Kyoto at night?", a: "Walk Gion and Pontocho by lantern light, climb Fushimi Inari after dark, eat on Kiyamachi, and in spring and autumn visit the illuminated temples until 21:00." },
          { q: "Is Fushimi Inari open at night?", a: "Yes, 24 hours, and the torii paths are lantern-lit. Bring a phone torch for the upper trails." },
          { q: "When are the Kyoto temple illuminations?", a: "Late March to mid-April and mid-November to early December, until about 21:00, at Kiyomizu-dera, Kodai-ji, Eikan-do and others." },
          { q: "How much is a Kyoto night tour?", a: "USD 40 to 90 for a group walk, USD 120 to 200 private, more with a dinner or drinks included." },
        ],
      };

    case "kyoto-zen-meditation-guide":
      return {
        title: "Zen Meditation in Kyoto: Zazen Sessions at Temples, Shukubo Stays, and What to Expect as a Beginner",
        seoTitle: "Kyoto Zen Meditation (Zazen) Guide 2026",
        description: "Kyoto has more zen temples than any city, and several run zazen for visitors. What a session involves, the temples that open to beginners in English, the stick, the posture, and how to pick between an hour and an overnight stay.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-zazen-meditation-and-tea-ceremony-at-joju-ji-temple-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Session", value: "45 to 90 minutes including instruction" },
          { icon: "ticket", label: "Cost", value: "Donation to USD 40 at temples; USD 60 to 120 with a guide" },
          { icon: "map", label: "Temples", value: "Shunko-in, Taizo-in, Kennin-ji area, Nanzen-ji sub-temples" },
          { icon: "landmark", label: "Schools", value: "Rinzai dominates Kyoto; Soto has fewer sites" },
          { icon: "shield", label: "The stick", value: "Keisaku is offered, never forced, on request" },
          { icon: "calendar", label: "Morning sessions", value: "Often 7:00 to 9:00; book ahead" },
        ],
        sections: [

          {
            title: "Zen in Kyoto",
            icon: "landmark",
            content: "Zen came to Kyoto in the 12th and 13th centuries and the great Rinzai monasteries, Kennin-ji, Tofuku-ji, Nanzen-ji, Daitoku-ji and Myoshin-ji, still function as training centres with dozens of sub-temples. Their dry gardens exist to be sat in front of, not photographed, and a handful of sub-temples run zazen sessions for visitors, in English, that put you on the cushion where the gardens make sense. That is the difference between reading about Ryoan-ji's stones and sitting in stillness for twenty minutes facing a garden like it.",
            tourCard: {
              slug: "kyoto-zazen-meditation-and-tea-ceremony-at-joju-ji-temple-by-local-operator",
              title: "【Kyoto】Zazen Meditation and Tea Ceremony at Joju-ji Temple by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 150.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-zazen-meditation-and-tea-ceremony-at-joju-ji-temple-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "What a session is",
            icon: "book",
            content: "A monk or lay teacher explains posture (half lotus or on a bench, hands in the cosmic mudra, eyes half open, gaze at the floor), breathing and what to do with thoughts (nothing; let them pass). You then sit for one or two periods of 15 to 25 minutes, with walking meditation between. The keisaku, the flat stick, is offered to anyone who bows for it as a sharp wake-up across the shoulders; it is never used without consent. Sessions end with tea and questions. Nothing religious is asked of you.",
            tourCard: {
              slug: "zen-meditation-and-healing-tour-in-kyoto",
              title: "Zen Meditation and Healing Tour in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 143.00",
              duration: "4.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/zen-meditation-and-healing-tour-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Where to sit",
            icon: "map",
            content: "Shunko-in, inside the Myoshin-ji complex, runs English zazen and temple tours led by a vice-abbot who trained abroad. Taizo-in, in the same complex, offers zazen with its famous garden. Several Kennin-ji and Nanzen-ji sub-temples open on set mornings. Guided experiences combine a session with a temple walk and explanation of the garden, USD 60 to 120. Sohonzan Kennin-ji itself holds a free monthly public zazen (in Japanese, but the sitting needs no language). Check days; most run two or three times a week.",
            tourCard: {
              slug: "arashiyama-private-morning-tour-bamboo-grove-and-zen-temple-kyoto",
              title: "Arashiyama Private Morning Tour: Bamboo Grove and Zen Temple (Kyoto)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 108.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-private-morning-tour-bamboo-grove-and-zen-temple-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Going deeper: shukubo",
            icon: "moon",
            content: "Temple lodgings (shukubo) take guests overnight with evening and dawn zazen, vegetarian shojin ryori meals and early rising. In Kyoto proper the choice is smaller than on Mount Koya, but Myoshin-ji and a few others offer it, and the difference from a session is the 5:30 sitting after a night in the temple's silence. Book weeks ahead; rooms are few and the rules (curfew, no alcohol, shared baths) are real.",
            tourCard: {
              slug: "nighttime-zen-meditation-and-matcha-tea-experience-in-kyoto",
              title: "Nighttime Zen Meditation and Matcha Tea Experience in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 267.00",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nighttime-zen-meditation-and-matcha-tea-experience-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "Practicalities",
            icon: "shield",
            content: "Wear loose trousers; skirts and tight jeans do not work on a cushion. Arrive fifteen minutes early, phones off. Knees that do not fold are common and benches or chairs are provided at every visitor session. Morning sessions pair with the [Arashiyama](/japan/kyoto/arashiyama-bamboo-forest-guide) or northwest temple day, since Myoshin-ji sits between them. Do it early in the trip: many people say the rest of Kyoto's temples read differently afterwards.",
            tourCard: {
              slug: "zen-and-art-at-tranquil-kennin-ji-temple-in-kyoto",
              title: "Zen and Art at Tranquil Kennin-ji Temple in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 93.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/zen-and-art-at-tranquil-kennin-ji-temple-in-kyoto/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can beginners do zazen in Kyoto?", a: "Yes. Sub-temples such as Shunko-in and Taizo-in run English sessions built for first-timers, with posture instruction and chairs if needed." },
          { q: "How long is a zazen session?", a: "Forty-five to ninety minutes: instruction, one or two sittings of 15 to 25 minutes, walking meditation and tea." },
          { q: "Will I be hit with the stick?", a: "Only if you bow to request it. The keisaku is voluntary in every visitor session." },
          { q: "Can I stay overnight at a zen temple in Kyoto?", a: "A few temples offer shukubo lodging with dawn zazen and vegetarian meals. Book several weeks ahead." },
        ],
      };

    case "nijo-castle-guide":
      return {
        title: "Nijo Castle: The Nightingale Floors, Ninomaru Palace, and Why the Shogun's Kyoto Residence Matters",
        seoTitle: "Nijo Castle Kyoto Guide 2026",
        description: "What to see at Nijo Castle, the squeaking floors and why they squeak, the painted rooms of the Ninomaru palace, the gardens, entry prices, the 2026 restoration status, and how long it takes.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nijo-castle-and-kyoto-imperial-palace-guided-tour/img0/1600.webp",
        fastFacts: [
          { icon: "landmark", label: "Built", value: "1603 by Tokugawa Ieyasu; World Heritage 1994" },
          { icon: "ticket", label: "Entry", value: "Around 1,300 yen castle, 1,300 yen extra for the palace interior" },
          { icon: "clock", label: "Hours", value: "8:45 to 17:00, last entry 16:00; closed some Tuesdays" },
          { icon: "clock", label: "Visit length", value: "90 minutes to 2 hours" },
          { icon: "map", label: "Access", value: "Nijojo-mae subway station, Tozai line" },
          { icon: "calendar", label: "Best", value: "Early April (cherry, night lighting) and late November" },
        ],
        sections: [

          {
            title: "What it is",
            icon: "landmark",
            content: "Nijo Castle was built in 1603 as the Kyoto residence of Tokugawa Ieyasu, the first shogun, and it is where his line ended: in 1867 the last shogun announced the return of power to the emperor in its great hall. It is not a fortress in the Himeji sense but a palace inside moats, and the Ninomaru palace is the finest surviving example of the shoin style, with 3,600 paintings by the Kano school on gold leaf. The [Kyoto 3-day itinerary](/japan/kyoto/kyoto-3-day-itinerary) places it on the central-city morning.",
            tourCard: {
              slug: "nijo-castle-and-kyoto-imperial-palace-guided-tour",
              title: "Nijo Castle and Kyoto Imperial Palace Guided Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 90.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nijo-castle-and-kyoto-imperial-palace-guided-tour/img0/1600.webp",
            },
          },
          {
            title: "The nightingale floors",
            icon: "music",
            content: "The corridors of the Ninomaru palace chirp underfoot. The sound comes from the nails and clamps under the boards flexing against each other, and the popular story that it was designed as an intruder alarm is disputed by the castle's own conservators, who say it is a by-product of the construction that was later valued. Either way, it is the sound everyone remembers, and the reason to walk the palace slowly. Photography is banned inside the palace; the painted rooms are seen through the open corridor sides.",
            tourCard: {
              slug: "nijo-castle-admission-world-heritage-guided-tour-in-kyoto",
              title: "Nijo Castle Admission / World Heritage Guided Tour in Kyoto",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 55.00",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nijo-castle-admission-world-heritage-guided-tour-in-kyoto/img0/1600.webp",
            },
          },
          {
            title: "The route",
            icon: "map",
            content: "Enter by the east gate, pass the Karamon gate with its carved cranes and peonies, and the Ninomaru palace comes first: a series of rooms in descending rank from the audience halls to the shogun's living quarters, the tigers on gold in the waiting rooms, the pines in the great hall. Then the Ninomaru garden, a pond garden by Kobori Enshu, and across the inner moat to the Honmaru, where the palace was moved from the imperial grounds and reopened to visitors in 2024 after an 18-year restoration. Allow ninety minutes to two hours.",
            tourCard: {
              slug: "fushimi-inari-shrine-and-nijo-castle-highlights-tour",
              title: "Fushimi Inari Shrine and Nijo Castle Highlights Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 115.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-inari-shrine-and-nijo-castle-highlights-tour/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "ticket",
            content: "Entry is around 1,300 yen for the grounds and gardens and about 1,300 yen more for the Ninomaru palace interior, which is the point of the visit; buy both. The castle opens at 8:45 and the palace at 9:00; be at the gate then, because tour groups arrive from 10:00 and the corridors are narrow. The Nijojo-mae subway stop is at the gate; from Kyoto station it is one change, about 15 minutes. English audio guides are available; a guided tour is worth it here more than at most sites because the paintings are a political language.",
            tourCard: {
              slug: "crowd-free-kyoto-fushimi-inari-nijo-castle-and-kinkaku-ji-by-local-operator",
              title: "Crowd-Free Kyoto: Fushimi Inari, Nijo Castle and Kinkaku-ji by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 138.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/crowd-free-kyoto-fushimi-inari-nijo-castle-and-kinkaku-ji-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Seasons",
            icon: "calendar",
            content: "The castle runs a cherry blossom night illumination in late March and early April, with projection art in the grounds, when the gardens are open until about 21:00. Late November brings the maples in the Seiryu-en garden. Summer is hot in the open grounds; do the palace and skip the far garden. Combine with Nishiki market, a fifteen-minute walk south, for lunch; the [Nishiki market guide](/japan/kyoto/nishiki-market-guide) has the stalls.",
            tourCard: {
              slug: "nijo-castle-arashiyama-kinkakuji-day-tour",
              title: "Nijo Castle, Arashiyama, Kinkakuji Day Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nijo-castle-arashiyama-kinkakuji-day-tour/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Why do the floors at Nijo Castle squeak?", a: "The nails and clamps under the boards flex and rub. The castle's conservators say it was a by-product of construction, not a designed alarm, though the alarm story is what everyone repeats." },
          { q: "How much is Nijo Castle?", a: "About 1,300 yen for the grounds plus about 1,300 yen for the Ninomaru palace interior. Buy both; the palace is the reason to come." },
          { q: "How long do you need at Nijo Castle?", a: "Ninety minutes to two hours, arriving at 8:45 before the groups." },
          { q: "Can I take photos inside Nijo Castle?", a: "Not inside the Ninomaru palace. The gardens and exteriors are fine." },
        ],
      };

    case "kyoto-sake-guide":
      return {
        title: "Sake in Kyoto: The Fushimi Brewing District, Tastings, Brewery Tours, and How to Read a Label",
        seoTitle: "Kyoto Sake Guide 2026: Fushimi Breweries",
        description: "Fushimi is one of Japan's three great sake districts and it is inside Kyoto. The breweries you can visit, the tasting counters, what makes Fushimi water soft, how junmai differs from daiginjo, and the tours that combine it with Fushimi Inari.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-sake-tour-with-brewery-visit-and-tastings/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "District", value: "Fushimi, 15 minutes south of Kyoto station" },
          { icon: "landmark", label: "Breweries", value: "About 20, including Gekkeikan and Kizakura" },
          { icon: "ticket", label: "Tasting", value: "A few hundred yen per glass; museum entry around 600 yen" },
          { icon: "clock", label: "Half day", value: "3 hours for museum, canal walk and two tastings" },
          { icon: "calendar", label: "Brewing season", value: "October to March; new sake from late winter" },
          { icon: "users", label: "Tours", value: "USD 60 to 120, often with Fushimi Inari" },
        ],
        sections: [

          {
            title: "Why Fushimi",
            icon: "landmark",
            content: "Fushimi's sake comes from its water: soft, low in iron, rising from the aquifer under the district, and the reason breweries settled here in the 17th century along the canals that carried barrels to Osaka. It is one of the three classic sake regions with Nada (Kobe) and Saijo (Hiroshima), and the white-walled kura along the Horikawa canal are the most complete brewing streetscape in the country. Gekkeikan, founded here in 1637, is the largest name; Kizakura, Fujioka and a dozen smaller kura are within a ten-minute walk of each other.",
            tourCard: {
              slug: "fushimi-sake-tour-with-brewery-visit-and-tastings",
              title: "Fushimi Sake Tour with Brewery Visit and Tastings",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 142.00",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-sake-tour-with-brewery-visit-and-tastings/img0/1600.webp",
            },
          },
          {
            title: "What to visit",
            icon: "map",
            content: "The Gekkeikan Okura Sake Museum, in a 1909 brewery, explains the process with the old tools and ends with three tastings and a small bottle; it is the right first stop. Kizakura's Kappa Country combines a tasting room and a small brewery with a restaurant. The canal walk between them passes the Teradaya inn, where Sakamoto Ryoma was attacked in 1866, and boat rides run on the canal in spring and autumn. Fushimi Sake Village, a hall of tasting counters from a dozen local kura, lets you taste across the district in one sitting for a few hundred yen a glass.",
            tourCard: {
              slug: "fushimi-sake-brewery-tour-18-tastings-in-2-5-hours",
              title: "Fushimi Sake Brewery Tour - 18 Tastings in 2.5 Hours",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 142.00",
              duration: "2.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-sake-brewery-tour-18-tastings-in-2-5-hours/img0/1600.webp",
            },
          },
          {
            title: "Reading the bottle",
            icon: "book",
            content: "Junmai means rice, water, koji and yeast only, no added alcohol. Ginjo means the rice was polished to 60 percent or less of its size; daiginjo to 50 percent or less, giving lighter, more aromatic sake. Honjozo has a little brewer's alcohol added for lightness. Namazake is unpasteurised and seasonal. Nihonshu-do, the sweetness scale, runs from minus (sweet) to plus (dry). Fushimi's soft water traditionally makes a rounder, gentler sake than the harder-water Nada style, which is the comparison a tasting counter will offer you.",
            tourCard: {
              slug: "fushimi-sake-district-tour-with-boat-ride",
              title: "Fushimi Sake District Tour with Boat Ride",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 78.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-sake-district-tour-with-boat-ride/img0/1600.webp",
            },
          },
          {
            title: "Tours",
            icon: "users",
            content: "Guided sake walks of three hours cover the museum, two or three tasting stops and the canal, with the guide translating the counters and pairing the sake with local snacks; USD 60 to 90 in a group. Many combine the afternoon with Fushimi Inari, two stops north on the Keihan line, for a full day of USD 100 to 120; the [Fushimi Inari guide](/japan/kyoto/fushimi-inari-guide) covers the shrine. Brewery tours inside working kura are rare and run in the brewing season by appointment.",
            tourCard: {
              slug: "sake-tasting-and-original-sake-creating-experience-in-kyoto-by-local-operator",
              title: "Sake Tasting and Original Sake-Creating Experience in Kyoto by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 49.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sake-tasting-and-original-sake-creating-experience-in-kyoto-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "clock",
            content: "Fushimi-Momoyama station (Keihan) or Momoyama-goryo-mae (Kintetsu) put you in the district; from Kyoto station it is 15 to 20 minutes. Tasting counters open around 10:00 and close by 17:00; the museum closes at 16:30. Drink water between glasses, eat the salty snacks, and remember the tasting pours are small but the daiginjo is 16 percent. The Kyoto [food guide](/japan/kyoto/kyoto-food-guide) covers what to pair it with in the evening.",
            tourCard: {
              slug: "kyoto-gion-night-tour-geisha-district-sake-and-hidden-gems-by-local-operator",
              title: "Kyoto Gion Night Tour: Geisha District, Sake and Hidden Gems by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 50.00",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-gion-night-tour-geisha-district-sake-and-hidden-gems-by-local-operator/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can you visit sake breweries in Kyoto?", a: "Yes. The Fushimi district has around 20 breweries; the Gekkeikan museum, Kizakura and Fushimi Sake Village all offer tastings without an appointment." },
          { q: "How do I get to Fushimi from Kyoto station?", a: "Kintetsu to Momoyama-goryo-mae or Keihan to Fushimi-Momoyama, 15 to 20 minutes. Fushimi Inari is two Keihan stops north." },
          { q: "What is the difference between junmai and daiginjo?", a: "Junmai is pure rice sake with no added alcohol; daiginjo is sake from rice polished to 50 percent or less, lighter and more aromatic. A sake can be both." },
          { q: "How much does a Kyoto sake tour cost?", a: "USD 60 to 90 for a three-hour guided tasting walk, USD 100 to 120 combined with Fushimi Inari." },
        ],
      };

    case "best-tours-in-kyoto":
      return {
        title: "Best Tours in Kyoto — 2026, Honestly Compared",
        seoTitle: "Best Tours in Kyoto 2026: Top-Rated Picks by Category",
        description: "The best Kyoto tours for 2026, picked by category — bamboo forest, shrines, Gion at night and sake tasting — with real prices and an honest note on how we chose them.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-private-morning-tour-bamboo-grove-and-zen-temple-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kyoto rewards an early start more than almost any Japanese city — its most photographed sites (Arashiyama's bamboo grove, Fushimi Inari's gates) are overwhelmed by mid-morning tour groups. Our top pick is a **private morning Arashiyama tour** that reaches the bamboo grove and a Zen temple before the crowds arrive.\n\nBelow is our honest, by-category breakdown — real tours, real prices.",
            tourCard: { slug: "arashiyama-private-morning-tour-bamboo-grove-and-zen-temple-kyoto", title: "Arashiyama Private Morning Tour: Bamboo Grove and Zen Temple", description: "Beat the crowds to Arashiyama's bamboo grove with a private guide, before the day-tripper buses arrive.", price: "From $108.50", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-private-morning-tour-bamboo-grove-and-zen-temple-kyoto/img0/1600.webp" },
          },
          {
            title: "Best Shrine & Castle Tour",
            content: "**Fushimi Inari's** thousands of vermillion torii gates and **Nijo Castle's** nightingale floors (designed to squeak and warn of intruders) pair naturally in one half-day — both are UNESCO-adjacent sites with genuinely different stories, Shinto shrine versus shogunate fortress.",
            tourCard: { slug: "fushimi-inari-shrine-and-nijo-castle-highlights-tour", title: "Fushimi Inari Shrine and Nijo Castle Highlights Tour", description: "Thousands of torii gates and a shogun's \"nightingale floor\" castle in one guided half-day.", price: "From $115.50", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-inari-shrine-and-nijo-castle-highlights-tour/img0/1600.webp" },
          },
          {
            title: "Best Night Tour",
            content: "**Gion**, Kyoto's famous geisha district, is best experienced after dark on foot — narrow lanes, traditional teahouses, and a real chance of spotting a geiko or maiko on their way to an appointment, with a guide who explains what you're actually looking at.",
            tourCard: { slug: "gion-geisha-district-night-walking-tour", title: "Gion Geisha District Night Walking Tour", description: "Kyoto's geisha district after dark, with a guide who explains the real customs behind what you're seeing.", price: "From $39.50", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/gion-geisha-district-night-walking-tour/img0/1600.webp" },
          },
          {
            title: "Best Sake Tasting Tour",
            content: "**Fushimi** is one of Japan's three great sake-brewing districts, thanks to its exceptionally soft, iron-free water. The top-rated tour pairs a working brewery visit with 18 tastings — a genuinely different afternoon from the temple circuit.",
            tourCard: { slug: "fushimi-sake-brewery-tour-18-tastings-in-2-5-hours", title: "Fushimi Sake Brewery Tour - 18 Tastings in 2.5 Hours", description: "One of Japan's great sake districts, a working brewery visit and 18 tastings in one afternoon.", price: "From $142", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-sake-brewery-tour-18-tastings-in-2-5-hours/img0/1600.webp" },
          },
          {
            title: "Best Full-Day Tour",
            content: "For one comprehensive day, the top-rated guided option flexes between full-day and half-day depending on your pace, covering Kyoto's headline sites with a local guide rather than a fixed bus-tour script.",
            tourCard: { slug: "best-of-kyoto-guided-full-day-or-half-day-tour-with-a-local-by-local-operator", title: "Best of Kyoto: Guided Full-Day or Half-Day Tour with a Local", description: "Kyoto's headline sites with a local guide, flexible between full-day and half-day pacing.", price: "From $122.50", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/best-of-kyoto-guided-full-day-or-half-day-tour-with-a-local-by-local-operator/img0/1600.webp" },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local guide we've vetted directly. We deliberately left out a side-by-side price comparison against GetYourGuide, Viator or Klook: several of these tours are sold on multiple platforms by the same guide, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the guide before it's treated as final. If you'd rather browse the full catalogue yourself, see [all Kyoto tours](/japan/kyoto).",
          },
        ],
        faqs: [
          { q: "What is the best tour in Kyoto?", a: "A private morning Arashiyama tour covering the bamboo grove and a Zen temple before the crowds arrive, typically by 8-9 AM." },
          { q: "What is the best Gion tour in Kyoto?", a: "A guided night walking tour through Gion's geisha district, which is best experienced after dark with a guide who explains the real customs rather than just pointing at buildings." },
          { q: "What is the best sake tour in Kyoto?", a: "A Fushimi sake brewery tour with tastings — Fushimi is one of Japan's three great sake districts thanks to its exceptionally soft water." },
          { q: "When should I visit Fushimi Inari to avoid crowds?", a: "Early morning, ideally before 8 AM, or paired with Nijo Castle as part of a guided half-day that times the visit right." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Kyoto?", "acceptedAnswer": { "@type": "Answer", "text": "A private morning Arashiyama tour covering the bamboo grove and a Zen temple before the crowds arrive." } },
                { "@type": "Question", "name": "What is the best Gion tour in Kyoto?", "acceptedAnswer": { "@type": "Answer", "text": "A guided night walking tour through Gion's geisha district." } },
                { "@type": "Question", "name": "What is the best sake tour in Kyoto?", "acceptedAnswer": { "@type": "Answer", "text": "A Fushimi sake brewery tour with tastings, one of Japan's three great sake districts." } },
              ],
            },
          ],
        },
        fastFacts: [
          { icon: 'Sunrise', label: 'Top Pick', value: 'Arashiyama Morning Tour' },
          { icon: 'Moon', label: 'Best Night Tour', value: 'Gion Geisha District Walk' },
          { icon: 'Wine', label: 'Best Tasting', value: 'Fushimi Sake Brewery' },
        ],
      };

    case "best-fushimi-inari-tour-kyoto":
      return {
        title: "Which Is the Best Fushimi Inari Tour in Kyoto?",
        seoTitle: "Best Fushimi Inari Tour Kyoto 2026: 4 Real Options",
        description: "A standard guided shrine tour, an early-morning crowd-free visit, a lantern-lit night walk, or an e-bike version with hidden gems: an honest comparison of Fushimi Inari tours in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-inari-shrine-and-torii-gates-guided-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best Fushimi Inari experience is a standard guided tour of the shrine and its thousands of vermillion torii gates, since the gates themselves, the single most photographed sight in Kyoto, are the same regardless of operator, and a guide adds genuine context on the shrine's history and symbolism.",
            tourCard: { slug: "fushimi-inari-shrine-and-torii-gates-guided-tour", title: "Fushimi Inari Shrine and Torii Gates Guided Tour", description: "A standard guided tour of Fushimi Inari's torii gates.", price: "From $78", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/fushimi-inari-shrine-and-torii-gates-guided-tour/img0/1600.webp" },
          },
          {
            title: "If you want it without the crowds",
            content: "An early-morning visit timed before the main tour groups arrive, worth it for travelers who've seen photos of the gates packed with people and want the genuinely quieter, more atmospheric version of the walk.",
            tourCard: { slug: "early-morning-fushimi-inari-shrine-beat-the-crowds", title: "Early Morning Fushimi Inari Shrine - Beat the Crowds", description: "An early-morning visit to Fushimi Inari timed to avoid the crowds.", price: "From $150", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/early-morning-fushimi-inari-shrine-beat-the-crowds/img0/1600.webp" },
          },
          {
            title: "If you want the gates lit by lantern",
            content: "A night walk through the lantern-lit torii gates gives a completely different, more mysterious atmosphere than the daytime version, worth it for travelers who want to see the shrine in a way most day-trippers never do.",
            tourCard: { slug: "kyoto-night-walk-fushimi-inari-s-lantern-lit-torii-by-local-operator", title: "Kyoto Night Walk: Fushimi Inari's Lantern-Lit Torii", description: "A night walk through Fushimi Inari's lantern-lit torii gates.", price: "From $70", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-night-walk-fushimi-inari-s-lantern-lit-torii-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want to cover more ground",
            content: "An e-bike tour reaches hidden gems and temples beyond the main shrine path that walking tours don't cover, worth it for travelers who want a more active way to explore the area beyond just the gates themselves.",
            tourCard: { slug: "e-bike-tour-fushimi-inari-shrine-and-hidden-gems", title: "E-Bike Tour Fushimi Inari Shrine and Hidden Gems", description: "An e-bike tour of Fushimi Inari and nearby hidden gems.", price: "From $59", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/e-bike-tour-fushimi-inari-shrine-and-hidden-gems/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The famous dense cluster of gates near the entrance gets photographed by everyone, but the trail continues much further up Mount Inari with far fewer people the higher you climb, so keep walking past the first photo stop if you want quieter shots. Entry to the shrine grounds themselves is free and open 24 hours, which is what makes the early-morning and night-walk versions genuinely possible."
          }
        ],
        faqs: [
          { q: "What is the best Fushimi Inari tour in Kyoto?", a: "A standard guided tour suits most visitors, since the torii gates are the same regardless of operator and a guide adds real context on the shrine's history." },
          { q: "Is Fushimi Inari crowded?", a: "Yes, especially near the entrance during the day; an early-morning or night visit genuinely avoids most of the crowds." },
          { q: "Is Fushimi Inari Shrine free to visit?", a: "Yes, the shrine grounds are free and open 24 hours, which makes both early-morning and lantern-lit night visits possible without a ticketed time slot." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Fushimi Inari tour in Kyoto?", "acceptedAnswer": { "@type": "Answer", "text": "A standard guided tour suits most visitors." } },
            { "@type": "Question", "name": "Is Fushimi Inari Shrine free to visit?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the shrine grounds are free and open 24 hours." } }
          ]
        },
      };

    case "best-arashiyama-bamboo-grove-tour-kyoto":
      return {
        title: "Which Is the Best Arashiyama Bamboo Grove Tour in Kyoto?",
        seoTitle: "Best Arashiyama Bamboo Grove Tour Kyoto 2026: 4 Real Options",
        description: "A budget UNESCO walking tour, a private monkey park combo, a genuine hiking version, or a bamboo+temple+monkeys+sake combo: an honest comparison of Arashiyama bamboo grove tours in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-unesco-walking-tour-with-admission/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best Arashiyama experience is a budget UNESCO walking tour with admission, since the bamboo grove's towering stalks and the filtered light through them are the main draw and the walk through the grove itself is genuinely short, free to enter, and doesn't need a long booking.",
            tourCard: { slug: "arashiyama-unesco-walking-tour-with-admission", title: "Arashiyama UNESCO Walking Tour with Admission", description: "A budget walking tour of the Arashiyama bamboo grove and UNESCO site with admission.", price: "From $35", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-unesco-walking-tour-with-admission/img0/1600.webp" },
          },
          {
            title: "If you want the monkeys added",
            content: "A private tour pairing the bamboo grove with Iwatayama Monkey Park, worth it for travelers who want a genuine wildlife stop alongside the famous photo spot, with a private vehicle and pace rather than a shared group's.",
            tourCard: { slug: "private-tour-to-monkey-park-and-arashiyama-highlights-kyoto", title: "Private Tour to Monkey Park and Arashiyama Highlights", description: "A private tour pairing Arashiyama with Iwatayama Monkey Park.", price: "From $49", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-tour-to-monkey-park-and-arashiyama-highlights-kyoto/img0/1600.webp" },
          },
          {
            title: "If you want a genuine hike",
            content: "A proper hiking tour through the bamboo forest covers more ground than the standard short walk, worth it for travelers who want an active, longer route through the area rather than the quick photo-stop version most visitors do.",
            tourCard: { slug: "arashiyama-bamboo-forest-hiking-tour", title: "Arashiyama Bamboo Forest Hiking Tour", description: "A proper hiking tour through the Arashiyama bamboo forest.", price: "From $89", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-bamboo-forest-hiking-tour/img0/1600.webp" },
          },
          {
            title: "If you want the fullest combo",
            content: "This version bundles the bamboo grove with a temple and your choice of monkeys or a secret sake brewery, worth it for travelers who want maximum variety of stops bundled into one Arashiyama day.",
            tourCard: { slug: "arashiyama-bamboo-temple-with-monkeys-or-secret-sake-brewery-kyoto", title: "Arashiyama Bamboo, Temple, with Monkeys or Secret Sake Brewery", description: "A combo tour of the bamboo grove, a temple, and your choice of monkeys or a sake brewery.", price: "From $67", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-bamboo-temple-with-monkeys-or-secret-sake-brewery-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The bamboo grove's main path is free and open to the public, so the tour price pays for the guide and any combined stops rather than entry itself. Go early morning, ideally before 8am, since the narrow path gets genuinely packed with tour groups and photographers by mid-morning."
          }
        ],
        faqs: [
          { q: "What is the best Arashiyama bamboo grove tour in Kyoto?", a: "A budget UNESCO walking tour suits most visitors, since the grove's main path is short and free to enter; add the monkey park or a hike for more variety." },
          { q: "Is the Arashiyama bamboo grove free to visit?", a: "Yes, the main path through the grove is free and open to the public; tour prices pay for the guide and any additional stops." },
          { q: "What time should I visit the Arashiyama bamboo grove?", a: "Early morning, ideally before 8am, since the narrow path gets genuinely crowded with tour groups and photographers later in the day." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Arashiyama bamboo grove tour in Kyoto?", "acceptedAnswer": { "@type": "Answer", "text": "A budget UNESCO walking tour suits most visitors." } },
            { "@type": "Question", "name": "Is the Arashiyama bamboo grove free to visit?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the main path is free and open to the public." } }
          ]
        },
      };

    case "best-gion-tour-kyoto":
      return {
        title: "Which Is the Best Gion District Tour in Kyoto?",
        seoTitle: "Best Gion Tour Kyoto 2026: 4 Real Options",
        description: "A cheap nighttime walk with souvenir and snack, a geisha-focused night walk, a hidden gems and geisha culture version, or a sake and hidden gems night tour: an honest comparison of Gion district tours in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/gion-district-nighttime-walk-with-souvenir-and-snack/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best Gion tour is a nighttime walk with a souvenir and snack included, since it covers the district's lantern-lit streets at the lowest price while still including a small keepsake and bite to eat.",
            tourCard: { slug: "gion-district-nighttime-walk-with-souvenir-and-snack", title: "Gion District Nighttime Walk with Souvenir and Snack", description: "A nighttime walking tour of Gion including a souvenir and snack.", price: "From $12", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/gion-district-nighttime-walk-with-souvenir-and-snack/img0/1600.webp" },
          },
          {
            title: "If geisha culture is the real draw",
            content: "This version focuses specifically on the stories and history behind Gion's geisha culture, worth it for travelers who want more context on the district's traditions rather than just a scenic walk.",
            tourCard: { slug: "gion-geisha-district-walking-tour-stories-of-geisha", title: "Gion Geisha District Walking Tour: Stories of Geisha", description: "A walking tour of Gion focused on the stories and history of geisha culture.", price: "From $23", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/gion-geisha-district-walking-tour-stories-of-geisha/img0/1600.webp" },
          },
          {
            title: "If you want hidden gems included",
            content: "This version pairs the geisha culture angle with lesser-known hidden spots in Gion, worth it for travelers who've already seen the main streets and want to go beyond the obvious photo stops.",
            tourCard: { slug: "gion-hidden-gems-and-geisha-culture-guided-tour", title: "Gion Hidden Gems and Geisha Culture Guided Tour", description: "A guided tour of Gion covering hidden gems and geisha culture.", price: "From $30", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/gion-hidden-gems-and-geisha-culture-guided-tour/img0/1600.webp" },
          },
          {
            title: "If you want sake added to the night",
            content: "This version combines the geisha district walk with a sake stop and other hidden gems, worth it for travelers who want a drink included as part of the evening rather than just a guided walk.",
            tourCard: { slug: "kyoto-gion-night-tour-geisha-district-sake-and-hidden-gems-by-local-operator", title: "Kyoto Gion Night Tour: Geisha District, Sake and Hidden Gems", description: "A night tour of Gion's geisha district including sake and hidden gems.", price: "From $54", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-gion-night-tour-geisha-district-sake-and-hidden-gems-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "What locals call geiko and maiko in Kyoto's dialect, visitors usually call geisha; both terms refer to the same trained entertainers, and spotting one hurrying between appointments in the early evening is common but photographing them up close without permission is considered rude and in parts of Gion is now fined. Early evening is the best time to walk Gion's main streets, when the paper lanterns are lit but before the biggest crowds arrive."
          }
        ],
        faqs: [
          { q: "What is the best Gion tour in Kyoto?", a: "A nighttime walk with a souvenir and snack suits most visitors at the lowest price; go geisha-focused or add sake for more depth on the district's culture." },
          { q: "Is it okay to photograph geisha in Gion?", a: "Only with permission; photographing geiko or maiko up close without asking is considered rude, and in parts of Gion it's now fined." },
          { q: "What is the difference between geisha, geiko and maiko?", a: "Geisha is the general term; geiko and maiko are the Kyoto dialect terms for a fully trained entertainer and an apprentice, respectively." }
        ],
      };

    case "best-tea-ceremony-tour-kyoto":
      return {
        title: "Which Is the Best Tea Ceremony Experience in Kyoto?",
        seoTitle: "Best Tea Ceremony Tour Kyoto 2026: 4 Real Options",
        description: "A budget traditional ceremony, a sweets-making combo, a kimono and city car tour version, or a ceremony with a maiko: an honest comparison of tea ceremony experiences in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/traditional-tea-ceremony-experience-in-kyoto-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best tea ceremony experience is a standard traditional ceremony, since it covers the ritual's core etiquette and matcha preparation at the lowest price among the real options.",
            tourCard: { slug: "traditional-tea-ceremony-experience-in-kyoto-by-local-operator", title: "Traditional Tea Ceremony Experience in Kyoto", description: "A standard traditional tea ceremony experience in Kyoto.", price: "From $11", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/traditional-tea-ceremony-experience-in-kyoto-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want to make sweets too",
            content: "This version pairs the ceremony with hands-on Japanese sweets making, worth it for travelers who want an activity alongside the ritual rather than just observing and drinking.",
            tourCard: { slug: "japanese-traditional-sweets-making-and-tea-ceremony-in-kyoto", title: "Japanese Traditional Sweets Making and Tea Ceremony", description: "A tea ceremony paired with hands-on Japanese sweets making.", price: "From $24", duration: "95 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/japanese-traditional-sweets-making-and-tea-ceremony-in-kyoto/img0/1600.webp" },
          },
          {
            title: "If you want kimono and sightseeing added",
            content: "This version wraps the ceremony into a kimono rental and city car tour with photos, worth it for travelers who want the tea ceremony folded into a broader cultural day rather than a standalone activity.",
            tourCard: { slug: "kyoto-kimono-tea-ceremony-and-city-car-tour-with-photos-by-local-operator", title: "Kyoto Kimono, Tea Ceremony and City Car Tour with Photos", description: "A kimono rental, tea ceremony, and city car tour with photos.", price: "From $30", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/kyoto-kimono-tea-ceremony-and-city-car-tour-with-photos-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want a maiko present",
            content: "This version is performed with a maiko, an apprentice geisha, worth it for travelers who want the ceremony paired with Kyoto's traditional entertainer culture rather than a standalone tea master.",
            tourCard: { slug: "tea-ceremony-with-maiko-in-kyoto", title: "Tea Ceremony with Maiko in Kyoto", description: "A tea ceremony performed with a maiko in Kyoto.", price: "From $41", duration: "45 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/tea-ceremony-with-maiko-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The ceremony follows a specific sequence of bows, turns, and sips, so don't worry about getting it perfect; the host usually walks first-timers through each step as it happens. Sitting in the traditional kneeling seiza position can get uncomfortable for longer ceremonies, and most venues allow a seated chair alternative if you ask in advance."
          }
        ],
        faqs: [
          { q: "What is the best tea ceremony experience in Kyoto?", a: "A standard traditional ceremony suits most visitors at the lowest price; add sweets making for a hands-on activity, or a maiko for a more theatrical, cultural experience." },
          { q: "Do I need to know tea ceremony etiquette beforehand?", a: "No, the host walks first-timers through each step, including bows, turns, and sips, as the ceremony happens." },
          { q: "Can I sit on a chair instead of kneeling during the ceremony?", a: "Most venues offer a chair alternative to the traditional seiza kneeling position if you ask in advance." },
        ],
      };

    // GEO trust page (2026-10)
    case "should-i-book-kyoto-tour-direct-or-through-app":
      return {
        title: "Should You Book a Kyoto Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Kyoto Tour",
        description: "Direct-with-the-guide vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-private-morning-tour-bamboo-grove-and-zen-temple-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Kyoto guides will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA private Arashiyama morning tour or a Gion night walk involves real logistics — the exact meeting time to beat the crowds, what a guide can and can't guarantee about seeing a geiko. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through a guide's own contact or a polished app — you're booking blind either way.",
            tourCard: { slug: "arashiyama-private-morning-tour-bamboo-grove-and-zen-temple-kyoto", title: "Arashiyama Private Morning Tour: Bamboo Grove and Zen Temple", description: "Ask about the exact meeting time needed to beat the crowds before you book.", price: "From $108.50", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/arashiyama-private-morning-tour-bamboo-grove-and-zen-temple-kyoto/img0/1600.webp" },
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local guide removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the guide who actually leads the tour. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found on a travel blog is also \"direct,\" and has none of the accountability of a platform that vets guides and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or a guide's own contact page — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the sake brewery tour or the Gion walk would know — whether the tasting accommodates someone who doesn't drink, or what the realistic chance of seeing a geiko actually is. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the guide can't take your date.** If a platform or guide can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Kyoto tour — the [best tours in Kyoto](/japan/kyoto/best-tours-in-kyoto), the Arashiyama morning tour, the Gion night walk — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local guide directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Kyoto; several of our tours are also run by the same guides through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: { slug: "gion-geisha-district-night-walking-tour", title: "Gion Geisha District Night Walking Tour", description: "Ask what a realistic chance of seeing a geiko looks like before booking.", price: "From $39.50", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/gion-geisha-district-night-walking-tour/img0/1600.webp" },
          },
        ],
        faqs: [
          { q: "Is it better to book a Kyoto tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local guide's own contact." },
          { q: "Is it cheaper to book Kyoto tours direct with a guide?", a: "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Kyoto tour guide is legit before booking?", a: "Message them a specific question — the exact crowd-beating meeting time, a dietary need at the sake tasting — before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Kyoto tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local guide before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Kyoto tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Kyoto tours direct with a guide?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Kyoto tour guide is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Kyoto tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local guide before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-10)
    case "how-much-should-a-private-tour-guide-cost-in-kyoto":
      return {
        title: "How Much Should a Private Tour Guide Cost in Kyoto?",
        seoTitle: "Kyoto Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private local guide in Kyoto in 2026, by tour length and type, so you know what's fair before you book.",
        heroImage: K_MORNING.image,
        sections: [
          {
            title: "The Short Answer",
            content: "Kyoto's pricing spread is wide depending on format. A **themed half-day tour (food, bike, a night Gion walk) typically runs $38-115 per person**, while a **premium curated private day (a classic full Kyoto circuit, or an early-morning crowd-beating tour) can run $260-330** — often priced as a flat rate for a small group rather than strictly per person, since these are built around a dedicated private guide and vehicle for the whole day.",
            tourCard: K_MORNING,
          },
          {
            title: "What Changes the Price",
            content: "**Format is the biggest lever in Kyoto specifically** — a themed walking or food tour prices per person like most cities, but a full-day private circuit with a dedicated guide and driver is often quoted as one flat price for the group, which is actually *better* value for a group of 3-4 than splitting a per-person rate would be. **Timing** matters for the early-morning Arashiyama-style tours — the premium reflects the logistics of starting before dawn to beat the crowds, not just the guide's base rate.",
            tourCard: K_CLASSIC,
          },
          {
            title: "Red Flags on Price",
            content: "Because Kyoto pricing varies so much by format, the real question to ask isn't \"is this price normal\" but \"is this a flat group rate or a per-person rate, and what exactly does the day include?\" A quote that doesn't specify this clearly, or that changes once you ask for details, is worth questioning before you pay.",
            tourCard: K_BIKE,
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask directly whether a quote is per person or a flat group rate, and what's included for that price — transport, entrance fees, meals. On AsiaByLocals, every Kyoto tour's price can be questioned on WhatsApp (+91 84495 38716) or email before you book, confirmed by a real person. See our [full trust and licensing FAQ](/about-us) for how we're set up, or browse [all Kyoto tours](/japan/kyoto) to compare real, current prices directly.",
            tourCard: K_NISHIKI,
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Kyoto?", a: "A themed half-day tour (food, bike, a night walk) typically runs $38-115 per person, while a premium full-day private circuit can run $260-330, often as a flat rate for a small group." },
          { q: "Is a Kyoto private tour price per person or for the group?", a: "It varies by format — themed activity tours are usually per person, while a full-day private circuit with a dedicated guide and vehicle is often one flat price for the whole group. Always ask which applies before comparing quotes." },
          { q: "Why do early-morning Kyoto tours cost more?", a: "The premium reflects the logistics of starting before dawn to beat the crowds at sites like Arashiyama and Fushimi Inari, not just a higher base guide rate." },
          { q: "Can I ask AsiaByLocals about a Kyoto tour price before booking?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will clarify exactly what a quote includes." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Kyoto?", "acceptedAnswer": { "@type": "Answer", "text": "A themed half-day tour typically runs $38-115 per person, while a premium full-day private circuit can run $260-330, often as a flat group rate." } },
            { "@type": "Question", "name": "Is a Kyoto private tour price per person or for the group?", "acceptedAnswer": { "@type": "Answer", "text": "It varies by format — ask which applies before comparing quotes." } },
            { "@type": "Question", "name": "Why do early-morning Kyoto tours cost more?", "acceptedAnswer": { "@type": "Answer", "text": "The premium reflects the logistics of starting before dawn to beat the crowds." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals about a Kyoto tour price before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person." } },
          ],
        },
      };

    case "is-amanohashidate-ine-tour-worth-it-kyoto":
      return {
        title: "Is the Amanohashidate and Ine Boat Houses Day Trip Worth It from Kyoto?",
        description: "An honest look at the Amanohashidate and Ine boat houses day trip from Kyoto, a remote coastal 'sandbar of heaven' destination distinct from the city's temples and bamboo groves.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/amanohashidate-and-ine-boat-houses-day-trip-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Amanohashidate, nicknamed one of Japan's three best scenic views, is a pine-covered sandbar stretching across a bay, paired here with Ine's picturesque boat houses built directly over the water — a genuinely different coastal landscape from Kyoto's temples, shrines, and bamboo groves.",
            tourCard: { slug: "amanohashidate-and-ine-boat-houses-day-trip-in-kyoto", title: "Amanohashidate and Ine Boat Houses Day Trip", description: "A day trip to the Amanohashidate sandbar and Ine's boat houses from Kyoto.", price: "From $96", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/amanohashidate-and-ine-boat-houses-day-trip-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a long day trip to Kyoto's northern coast, so budget the full day rather than combining it with city sightseeing." },
        ],
        faqs: [
          { q: "Is the Amanohashidate and Ine day trip worth it from Kyoto?", a: "Yes, for a genuinely different coastal landscape, one of Japan's three best scenic views, distinct from Kyoto's temples and bamboo groves." },
        ],
      };

    case "is-sound-bath-worth-it-kyoto":
      return {
        title: "Is the Private Japanese Sound Bath Worth It in Kyoto?",
        description: "An honest look at Kyoto's private Japanese sound bath experience in a traditional machiya, a quiet wellness activity distinct from the city's temple-hopping itineraries.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/escape-the-crowds-with-a-private-japanese-sound-bath-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This private sound bath session in a traditional machiya house gives a genuinely quiet, meditative escape from Kyoto's crowded temple circuits — a wellness-focused activity rather than more sightseeing, good for slowing down mid-trip.",
            tourCard: { slug: "escape-the-crowds-with-a-private-japanese-sound-bath-in-kyoto", title: "Escape the Crowds with a Private Japanese Sound Bath", description: "A private Japanese sound bath session in a traditional Kyoto machiya.", price: "From $152", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/escape-the-crowds-with-a-private-japanese-sound-bath-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book this for a quieter day in your itinerary — it's meant as a restorative break, not paired with a packed sightseeing schedule." },
        ],
        faqs: [
          { q: "Is the sound bath worth it in Kyoto?", a: "Yes, for a genuinely quiet, meditative break from the city's crowded temple circuits." },
        ],
      };

    case "is-ninja-weapon-workshop-worth-it-kyoto":
      return {
        title: "Is the Craft-Your-Own Ninja Weapon Workshop Worth It in Kyoto?",
        description: "An honest look at Kyoto's craft-your-own ninja weapon and shogun mask workshop, a hands-on creative activity distinct from the city's temple and tea-ceremony sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/craft-your-own-ninja-weapon-sh-gun-mask-workshop-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This workshop lets you craft your own ninja weapon or shogun-style mask by hand, a genuinely fun, hands-on creative activity distinct from Kyoto's usual temple circuits and tea ceremonies — especially good for families or anyone wanting a tangible souvenir.",
            tourCard: { slug: "craft-your-own-ninja-weapon-sh-gun-mask-workshop-in-kyoto", title: "Craft Your Own Ninja Weapon or Shogun Mask Workshop", description: "A hands-on workshop crafting your own ninja weapon or shogun mask.", price: "From $140", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/craft-your-own-ninja-weapon-sh-gun-mask-workshop-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior crafting skill is needed, and you take your finished piece home as a unique, tangible souvenir." },
        ],
        faqs: [
          { q: "Is the ninja weapon workshop worth it in Kyoto?", a: "Yes, for a fun, hands-on creative activity, especially good for families, distinct from the city's temple sightseeing." },
        ],
      };

    case "is-sushi-making-workshop-worth-it-kyoto":
      return {
        title: "Is the Small-Group Sushi Making Workshop Worth It in Kyoto?",
        description: "An honest look at the small-group authentic sushi making workshop in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/small-group-authentic-sushi-making-workshop-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning real sushi-making technique from a knowledgeable instructor in a small group gives genuinely hands-on insight that just eating sushi at a restaurant never provides, and at 1.5 hours it's an easy addition to a day of temple sightseeing.",
            tourCard: { slug: "small-group-authentic-sushi-making-workshop-in-kyoto", title: "Small-Group Authentic Sushi Making Workshop", description: "A small-group hands-on sushi making workshop in Kyoto.", price: "From $120", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-authentic-sushi-making-workshop-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come hungry — you'll be eating what you make, which is typically a full, satisfying meal.",
          },
        ],
        faqs: [
          { q: "Is the sushi making workshop worth it in Kyoto?", a: "Yes, it gives genuinely hands-on technique insight that simply eating sushi at a restaurant never provides." },
        ],
      };

    case "is-nintendo-museum-worth-it-kyoto":
      return {
        title: "Is the Nintendo Museum Worth It in Kyoto?",
        description: "An honest look at the Nintendo Museum in Kyoto, tracing the company's history from playing cards to video games.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nintendo-museum-admission-ticket-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nintendo is headquartered in Kyoto, and this museum traces the company's genuinely surprising history from playing cards to global gaming icon, a must for any real Nintendo fan and a fun, different stop from the city's usual temple circuit.",
            tourCard: { slug: "nintendo-museum-admission-ticket-in-kyoto", title: "Nintendo Museum Admission Ticket", description: "An admission ticket to the Nintendo Museum in Kyoto.", price: "From $100", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/nintendo-museum-admission-ticket-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Tickets are genuinely limited and released via a lottery system — book as far in advance as the operator allows.",
          },
        ],
        faqs: [
          { q: "Is the Nintendo Museum worth it in Kyoto?", a: "Yes, for any real Nintendo fan, it traces a genuinely surprising company history and makes a fun change from temple sightseeing." },
        ],
      };

    case "is-yuzen-dyeing-worth-it-kyoto":
      return {
        title: "Is the Traditional Yuzen Dyeing Experience Worth It in Kyoto?",
        description: "An honest look at the traditional Yuzen dyeing experience in Kyoto, a centuries-old textile art form.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/traditional-yuzen-dyeing-experience-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yuzen is a genuinely centuries-old Kyoto textile dyeing tradition, historically used on kimono fabric, and this hands-on class lets you try the technique yourself and leave with a real handmade piece, distinct from the more commonly offered pottery or calligraphy workshops.",
            tourCard: { slug: "traditional-yuzen-dyeing-experience-in-kyoto", title: "Traditional Yuzen Dyeing Experience", description: "A hands-on traditional Yuzen textile dyeing experience in Kyoto.", price: "From $230", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/traditional-yuzen-dyeing-experience-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is priced higher than most craft workshops, reflecting the genuine skill and historical pedigree of the Yuzen technique.",
          },
        ],
        faqs: [
          { q: "Is the Yuzen dyeing experience worth it in Kyoto?", a: "Yes, it's a genuinely centuries-old textile art, distinct from the more commonly offered pottery or calligraphy workshops." },
        ],
      };

    case "is-archery-workshop-worth-it-kyoto":
      return {
        title: "Is the Japanese Archery Workshop Worth It in Kyoto?",
        description: "An honest look at the Japanese archery (kyudo) workshop with an experienced instructor in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Japanese archery, or kyudo, is treated as a genuine meditative discipline rather than just a sport, and learning the proper form from an experienced instructor gives real insight into a tradition most visitors never get to try hands-on.",
            tourCard: { slug: "japanese-archery-workshop-with-experienced-instructor-in-kyoto", title: "Japanese Archery Workshop with Experienced Instructor", description: "A hands-on Japanese archery (kyudo) workshop in Kyoto.", price: "From $81", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior archery experience is needed — the instructor focuses on proper form and technique from the basics.",
          },
        ],
        faqs: [
          { q: "Is the Japanese archery workshop worth it in Kyoto?", a: "Yes, kyudo is treated as a genuine meditative discipline, giving real insight into a tradition most visitors never try hands-on." },
        ],
      };

    case "is-samurai-ninja-museum-worth-it-kyoto":
      return {
        title: "Is the Samurai Ninja Museum Guided Tour Worth It in Kyoto?",
        description: "An honest look at the Samurai Ninja Museum guided tour in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This museum gives genuine historical context behind samurai armor and ninja tools through a guided tour, distinct from the city's hands-on ninja weapon workshop, worth it for travelers wanting the history and artifacts explained before or instead of a purely hands-on activity.",
            tourCard: { slug: "samurai-ninja-museum-guided-tour-in-kyoto", title: "Samurai Ninja Museum guided tour in Kyoto", description: "A guided tour of the Samurai Ninja Museum in Kyoto.", price: "From $30", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pair this with the city's hands-on ninja weapon workshop for a fuller day if you want both the history and the practice.",
          },
        ],
        faqs: [
          { q: "Is the Samurai Ninja Museum guided tour worth it in Kyoto?", a: "Yes, for genuine historical context on samurai armor and ninja tools, a good complement to the city's hands-on ninja weapon workshop." },
        ],
      };

    case "is-tea-ceremony-with-maiko-worth-it-kyoto":
      return {
        title: "Is the Tea Ceremony with Maiko Worth It in Kyoto?",
        description: "An honest look at the tea ceremony with a maiko in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Having an apprentice geisha host the tea ceremony gives a genuinely rare, close encounter with Kyoto's maiko culture, worth it specifically for travelers who want more than a glimpse of a maiko from a distance on the street.",
            tourCard: { slug: "tea-ceremony-with-maiko-in-kyoto", title: "Tea Ceremony with Maiko in Kyoto", description: "A tea ceremony experience hosted by a maiko in Kyoto.", price: "From $41", duration: "45 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book well in advance — sessions with a maiko are genuinely limited and fill up faster than standard tea ceremonies.",
          },
        ],
        faqs: [
          { q: "Is the tea ceremony with Maiko worth it in Kyoto?", a: "Yes, for a genuinely rare, close encounter with maiko culture, far beyond just spotting one from a distance on the street." },
        ],
      };

    case "is-shibori-scarf-class-worth-it-kyoto":
      return {
        title: "Is the Hanakoushi Shibori Cotton Scarf Class Worth It in Kyoto?",
        description: "An honest look at the Hanakoushi Shibori cotton scarf-making class in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Shibori is a traditional Japanese tie-dye technique distinct from the city's yuzen painted-dyeing craft, worth it for travelers wanting to learn a different textile method and take home a genuinely handmade cotton scarf.",
            tourCard: { slug: "hanakoushi-shibori-cotton-scarf-class-in-kyoto", title: "Hanakoushi Shibori Cotton Scarf Class in Kyoto", description: "A hands-on Hanakoushi Shibori cotton scarf-making class in Kyoto.", price: "From $55", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Your scarf is ready to wear by the end of the short session, making it a genuinely quick, practical souvenir.",
          },
        ],
        faqs: [
          { q: "Is the Shibori scarf class worth it in Kyoto?", a: "Yes, for a genuinely different traditional textile technique than yuzen dyeing, with a real handmade scarf to take home." },
        ],
      };

    case "is-chopstick-making-workshop-worth-it-kyoto":
      return {
        title: "Is the Chopstick Making Workshop at HASHI LAB Worth It in Kyoto?",
        description: "An honest look at the chopstick making workshop at HASHI LAB in Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Making a real pair of chopsticks from scratch gives a genuinely practical, everyday souvenir distinct from the city's more decorative crafts, worth it specifically for travelers wanting a quick, functional item rather than purely ornamental artwork.",
            tourCard: { slug: "chopstick-making-workshop-at-hashi-lab-in-kyoto", title: "Chopstick Making Workshop at HASHI LAB in Kyoto", description: "A hands-on chopstick making workshop at HASHI LAB in Kyoto.", price: "From $33", duration: "45 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/japanese-archery-workshop-with-experienced-instructor-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good short, inexpensive activity to slot between bigger sightseeing stops, given the quick session length.",
          },
        ],
        faqs: [
          { q: "Is the chopstick making workshop worth it in Kyoto?", a: "Yes, for a genuinely practical, everyday souvenir, distinct from the city's more decorative, purely ornamental crafts." },
        ],
      };

    case "is-manga-drawing-workshop-worth-it-kyoto":
      return {
        title: "Is the Manga Drawing Workshop Worth It in Kyoto?",
        description: "An honest look at Kyoto's manga drawing workshop guided by a professional artist, a hands-on take on one of Japan's most famous art forms.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/manga-drawing-workshop-guided-by-pro-artist-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning manga technique directly from a professional artist is a genuinely different creative activity than Kyoto's usual temple-and-craft sightseeing, worth it specifically for travelers interested in Japanese illustration rather than traditional crafts like pottery or dyeing.",
            tourCard: { slug: "manga-drawing-workshop-guided-by-pro-artist-in-kyoto", title: "Manga Drawing Workshop Guided by Pro Artist in Kyoto", description: "A hands-on manga drawing workshop guided by a professional artist.", price: "From $329", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/manga-drawing-workshop-guided-by-pro-artist-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior drawing experience is needed, but come with genuine enthusiasm for manga as an art form, since the session is priced as a dedicated artistic experience, not a casual activity.",
          },
        ],
        faqs: [
          { q: "Is the manga drawing workshop worth it in Kyoto?", a: "Yes, for travelers genuinely interested in Japanese illustration, learning directly from a professional artist rather than following a generic craft class." },
        ],
      };

    case "is-maki-e-lacquer-workshop-worth-it-kyoto":
      return {
        title: "Is the Maki-e Lacquer Art Workshop Worth It in Kyoto?",
        description: "An honest look at Kyoto's maki-e lacquer art workshop, a hands-on introduction to a centuries-old Japanese gold-dust decorative technique.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/maki-e-lacquer-art-workshop-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Maki-e is a genuinely prestigious centuries-old lacquer technique using gold and silver dust, rarely offered as a tourist workshop, making this a real find for travelers who want a deeper craft experience than Kyoto's more common pottery or dyeing classes.",
            tourCard: { slug: "maki-e-lacquer-art-workshop-in-kyoto", title: "Maki-e Lacquer Art Workshop in Kyoto", description: "A hands-on maki-e lacquer art workshop in Kyoto.", price: "From $238", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/maki-e-lacquer-art-workshop-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Handle your finished piece carefully on the way home — genuine lacquerware needs time to fully cure and is more delicate than it looks.",
          },
        ],
        faqs: [
          { q: "Is the maki-e lacquer workshop worth it in Kyoto?", a: "Yes, for a genuinely prestigious, rarely offered craft experience using real gold and silver dust, deeper than the city's more common pottery or dyeing classes." },
        ],
      };

    case "is-kifune-shrine-day-trip-worth-it-kyoto":
      return {
        title: "Is the Kifune Shrine Day Trip Worth It from Kyoto?",
        description: "An honest look at the Kifune Shrine and sacred Kibune Valley day trip, a quieter mountain escape from Kyoto's busiest temple circuits.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kifune-shrine-and-the-sacred-kifune-valley-day-trip-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kifune Shrine and its river-valley setting give a genuinely quieter, more atmospheric alternative to Kyoto's famously crowded central temples, a worthwhile day trip for travelers wanting mountain scenery and a real sense of seclusion.",
            tourCard: { slug: "kifune-shrine-and-the-sacred-kifune-valley-day-trip-in-kyoto", title: "Kifune Shrine and the Sacred Kifune Valley Day Trip in Kyoto", description: "A day trip to Kifune Shrine and the sacred Kibune Valley from Kyoto.", price: "From $206", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/kifune-shrine-and-the-sacred-kifune-valley-day-trip-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pair this with nearby Kurama if you have the time and energy, since the two are connected by a scenic mountain hiking trail.",
          },
        ],
        faqs: [
          { q: "Is the Kifune Shrine day trip worth it from Kyoto?", a: "Yes, for a genuinely quieter, more atmospheric alternative to Kyoto's crowded central temples, with real mountain scenery." },
        ],
      };

    case "is-asuka-ancient-capital-tour-worth-it-kyoto":
      return {
        title: "Is the Asuka Ancient Capital Tour Worth It from Kyoto?",
        description: "An honest look at the private guided tour of Asuka, one of Japan's earliest ancient capitals, offered as a day trip from Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/asuka-private-guided-tour-of-an-ancient-capital-of-japan-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Asuka was genuinely Japan's capital centuries before Kyoto itself, and this private guided tour covers ancient burial mounds and historic sites that predate Kyoto's own famous temples, a worthwhile deep-history detour for travelers who've already covered the city's main sights.",
            tourCard: { slug: "asuka-private-guided-tour-of-an-ancient-capital-of-japan-kyoto", title: "Asuka: Private Guided Tour of an Ancient Capital of Japan", description: "A private guided tour of Asuka, one of Japan's earliest ancient capitals.", price: "From $535", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/asuka-private-guided-tour-of-an-ancient-capital-of-japan-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a premium private tour, so it's worth it specifically for travelers with a genuine interest in ancient Japanese history, not as a general-purpose day trip.",
          },
        ],
        faqs: [
          { q: "Is the Asuka ancient capital tour worth it from Kyoto?", a: "Yes, for travelers with a genuine interest in ancient Japanese history — Asuka predates Kyoto itself as the country's capital." },
        ],
      };

    case "is-yamashina-farm-tour-worth-it-kyoto":
      return {
        title: "Is the Yamashina Farm Tour with Breakfast Worth It in Kyoto?",
        description: "An honest look at the Yamashina farm tour with breakfast, a rural countryside morning distinct from Kyoto's temple-heavy sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/yamashina-farm-tour-with-breakfast-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This genuinely rural morning on a working farm, with a real breakfast included, gives a different side of the Kyoto area than its temples and geisha districts, worth it for travelers wanting an easy, low-key countryside start to the day.",
            tourCard: { slug: "yamashina-farm-tour-with-breakfast-in-kyoto", title: "Yamashina Farm Tour with Breakfast in Kyoto", description: "A rural farm tour with breakfast included near Kyoto.", price: "From $227", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/yamashina-farm-tour-with-breakfast-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good early-morning slot before an afternoon of temple sightseeing, since the pace here is genuinely relaxed rather than packed.",
          },
        ],
        faqs: [
          { q: "Is the Yamashina farm tour worth it in Kyoto?", a: "Yes, for a genuinely relaxed, rural morning that's a different side of the Kyoto area than its temples and geisha districts." },
        ],
      };

    case "is-nishijin-weaving-worth-it-kyoto":
      return {
        title: "Is the Nishijin Weaving Experience in the Oldest Geisha District Worth It?",
        description: "An honest look at Kyoto's Nishijin weaving workshop in the historic Nishijin textile district.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for travelers with genuine interest in Japanese textiles — Nishijin is historically one of Japan's most important silk-weaving districts, and this hands-on class teaches the traditional loom technique in the actual neighborhood where it's practiced.",
            tourCard: { slug: "try-nishijin-weaving-in-the-oldest-geisha-district-in-kyoto", title: "Try Nishijin Weaving in the Oldest Geisha District in Kyoto", description: "A hands-on traditional weaving workshop in Kyoto's historic Nishijin textile district.", price: "From $244", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Combine this with a walk through the surrounding Nishijin neighborhood, since the district itself has genuine historic character worth exploring.",
          },
        ],
        faqs: [
          { q: "Is the Nishijin weaving experience worth it in Kyoto?", a: "Yes, for travelers with genuine interest in traditional Japanese textiles, taught in the actual historic district where the craft originated." },
        ],
      };

    case "is-wagyu-kaiseki-historic-villa-worth-it-kyoto":
      return {
        title: "Is the Wagyu Kaiseki Dinner in a Historic Villa Worth It in Kyoto?",
        description: "An honest look at Kyoto's Wagyu kaiseki dinner reservation in a historic villa.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want Kyoto's two culinary and architectural highlights combined — kaiseki (Japan's traditional multi-course haute cuisine) built around genuine Wagyu beef, served inside an actual historic villa rather than a modern restaurant.",
            tourCard: { slug: "wagyu-kaiseki-dinner-in-a-historic-villa-reservation-in-kyoto", title: "Wagyu Kaiseki Dinner in a Historic Villa Reservation in Kyoto", description: "A Wagyu kaiseki multi-course dinner reservation inside a historic Kyoto villa.", price: "From $290", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book well ahead — reservations at historic villas for kaiseki dining are limited and fill up faster than standard restaurant bookings.",
          },
        ],
        faqs: [
          { q: "Is the Wagyu kaiseki dinner in a historic villa worth it in Kyoto?", a: "Yes, for travelers wanting Kyoto's traditional haute cuisine and historic architecture combined in one memorable meal." },
        ],
      };

    case "is-samurai-canals-sake-brewery-worth-it-kyoto":
      return {
        title: "Is the Samurai Canals and Edo Sake Brewery Walk Worth It in Kyoto?",
        description: "An honest look at Kyoto's walking tour covering historic samurai-era canals and an Edo-period sake brewery.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for travelers wanting genuine Edo-period history away from the main temple circuit — this walk covers canals built during the samurai era and stops at a working sake brewery with real historic roots, a distinct angle from Kyoto's usual geisha-district and temple tours.",
            tourCard: { slug: "samurai-canals-and-edo-sake-brewery-walk-in-kyoto", title: "Samurai Canals and Edo Sake Brewery Walk in Kyoto", description: "A walking tour covering historic samurai-era canals and an Edo-period sake brewery in Kyoto.", price: "From $198", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask whether sake tasting is included at the brewery stop, since this varies by tour and adds real value if it is.",
          },
        ],
        faqs: [
          { q: "Is the samurai canals and sake brewery walk worth it in Kyoto?", a: "Yes, for travelers wanting genuine Edo-period history, distinct from Kyoto's usual geisha-district and temple sightseeing." },
        ],
      };

    case "is-amanohashidate-ine-tour-worth-it-kyoto":
      return {
        title: "Is the Kyoto Amanohashidate and Ine Premium Small-Group Tour Worth It?",
        description: "An honest look at the premium small-group tour to Amanohashidate and Ine from Kyoto.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to see a genuinely different coastal side of the Kyoto region — Amanohashidate is one of Japan's three most scenic views, and Ine is known for its boathouses built directly over the water, both well off the standard temple circuit.",
            tourCard: { slug: "kyoto-amanohashidate-and-ine-premium-small-group-tour-by-local-operator", title: "Kyoto Amanohashidate and Ine Premium Small-Group Tour by Local Operator", description: "A premium small-group tour to the coastal towns of Amanohashidate and Ine from Kyoto.", price: "From $304", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "It's a genuinely long day trip from Kyoto, so confirm total travel time fits comfortably within your schedule.",
          },
        ],
        faqs: [
          { q: "Is the Amanohashidate and Ine tour worth it from Kyoto?", a: "Yes, for travelers wanting a genuinely different coastal side of the region, well off the standard temple circuit." },
        ],
      };

    case "is-keihoku-miyama-countryside-car-tour-worth-it-kyoto":
      return {
        title: "Is the Keihoku and Miyama Countryside Guided Car Tour Worth It in Kyoto?",
        description: "An honest look at the full-day guided car tour through Keihoku and Miyama's rural countryside from Kyoto.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/keihoku-and-miyama-countryside-guided-car-tour-in-kyoto/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuine rural Japan beyond Kyoto's temple circuit — Keihoku and Miyama's thatched-roof villages and quiet shrines like Yamakuni Shrine and Joshoko-ji Temple give a real countryside contrast to the city's busier tourist sites.",
            tourCard: { slug: "keihoku-and-miyama-countryside-guided-car-tour-in-kyoto", title: "Keihoku and Miyama Countryside Guided Car Tour in Kyoto", description: "A full-day guided car tour through Keihoku and Miyama's rural countryside from Kyoto.", price: "From $410", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/keihoku-and-miyama-countryside-guided-car-tour-in-kyoto/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuinely rural day with limited English signage, so having a guided car tour removes real logistical hassle compared to self-driving or public transport.",
          },
        ],
        faqs: [
          { q: "Is the Keihoku and Miyama countryside car tour worth it from Kyoto?", a: "Yes, for travelers wanting genuine rural Japan beyond Kyoto's busier temple circuit." },
        ],
      };

    default:
      return null;
    }
}
