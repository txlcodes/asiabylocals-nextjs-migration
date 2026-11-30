// Hiroshima authority pages (2026-08). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getHiroshimaInfoContent() -> getCityInfoContent().
import type { CityInfoData } from './cityInfoContent';

const X_BIKE = {
  slug: 'hiroshima-morning-tour',
  title: 'Hiroshima by Bike: Guided Morning Ride to Icons & Hidden Gems',
  description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
  price: 'From USD 83',
  duration: '3.5 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830605/asiabylocals/tours/hiroshima-hiroshima-by-bike-guided-morning-ride-to-icons-hidden-gems/img0.png',
};

const X_FULL = {
  slug: 'miyajima-full-day-tour',
  title: 'Hiroshima & Miyajima Full-Day Small-Group Tour',
  description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
  price: 'From USD 94',
  duration: '8 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830571/asiabylocals/tours/hiroshima-hiroshima-miyajima-full-day-small-group-tour-island-temples-to-peace-p/img0.jpg',
};

const X_PRIV = {
  slug: 'hiroshima-private-tour',
  title: 'Hiroshima Private History Tour: Peace Park & Museum at Your Own Pace',
  description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
  price: 'From USD 77',
  duration: '3 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830506/asiabylocals/tours/hiroshima-hiroshima-private-history-tour-peace-park-museum-at-your-own-pace/img0.jpg',
};

const X_KYUDO = {
  slug: 'hiroshima-experience',
  title: 'Hiroshima Kyudo Experience: Traditional Japanese Archery',
  description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
  price: 'From USD 54',
  duration: '1 hour',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830587/asiabylocals/tours/hiroshima-hiroshima-kyudo-experience-traditional-japanese-archery-in-uniform/img0.jpg',
};

const X_MIYA = {
  slug: 'miyajima-half-day-tour',
  title: 'Miyajima Half-Day Small-Group Island Tour from Hiroshima',
  description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
  price: 'From USD 58',
  duration: '4 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830551/asiabylocals/tours/hiroshima-miyajima-half-day-small-group-island-tour-from-hiroshima/img0.jpg',
};

const X_KURE = {
    slug: 'kure-naval-history-walk-yamato-museum-submarine',
    title: "Kure Naval History Walk",
    description: 'The Yamato Museum and a decommissioned submarine you walk inside, thirty minutes from Hiroshima.',
    price: 'From $62',
    duration: '3 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788734124/asiabylocals/tours/kure-naval-history-walk-yamato-museum-submarine/img0.jpg',
};

export function getHiroshimaInfoContent(slug: string): CityInfoData | null {
    switch (slug) {
        case 'best-time-to-visit-hiroshima':
            return {
        title: 'Best Time to Visit Hiroshima: Weather, Cherry Blossoms, Oyster Season & When to Avoid the Crowds',
        seoTitle: 'Best Time to Visit Hiroshima (2026)',
        description: 'Month-by-month guide to visiting Hiroshima: cherry blossom dates, the August 6 Peace Memorial Ceremony, winter oyster season and typhoon timing.',
        fastFacts: [
          { icon: 'flower-2', label: 'Cherry blossoms', value: 'Late Mar - early Apr (2026 full bloom ~Mar 29-31)' },
          { icon: 'sun', label: 'Best overall windows', value: 'Late Mar-May & Oct-early Dec' },
          { icon: 'utensils', label: 'Oyster season', value: 'Oct-Mar, peak Dec-Feb' },
          { icon: 'cloud-rain', label: 'Wettest / riskiest', value: 'Rainy season Jun-mid Jul; typhoons peak Aug-Sep' },
        ],
        sections: [
          {
            title: 'The short answer: late March to May, or October to early December',
            icon: 'calendar-days',
            content: 'Hiroshima is at its best in two windows. Spring (late March through May) brings mild 15-22°C days, cherry blossoms along the rivers that thread through the city, and comfortable walking weather for the Peace Memorial Park and Miyajima. Autumn (October to early December) delivers crisp air, stable skies and maple color — Miyajima\'s Momijidani (\'Maple Valley\') Park is genuinely one of the best autumn-leaf spots in western Japan, usually peaking mid-to-late November.\n\nIf we had to pick one week, it would be the first week of April (blossoms at or just past full bloom, before Golden Week crowds) or the third week of November (peak maples on Miyajima). Both windows are popular, so book Hiroshima and especially Miyajima accommodation 2-3 months ahead.\n\nThe honest downside seasons: June is rainy season (tsuyu) with persistent drizzle, and mid-July through August is hot and humid — regularly 32-35°C with heavy air. Hiroshima is still very visitable in summer, but plan Peace Park early in the morning and save indoor time (the museum, Okonomimura) for midday.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
          {
            title: 'Cherry blossom timing in Hiroshima',
            icon: 'flower-2',
            content: 'Hiroshima\'s cherry blossoms typically open in the second half of March and hit full bloom around the end of March to early April. For 2026, forecasters called first bloom for roughly March 19-22 with full bloom around March 29-31 — a fairly typical year. Full bloom lasts about a week if the weather holds; a rainy, windy day can strip the trees fast, so build a day or two of flexibility into a blossom-focused trip.\n\nThe best hanami spots are free and central: the riverbanks of Peace Memorial Park (the contrast of blossoms against the A-Bomb Dome is quietly powerful), Hiroshima Castle\'s moat, and Hijiyama Park east of the center. On Miyajima, the blossoms around the Five-Storied Pagoda and along the Omotesando approach bloom on roughly the same schedule as the city.\n\nOne warning: Golden Week (April 29 to May 5) is Japan\'s biggest domestic holiday cluster. Hotels double in price and Miyajima\'s ferries and ropeway run long queues. If your dates are flexible, finish your trip before April 28.',
            tourCard: {
              slug: 'miyajima-guided-tour',
              title: 'Hiroshima & Miyajima in One Day: A-Bomb Dome & Itsukushima with a Local',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 237.26',
              duration: '7 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830513/asiabylocals/tours/hiroshima-hiroshima-miyajima-in-one-day-a-bomb-dome-itsukushima-with-a-local/img0.jpg',
            },
          },
          {
            title: 'August 6: the Peace Memorial Ceremony',
            icon: 'flame',
            content: 'Every August 6 the Peace Memorial Ceremony is held in Peace Memorial Park from 6:30 to 8:50 in the morning, marking the moment of the 1945 atomic bombing at 8:15am. It is open to everyone — no ticket, no registration — with the public standing in the lawn areas and walkways around the Cenotaph. The 2026 ceremony drew around 50,000 people, including delegations from over 120 countries. In the evening, thousands of paper lanterns are floated down the Motoyasu River past the A-Bomb Dome, which is one of the most moving sights in Japan.\n\nShould you plan your trip around it? If you want to witness it, absolutely — but go in with clear expectations. Hotels across the city sell out months in advance and prices spike; early August is also the hottest, most humid stretch of the year, and the Peace Memorial Museum runs extended August hours (7:30am-8:00pm) precisely because demand peaks. If your interest is a quiet, reflective visit to the park and museum, you will honestly have a better experience in October or November, when you can stand at the Cenotaph in near silence.\n\nAugust 6 is a day of mourning, not a festival. Dress modestly, keep voices low during the ceremony, and don\'t fly drones or livestream through the crowd.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
          {
            title: 'Winter: oyster season, and the case for the off-season',
            icon: 'snowflake',
            content: 'Hiroshima produces more oysters than any other prefecture in Japan, and the harvest runs from about October to March, peaking December through February when the oysters are at their plumpest. Winter is when you\'ll find grilled-oyster shacks on Miyajima in full swing and kaki (oyster) specials on every izakaya menu. Miyajima\'s dedicated Oyster Festival is traditionally held the second weekend of February — though note the 2026 edition was cancelled because organisers couldn\'t secure enough oysters, so check the Miyajima Tourist Association calendar before planning around it.\n\nWinter weather is cold but dry and clear — daytime highs around 8-10°C, with snow rare in the city. Crowds are the thinnest of the year outside New Year\'s week, hotel prices drop, and the Peace Memorial Museum (which closes earlier, at 6:00pm December-February) is at its least congested. For travelers who prioritise atmosphere over blossoms, January is an underrated month here.',
            tourCard: {
              slug: 'hiroshima-evening-tour',
              title: 'Hiroshima After Dark: Food & Culture Evening Walk with Local Dinner',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 132.01',
              duration: '3 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830500/asiabylocals/tours/hiroshima-hiroshima-after-dark-food-culture-evening-walk-with-local-dinner/img0.jpg',
            },
          },
          {
            title: 'Rainy season and typhoons: what actually gets disrupted',
            icon: 'cloud-rain',
            content: 'Rainy season hits Hiroshima from roughly early June to mid-July — expect grey skies and regular rain rather than all-day downpours. It\'s workable with an umbrella, and the museum, Okonomimura and covered Hondori shopping arcade fill rainy half-days easily.\n\nTyphoon season runs May through October and peaks in August and September. Most typhoons brush the region rather than hit it directly, but a direct approach can suspend Miyajima ferries, the Mt. Misen ropeway, and Shinkansen services for a day. Forecasters expected an above-average 2026 season (around 28 storms versus a long-term average of about 25), so if you\'re travelling in late August or September, keep one flexible day in your itinerary and don\'t book Miyajima as your final morning before an international flight.\n\nPractical rule: typhoon tracks are forecast 3-5 days out with good accuracy. Check the Japan Meteorological Agency forecast when you\'re a few days from Hiroshima and simply swap your Miyajima day if a storm is inbound.',
          },
        ],
        faqs: [
          { q: 'What is the single best month to visit Hiroshima?', a: 'November. You get stable, crisp weather, peak autumn color in Miyajima\'s Momijidani Park (usually mid-to-late November), the start of oyster season, and far thinner crowds than cherry blossom season. Early April is the runner-up if blossoms are your priority.' },
          { q: 'When do cherry blossoms bloom in Hiroshima?', a: 'Typically the last week of March through the first week of April. In 2026, first bloom was forecast around March 19-22 with full bloom around March 29-31. The riverbanks of Peace Memorial Park and Hiroshima Castle\'s moat are the top viewing spots.' },
          { q: 'Can tourists attend the August 6 Peace Memorial Ceremony?', a: 'Yes — it\'s open to everyone, free, with no ticket or registration. It runs 6:30-8:50am in Peace Memorial Park, with a moment of silence at 8:15am. Around 50,000 people attend, so arrive very early and book your hotel months in advance. The evening lantern floating on the Motoyasu River is equally worth staying for.' },
          { q: 'Is summer a bad time to visit Hiroshima?', a: 'Not bad, but demanding: expect 32-35°C with high humidity in July and August, plus typhoon risk peaking August-September. Do Peace Park at 8am, take the museum and Okonomimura in the midday heat, and keep one flexible day in case a typhoon suspends Miyajima ferries.' },
          { q: 'When is oyster season in Hiroshima?', a: 'Roughly October to March, with the peak December through February. Hiroshima is Japan\'s largest oyster producer, and winter is when Miyajima\'s grilled-oyster stalls and the city\'s oyster restaurants are at their best.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What is the single best month to visit Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "November. You get stable, crisp weather, peak autumn color in Miyajima's Momijidani Park (usually mid-to-late November), the start of oyster season, and far thinner crowds than cherry blossom season. Early April is the runner-up if blossoms are your priority."}}, {"@type": "Question", "name": "When do cherry blossoms bloom in Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "Typically the last week of March through the first week of April. In 2026, first bloom was forecast around March 19-22 with full bloom around March 29-31. The riverbanks of Peace Memorial Park and Hiroshima Castle's moat are the top viewing spots."}}, {"@type": "Question", "name": "Can tourists attend the August 6 Peace Memorial Ceremony?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — it's open to everyone, free, with no ticket or registration. It runs 6:30-8:50am in Peace Memorial Park, with a moment of silence at 8:15am. Around 50,000 people attend, so arrive very early and book your hotel months in advance. The evening lantern floating on the Motoyasu River is equally worth staying for."}}, {"@type": "Question", "name": "Is summer a bad time to visit Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "Not bad, but demanding: expect 32-35°C with high humidity in July and August, plus typhoon risk peaking August-September. Do Peace Park at 8am, take the museum and Okonomimura in the midday heat, and keep one flexible day in case a typhoon suspends Miyajima ferries."}}, {"@type": "Question", "name": "When is oyster season in Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "Roughly October to March, with the peak December through February. Hiroshima is Japan's largest oyster producer, and winter is when Miyajima's grilled-oyster stalls and the city's oyster restaurants are at their best."}}]}]},
        heroImage: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
      };

        case 'hiroshima-2-day-itinerary':
            return {
        title: 'Hiroshima in 2 Days: A Realistic Itinerary for Peace Memorial Park, the City and Miyajima',
        seoTitle: 'Hiroshima 2-Day Itinerary (2026)',
        description: 'A tested two-day Hiroshima plan: Peace Memorial Park, museum and okonomiyaki on day one, Miyajima\'s floating torii and Mt. Misen on day two, with real timings.',
        fastFacts: [
          { icon: 'clock', label: 'Time needed', value: '2 full days (city + Miyajima)' },
          { icon: 'ticket', label: 'Museum entry', value: '¥200, opens 7:30am' },
          { icon: 'ship', label: 'City to Miyajima', value: '~70-90 min via JR + ferry (¥400 + ¥100 tax)' },
          { icon: 'mountain', label: 'Mt. Misen ropeway', value: '¥2,000 round trip + 30-min summit hike' },
        ],
        sections: [
          {
            title: 'How this itinerary works',
            icon: 'map',
            content: 'Two days is the right amount of time for Hiroshima — one full day for the city centered on Peace Memorial Park, one full day for Miyajima. Travelers who try to cram both into a single day end up doing the museum at a jog and reaching Miyajima as the shrine closes; don\'t do that to yourself.\n\nThe logistics are simple: everything on day one is walkable or a short tram ride from the center, and Miyajima is about 70-90 minutes door-to-door from downtown (tram or JR train to Miyajimaguchi, then a 10-minute ferry). Base yourself anywhere near Hondori, Hatchobori or Hiroshima Station and both days work.\n\nBefore you start, grab an ICOCA or other IC card (or use the Mobiry digital passes) — the ¥240 flat-fare trams, the Miyajima ferry gates and most convenience stores all take a tap. If you hold a Japan Rail Pass, note that it covers the JR Sanyo Line to Miyajimaguchi, the JR ferry to the island, and even the meipuru-pu sightseeing loop bus in the city — you may not need any other transport ticket at all.',
          },
          {
            title: 'Day 1 morning: Peace Memorial Park and the museum (8:30am-1:00pm)',
            icon: 'landmark',
            content: 'Start at the A-Bomb Dome around 8:30am, before the tour groups. The skeletal dome — left exactly as the 1945 blast left it — is most affecting in soft morning light from across the Motoyasu River. Cross into the park and walk the axis: the Children\'s Peace Monument draped in thousands of folded paper cranes, then the Cenotaph, whose arch frames the Flame of Peace and the Dome in a single line of sight.\n\nEnter the Peace Memorial Museum by about 9:30-10:00am. Admission is just ¥200 for adults (¥100 for high schoolers, free for younger children) and the museum opens at 7:30am year-round — one of the earliest-opening major museums in Japan, which is a gift for beating crowds. Allow a genuine 1.5 to 2 hours; the East Building\'s context exhibits and the Main Building\'s personal artifacts deserve unhurried attention. It is heavy, important, and the reason most people come to this city — schedule nothing tightly after it, because you\'ll want decompression time.\n\nAfterward, walk 10 minutes to Hondori arcade for lunch. This is the moment for your first Hiroshima-style okonomiyaki — see the food guide, but Okonomimura\'s 24 stalls (11:00am open) are a five-minute walk from Hondori\'s east end.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
          {
            title: 'Day 1 afternoon and evening: castle, gardens and the food scene (1:30pm-late)',
            icon: 'building-2',
            content: 'With the emotional heavyweight done, spend the afternoon on lighter Hiroshima. Hiroshima Castle (a 15-minute walk north of Hondori) is a 1958 reconstruction — be honest with yourself about whether castle museums are your thing; the grounds and moat are free and pleasant even if you skip the keep. Nearby Shukkeien Garden is the better stop: a compact 1620s strolling garden with a central pond, arched bridge and teahouses, lovely in any season.\n\nAlternatively, ride the meipuru-pu loop bus (¥240 a ride, ¥600 day pass, free with a JR Pass) — its Orange and Lemon routes link the station, castle area, museum district and Peace Park, useful if your legs are done.\n\nIn the evening, head to the Nagarekawa/Shintenchi district, Hiroshima\'s compact nightlife quarter. Do a proper okonomiyaki dinner if you had something else for lunch, or go the izakaya route — in autumn and winter, grilled Hiroshima oysters are non-negotiable. The city is relaxed and walkable at night; finish with the A-Bomb Dome illuminated across the river if you want a quiet closing note.',
            tourCard: {
              slug: 'hiroshima-evening-tour',
              title: 'Hiroshima After Dark: Food & Culture Evening Walk with Local Dinner',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 132.01',
              duration: '3 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830500/asiabylocals/tours/hiroshima-hiroshima-after-dark-food-culture-evening-walk-with-local-dinner/img0.jpg',
            },
          },
          {
            title: 'Day 2: Miyajima — ferries, shrine, and Mt. Misen (8:00am-6:00pm)',
            icon: 'torii-gate',
            content: 'Leave the city by 8:00-8:30am. Fastest route: JR Sanyo Line from Hiroshima Station to Miyajimaguchi (about 28 minutes, covered by JR Pass), then the JR ferry (10 minutes, ¥200 one way, also JR Pass-covered). The tram (Hiroden Line 2) does the same run in about 70 minutes for ¥240 — cheaper, slower, and it works well one-way if you buy the ¥1,000 one-day tram+ferry pass. Everyone pays Miyajima\'s ¥100 visitor tax on entry (cash; ¥500 buys a one-year pass).\n\nBefore you go, check the tide table — this is the single biggest factor in your Miyajima day. The torii \'floats\' when the tide is above 250cm and you can walk out to its base when it drops below 100cm; the two states are about six hours apart, so a full day often lets you see both. Time your Itsukushima Shrine visit (¥300 admission, opens 6:30am) for higher water if you can.\n\nMid-morning, ride the Miyajima Ropeway toward Mt. Misen\'s summit (¥2,000 round trip; runs 9:00am-5:00pm, last ascent 4:30pm). From the upper station it\'s still a real 30-minute hike each way to the actual summit and its panorama over the Seto Inland Sea — wear proper shoes. Back down by mid-afternoon, graze along Omotesando: grilled oysters, momiji manju (try one deep-fried), and the island\'s famously pushy deer, who will eat your paper map if you let them. Ferries run until late, but aim to head back by 5:30-6:00pm — the island empties and dinner options are far better in the city.',
            tourCard: {
              slug: 'miyajima-guided-tour',
              title: 'Hiroshima & Miyajima in One Day: A-Bomb Dome & Itsukushima with a Local',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 237.26',
              duration: '7 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830513/asiabylocals/tours/hiroshima-hiroshima-miyajima-in-one-day-a-bomb-dome-itsukushima-with-a-local/img0.jpg',
            },
          },
          {
            title: 'If you have a third day, or want to swap something out',
            icon: 'route',
            content: 'With a third day, the best add-ons in order: Iwakuni\'s Kintai Bridge (a five-arch wooden masterpiece 45 minutes away by local JR train, ¥310 to cross), Okunoshima \'Rabbit Island\' (half a day minimum — about 1.5 hours to Tadanoumi plus a 15-minute ferry), or Sandankyo Gorge for hikers. Our day-trips guide ranks all of them honestly.\n\nTwo worthwhile swaps within the two-day frame: paddlers can replace the standard ferry-out-ferry-back with a sea-kayak tour that glides directly under the great torii at high water — genuinely a different experience of the same icon. And if a travel day eats your first morning, the Peace Park + museum block compresses to three focused hours (8:00-11:00am) without feeling butchered; it\'s the afternoon extras that should give way, never the museum.\n\nA note on the direct boat: Aqua Net\'s \'World Heritage Sea Route\' runs from the Peace Park pier straight to Miyajima in 45 minutes (¥2,400 one way, roughly every 30 minutes from 8:30am). It\'s pricey versus ¥400-odd by train and ferry, but linking the two World Heritage Sites by water is a genuinely pleasant way to start day two — worth it if the budget allows, skippable if not.',
            tourCard: {
              slug: 'miyajima-heritage-tour',
              title: 'Miyajima Great Torii Kayak Tour: Paddle a World Heritage Bay',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 124.28',
              duration: '2 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830558/asiabylocals/tours/hiroshima-miyajima-great-torii-kayak-tour-paddle-a-world-heritage-bay/img0.jpg',
            },
          },
        ],
        faqs: [
          { q: 'Is 2 days enough for Hiroshima and Miyajima?', a: 'Yes — it\'s the ideal length. Day one covers Peace Memorial Park, the museum and the city; day two gives Miyajima the full day it deserves, including Mt. Misen and both tide states of the torii. One day for both is possible but rushed and not recommended.' },
          { q: 'How long should I allow for the Peace Memorial Museum?', a: '1.5 to 2 hours inside, plus another 45-60 minutes for the park\'s monuments. The museum opens at 7:30am and costs only ¥200, and going early (before 10am) makes an enormous difference to crowd levels.' },
          { q: 'Should I do Miyajima on day 1 or day 2?', a: 'Either works, but check the tide table first and anchor your Miyajima day to it — the torii floats above 250cm of tide and is walkable below 100cm. If a typhoon or heavy rain is forecast for one of your days, make that your museum/city day.' },
          { q: 'Does the Japan Rail Pass cover this itinerary?', a: 'Almost entirely. It covers the Shinkansen to Hiroshima, the JR Sanyo Line to Miyajimaguchi, the JR ferry to Miyajima, and the meipuru-pu city loop bus. You\'d only pay for trams (¥240 flat), the ¥100 Miyajima visitor tax, and attraction entries.' },
          { q: 'Where should I stay for this itinerary?', a: 'Near Hondori/Hatchobori for walkability to Peace Park and nightlife, or near Hiroshima Station for fastest Miyajima and Shinkansen access. Staying overnight on Miyajima itself is a lovely splurge — the island is magical after the day-trippers leave — but do it on the night between your two days, not your last night before onward travel.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is 2 days enough for Hiroshima and Miyajima?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — it's the ideal length. Day one covers Peace Memorial Park, the museum and the city; day two gives Miyajima the full day it deserves, including Mt. Misen and both tide states of the torii. One day for both is possible but rushed and not recommended."}}, {"@type": "Question", "name": "How long should I allow for the Peace Memorial Museum?", "acceptedAnswer": {"@type": "Answer", "text": "1.5 to 2 hours inside, plus another 45-60 minutes for the park's monuments. The museum opens at 7:30am and costs only ¥200, and going early (before 10am) makes an enormous difference to crowd levels."}}, {"@type": "Question", "name": "Should I do Miyajima on day 1 or day 2?", "acceptedAnswer": {"@type": "Answer", "text": "Either works, but check the tide table first and anchor your Miyajima day to it — the torii floats above 250cm of tide and is walkable below 100cm. If a typhoon or heavy rain is forecast for one of your days, make that your museum/city day."}}, {"@type": "Question", "name": "Does the Japan Rail Pass cover this itinerary?", "acceptedAnswer": {"@type": "Answer", "text": "Almost entirely. It covers the Shinkansen to Hiroshima, the JR Sanyo Line to Miyajimaguchi, the JR ferry to Miyajima, and the meipuru-pu city loop bus. You'd only pay for trams (¥240 flat), the ¥100 Miyajima visitor tax, and attraction entries."}}, {"@type": "Question", "name": "Where should I stay for this itinerary?", "acceptedAnswer": {"@type": "Answer", "text": "Near Hondori/Hatchobori for walkability to Peace Park and nightlife, or near Hiroshima Station for fastest Miyajima and Shinkansen access. Staying overnight on Miyajima itself is a lovely splurge — the island is magical after the day-trippers leave — but do it on the night between your two days, not your last night before onward travel."}}]}]},
        heroImage: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
      };

        case 'getting-around-hiroshima':
            return {
        title: 'Getting Around Hiroshima: Trams, Passes, Loop Buses and the Ferries to Miyajima',
        seoTitle: 'Getting Around Hiroshima: Trams & Ferries',
        description: 'How Hiroshima transport actually works: Hiroden tram fares, day passes, the meipuru-pu loop bus, JR Pass coverage and choosing your Miyajima ferry.',
        fastFacts: [
          { icon: 'tram-front', label: 'Tram fare', value: '¥240 flat, any distance' },
          { icon: 'ticket', label: 'Best-value pass', value: '¥1,000 tram + Miyajima ferry (24h digital)' },
          { icon: 'ship', label: 'Miyajima ferry', value: '¥200 one way + ¥100 visitor tax' },
          { icon: 'bus', label: 'Loop bus', value: 'meipuru-pu ¥600/day, free with JR Pass' },
        ],
        sections: [
          {
            title: 'The Hiroden streetcar: Hiroshima\'s moving museum',
            icon: 'tram-front',
            content: 'Hiroshima runs Japan\'s largest surviving streetcar network, and the Hiroden tram is how you\'ll do most city travel. The fare system could not be simpler: a flat ¥240 for adults (¥120 for children) anywhere in the city network, including all the central lines, and the same flat fare applies on the Miyajima Line out to Miyajimaguchi. Board by any door, tap an IC card on entry and exit (or pay cash to the driver when leaving), and you\'re done.\n\nThe fleet itself is half the fun — sleek modern Green Mover units share the rails with creaking mid-century cars, including a couple of 1940s survivors that were repaired and returned to service after the atomic bombing. Locals call the system a \'moving museum.\'\n\nThe lines you\'ll actually use: Line 2 or 6 from Hiroshima Station to Genbaku Dome-mae (A-Bomb Dome, about 15-20 minutes), Line 1 toward Hondori and the port, and Line 2 all the way to Miyajimaguchi (about 70 minutes — scenic but slow; the JR train does it in 28). Trams run roughly 6am to 11pm at intervals of a few minutes in the center.',
          },
          {
            title: 'Day passes: when they pay off',
            icon: 'ticket',
            content: 'Hiroden sells a One-Day Pass for ¥700 (child ¥350) covering unlimited rides on the whole tram network, and a tram + Miyajima ferry pass for ¥1,000 (child ¥550) that adds the Miyajimaguchi-Miyajima crossing on the Hiroden-affiliated ferry. Both are also sold as digital tickets through Hiroden\'s MOBIRY TRAVEL platform — the digital version runs 24 hours from activation rather than expiring at midnight, which is strictly better if you activate mid-morning.\n\nDo the math before buying, though. At a ¥240 flat fare, the ¥700 day pass needs three tram rides to break even — easy on a packed city day, marginal on a relaxed one. The ¥1,000 tram+ferry version is the sleeper deal for a Miyajima day without a JR Pass: tram to Miyajimaguchi (¥240 value), ferry both ways (¥400 value), tram home (¥240) already beats paying as you go, and every extra hop is free.\n\nOne thing that no longer exists as such: the old \'Visit Hiroshima Peace Pass\' style paper products have largely been folded into these Mobiry digital tickets, so if an older blog mentions a pass you can\'t find, this is why. An ordinary ICOCA/Suica IC card with no pass at all remains a perfectly rational choice for most two-day visits.',
          },
          {
            title: 'The meipuru-pu loop bus — free with a JR Pass',
            icon: 'bus',
            content: 'The meipuru-pu is a tourist loop bus run by JR Bus that circles Hiroshima\'s sights from the Shinkansen exit of Hiroshima Station: Peace Park, the A-Bomb Dome, the castle area, Shukkeien Garden and the museum district, spread across three color-coded routes (Orange, Green and Lemon) with buses every 15-30 minutes and English announcements.\n\nFares are ¥240 per ride or ¥600 for a day pass — but the headline feature is that it\'s completely free with a Japan Rail Pass or eligible JR West regional passes; just show your pass to the driver as you board. If you\'re on a JR Pass, the meipuru-pu quietly replaces most tram journeys you\'d otherwise pay for, and it solves the slightly awkward 2km gap between Hiroshima Station and Peace Park without a transfer.\n\nIts limitation: it\'s a loop, so some return journeys go the long way round, and it stops running early evening. Treat it as your daytime sightseeing shuttle and fall back on trams (¥240) or a taxi at night.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
          {
            title: 'Getting to Miyajima: JR ferry vs Matsudai vs the direct boat',
            icon: 'ship',
            content: 'Miyajima requires a short sea crossing from Miyajimaguchi pier, and you have two near-identical ferry choices: the JR West Miyajima Ferry and the Matsudai (Miyajima Matsudai Kisen) ferry. Both take about 10 minutes, both charge ¥200 one way for adults, both leave every 10-15 minutes from the same terminal building. The differences that matter: the JR ferry is covered by the Japan Rail Pass, and on daytime outbound crossings it swings wide toward the great torii for the classic photo approach; the Matsudai ferry is the one included in Hiroden\'s ¥1,000 tram+ferry pass. Pick whichever your pass covers; with no pass, take JR outbound for the torii view.\n\nSince autumn 2023, everyone entering the island also pays a ¥100 Miyajima visitor tax, collected separately at the terminal (cash; ¥500 for a one-year pass; small children exempt). Budget for it and don\'t be surprised by the extra gate.\n\nThe third option is Aqua Net\'s \'World Heritage Sea Route\': a direct 45-minute boat from the Motoyasu River pier beside Peace Park straight to Miyajima, roughly every 30 minutes from 8:30am to 5:30pm, at ¥2,400 one way / ¥4,400 return. It\'s six times the train+ferry price, but it links the A-Bomb Dome and Itsukushima Shrine — two World Heritage Sites — in a single scenic ride with zero transfers, and seats should be reserved rather than counted on at the pier. Worth doing once, in one direction.',
            tourCard: {
              slug: 'miyajima-guided-tour',
              title: 'Hiroshima & Miyajima in One Day: A-Bomb Dome & Itsukushima with a Local',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 237.26',
              duration: '7 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830513/asiabylocals/tours/hiroshima-hiroshima-miyajima-in-one-day-a-bomb-dome-itsukushima-with-a-local/img0.jpg',
            },
          },
          {
            title: 'IC cards, taxis and a note on the JR Pass',
            icon: 'credit-card',
            content: 'Get an IC card if you don\'t have one — ICOCA is the local JR West card, but Suica and Pasmo from Tokyo work identically here. It taps onto trams, JR trains, city buses, both Miyajima ferries and convenience-store payments, and it removes all fare-fumbling from your trip. Mobile Suica on a phone works too.\n\nTaxis are plentiful, metered and honest, with flagfall around ¥700 — fine for a late-night return or a rain dash, unnecessary otherwise. The city center is genuinely walkable: Peace Park to Hondori to Okonomimura is a 15-minute stroll.\n\nJR Pass holders, here\'s your Hiroshima cheat sheet: covered — Shinkansen to/from the city, Sanyo Line to Miyajimaguchi, the JR Miyajima ferry, and the meipuru-pu loop bus. Not covered — Hiroden trams, the Matsudai ferry, the ¥100 Miyajima tax, and the Aqua Net direct boat. Structured right, a JR Pass day trip to Miyajima can cost you exactly ¥100 out of pocket.',
          },
        ],
        faqs: [
          { q: 'How much does the Hiroshima tram cost?', a: 'A flat ¥240 per ride for adults (¥120 children) anywhere on the city network, paid by IC card tap or cash on exit. A one-day pass costs ¥700, or ¥1,000 including the Miyajima ferry — the latter is the best-value pass for a no-JR-Pass Miyajima day.' },
          { q: 'Does the JR Pass work in Hiroshima?', a: 'Yes, extensively: it covers the Shinkansen, the JR Sanyo Line to Miyajimaguchi, the JR Miyajima ferry, and the meipuru-pu sightseeing loop bus. It does not cover Hiroden trams, the ¥100 Miyajima visitor tax, or the Aqua Net direct boat.' },
          { q: 'Which ferry to Miyajima should I take — JR or Matsudai?', a: 'They\'re the same price (¥200), speed (10 minutes) and frequency. Take JR if you hold a JR Pass and for its torii-side outbound route in the daytime; take Matsudai if you bought Hiroden\'s ¥1,000 tram+ferry day pass. Everyone pays the ¥100 island visitor tax on top.' },
          { q: 'What\'s the fastest way from Hiroshima Station to the Peace Park?', a: 'The meipuru-pu loop bus (free with a JR Pass) or tram Line 2/6 to Genbaku Dome-mae, both around 15-20 minutes. A taxi does it in under 10 minutes for roughly ¥1,500.' },
          { q: 'Do I need to book any transport in advance?', a: 'Only the Aqua Net Peace Park-Miyajima direct boat, which should be reserved ahead. Trams, JR trains, loop buses and both Miyajimaguchi ferries are turn-up-and-go.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How much does the Hiroshima tram cost?", "acceptedAnswer": {"@type": "Answer", "text": "A flat ¥240 per ride for adults (¥120 children) anywhere on the city network, paid by IC card tap or cash on exit. A one-day pass costs ¥700, or ¥1,000 including the Miyajima ferry — the latter is the best-value pass for a no-JR-Pass Miyajima day."}}, {"@type": "Question", "name": "Does the JR Pass work in Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, extensively: it covers the Shinkansen, the JR Sanyo Line to Miyajimaguchi, the JR Miyajima ferry, and the meipuru-pu sightseeing loop bus. It does not cover Hiroden trams, the ¥100 Miyajima visitor tax, or the Aqua Net direct boat."}}, {"@type": "Question", "name": "Which ferry to Miyajima should I take — JR or Matsudai?", "acceptedAnswer": {"@type": "Answer", "text": "They're the same price (¥200), speed (10 minutes) and frequency. Take JR if you hold a JR Pass and for its torii-side outbound route in the daytime; take Matsudai if you bought Hiroden's ¥1,000 tram+ferry day pass. Everyone pays the ¥100 island visitor tax on top."}}, {"@type": "Question", "name": "What's the fastest way from Hiroshima Station to the Peace Park?", "acceptedAnswer": {"@type": "Answer", "text": "The meipuru-pu loop bus (free with a JR Pass) or tram Line 2/6 to Genbaku Dome-mae, both around 15-20 minutes. A taxi does it in under 10 minutes for roughly ¥1,500."}}, {"@type": "Question", "name": "Do I need to book any transport in advance?", "acceptedAnswer": {"@type": "Answer", "text": "Only the Aqua Net Peace Park-Miyajima direct boat, which should be reserved ahead. Trams, JR trains, loop buses and both Miyajimaguchi ferries are turn-up-and-go."}}]}]},
        heroImage: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
      };

        case 'peace-memorial-park-guide':
            return {
        title: 'Hiroshima Peace Memorial Park: A Visitor\'s Guide to the Museum, A-Bomb Dome and Monuments',
        seoTitle: 'Peace Memorial Park Guide, Hiroshima',
        description: 'Complete guide to Hiroshima Peace Memorial Park: museum hours and the ¥200 ticket, A-Bomb Dome, Children\'s Peace Monument, Cenotaph, etiquette and timing.',
        fastFacts: [
          { icon: 'ticket', label: 'Museum admission', value: '¥200 adult / ¥100 high school' },
          { icon: 'clock', label: 'Museum hours', value: '7:30am-7pm (Aug to 8pm, Dec-Feb to 6pm)' },
          { icon: 'landmark', label: 'A-Bomb Dome', value: 'Free, open 24h, UNESCO since 1996' },
          { icon: 'hourglass', label: 'Time needed', value: '3+ hours (park + museum)' },
        ],
        sections: [
          {
            title: 'What this place is, and how much time to allow',
            icon: 'landmark',
            content: 'Peace Memorial Park occupies the delta island that was, until 8:15am on August 6, 1945, Hiroshima\'s busiest downtown district. The atomic bomb detonated almost directly overhead, and rather than rebuild on the site, the city turned it into a park dedicated to the memory of the victims and the abolition of nuclear weapons. Today it holds the A-Bomb Dome, the Peace Memorial Museum, the Cenotaph, and dozens of smaller monuments among the trees.\n\nAllow a minimum of three hours: roughly 45-60 minutes walking the park and its monuments, 1.5-2 hours inside the museum, and some quiet time after — most visitors find they need it. If you can only give it half a day of your Japan trip, give it the morning; the museum opens at 7:30am, remarkably early, and the park at 8am is calm in a way it won\'t be again until dusk.\n\nGo in knowing the museum is genuinely harrowing. It presents the human consequences of the bombing through personal artifacts — a child\'s tricycle, burned school uniforms, watches stopped at 8:15 — and it does not soften them. It is also, by broad consensus of people who visit, one of the most important museum experiences in the world. Bring children at your own judgment; Japanese school groups attend from elementary age.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
          {
            title: 'The Peace Memorial Museum: hours, tickets and how to visit well',
            icon: 'ticket',
            content: 'Admission is ¥200 for adults, ¥100 for high school students, and free for junior high age and under — a deliberately nominal price so cost is never a barrier. Opening hours run 7:30am to 7:00pm from March through November (extended to 8:00pm in August, around the anniversary), and 7:30am to 6:00pm December through February, with last entry 30 minutes before closing. The museum closes only December 30-31.\n\nCrowds are real: midday queues can stretch long in spring and around August 6, and entry is metered when the building fills. The fix is simple — arrive at or near 7:30am, or book a timed ticket online in advance, and you\'ll walk the exhibits at your own pace. Aim to move through the East Building\'s historical context first, then the Main Building\'s personal-effects galleries, which are the emotional core.\n\nAudio guides are available in multiple languages and worth the small extra fee. Photography is permitted in most areas but flash is not; many visitors find they stop taking photos partway through anyway.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
          {
            title: 'The A-Bomb Dome',
            icon: 'building',
            content: 'The Genbaku (A-Bomb) Dome, across the Motoyasu River at the park\'s north end, was the Hiroshima Prefectural Industrial Promotion Hall — a handsome 1915 European-style building whose position almost directly beneath the detonation point meant its walls partially survived the near-vertical blast while everyone inside died instantly. The city chose to preserve the ruin exactly as it stood, and it became a UNESCO World Heritage Site in 1996.\n\nYou view it from outside a low fence; there is no entry, no ticket, and no closing time. The classic vantage points are across the river on the park side, from Aioi Bridge (the T-shaped bridge that was the bomb\'s actual aiming point), and up close on the east bank. It\'s illuminated at night, and an evening visit — with the ruin lit against the dark river — is worth building into your plans even if you saw it by day.\n\nVolunteer guides, some of them second- and third-generation hibakusha (survivor families), often gather near the Dome offering free English explanations. Taking twenty minutes with one is one of the most valuable free things you can do in Japan.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
          {
            title: 'The Children\'s Peace Monument, Cenotaph and Flame of Peace',
            icon: 'bird',
            content: 'Walking south from the Dome into the park proper, you reach the Children\'s Peace Monument — a bronze statue of a girl holding aloft a folded crane, inspired by Sadako Sasaki, who was two when the bomb fell and died of radiation-induced leukemia at twelve after famously folding paper cranes in hospital. The glass cases around it hold millions of cranes sent from schoolchildren worldwide, replenished continuously; ringing the monument\'s bell is welcomed.\n\nFurther south stands the Memorial Cenotaph, a concrete saddle-shaped arch sheltering a stone chest with the register of every known victim\'s name — over 340,000 names now, with new ones added each August 6 as survivors pass away. Stand directly before it: the arch perfectly frames the Flame of Peace and, beyond it, the A-Bomb Dome in a single axis. The flame has burned since 1964 and will be extinguished, by design, only when the last nuclear weapon on earth is dismantled.\n\nQuieter corners deserve a few minutes too: the burial mound holding the ashes of tens of thousands of unidentified victims, the Korean victims\' memorial, and the underground National Peace Memorial Hall, which is free and holds survivor testimonies.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
          {
            title: 'Etiquette, and how to fit the park into your day',
            icon: 'heart-handshake',
            content: 'The park is both a public green space and a functioning memorial where survivors and bereaved families still come to pray. The etiquette that follows from that is mostly common sense: keep voices moderate near the Cenotaph and monuments, don\'t picnic or play music beside them, don\'t pose playfully (peace signs, jumping shots) in front of the Cenotaph or Dome, and ask before photographing anyone praying. Drones are prohibited. Smoking is restricted to designated areas.\n\nGetting there is easy: tram Lines 2 and 6 stop at Genbaku Dome-mae directly beside the Dome (¥240 flat fare from the station, 15-20 minutes), and all three meipuru-pu loop-bus routes serve the park — free with a JR Pass. From Hondori\'s shopping arcade it\'s a five-minute walk.\n\nSequence suggestion: start at the Dome, walk the park\'s monuments north to south, then finish in the museum — the reverse order leaves you processing the museum\'s weight while sightseeing, which serves neither. Afterward, the riverside cafes north of Aioi Bridge or the Hondori arcade give you somewhere gentle to land. Guided peace walks with local storytellers add survivor-family perspectives that plaques can\'t.',
            tourCard: {
              slug: 'hiroshima-walking-tour',
              title: 'Hiroshima Untold: Why the Atomic Bomb Fell — Guided History Walk',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 33.14',
              duration: '2.5 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
            },
          },
        ],
        faqs: [
          { q: 'How much does the Hiroshima Peace Memorial Museum cost?', a: '¥200 for adults, ¥100 for high school students, free for junior high students and younger. It opens at 7:30am daily (closing 7pm March-November, 8pm in August, 6pm December-February; last entry 30 minutes before close).' },
          { q: 'How long do I need at Peace Memorial Park?', a: 'Three hours minimum: 45-60 minutes for the park and monuments, 1.5-2 hours in the museum, plus decompression time. Arriving when the museum opens at 7:30am is the best way to avoid queues.' },
          { q: 'Can you go inside the A-Bomb Dome?', a: 'No — it\'s preserved as a fenced ruin viewed from outside, free and accessible 24 hours. The best views are from across the Motoyasu River, from Aioi Bridge, and lit up at night.' },
          { q: 'Is the museum appropriate for children?', a: 'It\'s graphic and emotionally heavy — it shows the human toll honestly. Japanese school groups visit from elementary age with preparation. Use your judgment; the park and monuments themselves are suitable for all ages.' },
          { q: 'Do I need to book museum tickets in advance?', a: 'Not required, but timed online tickets are recommended for spring, holidays and early August, when midday entry is metered and queues form. Going right at 7:30am opening usually removes the problem entirely.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How much does the Hiroshima Peace Memorial Museum cost?", "acceptedAnswer": {"@type": "Answer", "text": "¥200 for adults, ¥100 for high school students, free for junior high students and younger. It opens at 7:30am daily (closing 7pm March-November, 8pm in August, 6pm December-February; last entry 30 minutes before close)."}}, {"@type": "Question", "name": "How long do I need at Peace Memorial Park?", "acceptedAnswer": {"@type": "Answer", "text": "Three hours minimum: 45-60 minutes for the park and monuments, 1.5-2 hours in the museum, plus decompression time. Arriving when the museum opens at 7:30am is the best way to avoid queues."}}, {"@type": "Question", "name": "Can you go inside the A-Bomb Dome?", "acceptedAnswer": {"@type": "Answer", "text": "No — it's preserved as a fenced ruin viewed from outside, free and accessible 24 hours. The best views are from across the Motoyasu River, from Aioi Bridge, and lit up at night."}}, {"@type": "Question", "name": "Is the museum appropriate for children?", "acceptedAnswer": {"@type": "Answer", "text": "It's graphic and emotionally heavy — it shows the human toll honestly. Japanese school groups visit from elementary age with preparation. Use your judgment; the park and monuments themselves are suitable for all ages."}}, {"@type": "Question", "name": "Do I need to book museum tickets in advance?", "acceptedAnswer": {"@type": "Answer", "text": "Not required, but timed online tickets are recommended for spring, holidays and early August, when midday entry is metered and queues form. Going right at 7:30am opening usually removes the problem entirely."}}]}]},
        heroImage: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
      };

        case 'miyajima-island-guide':
            return {
        title: 'Miyajima Island Guide: The Floating Torii, Itsukushima Shrine, Mt. Misen and the Deer',
        seoTitle: 'Miyajima Island Guide (2026)',
        description: 'Everything for a Miyajima day: ferry costs, tide timing for the floating torii, Itsukushima Shrine hours and fees, the Mt. Misen ropeway, deer, oysters and momiji manju.',
        fastFacts: [
          { icon: 'ship', label: 'Ferry', value: '10 min, ¥200 one way + ¥100 island tax' },
          { icon: 'waves', label: 'Tide rule', value: 'Floats >250cm; walkable <100cm' },
          { icon: 'torii-gate', label: 'Shrine entry', value: '¥300, from 6:30am' },
          { icon: 'mountain', label: 'Misen ropeway', value: '¥2,000 return + 30-min summit hike' },
        ],
        sections: [
          {
            title: 'Getting there: ferries, costs and the ¥100 island tax',
            icon: 'ship',
            content: 'Miyajima (officially Itsukushima) sits in the Seto Inland Sea about an hour from central Hiroshima. The standard route: JR Sanyo Line from Hiroshima Station to Miyajimaguchi (about 28 minutes, JR Pass covered) or Hiroden tram Line 2 (about 70 minutes, ¥240), then a 10-minute ferry crossing. Two ferry companies run side by side from the same terminal — JR West Miyajima Ferry and Matsudai — both ¥200 one way, both every 10-15 minutes from early morning until around 10pm. JR Pass holders ride the JR boat free, and its daytime outbound sailings detour toward the great torii for the classic arrival view.\n\nSince October 2023, every visitor also pays a ¥100 Miyajima visitor tax on entry, collected at the terminal — keep a coin handy, as it\'s cash-based, or buy the ¥500 annual pass if you\'ll return.\n\nThe scenic alternative is Aqua Net\'s World Heritage Sea Route, a direct 45-minute boat from the Peace Park pier to Miyajima (¥2,400 one way, roughly half-hourly 8:30am-5:30pm, reserve ahead). Splurge-worthy in one direction; take the train back.',
            tourCard: {
              slug: 'miyajima-guided-tour',
              title: 'Hiroshima & Miyajima in One Day: A-Bomb Dome & Itsukushima with a Local',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 237.26',
              duration: '7 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830513/asiabylocals/tours/hiroshima-hiroshima-miyajima-in-one-day-a-bomb-dome-itsukushima-with-a-local/img0.jpg',
            },
          },
          {
            title: 'The floating torii and the tide table that rules your day',
            icon: 'waves',
            content: 'Miyajima\'s great torii — the vermilion gate standing in the sea before Itsukushima Shrine — is Japan\'s most photographed view, but what you actually see depends entirely on the tide. Two numbers matter: above roughly 250cm of tide, the gate and shrine \'float\' on the water; below about 100cm, the seabed dries out and you can walk across the sand to stand under the 16-meter gate and touch its camphor-wood legs, barnacles and all.\n\nHigh and low tide alternate roughly every six hours and shift about 50 minutes later each day, so many full-day visits catch both states — genuinely the ideal Miyajima experience. Check a Miyajima tide table for your exact date before you fix ferry times, and plan the shrine (and photos) around high water, with the walk-out at low water.\n\nAn honest take on the debate: high tide is the postcard and the reason the shrine exists as it does; low tide is the more memorable physical experience, especially for kids. If your schedule forces a choice, choose whichever state occurs in soft morning or late-afternoon light over a midday version of the other. For something entirely different, sea-kayak tours paddle directly beneath the torii at high water — the one way to see the floating gate from sea level.',
            tourCard: {
              slug: 'miyajima-heritage-tour',
              title: 'Miyajima Great Torii Kayak Tour: Paddle a World Heritage Bay',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 124.28',
              duration: '2 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830558/asiabylocals/tours/hiroshima-miyajima-great-torii-kayak-tour-paddle-a-world-heritage-bay/img0.jpg',
            },
          },
          {
            title: 'Itsukushima Shrine: hours, fees and what you\'re looking at',
            icon: 'torii-gate',
            content: 'Itsukushima Shrine, founded in the 6th century and rebuilt in its present pier-and-corridor form in the 12th century under Taira no Kiyomori, is built over the water because the whole island was held sacred — commoners historically couldn\'t set foot on it, so they worshipped from structures above the sea. The shrine, with the torii, has been a UNESCO World Heritage Site since 1996.\n\nAdmission is ¥300 for adults (¥200 high school, ¥100 elementary/junior high), or ¥500 combined with the Treasure Hall. It opens at 6:30am year-round, closing 6:00pm from March to mid-October, 5:30pm mid-October through November, and 5:00pm in winter. Early morning — before the day-trip wave lands around 10am — is when the vermilion corridors are quiet and the light is best.\n\nBeyond the main shrine, don\'t skip: the Five-Storied Pagoda and the vast wooden hall of Senjokaku (\'pavilion of 1,000 mats\', ¥100) on the hill above, and Daisho-in temple at the foot of Mt. Misen — Miyajima\'s most atmospheric temple and inexplicably uncrowded.',
            tourCard: {
              slug: 'miyajima-guided-tour',
              title: 'Hiroshima & Miyajima in One Day: A-Bomb Dome & Itsukushima with a Local',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 237.26',
              duration: '7 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830513/asiabylocals/tours/hiroshima-hiroshima-miyajima-in-one-day-a-bomb-dome-itsukushima-with-a-local/img0.jpg',
            },
          },
          {
            title: 'Mt. Misen: ropeway or hike',
            icon: 'mountain',
            content: 'Mt. Misen (535m) is Miyajima\'s sacred mountain, and its summit panorama over the island-studded Seto Inland Sea is the second-best reason to come. The Miyajima Ropeway runs from Momijidani Park in two stages to Shishiiwa Station (9:00am-5:00pm, last ascent 4:30pm; ¥2,000 round trip adult, ¥1,000 child). Crucial detail most visitors miss: from the top ropeway station it is still a genuine 30-minute uphill hike each way to the true summit, past the Reikado Hall where a sacred flame has reputedly burned for over 1,200 years (it lit Hiroshima\'s Flame of Peace). Wear real shoes and carry water.\n\nHikers can skip the ropeway entirely: the Momijidani, Daisho-in and Omoto courses each take roughly 1.5-2 hours up. The Daisho-in course is the most rewarding, with stone steps, statuary and sea views most of the way.\n\nBudget half a day for Misen all-in (queue, ropeway, summit hike, descent). In peak season the ropeway queue can add 30-60 minutes each way — one more argument for arriving on the island early. Last descent is 5:30pm; miss it and you\'re hiking down in fading light.',
            tourCard: {
              slug: 'miyajima-guided-tour',
              title: 'Hiroshima & Miyajima in One Day: A-Bomb Dome & Itsukushima with a Local',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 237.26',
              duration: '7 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830513/asiabylocals/tours/hiroshima-hiroshima-miyajima-in-one-day-a-bomb-dome-itsukushima-with-a-local/img0.jpg',
            },
          },
          {
            title: 'Deer, oysters, momiji manju — and why you should stay past sunset',
            icon: 'utensils',
            content: 'Miyajima\'s several hundred wild sika deer roam the streets freely and have zero fear of humans. They\'re charming and photogenic, and they will eat your map, ferry ticket or shopping bag given half a second — keep paper out of reach and don\'t feed them; it\'s discouraged for their health and your fingers.\n\nEating your way down Omotesando shopping street is half the day\'s fun. The island specialties: grilled oysters in the shell (Hiroshima Bay farms Japan\'s biggest harvest; stalls sell two-piece servings, best October-March), anago-meshi (conger eel over rice — the venerable Ueno by Miyajimaguchi station is the famous one), and momiji manju, the maple-leaf-shaped cakes filled with red bean, custard or chocolate, sold warm off the machines for around ¥100-150 apiece. Get the age-momiji — deep-fried on a stick — at least once.\n\nFinally, the island\'s best-kept non-secret: stay for evening, or better, overnight in a ryokan. The day-trip crowds evaporate by 5pm, the torii is illuminated after dusk, and the lantern-lit shrine approach with deer drifting through it feels like a different island. Ferries run late enough (roughly 10pm) that even day-trippers can linger for the lights.',
            tourCard: {
              slug: 'hiroshima-evening-tour',
              title: 'Hiroshima After Dark: Food & Culture Evening Walk with Local Dinner',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 132.01',
              duration: '3 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830500/asiabylocals/tours/hiroshima-hiroshima-after-dark-food-culture-evening-walk-with-local-dinner/img0.jpg',
            },
          },
        ],
        faqs: [
          { q: 'How much does a Miyajima day trip cost from Hiroshima?', a: 'Transport can be as little as ¥100 with a JR Pass (just the visitor tax) or about ¥1,000-1,100 without one (tram/train + ¥200 ferry each way + ¥100 tax). Add ¥300 for Itsukushima Shrine and ¥2,000 if you ride the Mt. Misen ropeway.' },
          { q: 'When can I walk out to the floating torii?', a: 'When the tide drops below about 100cm — the sand flats open and you can walk to the gate\'s base. It appears to float above roughly 250cm. The two states alternate about six hours apart; check a Miyajima tide table for your date and plan around it.' },
          { q: 'What are Itsukushima Shrine\'s hours and entry fee?', a: 'Open from 6:30am daily; closes 6pm March to mid-October, 5:30pm in late autumn, 5pm in winter. Entry is ¥300 (¥500 combined with the Treasure Hall). Go before 10am to beat the day-trip wave.' },
          { q: 'Is the Mt. Misen ropeway worth ¥2,000?', a: 'Yes if you want the Seto Inland Sea panorama without a 2-hour climb — but know the summit is still a 30-minute hike beyond the top station. Fit hikers can take the Daisho-in trail up in about 2 hours and pocket the fare.' },
          { q: 'Should I stay overnight on Miyajima?', a: 'If your budget allows, it\'s the single best upgrade to a Hiroshima trip. After 5pm the crowds leave, the torii is lit after dark, and mornings on the island are serene. Even without staying, linger past sunset — ferries run until around 10pm.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How much does a Miyajima day trip cost from Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "Transport can be as little as ¥100 with a JR Pass (just the visitor tax) or about ¥1,000-1,100 without one (tram/train + ¥200 ferry each way + ¥100 tax). Add ¥300 for Itsukushima Shrine and ¥2,000 if you ride the Mt. Misen ropeway."}}, {"@type": "Question", "name": "When can I walk out to the floating torii?", "acceptedAnswer": {"@type": "Answer", "text": "When the tide drops below about 100cm — the sand flats open and you can walk to the gate's base. It appears to float above roughly 250cm. The two states alternate about six hours apart; check a Miyajima tide table for your date and plan around it."}}, {"@type": "Question", "name": "What are Itsukushima Shrine's hours and entry fee?", "acceptedAnswer": {"@type": "Answer", "text": "Open from 6:30am daily; closes 6pm March to mid-October, 5:30pm in late autumn, 5pm in winter. Entry is ¥300 (¥500 combined with the Treasure Hall). Go before 10am to beat the day-trip wave."}}, {"@type": "Question", "name": "Is the Mt. Misen ropeway worth ¥2,000?", "acceptedAnswer": {"@type": "Answer", "text": "Yes if you want the Seto Inland Sea panorama without a 2-hour climb — but know the summit is still a 30-minute hike beyond the top station. Fit hikers can take the Daisho-in trail up in about 2 hours and pocket the fare."}}, {"@type": "Question", "name": "Should I stay overnight on Miyajima?", "acceptedAnswer": {"@type": "Answer", "text": "If your budget allows, it's the single best upgrade to a Hiroshima trip. After 5pm the crowds leave, the torii is lit after dark, and mornings on the island are serene. Even without staying, linger past sunset — ferries run until around 10pm."}}]}]},
        heroImage: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
      };

        case 'hiroshima-food-guide':
            return {
        title: 'What to Eat in Hiroshima: Okonomiyaki, Oysters, Tsukemen and Momiji Manju',
        seoTitle: 'Hiroshima Food Guide: What to Eat',
        description: 'Hiroshima\'s food, honestly ranked: layered okonomiyaki (and how it differs from Osaka\'s), Okonomimura, winter oysters, spicy tsukemen and momiji manju.',
        fastFacts: [
          { icon: 'chef-hat', label: 'Signature dish', value: 'Layered okonomiyaki with soba, ¥800-1,500' },
          { icon: 'store', label: 'Okonomimura', value: '24 stalls, 11am-10pm, cash preferred' },
          { icon: 'shell', label: 'Oyster season', value: 'Oct-Mar, peak Dec-Feb' },
          { icon: 'cookie', label: 'Sweet souvenir', value: 'Momiji manju, ~¥100-150 apiece' },
        ],
        sections: [
          {
            title: 'Hiroshima-style okonomiyaki: layered, not mixed',
            icon: 'chef-hat',
            content: 'Start with the essential distinction, because locals genuinely care: Osaka-style okonomiyaki mixes its ingredients into one batter and grills it as a thick pancake. Hiroshima-style is layered — a paper-thin crepe of batter, then a mountain of shredded cabbage, bean sprouts, pork belly, and crucially a layer of grilled soba (or udon) noodles, all crowned with a thin fried egg and painted with sweet-savory sauce. The cook flips and compresses the stack on the teppan in front of you over 15-20 minutes; the result is lighter, crispier and more textured than the Osaka version. Never call it \'Hiroshima-yaki\' to a local, and absolutely never say it\'s a variant of Osaka\'s — here it is simply okonomiyaki, and the city has well over a thousand shops serving it.\n\nHow to eat it: properly, straight off the teppan griddle with a hera (metal spatula), cutting bites from the edge. Counter seats facing the grill are the best seats in the house.\n\nExpect to pay ¥800-1,500 for a standard pork-and-soba version, up to around ¥1,800-2,200 with premium toppings — the local move is adding fresh Hiroshima oysters in winter, or ika-ten (fried squid crackers) year-round for crunch.',
            tourCard: {
              slug: 'hiroshima-evening-tour',
              title: 'Hiroshima After Dark: Food & Culture Evening Walk with Local Dinner',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 132.01',
              duration: '3 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830500/asiabylocals/tours/hiroshima-hiroshima-after-dark-food-culture-evening-walk-with-local-dinner/img0.jpg',
            },
          },
          {
            title: 'Okonomimura and where to actually eat it',
            icon: 'store',
            content: 'The famous starting point is Okonomimura (\'Okonomiyaki Village\') in Shintenchi, just off Hondori: a purpose-built food theme park stacking 24 independent okonomiyaki stalls across floors 2-4 of one building, open 11am to 10pm. Each stall seats a dozen-odd people around its own teppan; wander until a grandmother waves you in. It\'s touristy, yes, but tourists and locals genuinely coexist here, quality is consistently good, and for a first-timer the atmosphere — smoke, sizzle, sauce in the air — is the point. Bring cash; many stalls don\'t take cards, and no one takes reservations.\n\nBeyond Okonomimura, two honest recommendations: Hassei and Nagata-ya (near the Peace Park) are the standing-queue favorites with English menus, while the third floor of Hiroshima Station\'s ekie complex hosts a row of respected shops — ideal before a Shinkansen. Serious eaters can detour to Micchan Sohonten, founded by the man widely credited with codifying the modern layered style after the war, when okonomiyaki grew out of cheap \'issen yoshoku\' crepes that fed a devastated city. That history — a survival food that became civic identity — is why this dish matters here.\n\nIf you want the full story with your dinner, a guided evening food walk through Shintenchi\'s alleys pairs the dish with its history better than any menu can.',
            tourCard: {
              slug: 'hiroshima-evening-tour',
              title: 'Hiroshima After Dark: Food & Culture Evening Walk with Local Dinner',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 132.01',
              duration: '3 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830500/asiabylocals/tours/hiroshima-hiroshima-after-dark-food-culture-evening-walk-with-local-dinner/img0.jpg',
            },
          },
          {
            title: 'Oysters: Japan\'s oyster capital',
            icon: 'shell',
            content: 'Hiroshima Bay produces more oysters than every other Japanese prefecture combined — the calm, nutrient-rich Seto Inland Sea and 450 years of cultivation history have made kaki the region\'s signature seafood. Season runs October to March with the December-February peak, when the oysters are at their creamiest; that\'s when to plan an oyster-focused visit.\n\nHow to eat them, in rough order of merit: kaki-yaki (grilled in the shell over charcoal — the smoky seawater hit is the definitive version, best at the rustic stalls on Miyajima and at winter oyster huts), kaki-furai (panko-fried, standard winter teishoku lunch), oyster okonomiyaki (Hiroshima\'s two icons in one), dote-nabe (oysters simmered in miso hot pot), and raw — though note Japanese oyster culture leans cooked, and many casual places don\'t serve them raw at all.\n\nOn Miyajima, Kakiya on Omotesando is the well-known specialist; in the city, the riverside oyster boats and Ekinishi\'s izakaya alley do them well. Out of season you\'ll still find oysters on menus (some are farmed for summer), but the quality gap is real — if you\'re visiting in July, put your appetite elsewhere.',
            tourCard: {
              slug: 'hiroshima-evening-tour',
              title: 'Hiroshima After Dark: Food & Culture Evening Walk with Local Dinner',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 132.01',
              duration: '3 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830500/asiabylocals/tours/hiroshima-hiroshima-after-dark-food-culture-evening-walk-with-local-dinner/img0.jpg',
            },
          },
          {
            title: 'Tsukemen, anago and the rest of the local table',
            icon: 'soup',
            content: 'Hiroshima\'s second noodle obsession is tsukemen — but not the rich pork-broth Tokyo kind. Hiroshima-style tsukemen is cold: chilled noodles, a pile of cabbage and cucumber, boiled pork, and a fiery chili-laced soy dipping sauce whose heat you order by level, from timid to genuinely punishing. Bakudanya (\'bomb shop\') is the local chain that popularized it and a reliable first stop; a bowl runs under ¥1,000. It\'s at its best on a humid summer evening, exactly when okonomiyaki feels too heavy.\n\nAlso on the list: anago-meshi, saltwater conger eel grilled over rice — lighter and less fatty than freshwater unagi, and at its most famous at Ueno in Miyajimaguchi, where the century-old bento is worth the queue. Hiroshima ramen (shoyu-tonkotsu, thin noodles) is a solid late-night option, and the city\'s citrus pride — lemons from the Setouchi islands — shows up in everything from lemon sours to lemon-dressed karaage.\n\nDistricts to graze: Hondori and Shintenchi for okonomiyaki and izakaya, Nagarekawa for nightlife eating, Ekinishi (the alleys west of Hiroshima Station) for the young local izakaya scene.',
            tourCard: {
              slug: 'hiroshima-evening-tour',
              title: 'Hiroshima After Dark: Food & Culture Evening Walk with Local Dinner',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 132.01',
              duration: '3 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830500/asiabylocals/tours/hiroshima-hiroshima-after-dark-food-culture-evening-walk-with-local-dinner/img0.jpg',
            },
          },
          {
            title: 'Momiji manju and sweet souvenirs',
            icon: 'cookie',
            content: 'Momiji manju — soft castella-style cakes shaped like maple leaves, born on Miyajima in the early 1900s in homage to Momijidani\'s maples — are the region\'s inescapable sweet, and deservedly so. Classic filling is smooth red bean (koshian), but shops now run custard, chocolate, cheese, matcha and seasonal flavors; individual cakes cost roughly ¥100-150, and watching the automated griddle lines stamp them out in Miyajima\'s Omotesando shopfronts is free entertainment.\n\nTwo upgrades worth knowing. Age-momiji is a momiji manju battered and deep-fried on a stick, served hot — invented by Miyajima shop Kimura-ya and now the island\'s definitive walking snack. And nama-momiji is the modern refrigerated version with a soft mochi-like skin, a Hiroshima-only souvenir that travels well for a day or two.\n\nBoxed momiji manju from the big names (Nishiki-do, Yamadaya, Fujii-ya) are sold at Hiroshima Station and make the standard omiyage. Buy them last thing before your train — they\'re best within about a week — and grab one hot single cake for yourself while you wait.',
            tourCard: {
              slug: 'miyajima-guided-tour',
              title: 'Hiroshima & Miyajima in One Day: A-Bomb Dome & Itsukushima with a Local',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 237.26',
              duration: '7 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830513/asiabylocals/tours/hiroshima-hiroshima-miyajima-in-one-day-a-bomb-dome-itsukushima-with-a-local/img0.jpg',
            },
          },
        ],
        faqs: [
          { q: 'What\'s the difference between Hiroshima and Osaka okonomiyaki?', a: 'Osaka mixes everything into one batter; Hiroshima layers it — thin crepe, cabbage, pork, grilled soba noodles and a fried egg, built on the teppan. Hiroshima\'s version is crispier and includes noodles. Locals consider it simply \'okonomiyaki\', not a variant.' },
          { q: 'Is Okonomimura worth visiting or is it a tourist trap?', a: 'Worth it, especially for a first okonomiyaki. It\'s 24 independent stalls over three floors (11am-10pm), quality is consistently good, and the teppan-counter atmosphere is the experience. Bring cash. For a quieter alternative, try Nagata-ya near Peace Park or the shops in Hiroshima Station.' },
          { q: 'When is the best time to eat oysters in Hiroshima?', a: 'October to March, peaking December-February. Hiroshima is Japan\'s biggest oyster producer, and grilled-in-the-shell kaki-yaki at a Miyajima stall or winter oyster hut is the definitive way to try them.' },
          { q: 'How much should I budget for food in Hiroshima?', a: 'It\'s a cheap city to eat brilliantly in: okonomiyaki ¥800-1,500, Hiroshima tsukemen under ¥1,000, a grilled-oyster snack ¥500-800, momiji manju around ¥100-150 each. ¥3,000-4,000 a day covers excellent eating without trying.' },
          { q: 'What is Hiroshima-style tsukemen?', a: 'Cold noodles with cabbage and pork, dipped in a spicy chili-soy sauce — completely different from Tokyo\'s hot, thick tsukemen. You choose your chili level when ordering; Bakudanya is the classic local chain to try it.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What's the difference between Hiroshima and Osaka okonomiyaki?", "acceptedAnswer": {"@type": "Answer", "text": "Osaka mixes everything into one batter; Hiroshima layers it — thin crepe, cabbage, pork, grilled soba noodles and a fried egg, built on the teppan. Hiroshima's version is crispier and includes noodles. Locals consider it simply 'okonomiyaki', not a variant."}}, {"@type": "Question", "name": "Is Okonomimura worth visiting or is it a tourist trap?", "acceptedAnswer": {"@type": "Answer", "text": "Worth it, especially for a first okonomiyaki. It's 24 independent stalls over three floors (11am-10pm), quality is consistently good, and the teppan-counter atmosphere is the experience. Bring cash. For a quieter alternative, try Nagata-ya near Peace Park or the shops in Hiroshima Station."}}, {"@type": "Question", "name": "When is the best time to eat oysters in Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "October to March, peaking December-February. Hiroshima is Japan's biggest oyster producer, and grilled-in-the-shell kaki-yaki at a Miyajima stall or winter oyster hut is the definitive way to try them."}}, {"@type": "Question", "name": "How much should I budget for food in Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "It's a cheap city to eat brilliantly in: okonomiyaki ¥800-1,500, Hiroshima tsukemen under ¥1,000, a grilled-oyster snack ¥500-800, momiji manju around ¥100-150 each. ¥3,000-4,000 a day covers excellent eating without trying."}}, {"@type": "Question", "name": "What is Hiroshima-style tsukemen?", "acceptedAnswer": {"@type": "Answer", "text": "Cold noodles with cabbage and pork, dipped in a spicy chili-soy sauce — completely different from Tokyo's hot, thick tsukemen. You choose your chili level when ordering; Bakudanya is the classic local chain to try it."}}]}]},
        heroImage: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
      };

        case 'hiroshima-day-trips':
            return {
        title: 'The Best Day Trips from Hiroshima, Honestly Ranked: Miyajima, Iwakuni, Rabbit Island and Sandankyo',
        seoTitle: 'Best Day Trips from Hiroshima',
        description: 'Hiroshima\'s day trips ranked honestly: Miyajima, Iwakuni\'s Kintai Bridge, Okunoshima Rabbit Island logistics and Sandankyo Gorge — which deserve your time.',
        fastFacts: [
          { icon: 'trophy', label: 'Top pick', value: 'Miyajima — a full day, always' },
          { icon: 'landmark', label: 'Best half-day', value: 'Kintai Bridge, ¥310 crossing' },
          { icon: 'rabbit', label: 'Rabbit Island', value: '~2h each way + ¥720 ferry' },
          { icon: 'trees', label: 'Sandankyo bus', value: '¥1,440, ~80 min, few departures' },
        ],
        sections: [
          {
            title: 'How we\'d rank them',
            icon: 'list-ordered',
            content: 'If you\'re deciding where your limited days go, here\'s our straight ranking: 1) Miyajima — unmissable, in a different class from everything else on this list; 2) Iwakuni\'s Kintai Bridge — the best half-day trip, low effort and high reward; 3) Okunoshima \'Rabbit Island\' — delightful if rabbits genuinely excite you, a long haul if they don\'t; 4) Sandankyo Gorge — superb for hikers in autumn, skippable otherwise.\n\nThe honest framework behind that ranking is time-cost versus payoff. Miyajima is 40-70 minutes away and world-class. Iwakuni is 45-60 minutes away for a genuine masterpiece of wooden engineering. Okunoshima costs you roughly four hours of round-trip travel for a two-to-three-hour experience. Sandankyo\'s public-transport access is thin enough (one well-timed bus a day) that it only makes sense as a deliberate choice, not a whim.\n\nOne structural tip: Iwakuni lies south-west of Hiroshima on the same JR Sanyo Line as Miyajimaguchi, so ambitious travelers combine Kintai Bridge in the morning with Miyajima in the afternoon and evening — a long but spectacular day.',
          },
          {
            title: 'Miyajima: the obvious number one',
            icon: 'torii-gate',
            content: 'We cover Miyajima fully in its own guide, so here\'s just the day-trip math. It\'s the easiest trip on this list — 28 minutes by JR train (or 70 by tram) to Miyajimaguchi plus a 10-minute, ¥200 ferry, with boats every 10-15 minutes and a ¥100 visitor tax on arrival — and the only one that belongs on every Hiroshima itinerary without qualification: the floating torii, Itsukushima Shrine (¥300), Mt. Misen\'s ropeway and summit views, street food and semi-tame deer add up to a full, varied day.\n\nGive it a whole day rather than an afternoon: the tide cycle means arriving early and leaving late often shows you both the floating gate and the walk-out-to-it seabed, and the island after 5pm — crowds gone, torii illuminated — is its best self.\n\nIf you\'ve somehow already done Miyajima, that\'s when the rest of this list gets interesting.',
            tourCard: {
              slug: 'miyajima-guided-tour',
              title: 'Hiroshima & Miyajima in One Day: A-Bomb Dome & Itsukushima with a Local',
              description: 'A top-rated Hiroshima experience, bookable directly through AsiaByLocals.',
              price: 'From USD 237.26',
              duration: '7 hours',
              image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830513/asiabylocals/tours/hiroshima-hiroshima-miyajima-in-one-day-a-bomb-dome-itsukushima-with-a-local/img0.jpg',
            },
          },
          {
            title: 'Iwakuni and the Kintai Bridge: best half-day',
            icon: 'landmark',
            content: 'The Kintai Bridge at Iwakuni, just over the border in Yamaguchi Prefecture, is a 200-meter series of five steep wooden arches leaping the Nishiki River — first built in 1673, engineered without a single load-bearing nail in its arch structure, and rebuilt to the original methods after a 1950 typhoon. Photos undersell it; walking up and over the humped arches, with the river running clear below, does not.\n\nLogistics are easy: JR Sanyo Line local train from Hiroshima to Iwakuni Station (about 45-50 minutes, covered by JR Pass), then a 20-minute bus to the bridge. (The Shinkansen to Shin-Iwakuni plus a 15-minute bus is faster on paper but rarely worth the transfer.) Crossing costs ¥310 round trip — note a fee revision takes effect September 1, 2026, so expect a slightly different price after that date. On the far bank, Kikko Park leads to a ropeway up to Iwakuni Castle and, in a nice one-two of local flavor, shops selling Iwakuni\'s oddball soft-serve stands with over 100 flavors.\n\nAllow four to five hours door to door. Best in cherry-blossom season, when the riverbanks bloom, and at dusk. This is the trip we recommend to anyone with one spare half-day after Miyajima.',
          },
          {
            title: 'Okunoshima \'Rabbit Island\': logistics first, cuteness second',
            icon: 'rabbit',
            content: 'Okunoshima is a small island in the Inland Sea overrun by several hundred feral rabbits that swarm visitors for food — the internet\'s \'Rabbit Island\'. It has a darker layer: the island was erased from maps while it secretly produced poison gas for the Japanese military from 1929 to 1945, and the ruined gas-storage bunkers and a small Poison Gas Museum still stand among the rabbits, an eerie and genuinely interesting combination.\n\nBe clear-eyed about the journey: from Hiroshima Station it\'s roughly 1.5 hours on the JR Kure Line to Tadanoumi (around ¥1,170; some routings via Mihara), a 5-minute walk to the port, then a 15-minute ferry — ¥720 round trip. All-in, budget about four hours of travel for the day. Ferries run roughly every 30-45 minutes; check the seasonal timetable and note the last boats back (early-to-mid evening, earlier in winter).\n\nBring rabbit food (pellets or vegetables) from a shop before the ferry — nothing is sold on the island, and hungry rabbits are the entire show. Verdict: a genuine delight for rabbit people, families and photographers, and the gas-museum history gives it unexpected weight; but if you have only two or three Hiroshima days, it shouldn\'t displace Miyajima or Iwakuni.',
          },
          {
            title: 'Sandankyo Gorge: for hikers, in the right season',
            icon: 'trees',
            content: 'Sandankyo is a designated Special Place of Scenic Beauty — a 13km ravine of clear green pools, cliffs and waterfalls in the mountains of Akiota, north-west of the city. The signature stretch involves short river crossings on tiny hand-pulled ferryboats (about ¥500) to reach the Kurobuchi and Sarutobi narrows, where the gorge closes to a few meters wide — a genuinely special sight, especially under November\'s red maples.\n\nThe catch is access. Buses leave from the Hiroshima Bus Center / Hiroshima Station: the express takes about 75-80 minutes (¥1,440 one way) but runs on a skeleton timetable — think one usable morning departure (around 8:18am from the station) and a mid-afternoon return (around 3:00pm), which fixes your day\'s shape for you. Local buses exist but take over two hours. Miss the return and you have a problem. Some facilities and trail sections also close for maintenance or storm damage, so check current conditions before committing.\n\nVerdict: in late October-November foliage, or midsummer when the city swelters and the gorge runs cool, this is a wonderful day for walkers — flat riverside trail, minimal fitness needed, almost no foreign tourists. Outside those windows, or if the bus times don\'t suit, spend the day on Miyajima\'s Mt. Misen trails instead. With a rental car, Sandankyo jumps a place in the rankings.',
          },
        ],
        faqs: [
          { q: 'What is the best day trip from Hiroshima?', a: 'Miyajima, without question — it\'s under an hour away and world-class. After that, Iwakuni\'s Kintai Bridge is the best half-day (45-50 minutes by JR train plus a short bus), followed by Okunoshima Rabbit Island and Sandankyo Gorge for more specific tastes.' },
          { q: 'How do I get to Rabbit Island (Okunoshima) from Hiroshima?', a: 'JR Kure Line to Tadanoumi Station (about 1.5 hours, ~¥1,170), walk 5 minutes to the port, then a 15-minute ferry (¥720 round trip). Buy rabbit food before boarding — none is sold on the island — and check the last return ferry time.' },
          { q: 'Is the Kintai Bridge worth a day trip?', a: 'Yes — it\'s the best effort-to-reward trip after Miyajima. About 45-50 minutes by JR local train to Iwakuni plus a 20-minute bus; crossing the five wooden arches costs ¥310 round trip (price revision from September 1, 2026). Half a day covers it, and it pairs well with Miyajima on the same line.' },
          { q: 'Can I combine Iwakuni and Miyajima in one day?', a: 'Yes — both sit on the JR Sanyo Line south-west of Hiroshima. Do Kintai Bridge in the morning (it\'s quick), then get off at Miyajimaguchi on the way back for Miyajima\'s afternoon, sunset and illuminated torii. It\'s a long day but one of the best in western Japan.' },
          { q: 'Is Sandankyo Gorge hard to reach without a car?', a: 'It\'s reachable but rigid: the express bus (about 75-80 min, ¥1,440) runs very few services — effectively one morning departure around 8:18am and a 3pm return. It\'s excellent for autumn foliage hiking; with flexible transport it\'s even better, but don\'t attempt it as a casual half-day.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What is the best day trip from Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "Miyajima, without question — it's under an hour away and world-class. After that, Iwakuni's Kintai Bridge is the best half-day (45-50 minutes by JR train plus a short bus), followed by Okunoshima Rabbit Island and Sandankyo Gorge for more specific tastes."}}, {"@type": "Question", "name": "How do I get to Rabbit Island (Okunoshima) from Hiroshima?", "acceptedAnswer": {"@type": "Answer", "text": "JR Kure Line to Tadanoumi Station (about 1.5 hours, ~¥1,170), walk 5 minutes to the port, then a 15-minute ferry (¥720 round trip). Buy rabbit food before boarding — none is sold on the island — and check the last return ferry time."}}, {"@type": "Question", "name": "Is the Kintai Bridge worth a day trip?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — it's the best effort-to-reward trip after Miyajima. About 45-50 minutes by JR local train to Iwakuni plus a 20-minute bus; crossing the five wooden arches costs ¥310 round trip (price revision from September 1, 2026). Half a day covers it, and it pairs well with Miyajima on the same line."}}, {"@type": "Question", "name": "Can I combine Iwakuni and Miyajima in one day?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — both sit on the JR Sanyo Line south-west of Hiroshima. Do Kintai Bridge in the morning (it's quick), then get off at Miyajimaguchi on the way back for Miyajima's afternoon, sunset and illuminated torii. It's a long day but one of the best in western Japan."}}, {"@type": "Question", "name": "Is Sandankyo Gorge hard to reach without a car?", "acceptedAnswer": {"@type": "Answer", "text": "It's reachable but rigid: the express bus (about 75-80 min, ¥1,440) runs very few services — effectively one morning departure around 8:18am and a 3pm return. It's excellent for autumn foliage hiking; with flexible transport it's even better, but don't attempt it as a casual half-day."}}]}]},
        heroImage: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830475/asiabylocals/tours/hiroshima-hiroshima-untold-why-the-atomic-bomb-fell-guided-history-walk/img0.jpg',
      };

        case "shimanami-kaido-cycling-guide":
      return {
        title: "The Shimanami Kaido: Cycling Between Islands from Onomichi",
        seoTitle: "Shimanami Kaido Cycling Guide",
        description: "About 70 km of dedicated cycle route across six islands and seven bridges. What it takes, how to shorten it, and why you can ride one way and hand the bike back.",
        fastFacts: [
          { icon: "bike", label: "Length", value: "About 70 km, Onomichi to Imabari across six islands" },
          { icon: "landmark", label: "Bridges", value: "Seven, each with its own separated cycle lane and spiral ramp" },
          { icon: "clock", label: "Time", value: "6-10 hours in a day, or two days at a comfortable pace" },
          { icon: "repeat", label: "One-way", value: "Rental bikes can be dropped at terminals along the route" },
        ],
        sections: [
          {
            title: "What It Actually Is",
            icon: "bike",
            content: "The **Shimanami Kaido** is a road across the Seto Inland Sea from **Onomichi** in Hiroshima Prefecture to **Imabari** on Shikoku, hopping six islands over seven bridges. Alongside the traffic lanes runs a **dedicated cycleway** the whole distance.\n\nThat is what makes it unusual. This is not a road you share with lorries — the bridges carry separated bike lanes, reached by long spiral ramps, and the island sections follow a **blue line painted on the road surface** that navigates the entire route for you. You genuinely do not need a map.\n\nIt is widely rated one of the best cycle routes in Asia, and the reason is that combination: real infrastructure, sea on both sides for most of the day, and almost no navigation stress.",
            tourCard: X_BIKE,
          },
          {
            title: "How Hard Is It, Really",
            icon: "mountain",
            content: "Less hard than the distance suggests. There is **no serious climbing** — the only gradients are the bridge approach ramps, which are engineered at a gentle grade precisely so that bicycles can manage them. The island roads between are flat to rolling.\n\nSeventy kilometres is still seventy kilometres. A regular cyclist does it in six to eight hours with stops; an unfit rider on a rental will find the last twenty a grind. The comfortable version is **two days with a night on Omishima or Ikuchijima**, which also lets you actually stop at things.\n\nThe genuinely useful escape hatch is that you can **shorten it at will**. Ferries connect several islands back to the mainland, and the standard half-route — Onomichi to Omishima, roughly 40 km — captures most of the best bridges. Ride until you have had enough and take a ferry.",
            tourCard: X_FULL,
          },
          {
            title: "Bikes, and the One-Way Trick",
            icon: "repeat",
            content: "Rental terminals sit at both ends and at several points along the route, and the system is built for **one-way riding**: pick a bike up in Onomichi, ride to Imabari, hand it in there. You do not have to come back.\n\nThat single detail is what makes the route practical for travellers rather than only for cyclists with their own gear. Standard cross bikes, e-bikes and road bikes are all available; **e-bikes** are the sensible choice for anyone unsure about the distance, and they book out first in season.\n\nBridges carry a small toll for cyclists at some crossings. Reserve bikes ahead on weekends and through spring and autumn — this route is well known domestically and the terminals do run out.",
            tourCard: X_BIKE,
          },
          {
            title: "When to Ride and What to Stop For",
            icon: "calendar",
            content: "**Spring and autumn** are the seasons. Summer on the Inland Sea is hot and humid with little shade on the bridges; winter is rideable but the sea wind on the spans is cold and exposed.\n\nWorth stopping for: **Ikuchijima**'s Kosanji Temple and its startling white marble hilltop; the **Museum of Art** on Omishima; citrus groves — this coast grows a lot of Japan's lemons; and the small ports where the ferries call, which are ordinary working places rather than sights.\n\nOnomichi itself deserves an evening. It is a hillside town of temples and cats reached by narrow stairways, with a well-known ramen style of its own, and it is a far better place to start or finish than a station platform. Most people rush it and regret it.",
            tourCard: X_PRIV,
          },
        ],
        faqs: [
          { q: "How long is the Shimanami Kaido?", a: "About 70 km from Onomichi to Imabari, crossing six islands and seven bridges. Most riders take six to ten hours in a day, or split it over two days." },
          { q: "Is the Shimanami Kaido difficult to cycle?", a: "Not technically. There is no serious climbing — only gentle engineered ramps up to the bridges — and a blue line painted on the road navigates the whole route. The challenge is distance rather than gradient." },
          { q: "Can I cycle the Shimanami Kaido one way?", a: "Yes. Rental terminals at both ends and along the route let you drop the bike where you finish, so you can ride Onomichi to Imabari without returning. E-bikes are available and book out first in season." },
          { q: "Can I do a shorter version of the Shimanami Kaido?", a: "Yes. Ferries connect several islands back to the mainland, so you can ride as far as you like and take a boat. Onomichi to Omishima, about 40 km, covers most of the best bridges." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How long is the Shimanami Kaido?", acceptedAnswer: { "@type": "Answer", text: "About 70 km from Onomichi to Imabari, crossing six islands and seven bridges. Most riders take six to ten hours in a day, or split it over two days." } },
            { "@type": "Question", name: "Is the Shimanami Kaido difficult to cycle?", acceptedAnswer: { "@type": "Answer", text: "Not technically. There is no serious climbing — only gentle engineered ramps up to the bridges — and a blue line painted on the road navigates the whole route. The challenge is distance rather than gradient." } },
            { "@type": "Question", name: "Can I cycle the Shimanami Kaido one way?", acceptedAnswer: { "@type": "Answer", text: "Yes. Rental terminals at both ends and along the route let you drop the bike where you finish, so you can ride Onomichi to Imabari without returning. E-bikes are available and book out first in season." } },
            { "@type": "Question", name: "Can I do a shorter version of the Shimanami Kaido?", acceptedAnswer: { "@type": "Answer", text: "Yes. Ferries connect several islands back to the mainland, so you can ride as far as you like and take a boat. Onomichi to Omishima, about 40 km, covers most of the best bridges." } },
          ],
        },
        heroImage: X_BIKE.image,
      };

    case "onomichi-guide":
      return {
        title: "Onomichi: Temples, Stairways and Cats on a Hillside",
        seoTitle: "Onomichi Guide",
        description: "The start of the Shimanami Kaido is a hill town of narrow stairways, twenty-five temples and its own ramen. Worth a night, not an hour.",
        fastFacts: [
          { icon: "mountain", label: "The shape", value: "A strip of town between the sea and a steep hill, connected by stairways" },
          { icon: "landmark", label: "Temple walk", value: "A signposted route linking about 25 temples across the slope" },
          { icon: "utensils", label: "Onomichi ramen", value: "Soy-based broth with pork back fat floating on top" },
          { icon: "train", label: "Access", value: "On the JR Sanyo line; about 1.5 hours from Hiroshima" },
        ],
        sections: [
          {
            title: "A Town Built on a Slope",
            icon: "mountain",
            content: "Onomichi is squeezed between the Seto Inland Sea and a steep hill, and the whole character of the place comes from that. There is no room for wide roads on the slope, so the town is connected by **narrow stone stairways and alleys** running up between houses.\n\nA **ropeway** carries you to the top in a few minutes, and the correct way to do Onomichi is to ride up and walk down. Coming down, you pass through the temple route, past viewpoints over the strait, and into lanes barely wide enough for two people.\n\nIt is also known as a cat town. The **Cat Alley** — Neko-no-Hosomichi — is a lane decorated with painted cat stones, and there are genuinely a lot of cats. It is charming and it is also, unavoidably, the most photographed twenty metres in the town.",
            tourCard: X_PRIV,
          },
          {
            title: "The Temple Walk",
            icon: "landmark",
            content: "The signposted **temple walk** links around twenty-five temples strung across the hillside, and it is the real substance of a visit. **Senko-ji**, near the top by the ropeway station, is the famous one — a vermilion hall on a rock ledge with the whole strait below it.\n\nThe walk takes two to three hours at a wandering pace and it is a proper walk, with stairs throughout. What makes it good is not any single temple but the sequence: you keep emerging from a lane between houses into a small courtyard, then back into the lanes.\n\nOnomichi was a prosperous port for centuries, which is why a town this size has this many temples. Merchant families endowed them, and the buildings outlasted the trade.",
            tourCard: X_FULL,
          },
          {
            title: "Onomichi Ramen",
            icon: "utensils",
            content: "Onomichi has its own ramen style and it is distinct enough to be worth planning a meal around: a **soy-based broth**, usually with a base of small dried fish from the Inland Sea, and lumps of **pork back fat** floating on the surface.\n\nThe fat is the signature. It melts into the broth as you eat, so the bowl gets richer towards the end — the opposite of what usually happens to ramen. Flat noodles, chashu, spring onion.\n\nThere are several long-established shops in the town centre near the station and queues at lunch. It is a cheap, fast, extremely local thing to eat in a town that most people pass through without eating in at all.",
            tourCard: X_KYUDO,
          },
          {
            title: "Why Stay the Night",
            icon: "moon",
            content: "Almost everybody treats Onomichi as a start line — arrive, collect a bike, leave. That is a mistake for two reasons.\n\nFirst, the town empties in the evening. The stairways and temple lanes with nobody on them, lit and looking down at ships moving through the strait, are a completely different experience from the daytime one.\n\nSecond, if you are riding the **Shimanami Kaido**, starting at first light from a bed in Onomichi is far better than starting at 10am after a train from Hiroshima. The route is long enough that those two hours matter.\n\nThe town has a good supply of small guesthouses, several of them converted from old buildings on the slope, plus a well-known cyclist-oriented hotel on the waterfront where you can wheel the bike into the room.",
            tourCard: X_BIKE,
          },
        ],
        faqs: [
          { q: "Is Onomichi worth visiting?", a: "Yes, and for more than a bike pickup. It is a hillside port town of stone stairways and about 25 temples linked by a signposted walk, with its own ramen style and a ropeway to the top of the slope." },
          { q: "What is Onomichi ramen?", a: "A soy-based broth, usually built on small dried fish from the Inland Sea, with lumps of pork back fat floating on top that melt in as you eat, so the bowl gets richer towards the end." },
          { q: "How do I get to Onomichi from Hiroshima?", a: "On the JR Sanyo line, roughly an hour and a half. It is the mainland starting point for the Shimanami Kaido cycle route." },
          { q: "How long do I need in Onomichi?", a: "The temple walk alone is two to three hours. Staying the night is worth it — the lanes empty in the evening, and it puts you at the Shimanami Kaido start line at first light." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Onomichi worth visiting?", acceptedAnswer: { "@type": "Answer", text: "Yes, and for more than a bike pickup. It is a hillside port town of stone stairways and about 25 temples linked by a signposted walk, with its own ramen style and a ropeway to the top of the slope." } },
            { "@type": "Question", name: "What is Onomichi ramen?", acceptedAnswer: { "@type": "Answer", text: "A soy-based broth, usually built on small dried fish from the Inland Sea, with lumps of pork back fat floating on top that melt in as you eat, so the bowl gets richer towards the end." } },
            { "@type": "Question", name: "How do I get to Onomichi from Hiroshima?", acceptedAnswer: { "@type": "Answer", text: "On the JR Sanyo line, roughly an hour and a half. It is the mainland starting point for the Shimanami Kaido cycle route." } },
            { "@type": "Question", name: "How long do I need in Onomichi?", acceptedAnswer: { "@type": "Answer", text: "The temple walk alone is two to three hours. Staying the night is worth it — the lanes empty in the evening, and it puts you at the Shimanami Kaido start line at first light." } },
          ],
        },
        heroImage: X_PRIV.image,
      };

    case "hiroshima-castle-guide":
      return {
        title: "Hiroshima Castle: Rebuilt Twice, and the Trees That Survived",
        seoTitle: "Hiroshima Castle Guide",
        description: "The castle was destroyed by the bomb and rebuilt in 1958. What is original, what is not, and the eucalyptus and willow still growing in the grounds.",
        fastFacts: [
          { icon: "landmark", label: "Built", value: "1590s, by Mori Terumoto, on the delta that gave the city its name" },
          { icon: "alert-triangle", label: "Destroyed", value: "6 August 1945 — the keep collapsed in the blast" },
          { icon: "hammer", label: "Rebuilt", value: "1958, in ferro-concrete, as a museum of the castle's history" },
          { icon: "trees", label: "Survivor trees", value: "A eucalyptus and a willow in the grounds are hibakujumoku" },
        ],
        sections: [
          {
            title: "What the Bomb Did to It",
            icon: "alert-triangle",
            content: "Hiroshima Castle stood about a kilometre from the hypocentre. The five-storey wooden keep, standing since the 1590s and designated a national treasure, was **destroyed on 6 August 1945** — the blast collapsed it outright.\n\nThe keep you see today was rebuilt in **1958**, in ferro-concrete, following the original exterior. Inside it is a museum of the castle's history and of Hiroshima before the bomb, which is a subject the Peace Memorial Museum understandably does not cover — this is the place to understand what the city *was*.\n\nThat is the argument for coming here. Most visitors do the Peace Park and leave with an image of Hiroshima that begins in 1945. The castle is where the four preceding centuries are.",
            tourCard: X_PRIV,
          },
          {
            title: "The Trees Are the Real Artefact",
            icon: "trees",
            content: "In the castle grounds stand several **hibakujumoku** — survivor trees that were alive on 6 August 1945, within the blast radius, and lived.\n\nA **eucalyptus** and a **willow** here are among the closest surviving trees to the hypocentre. They were burned and stripped, and they put out new growth the following spring, at a time when it was widely believed nothing would grow in the city for decades.\n\nThey are marked with small signs and almost nobody stops at them. If you visit one thing in these grounds, make it the trees rather than the concrete keep. Roughly 170 of these trees survive across Hiroshima and they are catalogued and monitored; the ones here are the easiest to find.",
            tourCard: X_FULL,
          },
          {
            title: "What Is Original",
            icon: "landmark",
            content: "The **moats and the stone walls** are original, and they are the best part of the site. Walking the perimeter gives you the actual footprint of a major sixteenth-century fortress on a river delta — Hiroshima means 'wide island', and the castle is the reason the city is where it is.\n\nWithin the grounds, the **Ninomaru** gate complex and turrets were reconstructed in the 1990s using **traditional timber methods**, unlike the concrete keep. They are worth ten minutes and are usually empty.\n\nAlso in the grounds: **Gokoku Shrine**, rebuilt post-war and busy at New Year, and a preserved concrete bunker that served as an army communications post — it was from here that one of the first reports of the bomb was transmitted.",
            tourCard: X_KYUDO,
          },
          {
            title: "Fitting It Into a Hiroshima Day",
            icon: "route",
            content: "The castle is about a **fifteen-minute walk north** of the Peace Memorial Park, or a short tram ride. That proximity is the point: the two sites are the same story from two ends.\n\nA workable sequence is Peace Park and museum in the morning, when you have the emotional energy for it, then the castle and **Shukkeien** garden in the afternoon as a deliberate change of register. Both are quiet and neither takes long.\n\nAllow about an hour for the castle including the keep museum. If you are short on time and have to choose, walk the moat and find the survivor trees, and skip the interior.",
            tourCard: X_BIKE,
          },
        ],
        faqs: [
          { q: "Is Hiroshima Castle the original building?", a: "No. The 1590s wooden keep was destroyed by the atomic bomb on 6 August 1945 and rebuilt in ferro-concrete in 1958. The moats and stone walls are original, and the Ninomaru gate and turrets were rebuilt in traditional timber in the 1990s." },
          { q: "What are the survivor trees at Hiroshima Castle?", a: "Hibakujumoku — trees that were alive within the blast radius on 6 August 1945 and regrew. A eucalyptus and a willow in the castle grounds are among the closest surviving trees to the hypocentre, marked with small signs." },
          { q: "Is Hiroshima Castle worth visiting?", a: "Yes, as a counterweight to the Peace Park. The keep's museum covers the four centuries of Hiroshima before 1945, which the Peace Memorial Museum does not, and the moats, walls and survivor trees are the genuinely original parts." },
          { q: "How far is Hiroshima Castle from the Peace Memorial Park?", a: "About a fifteen-minute walk north, or a short tram ride. The two pair naturally in one day." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Hiroshima Castle the original building?", acceptedAnswer: { "@type": "Answer", text: "No. The 1590s wooden keep was destroyed by the atomic bomb on 6 August 1945 and rebuilt in ferro-concrete in 1958. The moats and stone walls are original, and the Ninomaru gate and turrets were rebuilt in traditional timber in the 1990s." } },
            { "@type": "Question", name: "What are the survivor trees at Hiroshima Castle?", acceptedAnswer: { "@type": "Answer", text: "Hibakujumoku — trees that were alive within the blast radius on 6 August 1945 and regrew. A eucalyptus and a willow in the castle grounds are among the closest surviving trees to the hypocentre, marked with small signs." } },
            { "@type": "Question", name: "Is Hiroshima Castle worth visiting?", acceptedAnswer: { "@type": "Answer", text: "Yes, as a counterweight to the Peace Park. The keep's museum covers the four centuries of Hiroshima before 1945, which the Peace Memorial Museum does not, and the moats, walls and survivor trees are the genuinely original parts." } },
            { "@type": "Question", name: "How far is Hiroshima Castle from the Peace Memorial Park?", acceptedAnswer: { "@type": "Answer", text: "About a fifteen-minute walk north, or a short tram ride. The two pair naturally in one day." } },
          ],
        },
        heroImage: X_PRIV.image,
      };

    case "shukkeien-garden-guide":
      return {
        title: "Shukkeien: The Garden That Became a Refuge in 1945",
        seoTitle: "Shukkeien Garden Guide",
        description: "A four-hundred-year-old strolling garden a kilometre from the hypocentre. What it is, and what happened here in the days after the bomb.",
        fastFacts: [
          { icon: "landmark", label: "Created", value: "1620, for the lord of Hiroshima domain" },
          { icon: "map", label: "The design", value: "A miniaturised landscape — the name means 'shrunken scenery garden'" },
          { icon: "alert-triangle", label: "1945", value: "About 1.3 km from the hypocentre; people fled here and many died" },
          { icon: "clock", label: "Time needed", value: "About an hour for the full circuit of the pond" },
        ],
        sections: [
          {
            title: "What a Strolling Garden Is",
            icon: "map",
            content: "Shukkeien was laid out in **1620** for the lord of the Hiroshima domain, and it is a *kaiyu-shiki* — a circuit or strolling garden, designed to be walked rather than viewed from one point.\n\nThe name means roughly '**shrunken scenery garden**', and the concept is that the whole thing is a landscape in miniature: a central pond standing in for a sea, islets for islands, a valley, a rocky stream, tea houses positioned so that each turn of the path reveals a composed view.\n\nThe famous element is the **Kokokyo bridge**, a steeply arched span over the pond that appears in most photographs of the place. Walking the circuit takes about an hour at an unhurried pace, and the design rewards being unhurried — the views are staged for a walking speed.",
            tourCard: X_PRIV,
          },
          {
            title: "What Happened Here in August 1945",
            icon: "alert-triangle",
            content: "Shukkeien is roughly **1.3 kilometres from the hypocentre**. The garden was devastated, and in the hours after the bomb large numbers of injured people made their way here looking for water and shelter under the trees.\n\nMany died in the garden. There is a **memorial** on the grounds and, during later excavation, human remains were recovered from the site. This is not signposted aggressively and it is easy to walk the circuit without registering it.\n\nSome of the trees survived and are designated **hibakujumoku**, like those at the castle. The garden was restored and reopened in 1951.\n\nIt is worth knowing before you go, because it changes what a very beautiful place is. Shukkeien is not a quiet garden that happens to be in Hiroshima; it is part of the same event as everything else in this city.",
            tourCard: X_FULL,
          },
          {
            title: "When to Visit",
            icon: "calendar",
            content: "The garden reads differently by season, which is the intent. **Cherry blossom** in early April along the pond edge; **irises** in early summer; **maples** in November, which is arguably the best of them; and camellias in winter.\n\nIt is open year-round and rarely crowded, which is remarkable for a four-hundred-year-old garden in a major city. Even in autumn it does not approach Kyoto's density.\n\nThere is a tea house on the grounds serving matcha with a sweet, taken looking over the pond. It costs little and it is the correct way to spend twenty minutes here.\n\nThe **Hiroshima Prefectural Art Museum** shares the site and a combined ticket is available — a reasonable pairing on a wet day.",
            tourCard: X_KYUDO,
          },
          {
            title: "Where It Sits",
            icon: "route",
            content: "Shukkeien is a short walk from **Hiroshima Castle** and a tram ride or twenty-minute walk from the **Peace Memorial Park**, in the same northern pocket of the centre.\n\nThe natural afternoon is castle, then garden, then tea. All three are quiet, all three are outdoors or near it, and together they take about three hours.\n\nIf you have a single full day in Hiroshima and are also going to Miyajima, this cluster is what gets cut — and it is the part of the city most visitors never see. If you have two days, this is the second morning.",
            tourCard: X_BIKE,
          },
        ],
        faqs: [
          { q: "What is Shukkeien Garden?", a: "A strolling garden created in 1620 for the lord of Hiroshima domain. The name means roughly 'shrunken scenery garden' — the design miniaturises a whole landscape around a central pond, walked as a circuit that takes about an hour." },
          { q: "What happened at Shukkeien in 1945?", a: "The garden is about 1.3 km from the hypocentre. It was devastated, and many injured people fled here seeking water and shelter; a large number died in the grounds. There is a memorial on site, and some surviving trees are designated hibakujumoku." },
          { q: "When is the best time to visit Shukkeien?", a: "Cherry blossom in early April, irises in early summer, and maples in November, which is the strongest of the four. It stays quiet year-round, unusually for a garden of this age in a major city." },
          { q: "Is Shukkeien near Hiroshima Castle?", a: "Yes — a short walk, in the same northern part of the city centre, and about twenty minutes on foot or a tram ride from the Peace Memorial Park." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is Shukkeien Garden?", acceptedAnswer: { "@type": "Answer", text: "A strolling garden created in 1620 for the lord of Hiroshima domain. The name means roughly 'shrunken scenery garden' — the design miniaturises a whole landscape around a central pond, walked as a circuit that takes about an hour." } },
            { "@type": "Question", name: "What happened at Shukkeien in 1945?", acceptedAnswer: { "@type": "Answer", text: "The garden is about 1.3 km from the hypocentre. It was devastated, and many injured people fled here seeking water and shelter; a large number died in the grounds. There is a memorial on site, and some surviving trees are designated hibakujumoku." } },
            { "@type": "Question", name: "When is the best time to visit Shukkeien?", acceptedAnswer: { "@type": "Answer", text: "Cherry blossom in early April, irises in early summer, and maples in November, which is the strongest of the four. It stays quiet year-round, unusually for a garden of this age in a major city." } },
            { "@type": "Question", name: "Is Shukkeien near Hiroshima Castle?", acceptedAnswer: { "@type": "Answer", text: "Yes — a short walk, in the same northern part of the city centre, and about twenty minutes on foot or a tram ride from the Peace Memorial Park." } },
          ],
        },
        heroImage: X_PRIV.image,
      };

    case "kure-yamato-museum-guide":
      return {
        title: "Kure and the Yamato Museum: Hiroshima's Other History",
        seoTitle: "Kure Yamato Museum Guide",
        description: "Thirty minutes from Hiroshima, the naval port that built the largest battleship ever launched — and a submarine you can walk inside.",
        fastFacts: [
          { icon: "anchor", label: "What Kure was", value: "The Imperial Japanese Navy's main arsenal and shipyard" },
          { icon: "ship", label: "The centrepiece", value: "A 26.3 m scale model of the battleship Yamato, at 1:10" },
          { icon: "landmark", label: "Next door", value: "The JMSDF museum, with a real submarine you can walk through" },
          { icon: "train", label: "From Hiroshima", value: "About 30-40 minutes by JR Kure Line" },
        ],
        sections: [
          {
            title: "Why Kure Existed",
            icon: "anchor",
            content: "**Kure**, half an hour down the coast from Hiroshima, was the Imperial Japanese Navy's principal arsenal — a deep, sheltered harbour ringed by hills, where warships were designed, built and armed.\n\nIts most famous product was the **Yamato**, the largest battleship ever built, launched here in 1940 and sunk in 1945 on a one-way mission to Okinawa with the loss of most of her crew.\n\nThis is the piece of context that reframes the whole region. Hiroshima was a military city — headquarters, port, industry — and Kure was its shipyard. Understanding that does not justify what happened on 6 August; it explains why the city was on the target list, and that is a different and necessary thing to know.",
            tourCard: X_PRIV,
          },
          {
            title: "The Yamato Museum",
            icon: "ship",
            content: "The museum's centrepiece is a **1:10 scale model of the Yamato**, 26.3 metres long, sitting in a hall built around it. The scale is what does the work — at a tenth size it is already the length of a house, and the real ship's dimensions become comprehensible in a way that numbers do not manage.\n\nAround it the museum covers shipbuilding technology, the industry that grew here, and the war. It also holds a **Zero fighter** recovered from the seabed and a *kaiten* human torpedo — a manned suicide weapon — displayed with the names and ages of the men who used them.\n\nIt is a technically excellent museum and an uncomfortable one, which is appropriate. It does not celebrate; it displays, at some length, what industrial capacity was turned into.",
            tourCard: X_FULL,
          },
          {
            title: "The Submarine Next Door",
            icon: "landmark",
            content: "Directly opposite sits the **JMSDF Kure Museum**, known locally as the Iron Whale, and it is impossible to miss because a **retired submarine sits on land beside the building**, out of the water, at full size.\n\nYou can walk through it. The interior is preserved — control room, bunks, the corridors you have to turn sideways in — and it is the single best way to understand the scale a submarine crew lives at. Admission is free.\n\nThe museum's other subject is **minesweeping**, which is Japan's postwar naval speciality and a genuinely interesting one. Between the two museums, a couple of hours goes quickly.",
            tourCard: X_KYUDO,
          },
          {
            title: "Making the Trip",
            icon: "train",
            content: "Kure is 30 to 40 minutes from Hiroshima Station on the **JR Kure Line**, and both museums are a few minutes' walk from Kure Station. It is one of the easiest half-days available from the city.\n\nIt pairs well with **Okunoshima**, the rabbit island, which is further along the same line and was itself a secret poison gas facility during the war — a pairing that makes for a very particular kind of day.\n\nOne note on tone. This is not an alternative to the Peace Memorial Museum and it should not be treated as a counterargument to it. It is the other half of the same history, and doing both in one trip gives you a far more complete picture of this coast than doing either alone.",
            tourCard: X_BIKE,
          },
        ],
        faqs: [
          { q: "What is the Yamato Museum?", a: "A museum in Kure, near Hiroshima, built around a 26.3 metre 1:10 scale model of the battleship Yamato, which was built at Kure and sunk in 1945. It also covers the shipbuilding industry, and holds a recovered Zero fighter and a kaiten human torpedo." },
          { q: "Can you go inside the submarine at Kure?", a: "Yes. The JMSDF Kure Museum opposite the Yamato Museum has a retired submarine displayed on land at full size, and you can walk through its preserved interior. Admission is free." },
          { q: "How do I get to Kure from Hiroshima?", a: "About 30 to 40 minutes on the JR Kure Line from Hiroshima Station. Both museums are a few minutes' walk from Kure Station." },
          { q: "Is Kure worth visiting alongside the Peace Memorial Park?", a: "Yes. Kure was the navy's main arsenal and explains why Hiroshima was a military city and a target. It is the other half of the same history rather than an alternative to the Peace Park." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is the Yamato Museum?", acceptedAnswer: { "@type": "Answer", text: "A museum in Kure, near Hiroshima, built around a 26.3 metre 1:10 scale model of the battleship Yamato, which was built at Kure and sunk in 1945. It also covers the shipbuilding industry, and holds a recovered Zero fighter and a kaiten human torpedo." } },
            { "@type": "Question", name: "Can you go inside the submarine at Kure?", acceptedAnswer: { "@type": "Answer", text: "Yes. The JMSDF Kure Museum opposite the Yamato Museum has a retired submarine displayed on land at full size, and you can walk through its preserved interior. Admission is free." } },
            { "@type": "Question", name: "How do I get to Kure from Hiroshima?", acceptedAnswer: { "@type": "Answer", text: "About 30 to 40 minutes on the JR Kure Line from Hiroshima Station. Both museums are a few minutes' walk from Kure Station." } },
            { "@type": "Question", name: "Is Kure worth visiting alongside the Peace Memorial Park?", acceptedAnswer: { "@type": "Answer", text: "Yes. Kure was the navy's main arsenal and explains why Hiroshima was a military city and a target. It is the other half of the same history rather than an alternative to the Peace Park." } },
          ],
        },
        heroImage: X_PRIV.image,
      };
    case "hiroshima-with-children":
      return {
        title: "Hiroshima with Children: How to Handle the Peace Park, and What Else to Do",
        seoTitle: "Hiroshima with Kids (2026 Guide)",
        description: "The Peace Memorial Museum is difficult for adults and can be genuinely distressing for children. How to decide what to show them, and what the rest of the city offers.",
        fastFacts: [
          { icon: "AlertTriangle", label: "Museum main building", value: "Graphic; consider ages carefully" },
          { icon: "MapPin", label: "Best with children", value: "Miyajima — deer, ferry, cable car" },
          { icon: "Clock", label: "Peace Park visit", value: "1-2 hours is enough" },
          { icon: "Star", label: "Lighter half-day", value: "Hiroshima Castle and Shukkeien garden" },
        ],
        sections: [
          {
            title: "The Honest Starting Point",
            icon: "AlertTriangle",
            content: "Hiroshima is worth bringing children to. The question is not whether, but how much of the museum to show them, and that decision deserves more thought than a guidebook line.\n\n**The Peace Memorial Park itself is fine at any age.** It is a large, open, green riverside space with monuments in it. Children run there. The A-Bomb Dome — the one building left standing as it was — is a ruin across the water and reads as a ruin.\n\n**The museum is a different matter.** The main building's exhibits are deliberately unflinching: personal effects, photographs of injuries, and accounts of individual deaths including children's. It is designed to be difficult, and it succeeds. Many parents find that a child under about ten is either upset by it or does not engage with it at all, and neither outcome serves anybody.\n\nA common approach that works: **the East Building first**, which covers the historical and political context with far less graphic material, and then a parental decision about the main building based on how the child is doing.\n\nThere is no correct age. Children differ enormously, and you know yours. What is worth avoiding is walking in unprepared and discovering the problem in the middle of a crowded exhibition hall.\n\nA guide helps here more than most places, because they can pace the visit and answer questions honestly at a level the child can take. Our [Peace Memorial Park group walk](/japan/hiroshima/hiroshima-memorial-walking-tour) covers the outdoor ground in two hours.",
            tourCard: X_KURE,
          },
          {
            title: "What to Say Before You Go",
            icon: "Info",
            content: "Whatever you decide about the museum, a short conversation before you arrive changes the visit.\n\nMost children handle the facts better than adults expect if the facts arrive in advance rather than as a surprise on a wall. What happened, when, roughly how many people, and that the city rebuilt and the people who live here now are the descendants of the people it happened to.\n\n**The Children's Peace Monument** is the anchor point for younger visitors, and it is where to start. It commemorates Sadako Sasaki, who was two when the bomb fell, developed leukaemia at eleven, and folded paper cranes in hospital in the belief that a thousand would grant a wish. She died. Her classmates campaigned for the monument. Children still send folded cranes from all over the world, and they are displayed in cases around it in enormous numbers.\n\nThat story gives a child a way into the place that statistics do not. Many families fold cranes before the trip and bring them; there is a formal way to submit them at the monument.\n\n**The Peace Bell** can be rung by anyone, which gives children something to do rather than only to look at.\n\nOne thing worth deciding in advance: how you will answer the question of who dropped the bomb and why. It will come.",
          },
          {
            title: "Miyajima, Which Is the Day They Will Remember",
            icon: "Star",
            content: "If the Peace Park is the reason adults come to Hiroshima, **Miyajima is the reason children are glad they did**.\n\nIt is a short ferry from the mainland — the crossing alone is an event for most children — to an island where **deer wander freely through the streets and the shrine grounds**, entirely habituated to people. Unlike Nara, feeding them is discouraged here, so they are calmer and less pushy, which suits smaller children.\n\nItsukushima Shrine is built on stilts over the water, and at high tide the great vermilion torii appears to float. At low tide you can walk out to it across the sand, which children generally prefer. Check the tide table before you go — it changes the day completely and either version is good, but they are different days.\n\nThere is also a **cable car up Mount Misen**, wild monkeys near the top, and a shopping street selling grilled oysters and momiji manju, the maple-leaf-shaped cakes, often made in front of you.\n\nOur [Kyoto to Hiroshima and Miyajima day trip](/japan/hiroshima/miyajima-bullet-full-day-tour) covers both in one day with the ferry and shrine admission included, if you are coming from Kansai rather than staying in the city.",
          },
          {
            title: "The Rest of the City",
            icon: "MapPin",
            content: "Hiroshima is a pleasant, easy, low-rise city with a tram network children enjoy, and there is more than the Peace Park.\n\n**Hiroshima Castle.** Reconstructed after 1945, with a museum inside about samurai history and the castle's own destruction. Straightforward and unheavy.\n\n**Shukkeien Garden.** A classical strolling garden with a large carp pond — feeding the koi is a reliable twenty minutes.\n\n**The trams.** Hiroshima kept its tram network when most Japanese cities scrapped theirs, and some of the cars are old. Children like them and they are the practical way around the centre.\n\n**Okonomiyaki, Hiroshima-style.** Layered rather than mixed — batter, then a mountain of cabbage, then noodles, then egg — and cooked on a hotplate in front of you. It is dinner and a show, and Okonomimura, a building of stacked okonomiyaki counters, is exactly the kind of place children enjoy.\n\n**Kure**, thirty minutes away, is the option for a child who likes ships and machines: a 1:10 scale model of the battleship Yamato twenty-six metres long, and a decommissioned submarine you walk inside. [Our guided walk](/japan/hiroshima/kure-naval-history-walk-yamato-museum-submarine) covers both.",
          },
          {
            title: "A Two-Day Shape",
            icon: "Calendar",
            content: "**Day 1 — Miyajima.** Go early, check the tide table first, and give it most of the day. Ferry, deer, shrine, the shopping street, and the cable car if the weather is clear. Back to the city for okonomiyaki.\n\n**Day 2 — The city, gently.** Peace Memorial Park in the morning while everyone is fresh: the A-Bomb Dome, the cenotaph, the Children's Peace Monument, and the bell. Then a decision about the museum — East Building at minimum, main building if you judge it right.\n\nAfterwards, deliberately, something else. Hiroshima Castle or Shukkeien, and lunch. The point of the second half of that day is to let a heavy morning settle rather than pile another site on top of it.\n\nIf you have a third day, **Kure** or the [Shimanami Kaido cycling route](/japan/hiroshima/shimanami-kaido-cycling-guide) for older children who can ride.\n\nOne last thing worth saying: children often ask the direct questions adults avoid at the Peace Park, and Hiroshima is a city that has chosen to answer them plainly. That is much of what makes it worth bringing them.",
          },
        ],
        faqs: [
          { q: "Is the Peace Memorial Museum suitable for children?", a: "The **main building is deliberately graphic** — personal effects, injury photographs, accounts of children's deaths — and many parents find it too much for under-tens. The **East Building** covers the history and context with far less graphic material and is a reasonable place to start." },
          { q: "Is the Peace Memorial Park itself upsetting?", a: "No. It is a large open riverside park with monuments in it, and children are comfortable there. The A-Bomb Dome reads as a ruin across the water." },
          { q: "How should I explain Hiroshima to a child?", a: "Briefly and in advance, rather than in front of an exhibit. The **Children's Peace Monument** and Sadako Sasaki's story give younger children a way into it that numbers do not, and many families fold paper cranes before the trip to bring." },
          { q: "What is the best thing in Hiroshima for children?", a: "**Miyajima.** A ferry crossing, free-roaming deer, a shrine built over the water, a cable car and wild monkeys. Check the tide table — the floating torii at high tide and walking out to it at low tide are different days, both good." },
          { q: "Can children feed the deer on Miyajima?", a: "Feeding is discouraged there, unlike Nara. The result is that Miyajima's deer are calmer and less pushy, which suits smaller children." },
          { q: "How long do we need in Hiroshima with kids?", a: "**Two days**: one for Miyajima and one for the city, with the Peace Park in the morning and something lighter afterwards. A third day suits Kure's naval museums or the Shimanami Kaido." },
          { q: "What should we eat?", a: "**Hiroshima-style okonomiyaki** — layered rather than mixed, with noodles, cooked on a hotplate in front of you. Okonomimura, a building of stacked okonomiyaki counters, works well with children." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is the Peace Memorial Museum suitable for children?", acceptedAnswer: { "@type": "Answer", text: "The **main building is deliberately graphic** — personal effects, injury photographs, accounts of children's deaths — and many parents find it too much for under-tens. The **East Building** covers the history and context with far less graphic material and is a reasonable place to start." } },
            { "@type": "Question", name: "Is the Peace Memorial Park itself upsetting?", acceptedAnswer: { "@type": "Answer", text: "No. It is a large open riverside park with monuments in it, and children are comfortable there. The A-Bomb Dome reads as a ruin across the water." } },
            { "@type": "Question", name: "How should I explain Hiroshima to a child?", acceptedAnswer: { "@type": "Answer", text: "Briefly and in advance, rather than in front of an exhibit. The **Children's Peace Monument** and Sadako Sasaki's story give younger children a way into it that numbers do not, and many families fold paper cranes before the trip to bring." } },
            { "@type": "Question", name: "What is the best thing in Hiroshima for children?", acceptedAnswer: { "@type": "Answer", text: "**Miyajima.** A ferry crossing, free-roaming deer, a shrine built over the water, a cable car and wild monkeys. Check the tide table — the floating torii at high tide and walking out to it at low tide are different days, both good." } },
            { "@type": "Question", name: "Can children feed the deer on Miyajima?", acceptedAnswer: { "@type": "Answer", text: "Feeding is discouraged there, unlike Nara. The result is that Miyajima's deer are calmer and less pushy, which suits smaller children." } },
            { "@type": "Question", name: "How long do we need in Hiroshima with kids?", acceptedAnswer: { "@type": "Answer", text: "**Two days**: one for Miyajima and one for the city, with the Peace Park in the morning and something lighter afterwards. A third day suits Kure's naval museums or the Shimanami Kaido." } },
            { "@type": "Question", name: "What should we eat?", acceptedAnswer: { "@type": "Answer", text: "**Hiroshima-style okonomiyaki** — layered rather than mixed, with noodles, cooked on a hotplate in front of you. Okonomimura, a building of stacked okonomiyaki counters, works well with children." } },
          ],
        },
        heroImage: X_KURE.image,
      };
    case "where-to-stay-in-hiroshima":
      return {
        title: "Where to Stay in Hiroshima: The Station, the Centre, or Miyajima",
        seoTitle: "Where to Stay in Hiroshima (2026)",
        description: "Hiroshima is small enough that the choice is easy — except for one question most guides skip, which is whether to sleep on Miyajima instead.",
        fastFacts: [
          { icon: "MapPin", label: "Best all-round", value: "Hatchobori and the central arcades" },
          { icon: "Train", label: "Best for onward travel", value: "Hiroshima Station" },
          { icon: "Star", label: "The overlooked option", value: "One night on Miyajima" },
          { icon: "Clock", label: "Time needed", value: "Two nights covers city and island" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "Hiroshima is a compact, low-rise city with a tram network, and almost everywhere a visitor wants is within twenty minutes of everywhere else. That makes this a much easier decision than in Tokyo or Kyoto.\n\n**Three sensible options:**\n\n| Where | What it gets you | Trade-off |\n|---|---|---|\n| **Hatchobori / Kamiyacho** | The centre, walking distance to the Peace Park | Nothing much |\n| **Hiroshima Station** | Shinkansen, JR to Miyajimaguchi, coach departures | Twenty minutes from the Peace Park |\n| **Miyajima** | The island after the day-trippers leave | Cut off from the city in the evening |\n\nFor a single night, stay in the centre around **Hatchobori**, which is where the covered shopping arcades, the okonomiyaki and the trams converge, and which is a fifteen-minute walk or a short tram ride from the Peace Memorial Park.\n\nFor two nights, the genuinely interesting question is whether one of them should be on **Miyajima** — and for a lot of travellers the answer is yes.",
            tourCard: X_KURE,
          },
          {
            title: "The Miyajima Argument",
            icon: "Star",
            content: "This is the recommendation most guides do not make, and it is the one worth thinking about.\n\nMiyajima receives an enormous number of day visitors, and essentially all of them are on a ferry back to the mainland by early evening. **After about six o'clock the island empties**, and what is left is a small village, a shrine built over the water, a floodlit torii gate and several hundred deer, with almost nobody there.\n\nThe practical consequences are specific. **The floating torii is lit at night** and you can stand in front of it alone. **Itsukushima Shrine at dawn**, with the tide in, is the image everyone comes for and nobody sees. And the **Mount Misen** ropeway is at its best first thing, before the queues.\n\nThe cost is that you are on an island. Ferries run until reasonably late but not all night, restaurants are limited and close early, and there is no nightlife whatsoever. Accommodation is mostly ryokan and mostly expensive, because the island knows what it has.\n\n**Who should do it:** anyone staying two nights or more; couples; photographers; anyone who has already decided Miyajima is the part of the trip they care about.\n\n**Who should not:** anyone on a single night, anyone who wants dinner options, and anyone who would rather see the Peace Park properly than the island twice.\n\nIf you are only coming for the day, our [Miyajima and Hiroshima day trip from Kyoto](/japan/hiroshima/miyajima-bullet-full-day-tour) covers both with the ferry and shrine admission included.",
          },
          {
            title: "The City: Centre or Station",
            icon: "Train",
            content: "**Hatchobori and Kamiyacho** form the commercial centre. The Hondori arcade runs west from here towards the Peace Park, covered for its whole length, and it is where the department stores, the okonomiyaki floors and most of the eating are. Trams run through it in every direction.\n\nStaying here means the Peace Memorial Park is a walk rather than a journey, which matters — the park is best early in the morning and being able to step out into it at eight is the single strongest argument for the centre.\n\n**Hiroshima Station** is on the east side, about twenty minutes from the Peace Park by tram. It is the Shinkansen stop, the JR line to Miyajimaguchi for the ferry, and where the coach day tours depart from — including our [Kure naval history walk](/japan/hiroshima/kure-naval-history-walk-yamato-museum-submarine) and the [morning hike above the city](/japan/hiroshima/hiroshima-futaba-morning-hike-open-air-tea-ceremony).\n\nThe station area has been substantially redeveloped and now has decent hotels and a good food floor, so it is no longer the poor relation it once was. Stay here if you are arriving late, leaving early, or doing several day trips.\n\n**A tram note:** Hiroshima kept its tram network when most Japanese cities scrapped theirs, and it is the practical way around the centre. It is slower than a subway and considerably more pleasant.",
          },
          {
            title: "How Long, and What Else",
            icon: "Calendar",
            content: "**One night** is enough to see the Peace Memorial Park, the museum and the A-Bomb Dome properly, with an evening for okonomiyaki. It is not enough to add Miyajima without rushing both.\n\n**Two nights** is the right number: one day for the city, one for the island. If you split them as a night in the city and a night on Miyajima, you get the island at both ends of the day.\n\n**Three nights** opens up **Kure**, thirty minutes east, with its naval museums and the submarine you can walk inside, or the **Shimanami Kaido** cycling route across the islands to Shikoku — one of the best cycling routes in Japan, and a full day even in the shortest version.\n\n**Onomichi**, at the far end of that route, is a hillside port town increasingly worth a night of its own.\n\n**Getting here.** Hiroshima is about ninety minutes from Osaka and under two hours from Kyoto on the Shinkansen, which is why the day trip from Kansai is so common. It is roughly four hours from Tokyo — long enough that an overnight makes considerably more sense than a day trip, whatever the tours suggest.\n\n**Prices** are lower than Kyoto and Osaka across the board, except on Miyajima.",
          },
          {
            title: "Practical Notes",
            icon: "Info",
            content: "**Book Miyajima ryokan well ahead.** The island has limited accommodation and it fills in autumn and around the tide tables that put the torii at its best.\n\n**Check the tide.** This affects the island more than where you sleep, but it changes the visit completely: high tide floats the torii, low tide lets you walk out to it across the sand. Both are worth seeing and they are different experiences. Tide tables are published well ahead.\n\n**Okonomiyaki is layered here**, not mixed as in Osaka — batter, then a mountain of cabbage, then noodles, then egg, assembled in order on a hotplate. Okonomimura, a building of stacked okonomiyaki counters, is the concentrated version and is a short walk from Hatchobori.\n\n**The Peace Park in the morning.** Whatever you decide about where to sleep, do the park early. It is quieter, cooler, and the visit is heavy enough that having the rest of the day afterwards matters. See our [guide to visiting with children](/japan/hiroshima/hiroshima-with-children) if that applies.\n\n**Luggage.** Hiroshima Station has coin lockers but they fill; hotel-to-hotel forwarding works here as everywhere in Japan and is the better answer if you are moving on to Miyajima for a night.",
          },
        ],
        faqs: [
          { q: "Where is the best place to stay in Hiroshima?", a: "**Hatchobori or Kamiyacho** in the centre — the covered arcades, the trams and the okonomiyaki are there, and the Peace Memorial Park is a fifteen-minute walk." },
          { q: "Should I stay on Miyajima?", a: "If you have two nights, seriously consider it. **The island empties after about six**, leaving the floodlit torii, the shrine at dawn and the deer with almost nobody there. The cost is limited restaurants and no nightlife." },
          { q: "Is it worth staying near Hiroshima Station?", a: "Yes if you are arriving late, leaving early or doing day trips — it is the Shinkansen stop, the JR line to the Miyajima ferry, and where coach tours depart. It is twenty minutes from the Peace Park by tram." },
          { q: "How many nights do I need in Hiroshima?", a: "**Two** — one for the city, one for Miyajima. One night covers the Peace Park properly but not both. Three opens up Kure or the Shimanami Kaido cycling route." },
          { q: "Is Hiroshima a day trip from Kyoto or Osaka?", a: "It can be — about ninety minutes from Osaka and under two hours from Kyoto by Shinkansen — and many people do it that way. From Tokyo it is around four hours each way, where an overnight makes far more sense." },
          { q: "Does the tide matter?", a: "Yes, on Miyajima. **High tide floats the torii; low tide lets you walk out to it.** Both are worth seeing and they are different days. Tide tables are published well in advance." },
          { q: "Is Hiroshima expensive?", a: "No — it is cheaper than Kyoto and Osaka across the board. The exception is Miyajima, where accommodation is limited and priced accordingly." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Where is the best place to stay in Hiroshima?", acceptedAnswer: { "@type": "Answer", text: "**Hatchobori or Kamiyacho** in the centre — the covered arcades, the trams and the okonomiyaki are there, and the Peace Memorial Park is a fifteen-minute walk." } },
            { "@type": "Question", name: "Should I stay on Miyajima?", acceptedAnswer: { "@type": "Answer", text: "If you have two nights, seriously consider it. **The island empties after about six**, leaving the floodlit torii, the shrine at dawn and the deer with almost nobody there. The cost is limited restaurants and no nightlife." } },
            { "@type": "Question", name: "Is it worth staying near Hiroshima Station?", acceptedAnswer: { "@type": "Answer", text: "Yes if you are arriving late, leaving early or doing day trips — it is the Shinkansen stop, the JR line to the Miyajima ferry, and where coach tours depart. It is twenty minutes from the Peace Park by tram." } },
            { "@type": "Question", name: "How many nights do I need in Hiroshima?", acceptedAnswer: { "@type": "Answer", text: "**Two** — one for the city, one for Miyajima. One night covers the Peace Park properly but not both. Three opens up Kure or the Shimanami Kaido cycling route." } },
            { "@type": "Question", name: "Is Hiroshima a day trip from Kyoto or Osaka?", acceptedAnswer: { "@type": "Answer", text: "It can be — about ninety minutes from Osaka and under two hours from Kyoto by Shinkansen — and many people do it that way. From Tokyo it is around four hours each way, where an overnight makes far more sense." } },
            { "@type": "Question", name: "Does the tide matter?", acceptedAnswer: { "@type": "Answer", text: "Yes, on Miyajima. **High tide floats the torii; low tide lets you walk out to it.** Both are worth seeing and they are different days. Tide tables are published well in advance." } },
            { "@type": "Question", name: "Is Hiroshima expensive?", acceptedAnswer: { "@type": "Answer", text: "No — it is cheaper than Kyoto and Osaka across the board. The exception is Miyajima, where accommodation is limited and priced accordingly." } },
          ],
        },
        heroImage: X_KURE.image,
      };
    case 'is-calligraphy-workshop-worth-it-hiroshima':
      return {
        title: "Is the Calligraphy Workshop Worth It in Hiroshima?",
        description: "An honest look at Hiroshima's hands-on Japanese calligraphy workshop, creating your own kanji art souvenir.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-calligraphy-create-your-own-kanji-art-and-souvenir-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This workshop teaches traditional Japanese calligraphy (shodo), letting you create and take home your own kanji art — a relaxed, low-key cultural activity distinct from Hiroshima's history-focused sightseeing at the Peace Memorial Park.",
            tourCard: { slug: "hiroshima-calligraphy-create-your-own-kanji-art-and-souvenir-by-local-operator", title: "Hiroshima Calligraphy: Create Your Own Kanji Art and Souvenir by Local Operator", description: "A hands-on Japanese calligraphy workshop creating your own kanji art souvenir.", price: "From $107", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-calligraphy-create-your-own-kanji-art-and-souvenir-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good gentler activity to pair with the emotionally heavy Peace Memorial Park visit, offering a change of pace later the same day." },
        ],
        faqs: [
          { q: "Is the calligraphy workshop worth it in Hiroshima?", a: "Yes, for a relaxed hands-on cultural activity with a genuine take-home souvenir." },
        ],
      };

    case 'is-saijo-sake-tasting-worth-it-hiroshima':
      return {
        title: "Is the Saijo Sake Tasting Tour Worth It in Hiroshima?",
        description: "An honest look at the guided Saijo sake tasting tour at 7 breweries, a genuine sake-town experience distinct from Hiroshima's Peace Memorial Park and Miyajima sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/guided-saijo-sake-tasting-tour-at-7-breweries-in-hiroshima/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Saijo is one of Japan's premier sake-brewing towns, and this guided tour visits seven breweries for tastings, a genuinely focused food-and-drink activity distinct from Hiroshima's history-heavy sightseeing at the Peace Memorial Park and Miyajima.",
            tourCard: { slug: "guided-saijo-sake-tasting-tour-at-7-breweries-in-hiroshima", title: "Guided Saijo Sake Tasting Tour at 7 Breweries", description: "A guided sake tasting tour at seven breweries in Saijo.", price: "From $165", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/guided-saijo-sake-tasting-tour-at-7-breweries-in-hiroshima/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pace yourself across seven breweries — small tastings add up, so eat something beforehand." },
        ],
        faqs: [
          { q: "Is the Saijo sake tasting tour worth it in Hiroshima?", a: "Yes, for genuine sake culture at one of Japan's premier brewing towns, a change of pace from Hiroshima's history sites." },
        ],
      };

    case 'is-mitaki-temple-waterfall-walk-worth-it-hiroshima':
      return {
        title: "Is the Hidden Mitaki Temple and Waterfall Walk Worth It in Hiroshima?",
        description: "An honest look at Hiroshima's hidden Mitaki Temple and waterfall walk, a quiet nature-and-temple escape distinct from the city's Peace Memorial Park and Miyajima circuit.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hidden-mitaki-temple-and-waterfall-walk-in-hiroshima/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mitaki Temple sits in a forested valley with three small waterfalls, a genuinely quiet, lesser-known escape that most visitors skip in favor of the Peace Memorial Park and Miyajima — worth it for travelers wanting a calmer, nature-focused break.",
            tourCard: { slug: "hidden-mitaki-temple-and-waterfall-walk-in-hiroshima", title: "Hidden Mitaki Temple and Waterfall Walk", description: "A guided walk through Mitaki Temple's forested valley and waterfalls.", price: "From $310", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hidden-mitaki-temple-and-waterfall-walk-in-hiroshima/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Good as a calmer counterbalance to the emotionally heavy Peace Memorial Park, if scheduled on a different day or later the same day." },
        ],
        faqs: [
          { q: "Is the Mitaki Temple and waterfall walk worth it in Hiroshima?", a: "Yes, for a quiet, lesser-known nature escape, a good counterbalance to the city's heavier history sites." },
        ],
      };

    case "is-hiroshima-miyajima-day-tour-worth-it-hiroshima":
      return {
        title: "Is the Hiroshima & Miyajima 1-Day Tour with Lunch Worth It?",
        description: "An honest look at the combined Hiroshima and Miyajima day tour with lunch included.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-and-miyajima-1-day-tour-with-lunch/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing Hiroshima's Peace Memorial Park with Miyajima's floating torii gate in one guided day, with lunch included, is a genuinely efficient way to cover both of the area's must-see sites without arranging separate transport and timing yourself.",
            tourCard: { slug: "hiroshima-and-miyajima-1-day-tour-with-lunch", title: "Hiroshima & Miyajima 1-Day Tour with Lunch", description: "A combined day tour of Hiroshima and Miyajima with lunch included.", price: "From $148", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-and-miyajima-1-day-tour-with-lunch/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "It's a genuinely full day covering two separate destinations, so expect significant time on transport between the two.",
          },
        ],
        faqs: [
          { q: "Is the Hiroshima and Miyajima day tour worth it?", a: "Yes, it efficiently covers both must-see sites in one guided day without arranging separate transport yourself." },
        ],
      };

    case "is-atomic-bomb-story-tour-worth-it-hiroshima":
      return {
        title: "Is the Hiroshima Atomic Bomb Story Half-Day Tour Worth It?",
        description: "An honest look at the half-day group tour covering the story of the atomic bombing of Hiroshima.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-atomic-bomb-story-half-day-group-tour-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A guide walking you through the historical narrative of the atomic bombing adds real context to Peace Memorial Park's sites that you might miss reading plaques alone, and at a modest price it's an accessible way to engage with this difficult history.",
            tourCard: { slug: "hiroshima-atomic-bomb-story-half-day-group-tour-by-local-operator", title: "Hiroshima Atomic Bomb Story Half-Day Group Tour", description: "A half-day group tour covering the history of the atomic bombing of Hiroshima.", price: "From $33", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-atomic-bomb-story-half-day-group-tour-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Approach this with emotional readiness — it covers genuinely heavy historical material, not a casual sightseeing pace.",
          },
        ],
        faqs: [
          { q: "Is the Hiroshima atomic bomb story tour worth it?", a: "Yes, a guide's historical context adds real depth to Peace Memorial Park's sites beyond reading plaques alone." },
        ],
      };

    case "is-koto-concert-worth-it-hiroshima":
      return {
        title: "Is the Koto Concert Near the Atomic Bomb Dome Worth It?",
        description: "An honest look at the koto concert near the Atomic Bomb Dome in Hiroshima, a traditional Japanese music performance.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/echoes-of-peace-a-soul-stirring-koto-concert-in-hiroshima-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hearing a traditional koto performance near the Atomic Bomb Dome adds a genuinely moving cultural and emotional dimension to a Peace Park visit, and at just 30 minutes it's an easy, affordable addition to the day.",
            tourCard: { slug: "echoes-of-peace-a-soul-stirring-koto-concert-in-hiroshima-by-local-operator", title: "Echoes of Peace: Koto Concert in Hiroshima", description: "A traditional koto music concert near the Atomic Bomb Dome in Hiroshima.", price: "From $64", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/echoes-of-peace-a-soul-stirring-koto-concert-in-hiroshima-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good way to pause and reflect after visiting the Peace Memorial Museum, rather than moving straight on to the next sightseeing stop.",
          },
        ],
        faqs: [
          { q: "Is the koto concert near the Atomic Bomb Dome worth it?", a: "Yes, it adds a genuinely moving cultural dimension to a Peace Park visit, for an easy, affordable 30 minutes." },
        ],
      };

    case "is-okonomiyaki-hopping-tour-worth-it-hiroshima":
      return {
        title: "Is the Okonomiyaki Hopping Tour Worth It in Hiroshima?",
        description: "An honest look at the okonomiyaki hopping tour comparing two local styles of Hiroshima's signature savory pancake.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/okonomiyaki-hopping-tour-compare-2-local-styles-in-hiroshima/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Comparing two different local okonomiyaki shops in one guided outing lets you taste real variation in Hiroshima's signature dish, which layers noodles into the pancake unlike the Osaka-style version, a genuine must for any visiting food lover.",
            tourCard: { slug: "okonomiyaki-hopping-tour-compare-2-local-styles-in-hiroshima", title: "Okonomiyaki Hopping Tour: Compare 2 Local Styles", description: "A guided okonomiyaki hopping tour comparing two local Hiroshima shops.", price: "From $145", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/okonomiyaki-hopping-tour-compare-2-local-styles-in-hiroshima/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come hungry but not full — you're sampling at two separate shops, and okonomiyaki portions are genuinely filling.",
          },
        ],
        faqs: [
          { q: "Is the okonomiyaki hopping tour worth it in Hiroshima?", a: "Yes, comparing two shops in one outing lets you taste real variation in the city's signature noodle-layered dish." },
        ],
      };

    case "is-samurai-experience-worth-it-hiroshima":
      return {
        title: "Is the Samurai Experience Worth It in Hiroshima?",
        description: "An honest look at the short samurai experience in Hiroshima.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/samurai-experience-short-plan-in-hiroshima/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a quick, costume-and-basics samurai session rather than a deep historical lesson, worth it for travelers wanting a fun, photogenic activity that's a genuine change of pace from the city's heavier Peace Park sightseeing.",
            tourCard: { slug: "samurai-experience-short-plan-in-hiroshima", title: "Samurai Experience Short Plan in Hiroshima", description: "A short samurai costume and basics experience in Hiroshima.", price: "From $25", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-experience-short-plan-in-hiroshima/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book this on the lighter half of your itinerary, as a palate-cleanser activity rather than pairing it right after the Peace Memorial Park.",
          },
        ],
        faqs: [
          { q: "Is the samurai experience worth it in Hiroshima?", a: "Yes, as a fun, quick activity and a genuine change of pace, though it's a short costume session rather than an in-depth history lesson." },
        ],
      };

    case "is-kakejiku-scroll-making-worth-it-hiroshima":
      return {
        title: "Is the Japanese Kakejiku Hanging Scroll Making Experience Worth It in Hiroshima?",
        description: "An honest look at the Japanese Kakejiku hanging scroll making experience in Hiroshima.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/japanesekakejiku-hangingscroll-makingexperience-in-hiroshima/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kakejiku are traditional hanging scrolls used in Japanese homes and tea ceremonies, and this workshop teaches the genuine craft behind making one, worth it for travelers interested in a quieter, more niche traditional art form than the usual calligraphy or origami workshop.",
            tourCard: { slug: "japanesekakejiku-hangingscroll-makingexperience-in-hiroshima", title: "Japanese Kakejiku (Hanging Scroll) Making Experience", description: "A hands-on Japanese kakejiku hanging scroll making workshop.", price: "From $33", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/japanesekakejiku-hangingscroll-makingexperience-in-hiroshima/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Your finished scroll makes a genuinely distinctive souvenir — pack it flat or in a tube if you can, to avoid creasing it on the way home.",
          },
        ],
        faqs: [
          { q: "Is the Japanese Kakejiku hanging scroll making experience worth it in Hiroshima?", a: "Yes, for a quieter, more niche traditional craft experience than the usual calligraphy or origami workshop." },
        ],
      };

    case "is-citrus-tasting-challenge-worth-it-hiroshima":
      return {
        title: "Is the Citrus Tasting and Discovery Challenge Worth It in Hiroshima?",
        description: "An honest look at the citrus tasting and discovery challenge in Hiroshima.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/citrus-tasting-and-discovery-challenge-in-hiroshima/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Setouchi region around Hiroshima is one of Japan's major citrus-growing areas, and this short tasting challenge introduces several local citrus varieties most visitors never knowingly try, worth it as a quick, novel stop rather than a full activity in itself.",
            tourCard: { slug: "citrus-tasting-and-discovery-challenge-in-hiroshima", title: "Citrus Tasting and Discovery Challenge in Hiroshima", description: "A short tasting challenge featuring local Setouchi citrus varieties.", price: "From $48", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/citrus-tasting-and-discovery-challenge-in-hiroshima/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Combine it with another short activity nearby since this one runs just 30 minutes on its own.",
          },
        ],
        faqs: [
          { q: "Is the citrus tasting and discovery challenge worth it in Hiroshima?", a: "Yes, as a quick, novel introduction to the Setouchi region's citrus varieties, best paired with another nearby activity." },
        ],
      };

    case "is-anime-singing-lesson-worth-it-hiroshima":
      return {
        title: "Is the Anime Singing Lesson with Cosplay Video Worth It in Hiroshima?",
        description: "An honest look at the anime singing lesson with cosplay video experience in Hiroshima.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/anime-singing-lesson-with-cosplay-video-in-hiroshima/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A genuinely different, pop-culture-focused activity that pairs singing coaching with a cosplay video you take home, worth it specifically for travelers who are anime fans looking for something playful rather than another history or craft stop.",
            tourCard: { slug: "anime-singing-lesson-with-cosplay-video-in-hiroshima", title: "Anime Singing Lesson with Cosplay Video in Hiroshima", description: "A singing lesson with cosplay video experience themed around anime.", price: "From $65", duration: "80 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/anime-singing-lesson-with-cosplay-video-in-hiroshima/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask in advance about costume options if you want a specific character or style for your video.",
          },
        ],
        faqs: [
          { q: "Is the anime singing lesson with cosplay video worth it in Hiroshima?", a: "Yes, specifically for anime fans wanting a playful, different activity from the city's history and craft options." },
        ],
      };

        case "best-miyajima-tour-hiroshima":
            return {
        title: "Which Is the Best Miyajima Tour from Hiroshima?",
        seoTitle: "Best Miyajima Tour Hiroshima 2026: 4 Real Options",
        description: "A budget walking tour, a half-day small-group island tour, a 2-UNESCO-sites combo with the Peace Park, or a private rickshaw ride: an honest comparison of Miyajima tours from Hiroshima.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830522/asiabylocals/tours/hiroshima-miyajima-sacred-island-walk-floating-torii-shrines-hidden-corners/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Miyajima experience is a budget walking tour covering the island's famous floating torii gate, Itsukushima Shrine, and hidden corners, since the island itself and its iconic gate are the main draw and a short guided walk covers it well without a long commitment.",
            tourCard: { slug: "miyajima-walking-tour", title: "Miyajima Sacred Island Walk: Floating Torii, Shrines & Hidden Corners", description: "A budget walking tour of Miyajima's floating torii gate and shrines.", price: "From $38", duration: "2 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830522/asiabylocals/tours/hiroshima-miyajima-sacred-island-walk-floating-torii-shrines-hidden-corners/img0.jpg" },
          },
          {
            title: "If you want more time on the island",
            content: "A half-day small-group tour extends beyond the core shrine area, worth it for travelers who want to explore more of the island, including its hiking trails or deer-filled streets, at a relaxed pace.",
            tourCard: { slug: "miyajima-half-day-tour", title: "Miyajima Half-Day Small-Group Island Tour from Hiroshima", description: "A half-day small-group tour of Miyajima Island.", price: "From $78", duration: "4 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830551/asiabylocals/tours/hiroshima-miyajima-half-day-small-group-island-tour-from-hiroshima/img0.jpg" },
          },
          {
            title: "If you want both UNESCO sites in one day",
            content: "This version pairs Miyajima with Hiroshima's Peace Memorial Park, combining the two UNESCO World Heritage Sites into a single efficient day, worth it for travelers who want to cover both of the region's defining sights without a second trip.",
            tourCard: { slug: "hiroshima-and-miyajima-2-unesco-sites-1-day-small-group-tour-by-local-operator", title: "Hiroshima and Miyajima: 2 UNESCO Sites 1-Day Small Group Tour", description: "A 1-day tour combining Hiroshima's Peace Memorial Park and Miyajima.", price: "From $111", duration: "6.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hiroshima-and-miyajima-2-unesco-sites-1-day-small-group-tour-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want to ride rather than walk",
            content: "A private rickshaw ride to Itsukushima Shrine gives a more relaxed, scenic way to cover the island, worth it for travelers who want something more memorable and comfortable than walking, with a driver who can point things out along the way.",
            tourCard: { slug: "miyajima-private-tour", title: "Miyajima by Rickshaw: Private Ride to Itsukushima Shrine", description: "A private rickshaw ride to Itsukushima Shrine on Miyajima.", price: "From $115", duration: "45 minutes to 3 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787830541/asiabylocals/tours/hiroshima-miyajima-by-rickshaw-private-ride-to-itsukushima-shrine/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Check tide times before visiting, the floating torii gate is only genuinely surrounded by water at high tide; at low tide you can walk right up to its base, a completely different but equally worthwhile experience. The island's deer are generally gentler than Nara's but still wild, so don't feed them human food."
          }
        ],
        faqs: [
          { q: "What is the best Miyajima tour from Hiroshima?", a: "A budget walking tour suits most visitors, covering the floating torii gate and Itsukushima Shrine without a long time commitment." },
          { q: "When is the best time to see the floating torii gate?", a: "Check tide times, since the gate appears to float at high tide, while at low tide you can walk up to its base, both genuinely worthwhile but different experiences." },
          { q: "Can Miyajima and Hiroshima's Peace Park be visited in one day?", a: "Yes, several tours combine both UNESCO sites into a single efficient day trip." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Miyajima tour from Hiroshima?", "acceptedAnswer": { "@type": "Answer", "text": "A budget walking tour suits most visitors." } },
            { "@type": "Question", "name": "When is the best time to see the floating torii gate?", "acceptedAnswer": { "@type": "Answer", "text": "Check tide times, since the gate floats at high tide and can be approached on foot at low tide." } }
          ]
        },
      };

    default:
            return null;
    }
}
