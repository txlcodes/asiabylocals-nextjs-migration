// Tokyo authority pages (2026-08). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getJapanInfoContent() -> getCityInfoContent().
//
// Every price, date and rule here was verified against a primary source in
// August 2026. Two traps worth knowing if you edit this file:
//   - Tokyo Skytree scrapped weekday/holiday and advance/same-day pricing on
//     2026-04-01 and went to per-day variable pricing. Most third-party guides
//     still publish the dead table.
//   - The Hachiko statue did NOT move in 2023. Its last move was May 1989.
import type { CityInfoData } from './cityInfoContent';

const IMG = {
    walking: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786740171/asiabylocals/tours/tokyo-private-walking-tour-local-guide/hq_tour_img_1.jpg",
    ebike: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786740232/asiabylocals/tours/tokyo-ebike-city-highlights-3-hours/hq_tour_img_1.jpg",
    kart: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786740222/asiabylocals/tours/tokyo-go-kart-shibuya-crossing-photo-stop/hq_tour_img_1.png",
    neon: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786740190/asiabylocals/tours/tokyo-shibuya-neon-night-photo-walk/hq_tour_img_1.jpg",
    yanaka: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786740245/asiabylocals/tours/tokyo-ebike-hidden-neighbourhoods-3-hours/hq_tour_img_1.jpg",
    food: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787169079/asiabylocals/tours/togoshi-ginza-hidden-food-tour/hq_tour_img_1.jpg",
    kartEast: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786740200/asiabylocals/tours/tokyo-go-kart-asakusa-skytree-akihabara/hq_tour_img_1.png",
    fullDay: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787169023/asiabylocals/tours/tokyo-full-day-city-tour-with-local/hq_tour_img_1.jpg",
    ghost: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787169054/asiabylocals/tours/tokyo-ghost-tour-japanese-folklore/hq_tour_img_1.jpg",
    nightCar: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787169043/asiabylocals/tours/tokyo-yokohama-private-night-tour/hq_tour_img_1.jpg",
    snowMonkey: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787169014/asiabylocals/tours/nagano-zenkoji-snow-monkeys-day-trip/hq_tour_img_1.jpg",
};

const CARD = {
    walking: { slug: "shibuya-crossing-walking-tour", title: "Tokyo Your Way: Private Walking Day with a Local Guide", description: "Six hours with no fixed route — the day is built around what you actually want to see.", price: "From $85", duration: "6 hours", image: IMG.walking },
    halfDay: { slug: "meiji-shrine-half-day-tour", title: "Your Tokyo, Your Route: Private Half-Day", description: "Four hours covering Meiji Shrine, Shibuya and either Asakusa or Nakano Broadway.", price: "From $50", duration: "4 hours", image: IMG.walking },
    ebike: { slug: "imperial-palace-bike-tour", title: "Central Tokyo by E-Bike", description: "Imperial Palace moat, Nihonbashi, Ginza and Tsukiji — four times the ground a walking tour covers.", price: "From $63", duration: "3 hours", image: IMG.ebike },
    yanaka: { slug: "yanaka-backstreets-bike-tour", title: "Tokyo Backstreets by E-Bike: Yanaka", description: "The shitamachi lanes that survived both 1923 and the firebombing.", price: "From $63", duration: "3 hours", image: IMG.yanaka },
    kart: { slug: "shibuya-crossing-crossing-photography-tour", title: "Shibuya Crossing Go-Kart Ride with Photo Stops", description: "Street-legal kart through the scramble itself, costume and photos included.", price: "From $79", duration: "1 hour", image: IMG.kart },
    kartEast: { slug: "tokyo-skytree-spiritual-tour", title: "Asakusa to Akihabara Go-Kart Run", description: "Old Tokyo, the Sumida under Skytree, then Electric Town — the quieter east-side route.", price: "From $81", duration: "70 minutes", image: IMG.kartEast },
    neon: { slug: "shibuya-crossing-photography-tour", title: "Shibuya After Dark: Private Neon Photo Walk", description: "A local photographer shoots you through the crossing and the lantern-lit back alleys.", price: "From $116", duration: "1 hour", image: IMG.neon },
    nightBike: { slug: "tokyo-tower-bike-tour", title: "Tokyo After Dark by Bike", description: "Omotesando and Roppongi to a floodlit Tokyo Tower, finishing in Aoyama Cemetery's silence.", price: "From $48", duration: "2 hours", image: IMG.ebike },
    fullDay: { slug: "senso-ji-temple-guided-tour", title: "Tokyo in a Day: Asakusa, Yanaka, the Palace and Harajuku", description: "Six hours across the old east side and the modern west with a local guide.", price: "From $151", duration: "6 hours", image: IMG.fullDay },
    ghost: { slug: "tokyo-backstreets-walking-tour", title: "Tokyo Ghost Walk: Yokai and City Folklore", description: "Vengeful spirits, yokai and the backstreets they are said to haunt.", price: "From $96", duration: "2 hours", image: IMG.ghost },
    nightCar: { slug: "rainbow-bridge-evening-tour", title: "Tokyo by Night: Private Car Tour with Hotel Pickup", description: "Rainbow Bridge, the bayfront and the skyline, without a single train change.", price: "From $188", duration: "4 hours", image: IMG.nightCar },
    snowMonkey: { slug: "jigokudani-monkey-park-full-day-tour", title: "Snow Monkeys and Zenko-ji: Private Nagano Day Trip", description: "Jigokudani's hot-spring macaques and Nagano's great temple, door to door.", price: "From $173", duration: "10 hours", image: IMG.snowMonkey },
    food: { slug: "togoshi-ginza-shotengai-food-tour", title: "Togoshi Ginza Food Walk", description: "Tokyo's longest shopping street — 1.3 km, 400 shops, no other tour groups.", price: "From $113", duration: "3 hours", image: IMG.food },
};


const TOUR_CARD_SUMO_SHINJUKU = {
    slug: 'tokyo-shinjuku-sumo-show-ring-challenge',
    title: "Sumo in Shinjuku: Live Bouts, Ring Challenge and Photos",
    description: 'Ninety minutes of professional sumo with the rituals explained in English.',
    price: 'From $92',
    duration: '1.5 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788724643/asiabylocals/tours/tokyo-shinjuku-sumo-show-ring-challenge/img0.jpg',
};
const TOUR_CARD_SUMO_STABLE = {
    slug: 'tokyo-sumo-morning-practice-training-stable',
    title: "Sumo Morning Practice at a Working Stable",
    description: 'Two hours inside a real heya during training, with a guide who explains it.',
    price: 'From $138',
    duration: '2 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788724719/asiabylocals/tours/tokyo-sumo-morning-practice-training-stable/img0.jpg',
};
const TOUR_CARD_SUMO_ASAKUSA = {
    slug: 'tokyo-asakusa-sumo-dinner-show-geisha-hot-pot',
    title: "Sumo, Geisha and Chanko Hot Pot in Asakusa",
    description: 'Dinner around a real dohyo, with a geisha dance and all-you-can-eat chanko.',
    price: 'From $123',
    duration: '2 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788726118/asiabylocals/tours/tokyo-asakusa-sumo-dinner-show-geisha-hot-pot/img0.jpg',
};


const TOUR_CARD_AKIHABARA = {
    slug: 'tokyo-akihabara-anime-manga-maid-cafe-tour',
    title: "Akihabara with an Anime Guide",
    description: 'Multi-floor manga stores, retro game shops and a maid cafe with a drink and photo.',
    price: 'From $46',
    duration: '3 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788726945/asiabylocals/tours/tokyo-akihabara-anime-manga-maid-cafe-tour/img0.jpg',
};
const TOUR_CARD_GAMEBOY = {
    slug: 'tokyo-akihabara-game-boy-modding-workshop',
    title: "Mod Your Own Game Boy in Akihabara",
    description: 'Fit a backlit IPS screen and a custom shell, and take the console home working.',
    price: 'From $399',
    duration: '2.5 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788727181/asiabylocals/tours/tokyo-akihabara-game-boy-modding-workshop/img0.jpg',
};


const TOUR_CARD_CAT = {
    slug: 'tokyo-gotokuji-cat-temple-and-cat-cafe-tour',
    title: "Gotokuji Cat Temple and Japan's Largest Cat Cafe",
    description: 'A thousand beckoning cats, the giant 3D billboard, and thirty minutes with real ones.',
    price: 'From $69',
    duration: '2.5 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788727053/asiabylocals/tours/tokyo-gotokuji-cat-temple-and-cat-cafe-tour/img0.jpg',
};
const TOUR_CARD_NINJA_TOKYO = {
    slug: 'tokyo-asakusa-samurai-ninja-museum-shuriken-throwing',
    title: "Samurai and Ninja Museum with Shuriken Throwing",
    description: 'An hour with real armour and weapons, ending with throwing ninja stars.',
    price: 'From $28',
    duration: '1 hour',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788726327/asiabylocals/tours/tokyo-asakusa-samurai-ninja-museum-shuriken-throwing/img0.jpg',
};


const TOUR_CARD_NIGHTWALK = {
    slug: 'tokyo-night-photo-tour-shibuya-sky-shinjuku',
    title: "Tokyo After Dark with a Photographer",
    description: 'Shibuya Sky at golden hour, then Kabukicho and the lantern alleys of Omoide Yokocho.',
    price: 'From $115',
    duration: '3 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788726560/asiabylocals/tours/tokyo-night-photo-tour-shibuya-sky-shinjuku/img0.jpg',
};
const TOUR_CARD_ASAKUSA_SUMO = {
    slug: 'tokyo-asakusa-sumo-dinner-show-geisha-hot-pot',
    title: "Sumo, Geisha and Chanko Hot Pot in Asakusa",
    description: 'Dinner around a real dohyo with a geisha dance and all-you-can-eat chanko.',
    price: 'From $123',
    duration: '2 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788726118/asiabylocals/tours/tokyo-asakusa-sumo-dinner-show-geisha-hot-pot/img0.jpg',
};


const TOUR_CARD_SENTO = {
    slug: 'tokyo-sento-bathhouse-experience-tattoo-friendly',
    title: "A Local Sento with a Guide, Tattoos Welcome",
    description: 'A same-gender guide goes into the bath with you and explains the etiquette as it happens.',
    price: 'From $76',
    duration: '1 hour',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788728015/asiabylocals/tours/tokyo-sento-bathhouse-experience-tattoo-friendly/img0.jpg',
};

export function getTokyoInfoContent(slug: string): CityInfoData | null {
    switch (slug) {

        case "best-time-to-visit-tokyo":
            return {
                title: "Best Time to Visit Tokyo: Month-by-Month Weather, Sakura & Crowd Guide (2026)",
                seoTitle: "Best Time to Visit Tokyo (2026 Guide)",
                description: "Tokyo's wettest month is October, not June. JMA climate normals month by month, the real 2026 cherry blossom dates, and the holiday weeks to avoid.",
                heroImage: IMG.walking,
                sections: [
                    {
                        title: "The Short Answer",
                        icon: "Star",
                        content: "**Late March to early April** and **late October to early December** are Tokyo's two best windows, and they are best for opposite reasons.\n\n**Spring** buys you cherry blossom and mild days — Tokyo's April normal is 19.4°C high, 9.8°C low. It also buys you the heaviest crowds of the year and the highest hotel rates.\n\n**Late autumn** is the quietly better deal. November averages a 16.7°C high with just **96.3 mm of rain and 64% humidity** — the driest, clearest stretch of the year — and the ginkgo and maple peak runs from late November into early December.\n\nThe months to think hard about are **July and August**, which are genuinely punishing now, and **September and October**, which most guides wrongly sell as \"dry autumn.\"\n\nEvery figure on this page comes from the Japan Meteorological Agency's 1991–2020 climate normals for Tokyo station 47662."
                    },
                    {
                        title: "Month-by-Month: The Actual Numbers",
                        icon: "Clock",
                        content: "JMA 1991–2020 normals for Tokyo. High and low are °C, rain in mm, humidity as a percentage.\n\n| Month | High | Low | Rain | Humidity |\n|---|---|---|---|---|\n| January | 9.8 | 1.2 | 59.7 | 51% |\n| February | 10.9 | 2.1 | 56.5 | 52% |\n| March | 14.2 | 5.0 | 116.0 | 57% |\n| April | 19.4 | 9.8 | 133.7 | 62% |\n| May | 23.6 | 14.6 | 139.7 | 68% |\n| June | 26.1 | 18.5 | 167.8 | 75% |\n| July | 29.9 | 22.4 | 156.2 | 76% |\n| August | 31.3 | 23.5 | 154.7 | 74% |\n| **September** | 27.5 | 20.3 | **224.9** | 75% |\n| **October** | 22.0 | 14.8 | **234.8** | 71% |\n| November | 16.7 | 8.8 | 96.3 | 64% |\n| December | 12.0 | 3.8 | 57.9 | 56% |\n\n**The number that surprises everyone: October is Tokyo's wettest month, and September is second.** Not June, not the rainy season. That rain is typhoon rain, and it arrives in heavy bursts rather than the steady drizzle of tsuyu. Most travel pages get this backwards.\n\nOne caveat if you cross-check elsewhere: Tokyo's thermometer moved from Otemachi to Kitanomaru Park in **December 2014**, and the new site runs about 0.9°C cooler in daily mean. JMA rebased the normals to the new site, so don't mix these figures with older 1981–2010 tables still floating around."
                    },
                    {
                        title: "Cherry Blossom: What Actually Happened in 2026",
                        icon: "Star",
                        image: IMG.neon,
                        content: "Tokyo's **long-term normal is 24 March for first bloom (kaika) and 31 March for full bloom (mankai)**. Pages still quoting 26 March and 3 April are using the retired 1981–2010 normals.\n\n**2026 was an early year: first bloom 19 March, full bloom 28 March** — five days ahead of normal. For context on how much this moves:\n\n| Year | First bloom | Full bloom |\n|---|---|---|\n| 2023 | 14 March | 22 March |\n| 2024 | 29 March | 4 April |\n| 2025 | 24 March | 30 March |\n| **2026** | **19 March** | **28 March** |\n\nThat is a **15-day spread in first-bloom dates across four years**, which is exactly why booking flights around sakura a year ahead is a gamble.\n\n**How the date is decided:** Tokyo's declaration hangs on specific Somei-Yoshino sample trees at **Yasukuni Shrine**. Kaika is called the first day **five or six blossoms** are open; mankai when about **80% of buds** are. On 18 March 2026 two blossoms had opened and JMA held off; the next day it counted 61 and declared.\n\n**Forecasts are good but late.** Japan Meteorological Corporation's first 2026 forecast, issued 18 December 2025, called 19 March for Tokyo and was exactly right. Weathernews moved between 18 and 22 March across five revisions. Expect accuracy within one to three days, but only from **early March**.\n\n**If you miss peak:** [Shinjuku Gyoen](/japan/tokyo) holds over 1,000 trees including early and late varieties, which stretches the usable window by a week either side of the Yasukuni date."
                    },
                    {
                        title: "The Rainy Season Is Not What You Think",
                        icon: "AlertTriangle",
                        content: "Kanto's tsuyu normally runs **around 7 June to around 19 July**. JMA always writes *around* — these are never sharp dates.\n\nBut here is the trap almost every English page falls into. **JMA announces tsuyu twice.** A preliminary call is made live during the season from forecasts; a **confirmed value is issued in early September** after reviewing what the weather actually did. In 2025 that revision moved the start **19 days earlier** (10 June → 22 May) and the end **20 days earlier** (18 July → 28 June), making 2025 the earliest tsuyu end since records began in 1951. Any page still saying \"the 2025 rainy season ended 18 July\" is quoting a dead number.\n\n**2026's preliminary dates are around 7 June to around 20 July**, and the confirmed values were not out at the time of writing. Tokyo recorded 299.0 mm across that period against a 253.0 mm normal.\n\nWhat tsuyu actually feels like: humidity in the mid-70s, grey skies, and rain that comes and goes rather than falling all day. Temples photograph beautifully in it, hydrangeas are at their peak, and hotel rates are noticeably softer. It is a genuinely underrated time to visit if you are not chasing blue sky."
                    },
                    {
                        title: "Summer: Be Honest With Yourself",
                        icon: "AlertTriangle",
                        content: "August normals are a **31.3°C high with 23.5°C nights and 74% humidity**, and July is barely gentler at 29.9°C. Those are the *normals* — recent summers have run hotter.\n\nThe part the numbers don't convey is the nights. A 23.5°C average low means the city never really cools, and walking days that would be pleasant in April become genuinely draining. If your itinerary is temples and neighbourhoods on foot, July and August will cut what you actually manage to see.\n\n**If you are locked into summer**, the workarounds are real: start at first light and stop by 11:00, move the afternoon indoors or underground, and put the walking back in after 18:00 when the city is at its best anyway. Evening activities — a [night bike ride](/japan/tokyo/tokyo-tower-bike-tour), a [neon photo walk](/japan/tokyo/shibuya-crossing-photography-tour) — are not a consolation prize in Tokyo summer, they are the correct plan."
                    },
                    {
                        title: "Typhoons: Real, But Usually a 24-Hour Problem",
                        icon: "AlertTriangle",
                        content: "JMA's 1991–2020 normals: **25.1 typhoons form per year, 11.7 approach Japan, 3.0 make landfall.** Formation peaks in **August** (5.7), but **landfall peaks in September** (1.0) — September storms are the likelier ones to actually hit.\n\nWatch the definitions before you panic. JMA counts an *approach* as passing within **300 km of any Japanese observatory nationwide**, which includes an Okinawa near-miss 1,500 km from Tokyo. *Landfall* excludes Okinawa entirely.\n\nTwo 2026 storms show the realistic range. **Typhoon Jangmi (3 June)** cancelled around 900 flights affecting some 90,000 passengers, halted shinkansen and metro services and triggered evacuation advisories — but most JR East lines were running again by 22:48 the same evening. **Typhoon No. 15 (11–12 August)** cancelled 64 flights and no shinkansen at all.\n\nThe honest framing: a typhoon usually costs you a **12 to 36 hour window**, not a trip. Build one flexible day into a September or October itinerary and you will almost certainly be fine."
                    },
                    {
                        title: "Autumn Colour: Late November into December",
                        icon: "Star",
                        image: IMG.yanaka,
                        content: "Tokyo's koyo runs **later than most visitors expect** — central Tokyo peaks **late November to early December**, weeks behind Kyoto and well behind the mountains.\n\nJMA's Tokyo specimen trees sit in **Kitanomaru Park**. Recent observations: ginkgo yellowing on 3 December 2024 and 22 November 2025; maple reddening 3 December 2024 and 23 November 2025. Those describe one tree each, which is not the same as a garden looking its best, but they anchor the timing.\n\n**Where to go:**\n\n| Spot | Typical peak | Why |\n|---|---|---|\n| Meiji Jingu Gaien ginkgo avenue | late Nov – early Dec | 146 trees over 300 m, grown from 1908 Shinjuku Gyoen seed |\n| Rikugien | late Nov – early Dec | Evening light-up, historically late Nov to early Dec |\n| Showa Kinen Park | ginkgo mid-Nov, maples to mid-Dec | Katarai avenue 98 trees, Canale 106 trees |\n| Mt Takao | mid-Nov – early Dec | Momiji festival, and an easy half-day from Shinjuku |\n| Koishikawa Korakuen, Shinjuku Gyoen | late Nov – early Dec | Central, and reachable between other plans |\n\nOne correction worth knowing: **the Jingu Gaien Ginkgo Festival has not run since 2019** — COVID, then the Gaien redevelopment. A light-up ran in late November 2025 instead. Don't plan around festival dates you find on older pages."
                    },
                    {
                        title: "The Weeks to Avoid — and One to Target",
                        icon: "Wallet",
                        content: "Three periods move domestic prices and fill trains. All dates below are from the Cabinet Office holiday register.\n\n**Golden Week.** 2026 was split — a lone Wednesday on 29 April, then a five-day run from 2 to 6 May (6 May was a substitute holiday because Constitution Day fell on a Sunday). **2027 is worse**: Shōwa Day falls Thursday 29 April, and anyone taking Friday 30 April off gets a **seven-day run to 5 May**. Expect that to be the peak congestion window of 2027.\n\n**Obon, 13–16 August.** Not a public holiday, but customary leave, and one of Japan's three great travel crushes. A Tokyo quirk worth knowing: **central Tokyo observes its own Bon on 15 July**, while the August travel chaos hits Tokyo as residents *leave* for ancestral hometowns. In 2027 Obon falls Friday to Monday with Mountain Day on Wednesday 11 August — a heavy 11–16 August period.\n\n**New Year, 1–3 January.** The one time attractions and shops close *despite* peak season. Meiji Shrine alone draws several million hatsumōde visitors across the three days.\n\n**And one to target: Silver Week, 19–23 September 2026.** Respect for the Aged Day on Monday 21st and the Autumnal Equinox on Wednesday 23rd sandwich Tuesday the 22nd, which becomes a citizens' holiday automatically. It is the **first true Silver Week since 2015** and the next is 2037. Domestic travel will be heavy — but if you want to see Japan on a genuine holiday, this is the rare one."
                    }
                ],
                faqs: [
                    { q: "What is the single best month to visit Tokyo?", a: "**November.** It has the lowest rainfall of the good-weather months (96.3 mm), comfortable 16.7°C days, 64% humidity, and autumn colour arriving late in the month — without spring's crowds or prices." },
                    { q: "When is cherry blossom season in Tokyo?", a: "The **normal is 24 March first bloom, 31 March full bloom**, but it swings widely — 14 March in 2023, 29 March in 2024, 19 March in 2026. Forecasts only become reliable in **early March**, so treat any date booked further ahead as a gamble." },
                    { q: "Is the rainy season a reason to avoid Tokyo?", a: "Not really. Tsuyu runs roughly **7 June to 19 July** with humid, grey, on-and-off rain rather than all-day downpours. Hotel rates soften, hydrangeas peak, and temples look their best wet. **September and October are the genuinely wetter months** — 224.9 mm and 234.8 mm against June's 167.8 mm." },
                    { q: "How bad is Tokyo in summer?", a: "August normals are **31.3°C days, 23.5°C nights, 74% humidity** — and the nights are the problem, because the city never cools. Walking itineraries suffer badly. If you must come in summer, front-load mornings, move afternoons indoors, and put the sightseeing back after 18:00." },
                    { q: "Will a typhoon ruin my trip?", a: "Unlikely. Japan sees about **3 landfalls a year**, peaking in September. A typhoon typically costs a **12–36 hour window** — 2026's Jangmi halted trains and cancelled ~900 flights but most lines ran again the same evening. Leave one flexible day in a September or October itinerary." },
                    { q: "When does Tokyo's autumn colour peak?", a: "**Late November into early December** for central Tokyo — noticeably later than Kyoto. JMA's Kitanomaru Park specimens turned on 22–23 November in 2025 and 3 December in 2024." },
                    { q: "Which dates should I avoid?", a: "**Golden Week** (late April to early May — 2027's runs 29 April to 5 May), **Obon 13–16 August**, and **New Year 1–3 January**, when things close despite the crowds. **Silver Week 19–23 September 2026** is busy too, but it is the first since 2015, so it may be worth being there for." }
                ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "What is the single best month to visit Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**November.** It has the lowest rainfall of the good-weather months (96.3 mm), comfortable 16.7°C days, 64% humidity, and autumn colour arriving late in the month — without spring's crowds or prices."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "When is cherry blossom season in Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "The **normal is 24 March first bloom, 31 March full bloom**, but it swings widely — 14 March in 2023, 29 March in 2024, 19 March in 2026. Forecasts only become reliable in **early March**, so treat any date booked further ahead as a gamble."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is the rainy season a reason to avoid Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Not really. Tsuyu runs roughly **7 June to 19 July** with humid, grey, on-and-off rain rather than all-day downpours. Hotel rates soften, hydrangeas peak, and temples look their best wet. **September and October are the genuinely wetter months** — 224.9 mm and 234.8 mm against June's 167.8 mm."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How bad is Tokyo in summer?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "August normals are **31.3°C days, 23.5°C nights, 74% humidity** — and the nights are the problem, because the city never cools. Walking itineraries suffer badly. If you must come in summer, front-load mornings, move afternoons indoors, and put the sightseeing back after 18:00."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Will a typhoon ruin my trip?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Unlikely. Japan sees about **3 landfalls a year**, peaking in September. A typhoon typically costs a **12–36 hour window** — 2026's Jangmi halted trains and cancelled ~900 flights but most lines ran again the same evening. Leave one flexible day in a September or October itinerary."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "When does Tokyo's autumn colour peak?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Late November into early December** for central Tokyo — noticeably later than Kyoto. JMA's Kitanomaru Park specimens turned on 22–23 November in 2025 and 3 December in 2024."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Which dates should I avoid?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Golden Week** (late April to early May — 2027's runs 29 April to 5 May), **Obon 13–16 August**, and **New Year 1–3 January**, when things close despite the crowds. **Silver Week 19–23 September 2026** is busy too, but it is the first since 2015, so it may be worth being there for."
                                                  }
                                        }
                              ]
                    }
          ]
},
                fastFacts: [
                    { icon: 'Star', label: 'Best Months', value: 'Late March–early April, late Oct–early Dec' },
                    { icon: 'AlertTriangle', label: 'Wettest Month', value: 'October (234.8 mm) — not June' },
                    { icon: 'Clock', label: '2026 Sakura', value: 'Bloom 19 Mar, peak 28 Mar' },
                    { icon: 'Wallet', label: 'Avoid', value: 'Golden Week, Obon, 1–3 Jan' }
                ]
            };

        case "tokyo-3-day-itinerary":
            return {
                title: "Tokyo in 3 Days: A Realistic Itinerary With Booking Deadlines (2026)",
                seoTitle: "Tokyo 3-Day Itinerary (2026)",
                description: "A 3-day Tokyo plan built around what you must book ahead — Shibuya Sky releases only 14 days out, teamLab tickets drop on the 1st, and museums close Mondays.",
                heroImage: IMG.walking,
                sections: [
                    {
                        title: "Read This Before You Plan Anything",
                        icon: "AlertTriangle",
                        content: "Most Tokyo itineraries fail for one of two reasons: something was sold out, or something was shut on the day you turned up. Both are avoidable.\n\n**The booking deadlines that matter:**\n\n| Attraction | When tickets release | Why it bites |\n|---|---|---|\n| **Shibuya Sky** | **Only 14 days ahead**, 00:00 JST | You physically cannot book it months out. The 15:00+ sunset slots are the premium tier |\n| **teamLab Borderless** | **12:00 JST on the 1st of each month**, covering that month plus two | Peak and weekend slots go weeks ahead |\n| **teamLab Planets** | Timed entry, **no refunds once bought** | Entry time changeable up to 2 hours before, max 3 changes |\n| **Tokyo Skytree** | Long window, rarely a bottleneck | Book online anyway to dodge the ¥500 counter fee |\n\n**The closure days that ruin plans:**\n\n- **Mondays**: Tokyo National Museum, National Museum of Nature and Science, National Museum of Western Art, Ueno Zoo, Edo-Tokyo Museum. When Monday is a public holiday they open and close Tuesday instead.\n- **teamLab Borderless**: 1st and 3rd **Tuesday**.\n- **teamLab Planets**: irregular single weekdays — check your exact date.\n- **Toyosu Market**: every **Sunday**, most holidays, and selected Wednesdays.\n- **Tsukiji Outer Market**: same calendar, roughly.\n\n**Mori Art Museum is open Mondays** and is the standard fallback when the rest of the city's museums are shut.\n\nTwo 2026 items worth knowing: **Edo-Tokyo Museum reopened 31 March 2026** after four years of renovation, and **Miraikan closes 1 October 2026 to 22 April 2027** for refurbishment — which kills a common Odaiba plan for anyone travelling after September."
                    },
                    {
                        title: "Day 1 — Old Tokyo, East Side",
                        icon: "Map",
                        image: IMG.kartEast,
                        content: "Start where the city started.\n\n**Morning: Asakusa.** **Senso-ji** has stood here since **645**, making it Tokyo's oldest temple. Come before the coaches — by ten the Nakamise-dori approach is a shuffle rather than a walk. Allow ninety minutes including the outer streets, which stayed low-rise and are the most atmospheric part.\n\n**Late morning: Tokyo Skytree.** Twenty minutes from Asakusa on foot or one stop by train. At **634 metres** it is the tallest tower on earth.\n\nSkytree pricing changed fundamentally on **1 April 2026**. It scrapped the weekday/holiday split, the advance/same-day split and the 12–17 age band, and moved to **per-day variable pricing**. Adult Tembo Deck now runs **¥1,800–¥3,600** depending on the date, with the deck-plus-galleria combo at ¥3,000–¥4,800. **Buying at the counter adds a flat ¥500.** Any guide still showing you a ¥2,100 weekday advance fare is quoting a dead table.\n\n**Afternoon: Yanaka.** This is the part that separates a good Tokyo day from a checklist. Yanaka **escaped both the 1923 earthquake and the wartime firebombing** that flattened most of eastern Tokyo, so its wooden houses, temple walls and shopping street are genuinely old rather than rebuilt. Yanaka Ginza is a working local high street — butchers, pickle shops, croquette stands — not a tourist one.\n\n**Evening: Ueno or back to Asakusa.** Ameyoko's market alleys under the train tracks, or the riverside.\n\nIf you would rather cover more ground, the east side works well **[by kart](/japan/tokyo/tokyo-skytree-spiritual-tour)** or **[by e-bike through the backstreets](/japan/tokyo/yanaka-backstreets-bike-tour)** — the lanes here are too narrow for coaches, which is exactly why they are worth riding."
                    },
                    {
                        title: "Day 2 — Shrine, Scramble, Skyline",
                        icon: "Map",
                        image: IMG.neon,
                        content: "**Morning: Meiji Shrine.** The forest around it is roughly **100,000 trees, every one donated from across Japan and planted by hand in the 1920s** — designed to look, a century on, exactly as it does now. It is free, it opens at sunrise, and it is the calmest hour you will get in central Tokyo.\n\n**Late morning: Harajuku.** Takeshita Street is five minutes and a hundred years from the shrine gate. That contrast is the single most useful thing Tokyo teaches you about itself.\n\n**Lunch and afternoon: Omotesando and Shibuya.** Omotesando's zelkova avenue carries flagship stores by **Ando, SANAA and Herzog & de Meuron** — worth walking slowly and looking up. Then down into Shibuya for the [crossing](/japan/tokyo/shibuya-crossing-guide).\n\n**Sunset: Shibuya Sky — if you booked it.** ¥2,700 web for entry before 15:00, **¥3,400 from 15:00** (that ¥700 gap is the official sunset premium). Remember the **14-day release window**: if you are reading this more than two weeks before your trip, you cannot book it yet. Set a reminder for 00:00 JST on the day it opens.\n\nIf you missed it, **Tokyo Tower** is the underrated alternative — **¥1,500** for the Main Deck with **no online/walk-up price difference**, and it stays open latest of the three, with last entry at **22:30**.\n\n**Evening: the back alleys.** **Nonbei Yokocho** behind the station, or Shinjuku's Omoide Yokocho and Golden Gai. A **[neon photo walk](/japan/tokyo/shibuya-crossing-photography-tour)** is the efficient way to do this if you want images you would actually print."
                    },
                    {
                        title: "Day 3 — Pick One Thing and Do It Properly",
                        icon: "Star",
                        image: IMG.ebike,
                        content: "Three days is not enough to see Tokyo, so day three is better spent going deep than wide. Four options that each justify a full day.\n\n**Digital art.** **teamLab Planets** in Toyosu is barefoot, mirrored-floor, water-based, and runs to **end-2027** — despite persistent rumours it is closing, which are a confusion with *Borderless*, the one that genuinely relocated to Azabudai Hills in February 2024. Adults from **¥3,600** at both. Planets is a barefoot venue with mirrored floors, so skirts are a problem; free rental shorts are provided. **No refunds once you buy.**\n\n**Food.** A market morning at **Tsukiji Outer Market**, which kept trading fish, knives and tamagoyaki after the wholesale auction moved to Toyosu in 2018. Or go the other way entirely and eat somewhere no tour goes — **[Togoshi Ginza](/japan/tokyo/togoshi-ginza-shotengai-food-tour)** is Tokyo's longest shopping street at 1.3 km and around 400 shops, in residential Shinagawa, with no English menus and no other groups.\n\n**Central Tokyo by bike.** The Imperial Palace moat sits on the old Edo Castle site; **Nihonbashi** carries the marker every road distance in Japan is measured from. A **[three-hour e-bike loop](/japan/tokyo/imperial-palace-bike-tour)** covers this properly — Tokyo is flat and the side streets are near-empty.\n\n**Get out of the city.** [Mount Fuji, Hakone or Nikko](/japan/tokyo/mount-fuji-day-trip-from-tokyo) are all day-trippable, though each eats the whole day.\n\n**A note on trying to add Kyoto.** Don't, on a three-day trip. A Tokyo–Kyoto round trip is about ¥27,700 and two half-days of travel.\n\nSome options that genuinely fill a third day: the [Imperial Palace grounds on foot](/japan/tokyo/tokyo-imperial-palace-east-gardens-guided-walk) with the castle history explained, a [wagakki concert in Harajuku](/japan/tokyo/tokyo-harajuku-traditional-japanese-music-concert), the [Harajuku denim workshop](/japan/tokyo/tokyo-harajuku-japanese-denim-jeans-workshop), or — if the budget allows — [thirty minutes over the city by helicopter](/japan/tokyo/tokyo-helicopter-flight-skytree-tokyo-tower)."
                    },
                    {
                        title: "Practical Notes That Save Money",
                        icon: "Wallet",
                        content: "**Do not buy a JR Pass for this trip.** The 7-day pass is ¥50,000 and excludes Tokyo Metro and Toei entirely — the two networks you will use most. See [getting around Tokyo](/japan/tokyo/getting-around-tokyo) for the arithmetic. Get a **Suica or Pasmo** instead; budget ¥1,000–¥1,400 a day.\n\n**Fares changed in March 2026.** JR East raised Tokyo fares for the first time since 1987 and abolished the discounted inside-Yamanote table. On several routes **Tokyo Metro is now cheaper than JR** — Shinjuku to Tokyo Station is ¥209 on the Marunouchi Line against ¥253 on JR.\n\n**Two taxes to expect.** Japan's **departure tax tripled to ¥3,000 on 1 July 2026**, bundled into your ticket. Tokyo's lodging tax is currently ¥100–¥200 per person per night depending on room rate, with stays under ¥10,000 exempt — that changes to 3% of the lodging fee from April 2027.\n\n**Cash still matters** at shrines, small restaurants and older shops, even though cards are widely taken now.\n\n**Sequence your days by closures, not by geography.** If one of your three days is a Monday, put the museum-free plan on it. If it is a Sunday, don't plan Toyosu."
                    }
                ],
                faqs: [
                    { q: "What should I book before I arrive?", a: "**teamLab** (tickets drop 12:00 JST on the 1st of each month for Borderless) and any restaurant you care about. **Shibuya Sky cannot be booked more than 14 days out** — it releases at 00:00 JST fourteen days before your entry date, so set a reminder rather than trying early." },
                    { q: "Is 3 days enough for Tokyo?", a: "It is enough to understand the city, not to see it. Three days covers old Tokyo, the Shibuya/Harajuku axis, and one thing done properly. Trying to add Kyoto costs about ¥27,700 and two half-days of travel — not worth it on a three-day trip." },
                    { q: "How much has Tokyo Skytree changed in 2026?", a: "Completely. On **1 April 2026** it abolished weekday/holiday and advance/same-day pricing and the 12–17 age band, moving to **per-day variable pricing** of ¥1,800–¥3,600 for the adult Tembo Deck. **Counter purchase adds a flat ¥500.** Most third-party guides still show the dead table." },
                    { q: "Shibuya Sky, Skytree or Tokyo Tower?", a: "**Shibuya Sky** for the crossing directly below and an open-air rooftop — but it needs the 14-day booking. **Skytree** is by far the highest, though it sits ~5 km east so you look back at the skyline rather than over it. **Tokyo Tower** is cheapest at ¥1,500, needs no booking, and has the latest entry at 22:30." },
                    { q: "Is teamLab Planets closing?", a: "**No.** It runs to end-2027. The closure story is a confusion with **teamLab Borderless**, which did relocate — Odaiba to Azabudai Hills, reopening February 2024." },
                    { q: "What if one of my days is a Monday?", a: "Most major museums shut — Tokyo National Museum, Nature and Science, Western Art, Ueno Zoo, Edo-Tokyo. **Mori Art Museum stays open Mondays.** Put your outdoor, neighbourhood or market day there instead." },
                    { q: "Do I need a JR Pass?", a: "No. It is ¥50,000 for seven days, excludes Tokyo Metro and Toei, and needs roughly two intercity round trips to break even. A **Suica or Pasmo** at ¥1,000–¥1,400 a day is the right answer for a Tokyo trip." }
                ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "What should I book before I arrive?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**teamLab** (tickets drop 12:00 JST on the 1st of each month for Borderless) and any restaurant you care about. **Shibuya Sky cannot be booked more than 14 days out** — it releases at 00:00 JST fourteen days before your entry date, so set a reminder rather than trying early."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is 3 days enough for Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "It is enough to understand the city, not to see it. Three days covers old Tokyo, the Shibuya/Harajuku axis, and one thing done properly. Trying to add Kyoto costs about ¥27,700 and two half-days of travel — not worth it on a three-day trip."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How much has Tokyo Skytree changed in 2026?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Completely. On **1 April 2026** it abolished weekday/holiday and advance/same-day pricing and the 12–17 age band, moving to **per-day variable pricing** of ¥1,800–¥3,600 for the adult Tembo Deck. **Counter purchase adds a flat ¥500.** Most third-party guides still show the dead table."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Shibuya Sky, Skytree or Tokyo Tower?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Shibuya Sky** for the crossing directly below and an open-air rooftop — but it needs the 14-day booking. **Skytree** is by far the highest, though it sits ~5 km east so you look back at the skyline rather than over it. **Tokyo Tower** is cheapest at ¥1,500, needs no booking, and has the latest entry at 22:30."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is teamLab Planets closing?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**No.** It runs to end-2027. The closure story is a confusion with **teamLab Borderless**, which did relocate — Odaiba to Azabudai Hills, reopening February 2024."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What if one of my days is a Monday?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Most major museums shut — Tokyo National Museum, Nature and Science, Western Art, Ueno Zoo, Edo-Tokyo. **Mori Art Museum stays open Mondays.** Put your outdoor, neighbourhood or market day there instead."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Do I need a JR Pass?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "No. It is ¥50,000 for seven days, excludes Tokyo Metro and Toei, and needs roughly two intercity round trips to break even. A **Suica or Pasmo** at ¥1,000–¥1,400 a day is the right answer for a Tokyo trip."
                                                  }
                                        }
                              ]
                    }
          ]
},
                fastFacts: [
                    { icon: 'AlertTriangle', label: 'Book First', value: 'Shibuya Sky — only 14 days ahead' },
                    { icon: 'Clock', label: 'teamLab Tickets', value: '12:00 JST on the 1st monthly' },
                    { icon: 'Info', label: 'Museums Closed', value: 'Mondays (Mori stays open)' },
                    { icon: 'Wallet', label: 'Transport', value: 'IC card, ¥1,000–¥1,400/day' }
                ]
            };

        case "getting-around-tokyo":
            return {
                title: "Getting Around Tokyo: IC Cards, JR Pass and the 2026 Fare Changes",
                seoTitle: "Getting Around Tokyo: Suica & Fares",
                description: "JR East raised Tokyo fares in March 2026, its first revision since 1987. What Suica, Pasmo and the JR Pass cost now — and why the pass is wrong for Tokyo.",
                heroImage: IMG.ebike,
                sections: [
                    {
                        title: "Start Here: Two Things Changed in 2026",
                        icon: "AlertTriangle",
                        content: "If you are reading fare advice written before this year, most of it is out of date.\n\n**1. JR East raised fares on 14 March 2026** — its first real revision since 1987. Crucially, it **abolished the discounted Tokyo zones**. The old *densha tokutei kukan* (Tokyo special zone) and *Yamanote-sen nai* (inside-Yamanote) cheap fare tables are gone, merged into the standard nationwide trunk-line table. Inside-Yamanote ordinary fares rose **16.4%**.\n\n**2. The JR Pass rises again on 1 October 2026** — six weeks from now, at the time of writing.\n\nThe practical upshot of the first change is that **Tokyo Metro is now cheaper than JR on several routes where JR used to win.** Shinjuku to Tokyo Station on JR went from ¥208 to ¥253; the Marunouchi Line does the same trip for ¥209. That reverses the standard advice."
                    },
                    {
                        title: "Get an IC Card. That Is the Whole Answer.",
                        icon: "CheckCircle2",
                        content: "For a Tokyo trip, a **Suica or Pasmo** covers essentially everything: JR, Tokyo Metro, Toei, private railways, buses, convenience stores, vending machines and most coin lockers. Tap in, tap out, stop thinking about it.\n\n**The 2023 card shortage is over.** Sales of unregistered Suica and Pasmo were suspended in June 2023 during a global chip shortage; registered cards returned in September 2024 and **unregistered sales resumed on 1 March 2025**. In 2026 anyone can walk up to a Tokyo ticket machine and buy one.\n\n**Regular Suica:** ¥500 deposit, refundable. The refund is deposit plus balance minus a ¥220 handling fee — but the fee is capped at your balance, so a card you have spent down to zero still returns the full ¥500. Balance cap ¥20,000. Refunds only at JR East ticket offices; a Suica cannot be refunded at a Pasmo operator or vice versa.\n\n**Welcome Suica** (physical, tourists): **no deposit**, so the whole purchase price is spendable. Sold in fixed amounts from ¥1,000 to ¥10,000. **Valid 28 days and the balance is NOT refundable** — spend it down before you fly. Available at Narita T1 and T2·3, Haneda T3, and JR East Travel Service Centers at Shinjuku, Shibuya, Ikebukuro, Ueno and Yokohama.\n\n**Welcome Suica Mobile** is the better option **if you have an iPhone**. Launched March 2025, valid **180 days** rather than 28, accepts foreign credit cards through Apple Pay, and can be issued and loaded before you land.\n\n**Android travellers have no equivalent** — Google Wallet Suica needs a Japan-market handset. Several travel blogs present Welcome Suica Mobile as the Android workaround. It is not. Buy a physical card."
                    },
                    {
                        title: "Pasmo Passport Is Gone. It Is TOURIST PASMO Now.",
                        icon: "Info",
                        content: "**PASMO PASSPORT was discontinued in 2024 and replaced by TOURIST PASMO, which launched in May 2026.** Any page still telling you to buy a Pasmo Passport is out of date.\n\nNo deposit and no service charge, sold in ¥1,000 to ¥10,000 denominations, **valid 28 days**, and the **remaining value is not refundable**. If the card is lost it cannot be reissued. Sold at Haneda (Keikyu) and Narita (Keisei) airport station machines and information counters.\n\nFunctionally Suica and Pasmo are interchangeable across Tokyo. Pick whichever you find first."
                    },
                    {
                        title: "A ¥50 Trap: Don't Tap a Credit Card",
                        icon: "Wallet",
                        content: "Tokyo Metro's own fare table has two columns: **IC card**, and **credit-card tap or paper ticket**.\n\nIC fares are calculated to the yen. Paper and contactless-credit fares are **rounded up to the nearest ten**. Tapping your Visa instead of a Suica quietly costs you a couple of yen every single journey, and the paper column is what you pay.\n\nIt is small per trip and irritating across a week. Load an IC card.\n\nOne more foreign-card quirk: for topping up a Suica in Apple Wallet, **Mastercard and Amex are the reliable choice** — foreign-issued Visa is widely reported to fail at network level. Sources differ on how absolute that is, so carry an alternative."
                    },
                    {
                        title: "What Journeys Actually Cost Now",
                        icon: "Clock",
                        content: "Post-14 March 2026 fares. Metro times and fares below are from Tokyo Metro's own published table.\n\n| Journey | Line | Time | IC fare |\n|---|---|---|---|\n| Shibuya → Asakusa | Ginza Line, direct | 33 min | ¥252 |\n| Shibuya → Shinjuku | Fukutoshin express | 6 min | ¥178 |\n| Shinjuku → Tokyo Station | Marunouchi, direct | 18 min | ¥209 |\n| Shinjuku → Tokyo Station | JR Chuo Rapid | ~14 min | ¥253 |\n| Ueno → Asakusa | Ginza Line | 5 min | ¥178 |\n| Ginza → Asakusa | Ginza Line | 17 min | ¥209 |\n| Shinjuku → Harajuku | JR Yamanote, 2 stops | ~5 min | ¥155 |\n\n**The JR Yamanote minimum is now ¥155 IC** (was ¥146). Tokyo Metro's minimum is ¥178 and did **not** change in 2026 — Metro's general fares have been unchanged since March 2023.\n\nA realistic day of five or six journeys lands around **¥1,000 to ¥1,400**. That number is what decides whether any pass is worth buying, and usually it isn't."
                    },
                    {
                        title: "The JR Pass Is Wrong for a Tokyo Trip",
                        icon: "AlertTriangle",
                        content: "This is the single most common expensive mistake visitors make, so here is the arithmetic.\n\nThe **7-day ordinary pass costs ¥50,000** (it was ¥29,650 before the October 2023 increase — a 69% jump). A Tokyo–Kyoto round trip on a Hikari, which the pass covers, costs about **¥27,700**.\n\nSo **one Tokyo–Kyoto round trip recovers barely 55% of the pass.** You need roughly *two* long-distance round trips inside seven days to break even. A Tokyo-only visitor makes none.\n\nWorse, the pass covers **only JR lines**. Tokyo Metro and Toei — the two networks you will actually ride most — are excluded entirely. In Tokyo it buys you the Yamanote loop, the Chuo/Sobu lines, the Narita Express and the Haneda monorail. That's it.\n\n**It rises again on 1 October 2026:** 7-day ordinary ¥50,000 → **¥53,000**, 14-day ¥80,000 → ¥84,000, 21-day ¥100,000 → ¥105,000. Sources differ on whether the official website holds pre-October pricing for a window while agency prices rise — check japanrailpass.net if you are close to the date.\n\n**Buy the pass only if** your itinerary has multiple intercity legs. For Tokyo plus one day trip, an IC card wins by a wide margin."
                    },
                    {
                        title: "When a Pass Does Make Sense",
                        icon: "CheckCircle2",
                        image: IMG.walking,
                        content: "There are narrow cases where a pass beats pay-as-you-go, and they are all about **density, not distance**.\n\nThe **Tokyo Subway Ticket** (24, 48 or 72 hours) covers all Tokyo Metro and Toei lines and is sold to short-stay foreign visitors at the airports and major stations. It pays for itself if you are making six or more subway journeys a day — realistic on a packed sightseeing day, unrealistic on a relaxed one.\n\nThe honest rule of thumb: if your day looks like **three or four journeys**, an IC card is cheaper and simpler. If it looks like **seven or eight**, price the subway ticket. Most visitors overestimate how much they will move.\n\nA different way to cut fares entirely is to stop using trains for the short hops. Central Tokyo is flat and the side streets carry almost no traffic — a [three-hour e-bike loop](/japan/tokyo/imperial-palace-bike-tour) covers ground that would otherwise be four or five separate paid journeys, and you see the bits between the stations."
                    },
                    {
                        title: "Practical Things Nobody Tells You",
                        icon: "Info",
                        content: "**Carry some cash.** Japan is far more card-friendly than its reputation, but shrine offerings, small restaurants, older shops and some markets remain cash-only.\n\n**Tap out, always.** Japanese fares are distance-based, so failing to tap out leaves the system unable to calculate your fare and will block the card until a staff member fixes it.\n\n**Know which company you are on.** Tokyo's network is run by JR East, Tokyo Metro, Toei and several private railways. Transferring between operators means **paying two base fares**, which is why an apparently short trip sometimes costs double. Where an all-Metro routing exists, it is usually cheaper than a mixed one — Shibuya to Asakusa on the Ginza Line is a single ¥252 fare the whole way.\n\n**Luggage.** Large suitcases are awkward on rush-hour trains and many older stations have stairs only. Coin lockers at major stations take IC cards, and **takkyubin** courier services will move a suitcase hotel-to-hotel overnight for a modest fee — the standard move for anyone changing cities mid-trip.\n\nOn a first day, before any of this is intuitive, the [open-top hop-on hop-off bus](/japan/tokyo/tokyo-hop-on-hop-off-open-top-bus-ticket) covers three routes on one ticket and shows how the districts join up — which the subway hides completely."
                    }
                ],
                faqs: [
                    { q: "Suica or Pasmo — which should I get?", a: "Either. They are functionally interchangeable across Tokyo's trains, subways, buses and shops. Suica is JR East, Pasmo is the private railways and subways, and both work on all of it. Buy whichever machine you reach first." },
                    { q: "Is the JR Pass worth it for Tokyo?", a: "**No.** The 7-day pass is ¥50,000 and one Tokyo–Kyoto round trip only recovers about ¥27,700 of that. It also excludes Tokyo Metro and Toei entirely. You need roughly two intercity round trips in seven days to break even." },
                    { q: "Did Tokyo train fares go up in 2026?", a: "**JR East did, on 14 March 2026** — its first real revision since 1987, and it abolished the discounted Tokyo zones. Inside-Yamanote ordinary fares rose 16.4%; the Yamanote minimum went ¥146 → ¥155 IC. **Tokyo Metro did not** — its fares are unchanged since March 2023." },
                    { q: "Can I still buy a Suica card as a tourist?", a: "Yes. The 2023 shortage is over — unregistered sales resumed **1 March 2025**. You can buy a regular Suica at any Tokyo ticket machine, or a no-deposit Welcome Suica at the airports." },
                    { q: "Can I use Suica on my phone?", a: "On **iPhone**, yes — Welcome Suica Mobile launched in March 2025, is valid 180 days rather than 28, and takes foreign cards via Apple Pay. On **Android there is no tourist equivalent**; Google Wallet Suica needs a Japan-market handset. Android users should buy a physical card." },
                    { q: "Should I just tap my credit card at the gate?", a: "No. Metro's fare table charges **contactless credit taps at the rounded-up paper fare**, not the to-the-yen IC fare. It is a few yen per trip that adds up, and IC cards work in more places." },
                    { q: "What happened to the Pasmo Passport?", a: "It was **discontinued in 2024** and replaced by **TOURIST PASMO**, which launched in May 2026 — no deposit, ¥1,000–¥10,000 denominations, valid 28 days, and the balance is non-refundable." },
                    { q: "How much should I budget for transport per day?", a: "A typical sightseeing day of five or six journeys costs **¥1,000–¥1,400**. If you expect seven or more, price a 24/48/72-hour Tokyo Subway Ticket instead." }
                ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "Suica or Pasmo — which should I get?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Either. They are functionally interchangeable across Tokyo's trains, subways, buses and shops. Suica is JR East, Pasmo is the private railways and subways, and both work on all of it. Buy whichever machine you reach first."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is the JR Pass worth it for Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**No.** The 7-day pass is ¥50,000 and one Tokyo–Kyoto round trip only recovers about ¥27,700 of that. It also excludes Tokyo Metro and Toei entirely. You need roughly two intercity round trips in seven days to break even."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Did Tokyo train fares go up in 2026?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**JR East did, on 14 March 2026** — its first real revision since 1987, and it abolished the discounted Tokyo zones. Inside-Yamanote ordinary fares rose 16.4%; the Yamanote minimum went ¥146 → ¥155 IC. **Tokyo Metro did not** — its fares are unchanged since March 2023."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can I still buy a Suica card as a tourist?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes. The 2023 shortage is over — unregistered sales resumed **1 March 2025**. You can buy a regular Suica at any Tokyo ticket machine, or a no-deposit Welcome Suica at the airports."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can I use Suica on my phone?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "On **iPhone**, yes — Welcome Suica Mobile launched in March 2025, is valid 180 days rather than 28, and takes foreign cards via Apple Pay. On **Android there is no tourist equivalent**; Google Wallet Suica needs a Japan-market handset. Android users should buy a physical card."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Should I just tap my credit card at the gate?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "No. Metro's fare table charges **contactless credit taps at the rounded-up paper fare**, not the to-the-yen IC fare. It is a few yen per trip that adds up, and IC cards work in more places."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What happened to the Pasmo Passport?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "It was **discontinued in 2024** and replaced by **TOURIST PASMO**, which launched in May 2026 — no deposit, ¥1,000–¥10,000 denominations, valid 28 days, and the balance is non-refundable."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How much should I budget for transport per day?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "A typical sightseeing day of five or six journeys costs **¥1,000–¥1,400**. If you expect seven or more, price a 24/48/72-hour Tokyo Subway Ticket instead."
                                                  }
                                        }
                              ]
                    }
          ]
},
                fastFacts: [
                    { icon: 'CheckCircle2', label: 'Best Option', value: 'Suica or Pasmo IC card' },
                    { icon: 'AlertTriangle', label: 'JR Fares Rose', value: '14 March 2026, first since 1987' },
                    { icon: 'Wallet', label: 'Daily Budget', value: '¥1,000–¥1,400' },
                    { icon: 'Info', label: 'JR Pass', value: 'Not worth it for Tokyo-only' }
                ]
            };

        case "shibuya-crossing-guide":
            return {
                title: "Shibuya Crossing: The Complete Guide (Viewpoints, Hachiko & the Drinking Ban)",
                seoTitle: "Shibuya Crossing Guide (2026)",
                description: "Five crosswalks, one diagonal, a 140-second signal cycle. Where to shoot it free, what Shibuya Sky costs, and the street-drinking ban that carries no fine.",
                heroImage: IMG.neon,
                sections: [
                    {
                        title: "What You Are Actually Looking At",
                        icon: "Star",
                        content: "Everyone calls it **Shibuya Scramble Crossing**. Its official designation with the road authority is duller and more useful to know: **Shibuya-ekimae Kosaten**, \"Shibuya Station Front Intersection.\" Scramble phasing was introduced in **1973**.\n\nIt is a **five-way junction where ten traffic lanes meet, with five marked crosswalks — exactly one of which is diagonal**, running from the Hachiko plaza corner to the QFRONT building. That single diagonal is the detail most write-ups get wrong; this is not an X-type scramble with two diagonals, and pages claiming six or seven crosswalks are counting the neighbouring station-side crossings.\n\nThe diagonal itself is roughly **36 metres**. Treat any other width figure you read with suspicion — no engineering source publishes the intersection's dimensions, and the numbers in travel blogs are invented.\n\n**The signal cycle is where almost every guide is wrong.** You will read that \"the walk signal lasts two minutes.\" It does not. Direct stopwatch observation gives a **full cycle of about 140 seconds — 2 minutes 20 — of which the all-walk scramble phase is around 37 seconds**. The two-minute figure is the whole cycle, garbled. The Metropolitan Police do not publish official timings, and the cycle shifts by time of day, so treat 35–40 seconds as the working number.\n\nCrowd figures deserve the same scepticism. \"3,000 people per green\" and daily totals from 260,000 to 500,000 circulate widely and **none of them traces to an actual count**. It is unquestionably one of the busiest pedestrian crossings on earth. Beyond that, be wary of precision."
                    },
                    {
                        title: "Where to Photograph It — Free and Paid",
                        icon: "Map",
                        image: IMG.neon,
                        content: "**Free, at street level.** Stand on the Hachiko-side kerb and shoot along the diagonal. The crossing empties completely between phases, which is its own shot — an eight-lane junction with nobody on it, in the middle of Tokyo.\n\n**Free, elevated.** The connecting walkways and upper floors around the station give you height without a ticket. Staff move people along at the busiest spots, so don't set up a tripod and settle in.\n\n**Shibuya Sky** is the paid view, and the one worth planning around. Current pricing:\n\n| Ticket | Entry 10:00–14:59 | Entry 15:00–21:20 |\n|---|---|---|\n| Adult (12+), web | **¥2,700** | **¥3,400** |\n| Adult, at the counter | ¥3,000 | ¥3,700 |\n| Child (6–11), counter only | ¥1,200 | ¥1,200 |\n| 5 and under | Free | Free |\n\nFour things that catch people out:\n\n1. **Tickets only go on sale two weeks ahead**, at 00:00 JST on the day 14 days before your entry date. You cannot book Shibuya Sky months in advance. Set an alarm.\n2. Pricing splits by **entry time, not by advance versus walk-up**. The 15:00-onward slot is the official sunset premium at **¥700 more**.\n3. Buying at the window costs **¥300 more**, and if adults sell out online the counter is sold out too — same inventory.\n4. The **open-air rooftop closes** in strong wind, rain, snow, approaching thunderstorms and extreme heat. The indoor gallery stays open. If the rooftop is shut at your entry time you can cancel free on the day, before entering.\n\n**Rooftop rules are strict** because nothing may blow off a 229-metre roof: no bags of any kind, no tripods or selfie sticks, no hats, no earphones, no food or drink. Cameras and phones only, cameras on a neck strap. Lockers are provided on 46F."
                    },
                    {
                        title: "The Street-Drinking Ban Is Real — and Carries No Fine",
                        icon: "AlertTriangle",
                        content: "Since **1 October 2024**, drinking alcohol in public around Shibuya Station is prohibited **18:00 to 05:00, every night, year-round**. Before that amendment the restriction applied only at Halloween and New Year.\n\nThe zone covers the Shibuya Station area including **Center-gai, Dogenzaka, Udagawacho, Maruyamacho and Miyamasuzaka**, and \"public place\" includes **parks and plazas**, not just streets. The ward publishes the boundary as a map rather than a list — check it if you are close to the edge.\n\n**There is no fine.** This is the single most misreported fact about the ordinance: it contains no penalty clause at all. Enforcement is ward officials and contracted multilingual security guards issuing warnings and asking people to stop or bin the drink. Compliance is voluntary, and the ward has said it may seek legislation with real penalties if that stops working.\n\nSo any page telling you street drinking in Shibuya carries a ¥X fine is wrong. But being repeatedly asked to stop by security is a poor way to spend an evening — and roughly two-thirds of those cautioned are foreign visitors.\n\n**Shinjuku is not the same.** Its ordinance covers **only 31 October and 1 November**, in parts of Shinjuku 3-chome and Kabukicho, and is likewise penalty-free. Do not assume the two wards work alike."
                    },
                    {
                        title: "Halloween: Do Not Plan Around It",
                        icon: "AlertTriangle",
                        content: "Shibuya's mayor, **Ken Hasebe**, first told visitors publicly not to come for Halloween in **2023**, with the line \"Shibuya is not a Halloween event venue.\" The reasons given were post-COVID crowd volumes and **crush risk**.\n\nWhat happens each Halloween now: the **Hachiko statue is boxed in behind hoarding** for roughly 30 October to 1 November; around 125 contracted guards plus ward staff deploy; **convenience stores and retailers are asked to suspend alcohol sales** 18:00–05:00; police impose traffic restrictions; e-scooter stations are switched off; and Miyashita Park closes at 15:00.\n\nIt has worked. Peak street crowds went from roughly **40,000 in 2019 to 18,000 in 2024 to about 4,500 in 2025** — the lowest since counting began. Worth noting the mayor himself credited the **rain** as the dominant factor in 2025, not policy.\n\n**New Year is the same story.** The Shibuya Countdown has been **cancelled every year since 2020** — the 2025→26 New Year was the sixth consecutive cancellation. The Hachiko statue is enclosed from the morning of 31 December to about 01:00 on 1 January. If seeing the statue matters, come before 30 December or after New Year's morning."
                    },
                    {
                        title: "Hachiko: The Story, Correctly Told",
                        icon: "History",
                        content: "The statue outside the station is the reason half the crowd is there, and the popular version of the story is roughly right but wrong in the details.\n\n**Hachiko was born in November 1923** near Odate, Akita, and came to Tokyo as a puppy to **Professor Hidesaburo Ueno**, who held the agricultural engineering chair at Tokyo Imperial University and effectively founded the discipline in Japan.\n\n**Ueno collapsed and died suddenly at the university on 21 May 1925**, about sixteen months later. Hachiko kept returning to Shibuya Station. He was cared for afterwards by a gardener who had worked at the Ueno house, and became nationally famous after an **Asahi Shimbun article in October 1932**.\n\nThe famous \"nine years and nine months\" is arithmetic from the two dates rather than a sourced figure — **Shibuya's own library says seven years, and the 1932 Asahi headline says seven** too. Both versions have a claim.\n\n**He died on 8 March 1935**, found near Inari-bashi over the Shibuya River, roughly where the Shibuya Stream car-park entrance is now. Sources give his age as 11 or 13 depending on whether they count in the Japanese style.\n\n**The cause of death was corrected in 2011.** University of Tokyo researchers re-examined his organs, preserved in formalin for 76 years, using MRI and histology. Filariasis had been recorded in 1935 as the sole cause; the 2011 work found an extensive **carcinosarcoma originating in the lung with metastasis to the heart**, alongside the parasites. The tumour was, in their words, also important as a cause of death.\n\n**The statue you see is not the original.** Andō Teru's 1934 statue — unveiled 21 April 1934, with Hachiko himself present at a ceremony of about 300 people — was surrendered under wartime metal requisition in 1944 and melted down in August 1945. The current one, by **Andō Takeshi, the original sculptor's son**, was unveiled on **15 August 1948**.\n\nOne correction worth making, because it circulates widely: **the statue did not move in 2023.** Its last relocation was **May 1989**, when it shifted about eight metres west and was turned from north-facing to east-facing. What did change is the **JR Hachiko ticket gate, relocated in January 2025**, so it no longer opens directly onto the square. The whole square is due to be rebuilt by **FY2034**, so a future move is plausible — but nothing has been announced.\n\nHachiko's taxidermied body is on display at the **National Museum of Nature and Science** in Ueno, Japan Gallery 2F. Admission ¥630, free under 18, 9:00–17:00, closed Mondays."
                    },
                    {
                        title: "Doing It Properly",
                        icon: "CheckCircle2",
                        image: IMG.kart,
                        content: "The crossing takes about ninety seconds to experience and most people are done with it in ten minutes. What makes Shibuya worth a proper visit is everything one street back.\n\n**Nonbei Yokocho** — \"Drunkard's Alley\" — is a minute from the scramble: a few dozen tiny bars along two narrow lanes, most seating six or seven people, lit by lanterns and vending machines. It feels like a different decade and almost nobody who photographs the crossing walks into it.\n\n**Center-gai** supplies the neon. **Omotesando**, ten minutes north, is a run of flagship stores by Ando, SANAA and Herzog & de Meuron — an open-air museum of contemporary Japanese architecture that most visitors walk past without looking up.\n\nThree ways to see it beyond standing on the kerb:\n\n- **[A go-kart run through the crossing](/japan/tokyo/shibuya-crossing-crossing-photography-tour)** — the scramble at road level with pedestrians flooding past on all sides. Requires a Geneva-Convention IDP, arranged before you fly.\n- **[An evening photo walk](/japan/tokyo/shibuya-crossing-photography-tour)** with a local photographer, covering the crossing and then the back alleys where the good frames actually are.\n- **[A bike tour of the backstreets](/japan/tokyo/shibuya-backstreets-bike-tour)**, which covers the parts of Shibuya and Harajuku that walking tours never reach.\n\n**On timing:** the crossing is busiest on weekday evening commute and Friday and Saturday nights. Early morning gives you near-empty frames. Be aware that the confident hour-by-hour advice you find elsewhere is photographer consensus rather than measurement — no dataset publishes a pedestrian curve for this junction.\n\nAfter dark there are two guided options: the [two-hour Shibuya night walk](/japan/tokyo/tokyo-shibuya-night-walk-sky-deck-miyashita-park) with the Shibuya Sky ticket included, which stays in the district, or the [three-hour Shibuya and Shinjuku photo walk](/japan/tokyo/tokyo-night-photo-tour-shibuya-sky-shinjuku), which covers both and has a guide photographing you throughout."
                    }
                ],
                faqs: [
                    { q: "How long is the walk signal at Shibuya Crossing?", a: "About **37 seconds**, within a full cycle of roughly **140 seconds**. The widely quoted \"two-minute walk signal\" is the whole cycle misread. Timings vary by hour and the police do not publish them officially." },
                    { q: "How many crosswalks are there?", a: "**Five, and exactly one is diagonal** — Hachiko plaza to QFRONT, roughly 36 metres. Claims of six or seven count the neighbouring station-side crossings as part of the same junction." },
                    { q: "What's the best place to see Shibuya Crossing from above?", a: "**Shibuya Sky** — ¥2,700 web before 15:00, ¥3,400 after. Its open-air rooftop is the draw, but it closes in bad weather. **Tickets only release two weeks ahead at 00:00 JST**, so it cannot be booked months in advance. There are free elevated views from the station walkways if you'd rather not pay." },
                    { q: "Is drinking on the street illegal in Shibuya?", a: "Yes — **18:00 to 05:00, year-round, since 1 October 2024**, covering Center-gai, Dogenzaka, Udagawacho, Maruyamacho and Miyamasuzaka, including parks and plazas. But **there is no fine**: the ordinance has no penalty clause and enforcement is warnings by security staff. Pages quoting a fine are wrong." },
                    { q: "Should I visit Shibuya at Halloween?", a: "The ward has publicly asked visitors not to. The Hachiko statue gets boxed in, alcohol sales are suspended 18:00–05:00, and heavy security deploys. Crowds fell from ~40,000 in 2019 to about 4,500 in 2025. If Halloween is your reason for coming, pick a different night." },
                    { q: "Is the Hachiko statue the original?", a: "No. The 1934 original was surrendered for wartime metal in 1944 and melted down in August 1945. The current statue, by the **original sculptor's son**, was unveiled **15 August 1948**. Its last move was 1989 — despite what several pages claim, it did not move in 2023." },
                    { q: "Can I see the real Hachiko?", a: "Yes. His taxidermied body is displayed at the **National Museum of Nature and Science** in Ueno, Japan Gallery 2F — ¥630, free under 18, 9:00–17:00, closed Mondays. His preserved organs are at the University of Tokyo's Museum of Agriculture." },
                    { q: "What else is worth doing around the crossing?", a: "**Nonbei Yokocho**, a lantern-lit alley of tiny bars a minute from the scramble, is the one most visitors miss entirely. **Center-gai** for neon and **Omotesando** for flagship architecture are both within a short walk." }
                ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "How long is the walk signal at Shibuya Crossing?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "About **37 seconds**, within a full cycle of roughly **140 seconds**. The widely quoted \"two-minute walk signal\" is the whole cycle misread. Timings vary by hour and the police do not publish them officially."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How many crosswalks are there?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Five, and exactly one is diagonal** — Hachiko plaza to QFRONT, roughly 36 metres. Claims of six or seven count the neighbouring station-side crossings as part of the same junction."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What's the best place to see Shibuya Crossing from above?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Shibuya Sky** — ¥2,700 web before 15:00, ¥3,400 after. Its open-air rooftop is the draw, but it closes in bad weather. **Tickets only release two weeks ahead at 00:00 JST**, so it cannot be booked months in advance. There are free elevated views from the station walkways if you'd rather not pay."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is drinking on the street illegal in Shibuya?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes — **18:00 to 05:00, year-round, since 1 October 2024**, covering Center-gai, Dogenzaka, Udagawacho, Maruyamacho and Miyamasuzaka, including parks and plazas. But **there is no fine**: the ordinance has no penalty clause and enforcement is warnings by security staff. Pages quoting a fine are wrong."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Should I visit Shibuya at Halloween?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "The ward has publicly asked visitors not to. The Hachiko statue gets boxed in, alcohol sales are suspended 18:00–05:00, and heavy security deploys. Crowds fell from ~40,000 in 2019 to about 4,500 in 2025. If Halloween is your reason for coming, pick a different night."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is the Hachiko statue the original?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "No. The 1934 original was surrendered for wartime metal in 1944 and melted down in August 1945. The current statue, by the **original sculptor's son**, was unveiled **15 August 1948**. Its last move was 1989 — despite what several pages claim, it did not move in 2023."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can I see the real Hachiko?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes. His taxidermied body is displayed at the **National Museum of Nature and Science** in Ueno, Japan Gallery 2F — ¥630, free under 18, 9:00–17:00, closed Mondays. His preserved organs are at the University of Tokyo's Museum of Agriculture."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What else is worth doing around the crossing?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Nonbei Yokocho**, a lantern-lit alley of tiny bars a minute from the scramble, is the one most visitors miss entirely. **Center-gai** for neon and **Omotesando** for flagship architecture are both within a short walk."
                                                  }
                                        }
                              ]
                    }
          ]
},
                fastFacts: [
                    { icon: 'Clock', label: 'Signal Cycle', value: '~140 sec, ~37 sec walk phase' },
                    { icon: 'Map', label: 'Crosswalks', value: '5, one diagonal (~36 m)' },
                    { icon: 'Ticket', label: 'Shibuya Sky', value: '¥2,700 / ¥3,400 after 15:00' },
                    { icon: 'AlertTriangle', label: 'Street Drinking', value: 'Banned 18:00–05:00, no fine' }
                ]
            };

        case "tokyo-go-kart-guide":
            return {
                title: "Tokyo Street Go-Karting: The Licence Rules That Get People Turned Away",
                seoTitle: "Tokyo Go-Kart Guide: IDP Rules",
                description: "You need a 1949 Geneva Convention IDP to drive a street kart in Tokyo, and six countries need a JAF translation instead. Sort it before you fly.",
                heroImage: IMG.kart,
                sections: [
                    {
                        title: "Sort the Licence Before You Book Anything",
                        icon: "AlertTriangle",
                        content: "This is the single reason travellers get turned away at the shop door, having paid, with no refund. Read this section before you book.\n\nThese are **road-registered vehicles on public streets**, not an amusement ride. That is what makes them interesting, and it is why the paperwork is real.\n\n**Japan accepts exactly two things:**\n\n1. A **Japanese driving licence**, or\n2. An **International Driving Permit issued under the 1949 Geneva Convention on Road Traffic**\n\n**IDPs issued under the 1968 Vienna Convention are not valid in Japan.** This catches out a lot of European drivers, because plenty of countries issue the Vienna version by default. Check which convention your permit cites before you travel.\n\n**Six countries are the exception.** Licences from **Switzerland, Germany, France, Belgium, Monaco and Taiwan** are accepted with an **official Japanese translation** instead of an IDP. JAF — the Japan Automobile Federation — issues these at branches nationwide and through an online application, and the translation is valid for one year from your date of entry.\n\nIf you are from one of those six, you do **not** need an IDP. If you are from anywhere else, you do, and it must be the 1949 Geneva version.\n\n**What you physically carry to the shop:**\n\n- The **physical IDP** — not a scan, not a photo on your phone\n- The **home licence it was issued against** (an IDP alone is not valid)\n- Your **passport**\n\n**Arrange it in your own country before you fly.** No shop in Tokyo can issue you an IDP, and the JAF translation route takes time. Minimum age is **18**."
                    },
                    {
                        title: "Why Nobody Says \"Mario Kart\" Any More",
                        icon: "History",
                        content: "If you remember these tours as \"MariCar\" with drivers dressed as Mario and Luigi, that ended in court.\n\n**Nintendo sued MariCar** — the company's name is, in katakana, exactly the Japanese fan nickname for the Mario Kart series. The Tokyo District Court awarded ¥10 million in September 2018. On appeal the **Intellectual Property High Court raised it fivefold to ¥50 million in 2019**, and ordered the company to stop the unfair competition. The company appealed again; **Japan's Supreme Court dismissed it in December 2020**, making Nintendo's win final.\n\nThe result: the **MariCar name is gone** and so are the Nintendo character costumes. The operator now trades as **Street Kart**.\n\nCostumes are still part of it — every operator provides them — they are simply not Nintendo's characters. If a listing is still advertising Mario costumes in 2026, treat that as a sign the operator is not paying attention to the rules generally."
                    },
                    {
                        title: "Which Route to Pick",
                        icon: "Map",
                        image: IMG.kartEast,
                        content: "Tokyo's kart routes fall into two families, and they are genuinely different experiences.\n\n**West side — Shibuya, Harajuku, Tokyo Tower.** This is the famous one, and the reason most people book: crossing the **Shibuya scramble** at road level with pedestrians flooding past on every side. **Omotesando** gives the guide clean, wide space for action photos, and **Tokyo Tower** floodlit at 333 metres is the other headline shot. Busier traffic, more spectators, the pictures everyone recognises.\n\n**East side — Asakusa, Skytree, Akihabara.** Fewer operators run it and the roads are quieter. You get **Asakusa's low wooden streets** around the city's oldest temple, the Sumida riverside with **Tokyo Skytree at 634 metres** filling the windscreen, then **Akihabara's Electric Town**, where the shopfronts throw more light onto the road than the streetlamps do. Three completely different versions of Tokyo inside about seventy minutes.\n\n**On length.** A 45-minute or 1-hour run gets you one landmark cluster and the signature shot. Two hours buys something specific: **time to actually stop and shoot** rather than drive past, and the ability to **run the crossing again** if the light cycle empties it at the wrong moment. If you only care about one photograph, take the short one.\n\nOur Tokyo kart options: **[Shibuya Crossing with photo stops](/japan/tokyo/shibuya-crossing-crossing-photography-tour)** (1 hour), **[Asakusa to Akihabara](/japan/tokyo/tokyo-skytree-spiritual-tour)** (70 min), **[the premium two-hour route](/japan/tokyo/tokyo-tower-premium-tour)** covering both Tokyo Tower and Shibuya, an **[evening Tokyo Tower run](/japan/tokyo/shibuya-crossing-evening-tour)**, and a **[45-minute Shibuya sprint](/japan/tokyo/shibuya-crossing-premium-tour)**."
                    },
                    {
                        title: "What It Is Actually Like",
                        icon: "Info",
                        content: "**You drive your own.** The karts are **single-seat** — there is no passenger option, so everyone in your group needs valid documents. Couples cannot share.\n\n**Check-in takes about twenty minutes** before you move: licence verification first, then costume, helmet, and a briefing on the controls and the hand signals your guide uses in traffic. Most operators run a short practice loop on quiet streets before joining real roads.\n\n**They are slower than they feel.** These are low-powered automatics. What makes them intense is sitting roughly twenty centimetres off the tarmac in live Tokyo traffic, not speed.\n\n**Your guide rides with the group**, sets the pace, and photographs you at the stops. Photos are handed over at the garage afterwards and are included.\n\n**Weather:** tours run in **light rain with ponchos provided** and are only cancelled in heavy weather, with a refund or reschedule. From late autumn through winter, two hours in an open vehicle is genuinely cold — dress warmer than you think.\n\n**What to wear:** closed shoes and trousers. The karts are open and low.\n\n**A word on courtesy.** These tours are a live irritation to some Tokyo residents and drivers, and the scene has attracted real regulatory attention. Follow your guide's signals, don't hold up traffic for photographs, and keep the noise down in residential stretches. It is the difference between the tours continuing to exist and not."
                    },
                    {
                        title: "Before You Book: A Checklist",
                        icon: "CheckCircle2",
                        content: "**Weeks before you travel**\n\n- Confirm your country issues **1949 Geneva Convention** IDPs, not 1968 Vienna\n- If you hold a **Swiss, German, French, Belgian, Monégasque or Taiwanese** licence, apply to JAF for the **official Japanese translation** instead\n- Apply for the IDP at home — it cannot be obtained in Japan\n\n**Packing**\n\n- Physical IDP **and** your home licence **and** your passport, all three\n- Closed shoes, trousers\n- A warm layer if you are travelling October to March\n\n**Choosing the tour**\n\n- **One photo is the goal** → shortest Shibuya route\n- **Both Tokyo Tower and Shibuya** → the two-hour premium route\n- **Something less crowded** → the east-side Asakusa/Skytree/Akihabara run\n- **Best light** → an evening departure, when the tower is lit and Shibuya is at its most dramatic\n\n**On the day**\n\n- Arrive **20 minutes early** for the licence check\n- Expect to be refused with no refund if the paperwork is wrong — this is not negotiable at the counter\n\nIf the licence rules rule you out, the equivalent thrill without paperwork is the **[Wangan and Daikoku PA night drive](/japan/tokyo/daikoku-parking-area-evening-tour)**, where you ride as a passenger, or a **[night bike tour](/japan/tokyo/tokyo-tower-bike-tour)** through the same streets at a slower pace."
                    }
                ],
                faqs: [
                    { q: "Do I need an International Driving Permit to go-kart in Tokyo?", a: "**Yes, unless you hold a Japanese licence.** It must be issued under the **1949 Geneva Convention** — 1968 Vienna Convention permits are **not valid in Japan**. Bring the physical IDP, your home licence and your passport. Scans and phone photos are refused." },
                    { q: "Which countries don't need an IDP?", a: "**Switzerland, Germany, France, Belgium, Monaco and Taiwan.** Those six licences are accepted with an **official Japanese translation from JAF** instead, valid one year from your date of entry. Every other country needs the Geneva-Convention IDP." },
                    { q: "Can I get an IDP after I arrive in Japan?", a: "**No.** It must be issued in your own country before you travel. The JAF translation route for the six exception countries also takes time, so start early." },
                    { q: "Can two people share one kart?", a: "No. They are **single-seat**, so everyone taking part drives and everyone needs valid documents. There is no passenger option." },
                    { q: "Why aren't they Mario costumes any more?", a: "Nintendo sued MariCar. The **IP High Court raised damages to ¥50 million in 2019** and Japan's **Supreme Court finalised the win in December 2020**. The MariCar name and Nintendo character costumes are gone; the operator now trades as **Street Kart**. Costumes are still included — just not Nintendo's." },
                    { q: "Are the karts fast?", a: "Not particularly — they are low-powered automatics. The intensity comes from sitting about twenty centimetres off the road **in live Tokyo traffic**, which is a completely different sensation to speed." },
                    { q: "What happens if it rains?", a: "Tours **run in light rain and ponchos are provided**. Only heavy weather causes cancellation, with a refund or reschedule offered." },
                    { q: "Which route should I choose?", a: "**Shibuya/Harajuku/Tokyo Tower** for the famous shots and the scramble at road level. **Asakusa/Skytree/Akihabara** for quieter roads and three distinct versions of the city. Take a **two-hour** route only if you want time to stop and shoot properly rather than drive past." }
                ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "Do I need an International Driving Permit to go-kart in Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Yes, unless you hold a Japanese licence.** It must be issued under the **1949 Geneva Convention** — 1968 Vienna Convention permits are **not valid in Japan**. Bring the physical IDP, your home licence and your passport. Scans and phone photos are refused."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Which countries don't need an IDP?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Switzerland, Germany, France, Belgium, Monaco and Taiwan.** Those six licences are accepted with an **official Japanese translation from JAF** instead, valid one year from your date of entry. Every other country needs the Geneva-Convention IDP."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can I get an IDP after I arrive in Japan?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**No.** It must be issued in your own country before you travel. The JAF translation route for the six exception countries also takes time, so start early."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can two people share one kart?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "No. They are **single-seat**, so everyone taking part drives and everyone needs valid documents. There is no passenger option."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Why aren't they Mario costumes any more?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Nintendo sued MariCar. The **IP High Court raised damages to ¥50 million in 2019** and Japan's **Supreme Court finalised the win in December 2020**. The MariCar name and Nintendo character costumes are gone; the operator now trades as **Street Kart**. Costumes are still included — just not Nintendo's."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Are the karts fast?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Not particularly — they are low-powered automatics. The intensity comes from sitting about twenty centimetres off the road **in live Tokyo traffic**, which is a completely different sensation to speed."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What happens if it rains?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Tours **run in light rain and ponchos are provided**. Only heavy weather causes cancellation, with a refund or reschedule offered."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Which route should I choose?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Shibuya/Harajuku/Tokyo Tower** for the famous shots and the scramble at road level. **Asakusa/Skytree/Akihabara** for quieter roads and three distinct versions of the city. Take a **two-hour** route only if you want time to stop and shoot properly rather than drive past."
                                                  }
                                        }
                              ]
                    }
          ]
},
                fastFacts: [
                    { icon: 'AlertTriangle', label: 'Licence', value: '1949 Geneva IDP — not 1968 Vienna' },
                    { icon: 'Info', label: 'Exceptions', value: 'CH, DE, FR, BE, MC, TW — JAF translation' },
                    { icon: 'Ticket', label: 'Bring', value: 'IDP + home licence + passport' },
                    { icon: 'Clock', label: 'Minimum Age', value: '18' }
                ]
            };

        case "mount-fuji-day-trip-from-tokyo":
            return {
                title: "Mount Fuji Day Trip from Tokyo: Where to Go and When You'll Actually See It",
                seoTitle: "Mt Fuji Day Trip from Tokyo (2026)",
                description: "Fuji is visible on 84% of December mornings and 23% of July mornings. Real visibility data, 2026 climbing rules, and what a Kawaguchiko day trip costs.",
                heroImage: IMG.walking,
                sections: [
                    {
                        title: "The Cruel Irony: Climbing Season Is When You Can't See It",
                        icon: "AlertTriangle",
                        content: "Fuji City has recorded whether Mount Fuji is visible at **08:00 every single day for over three decades**. Averaged across 1991–2023, the results demolish most travel advice:\n\n| Month | Visible |\n|---|---|\n| **December** | **84%** |\n| October – February | all above 65% |\n| May – August | all below 50% |\n| **July** | **23%** |\n\n**The climbing season, July to early September, is precisely when the mountain is least visible.** If your goal is to *see* Fuji rather than stand on it, come between **October and February** — and December is the single best month.\n\nAcross all of 2025 the whole mountain was visible at the 08:00 observation on **136 days, or 37.3% of the year**. That is the honest baseline: on any random day you have roughly a one-in-three chance.\n\n**Go early.** Fuji City's own multi-decade analysis found the **08:00 observation has the highest full-visibility rate of any hour** — cloud builds through the day. A first-train or first-bus departure from Shinjuku is not just about beating crowds; it materially changes whether you see anything.\n\nOne caveat: these are Fuji City figures, taken from the Shizuoka side. The pattern holds everywhere, but they are not Kawaguchiko-specific. Be sceptical of English blogs claiming \"near 100% visibility in December\" — they contradict the official record."
                    },
                    {
                        title: "Where to Actually Go",
                        icon: "Map",
                        content: "Almost every Fuji day trip means **Lake Kawaguchiko**, which is the hub for the Fuji Five Lakes area and the arrival point for every Shinjuku bus.\n\n**Getting there from Shinjuku:**\n\n| Mode | Time | Cost one-way |\n|---|---|---|\n| **Highway bus** from Busta Shinjuku | ~1h 45m | **¥2,200** (¥2,000 online) |\n| **Fuji Excursion** limited express, direct | ~1h 55m | **¥4,200** |\n| JR Chuo → Otsuki → Fujikyu Railway | 2h 05m – 2h 35m | ~¥2,500–4,000 |\n\n**Take the bus.** It is roughly half the price, the same journey time, runs about **twice an hour**, and drops you at the same station. Book online — it sells out on weekends and through autumn.\n\nThe **Fuji Excursion** earns its premium in two situations: you have luggage, or you want a guaranteed reserved seat with no transfer. All seats are reserved and there are no unreserved carriages, so booking is mandatory. Only **four round trips a day**, with outbound in the morning and returns in the evening.\n\n**A JR Pass does not help here.** It covers neither the highway buses, nor the Fujikyu Railway section, nor Odakyu — so pass holders still pay for the final leg.\n\n**Once you arrive**, the Fujikyu sightseeing bus loops cover the lakeside: a two-day Red + Green pass is **¥1,300**, or ¥1,500 including the Blue line."
                    },
                    {
                        title: "The Viewpoints, Ranked by Effort",
                        icon: "Star",
                        image: IMG.neon,
                        content: "**Chureito Pagoda** (Arakurayama Sengen Park) is the shot — five-storey pagoda, cherry trees, Fuji behind. Note it is **not** at Kawaguchiko: the nearest station is **Shimoyoshida** on the Fujikyu line, about two hours total from Shinjuku. From the station it is a **ten-minute walk then roughly 400 steps**. Budget half an hour station-to-viewpoint. **Free, open 24 hours.**\n\n**Lake Kawaguchiko itself** gives you the classic mountain-over-water view with almost no effort, plus the northern shore path and the ropeway.\n\n**Oshino Hakkai** is a village of eight spring-fed ponds fed by Fuji snowmelt — genuinely clear water, and Fuji behind on a good day. Direct bus from Shinjuku takes about **2h 20m**, or 25–30 minutes by bus from Kawaguchiko Station. The village is **free**; the deep-blue Nakaike pond sits on private land and costs about **¥300**.\n\n**Hakone** is the different option — Fuji seen distantly across Lake Ashi or from the ropeway, wrapped in an onsen day. Odakyu Romancecar from Shinjuku to Hakone-Yumoto is **~80 minutes, ¥2,420** on a digital ticket. The **2-day Hakone Freepass is ¥7,100**, covering the round trip plus unlimited local transport — but **not** the Romancecar surcharge.\n\n**Gotemba** suits shoppers: the Premium Outlets have a well-known Fuji backdrop, roughly 1h 35m–2h by bus from Shinjuku for about ¥1,800–2,200."
                    },
                    {
                        title: "The Lawson Photo Spot: Not Blocked Any More",
                        icon: "Info",
                        content: "In **May 2024**, Fujikawaguchiko town put up a **2.5-metre by 20-metre black mesh screen** to kill the viral \"Mt Fuji above a Lawson convenience store\" photograph. The reasons were real: jaywalking, litter, and tourists trespassing on a neighbouring dental clinic's property.\n\nVisitors **poked holes in it** within weeks. The screen came down in **August 2024**, officially ahead of Typhoon Ampil, and was never re-erected.\n\n**In August 2025 a different barrier went up** — about **1.4 metres, brown tarp**, positioned to keep people out of the road rather than to hide the mountain.\n\n**Current status: the view is intact.** You shoot over the low barrier. The store is the **Lawson Kawaguchiko-ekimae**, walkable from Kawaguchiko Station. The town has said it will act again if behaviour deteriorates — so stay on the pavement and off the clinic's land.\n\nWatch out for headlines claiming the barrier is \"back up\": they refer to the low 2025 crowd barrier, not the view-blocking screen."
                    },
                    {
                        title: "If You Want to Climb: 2026 Rules Are Much Stricter",
                        icon: "AlertTriangle",
                        content: "Climbing Fuji is **not** a day trip from Tokyo, and the rules changed substantially.\n\n**2026 season dates:**\n\n| Trail | Side | Opens | Closes |\n|---|---|---|---|\n| Yoshida | Yamanashi | **1 July** | 10 September |\n| Subashiri | Shizuoka | **1 July** (moved forward) | 10 September |\n| Gotemba | Shizuoka | 10 July | 10 September |\n| Fujinomiya | Shizuoka | 10 July | 10 September |\n\n**The fee is now ¥4,000 per climb on all four trails.** The history matters if you are reading older pages: Yoshida charged ¥2,000 in 2024, Yamanashi doubled it to ¥4,000 for 2025, and Shizuoka introduced its own ¥4,000 fee across its three trails in **2025**. There is no cheap route any more.\n\n**What is now mandatory:**\n\n- **A pre-climb e-learning module and comprehension test.** Shizuoka runs it through the free *FUJI NAVI* app; Yamanashi runs its own. Do it before you travel — doing it at the trailhead is slow.\n- **Advance online reservation** producing a **QR-code permit**, scanned at the 5th Station gate for a wristband.\n- **Gates close 14:00 to 03:00** on both sides. The only exception is climbers with a confirmed mountain hut booking. This exists specifically to stop *dangan tozan* — overnight \"bullet climbing\" without sleep.\n- **New for 2026 on Yoshida: a physical equipment check.** Rangers verify **proper hiking footwear, two-piece rain gear and cold-weather clothing**. Without all three you are turned back even holding a paid reservation.\n\n**The 4,000-climbers-per-day cap** still applies on Yoshida only; the Shizuoka trails have none. Worth knowing that the cap **was not actually reached on any day in 2024 or 2025**, so it is rarely the binding constraint."
                    },
                    {
                        title: "Making the Day Work",
                        icon: "CheckCircle2",
                        image: IMG.ebike,
                        content: "**Leave early — the data says so.** Morning visibility beats afternoon by a clear margin, and the last buses back fill up. A 07:00 departure from Busta Shinjuku puts you at Kawaguchiko before 09:00 with the best odds of the day.\n\n**Have a plan for cloud.** On roughly two days in three you will not get the full mountain, and there is nothing to be done about it. Oshino Hakkai's ponds, the Kawaguchiko ropeway, an onsen and the lakeside are all worth the trip on their own — build the day so a hidden summit doesn't ruin it.\n\n**Check the season.** Cherry blossom at Chureito is late March to mid-April; autumn colour around the lakes runs late October into November. Winter gives you the best visibility and a snow-capped summit, which is the postcard image most people actually have in mind.\n\n**If you would rather not manage it yourself**, a private car removes the transfers and the last-bus anxiety — our **[Nagano day trip](/japan/tokyo/jigokudani-monkey-park-full-day-tour)** works the same way for the snow monkeys, and for the Fuji area a **[private JDM day around Fuji Speedway](/japan/tokyo/fuji-motorsports-museum-private-tour)** covers the mountain's southern side with photo stops built in.\n\n**One thing not to do:** do not try to combine a Fuji day trip with anything else. It is a full day, and rushing it in cloud season is how people end up with three hours of bus and no mountain."
                    }
                ],
                faqs: [
                    { q: "What month gives the best chance of seeing Mount Fuji?", a: "**December, at 84% visibility** in Fuji City's 33-year record. October through February all exceed 65%. **July is worst at 23%** — which means the climbing season is exactly when the mountain is least visible." },
                    { q: "How do I get to Kawaguchiko from Tokyo?", a: "**Highway bus from Busta Shinjuku: ~1h 45m, ¥2,200** (¥2,000 online), about twice an hour. That is the sensible default. The direct **Fuji Excursion** train takes ~1h 55m for **¥4,200** — worth it only for luggage or a guaranteed seat. A JR Pass does **not** cover the buses or the Fujikyu line." },
                    { q: "Is the Mt Fuji Lawson photo spot still blocked?", a: "**No.** The 2.5 m black screen went up in May 2024 and came down in **August 2024**. A low **1.4 m brown barrier** was added in August 2025 to keep people out of the road — **the view is intact** and you shoot over it." },
                    { q: "How much does it cost to climb Mount Fuji in 2026?", a: "**¥4,000 per climb on all four trails.** Yoshida was ¥2,000 in 2024 before Yamanashi doubled it for 2025, and Shizuoka introduced its own ¥4,000 fee across Fujinomiya, Gotemba and Subashiri that same year." },
                    { q: "When is the 2026 climbing season?", a: "**Yoshida and Subashiri: 1 July to 10 September. Gotemba and Fujinomiya: 10 July to 10 September.** Subashiri moved forward to 1 July for 2026. All dates are weather-dependent." },
                    { q: "What are the new climbing rules?", a: "A **mandatory e-learning module and test**, an **advance QR-code permit**, **gates closed 14:00–03:00** unless you hold a mountain hut booking, and — new for 2026 on Yoshida — a **physical equipment check** for hiking footwear, two-piece rain gear and cold-weather clothing. Fail it and you are turned back with a paid reservation." },
                    { q: "Can I climb Fuji as a day trip from Tokyo?", a: "No. The gate closure from 14:00 exists specifically to prevent overnight climbs without rest. Plan an overnight in a mountain hut, or make it a two-day trip." },
                    { q: "What if the mountain is hidden by cloud?", a: "Expect it — on about two days in three you will not get the full summit. **Oshino Hakkai's spring ponds, the Kawaguchiko ropeway, an onsen and the lakeside** all stand on their own. Build the day so a hidden summit is a disappointment, not a wasted trip." }
                ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "What month gives the best chance of seeing Mount Fuji?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**December, at 84% visibility** in Fuji City's 33-year record. October through February all exceed 65%. **July is worst at 23%** — which means the climbing season is exactly when the mountain is least visible."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How do I get to Kawaguchiko from Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Highway bus from Busta Shinjuku: ~1h 45m, ¥2,200** (¥2,000 online), about twice an hour. That is the sensible default. The direct **Fuji Excursion** train takes ~1h 55m for **¥4,200** — worth it only for luggage or a guaranteed seat. A JR Pass does **not** cover the buses or the Fujikyu line."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is the Mt Fuji Lawson photo spot still blocked?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**No.** The 2.5 m black screen went up in May 2024 and came down in **August 2024**. A low **1.4 m brown barrier** was added in August 2025 to keep people out of the road — **the view is intact** and you shoot over it."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How much does it cost to climb Mount Fuji in 2026?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**¥4,000 per climb on all four trails.** Yoshida was ¥2,000 in 2024 before Yamanashi doubled it for 2025, and Shizuoka introduced its own ¥4,000 fee across Fujinomiya, Gotemba and Subashiri that same year."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "When is the 2026 climbing season?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Yoshida and Subashiri: 1 July to 10 September. Gotemba and Fujinomiya: 10 July to 10 September.** Subashiri moved forward to 1 July for 2026. All dates are weather-dependent."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What are the new climbing rules?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "A **mandatory e-learning module and test**, an **advance QR-code permit**, **gates closed 14:00–03:00** unless you hold a mountain hut booking, and — new for 2026 on Yoshida — a **physical equipment check** for hiking footwear, two-piece rain gear and cold-weather clothing. Fail it and you are turned back with a paid reservation."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can I climb Fuji as a day trip from Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "No. The gate closure from 14:00 exists specifically to prevent overnight climbs without rest. Plan an overnight in a mountain hut, or make it a two-day trip."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What if the mountain is hidden by cloud?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Expect it — on about two days in three you will not get the full summit. **Oshino Hakkai's spring ponds, the Kawaguchiko ropeway, an onsen and the lakeside** all stand on their own. Build the day so a hidden summit is a disappointment, not a wasted trip."
                                                  }
                                        }
                              ]
                    }
          ]
},
                fastFacts: [
                    { icon: 'Star', label: 'Best Visibility', value: 'December (84%) — worst July (23%)' },
                    { icon: 'Wallet', label: 'Bus from Shinjuku', value: '¥2,200, ~1h 45m' },
                    { icon: 'Ticket', label: 'Climbing Fee 2026', value: '¥4,000 all four trails' },
                    { icon: 'Clock', label: 'Best Time of Day', value: 'Morning — cloud builds later' }
                ]
            };

        case "tokyo-food-guide":
            return {
                title: "Tokyo Food Guide: What This City Eats That Nowhere Else Does",
                seoTitle: "Tokyo Food Guide: Edomae & Monja",
                description: "Edomae sushi, monjayaki, Edo soba and the Toyosu tuna auction lottery. Tokyo has 160 Michelin stars — and the best food is often ¥150 at a konbini.",
                heroImage: IMG.food,
                sections: [
                    {
                        title: "Edomae Sushi: Every Technique Was Once a Workaround",
                        icon: "Star",
                        content: "**Edomae** means \"in front of Edo\" — fish from the waters of Tokyo Bay, directly in front of the city. It is Tokyo's own style, and it exists in opposition to Kansai's pressed sushi.\n\nNigiri as we know it took shape in the **Bunsei era, roughly 1804–1830**, and is traditionally credited to **Hanaya Yohei**, who set up a stall near **Ryogoku Bridge around 1824**. His innovation was impatience: rather than wait days for fermented or pressed sushi, he laid the topping straight onto a hand-moulded ball of vinegared rice.\n\n**It was fast food for labourers.** Edo burned down constantly and was a permanent building site full of workers, and sushi carts fed them on the promise of *fast, cheap, delicious*. Edo-period nigiri was **noticeably bigger than modern nigiri**, sized to fill a hungry man for a few sen.\n\nHere is the part worth knowing, because it changes how you taste it. **There was no ice.** Every signature Edomae technique began as a preservation problem:\n\n| Technique | Applied to | Why |\n|---|---|---|\n| ***Zuke*** — soy marinade | tuna | shelf life, and it deepens the flavour |\n| ***Sujime*** — salt then vinegar cure | kohada (gizzard shad) | the signature Edomae fish |\n| ***Niru*** — simmering in sweet sauce | anago (conger eel) | cooked and glazed, served warm |\n\nEven the vinegar in the rice was doing two jobs — sharpening flavour and slowing spoilage. Edo-period shops used ***akazu***, a red vinegar made from sake lees, and some top Tokyo counters still do.\n\nSo when a chef hands you cured kohada rather than raw fish, that is not fussiness. **It is the oldest thing on the menu.**"
                    },
                    {
                        title: "Monjayaki: Tokyo's Own, and Nothing Like Okonomiyaki",
                        icon: "Info",
                        content: "If you have eaten okonomiyaki in Osaka and assume monja is the Tokyo version, you are in for a surprise. **The difference is water.**\n\nMonja batter is loaded with dashi, so it **never sets into a cake** — it stays gooey, almost liquid, on the griddle. You do not plate it. You scrape small amounts off the hot iron with a tiny spatula called a ***hagashi*** and eat straight from the teppan as the edges caramelise. Okonomiyaki is a thick pancake you cut with a spatula; monja is a communal, slightly chaotic thing you pick at for an hour.\n\n**The name is wonderful.** It comes from *mojiyaki* — \"grilled letters.\" Postwar, with paper scarce, children at penny-candy shops were given a small iron plate and flour-and-water batter to **write letters with**, then eat their handwriting.\n\n**Why Tsukishima.** The dish took root in *shitamachi* candy shops in the **1950s**, and Tsukishima's gradually turned into monja restaurants. Today **Monja Street** (Tsukishima Nishinaka-dori) has **over 80 monja specialists** on one strip. Tsukishima Station, Yurakucho or Toei Oedo lines; most places run roughly 11:00 to 20:00.\n\nIt is not refined and it is not photogenic. It is one of the few genuinely Tokyo things left on a plate."
                    },
                    {
                        title: "Why Tokyo Eats Soba and Osaka Eats Udon",
                        icon: "History",
                        content: "*Soba in the East, udon in the West* is a real divide with two real causes.\n\n**The agronomy.** Buckwheat is a famine crop — it grows in poor soil and cooler climates, which suits Kanto. Wheat, and therefore udon, prefers the warmer west.\n\n**The disease.** This is the better story. Soba consumption took off in Edo around **1600** partly as a defence against **beriberi**, a thiamine deficiency. Beriberi came from a diet dependent on **polished white rice**, which is stripped of thiamine — and the cruel twist is that **Edo's population was wealthier than the countryside and so ate more white rice**, making city dwellers *more* vulnerable, not less. It was nicknamed ***Edo wazurai***, \"the Edo affliction.\" Buckwheat is thiamine-rich. The city's noodle of choice was, partly, medicine.\n\n**And the water.** Kanto's water is harder; Kansai's is softer, and soft water pulls umami out of kombu better. So Kanto dashi leans on **katsuobushi** and Kansai on **kombu** — which is exactly why Tokyo soba broth is dark, salty and bonito-forward while Kansai's is pale.\n\nUnder the Tokugawa, every neighbourhood had a soba shop or two, most serving sake as well. They were the local café.\n\n**Old shops still trading:**\n\n| Shop | Founded |\n|---|---|\n| Sarashina Horii, Azabu-Juban | **1789** |\n| Toranomon Osakaya Sunaba | 1872 |\n| Kanda Yabu Soba | 1880 |\n| Kanda Matsuya | 1884 |"
                    },
                    {
                        title: "Tsukiji Did Not Close",
                        icon: "AlertTriangle",
                        image: IMG.food,
                        content: "This is the most common misunderstanding about eating in Tokyo, so it is worth being blunt: **only the inner wholesale market moved to Toyosu in October 2018.** The **Tsukiji Outer Market never moved.** It is exactly where it always was, and it is thriving.\n\nAround **460 shops, restaurants and stalls** line the streets — knives, dried goods, tamagoyaki, sea urchin, tuna, produce. The official branding is *Japan's Food Town*, and it still functions as a place professionals shop, not only a tourist strip.\n\n**Hours:** roughly **06:00–09:00 for trade buyers**, **09:00–14:00 for the general public**, winding down after that. Most shops open around 05:00 and are finished by early afternoon — **come in the morning or don't come**.\n\n**Closed** every **Sunday**, a handful of **Wednesdays** each year following the Tokyo Central Wholesale Market calendar, and around **30 December to 4 January**. Individual shops set their own days too. Check the official calendar for your date rather than trusting a blog's list.\n\nA historical footnote that explains the location: the market moved to Tsukiji in **1935**, after the **1923 Great Kanto Earthquake** destroyed the original at Nihonbashi."
                    },
                    {
                        title: "The Toyosu Tuna Auction: Two Ways In",
                        icon: "Ticket",
                        content: "The auction itself moved to **Toyosu**, and visitors can still watch. There are two tiers and most people don't know about the second.\n\n**Upper observation walkway — free, no booking.** Turn up from **05:00**. You watch through **sealed glass** one floor above the auction floor, with the auctioneers' calls piped through speakers. No lottery, no paperwork.\n\n**Lower deck — free, lottery only.** Down at auction level with **no glass between you and the floor**. Around **100–120 people** get in per morning, rotated through in **10-minute slots between 05:45 and 06:15**, and winners must arrive by **05:30**.\n\n**How the lottery works:** apply at **toyosu.jcdlotterysite.jp**. Applications open roughly **a month ahead — in the first week of the month, for the following month** — and the window runs about seven days. You nominate up to three preferred dates. **Selection is purely random**, not first-come. Winners are notified the week after the window closes, and **assigned dates cannot be changed**. Bring the printed confirmation and your passport.\n\n**Timing:** the auction runs about **05:30–06:30, Monday to Saturday** on market business days. Toyosu is closed **Sundays**, public holidays and certain Wednesdays. Access is Yurikamome to **Shijo-mae**, directly connected.\n\n**If Toyosu felt sterile to you, that changed.** **Toyosu Senkyaku Banrai** opened on **1 February 2024** — an Edo-styled open-air food and shopping street of around **70 stores**, built with timber from Tokyo's Tama region and roof tiles from Awaji Island, plus an onsen complex using hot spring water trucked in from Hakone and Yugawara. It gives Toyosu the browsable street life the old inner market lost."
                    },
                    {
                        title: "160 Michelin Stars — and a ¥150 Rice Ball",
                        icon: "Star",
                        content: "**Tokyo has 160 starred restaurants in the 2026 Michelin Guide** — 12 with three stars, 26 with two, 122 with one. Paris, in the same year's guide, has **127**, with 9 three-stars. Tokyo has held the world's highest star count for **over fifteen years**.\n\nTwo corrections, because both errors are everywhere. You will see \"194 restaurants, 251 stars\" quoted — that counts a wider region and mixes guide editions. And you will see \"more stars than Paris and New York combined,\" which simply **fails arithmetic**. The accurate claim is strong enough: **more starred restaurants than any other city, and more three-star restaurants than Paris.**\n\nNow the other end of the scale, which matters more to most visitors.\n\n**Convenience store food in Japan is genuinely good, and there is a structural reason.** Each store takes **three to four deliveries of fresh prepared food every 24 hours**, with same-day or next-morning expiry — what is on the shelf is hours old. And the big three compete head-on: **7-Eleven** (21,248 stores), **FamilyMart** (16,047) and **Lawson** (13,779) hold about 90% of a 56,000-store market and launch premium lines annually.\n\nWhat to actually buy: **7-Eleven** for onigiri and the *tamago sando* egg sandwich. **Lawson** for desserts — the Premium Roll Cake has sold over **400 million units** since 2009 — and *Karaage-kun* fried chicken. **FamilyMart** for **Famichiki**.\n\nA ¥150 konbini onigiri is not a compromise. It is one of the things Japan is quietly best at."
                    },
                    {
                        title: "Standing Bars and the Alleys",
                        icon: "Map",
                        image: IMG.neon,
                        content: "***Tachinomi*** means standing drinking: no seats, no reservations, no minimum. You stand at the counter, order small, and leave. Roughly **¥300 house wine, ¥400 beer, ¥350 sake** — some of the cheapest decent alcohol in the city, busiest right after work.\n\nThe format has a specific origin. Wartime **alcohol rationing from 1943** forced bars onto a ticket system and **banned patrons from sitting on chairs**, deliberately, to cut how long they stayed. The rationing ended; the standing stayed.\n\n**The four alleys worth your evening:**\n\n| Alley | Where | Size | What it is |\n|---|---|---|---|\n| **Golden Gai** | Shinjuku | **~280 bars**, six alleys | Bars seating 5–12; many themed, some members-only |\n| **Omoide Yokocho** | Shinjuku west | roughly 60–80 shops | Yakitori and offal, smoky, food-led |\n| **Nonbei Yokocho** | beside Shibuya Stn | ~40 bars | Two lanes of wooden two-storey shacks |\n| **Ameyoko** | Ueno–Okachimachi | 400+ shops | Daytime market street with standing bars |\n\nAll four grew from the **postwar black markets**. Omoide Yokocho was nicknamed \"Piss Alley\" because the alley had no toilets; a **1999 fire** destroyed much of it and it was rebuilt. Nonbei Yokocho's shacks were **built informally on JR-owned land**. Ameyoko's name means \"Candy Store Alley,\" after the sweet stalls that appeared during the sugar shortage of the 1940s.\n\n**Golden Gai has posted visitor rules** and they are enforced: **no street smoking, no street drinking, and photography requires permission**. Most bars open around 20:00 and many charge a cover.\n\n**[Nonbei Yokocho](/japan/tokyo/shibuya-crossing-guide)** is the one to walk into if you only do one — it is sixty seconds from Shibuya Crossing and almost nobody who photographs the scramble turns down it.\n\nThree guided ways in: the [Shibuya food walk](/japan/tokyo/tokyo-shibuya-food-walk-thirteen-dishes) with thirteen dishes across three eateries and dessert, the [Shinjuku evening walk](/japan/tokyo/tokyo-shinjuku-evening-food-walk-four-eateries) across four, and — for something entirely different — a [yakatabune houseboat dinner](/japan/tokyo/tokyo-yakatabune-houseboat-cruise-sukiyaki-shamisen) with sukiyaki and live shamisen on Tokyo Bay."
                    },
                    {
                        title: "Three Things That Matter, and a Lot That Doesn't",
                        icon: "CheckCircle2",
                        content: "There is a great deal of anxious etiquette advice about Japan online. Most of it is not worth carrying around. Three things genuinely matter.\n\n**1. Do not tip.** It is not expected anywhere and it confuses staff — it can even read as *\"I was not satisfied.\"* Say **arigatou gozaimasu**. That is the tip.\n\n**2. Carry cash, specifically for the good places.** Japan's cashless ratio reached **58% in 2025**, which means **more than four yen in every ten is still cash**. And the businesses most likely to refuse cards are exactly the ones you came for: independent family-run izakaya, ramen shops with ticket machines, market stalls. A card covers perhaps 85% of tourist spending — but the 15% it misses is disproportionately the memorable food.\n\n**3. At a counter sushi place, be on time.** Courses are synchronised across every seat, so arriving late disrupts the whole room. Beyond that: **eat nigiri with your fingers**, **dip fish-side down** rather than rice-first, eat it immediately, and skip strong cologne.\n\n**And genuinely don't worry about:** slurping — it is **expected** with ramen, soba and udon, and it cools and aerates the noodles. Chopstick minutiae. Whether you bow deeply enough. Nobody is grading you.\n\nThe best way to eat in Tokyo is still to get away from the places that have English menus. A **[food walk through Togoshi Ginza](/japan/tokyo/togoshi-ginza-shotengai-food-tour)** — Tokyo's longest shopping street at 1.3 km and around 400 shops, in residential Shinagawa — is the version of this city where nobody is catering to you, which is rather the point."
                    }
                ],
                faqs: [
                    { q: "Did Tsukiji Market close?", a: "**No.** Only the **inner wholesale market** moved to Toyosu in October 2018. The **Tsukiji Outer Market** never moved — around **460 shops** still trade there. Go **09:00–14:00** for the public window; it is closed Sundays, some Wednesdays and around 30 Dec–4 Jan." },
                    { q: "Can I still see the tuna auction?", a: "Yes, two ways. The **upper observation walkway is free with no booking** — turn up from 05:00 and watch through glass. The **lower deck, at floor level with no glass, is lottery-only**: about 100–120 people a morning, applied for roughly a month ahead at toyosu.jcdlotterysite.jp, selected at random." },
                    { q: "What food is Tokyo specifically known for?", a: "**Edomae sushi** (the Tokyo Bay style, cured and marinated rather than raw), **monjayaki** (a runny griddle dish unique to Tokyo, 80+ shops on Tsukishima's Monja Street), and **soba** — Tokyo is a soba city where Osaka is an udon city." },
                    { q: "What's the difference between monjayaki and okonomiyaki?", a: "**Water.** Monja batter is full of dashi so it **never sets** — it stays gooey and you scrape it off the griddle with a small spatula and eat straight from the iron. Okonomiyaki is a thick pancake you cut and plate. Monja is Tokyo; okonomiyaki is Osaka and Hiroshima." },
                    { q: "How many Michelin stars does Tokyo have?", a: "**160 starred restaurants in the 2026 guide** — 12 three-star, 26 two-star, 122 one-star — against Paris's 127. Tokyo has led the world for over fifteen years. Ignore the \"194 restaurants\" and \"more than Paris and New York combined\" figures; both are wrong." },
                    { q: "Do I need cash in Tokyo?", a: "**Yes.** Japan's cashless ratio was **58% in 2025**, so over 40% of payments are still cash — and card refusal is most likely at small independent izakaya, ramen ticket machines and market stalls. A card covers most spending, but the gap is disproportionately the best food." },
                    { q: "Should I tip in Japan?", a: "**No.** Tipping is not expected anywhere and can be read as dissatisfaction. A spoken *arigatou gozaimasu* is the correct thanks." },
                    { q: "Is it rude to slurp noodles?", a: "The opposite — **slurping ramen, soba and udon is expected**, signals enjoyment, and cools and aerates the noodles as you eat." },
                    { q: "Is convenience store food actually good?", a: "Genuinely, yes. Stores take **three to four fresh-food deliveries every 24 hours** with same-day expiry, and the big three compete hard on quality. Try **7-Eleven** onigiri and egg sandwiches, **Lawson** desserts, **FamilyMart** Famichiki." }
                ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
                    {
                              "@type": "FAQPage",
                              "mainEntity": [
                                        {
                                                  "@type": "Question",
                                                  "name": "Did Tsukiji Market close?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**No.** Only the **inner wholesale market** moved to Toyosu in October 2018. The **Tsukiji Outer Market** never moved — around **460 shops** still trade there. Go **09:00–14:00** for the public window; it is closed Sundays, some Wednesdays and around 30 Dec–4 Jan."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Can I still see the tuna auction?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Yes, two ways. The **upper observation walkway is free with no booking** — turn up from 05:00 and watch through glass. The **lower deck, at floor level with no glass, is lottery-only**: about 100–120 people a morning, applied for roughly a month ahead at toyosu.jcdlotterysite.jp, selected at random."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What food is Tokyo specifically known for?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Edomae sushi** (the Tokyo Bay style, cured and marinated rather than raw), **monjayaki** (a runny griddle dish unique to Tokyo, 80+ shops on Tsukishima's Monja Street), and **soba** — Tokyo is a soba city where Osaka is an udon city."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "What's the difference between monjayaki and okonomiyaki?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Water.** Monja batter is full of dashi so it **never sets** — it stays gooey and you scrape it off the griddle with a small spatula and eat straight from the iron. Okonomiyaki is a thick pancake you cut and plate. Monja is Tokyo; okonomiyaki is Osaka and Hiroshima."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "How many Michelin stars does Tokyo have?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**160 starred restaurants in the 2026 guide** — 12 three-star, 26 two-star, 122 one-star — against Paris's 127. Tokyo has led the world for over fifteen years. Ignore the \"194 restaurants\" and \"more than Paris and New York combined\" figures; both are wrong."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Do I need cash in Tokyo?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**Yes.** Japan's cashless ratio was **58% in 2025**, so over 40% of payments are still cash — and card refusal is most likely at small independent izakaya, ramen ticket machines and market stalls. A card covers most spending, but the gap is disproportionately the best food."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Should I tip in Japan?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "**No.** Tipping is not expected anywhere and can be read as dissatisfaction. A spoken *arigatou gozaimasu* is the correct thanks."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is it rude to slurp noodles?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "The opposite — **slurping ramen, soba and udon is expected**, signals enjoyment, and cools and aerates the noodles as you eat."
                                                  }
                                        },
                                        {
                                                  "@type": "Question",
                                                  "name": "Is convenience store food actually good?",
                                                  "acceptedAnswer": {
                                                            "@type": "Answer",
                                                            "text": "Genuinely, yes. Stores take **three to four fresh-food deliveries every 24 hours** with same-day expiry, and the big three compete hard on quality. Try **7-Eleven** onigiri and egg sandwiches, **Lawson** desserts, **FamilyMart** Famichiki."
                                                  }
                                        }
                              ]
                    }
          ]
},
                fastFacts: [
                    { icon: 'Star', label: 'Michelin Stars', value: '160 restaurants — most of any city' },
                    { icon: 'Map', label: 'Tsukiji Outer', value: 'Never moved — ~460 shops' },
                    { icon: 'Ticket', label: 'Tuna Auction', value: 'Free upper deck, lottery for lower' },
                    { icon: 'Wallet', label: 'Cash', value: '42% of payments — carry some' }
                ]
            };

        case "senso-ji-asakusa-guide":
      return {
        title: "Senso-ji and Asakusa: Tokyo's Oldest Temple, and When to Go",
        seoTitle: "Senso-ji Asakusa Guide",
        description: "Senso-ji is open 24 hours and the shopping street in front of it is not. That gap is the whole trick to visiting Asakusa well.",
        fastFacts: [
          { icon: "landmark", label: "Founded", value: "628 CE — Tokyo's oldest temple, predating the city itself" },
          { icon: "clock", label: "Grounds", value: "Open 24 hours; the main hall opens around 6am (6:30 in winter)" },
          { icon: "store", label: "Nakamise-dori", value: "About 250 m of stalls; most shut by early evening" },
          { icon: "users", label: "Visitors", value: "One of the most visited religious sites in the world" },
        ],
        sections: [
          {
            title: "The Grounds Never Close",
            icon: "moon",
            content: "Senso-ji's outer grounds are **open around the clock**, and the Kaminarimon gate, the five-storey pagoda and the main hall are lit at night. The main hall itself opens at about 6am, 6:30 in winter, and closes at 5pm.\n\nThat means there are two completely different Asakusas. The daytime one is among the busiest religious sites on earth, with the 250-metre Nakamise-dori shopping street moving at a shuffle. The night one — after about 8pm, once the stalls have shuttered — is a lit, empty temple complex you can walk through alone.\n\nMost visitors only ever see the first. If Asakusa is on your list and your schedule is flexible, go late. The photographs are better, the place is quiet, and it costs nothing.",
            tourCard: CARD.fullDay,
          },
          {
            title: "Nakamise-dori Is Older Than It Looks",
            icon: "store",
            content: "The stall street running from the Kaminarimon gate to the temple is not a modern tourist invention. Shops have traded on this approach since the late 1600s, when local residents were granted the right to sell to pilgrims in exchange for cleaning the grounds.\n\nWhat to actually buy: **ningyo-yaki**, small sponge cakes filled with red bean and pressed in moulds, sold hot; **kaminari-okoshi**, a hard puffed-rice sweet named after the thunder gate; and *senbei* rice crackers grilled in front of you.\n\nA note that saves annoyance: eating while walking down Nakamise is discouraged and several shops ask you not to. Buy, step aside, eat, then carry on. The street is narrow and it is a temple approach, not a food court.",
            tourCard: CARD.food,
          },
          {
            title: "The Streets Behind Are the Better Half",
            icon: "footprints",
            content: "Almost everyone walks the same line — gate, stall street, temple, back out. Step one street sideways and the crowd disappears.\n\n**Denboin-dori**, running west off Nakamise, is a short street dressed in Edo-period shopfronts. The blocks north and east of the temple hold *senbei* makers, knife shops, and Japan's oldest amusement park, **Hanayashiki**, opened in 1853 and still running a rollercoaster through a gap between buildings.\n\nAsakusa is also the best place in Tokyo to see genuine craft supply shops — **Kappabashi**, the restaurant-supply street, is a ten-minute walk and is where the city's kitchens buy their knives, ceramics and the plastic food models that sit in restaurant windows.",
            tourCard: CARD.yanaka,
          },
          {
            title: "Getting There and What to Pair It With",
            icon: "train",
            content: "Asakusa station is served by the Ginza, Asakusa and Tobu lines. The **Ginza line** is the oldest subway line in Asia, opened in 1927 between here and Ueno, which is a small piece of trivia that becomes obvious once you see the station's age.\n\nThe natural pairing is the river. A **water bus** runs from Asakusa down the Sumida to Hamarikyu Gardens and Odaiba, and it is a far better way to move through Tokyo than another subway ride. **Tokyo Skytree** is one stop away and visible from the temple grounds.\n\nFor a full day, Asakusa in the early morning, Yanaka's old lanes at midday and Akihabara or Ueno in the afternoon covers the eastern, older half of Tokyo that most first-time itineraries skip in favour of Shibuya and Shinjuku.\n\nAsakusa holds most of our hands-on sessions: the [samurai sword lesson with armour](/japan/tokyo/tokyo-asakusa-samurai-sword-lesson-armour-museum), the [coin ring workshop](/japan/tokyo/tokyo-asakusa-coin-ring-making-workshop), [sushi making with vegan and halal menus](/japan/tokyo/tokyo-asakusa-sushi-making-class-vegan-halal-options) and [full-day kimono rental](/japan/tokyo/tokyo-asakusa-kimono-yukata-rental-full-day).",
            tourCard: CARD.ebike,
          },
        ],
        faqs: [
          { q: "What time does Senso-ji open?", a: "The outer grounds are open 24 hours and lit at night. The main hall opens around 6am — 6:30 in winter — and closes at 5pm. The Nakamise stall street mostly shuts by early evening." },
          { q: "When is the best time to visit Asakusa?", a: "Early morning or after about 8pm. In daylight it is one of the busiest religious sites in the world; at night the lit temple complex is often close to empty because the grounds never close." },
          { q: "Can you eat while walking on Nakamise-dori?", a: "It is discouraged and several shops ask you not to. Buy, step aside to eat, then continue — the street is narrow and it is a temple approach." },
          { q: "What should I combine with Senso-ji?", a: "Kappabashi restaurant-supply street and Hanayashiki, both a short walk; Tokyo Skytree one stop away; or the Sumida river water bus down to Hamarikyu Gardens and Odaiba." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What time does Senso-ji open?", acceptedAnswer: { "@type": "Answer", text: "The outer grounds are open 24 hours and lit at night. The main hall opens around 6am — 6:30 in winter — and closes at 5pm. The Nakamise stall street mostly shuts by early evening." } },
            { "@type": "Question", name: "When is the best time to visit Asakusa?", acceptedAnswer: { "@type": "Answer", text: "Early morning or after about 8pm. In daylight it is one of the busiest religious sites in the world; at night the lit temple complex is often close to empty because the grounds never close." } },
            { "@type": "Question", name: "Can you eat while walking on Nakamise-dori?", acceptedAnswer: { "@type": "Answer", text: "It is discouraged and several shops ask you not to. Buy, step aside to eat, then continue — the street is narrow and it is a temple approach." } },
            { "@type": "Question", name: "What should I combine with Senso-ji?", acceptedAnswer: { "@type": "Answer", text: "Kappabashi restaurant-supply street and Hanayashiki, both a short walk; Tokyo Skytree one stop away; or the Sumida river water bus down to Hamarikyu Gardens and Odaiba." } },
          ],
        },
        heroImage: CARD.fullDay.image,
      };

    case "tsukiji-toyosu-market-guide":
      return {
        title: "Tsukiji or Toyosu? Both Exist — Here Is Which One You Want",
        seoTitle: "Tsukiji vs Toyosu Market Guide",
        description: "The wholesale market moved to Toyosu in 2018. The Tsukiji outer market did not move and is still open. People book the wrong one constantly.",
        fastFacts: [
          { icon: "alert-triangle", label: "The split", value: "Wholesale market moved to Toyosu in October 2018; Tsukiji outer market stayed" },
          { icon: "fish", label: "Tuna auction", value: "Toyosu only, from an observation deck, very early morning" },
          { icon: "utensils", label: "Eating and browsing", value: "Tsukiji outer market — hundreds of stalls and small restaurants" },
          { icon: "clock", label: "Timing", value: "Both are morning places. Toyosu auction viewing starts around 5:30am" },
        ],
        sections: [
          {
            title: "The Move That Confused Everyone",
            icon: "alert-triangle",
            content: "In **October 2018** Tokyo's wholesale fish market — the tuna auctions, the licensed traders, the forklifts — relocated from Tsukiji to a purpose-built site at **Toyosu**, about two kilometres away.\n\nWhat did not move is the **Tsukiji outer market**, the dense grid of shops and small restaurants that grew up around the wholesale operation. It is still there, still open, still busy.\n\nSo 'is Tsukiji closed?' has a confusing answer: the market that made it famous is gone, and the market most visitors actually wanted is not. Guides written before 2018 and articles that never got updated are why people still turn up at Tsukiji expecting an auction, or at Toyosu expecting street food.",
            tourCard: CARD.food,
          },
          {
            title: "Go to Tsukiji If You Want to Eat",
            icon: "utensils",
            content: "For almost every visitor, **Tsukiji outer market is the right choice**. It is hundreds of stalls and counter restaurants packed into a few blocks — sushi, grilled scallops, tamagoyaki on sticks, uni, knives, dried goods, tea.\n\nIt runs on a morning rhythm. Most places open early and start closing from early afternoon, and a fair number shut on Sundays and Wednesdays, which catches people out. Aim to arrive between 8 and 10am.\n\nIt is now unambiguously a visitor destination rather than a trade market, and prices reflect that. It is still very good food, and the sheer density of it — a sushi counter with eight seats wedged between a knife shop and a dried-fish stall — is the experience.",
            tourCard: CARD.food,
          },
          {
            title: "Go to Toyosu If You Want the Auction",
            icon: "fish",
            content: "Toyosu is a modern, enclosed facility, and visiting it is a different proposition: you watch the working market through glass, from **observation decks and corridors**, rather than walking among it.\n\nThe **tuna auction** is the draw and it is early — viewing from the upper deck starts around 5:30am. There is also a limited number of closer, lower-deck places allocated by advance application, which is the version people mean when they talk about 'getting into' the auction.\n\nToyosu has its own restaurants, including relocated Tsukiji institutions, and a newer market-and-hot-spring complex next door. It is clean, organised and slightly sterile compared with Tsukiji's alleys — which is exactly what a modern food-safety facility is supposed to be.\n\nIt is reached on the **Yurikamome** line, the driverless elevated train from Shimbashi, which is a decent ride in itself.",
            tourCard: CARD.halfDay,
          },
          {
            title: "Doing Both in One Morning",
            icon: "route",
            content: "They are close enough to combine and the order matters. **Toyosu first**, for the auction viewing at dawn, then back to **Tsukiji** for breakfast at around 8am when the outer market is hitting its stride.\n\nThat sequence works because Toyosu's interesting hour is over before Tsukiji's begins. Reversing it means arriving at Toyosu after the auction has finished, which leaves you looking at an empty hall through glass.\n\nIf you only have one morning and are not specifically interested in the auction, skip Toyosu entirely. Tsukiji's outer market is more enjoyable, easier to reach, and does not require being awake at 4:30am.\n\nIf a 5 AM start alone sounds like a lot to organise, our [Toyosu tuna auction and Tsukiji walk](/japan/tokyo/tokyo-toyosu-tuna-auction-tsukiji-market-tour) covers both with a guide who reads the auctioneers' hand signals for you in real time, and includes the transport between the two markets.",
            tourCard: CARD.fullDay,
          },
        ],
        faqs: [
          { q: "Is Tsukiji market closed?", a: "The wholesale market moved to Toyosu in October 2018, but the Tsukiji outer market — the shops and small restaurants — never moved and is still open and busy." },
          { q: "Where is the tuna auction now?", a: "At Toyosu, viewed through glass from observation decks, with viewing starting around 5:30am. A limited number of closer lower-deck spots are allocated by advance application." },
          { q: "Should I go to Tsukiji or Toyosu?", a: "Tsukiji outer market if you want to eat and browse — it is denser, easier to reach and more enjoyable. Toyosu if the tuna auction is specifically what you came for." },
          { q: "What time should I visit Tsukiji outer market?", a: "Between about 8 and 10am. It runs on a morning rhythm and many stalls start closing in the early afternoon. A number also close on Sundays and Wednesdays." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Tsukiji market closed?", acceptedAnswer: { "@type": "Answer", text: "The wholesale market moved to Toyosu in October 2018, but the Tsukiji outer market — the shops and small restaurants — never moved and is still open and busy." } },
            { "@type": "Question", name: "Where is the tuna auction now?", acceptedAnswer: { "@type": "Answer", text: "At Toyosu, viewed through glass from observation decks, with viewing starting around 5:30am. A limited number of closer lower-deck spots are allocated by advance application." } },
            { "@type": "Question", name: "Should I go to Tsukiji or Toyosu?", acceptedAnswer: { "@type": "Answer", text: "Tsukiji outer market if you want to eat and browse — it is denser, easier to reach and more enjoyable. Toyosu if the tuna auction is specifically what you came for." } },
            { "@type": "Question", name: "What time should I visit Tsukiji outer market?", acceptedAnswer: { "@type": "Answer", text: "Between about 8 and 10am. It runs on a morning rhythm and many stalls start closing in the early afternoon. A number also close on Sundays and Wednesdays." } },
          ],
        },
        heroImage: CARD.food.image,
      };

    case "teamlab-tokyo-guide":
      return {
        title: "teamLab in Tokyo: Two Museums, and Which One to Book",
        seoTitle: "teamLab Tokyo Guide",
        description: "Borderless in Azabudai Hills and Planets in Toyosu are separate museums with separate tickets. What each is like, and how far ahead to book.",
        fastFacts: [
          { icon: "map-pin", label: "Borderless", value: "Azabudai Hills, central Tokyo — a wandering museum with no fixed route" },
          { icon: "droplet", label: "Planets", value: "Toyosu — barefoot, and you walk through knee-deep water" },
          { icon: "ticket", label: "Booking", value: "Timed tickets, released around two months ahead, and they sell out" },
          { icon: "alert-triangle", label: "Common error", value: "They are different venues. One ticket does not cover both" },
        ],
        sections: [
          {
            title: "They Are Two Different Museums",
            icon: "alert-triangle",
            content: "This is the mistake people make, and it usually costs a booking. **teamLab Borderless** and **teamLab Planets** are separate museums, in different parts of Tokyo, with separate tickets.\n\n**Borderless** sits in **Azabudai Hills** in central Tokyo. Its concept is that the artworks are not confined to rooms — they wander between spaces, cross walls, and interact with each other, so there is no set route and no map. You are meant to get lost in it.\n\n**Planets** is out at **Toyosu**, near the fish market. You go **barefoot**, and several rooms involve walking through water up to your knees. It is more of a sequence — four main exhibition spaces you pass through in order — and physically a more unusual experience than Borderless.\n\nMost people who have time for one pick Borderless for scale and Planets for novelty. Doing both in a day is possible but they are on opposite sides of the city centre.",
            tourCard: CARD.neon,
          },
          {
            title: "Book Early, and Pick Your Slot Carefully",
            icon: "ticket",
            content: "Both venues run **timed entry** and both regularly sell out, especially at weekends and through holiday periods. Tickets are typically released around **two months ahead** and are limited per slot.\n\nBook online before you fly, not when you arrive. Same-day tickets exist in theory and are usually gone in practice.\n\nOn slot choice: these are dark, mirrored, heavily photographed spaces, and the crowd density inside changes the experience more than at a conventional museum. Earlier slots on weekdays are noticeably calmer than evening or weekend ones.\n\nPractical notes: at **Planets**, wear or bring shorts — you will be rolling trousers up, and lockers and rinse facilities are provided. Skirts and dresses are a problem in a building full of mirrored floors, which the venue itself warns about. At both, phone in hand is standard, but the works are better looked at than photographed.",
            tourCard: CARD.halfDay,
          },
          {
            title: "Is It Worth It?",
            icon: "lightbulb",
            content: "Honest answer: it is one of the few things in Tokyo that is genuinely unlike anything you can see elsewhere, and it is also the most photographed and most hyped attraction in the city.\n\nWhat it does well is scale and immersion — rooms where projected flowers bloom and die on your body as you stand still, a hall of hanging lights that respond to movement, a water room where projected koi turn into flowers when they touch you. There is real technical craft in it.\n\nWhat it is not is a museum with information, context or anything to read. You walk through effects. Some people find ninety minutes plenty and others stay three hours.\n\nIf your trip is short and you are choosing between teamLab and, say, an early morning at Senso-ji or a day trip to Nikko, it is worth being clear-eyed: teamLab is spectacular and it is not Japan-specific in any deep sense. Book it because you want to see the art, not because it tops a list.",
            tourCard: CARD.nightBike,
          },
          {
            title: "Getting to Each One",
            icon: "train",
            content: "**Borderless** is at Azabudai Hills, walkable from Kamiyacho or Roppongi-itchome stations on the Hibiya and Namboku lines. It is central, so it slots into a normal Tokyo day — Roppongi, Tokyo Tower and Azabudai are all in the same pocket.\n\n**Planets** is at Shin-Toyosu on the **Yurikamome** driverless line, or Toyosu on the Yurakucho line. It pairs naturally with **Toyosu fish market** in the morning, since they are minutes apart — auction at dawn, breakfast, then Planets when it opens.\n\nAllow a good two hours inside either, plus queueing at entry even with a timed ticket.",
            tourCard: CARD.nightCar,
          },
        ],
        faqs: [
          { q: "What is the difference between teamLab Borderless and teamLab Planets?", a: "They are separate museums with separate tickets. Borderless is in Azabudai Hills in central Tokyo, a wandering museum with no fixed route where artworks move between rooms. Planets is in Toyosu, where you go barefoot and walk through knee-deep water across four exhibition spaces." },
          { q: "How far in advance should I book teamLab tickets?", a: "As early as you can. Timed tickets are typically released around two months ahead, are limited per slot, and sell out — particularly at weekends and in holiday periods. Do not rely on same-day availability." },
          { q: "What should I wear to teamLab Planets?", a: "Shorts or trousers you can roll up, because several rooms involve walking through water up to the knee. Avoid skirts and dresses — much of the venue has mirrored floors. Lockers and rinse facilities are provided." },
          { q: "Can I visit both teamLab museums in one day?", a: "Yes, but they are on opposite sides of central Tokyo and each needs about two hours plus entry queueing. Planets pairs more naturally with Toyosu fish market in the morning." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is the difference between teamLab Borderless and teamLab Planets?", acceptedAnswer: { "@type": "Answer", text: "They are separate museums with separate tickets. Borderless is in Azabudai Hills in central Tokyo, a wandering museum with no fixed route where artworks move between rooms. Planets is in Toyosu, where you go barefoot and walk through knee-deep water across four exhibition spaces." } },
            { "@type": "Question", name: "How far in advance should I book teamLab tickets?", acceptedAnswer: { "@type": "Answer", text: "As early as you can. Timed tickets are typically released around two months ahead, are limited per slot, and sell out — particularly at weekends and in holiday periods. Do not rely on same-day availability." } },
            { "@type": "Question", name: "What should I wear to teamLab Planets?", acceptedAnswer: { "@type": "Answer", text: "Shorts or trousers you can roll up, because several rooms involve walking through water up to the knee. Avoid skirts and dresses — much of the venue has mirrored floors. Lockers and rinse facilities are provided." } },
            { "@type": "Question", name: "Can I visit both teamLab museums in one day?", acceptedAnswer: { "@type": "Answer", text: "Yes, but they are on opposite sides of central Tokyo and each needs about two hours plus entry queueing. Planets pairs more naturally with Toyosu fish market in the morning." } },
          ],
        },
        heroImage: CARD.neon.image,
      };

    case "shinjuku-nightlife-guide":
      return {
        title: "Shinjuku After Dark: Golden Gai, Omoide Yokocho and the Rules",
        seoTitle: "Shinjuku Nightlife Guide",
        description: "Six-seat bars in wooden alleys, cover charges nobody warns you about, and the one district in Shinjuku to be careful in.",
        fastFacts: [
          { icon: "wine", label: "Golden Gai", value: "About 200 tiny bars across six lanes; many seat five or six people" },
          { icon: "wallet", label: "Cover charge", value: "Common in Golden Gai — typically posted at the door; check before entering" },
          { icon: "flame", label: "Omoide Yokocho", value: "'Memory Lane' — yakitori grills under the tracks, cash-friendly, no cover" },
          { icon: "alert-triangle", label: "Kabukicho", value: "Fine to walk through; ignore street touts entirely" },
        ],
        sections: [
          {
            title: "Golden Gai: Small Bars, and a Cover Charge",
            icon: "wine",
            content: "**Golden Gai** is six narrow lanes holding roughly two hundred bars, most of them the size of a garden shed with five or six stools. Each has an owner, a theme and a regular crowd — one plays only punk, another is decorated entirely in film posters.\n\nThe thing to know before you walk in: **many charge a cover**, typically a few hundred to a thousand yen per person on top of drinks. It is usually posted on the door, often in English. It is not a scam; it is how a bar with six seats survives. But turning up unaware and being charged feels like one, which is why people complain about it online.\n\nSome bars are explicitly regulars-only and will have a sign saying so. Respect it rather than testing it. Plenty of others actively welcome visitors and say so on the door. Read doors before opening them and Golden Gai is one of the best nights out in Tokyo.",
            tourCard: CARD.nightBike,
          },
          {
            title: "Omoide Yokocho Is the Easier Option",
            icon: "flame",
            content: "On the other side of Shinjuku station, **Omoide Yokocho** — 'Memory Lane' — is a cluster of tiny yakitori and offal grills packed under and beside the railway tracks. Smoke, plastic stools, laminated menus, trains overhead.\n\nIt is more approachable than Golden Gai: you are eating rather than committing to a bar, cover charges are not the norm, and the turnover is fast enough that a seat opens up if you wait. Prices are per skewer and add up quickly, which is normal.\n\nIt is also very small and very popular, so it is standing-room busy from about 7pm. Going at 5:30 or after 10 is the difference between sitting down and hovering.",
            tourCard: CARD.food,
          },
          {
            title: "Kabukicho, Honestly",
            icon: "alert-triangle",
            content: "**Kabukicho** is Tokyo's largest entertainment district and it has a reputation that is both overstated and worth taking seriously in one specific way.\n\nWalking through it is fine. It is brightly lit, busy until very late, heavily policed, and full of ordinary restaurants, cinemas and karaoke. Violent crime against visitors is rare.\n\nThe actual risk is **touts**. Men on the street offering to take you to a bar or club are the problem — the pattern is a quoted price that becomes an enormous bill, with pressure to pay. The rule is simple and absolute: **never follow a tout, and never enter a bar you were led to on the street.** Choose your own venue, ideally one at street level with visible prices.\n\nFollow that one rule and Kabukicho is just a loud neighbourhood. Ignore it and it is the most common way visitors lose money in Tokyo.\n\nIf you want a fixed thing to do in the middle of it rather than wandering, the [Kabukicho samurai show](/japan/tokyo/tokyo-shinjuku-samurai-restaurant-show-two-drinks) runs ninety minutes with two drinks included, a few minutes from the station's east exit.",
            tourCard: CARD.ghost,
          },
          {
            title: "How to Actually Plan the Night",
            icon: "route",
            content: "A workable Shinjuku evening: eat early at **Omoide Yokocho** around 6pm before it jams, then walk over to **Golden Gai** at about 9 when the bars have opened properly — many do not open until 8 or 9, which catches people out.\n\nIf you want a view first, the **Tokyo Metropolitan Government Building** observatory is free and open in the evening, which makes it the best-value skyline view in the city.\n\nOne practical warning: **Shinjuku station is the busiest railway station in the world** and has well over a hundred exits. Agreeing to meet someone 'at Shinjuku station' is a mistake. Pick a specific exit, and note which one you came out of before you start drinking — last trains run around midnight, and getting back to the right platform is harder than it sounds at 11:45pm.",
            tourCard: CARD.nightCar,
          },
        ],
        faqs: [
          { q: "Do Golden Gai bars charge a cover?", a: "Many do — typically a few hundred to a thousand yen per person on top of drinks, usually posted at the door. It is standard practice for bars with only five or six seats, not a scam, but check the door before going in." },
          { q: "Is Kabukicho safe for tourists?", a: "Walking through it is fine — it is busy, well lit and heavily policed. The real risk is street touts offering to take you to a bar. Never follow one and never enter a venue you were led to on the street; that is how visitors end up with enormous bills." },
          { q: "What is the difference between Golden Gai and Omoide Yokocho?", a: "Golden Gai is about 200 tiny themed bars across six lanes, often with a cover charge. Omoide Yokocho is a cluster of yakitori grills under the railway tracks — food-led, no cover as a rule, and easier to walk into." },
          { q: "What time do Golden Gai bars open?", a: "Many do not open until 8 or 9pm, so arriving at 7 often means finding shutters down. Eat first at Omoide Yokocho and move over later." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Do Golden Gai bars charge a cover?", acceptedAnswer: { "@type": "Answer", text: "Many do — typically a few hundred to a thousand yen per person on top of drinks, usually posted at the door. It is standard practice for bars with only five or six seats, not a scam, but check the door before going in." } },
            { "@type": "Question", name: "Is Kabukicho safe for tourists?", acceptedAnswer: { "@type": "Answer", text: "Walking through it is fine — it is busy, well lit and heavily policed. The real risk is street touts offering to take you to a bar. Never follow one and never enter a venue you were led to on the street; that is how visitors end up with enormous bills." } },
            { "@type": "Question", name: "What is the difference between Golden Gai and Omoide Yokocho?", acceptedAnswer: { "@type": "Answer", text: "Golden Gai is about 200 tiny themed bars across six lanes, often with a cover charge. Omoide Yokocho is a cluster of yakitori grills under the railway tracks — food-led, no cover as a rule, and easier to walk into." } },
            { "@type": "Question", name: "What time do Golden Gai bars open?", acceptedAnswer: { "@type": "Answer", text: "Many do not open until 8 or 9pm, so arriving at 7 often means finding shutters down. Eat first at Omoide Yokocho and move over later." } },
          ],
        },
        heroImage: CARD.nightBike.image,
      };

    case "tokyo-day-trips":
      return {
        title: "Day Trips from Tokyo: Nikko, Kamakura, Hakone and the Snow Monkeys",
        seoTitle: "Day Trips from Tokyo",
        description: "Four genuinely different day trips within reach of Tokyo, what each is actually for, and how long you really need.",
        fastFacts: [
          { icon: "landmark", label: "Nikko", value: "About 2 hours — carved shrines and mountain forest" },
          { icon: "waves", label: "Kamakura", value: "About 1 hour — Great Buddha, temples and the sea" },
          { icon: "mountain", label: "Hakone", value: "About 1.5 hours — onsen, Lake Ashi and Fuji views" },
          { icon: "snowflake", label: "Snow monkeys", value: "About 4 hours each way — a long day, best done privately" },
        ],
        sections: [
          {
            title: "Kamakura Is the Easy One",
            icon: "waves",
            content: "An hour south of Tokyo, **Kamakura** was Japan's political capital in the twelfth and thirteenth centuries, and it kept the temples to prove it. It is the least effortful day trip on this list and the one to pick if you only have one spare day.\n\nThe **Great Buddha** at Kotoku-in is the headline — a 13-metre bronze figure that has sat outdoors since a tsunami destroyed the hall around it in 1498. **Hase-dera** is next door and has the better views. **Hokoku-ji**, the bamboo temple, is quieter than Kyoto's Arashiyama and lets you drink matcha inside the grove.\n\nIt also has a coastline. The **Enoden**, a single-track tram line, runs between the temples and the sea to Enoshima island, and the stretch where it emerges beside the beach is one of the best short train rides in Japan.\n\nThe [Kamakura and Enoshima coach day](/japan/tokyo/kamakura-enoshima-day-trip-from-tokyo-enoden-train) includes the Enoden coastal train, which is the part of that day worth planning around. If you would rather go much further, the [Hiroshima and Miyajima day by Shinkansen](/japan/tokyo/hiroshima-miyajima-day-trip-from-tokyo-shinkansen) is a sixteen-hour version of the same idea.",
            tourCard: CARD.halfDay,
          },
          {
            title: "Nikko Is the Spectacular One",
            icon: "landmark",
            content: "**Nikko**, two hours north, is a different register entirely: **Tosho-gu**, the mausoleum of Tokugawa Ieyasu, is the most elaborately decorated religious complex in Japan — gold leaf, lacquer and thousands of carvings including the original three wise monkeys.\n\nIt sits in cedar forest in the mountains, which is the other half of the appeal. Beyond the shrines, **Lake Chuzenji** and **Kegon Falls** are up a switchback road above the town, reachable by bus.\n\nBe realistic about the day. Two hours each way plus the shrine complex fills a day on its own; adding the lake and falls makes it a long one. Autumn colour here peaks earlier than Tokyo's — October rather than late November — and the mountain road gets seriously congested in that window.\n\nOur [Nikko coach day](/japan/tokyo/nikko-day-trip-from-tokyo-toshogu-kegon-falls) covers Toshogu, Lake Chuzenji and Kegon Falls with a bilingual guide, and includes the shrine admission on the options that carry it.",
            tourCard: CARD.fullDay,
          },
          {
            title: "Hakone Is for Fuji and Hot Springs",
            icon: "mountain",
            content: "**Hakone** is the classic onsen escape and the most reliable place near Tokyo to see **Mount Fuji** — with the standing caveat that Fuji is frequently hidden by cloud, and clear views are far more likely in the colder months than in summer.\n\nThe standard route is a loop rather than a there-and-back: mountain railway, cable car, ropeway over the sulphur vents at Owakudani, a boat across **Lake Ashi**, and a bus back. The Hakone Free Pass covers the whole sequence and is worth it if you do the loop.\n\nIt works as a day trip and it is better as an overnight, because the point of Hakone is the hot springs and you cannot properly use those on a schedule. If you only have a day, prioritise the loop and accept that you are sightseeing rather than relaxing.",
            tourCard: CARD.halfDay,
          },
          {
            title: "The Snow Monkeys Are a Long Way",
            icon: "snowflake",
            content: "**Jigokudani**, where Japanese macaques sit in a hot spring pool in the snow, is in Nagano — roughly four hours each way by train and bus from Tokyo, plus a 1.6 km walk through forest to the park itself.\n\nThat makes it a genuine full-day commitment, and it is the trip most often underestimated. It is also seasonal in practice: the monkeys use the pool year-round but the snow that makes the photographs is a **winter** phenomenon, roughly December to March.\n\nBecause the connections are tight and the walk is at the end, this is the one day trip on this list where a private car or an organised trip earns its cost — a missed bus in Nagano is not easily recovered. Combining it with **Zenko-ji temple** in Nagano city makes the distance worth more.",
            tourCard: CARD.snowMonkey,
          },
        ],
        faqs: [
          { q: "What is the best day trip from Tokyo?", a: "Kamakura if you have one spare day — about an hour away, with the Great Buddha, temples, a bamboo grove and a coastline. Nikko for the most spectacular shrines, Hakone for onsen and Mount Fuji, and Jigokudani for the snow monkeys if you can give it a full day." },
          { q: "How long does the snow monkey park take from Tokyo?", a: "Roughly four hours each way by train and bus, plus a 1.6 km walk to the park — a full day. The monkeys use the hot spring year-round but the snow scenes are a winter phenomenon, roughly December to March." },
          { q: "Can you see Mount Fuji from Hakone?", a: "Often, but not reliably — cloud hides it frequently, and clear views are much more likely in the colder months than in summer. The Hakone loop of railway, ropeway and Lake Ashi boat gives several chances at it in one day." },
          { q: "Is Nikko doable as a day trip from Tokyo?", a: "Yes — about two hours each way. The Tosho-gu shrine complex alone fills the day; adding Lake Chuzenji and Kegon Falls makes it a long one. Autumn colour peaks here in October, earlier than Tokyo." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is the best day trip from Tokyo?", acceptedAnswer: { "@type": "Answer", text: "Kamakura if you have one spare day — about an hour away, with the Great Buddha, temples, a bamboo grove and a coastline. Nikko for the most spectacular shrines, Hakone for onsen and Mount Fuji, and Jigokudani for the snow monkeys if you can give it a full day." } },
            { "@type": "Question", name: "How long does the snow monkey park take from Tokyo?", acceptedAnswer: { "@type": "Answer", text: "Roughly four hours each way by train and bus, plus a 1.6 km walk to the park — a full day. The monkeys use the hot spring year-round but the snow scenes are a winter phenomenon, roughly December to March." } },
            { "@type": "Question", name: "Can you see Mount Fuji from Hakone?", acceptedAnswer: { "@type": "Answer", text: "Often, but not reliably — cloud hides it frequently, and clear views are much more likely in the colder months than in summer. The Hakone loop of railway, ropeway and Lake Ashi boat gives several chances at it in one day." } },
            { "@type": "Question", name: "Is Nikko doable as a day trip from Tokyo?", acceptedAnswer: { "@type": "Answer", text: "Yes — about two hours each way. The Tosho-gu shrine complex alone fills the day; adding Lake Chuzenji and Kegon Falls makes it a long one. Autumn colour peaks here in October, earlier than Tokyo." } },
          ],
        },
        heroImage: CARD.halfDay.image,
      };
    case "tokyo-sumo-guide":
      return {
        title: "Sumo in Tokyo: Tournaments, Stable Practice and the Shows That Run Year-Round",
        seoTitle: "Sumo in Tokyo Guide (2026)",
        description: "Tokyo hosts three of the six annual sumo tournaments, and they sell out. What to do in the other nine months — morning practice at a stable, and the ring shows that run daily.",
        fastFacts: [
          { icon: "Calendar", label: "Tokyo tournaments", value: "January, May and September" },
          { icon: "MapPin", label: "Tournament venue", value: "Ryogoku Kokugikan" },
          { icon: "Clock", label: "Tournament length", value: "15 days, top division from around 16:00" },
          { icon: "Star", label: "Year-round option", value: "Ring shows and stable morning practice" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "Sumo has **six official tournaments a year, fifteen days each**, and **three of them are in Tokyo** — January, May and September — at the **Ryogoku Kokugikan**. The other three are in Osaka in March, Nagoya in July and Fukuoka in November.\n\nThat means for roughly nine months of the year there is no tournament happening in Tokyo at all, and even during one, the good days sell out. This is the single most common disappointment among visitors who assume sumo is something you can simply go and watch.\n\nThere are two workable answers when your dates do not line up.\n\n**Morning practice at a stable.** Wrestlers live and train in a heya, and training runs early every morning outside tournament periods. It is the real thing — drills, collisions, correction — and access is arranged rather than bought at a door. Our [morning practice visit in Kiyosumi-Shirakawa](/japan/tokyo/tokyo-sumo-morning-practice-training-stable) is the closest you get to sumo as it actually exists.\n\n**A ring show.** Several venues in Tokyo run demonstrations with professional or retired wrestlers, with the rituals explained in English and a chance to enter the ring yourself. These are entertainment rather than competition and they say so, but they are close-range, they run daily, and they are the only sumo most visitors will realistically see.",
            tourCard: TOUR_CARD_SUMO_SHINJUKU,
          },
          {
            title: "The Tournament Calendar, and Why It Matters",
            icon: "Calendar",
            content: "The six honbasho are fixed by month and city, and have been for decades.\n\n| Month | City | Venue |\n|---|---|---|\n| January | Tokyo | Ryogoku Kokugikan |\n| March | Osaka | Edion Arena Osaka |\n| May | Tokyo | Ryogoku Kokugikan |\n| July | Nagoya | IG Arena |\n| September | Tokyo | Ryogoku Kokugikan |\n| November | Fukuoka | Fukuoka Kokusai Center |\n\nEach runs **fifteen consecutive days, always starting and ending on a Sunday**. Wrestlers in the top two divisions fight once a day; a winning record over the fifteen days is called kachikoshi and a losing one makekoshi, and those two words decide whether a wrestler is promoted or demoted.\n\n**Tickets go on general sale roughly a month before**, and the pattern is consistent: the first weekend, the final weekend and the closing days go first. Weekday afternoons in the middle of a tournament are the realistic option for a visitor booking late.\n\nCheck exact dates and prices with the Japan Sumo Association directly rather than a travel page — the schedule is announced well ahead but ticketing arrangements change.",
          },
          {
            title: "What a Tournament Day Actually Looks Like",
            icon: "Clock",
            content: "Doors open in the morning and the lowest divisions fight first, in a nearly empty hall. This is the part visitors skip and it is genuinely worth seeing: young wrestlers with no salary fighting for promotion, no ceremony, matches over in seconds.\n\nThe hall fills through the afternoon. **Juryo, the second division, is around 14:30**, and the top division's ring-entering ceremony and bouts run from **roughly 16:00 to 18:00**, finishing with the yokozuna.\n\nIf you only have a couple of hours, arrive around 15:00. If you want to understand sumo, arrive at midday and watch the whole ladder.\n\nSeating splits into two kinds. **Masu-seki** are box seats on the floor, sold as a box of four with cushions and no chairs — closer, more atmospheric, and hard on Western knees for four hours. **Arena seats** upstairs are ordinary chairs with a full view of the ring, and for a first visit they are the more comfortable choice.",
          },
          {
            title: "Morning Practice at a Stable",
            icon: "Users",
            content: "A heya is a household as much as a gym. Wrestlers live there under a stablemaster, the junior ones cook, clean and serve the seniors, and training begins before dawn with the lowest ranks first.\n\nWatching asageiko is a very different experience from a tournament. It is quiet, repetitive and physically uncomfortable to witness — the same collision drilled several hundred times, with correction shouted between. Nobody is performing.\n\nBecause it is somebody's home, the etiquette is strict: you sit where you are told, stay silent, and take photographs only when permitted. Stables that accept visitors generally do so through arrangements rather than walk-ins, and practice schedules move with the tournament calendar.\n\nOur [Kiyosumi-Shirakawa visit](/japan/tokyo/tokyo-sumo-morning-practice-training-stable) runs two hours with an English-speaking guide who explains what is happening, and usually includes time to speak with the wrestlers afterwards. Kiyosumi is also worth an hour on its own — it is a coffee district beside the Kiyosumi Teien garden.",
            tourCard: TOUR_CARD_SUMO_STABLE,
          },
          {
            title: "The Year-Round Shows: What They Are and Are Not",
            icon: "Info",
            content: "Several Tokyo venues stage sumo shows daily. They are honest about the format — these are demonstrations and sparring with professional or retired wrestlers, not ranked competition — and understanding that in advance is the difference between a good evening and a disappointed one.\n\nWhat they do well is proximity and explanation. A tournament seat, even a good one, is further from the ring than these rooms put you, and an English-speaking MC walking through shiko, the salt purification and the pre-bout stand-off makes the ritual legible in a way that watching from row twenty never does.\n\n| Where | Format | Runs |\n|---|---|---|\n| [Shinjuku](/japan/tokyo/tokyo-shinjuku-sumo-show-ring-challenge) | 90-minute show, ring challenge, photos | Indoor hall in Okubo |\n| [Shibuya](/japan/tokyo/tokyo-shibuya-sumo-show-five-daily-times) | Same format, five start times a day | Easiest to fit around other plans |\n| [Asakusa](/japan/tokyo/tokyo-asakusa-sumo-dinner-show-geisha-hot-pot) | Dinner show with geisha dance and chanko | Real dohyo, ringside tables |\n\nThe Asakusa venue is the one to pick if you want a full evening: a geisha performs first, retired professionals fight a best-of-three, and the chanko hot pot is all-you-can-eat. The Shibuya and Shinjuku shows are shorter and cheaper and slot around a day of sightseeing.",
            tourCard: TOUR_CARD_SUMO_ASAKUSA,
          },
          {
            title: "Chanko-nabe, and Eating Where Wrestlers Eat",
            icon: "Utensils",
            content: "Chanko-nabe is the hot pot that sumo stables live on — a stock base with vast quantities of chicken, fish, tofu and vegetables, eaten by the pot to build and hold weight. It is not a themed dish invented for tourists; it is the daily food of the sport.\n\nRyogoku, the district around the Kokugikan, has the highest concentration of chanko restaurants in Japan, many run by retired wrestlers. Eating there on a non-tournament day is cheap, filling and completely unremarkable to the locals doing the same.\n\nIf you are combining it with a show, the [Asakusa dinner](/japan/tokyo/tokyo-asakusa-sumo-dinner-show-geisha-hot-pot) serves it ringside and unlimited, which saves arranging both separately.",
          },
          {
            title: "Practical Notes",
            icon: "AlertTriangle",
            content: "**Ryogoku is the sumo district**, on the Sobu line east of the centre. Even with no tournament running, the Kokugikan's sumo museum, the chanko restaurants and the stables in the surrounding streets make it a reasonable half-day.\n\n**Photography** is generally fine at tournaments and shows, and restricted at stable practice — follow your guide.\n\n**Tattoos** are not an issue at any sumo venue, unlike onsen.\n\n**Language.** Tournament commentary is in Japanese; English audio guides are usually available for hire at the Kokugikan. Every show we list runs its commentary in English.\n\n**Children** do well at the shows, which are short and loud in the right way. A full tournament day is long for younger visitors — arrive mid-afternoon if you are bringing them.",
          },
        ],
        faqs: [
          { q: "When is sumo in Tokyo?", a: "**January, May and September** — three of the six annual tournaments, each fifteen days, at the Ryogoku Kokugikan. The other three are in Osaka (March), Nagoya (July) and Fukuoka (November)." },
          { q: "Can I see sumo in Tokyo outside tournament months?", a: "Yes, two ways. **Morning practice at a training stable**, which is the real sport at close range, and **daily ring shows** in Shinjuku, Shibuya and Asakusa with professional or retired wrestlers and English commentary." },
          { q: "How hard is it to get tournament tickets?", a: "General sale opens roughly a month ahead and the **first weekend, final weekend and closing days sell out fastest**. A weekday afternoon mid-tournament is the realistic option if you are booking late." },
          { q: "What time should I arrive at a tournament?", a: "The lower divisions start in the morning in a near-empty hall. **Juryo is around 14:30 and the top division runs roughly 16:00 to 18:00.** Arrive at 15:00 for the highlights, or at midday to watch the whole ladder." },
          { q: "Are the year-round sumo shows real sumo?", a: "The wrestlers are professional or retired professionals and the technique is genuine, but these are demonstrations and sparring rather than ranked competition — and the venues say so. What they offer is proximity and English explanation that a tournament seat cannot." },
          { q: "What is chanko-nabe?", a: "The hot pot sumo stables eat daily — stock with chicken, fish, tofu and vegetables, served by the pot. **Ryogoku** has the most chanko restaurants in Japan, many run by former wrestlers." },
          { q: "Can I meet the wrestlers?", a: "At the ring shows, yes — photographs afterwards are standard and guests are usually invited to challenge a wrestler, with places drawn by lottery when demand is high. At stable practice there is often time to speak with them outside training." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "When is sumo in Tokyo?", acceptedAnswer: { "@type": "Answer", text: "**January, May and September** — three of the six annual tournaments, each fifteen days, at the Ryogoku Kokugikan. The other three are in Osaka (March), Nagoya (July) and Fukuoka (November)." } },
            { "@type": "Question", name: "Can I see sumo in Tokyo outside tournament months?", acceptedAnswer: { "@type": "Answer", text: "Yes, two ways. **Morning practice at a training stable**, which is the real sport at close range, and **daily ring shows** in Shinjuku, Shibuya and Asakusa with professional or retired wrestlers and English commentary." } },
            { "@type": "Question", name: "How hard is it to get tournament tickets?", acceptedAnswer: { "@type": "Answer", text: "General sale opens roughly a month ahead and the **first weekend, final weekend and closing days sell out fastest**. A weekday afternoon mid-tournament is the realistic option if you are booking late." } },
            { "@type": "Question", name: "What time should I arrive at a tournament?", acceptedAnswer: { "@type": "Answer", text: "The lower divisions start in the morning in a near-empty hall. **Juryo is around 14:30 and the top division runs roughly 16:00 to 18:00.** Arrive at 15:00 for the highlights, or at midday to watch the whole ladder." } },
            { "@type": "Question", name: "Are the year-round sumo shows real sumo?", acceptedAnswer: { "@type": "Answer", text: "The wrestlers are professional or retired professionals and the technique is genuine, but these are demonstrations and sparring rather than ranked competition — and the venues say so. What they offer is proximity and English explanation that a tournament seat cannot." } },
            { "@type": "Question", name: "What is chanko-nabe?", acceptedAnswer: { "@type": "Answer", text: "The hot pot sumo stables eat daily — stock with chicken, fish, tofu and vegetables, served by the pot. **Ryogoku** has the most chanko restaurants in Japan, many run by former wrestlers." } },
            { "@type": "Question", name: "Can I meet the wrestlers?", acceptedAnswer: { "@type": "Answer", text: "At the ring shows, yes — photographs afterwards are standard and guests are usually invited to challenge a wrestler, with places drawn by lottery when demand is high. At stable practice there is often time to speak with them outside training." } },
          ],
        },
        heroImage: TOUR_CARD_SUMO_SHINJUKU.image,
      };
    case "akihabara-guide":
      return {
        title: "Akihabara: How to Read Electric Town Without Wasting a Day",
        seoTitle: "Akihabara Guide (2026)",
        description: "Akihabara's good shops are stacked eight floors up with nothing on the street to tell you which floor you want. What each building type sells, and how to shop it.",
        fastFacts: [
          { icon: "MapPin", label: "Station exit", value: "JR Akihabara, Electric Town Gate" },
          { icon: "Clock", label: "Most shops open", value: "From around 11:00" },
          { icon: "Calendar", label: "Chuo-dori pedestrianised", value: "Sunday afternoons" },
          { icon: "Star", label: "Time needed", value: "Half a day minimum" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "Akihabara is vertical, and that is the whole problem. A single building on Chuo-dori might hold eight floors where each level sells something completely different — one floor of new manga, one of second-hand, one of figures, one of doujinshi, one of trading cards — and the street frontage tells you almost none of it. Visitors walk the main road, go into two obvious shops, and leave thinking Akihabara is smaller than it is.\n\nThe district changed identity twice. It was a radio-parts market after the war, became the electronics district through the 1980s, and shifted to anime, manga and games from the late 1990s. All three layers are still physically present, which is why a shop selling resistors by the drawer sits under a floor of idol merchandise.\n\n**Come out of the Electric Town Gate** at JR Akihabara, not the other exits. Most shops open around 11:00, so mornings are dead. And if you want the street itself, **Chuo-dori is closed to cars on Sunday afternoons**, which is when the district is at its most photogenic.\n\nIf you are hunting something specific — a series, a console, a card set — a guide who follows this material saves hours. Our [Akihabara walk with an anime guide](/japan/tokyo/tokyo-akihabara-anime-manga-maid-cafe-tour) covers the multi-floor stores, the retro game shops and a maid cafe visit.",
            tourCard: TOUR_CARD_AKIHABARA,
          },
          {
            title: "What Each Kind of Building Sells",
            icon: "Info",
            content: "Four categories cover most of what you will want.\n\n**Multi-floor anime and manga chains.** These are the tall buildings with vertical signage. Floors are themed and there is usually a directory in the lift lobby — read it before climbing. New releases, back catalogue, figures, art books and character goods are typically on separate levels.\n\n**Second-hand and specialist stores.** Where the interesting stock is. Used manga is graded and cheap, out-of-print art books surface here, and the doujinshi floors carry self-published work that exists nowhere else. Prices are lower than the new-goods chains for the same items.\n\n**Retro game shops.** Cartridges, discs and hardware from the Famicom era forwards, usually organised by console rather than by title. Condition and completeness drive price sharply. If you want a working console rather than a shelf piece, ask — staff will usually tell you honestly what has been tested.\n\n**Electronics and parts.** The oldest layer, concentrated under and around the elevated tracks. Radio Kaikan and the small stall markets sell components, cables, tools and obsolete connectors. Worth walking through even if you buy nothing, because it is the reason the district exists.",
          },
          {
            title: "Maid Cafes, Explained Plainly",
            icon: "Users",
            content: "The maid cafe is Akihabara's most-discussed institution and the one visitors most often misunderstand. It is interactive theatre in a cafe format: you are greeted as a guest of the house, staff maintain the frame throughout, and there is usually a ritual over your food and a short stage performance.\n\nIt is deliberately, sincerely cute. It is not adult, it is not a bar, and the branches on the main streets are family-friendly. The people who enjoy it are the ones willing to participate for an hour; the ones who sit with folded arms have a dull time and everyone in the room can tell.\n\nPractical points that catch people out: most charge a **table fee on top of what you order**, photography of the staff is restricted to the paid photo at your table, and menus are usually in Japanese with picture support.\n\nA guided visit removes all of that friction — our [Akihabara tour](/japan/tokyo/tokyo-akihabara-anime-manga-maid-cafe-tour) includes an hour in a cafe with a drink and a photo, and there is a walking-only option if the cafe is not for you. Osaka has its own branch of the best-known chain if you would rather do it there: [Namba maid cafe](/japan/osaka/osaka-namba-maid-cafe-experience).\n\nTokyo's other sanctioned pop-culture venue is in Shinagawa rather than Akihabara: the [Sailor Moon Shining Theater](/japan/tokyo/tokyo-sailor-moon-shining-theater-shinagawa) stages an original production supervised by Naoko Takeuchi, with tickets sold by which guardian is performing.",
          },
          {
            title: "The Workshop Side",
            icon: "Star",
            content: "Akihabara is not only retail. The district's parts trade supports a repair and modification culture, and some of it is open to visitors.\n\nThe most interesting version is handheld console modding. A Game Boy or Game Boy Advance is disassembled, fitted with a modern backlit IPS screen — which solves the original's single worst flaw — given new buttons and a shell in a colour you choose, and reassembled by you. [Our workshop](/japan/tokyo/tokyo-akihabara-game-boy-modding-workshop) runs two and a half hours with English-speaking staff and no technical experience assumed, and you leave with a working console.\n\nIt is not cheap, but it is the rare souvenir that is genuinely unique, still works in twenty years, and was made by you in the district that supplies the parts.",
            tourCard: TOUR_CARD_GAMEBOY,
          },
          {
            title: "How to Actually Shop It",
            icon: "Wallet",
            content: "**Set a target before you arrive.** Akihabara rewards specific hunting and punishes browsing — there is too much of everything, and without a goal most people buy nothing and leave tired.\n\n**Check the lift directory** in every building. This is the single habit that changes how much you see.\n\n**Second-hand first, new second.** Used floors carry items the new-goods chains no longer stock, at lower prices, in good condition. Japanese second-hand grading is conservative.\n\n**Tax-free counters** exist in the larger chains for purchases over the threshold, with your passport. They are usually on one specific floor — ask at the till.\n\n**Bring cash.** Cards are widely accepted in the chains and much less so in the small specialist stalls under the tracks.\n\n**Weekday afternoons are calmest.** Sunday is the most atmospheric because of the pedestrianised street, and also the most crowded.",
          },
          {
            title: "Getting There and What Is Nearby",
            icon: "Train",
            content: "**JR Yamanote, Keihin-Tohoku and Sobu lines** all stop at Akihabara, as does the Tokyo Metro Hibiya line and the Tsukuba Express. Take the **Electric Town Gate** exit.\n\nThe district sits between Ueno and Tokyo Station, which makes it easy to combine. **Kanda** is one stop south and has the wagashi and tea studios; our [nerikiri sweets and tea ceremony session](/japan/tokyo/tokyo-nerikiri-wagashi-making-and-tea-ceremony) is a few minutes' walk. **Ueno** is one stop north for the park and museums, and **Asakusa** is a short ride east.\n\nIf you are combining Akihabara with Asakusa, the [go-kart run between them](/japan/tokyo/tokyo-skytree-spiritual-tour) covers the same ground in costume on the road, which is a different kind of day out entirely.",
          },
        ],
        faqs: [
          { q: "Which station exit should I use for Akihabara?", a: "The **Electric Town Gate** at JR Akihabara. The other exits put you on the wrong side of the tracks for the main shopping streets." },
          { q: "What time do Akihabara shops open?", a: "Most from **around 11:00**. Mornings are genuinely dead, so plan the district for an afternoon or evening." },
          { q: "When is Chuo-dori closed to traffic?", a: "**Sunday afternoons**, when the main street is pedestrianised. It is the most atmospheric time to be there and also the busiest." },
          { q: "Is a maid cafe suitable for families?", a: "Yes. The branches on the main streets are family-friendly interactive theatre rather than anything adult. Expect a **table charge on top of your order**, and photography of staff limited to the paid photo." },
          { q: "Where do I find the good second-hand stock?", a: "The used floors of the multi-storey stores and the specialist second-hand chains — cheaper than new-goods floors, better stocked with out-of-print items, and conservatively graded. **Always check the lift directory** before climbing." },
          { q: "Do I need cash?", a: "The large chains take cards. The small stalls and parts shops under the elevated tracks frequently do not, so carry some cash." },
          { q: "Is Akihabara worth a full day?", a: "Half a day is the minimum to see it properly, and a full day if you are hunting something specific or adding a workshop. It combines easily with Ueno, Kanda or Asakusa, all within a few minutes by train." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Which station exit should I use for Akihabara?", acceptedAnswer: { "@type": "Answer", text: "The **Electric Town Gate** at JR Akihabara. The other exits put you on the wrong side of the tracks for the main shopping streets." } },
            { "@type": "Question", name: "What time do Akihabara shops open?", acceptedAnswer: { "@type": "Answer", text: "Most from **around 11:00**. Mornings are genuinely dead, so plan the district for an afternoon or evening." } },
            { "@type": "Question", name: "When is Chuo-dori closed to traffic?", acceptedAnswer: { "@type": "Answer", text: "**Sunday afternoons**, when the main street is pedestrianised. It is the most atmospheric time to be there and also the busiest." } },
            { "@type": "Question", name: "Is a maid cafe suitable for families?", acceptedAnswer: { "@type": "Answer", text: "Yes. The branches on the main streets are family-friendly interactive theatre rather than anything adult. Expect a **table charge on top of your order**, and photography of staff limited to the paid photo." } },
            { "@type": "Question", name: "Where do I find the good second-hand stock?", acceptedAnswer: { "@type": "Answer", text: "The used floors of the multi-storey stores and the specialist second-hand chains — cheaper than new-goods floors, better stocked with out-of-print items, and conservatively graded. **Always check the lift directory** before climbing." } },
            { "@type": "Question", name: "Do I need cash?", acceptedAnswer: { "@type": "Answer", text: "The large chains take cards. The small stalls and parts shops under the elevated tracks frequently do not, so carry some cash." } },
            { "@type": "Question", name: "Is Akihabara worth a full day?", acceptedAnswer: { "@type": "Answer", text: "Half a day is the minimum to see it properly, and a full day if you are hunting something specific or adding a workshop. It combines easily with Ueno, Kanda or Asakusa, all within a few minutes by train." } },
          ],
        },
        heroImage: TOUR_CARD_AKIHABARA.image,
      };
    case "tokyo-with-kids":
      return {
        title: "Tokyo with Kids: What Actually Works, by Age",
        seoTitle: "Tokyo with Kids (2026 Guide)",
        description: "Tokyo is easier with children than most cities and harder in three specific ways. Practical planning, what to book, and the things nobody warns you about.",
        fastFacts: [
          { icon: "Users", label: "Stroller reality", value: "Stations have lifts; finding them costs time" },
          { icon: "Clock", label: "Realistic pace", value: "Two fixed activities a day, maximum" },
          { icon: "Wallet", label: "Child transport", value: "Free under 6, half fare 6-11 on most lines" },
          { icon: "Star", label: "Best short activity", value: "A sumo show, 90 minutes" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "Tokyo is an unusually good city to bring children to. It is safe to the point that Japanese children commute to school alone, public toilets are everywhere and clean, convenience stores solve most small crises, and staff at almost any counter will help you without being asked.\n\nThree things make it harder than people expect, and all three are solvable if you plan for them.\n\n**Distances are longer than the map suggests.** Tokyo's attractions are spread across a city of fourteen million, and a plan with three areas in one day will fail with young children. Two fixed activities a day is the honest maximum.\n\n**Stations are enormous.** Shinjuku and Tokyo Station in particular are multi-level mazes, and the lift route is often a long way from the direct route. Budget time for it.\n\n**Summer is genuinely punishing.** July and August nights average above 23°C and days above 31°C, and children wilt faster than adults. If you are coming in summer, front-load mornings and move afternoons indoors — this is not optional.\n\nWhat works best are short, contained, hands-on activities rather than long sightseeing days. Ninety minutes of something specific, then food, then a park.",
            tourCard: TOUR_CARD_CAT,
          },
          {
            title: "Under Fives",
            icon: "Users",
            content: "Keep it short, keep it outdoors where possible, and accept that you are not seeing temples properly.\n\n**Parks do the heavy lifting.** Ueno, Yoyogi and Showa Kinen all have space to run, and Japanese playground equipment is better than most countries'. Shinjuku Gyoen is calmer and has a small entry fee that keeps the crowds sane.\n\n**Animals beat monuments at this age.** [Gotokuji cat temple and the cat cafe](/japan/tokyo/tokyo-gotokuji-cat-temple-and-cat-cafe-tour) is two and a half hours with a guide, small group, and thirty minutes with the cats at their most active. Our [Ichikawa zoo day](/japan/tokyo/tokyo-ichikawa-zoo-red-pandas-day-trip) is longer but the group caps at five and the pace is entirely yours.\n\n**Practical wins:** nappy-changing facilities exist in every department store and most stations; family toilets are common; and convenience store onigiri solves the fussy-eater problem repeatedly.\n\n**Strollers.** Bring a compact folding one. Trains at rush hour are impossible with a stroller, so plan travel between 10:00 and 16:00.",
          },
          {
            title: "Six to Twelve",
            icon: "Star",
            content: "This is the age Tokyo is best for, because children are old enough to engage with how different everything is and young enough to find it thrilling.\n\n**Things that consistently land:**\n\n| Activity | Why it works | Length |\n|---|---|---|\n| [Samurai and ninja museum with shuriken throwing](/japan/tokyo/tokyo-asakusa-samurai-ninja-museum-shuriken-throwing) | Costumes, real weapons, throwing things at a target | 1 hour |\n| [Sumo show with ring challenge](/japan/tokyo/tokyo-shibuya-sumo-show-five-daily-times) | Loud, close, and a chance to fight a wrestler | 1.5 hours |\n| [Cat temple and cat cafe](/japan/tokyo/tokyo-gotokuji-cat-temple-and-cat-cafe-tour) | A thousand cat figurines, then actual cats | 2.5 hours |\n| [Coin ring workshop](/japan/tokyo/tokyo-asakusa-coin-ring-making-workshop) | Hammering metal, keeping the result | 1 hour |\n| [Game Boy modding](/japan/tokyo/tokyo-akihabara-game-boy-modding-workshop) | For an older child who likes taking things apart | 2.5 hours |\n\n**Akihabara** works well from about eight upwards, particularly for children who already know the games and series. Our [anime guide walk](/japan/tokyo/tokyo-akihabara-anime-manga-maid-cafe-tour) has a maid cafe included, which is family-friendly theatre, or a walking-only version.\n\n**Mount Takao** is the outdoor option: a cable car, a real but manageable hike, a monkey park, and ramen. [The guided version](/japan/tokyo/tokyo-mount-takao-hike-ramen-tattoo-friendly-onsen) caps at seven people and ends at a hot spring.",
            tourCard: TOUR_CARD_NINJA_TOKYO,
          },
          {
            title: "Teenagers",
            icon: "Info",
            content: "The problem with teenagers in Tokyo is not finding things to do; it is that they will want to do things independently and you will want to know where they are.\n\nTokyo is one of the few major cities where letting a capable fifteen-year-old navigate alone for an afternoon is reasonable. Give them a transit card, a hotel address card in Japanese, and a meeting time.\n\n**What holds their attention:** Shibuya and Harajuku for the obvious reasons; Akihabara if they are that way inclined; [go-karting through the city streets](/japan/tokyo/tokyo-skytree-spiritual-tour), which requires an international driving permit for the driver but they can ride from the appropriate age; and the observation decks after dark — our [Shibuya Sky and Shinjuku night walk](/japan/tokyo/tokyo-night-photo-tour-shibuya-sky-shinjuku) includes a photographer, which solves the photograph problem teenagers care about.\n\n**Food is easier than at any other age.** Conveyor sushi, ramen counters, department store food halls and convenience stores all work, and none require a reservation.",
          },
          {
            title: "Transport, Money and the Small Stuff",
            icon: "Train",
            content: "**Fares.** Children under six travel free on most lines; six to eleven pay roughly half fare. Get every child over six their own IC card — it is faster than buying tickets and works on buses and in shops.\n\n**Rush hour** is 07:30-09:30 and 17:30-19:30, and it is genuinely crushing. Travel outside it with children.\n\n**Lifts** exist at almost every station but are frequently at one end of a long platform. The station apps show lift locations; use them rather than following signs to the nearest exit.\n\n**Food allergies** are difficult. Japanese menus rarely list allergens in English, and cross-contamination is not well understood in smaller restaurants. Carry a written card in Japanese, and be aware that dashi — which contains fish — is in almost everything, including dishes that look vegetarian.\n\n**Prams and restaurants.** Many small restaurants have no space at all. Department store restaurant floors and shopping centre food courts are the reliable options with a stroller.\n\n**Convenience stores** are the parenting infrastructure of Japan: food, drinks, ATMs, toilets, phone charging and plasters, on almost every block, at all hours.",
          },
          {
            title: "A Realistic Three-Day Shape",
            icon: "Calendar",
            content: "This is a pace that works rather than a list of everything.\n\n**Day 1 — East.** Senso-ji and the Nakamise street in the morning while everyone is fresh. Lunch in Asakusa. One booked activity in the afternoon: the [ninja museum](/japan/tokyo/tokyo-asakusa-samurai-ninja-museum-shuriken-throwing) or the [coin ring workshop](/japan/tokyo/tokyo-asakusa-coin-ring-making-workshop), both an hour and both nearby. Evening in the hotel.\n\n**Day 2 — West.** Meiji Jingu and Yoyogi Park in the morning, Harajuku for the noise, and an early [sumo show](/japan/tokyo/tokyo-shibuya-sumo-show-five-daily-times) in Shibuya. Dinner in Shibuya, which has more child-friendly options than anywhere else in the city.\n\n**Day 3 — Out of the city, or slow.** Either [Mount Takao](/japan/tokyo/tokyo-mount-takao-hike-ramen-tattoo-friendly-onsen) for air and a hike, or a slow day around Ueno's park and museums with the [cat temple tour](/japan/tokyo/tokyo-gotokuji-cat-temple-and-cat-cafe-tour) in the afternoon.\n\nNote what is missing: no day has three areas in it, and every day has one booked thing rather than four. That is deliberate.",
          },
        ],
        faqs: [
          { q: "Is Tokyo easy to visit with young children?", a: "Yes, unusually so — it is very safe, toilets and changing facilities are everywhere, and staff help without being asked. The three real difficulties are **long distances, enormous stations, and summer heat**." },
          { q: "How much should we plan into one day?", a: "**Two fixed activities, maximum**, and no more than two areas of the city. Tokyo's attractions are spread across a huge area and the travel between them eats the day." },
          { q: "Do children pay for trains?", a: "**Under six travel free** on most lines; **six to eleven pay about half fare**. Get every child over six their own IC card." },
          { q: "What is the best short activity for kids in Tokyo?", a: "A **sumo show** — ninety minutes, close range, loud in the right way, with a chance to enter the ring. The [samurai and ninja museum](/japan/tokyo/tokyo-asakusa-samurai-ninja-museum-shuriken-throwing) at an hour is the other reliable one." },
          { q: "How do we handle food allergies?", a: "Carry a written card in Japanese. Allergen labelling in English is rare and cross-contamination is not well understood in small restaurants. Note that **dashi contains fish** and appears in many dishes that look vegetarian." },
          { q: "Is Tokyo manageable with a stroller?", a: "Yes, with planning. Bring a compact folding one, travel **between 10:00 and 16:00** to avoid rush hour, and use station apps to find lifts — they exist almost everywhere but are often far from the main exits." },
          { q: "Can teenagers go out on their own?", a: "Tokyo is one of the few major cities where that is reasonable for a capable teenager. Give them an IC card, the hotel address written in Japanese, and a meeting time." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Tokyo easy to visit with young children?", acceptedAnswer: { "@type": "Answer", text: "Yes, unusually so — it is very safe, toilets and changing facilities are everywhere, and staff help without being asked. The three real difficulties are **long distances, enormous stations, and summer heat**." } },
            { "@type": "Question", name: "How much should we plan into one day?", acceptedAnswer: { "@type": "Answer", text: "**Two fixed activities, maximum**, and no more than two areas of the city. Tokyo's attractions are spread across a huge area and the travel between them eats the day." } },
            { "@type": "Question", name: "Do children pay for trains?", acceptedAnswer: { "@type": "Answer", text: "**Under six travel free** on most lines; **six to eleven pay about half fare**. Get every child over six their own IC card." } },
            { "@type": "Question", name: "What is the best short activity for kids in Tokyo?", acceptedAnswer: { "@type": "Answer", text: "A **sumo show** — ninety minutes, close range, loud in the right way, with a chance to enter the ring. The [samurai and ninja museum](/japan/tokyo/tokyo-asakusa-samurai-ninja-museum-shuriken-throwing) at an hour is the other reliable one." } },
            { "@type": "Question", name: "How do we handle food allergies?", acceptedAnswer: { "@type": "Answer", text: "Carry a written card in Japanese. Allergen labelling in English is rare and cross-contamination is not well understood in small restaurants. Note that **dashi contains fish** and appears in many dishes that look vegetarian." } },
            { "@type": "Question", name: "Is Tokyo manageable with a stroller?", acceptedAnswer: { "@type": "Answer", text: "Yes, with planning. Bring a compact folding one, travel **between 10:00 and 16:00** to avoid rush hour, and use station apps to find lifts — they exist almost everywhere but are often far from the main exits." } },
            { "@type": "Question", name: "Can teenagers go out on their own?", acceptedAnswer: { "@type": "Answer", text: "Tokyo is one of the few major cities where that is reasonable for a capable teenager. Give them an IC card, the hotel address written in Japanese, and a meeting time." } },
          ],
        },
        heroImage: TOUR_CARD_CAT.image,
      };
    case "where-to-stay-in-tokyo":
      return {
        title: "Where to Stay in Tokyo: Six Areas, and the Trade-Off Each One Makes",
        seoTitle: "Where to Stay in Tokyo (2026)",
        description: "Tokyo has no single centre, so the neighbourhood question is really about which line you want to be on. What each area is like at night, and who it suits.",
        fastFacts: [
          { icon: "Train", label: "The rule that matters", value: "Stay on or inside the Yamanote loop" },
          { icon: "MapPin", label: "Best all-round", value: "Shinjuku or Shibuya" },
          { icon: "Star", label: "Best value and character", value: "Asakusa and the east" },
          { icon: "Clock", label: "Last trains", value: "Around midnight to 01:00" },
        ],
        sections: [
          {
            title: "The One Rule",
            icon: "Star",
            content: "Tokyo has no centre. It has a loop — the **Yamanote line** — with about thirty stations on it, and the city's major districts hang off it like beads on a string. Almost everything a visitor wants is on that loop or inside it.\n\n**That is the whole rule: stay on the Yamanote line, or one stop inside it.** Get that right and the specific neighbourhood becomes a question of character rather than convenience, because you will be within forty minutes of everything.\n\nGet it wrong — a cheap hotel three changes out in a suburb — and you will spend two hours a day travelling and eat every meal near your hotel because going back out is too much effort.\n\nThe second rule is about the end of the day. **Tokyo's trains stop between about midnight and one in the morning** and do not restart until five. Taxis after that are expensive. If you intend to be out late, that argues for staying where the late-night life actually is.\n\n| Area | Best for | Trade-off |\n|---|---|---|\n| **Shinjuku** | First visits, transport, nightlife | Loud, and the station is a maze |\n| **Shibuya** | Younger travellers, food, energy | Crowded, and prices have risen |\n| **Tokyo Station / Marunouchi** | Business, Shinkansen, quiet | Dead at night |\n| **Asakusa** | Value, character, families | Far from the west side |\n| **Ueno** | Budget, museums, day trips north | Less polished |\n| **Ginza** | Comfort and calm | Expensive, quiet evenings |",
            tourCard: TOUR_CARD_NIGHTWALK,
          },
          {
            title: "Shinjuku: The Default",
            icon: "MapPin",
            content: "**Shinjuku Station handles more passengers than any station on earth**, which tells you both why it is the best-connected place to stay and why it is exhausting.\n\n**What it gets you:** every line you need — Yamanote, Chuo, the Odakyu and Keio lines west, the Narita and Haneda buses, and the Fuji and Hakone departures. It also has the most concentrated food and nightlife in the city: Omoide Yokocho's grill alleys, Golden Gai's tiny bars, Kabukicho's neon, and department store food halls for everything else.\n\n**What it costs you:** noise, crowds, and a station with over two hundred exits in which you will get lost at least once. Learn which exit your hotel is near before you arrive, not after.\n\n**Who it suits:** first-time visitors, anyone doing a Fuji or Hakone day trip, and anyone who wants to be out after ten.\n\nThe west side around the government buildings is quieter and still walkable to the station. The east side is where the noise is. Both work; pick deliberately.\n\nOur [Shinjuku food walk](/japan/tokyo/tokyo-shinjuku-evening-food-walk-four-eateries) and the [night photo tour](/japan/tokyo/tokyo-night-photo-tour-shibuya-sky-shinjuku) both operate here, which reflects where the evening is.",
          },
          {
            title: "Shibuya, Tokyo Station and Ginza",
            icon: "Info",
            content: "**Shibuya** is Shinjuku's younger sibling: the crossing, the food, the shopping, and a redevelopment that has added a lot of new hotel stock. It is well connected, walkable to Harajuku and Omotesando, and the most energetic part of the city. It is also relentlessly crowded and no longer cheap. Good for a first or second visit if you want to be in the middle of it. The [Shibuya walking tour](/japan/tokyo/tokyo-shibuya-highlights-walk-hidden-viewpoint) is a useful ninety minutes on your first morning if you stay here.\n\n**Tokyo Station and Marunouchi** is the business district: excellent hotels, immaculate, on the Shinkansen, and completely dead after eight in the evening when the offices empty. Stay here if you are catching early trains or want quiet. Do not stay here if you want to walk to dinner.\n\n**Ginza** is the upmarket option — department stores, the best hotel bars in the city, and a genuinely pleasant place to walk on a Sunday when the main street is pedestrianised. Evenings are calm rather than lively, and prices reflect the address. It suits older travellers and anyone who values comfort over convenience.\n\nAll three are on the Yamanote loop, so none of them is a mistake. The question is only what you want at nine in the evening.",
          },
          {
            title: "Asakusa and the East: The Value Play",
            icon: "Wallet",
            content: "If you want the most character for the money, stay east.\n\n**Asakusa** is the old shitamachi — Senso-ji, the Nakamise shopping street, low buildings, and a genuine neighbourhood feel that the west side does not have. Hotels and hostels are noticeably cheaper for the same standard, the area is flat and walkable, and it is one stop from Skytree.\n\n**What it costs you:** it is on the far east of the loop. Shibuya and Shinjuku are thirty to forty minutes away, so a day split between east and west costs you an hour.\n\n**Who it suits:** families, second visits, budget travellers, and anyone who would rather stay somewhere that feels like a place than a transport hub.\n\nAsakusa also happens to be where a lot of our experiences are: the [sumo dinner show](/japan/tokyo/tokyo-asakusa-sumo-dinner-show-geisha-hot-pot), the [samurai and ninja museum](/japan/tokyo/tokyo-asakusa-samurai-ninja-museum-shuriken-throwing), the [coin ring workshop](/japan/tokyo/tokyo-asakusa-coin-ring-making-workshop), [sushi making](/japan/tokyo/tokyo-asakusa-sushi-making-class-vegan-halal-options) and [kimono rental](/japan/tokyo/tokyo-asakusa-kimono-yukata-rental-full-day). If you are staying there, you can fill two days without a train.\n\n**Ueno** is the budget alternative one stop round: cheaper again, the museums and the park, and the departure point for trains north to Nikko. Less polished, entirely functional.",
            tourCard: TOUR_CARD_ASAKUSA_SUMO,
          },
          {
            title: "Practical Notes That Change the Decision",
            icon: "AlertTriangle",
            content: "**Rooms are small.** A standard Tokyo double is often 15 to 18 square metres. Budget chains are smaller still. If you are travelling as a family, look at apartment rentals or the hotels that advertise family rooms specifically — do not assume a triple will fit three suitcases.\n\n**Check the exit, not the station.** Being 'at Shinjuku Station' can mean a fifteen-minute underground walk. Hotels list the nearest exit for a reason.\n\n**Luggage forwarding.** Sending cases between hotels — or from the airport — is cheap, next-day and standard practice in Japan. It is far better than navigating a rush-hour train with two suitcases.\n\n**Airport matters.** Haneda is close to the city and better for Shinagawa, Ginza and the south. Narita is an hour-plus out and better served from Ueno and Nippori. If you have an early flight, that should influence the last night's hotel.\n\n**Book earlier than you think** for late March to early April, Golden Week and mid-November. Those are the weeks Tokyo genuinely fills, and rates move sharply.\n\n**Onsen and tattoos.** Many hotel bath floors refuse guests with visible tattoos. If that affects you, check before booking — or see our [tattoo-friendly sento experience](/japan/tokyo/tokyo-sento-bathhouse-experience-tattoo-friendly), which exists precisely because of this.",
          },
        ],
        faqs: [
          { q: "What is the best area to stay in Tokyo?", a: "**Shinjuku** for a first visit — it has the best transport, the most food and the most nightlife. **Shibuya** if you want energy, **Asakusa** if you want value and character." },
          { q: "Does the neighbourhood matter much in Tokyo?", a: "Less than in Kyoto, as long as you follow one rule: **stay on the Yamanote loop or one stop inside it.** Anywhere on that loop puts you within about forty minutes of everything." },
          { q: "Where should I stay on a budget?", a: "**Asakusa or Ueno**, on the east side of the loop. Same standard for noticeably less, with more neighbourhood character — the trade is thirty to forty minutes to Shibuya and Shinjuku." },
          { q: "Is Tokyo Station a good place to stay?", a: "For early Shinkansen departures and for quiet, yes. It is a business district and it empties after eight in the evening, so not if you want to walk to dinner." },
          { q: "How late do Tokyo trains run?", a: "Until roughly **midnight to 1:00 AM**, restarting around 5:00. Taxis after that are expensive, which is an argument for staying where the late-night life is if you plan to be out." },
          { q: "How small are Tokyo hotel rooms?", a: "A standard double is often **15 to 18 square metres**, and budget chains are smaller. Families should look at apartment rentals or hotels that specifically advertise family rooms." },
          { q: "Does it matter which airport I fly into?", a: "For the last night, yes. **Haneda** is close to the city and suits Shinagawa and the south; **Narita** is over an hour out and is better reached from Ueno and Nippori." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is the best area to stay in Tokyo?", acceptedAnswer: { "@type": "Answer", text: "**Shinjuku** for a first visit — it has the best transport, the most food and the most nightlife. **Shibuya** if you want energy, **Asakusa** if you want value and character." } },
            { "@type": "Question", name: "Does the neighbourhood matter much in Tokyo?", acceptedAnswer: { "@type": "Answer", text: "Less than in Kyoto, as long as you follow one rule: **stay on the Yamanote loop or one stop inside it.** Anywhere on that loop puts you within about forty minutes of everything." } },
            { "@type": "Question", name: "Where should I stay on a budget?", acceptedAnswer: { "@type": "Answer", text: "**Asakusa or Ueno**, on the east side of the loop. Same standard for noticeably less, with more neighbourhood character — the trade is thirty to forty minutes to Shibuya and Shinjuku." } },
            { "@type": "Question", name: "Is Tokyo Station a good place to stay?", acceptedAnswer: { "@type": "Answer", text: "For early Shinkansen departures and for quiet, yes. It is a business district and it empties after eight in the evening, so not if you want to walk to dinner." } },
            { "@type": "Question", name: "How late do Tokyo trains run?", acceptedAnswer: { "@type": "Answer", text: "Until roughly **midnight to 1:00 AM**, restarting around 5:00. Taxis after that are expensive, which is an argument for staying where the late-night life is if you plan to be out." } },
            { "@type": "Question", name: "How small are Tokyo hotel rooms?", acceptedAnswer: { "@type": "Answer", text: "A standard double is often **15 to 18 square metres**, and budget chains are smaller. Families should look at apartment rentals or hotels that specifically advertise family rooms." } },
            { "@type": "Question", name: "Does it matter which airport I fly into?", acceptedAnswer: { "@type": "Answer", text: "For the last night, yes. **Haneda** is close to the city and suits Shinagawa and the south; **Narita** is over an hour out and is better reached from Ueno and Nippori." } },
          ],
        },
        heroImage: TOUR_CARD_NIGHTWALK.image,
      };
    case "tokyo-onsen-and-sento-guide":
      return {
        title: "Onsen and Sento in Tokyo: The Rules, the Tattoo Problem, and Where to Actually Go",
        seoTitle: "Tokyo Onsen & Sento Guide (2026)",
        description: "Bathing etiquette explained properly, the difference between an onsen and a sento, and what to do if you have tattoos — which is the question that stops most visitors.",
        fastFacts: [
          { icon: "Info", label: "Onsen vs sento", value: "Hot spring water vs heated tap water" },
          { icon: "AlertTriangle", label: "Swimwear", value: "Not worn. Bathing is nude" },
          { icon: "AlertTriangle", label: "Tattoos", value: "Refused at many places; workarounds exist" },
          { icon: "MapPin", label: "Closest real onsen", value: "Hakone and Kusatsu, 90 min plus" },
        ],
        sections: [
          {
            title: "Onsen, Sento, and Which One Tokyo Has",
            icon: "Star",
            content: "These two words are used interchangeably in English and mean different things.\n\n**An onsen uses natural hot spring water**, legally defined in Japan by temperature at source and by mineral content. **A sento is a public bathhouse using heated tap water.** The bathing is identical; the water is not.\n\nTokyo has both, but its onsen are scattered and modest — the city is not a hot spring region. Its **sento are everywhere**, and they are the more interesting institution: neighbourhood bathhouses where people go after work, with tiled murals of Mount Fuji, plastic stools, and a woman at the front desk who has run the place for forty years.\n\nA visitor's instinct is to seek out the onsen. The better advice for Tokyo is to go to a sento, because the sento is the living version of the culture and the onsen is a two-hour train ride away in Hakone or Kusatsu, where it is done far better.\n\nIf the etiquette is what puts you off, a guided visit removes the problem entirely — our [sento experience in Shin-Okubo](/japan/tokyo/tokyo-sento-bathhouse-experience-tattoo-friendly) sends a same-gender guide into the bath with you to walk you through it, and it accepts tattoos.",
            tourCard: TOUR_CARD_SENTO,
          },
          {
            title: "The Etiquette, Step by Step",
            icon: "Info",
            content: "The rules are simple and the consequences of getting them wrong are social rather than serious. Nobody will shout at you; several people will notice.\n\n**1. Baths are separated by gender.** Red curtain for women, blue for men, generally.\n\n**2. You bathe nude.** No swimwear, no shorts, no exceptions. This is the part most visitors need a moment to accept, and it is genuinely non-negotiable.\n\n**3. Leave everything in the locker** except a small towel.\n\n**4. Wash first, thoroughly, sitting down.** The seated shower stations are where you actually get clean — soap, shampoo, rinse completely. The bath is for soaking in already-clean water, which is why this matters.\n\n**5. Rinse off all the soap** before you get in. All of it.\n\n**6. The small towel does not go in the water.** Fold it and put it on your head, or leave it on the side. This is the single most common visitor mistake.\n\n**7. Do not swim, splash or put your head under.**\n\n**8. Tie long hair up** so it stays out of the water.\n\n**9. Do not drain the bath** when you leave — everyone shares the same water.\n\n**10. Dry off roughly** with the small towel before returning to the changing room.\n\nThat is the whole of it. Ten minutes of instruction and it becomes obvious.",
          },
          {
            title: "The Tattoo Question",
            icon: "AlertTriangle",
            content: "This is the reason a large number of visitors never go, and it deserves a straight answer.\n\n**Many Japanese baths refuse entry to anyone with visible tattoos.** The association is with organised crime, and although that association means very little for a foreign visitor with a small design, the door policy usually does not distinguish. Signs are often in Japanese only.\n\nPolicies vary and are slowly relaxing, but you cannot assume, and being refused in person is worse than not going.\n\n**What actually works:**\n\n| Approach | How well it works |\n|---|---|\n| **A guided visit to a tattoo-friendly sento** | Reliable — the venue is chosen for it |\n| **A private bath (kashikiri) at a ryokan** | Reliable, and the standard fix in Hakone |\n| **A room with its own bath** | Reliable, and the reason many pay the premium |\n| **Cover-up patches** | Works at some places, refused at others |\n| **Turning up and hoping** | Poor |\n\nOur [guided sento visit](/japan/tokyo/tokyo-sento-bathhouse-experience-tattoo-friendly) is at a bathhouse that accepts tattoos and includes the entry fee, soap and shampoo, with a same-gender guide alongside you. Our [Mount Takao day](/japan/tokyo/tokyo-mount-takao-hike-ramen-tattoo-friendly-onsen) ends at a natural hot spring that also accepts them, which is the closest thing to a proper onsen day from Tokyo.\n\nFor Hakone, see [where to stay](/japan/hakone/where-to-stay-in-hakone) — the private-bath route is the standard solution there.",
          },
          {
            title: "Where to Go",
            icon: "MapPin",
            content: "**In the city — sento.** Neighbourhood bathhouses exist in every ward and cost very little. The good ones have painted Fuji murals above the baths, a tradition that dates to 1912 and is now maintained by a handful of remaining painters. Some have added saunas and cold plunges; the sauna boom in Japan has been substantial and has kept a lot of sento alive.\n\n**In the city — onsen facilities.** Odaiba and a few other spots have large complexes with real spring water pumped from depth, plus food halls and relaxation floors. They are comfortable, family-friendly and considerably less atmospheric than a working sento. Reasonable in bad weather.\n\n**A day out — Mount Takao.** Under an hour from Shinjuku, with a natural hot spring at the foot of the mountain. Combined with the hike, this is the most efficient onsen day from Tokyo, and [the guided version](/japan/tokyo/tokyo-mount-takao-hike-ramen-tattoo-friendly-onsen) ends there with towels included.\n\n**Overnight — Hakone.** Ninety minutes by Romancecar, and the proper answer if you want the full ryokan and onsen evening. See our [Hakone accommodation guide](/japan/hakone/where-to-stay-in-hakone) for how a ryokan night actually works.\n\n**Further — Kusatsu, Nikko, Izu.** All two to three hours out and all better than anything in Tokyo. The [Izu coastal day](/japan/hakone/izu-peninsula-day-trip-from-tokyo-mount-omuro-jogasaki) finishes in Shuzenji, an onsen town on a river gorge.",
          },
          {
            title: "Practical Details",
            icon: "Wallet",
            content: "**Cost.** A neighbourhood sento is one of the cheapest things you can do in Tokyo — the entry price is regulated by the metropolitan government. Onsen complexes cost several times more. Soap and shampoo are sometimes provided and sometimes sold at the desk; a guided visit usually includes them.\n\n**What to bring.** A small towel and a larger one, or rent them. Nothing else.\n\n**Timing.** Sento are evening institutions — most open in the afternoon and run late, because they exist for people finishing work. Going at nine at night is normal.\n\n**Medical notes.** Do not bathe drunk. Do not stay in a hot bath for long stretches; five to ten minutes at a time with breaks is the norm. Drink water. If you have heart problems or high blood pressure, take the temperature seriously — Japanese baths run hotter than most Western equivalents, frequently above 40°C.\n\n**Jewellery.** Sulphur springs tarnish silver permanently. Take silver off and leave it in the locker; gold and platinum are fine.\n\n**Children** are welcome at sento and go with the parent of their own gender, up to an age that varies by facility.\n\n**Photography** is forbidden in every bathing area, everywhere, without exception. Leave the phone in the locker.",
          },
        ],
        faqs: [
          { q: "What is the difference between an onsen and a sento?", a: "**An onsen uses natural hot spring water**, legally defined by temperature and mineral content. **A sento is a public bathhouse with heated tap water.** The bathing is the same; the water is not. Tokyo has far better sento than onsen." },
          { q: "Do I have to be naked?", a: "Yes. Japanese bathing is nude and baths are separated by gender. No swimwear, no exceptions. It is the part most visitors need a moment to accept." },
          { q: "Can I go to an onsen with tattoos?", a: "Many refuse visible tattoos. The reliable options are **a guided visit to a tattoo-friendly bathhouse**, **a private bath at a ryokan**, or **a room with its own bath**. Cover-up patches work at some places and not others." },
          { q: "What is the most common mistake visitors make?", a: "**Putting the small towel in the water.** Fold it on your head or leave it at the side. The second is not washing thoroughly enough at the seated stations before getting in." },
          { q: "Where is the nearest real onsen to Tokyo?", a: "**Mount Takao**, under an hour from Shinjuku, has a natural hot spring at the foot of the mountain. For a proper onsen evening, **Hakone** is ninety minutes by Romancecar." },
          { q: "How hot are the baths?", a: "Frequently above 40°C, hotter than most Western equivalents. Stay in for five to ten minutes at a time with breaks, drink water, and take it seriously if you have heart problems or high blood pressure." },
          { q: "Can I take photos?", a: "No. Photography is forbidden in every bathing area without exception. Leave your phone in the locker." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is the difference between an onsen and a sento?", acceptedAnswer: { "@type": "Answer", text: "**An onsen uses natural hot spring water**, legally defined by temperature and mineral content. **A sento is a public bathhouse with heated tap water.** The bathing is the same; the water is not. Tokyo has far better sento than onsen." } },
            { "@type": "Question", name: "Do I have to be naked?", acceptedAnswer: { "@type": "Answer", text: "Yes. Japanese bathing is nude and baths are separated by gender. No swimwear, no exceptions. It is the part most visitors need a moment to accept." } },
            { "@type": "Question", name: "Can I go to an onsen with tattoos?", acceptedAnswer: { "@type": "Answer", text: "Many refuse visible tattoos. The reliable options are **a guided visit to a tattoo-friendly bathhouse**, **a private bath at a ryokan**, or **a room with its own bath**. Cover-up patches work at some places and not others." } },
            { "@type": "Question", name: "What is the most common mistake visitors make?", acceptedAnswer: { "@type": "Answer", text: "**Putting the small towel in the water.** Fold it on your head or leave it at the side. The second is not washing thoroughly enough at the seated stations before getting in." } },
            { "@type": "Question", name: "Where is the nearest real onsen to Tokyo?", acceptedAnswer: { "@type": "Answer", text: "**Mount Takao**, under an hour from Shinjuku, has a natural hot spring at the foot of the mountain. For a proper onsen evening, **Hakone** is ninety minutes by Romancecar." } },
            { "@type": "Question", name: "How hot are the baths?", acceptedAnswer: { "@type": "Answer", text: "Frequently above 40°C, hotter than most Western equivalents. Stay in for five to ten minutes at a time with breaks, drink water, and take it seriously if you have heart problems or high blood pressure." } },
            { "@type": "Question", name: "Can I take photos?", acceptedAnswer: { "@type": "Answer", text: "No. Photography is forbidden in every bathing area without exception. Leave your phone in the locker." } },
          ],
        },
        heroImage: TOUR_CARD_SENTO.image,
      };
    case "shibuya-sky-guide":
      return {
        title: "Shibuya Sky: Tickets, Timing and Whether It Beats the Other Decks",
        seoTitle: "Shibuya Sky Guide (2026)",
        description: "Shibuya Sky sells out days ahead in peak season and the sunset slots go first. How the ticketing works, when to go, and how it compares to Skytree and Tokyo Tower.",
        fastFacts: [
          { icon: "MapPin", label: "Height", value: "About 230 m, open-air rooftop" },
          { icon: "Clock", label: "Best slot", value: "45-60 minutes before sunset" },
          { icon: "AlertTriangle", label: "Booking", value: "Timed entry; sunset slots sell out first" },
          { icon: "AlertTriangle", label: "Rooftop closes", value: "In rain, high wind and lightning" },
        ],
        sections: [
          {
            title: "Why This One and Not the Others",
            icon: "Star",
            content: "Tokyo has three well-known viewpoints and they are not interchangeable.\n\n**Shibuya Sky** is the roof of Shibuya Scramble Square, about 230 metres up, and the thing that separates it is that **the top level is open air**. No glass between you and the city. You are standing on a rooftop with a low parapet and a helipad, and the effect is completely different from looking through a window.\n\nIt also has the better view of the two things people actually want to photograph: **Shibuya Crossing directly below**, and **Mount Fuji on the western horizon** on clear winter days.\n\n**Tokyo Skytree** is far taller at 634 metres, which sounds decisive and is not. From that height the city becomes an abstract grid, and it is in the east, away from the skyline everyone pictures. Better on a clear day for sheer scale.\n\n**Tokyo Tower** is the lowest and the most nostalgic. Its real value is being *in* the photograph rather than on top of it — the tower lit orange is the classic Tokyo image, which is why our [yakatabune cruise](/japan/tokyo/tokyo-yakatabune-houseboat-cruise-sukiyaki-shamisen) bundles the observation deck rather than making it the point.\n\nIf you are choosing one, choose Shibuya Sky. If you are choosing two, add Skytree on a genuinely clear day.",
            tourCard: TOUR_CARD_NIGHTWALK,
          },
          {
            title: "How the Ticketing Actually Works",
            icon: "AlertTriangle",
            content: "This is where most visitors come unstuck.\n\n**Entry is timed.** You book a specific slot, not a day, and you are admitted within that window.\n\n**The sunset slots go first.** In practice the hour either side of sunset is what everyone wants, and those slots disappear days in advance in spring, autumn and any holiday period. If you turn up hoping to buy at the door on a Saturday in November, you will not get the slot you want.\n\n**Same-day tickets exist** but are limited and released on the day, and they are the leftovers rather than the good times.\n\n**Weather closes the roof.** The open-air level shuts in rain, strong wind and lightning. The indoor level below stays open, and the operator's refund policy depends on how they classify the day — check it before you book a slot around a marginal forecast.\n\n**The practical workaround** is to book an experience that includes the ticket. Three of ours do, and the timed entry is arranged for you: the [two-hour Shibuya night walk](/japan/tokyo/tokyo-shibuya-night-walk-sky-deck-miyashita-park), the [three-hour Shibuya and Shinjuku photo tour](/japan/tokyo/tokyo-night-photo-tour-shibuya-sky-shinjuku). That removes the slot problem and gives you someone who knows where on the deck to stand.",
          },
          {
            title: "When to Go",
            icon: "Clock",
            content: "**Forty-five to sixty minutes before sunset** is the answer for almost everyone. You get the city in daylight, the sun going down behind the skyline, and the grid lighting up — three different views from one slot, which no other timing gives you.\n\n**For Mount Fuji, go in winter and go early.** Fuji is visible from Shibuya Sky on clear days, most reliably from November to February, and most reliably in the morning before haze builds. Summer visibility is poor.\n\n**For the crossing**, any time works, but after dark is better — the screens on the surrounding buildings are at full brightness and the intersection glows.\n\n**Avoid** the hour immediately after opening on weekends, and any slot on a public holiday if you can.\n\n**How long you need:** most people spend forty-five minutes to an hour. There is seating, a bar, and the hammock-style netting on the roof, and it is a pleasant place to stay rather than a viewpoint you photograph and leave.",
          },
          {
            title: "Practical Details",
            icon: "Info",
            content: "**Loose items are not allowed on the rooftop.** Bags, tripods, hats and anything else that could blow off go into lockers before you go up — this is enforced and it surprises people carrying a camera bag. Phones and small cameras are fine, usually with a strap.\n\n**Tripods and selfie sticks are banned** on the open-air level.\n\n**There is no re-entry.** Once you leave, that is the visit.\n\n**Getting there:** Shibuya Scramble Square sits directly above Shibuya Station, so no walking is involved. The entrance and lift lobby are signposted inside the building.\n\n**Dress for wind.** It is 230 metres up and open. A rooftop in February is considerably colder than the street, and the temperature difference on a windy evening is not small.\n\n**Accessibility:** the indoor level is fully accessible; check current arrangements for the rooftop before booking if that matters.\n\n**Combining it:** it works naturally with an evening in Shibuya. Our [Shibuya highlights walk](/japan/tokyo/tokyo-shibuya-highlights-walk-hidden-viewpoint) covers the crossing and a free local viewpoint in ninety minutes for under thirty dollars, which is a good pairing if you want context before you go up — see also the [Shibuya Crossing guide](/japan/tokyo/shibuya-crossing-guide).",
          },
        ],
        faqs: [
          { q: "Do I need to book Shibuya Sky in advance?", a: "Yes, in practice. Entry is **timed** and the slots around sunset sell out days ahead in spring, autumn and holiday periods. Same-day tickets exist but are limited and are the leftover times." },
          { q: "What is the best time to visit Shibuya Sky?", a: "**Forty-five to sixty minutes before sunset** — you get daylight, the sunset and the city lighting up in one slot. For Mount Fuji, come on a clear winter morning instead." },
          { q: "Is Shibuya Sky better than Tokyo Skytree?", a: "For most visitors, yes. Shibuya Sky's top level is **open air**, it looks straight down on Shibuya Crossing and it faces the classic skyline. Skytree is far taller but the view becomes an abstract grid and it sits east of the centre." },
          { q: "What happens if it rains?", a: "The **open-air rooftop closes** in rain, high wind and lightning. The indoor level stays open. Refund policy depends on how the operator classifies the day, so check before booking around a marginal forecast." },
          { q: "Can I take a bag or tripod up?", a: "No. **Loose items go in lockers** before the rooftop — bags, hats, tripods and selfie sticks are not allowed up there. Phones and small cameras are fine." },
          { q: "Can I see Mount Fuji from Shibuya Sky?", a: "On clear days, yes — most reliably **November to February and in the morning**, before haze builds. Summer visibility is poor." },
          { q: "How long should I allow?", a: "**Forty-five minutes to an hour.** There is seating and a bar, and it is a place to stay rather than a viewpoint to photograph and leave. There is no re-entry once you exit." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Do I need to book Shibuya Sky in advance?", acceptedAnswer: { "@type": "Answer", text: "Yes, in practice. Entry is **timed** and the slots around sunset sell out days ahead in spring, autumn and holiday periods. Same-day tickets exist but are limited and are the leftover times." } },
            { "@type": "Question", name: "What is the best time to visit Shibuya Sky?", acceptedAnswer: { "@type": "Answer", text: "**Forty-five to sixty minutes before sunset** — you get daylight, the sunset and the city lighting up in one slot. For Mount Fuji, come on a clear winter morning instead." } },
            { "@type": "Question", name: "Is Shibuya Sky better than Tokyo Skytree?", acceptedAnswer: { "@type": "Answer", text: "For most visitors, yes. Shibuya Sky's top level is **open air**, it looks straight down on Shibuya Crossing and it faces the classic skyline. Skytree is far taller but the view becomes an abstract grid and it sits east of the centre." } },
            { "@type": "Question", name: "What happens if it rains?", acceptedAnswer: { "@type": "Answer", text: "The **open-air rooftop closes** in rain, high wind and lightning. The indoor level stays open. Refund policy depends on how the operator classifies the day, so check before booking around a marginal forecast." } },
            { "@type": "Question", name: "Can I take a bag or tripod up?", acceptedAnswer: { "@type": "Answer", text: "No. **Loose items go in lockers** before the rooftop — bags, hats, tripods and selfie sticks are not allowed up there. Phones and small cameras are fine." } },
            { "@type": "Question", name: "Can I see Mount Fuji from Shibuya Sky?", acceptedAnswer: { "@type": "Answer", text: "On clear days, yes — most reliably **November to February and in the morning**, before haze builds. Summer visibility is poor." } },
            { "@type": "Question", name: "How long should I allow?", acceptedAnswer: { "@type": "Answer", text: "**Forty-five minutes to an hour.** There is seating and a bar, and it is a place to stay rather than a viewpoint to photograph and leave. There is no re-entry once you exit." } },
          ],
        },
        heroImage: TOUR_CARD_NIGHTWALK.image,
      };
    case "tokyo-samurai-and-ninja-experiences":
      return {
        title: "Samurai and Ninja Experiences in Tokyo: Sword Classes, Shuriken, and What Is Actually Historical",
        seoTitle: "Tokyo Samurai & Ninja Experiences 2026",
        description: "Which Tokyo samurai and ninja experiences teach a real discipline, which are a photo in costume, how long each takes, and how to choose for kids versus adults.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kamakura-private-and-customizable-tour-all-in-one-experience-tokyo/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Typical length", value: "60 to 90 minutes" },
          { icon: "users", label: "Group size", value: "Small, usually 2 to 10" },
          { icon: "map", label: "Where", value: "Asakusa, Shinjuku and Akihabara" },
          { icon: "ticket", label: "Price band", value: "USD 40 to 150 per person" },
          { icon: "shield", label: "Real steel", value: "Only in iaido or tameshigiri classes, adults only" },
          { icon: "calendar", label: "Book ahead", value: "2 to 3 days in high season" },
        ],
        sections: [

          {
            title: "Three different things sold under one word",
            icon: "landmark",
            content: "Tokyo sells three products as samurai experiences and they are not the same. The first is a martial-arts class: iaido (drawing and cutting with a katana) or kenjutsu, taught by a practitioner, usually with a wooden or blunt sword and a real one only for a supervised tameshigiri cut through a rolled tatami mat. The second is a performance with participation, where actors in armour stage a fight and you learn a short choreography. The third is a costume session: armour or a kimono, a sword for the photos, thirty minutes. All three are enjoyable; the mistake is booking one expecting another. Read the itinerary for the words 'training', 'show' and 'photo' and you will know which you have.",
            tourCard: {
              slug: "kamakura-private-and-customizable-tour-all-in-one-experience-tokyo",
              title: "Kamakura Private and Customizable Tour - All-in-One Experience (Tokyo)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 108.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kamakura-private-and-customizable-tour-all-in-one-experience-tokyo/img0/1600.webp",
            },
          },
          {
            title: "Ninja sessions and who they suit",
            icon: "users",
            content: "Ninja experiences run mostly in Asakusa and around Akihabara, with shuriken throwing, a blowpipe, a short stealth-walking drill and a costume. They are built for families: children from about six can take part, the props are foam or rubber, and the sessions run in English. The samurai-ninja museum in Asakusa combines a small collection of real armour and blades with a shuriken range, which makes it the best single stop if you have one afternoon and mixed ages. The [Akihabara guide](/japan/tokyo/akihabara-guide) covers what else is nearby.",
            tourCard: {
              slug: "samurai-ninja-museum-asakusa-samurai-sword-lesson-and-tour-tokyo",
              title: "Samurai Ninja Museum Asakusa: Samurai Sword Lesson and Tour (Tokyo)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 103.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-ninja-museum-asakusa-samurai-sword-lesson-and-tour-tokyo/img0/1600.webp",
            },
          },
          {
            title: "What is historical and what is not",
            icon: "book",
            content: "Samurai were the warrior class from roughly the 12th century until the class was abolished in the 1870s; Edo (Tokyo) was their capital from 1603. Ninja were covert agents mostly from the Iga and Koga regions, and almost everything about black costumes comes from later theatre. Good instructors say this plainly. Two places in Tokyo tie the theme to real history: the sword collection at the Japanese Sword Museum in Ryogoku, and the Sengaku-ji temple graves of the 47 ronin, whose 1702 revenge is the most famous samurai story in Japan and is a ten-minute walk from Sengakuji station.",
            tourCard: {
              slug: "small-group-imperial-palace-historical-walking-tour-in-tokyo",
              title: "Small-group Imperial Palace Historical Walking Tour in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 33.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-imperial-palace-historical-walking-tour-in-tokyo/img0/1600.webp",
            },
          },
          {
            title: "Choosing by age and time",
            icon: "clock",
            content: "With children under ten: a ninja session, 60 minutes, Asakusa. Teenagers and adults who want to sweat: an iaido or kenjutsu class, 90 minutes, and expect stance and etiquette drills before any cutting. For a photo and a story: the costume session, book it in the morning when studios are quiet. A tameshigiri cut with live steel is offered to adults only and the instructor decides who is ready. Wear trousers you can kneel in; everything else is provided.",
            tourCard: {
              slug: "samurai-ninja-museum-asakusa-samurai-sword-lesson-for-families-tokyo",
              title: "Samurai Ninja Museum Asakusa: Samurai Sword Lesson for Families (Tokyo)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 70.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-ninja-museum-asakusa-samurai-sword-lesson-for-families-tokyo/img0/1600.webp",
            },
          },
          {
            title: "Combining it with the rest of the day",
            icon: "map",
            content: "Asakusa sessions sit next to [Senso-ji](/japan/tokyo/senso-ji-asakusa-guide) and the Sumida riverside, so an early temple visit, the class, then lunch on Kappabashi works well. Shinjuku sessions pair with the [sumo](/japan/tokyo/tokyo-sumo-guide) morning practice on the days it runs, since both are physical and both finish by early afternoon. Budget USD 40 to 60 for a ninja or costume session and USD 90 to 150 for a taught sword class with a cut.",
            tourCard: {
              slug: "samurai-ninja-museum-shinjuku-guided-tour-and-ninja-experience-tokyo",
              title: "Samurai Ninja Museum Shinjuku: Guided Tour and Ninja Experience (Tokyo)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 30.00",
              duration: "1 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-ninja-museum-shinjuku-guided-tour-and-ninja-experience-tokyo/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Do you use real swords in Tokyo samurai classes?", a: "Only in supervised iaido or tameshigiri sessions for adults, and only for the cutting part. Drills use wooden or blunt swords. Performance and costume sessions never use live blades." },
          { q: "Are ninja experiences suitable for children?", a: "Yes, most take children from about six, with foam shuriken and short drills. Asakusa has the widest choice." },
          { q: "How long does a samurai experience take?", a: "Sixty to ninety minutes for a class, thirty to forty-five for a costume session, up to two hours for a show with participation." },
          { q: "Is there anything historical to see?", a: "The Japanese Sword Museum in Ryogoku and Sengaku-ji temple, where the 47 ronin are buried, are both in Tokyo and both are real." },
        ],
      };

    case "tokyo-photography-tours-guide":
      return {
        title: "Tokyo Photography Tours: Night Neon, Portraits in Kimono, and Where the Light Is Good",
        seoTitle: "Tokyo Photography Tours Guide 2026",
        description: "What a Tokyo photo tour actually delivers, the difference between a photo walk and a portrait shoot, the locations that work at each hour, and how many edited images to expect.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/shinjuku-and-shibuya-photo-shoot-and-instant-photos/img0/1600.webp",
        fastFacts: [
          { icon: "camera", label: "Two formats", value: "Photo walk (you shoot) or portrait shoot (you are shot)" },
          { icon: "clock", label: "Best light", value: "Blue hour, about 30 minutes after sunset" },
          { icon: "map", label: "Locations", value: "Shibuya, Shinjuku, Asakusa, Yanaka, Odaiba" },
          { icon: "ticket", label: "Price band", value: "USD 80 to 250" },
          { icon: "image", label: "Delivery", value: "20 to 60 edited photos in 2 to 7 days" },
          { icon: "calendar", label: "Rain", value: "Neon looks better wet; portraits move indoors" },
        ],
        sections: [

          {
            title: "Photo walk or portrait shoot",
            icon: "camera",
            content: "A photo walk is a guided route where a photographer takes you to good spots, explains settings and composition, and you shoot on your own camera or phone. A portrait shoot is the reverse: the photographer shoots you, often in kimono, and delivers edited files. Tokyo has both in volume. Walks suit anyone with a camera they want to use better; shoots suit couples, families and solo travellers who want proof they were there without a selfie stick. Prices overlap, so check which one you are booking.",
            tourCard: {
              slug: "shinjuku-and-shibuya-photo-shoot-and-instant-photos",
              title: "Shinjuku and Shibuya Photo Shoot and Instant Photos",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 100.50",
              duration: "30 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/shinjuku-and-shibuya-photo-shoot-and-instant-photos/img0/1600.webp",
            },
          },
          {
            title: "Night in Shibuya and Shinjuku",
            icon: "moon",
            content: "Tokyo's signature frames are at night: the Shibuya scramble from the second floor of the station-side buildings, Shinjuku's Omoide Yokocho lantern alley, Kabukicho's signs, and the Golden Gai lanes after 21:00. Blue hour, the half hour after sunset when the sky is still deep blue and the signs are on, is the window photographers plan around; in December that is about 17:00, in June about 19:30. Rain helps, the reflections double the neon. The [Shibuya Crossing guide](/japan/tokyo/shibuya-crossing-guide) has the vantage points.",
            tourCard: {
              slug: "shinjuku-izakaya-and-golden-gai-bar-hopping-tour",
              title: "Shinjuku Izakaya and Golden Gai Bar Hopping Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 125.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/shinjuku-izakaya-and-golden-gai-bar-hopping-tour/img0/1600.webp",
            },
          },
          {
            title: "Daytime and old Tokyo",
            icon: "sun",
            content: "For daylight, the east side wins: Senso-ji's Kaminarimon gate before 8:00, the Yanaka backstreets and Nezu shrine's torii tunnel, Nihonbashi's stone bridge, and the Tokyo station facade from the Marunouchi side. Portrait shoots in kimono are mostly booked in Asakusa, where rental shops sit within a few minutes of the temple; spring cherry blossom along the Sumida and Meguro rivers and November ginkgo at Meiji Jingu Gaien are the seasonal add-ons. The [best time to visit](/japan/tokyo/best-time-to-visit-tokyo) page has the dates.",
            tourCard: {
              slug: "tokyo-asakusa-miu-kimono-rental-and-optional-photoshoot-by-local-operator",
              title: "Tokyo Asakusa: Miu Kimono Rental and Optional Photoshoot by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 58.50",
              duration: "Full day",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-asakusa-miu-kimono-rental-and-optional-photoshoot-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "What you get and when",
            icon: "image",
            content: "A portrait shoot of 60 to 90 minutes usually delivers 20 to 60 edited images by download link within a week; ask whether unedited files are included and whether there is a per-image upsell. A photo walk delivers nothing but your own pictures and a few technique notes, which is the point. Photographers here shoot mirrorless bodies, and most will happily set up your camera in manual at the start if you ask. Tripods are banned in many stations and on the scramble itself.",
            tourCard: {
              slug: "asakusa-kimono-rental-with-professional-hairstyling",
              title: "Asakusa Kimono Rental with Professional Hairstyling",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39.00",
              duration: "1 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/asakusa-kimono-rental-with-professional-hairstyling/img0/1600.webp",
            },
          },
          {
            title: "Booking sense",
            icon: "calendar",
            content: "Two to three hours is enough. Book night walks a week ahead in autumn, when the light is cleanest and the tours fill; kimono shoots need the rental slot booked too, so allow three hours door to door. A private walk for two runs USD 150 to 250; group walks USD 80 to 120; portrait sessions USD 120 to 250 depending on length and the number of delivered files.",
            tourCard: {
              slug: "private-makeover-photography-studio-in-luxury-kimono-in-tokyo",
              title: "Private Makeover Photography Studio in Luxury Kimono in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 293.00",
              duration: "2.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-makeover-photography-studio-in-luxury-kimono-in-tokyo/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What is the difference between a Tokyo photo walk and a photo shoot?", a: "On a walk you take the photos with guidance; on a shoot a photographer photographs you and delivers edited files. Both run 60 to 180 minutes." },
          { q: "Where are the best night photo spots in Tokyo?", a: "Shibuya scramble from an elevated view, Omoide Yokocho and Kabukicho in Shinjuku, Golden Gai after 21:00, and the Sumida riverside under Skytree." },
          { q: "How many photos do you get from a Tokyo portrait shoot?", a: "Typically 20 to 60 edited images delivered within a week. Check whether raw files cost extra." },
          { q: "Can I use a tripod?", a: "Not on the scramble, in stations, or in most shrine grounds. Handheld at high ISO is how the night tours work." },
        ],
      };

    case "tokyo-cycling-tours-guide":
      return {
        title: "Cycling in Tokyo: E-Bike and Bicycle Tours, the Routes That Work, and the Rules of the Road",
        seoTitle: "Tokyo Cycling & E-Bike Tours 2026",
        description: "Why a bike covers four times the ground of a walking tour in Tokyo, the standard routes through the palace, Yanaka and the bay, what e-bikes change, and the traffic rules tourists get wrong.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-2-hour-e-bike-ride-city-or-imperial-palace-in-tokyo/img0/1600.webp",
        fastFacts: [
          { icon: "bike", label: "Formats", value: "E-bike, city bike, night rides" },
          { icon: "clock", label: "Length", value: "3 hours standard, 5 to 6 full day" },
          { icon: "map", label: "Routes", value: "Imperial Palace loop, Yanaka, Sumida to Odaiba" },
          { icon: "ticket", label: "Price band", value: "USD 60 to 130" },
          { icon: "shield", label: "Helmet", value: "Recommended by law since 2023, provided" },
          { icon: "users", label: "Minimum age", value: "Usually 12, some e-bike tours 15" },
        ],
        sections: [

          {
            title: "Why Tokyo works on a bike",
            icon: "bike",
            content: "Tokyo is flat across the whole east side and the centre, its arterial roads have wide pavements where slow cycling is tolerated, and the distances between the famous neighbourhoods are exactly awkward: too far to walk, too close for the train to feel worth it. A three-hour ride covers the Imperial Palace moat, Nihonbashi, Ginza and Tsukiji, or Yanaka, Ueno and Asakusa, which would be a full day on foot. E-bikes flatten the few hills on the west side (Shibuya, Roppongi, Akasaka) and let mixed-fitness groups stay together.",
            tourCard: {
              slug: "private-2-hour-e-bike-ride-city-or-imperial-palace-in-tokyo",
              title: "Private 2-Hour E-Bike Ride, City or Imperial Palace in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 58.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-2-hour-e-bike-ride-city-or-imperial-palace-in-tokyo/img0/1600.webp",
            },
          },
          {
            title: "The standard routes",
            icon: "map",
            content: "Central loop: Tokyo station, the palace's outer gardens and moat, the Nihonbashi bridge, Ginza's backstreets and the old Tsukiji outer market, then the Hama-rikyu garden edge. Old Tokyo: Yanaka cemetery and its shotengai, Nezu shrine, Ueno park and down to Asakusa and the Sumida. Bay ride: Tsukiji to Tsukishima, over the Kachidoki bridge and along the waterfront towards Toyosu and Odaiba, which is where you see the scale of the port. Night rides run Omotesando, Roppongi and Tokyo Tower, lit from about 18:00. The [getting around](/japan/tokyo/getting-around-tokyo) page explains where trains beat bikes.",
            tourCard: {
              slug: "harajuku-tokyo-hand-building-pottery-class-standard-by-local-operator",
              title: "Harajuku Tokyo: Hand-Building Pottery Class (Standard) by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 73.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/harajuku-tokyo-hand-building-pottery-class-standard-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Rules that matter",
            icon: "shield",
            content: "Cycle on the left. Pavement cycling is allowed on most main roads where signed, and tolerated elsewhere at walking pace, but pedestrians have priority and a bell is for warning, not clearing a path. Helmets have been a legal duty of effort since April 2023; tours provide them. No phones in hand, no headphones on both ears, no riding after drinking, and lights on after dark, all enforced with on-the-spot fines. Park only in racks; the city tows bikes from pavements within hours. Guides handle the parking on tours, which is one of the reasons to take one rather than rent.",
            tourCard: {
              slug: "3h-private-e-bike-tours-starting-at-your-hotel-in-tokyo",
              title: "3h Private E-bike Tours, Starting at Your Hotel in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 202.00",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/3h-private-e-bike-tours-starting-at-your-hotel-in-tokyo/img0/1600.webp",
            },
          },
          {
            title: "Renting instead",
            icon: "ticket",
            content: "Docomo's red share bikes are everywhere and cost a few hundred yen an hour through the app, and they are electric-assisted; they are fine for a short hop but heavy for a day. Rental shops in Asakusa and around Tokyo station rent proper city bikes and e-bikes by the day for USD 15 to 40. Take a tour first if you have never cycled in a Japanese city: three hours with a guide teaches the left-side habits and the pavement etiquette, then rent.",
            tourCard: {
              slug: "kamakura-enoshima-trip-with-train-ride-great-buddha",
              title: "Kamakura, Enoshima Trip With Train Ride, Great Buddha",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 101.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kamakura-enoshima-trip-with-train-ride-great-buddha/img0/1600.webp",
            },
          },
          {
            title: "Seasons and weather",
            icon: "calendar",
            content: "October, November, March and April are the riding months: dry, 12 to 20 degrees, and cherry blossom or ginkgo along the moat. July and August are 33 degrees and humid, so morning rides only. Tours run in light rain with ponchos and cancel in typhoons, which are August to early October; the [best time to visit](/japan/tokyo/best-time-to-visit-tokyo) page has the monthly detail.",
            tourCard: {
              slug: "private-3-hour-e-bike-tour-of-best-city-highlights-in-tokyo",
              title: "Private 3-Hour E-Bike Tour of Best City Highlights in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 75.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-3-hour-e-bike-tour-of-best-city-highlights-in-tokyo/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Tokyo safe to cycle in?", a: "Yes on the standard routes. Traffic is orderly, drivers expect bikes, and tours use pavements and park paths where roads are busy. Ride on the left and never cycle after drinking." },
          { q: "Do I need to be fit for a Tokyo bike tour?", a: "No. The city is flat and most tours are e-bikes at a gentle pace with stops every 15 to 20 minutes." },
          { q: "Can children join Tokyo cycling tours?", a: "From about 12 on city bikes; e-bike tours often set 15 as the minimum. Child seats are rare on tours." },
          { q: "How much does a Tokyo bike tour cost?", a: "USD 60 to 90 for a three-hour group ride, USD 100 to 130 for private or full-day e-bike tours." },
        ],
      };

    case "tokyo-kimono-and-tea-ceremony-guide":
      return {
        title: "Kimono Rental and Tea Ceremony in Tokyo: Where to Do Each, What It Costs, and the Etiquette That Matters",
        seoTitle: "Tokyo Kimono & Tea Ceremony Guide 2026",
        description: "How kimono rental works in Asakusa, what a 45-minute tea ceremony actually includes, the neighbourhoods where the two combine, and the rules nobody tells you until you break them.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/asakusa-kimono-rental-with-professional-hairstyling/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Kimono rental", value: "Full day, return by 17:00 to 18:00" },
          { icon: "ticket", label: "Kimono cost", value: "USD 25 to 80 with dressing" },
          { icon: "ticket", label: "Tea ceremony", value: "USD 25 to 70, 45 to 60 minutes" },
          { icon: "map", label: "Best areas", value: "Asakusa for kimono, Asakusa and Ginza for tea" },
          { icon: "shield", label: "Sit", value: "Seiza is optional in tourist sessions; chairs exist" },
          { icon: "calendar", label: "Book", value: "Kimono 2 to 7 days ahead in sakura season" },
        ],
        sections: [

          {
            title: "How kimono rental works",
            icon: "landmark",
            content: "You choose a kimono from racks sorted by colour and price band, staff dress you in about 20 minutes (the under-layers, the obi, the tabi socks and the sandals are all included), and you walk out for the day. Return is by late afternoon. Asakusa has dozens of shops within five minutes of Senso-ji, which is why most people rent there: the temple, Nakamise street and the Sumida riverside give you the backdrop without a train. Hair styling is a small add-on, and yukata, the light cotton summer version, replaces kimono from June to September. Men's rental exists at most shops.",
            tourCard: {
              slug: "asakusa-kimono-rental-with-professional-hairstyling",
              title: "Asakusa Kimono Rental with Professional Hairstyling",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39.00",
              duration: "1 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/asakusa-kimono-rental-with-professional-hairstyling/img0/1600.webp",
            },
          },
          {
            title: "What a tea ceremony session includes",
            icon: "cup",
            content: "A tourist-facing tea ceremony runs 45 to 60 minutes in a tatami room: a short explanation of the Way of Tea and its four principles (harmony, respect, purity, tranquillity), the host's preparation of thick or thin matcha, a sweet served first to balance the bitterness, and then you whisk a bowl yourself. English is standard, chairs are offered to anyone who cannot kneel, and photos are allowed at the end. It is a simplified form of a ceremony that in full runs four hours; nobody pretends otherwise, and it is still the clearest window into the aesthetic behind Japanese hospitality.",
            tourCard: {
              slug: "kimono-tea-ceremony-with-matcha-and-sweet-in-tokyo",
              title: "Kimono Tea Ceremony with Matcha and Sweet in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 70.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kimono-tea-ceremony-with-matcha-and-sweet-in-tokyo/img0/1600.webp",
            },
          },
          {
            title: "Where to do each",
            icon: "map",
            content: "Asakusa is the place to combine both: several tea houses on the streets west of the temple take walk-ins in kimono. Ginza and Nihonbashi have more formal tea rooms attached to old confectioners and department stores. Meiji Jingu and the Hamarikyu garden's Nakajima teahouse serve matcha with a view rather than a lesson, at a few hundred yen, and are good if you want the taste without the hour. The [Senso-ji guide](/japan/tokyo/senso-ji-asakusa-guide) covers the temple side of the morning.",
            tourCard: {
              slug: "authentic-tea-ceremony-with-matcha-and-kimono-in-tokyo",
              title: "Authentic Tea Ceremony with Matcha and Kimono in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 68.00",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/authentic-tea-ceremony-with-matcha-and-kimono-in-tokyo/img0/1600.webp",
            },
          },
          {
            title: "Etiquette worth knowing",
            icon: "shield",
            content: "In kimono: the left panel goes over the right (right over left is how the dead are dressed), keep steps short, and sit on the edge of chairs so the obi is not crushed. In the tea room: bow when the bowl is set down, turn it slightly clockwise before drinking so you do not drink from the front, finish in three or four sips, and turn it back. Say the sweet is delicious; it is polite and it usually is. Phones away until the host says photos are fine.",
            tourCard: {
              slug: "matcha-kimono-tea-ceremony-experience-in-tokyo",
              title: "Matcha Kimono Tea Ceremony Experience in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 67.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/matcha-kimono-tea-ceremony-experience-in-tokyo/img0/1600.webp",
            },
          },
          {
            title: "Cost and timing",
            icon: "ticket",
            content: "Kimono rental is USD 25 to 50 for a basic plan and USD 60 to 80 with hair and a premium fabric; tea ceremony sessions USD 25 to 40 in a group, USD 60 to 70 private. Book kimono two to seven days ahead in late March, early April and mid-November, when the shops sell out by 9:00. A comfortable day: dressing at 9:00, temple and photos until 11:30, tea ceremony at noon, lunch, return the kimono by 16:00.",
            tourCard: {
              slug: "matcha-tea-ceremony-experience-in-asakusa",
              title: "Matcha Tea Ceremony Experience in Asakusa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.50",
              duration: "45 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/matcha-tea-ceremony-experience-in-asakusa/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Where is the best place to rent a kimono in Tokyo?", a: "Asakusa. Dozens of shops sit within five minutes of Senso-ji, and the temple, Nakamise street and the river give you the photos without travelling." },
          { q: "Do I have to kneel during a tea ceremony?", a: "No. Tourist sessions offer chairs or low stools, and kneeling is optional." },
          { q: "How long does a tea ceremony take in Tokyo?", a: "Forty-five to sixty minutes for a tourist session including whisking your own bowl." },
          { q: "Can men rent kimono?", a: "Yes, most Asakusa shops have men's kimono and hakama at similar prices." },
        ],
      };

    case "harajuku-guide":
      return {
        title: "Harajuku: Takeshita Street, Omotesando, Meiji Shrine, and How to See All Three Without Wasting the Day",
        seoTitle: "Harajuku Guide 2026: Takeshita, Omotesando, Meiji",
        description: "What Harajuku is now versus its 1990s reputation, the three distinct streets inside it, when Takeshita is unbearable, and the walking order that works from Meiji Shrine down to Shibuya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-pop-culture-and-tradition-tour-meiji-shrine-to-harajuku-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "Station", value: "JR Harajuku, Yamanote line" },
          { icon: "clock", label: "Takeshita quiet", value: "Before 11:00 on weekdays" },
          { icon: "ticket", label: "Meiji Shrine", value: "Free, dawn to dusk" },
          { icon: "landmark", label: "Omotesando", value: "1 km of architecture and flagship stores" },
          { icon: "utensils", label: "Eat", value: "Crepes, rainbow cotton candy, then Cat Street cafes" },
          { icon: "calendar", label: "Sunday", value: "Cosplay is mostly gone; rockabilly dancers still appear at Yoyogi" },
        ],
        sections: [

          {
            title: "What Harajuku is today",
            icon: "landmark",
            content: "Harajuku is one station and three very different streets. Takeshita Street is the 400-metre teenage lane of crepe stands, thrift and idol shops that made the name famous in the 1990s. Omotesando, the zelkova-lined avenue running downhill from the shrine gate, is the opposite: flagship architecture by Ando, Ito and Herzog and de Meuron, and the calmest expensive street in the city. Between them, Cat Street winds towards Shibuya through cafes and small labels. The cosplay crowds on the Jingu bridge that the guidebooks still describe faded more than a decade ago; what remains is the fashion, and the shrine forest that started it all.",
            tourCard: {
              slug: "tokyo-pop-culture-and-tradition-tour-meiji-shrine-to-harajuku-by-local-operator",
              title: "Tokyo Pop Culture and Tradition Tour: Meiji Shrine to Harajuku by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 58.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-pop-culture-and-tradition-tour-meiji-shrine-to-harajuku-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Meiji Shrine first",
            icon: "sun",
            content: "Meiji Jingu, dedicated in 1920 to Emperor Meiji and Empress Shoken, sits in 70 hectares of forest planted from 100,000 donated trees, and it is the reason to arrive early: at 8:00 the gravel avenue under the great torii is quiet, the sake-barrel wall and the inner garden (small fee, irises in June) are empty, and you will often see a Shinto wedding procession on weekend mornings. Entry is free. The station exit is directly beside the first torii. The [Tokyo 3-day itinerary](/japan/tokyo/tokyo-3-day-itinerary) places this as the start of the west-side day.",
            tourCard: {
              slug: "ninja-experience-cafe-harajuku-shibuya",
              title: "Ninja Experience Cafe Harajuku (Shibuya)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 59.50",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ninja-experience-cafe-harajuku-shibuya/img0/1600.webp",
            },
          },
          {
            title: "Takeshita Street, timed right",
            icon: "clock",
            content: "Takeshita opens around 10:00 and by noon on a weekend it is shoulder to shoulder. Go at 10:30 on a weekday, buy the crepe, look at the purikura photo booths and the 100-yen cosmetics, and leave within forty minutes; that is the honest amount of time it rewards. The side lanes (Harajuku street and Urahara behind it) are where the streetwear labels actually are, and they are calm at any hour.",
            tourCard: {
              slug: "tokyo-street-go-kart-tour-by-shibuya-annex",
              title: "Tokyo Street Go-Kart Tour by Shibuya Annex",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 142.50",
              duration: "1 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-street-go-kart-tour-by-shibuya-annex/img0/1600.webp",
            },
          },
          {
            title: "Omotesando and Cat Street",
            icon: "map",
            content: "Walk down Omotesando from the Jingu-mae crossing. Tokyu Plaza's mirrored entrance, the Prada building's diamond glass, Omotesando Hills, and Nezu Museum at the bottom of the hill (Aoyama, a bamboo entrance path and a garden that is worth the ticket). Turn into Cat Street a third of the way down and follow it south for twenty minutes and you arrive at Shibuya, which is the natural end of the day: the [Shibuya Crossing guide](/japan/tokyo/shibuya-crossing-guide) picks up from there.",
            tourCard: {
              slug: "shibuya-and-harajuku-hidden-gems-and-highlights-private-tour-tokyo",
              title: "Shibuya and Harajuku: Hidden Gems and Highlights Private Tour (Tokyo)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 83.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/shibuya-and-harajuku-hidden-gems-and-highlights-private-tour-tokyo/img0/1600.webp",
            },
          },
          {
            title: "Eating and the Sunday question",
            icon: "utensils",
            content: "Eat late lunch on Cat Street or in the backstreets between Omotesando and Aoyama, where the cafes are good and the queues are short. On Sundays, the rockabilly dancers still gather at the Yoyogi park entrance near the shrine in the early afternoon, and the park's flea markets and food events run most weekends; it is the best day for the park and the worst for Takeshita. Harajuku is a half day; pair it with Shibuya after, or the shrine plus Shinjuku before.",
            tourCard: {
              slug: "full-tokyo-meiji-shrine-imperial-palace-asakusa-and-skytree-by-local-operator",
              title: "Full Tokyo: Meiji Shrine, Imperial Palace, Asakusa and Skytree by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 90.00",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/full-tokyo-meiji-shrine-imperial-palace-asakusa-and-skytree-by-local-operator/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Harajuku still worth visiting?", a: "Yes, for Meiji Shrine's forest at opening time, Omotesando's architecture and Cat Street; give Takeshita Street forty minutes, early." },
          { q: "When is Takeshita Street least crowded?", a: "Weekday mornings between 10:30 and 11:30. Weekend afternoons are the worst." },
          { q: "How long does Harajuku take?", a: "Three to four hours for shrine, Takeshita, Omotesando and the walk down Cat Street to Shibuya." },
          { q: "Is Meiji Shrine free?", a: "Yes. Only the inner garden charges a small fee, worth it for the irises in June." },
        ],
      };

    case "kamakura-day-trip-from-tokyo":
      return {
        title: "Kamakura Day Trip from Tokyo: The Great Buddha, Hase-dera, the Hiking Trails, and Enoshima by the Little Green Train",
        seoTitle: "Kamakura Day Trip from Tokyo 2026",
        description: "How to do Kamakura in a day from Tokyo, the order that avoids backtracking, which temples are worth the entry, the Daibutsu hiking trail, and whether to add Enoshima on the Enoden line.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kamakura-enoshima-trip-with-train-ride-great-buddha/img0/1600.webp",
        fastFacts: [
          { icon: "train", label: "From Tokyo", value: "About 1 hour, JR Yokosuka line from Tokyo or Shinagawa" },
          { icon: "ticket", label: "Great Buddha", value: "Small entry fee, extra to go inside the statue" },
          { icon: "clock", label: "Length", value: "Full day, 8 to 9 hours" },
          { icon: "map", label: "Enoden", value: "Kamakura to Fujisawa via Hase and Enoshima" },
          { icon: "mountain", label: "Hike", value: "Daibutsu trail, 3 km, 90 minutes" },
          { icon: "calendar", label: "Hydrangeas", value: "Mid-June at Meigetsu-in and Hase-dera" },
        ],
        sections: [

          {
            title: "Why Kamakura",
            icon: "landmark",
            content: "Kamakura was the seat of Japan's first shogunate from 1185 to 1333, and its temples and shrines sit in a bowl of wooded hills an hour south of Tokyo, beside a surf beach. It is the day trip that feels furthest from the city for the least travel, and it is not a single sight: the 13-metre bronze Great Buddha of 1252, Hase-dera's eleven-headed Kannon and hillside garden, Tsurugaoka Hachimangu's avenue, the zen temples of Kita-Kamakura, and hiking trails that join them through the hills.",
            tourCard: {
              slug: "kamakura-enoshima-trip-with-train-ride-great-buddha",
              title: "Kamakura, Enoshima Trip With Train Ride, Great Buddha",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 101.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kamakura-enoshima-trip-with-train-ride-great-buddha/img0/1600.webp",
            },
          },
          {
            title: "The order that works",
            icon: "map",
            content: "Get off at Kita-Kamakura, not Kamakura: walk Engaku-ji and Kencho-ji, the two great zen temples, then over the hill (or a short bus) to Tsurugaoka Hachimangu and down Komachi street for lunch. Take the Enoden train two stops to Hase, see Hase-dera first (the view over the bay from the top terrace) and then the Great Buddha ten minutes' walk up the road. If legs allow, the Daibutsu hiking trail from behind the Buddha climbs through the woods to Zeniarai Benten, the shrine where money washed in the spring is said to multiply, and comes out near the station. That is the full day done by 16:30.",
            tourCard: {
              slug: "enoshima-kamakura-or-yokohama-tour-enoden-included",
              title: "Enoshima, Kamakura or Yokohama Tour (Enoden Included)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 75.00",
              duration: "11 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/enoshima-kamakura-or-yokohama-tour-enoden-included/img0/1600.webp",
            },
          },
          {
            title: "Adding Enoshima",
            icon: "sun",
            content: "From Hase, the Enoden rattles along the coast to Enoshima in fifteen minutes, past the Kamakura-koko-mae crossing that anime fans photograph. Enoshima island is a causeway, a shrine climb, a lighthouse and, on clear winter days, Mount Fuji across the bay at sunset. Add it if you skipped the hike and it is October to February; in summer the beach crowds make the island slow. Return from Fujisawa or Katase-Enoshima to Shinjuku on the Odakyu line, which avoids repeating the morning route.",
            tourCard: {
              slug: "kamakura-and-enoshima-day-trip-including-temple-tickets",
              title: "Kamakura and Enoshima Day Trip including Temple Tickets",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 75.50",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kamakura-and-enoshima-day-trip-including-temple-tickets/img0/1600.webp",
            },
          },
          {
            title: "Tickets and passes",
            icon: "ticket",
            content: "A Kamakura-Enoshima pass from JR (Tokyo or Yokohama start) or Odakyu's Enoshima-Kamakura freepass (Shinjuku start) covers the round trip and the Enoden for a little more than the plain fares, and saves queuing. Temple entry is a few hundred yen each; the Buddha's interior is a small extra and takes five minutes. Coins and an IC card cover the day; some small temples do not take cards.",
            tourCard: {
              slug: "kamakura-and-enoshima-day-tour-tram-ticket-included",
              title: "Kamakura and Enoshima Day Tour(Tram ticket included)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 92.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kamakura-and-enoshima-day-tour-tram-ticket-included/img0/1600.webp",
            },
          },
          {
            title: "Tours versus alone",
            icon: "users",
            content: "Kamakura is straightforward alone with the plan above. A guide adds the history of the shogunate and the zen temples, which are otherwise just beautiful buildings, and handles the hill paths and bus timings. Private guided days from Tokyo run USD 150 to 300 per group plus train fares; small-group walking tours that meet at Kamakura station cost USD 60 to 100. The [Tokyo day trips](/japan/tokyo/tokyo-day-trips) page compares it with Nikko and Hakone.",
            tourCard: {
              slug: "oze-marshland-hiking-day-trip-via-hatomachi-pass-in-tokyo",
              title: "Oze Marshland Hiking Day Trip via Hatomachi Pass in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 141.50",
              duration: "14 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/oze-marshland-hiking-day-trip-via-hatomachi-pass-in-tokyo/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How long is Kamakura from Tokyo?", a: "About an hour on the JR Yokosuka line from Tokyo station, or the Shonan-Shinjuku line from Shinjuku." },
          { q: "Can you go inside the Great Buddha?", a: "Yes, for a small extra fee. The interior shows how the bronze was cast in sections in 1252." },
          { q: "Is the Daibutsu hiking trail hard?", a: "No. It is about 3 km on a forest path with some roots and steps, 90 minutes at an easy pace, in ordinary trainers." },
          { q: "Should I add Enoshima?", a: "In autumn and winter, yes, for the Fuji sunset from the island. In summer the beach crowds slow everything down." },
        ],
      };

    case "nikko-day-trip-from-tokyo":
      return {
        title: "Nikko Day Trip from Tokyo: Toshogu Shrine, Kegon Falls, Lake Chuzenji, and How to Fit Them into One Day",
        seoTitle: "Nikko Day Trip from Tokyo 2026",
        description: "The two halves of Nikko, the World Heritage shrines and the mountain lake above them, the train and bus logistics from Tokyo, the autumn traffic problem, and what a guided day changes.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nikko-autumn-kegon-falls-lake-chuzenji-and-toshogu/img0/1600.webp",
        fastFacts: [
          { icon: "train", label: "From Tokyo", value: "2 hours, Tobu from Asakusa or JR Shinkansen via Utsunomiya" },
          { icon: "landmark", label: "Toshogu", value: "Tokugawa Ieyasu's mausoleum, 1617, World Heritage" },
          { icon: "mountain", label: "Kegon Falls", value: "97 m, lift to the base viewing deck" },
          { icon: "clock", label: "Length", value: "Full day, 11 to 12 hours door to door" },
          { icon: "calendar", label: "Peak", value: "Mid-October to early November, expect bus queues" },
          { icon: "ticket", label: "Toshogu entry", value: "Around 1,600 yen, more for the museum" },
        ],
        sections: [

          {
            title: "Two Nikkos",
            icon: "map",
            content: "Nikko is a temple town at 550 metres and, above it, a mountain plateau at 1,270 metres reached by the Irohazaka switchback road. The town holds the World Heritage group: Toshogu, the lavishly carved mausoleum of the first Tokugawa shogun, with the sleeping cat and the three monkeys; Rinno-ji temple; and Futarasan shrine, all within a fifteen-minute walk of each other in cedar forest. The plateau holds Lake Chuzenji, the Kegon waterfall that drains it, and in October the best autumn colour within reach of Tokyo. Doing both in a day is possible; doing both properly is a long day.",
            tourCard: {
              slug: "nikko-autumn-kegon-falls-lake-chuzenji-and-toshogu",
              title: "Nikko Autumn Kegon Falls, Lake Chuzenji and Toshogu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 80.00",
              duration: "12 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nikko-autumn-kegon-falls-lake-chuzenji-and-toshogu/img0/1600.webp",
            },
          },
          {
            title: "Getting there",
            icon: "train",
            content: "Tobu's limited express from Asakusa reaches Tobu-Nikko in about two hours; the JR route runs the Shinkansen to Utsunomiya and a local line on, also about two hours, and is the one covered by a JR Pass. Both stations are ten minutes apart at the bottom of town; the shrines are a twenty-minute uphill walk or a short bus. Tobu's Nikko passes bundle the train, the local buses to the shrines and up to Chuzenji, and are the sensible buy for independent days. First trains at about 6:30 make a 9:00 shrine arrival realistic.",
            tourCard: {
              slug: "kegon-falls-lake-chuzenji-and-toshogu-temple-in-tokyo",
              title: "Kegon Falls, Lake Chuzenji and Toshogu Temple in Tokyo",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 142.00",
              duration: "10.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kegon-falls-lake-chuzenji-and-toshogu-temple-in-tokyo/img0/1600.webp",
            },
          },
          {
            title: "The shrine hour",
            icon: "landmark",
            content: "Toshogu opens at 9:00 (8:00 April to October) and the tour buses arrive by 10:00, so be at the gate at opening. The carvings are the point: the Yomeimon gate's 500 figures, the sacred stable with the monkeys, the nemuri-neko cat above the passage to Ieyasu's tomb, up 207 stone steps through the cedars. Allow 90 minutes for Toshogu, then Futarasan and Rinno-ji at a faster pace. The Shinkyo red bridge at the town end of the shrine road is the photo on the way back down.",
            tourCard: {
              slug: "full-tokyo-meiji-shrine-imperial-palace-asakusa-and-skytree-by-local-operator",
              title: "Full Tokyo: Meiji Shrine, Imperial Palace, Asakusa and Skytree by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 90.00",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/full-tokyo-meiji-shrine-imperial-palace-asakusa-and-skytree-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Up to Chuzenji and Kegon",
            icon: "mountain",
            content: "The bus from the shrines climbs the Irohazaka road, 48 hairpins named for the old Japanese syllabary, in about 45 minutes; in the third week of October it can take two hours, which is the autumn problem. Kegon Falls is a five-minute walk from the Chuzenji bus stop, with a paid lift down to the base platform that is worth it for the spray and the scale. The lake shore has boat trips and the Italian embassy villa (a tiny museum). Come down by 15:30 to be on a 17:00 train.",
            tourCard: {
              slug: "explore-3-day-private-tour-of-tokyo-mt-fuji-and-nikko-by-local-operator",
              title: "Explore 3-Day Private Tour of Tokyo, Mt, Fuji and Nikko by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 1531.50",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/explore-3-day-private-tour-of-tokyo-mt-fuji-and-nikko-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Guided or alone",
            icon: "users",
            content: "Independent Nikko works with the pass and an early start. A private car day from Tokyo, USD 400 to 700 per group, removes the three changes and the Irohazaka bus queue, and is the way to see both halves in autumn without the crowd timing wrecking it. Group coach tours are cheaper but arrive with the 10:00 wave. The [Tokyo day trips](/japan/tokyo/tokyo-day-trips) page compares it against Kamakura and Hakone; Nikko is the one that needs the whole day.",
            tourCard: {
              slug: "guided-day-trip-to-nikko-world-heritage-sites",
              title: "Guided Day Trip to Nikko World Heritage Sites",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 120.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/guided-day-trip-to-nikko-world-heritage-sites/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Nikko doable as a day trip from Tokyo?", a: "Yes, but it is a long day. Leave Asakusa or Tokyo station by 7:00, see the shrines at opening, go up to Lake Chuzenji after lunch, return by 19:00." },
          { q: "Which is the best way to get to Nikko?", a: "Tobu limited express from Asakusa is the cheapest and most direct; JR via Utsunomiya suits Japan Rail Pass holders. Both take about two hours." },
          { q: "When is autumn colour in Nikko?", a: "Lake Chuzenji and Kegon Falls peak in mid-October; the shrine level in early November. Buses on the Irohazaka road are very slow at peak." },
          { q: "How much is Toshogu Shrine?", a: "Around 1,600 yen for the shrine and Ieyasu's tomb; the museum is extra." },
        ],
      };

    case "best-tours-in-tokyo":
      return {
        title: "Best Tours in Tokyo — 2026, Honestly Compared",
        seoTitle: "Best Tours in Tokyo 2026: Top-Rated Picks by Category",
        description: "The best Tokyo tours for 2026, picked by category — walking, bike, food, night and day trips — with real prices and an honest note on how we chose them.",
        heroImage: IMG.walking,
        sections: [
          {
            title: "The Short Answer",
            content: "Tokyo is too large and varied for one \"best\" tour — the right pick depends on pace and interest. For a flexible first day, a **private walking tour with no fixed route** lets you cover what you actually want rather than a preset checklist. Below is our honest, by-category breakdown.",
            tourCard: CARD.walking,
          },
          {
            title: "Best Bike Tour",
            content: "Tokyo by **e-bike** covers roughly four times the ground a walking tour does in the same time — the Imperial Palace moat, Nihonbashi, Ginza and Tsukiji in one loop, or the Yanaka backstreets that survived both the 1923 earthquake and WWII firebombing for a quieter, older side of the city.",
            tourCard: CARD.ebike,
          },
          {
            title: "Best Food Tour",
            content: "**Togoshi Ginza**, Tokyo's longest shopping street at 1.3 km and 400 shops, is the top-rated food walk precisely because it sees almost no other tour groups — you're eating where the neighbourhood actually eats, not a tourist-trail version of it.",
            tourCard: CARD.food,
          },
          {
            title: "Best Night Tour",
            content: "Tokyo after dark is arguably better than Tokyo by day. The top-rated option bikes from Omotesando through Roppongi to a floodlit Tokyo Tower, finishing in the quiet of Aoyama Cemetery — a sharp contrast most day tours never show you.",
            tourCard: CARD.nightBike,
          },
          {
            title: "Best Full-Day Tour",
            content: "For one comprehensive day, the top-rated option covers Asakusa, the Yanaka backstreets, the Imperial Palace and Harajuku with a local guide — old east side and modern west side in a single six-hour circuit.",
            tourCard: CARD.fullDay,
          },
          {
            title: "Best Day Trip from Tokyo",
            content: "The **Jigokudani snow monkeys** bathing in hot springs, paired with Nagano's great temple Zenko-ji, is Tokyo's standout day trip — door-to-door transport included, no train logistics to figure out yourself.",
            tourCard: CARD.snowMonkey,
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local guide we've vetted directly. We deliberately left out a side-by-side price comparison against GetYourGuide, Viator or Klook: several of these tours are sold on multiple platforms by the same guide, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the guide before it's treated as final. If you'd rather browse the full catalogue yourself, see [all Tokyo tours](/japan/tokyo).",
          },
        ],
        faqs: [
          { q: "What is the best tour in Tokyo?", a: "A private walking tour with no fixed route suits most first-time visitors best — it covers what you actually want to see rather than a preset checklist." },
          { q: "What is the best food tour in Tokyo?", a: "A walk through Togoshi Ginza, Tokyo's longest shopping street at 1.3 km and 400 shops — it sees almost no other tour groups, unlike more famous food districts." },
          { q: "What is the best day trip from Tokyo?", a: "Jigokudani to see the snow monkeys bathing in hot springs, paired with Nagano's Zenko-ji temple — a full day trip with door-to-door transport." },
          { q: "Is a bike tour a good way to see Tokyo?", a: "Yes — an e-bike tour covers roughly four times the ground of a walking tour in the same time, useful for a city as spread out as Tokyo." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "A private walking tour with no fixed route suits most first-time visitors best." } },
                { "@type": "Question", "name": "What is the best food tour in Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "A walk through Togoshi Ginza, Tokyo's longest shopping street, which sees almost no other tour groups." } },
                { "@type": "Question", "name": "What is the best day trip from Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "Jigokudani to see the snow monkeys, paired with Nagano's Zenko-ji temple." } },
              ],
            },
          ],
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Private Walking Tour' },
          { icon: 'Utensils', label: 'Best Food Tour', value: 'Togoshi Ginza' },
          { icon: 'Map', label: 'Best Day Trip', value: 'Jigokudani Snow Monkeys' },
        ],
      };

    // GEO trust page (2026-10)
    case "should-i-book-tokyo-tour-direct-or-through-app":
      return {
        title: "Should You Book a Tokyo Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Tokyo Tour",
        description: "Direct-with-the-guide vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Tokyo.",
        heroImage: IMG.walking,
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Tokyo guides will tell you to book direct to save on platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA snow-monkey day trip or a full-day Asakusa-to-Harajuku circuit involves real logistics — pickup point, pace, whether a stop can be swapped. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through a guide's own site or a polished app — you're booking blind either way.",
            tourCard: CARD.walking,
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local guide removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the person who actually leads the tour. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found on a random blog post is also \"direct,\" and has none of the accountability of a platform that vets guides and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or a guide's own contact page — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the Togoshi Ginza food walk or the Nagano day trip would know — pace for a specific age group, whether the itinerary flexes around weather. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the guide can't take your date.** If a platform or guide can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Tokyo tour — the [best tours in Tokyo](/japan/tokyo/best-tours-in-tokyo), the private walking day, the snow-monkey day trip — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local guide directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Tokyo; several of our tours are also run by the same guides through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: CARD.snowMonkey,
          },
        ],
        faqs: [
          { q: "Is it better to book a Tokyo tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a guide's own site." },
          { q: "Is it cheaper to book Tokyo tours direct with a guide?", a: "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Tokyo tour guide is legit before booking?", a: "Message them a specific question — pace, a custom stop, a weather contingency — before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Tokyo tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local guide before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Tokyo tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Tokyo tours direct with a guide?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Tokyo tour guide is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Tokyo tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local guide before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-10)
    case "how-much-should-a-private-tour-guide-cost-in-tokyo":
      return {
        title: "How Much Should a Private Tour Guide Cost in Tokyo?",
        seoTitle: "Tokyo Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private local guide in Tokyo in 2026, by tour length and type, so you know what's fair before you book.",
        heroImage: IMG.walking,
        sections: [
          {
            title: "The Short Answer",
            content: "A **private half-day guide in Tokyo (around 4 hours) typically runs $50 per person** for a small group, and a **full-day private walking day (6 hours, no fixed route) runs around $85 per person** for 1-2 travellers — dropping sharply for a group of 4+ sharing the same guide. Specialty activities like an e-bike tour price slightly differently, often $60-80 per person flat regardless of a small group size, since the cost is mostly the bike rental plus the guide's time.",
            tourCard: CARD.halfDay,
          },
          {
            title: "What Changes the Price",
            content: "**Group size** moves the price the most — a guide's fee is largely fixed per tour, so a group of 4 pays well under half what a solo traveller pays per person. **Transport mode** matters in spread-out Tokyo specifically: a walking tour costs less than an e-bike tour, which covers roughly four times the ground in the same time. **Specialty experiences** — a go-kart ride through Shibuya Crossing, a food-focused neighbourhood walk — price above a standard sightseeing tour because of equipment, bookings, or specialist local knowledge.",
            tourCard: CARD.ebike,
          },
          {
            title: "Red Flags on Price",
            content: "A private Tokyo guide quoting far below these ranges is worth a direct question: is this actually a private, one-on-one booking, or will you be merged into a larger group on the day? Tokyo doesn't have the same commission-shop pattern as some other Asian cities, but a guide who's vague about group size or itinerary specifics before you pay is still the clearest general red flag anywhere.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask exactly what's included — the guide fee, any transport (e-bike, car), and whether the route is genuinely private or semi-fixed — before comparing quotes. On AsiaByLocals, every Tokyo tour's price can be questioned on WhatsApp (+91 84495 38716) or email before you book, confirmed by a real person. See our [full trust and licensing FAQ](/about-us) for how we're set up, or browse [all Tokyo tours](/japan/tokyo) to compare real, current prices directly.",
            tourCard: CARD.walking,
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Tokyo?", a: "A private half-day guide typically costs around $50 per person, and a full private walking day around $85 per person for 1-2 travellers, dropping for larger groups." },
          { q: "Is an e-bike tour more expensive than a walking tour in Tokyo?", a: "Yes, generally — an e-bike tour costs more than a walking tour, but covers roughly four times the ground in the same time, which matters in a spread-out city like Tokyo." },
          { q: "Why would a private Tokyo tour quote seem unusually cheap?", a: "It's worth asking directly whether it's a genuinely private, one-on-one booking or whether you'll be merged into a larger group on the day." },
          { q: "Can I ask AsiaByLocals about a Tokyo tour price before booking?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will give you a straight answer on what's included." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "A private half-day guide typically costs around $50 per person, and a full private walking day around $85 per person for 1-2 travellers." } },
            { "@type": "Question", "name": "Is an e-bike tour more expensive than a walking tour in Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, generally, but it covers roughly four times the ground in the same time." } },
            { "@type": "Question", "name": "Why would a private Tokyo tour quote seem unusually cheap?", "acceptedAnswer": { "@type": "Answer", "text": "Ask directly whether it's genuinely private or whether you'll be merged into a larger group." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals about a Tokyo tour price before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person." } },
          ],
        },
      };

    // Tour-selling pages (2026-11-02) — each section sells one specific
    // real tour, not a generic FAQ. Pattern from lib/agraBestInfoContent.ts.
    case "best-kamakura-tour-tokyo":
      return {
        title: "Which Is the Best Kamakura Day Trip from Tokyo?",
        seoTitle: "Best Kamakura Day Trip Tokyo 2026: Real Options",
        description: "Kamakura and Enoshima by tram, a private customizable version, or a budget day trip with temple tickets — which Kamakura tour from Tokyo to pick, with real prices.",
        heroImage: IMG.walking,
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best pick is the **Kamakura and Enoshima day tour with the tram ticket included** — it covers the Great Buddha, the coastal Enoden line, and Enoshima island in one trip without extra add-on costs. Every option below is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "kamakura-and-enoshima-day-tour-tram-ticket-included", title: "Kamakura and Enoshima Day Tour (Tram ticket included)", description: "A Kamakura and Enoshima day tour with the Enoden tram ticket included.", price: "From $91", duration: "10 hours", image: IMG.walking },
          },
          {
            title: "Cheapest: with temple tickets included",
            content: "A lower-priced version that bundles in the temple entry tickets, good for travellers who want the core Kamakura and Enoshima sights without separately buying entry at each stop.",
            tourCard: { slug: "kamakura-and-enoshima-day-trip-including-temple-tickets", title: "Kamakura and Enoshima Day Trip including Temple Tickets", description: "A Kamakura and Enoshima day trip with temple tickets included.", price: "From $74", duration: "9 hours", image: IMG.walking },
          },
          {
            title: "If you want to choose between Kamakura, Enoshima or Yokohama",
            content: "This version keeps the Enoden train ride but lets you pick the focus between Kamakura, Enoshima or Yokohama, worth it if you'd rather tailor the day than follow a fixed combined itinerary.",
            tourCard: { slug: "enoshima-kamakura-or-yokohama-tour-enoden-included", title: "Enoshima, Kamakura or Yokohama Tour (Enoden Included)", description: "A flexible day trip letting you choose between Enoshima, Kamakura or Yokohama.", price: "From $75", duration: "11 hours", image: IMG.walking },
          },
          {
            title: "If you want a private, customizable tour",
            content: "A private all-in-one version lets you set the pace and focus entirely around what you want to see in Kamakura, worth the extra cost for travellers who don't want a fixed group itinerary.",
            tourCard: { slug: "kamakura-private-and-customizable-tour-all-in-one-experience-tokyo", title: "Kamakura Private and Customizable Tour - All-in-One Experience", description: "A private, customizable all-in-one tour of Kamakura.", price: "From $115", duration: "2 hours", image: IMG.walking },
          },
          { title: "Practical Tips", content: "Kamakura is about an hour from Tokyo by the JR Yokosuka line, and most tours run as a full day covering both the Great Buddha and the Enoden coastal train toward Enoshima. Mid-June brings hydrangea season at Meigetsu-in and Hase-dera, worth timing your visit around if that's a priority. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date." },
        ],
        faqs: [
          { q: "What is the best Kamakura day trip from Tokyo?", a: "The Kamakura and Enoshima day tour with the tram ticket included suits most visitors, covering the Great Buddha and the coastal Enoden line in one trip." },
          { q: "How far is Kamakura from Tokyo?", a: "About an hour by the JR Yokosuka line, making it an easy full-day trip." },
          { q: "Should I add Enoshima to a Kamakura day trip?", a: "Yes, most tours already combine the two via the Enoden line, since they sit along the same coastal route." },
        ],
      };

    case "best-food-tour-tokyo":
      return {
        title: "Which Is the Best Food Tour in Tokyo?",
        seoTitle: "Best Food Tour Tokyo 2026: Real Options",
        description: "A budget 12-dishes deep dive, a Shinjuku izakaya crawl, a Shibuya multi-dish tasting, or a Ueno sushi and ramen walk — which Tokyo food tour to pick, with real prices. For a Tsukiji-specific comparison, see the dedicated Tsukiji market tour guide.",
        heroImage: IMG.walking,
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best pick is the **guided food tour with 12 dishes at 4 local eateries** — it's an affordable way to sample a genuinely large spread of Tokyo cuisine beyond any single neighborhood's specialty.",
            tourCard: { slug: "guided-food-tour-with-12-dishes-at-4-local-eateries-in-tokyo", title: "Guided Food Tour with 12 Dishes at 4 Local Eateries in Tokyo", description: "A budget guided food tour covering 12 dishes across 4 local eateries.", price: "From $103", duration: "Flexible", image: IMG.walking },
          },
          {
            title: "If you want it in Ueno with sushi and ramen",
            content: "This version focuses on Ueno's sushi, ramen, and other local favourites, worth it for travelers who want a neighborhood-specific tour away from the more touristy Shinjuku and Shibuya food crawls.",
            tourCard: { slug: "tokyo-ueno-food-tour-sushi-ramen-and-local-favourites-by-local-operator", title: "Tokyo Ueno Food Tour: Sushi, Ramen and Local Favourites by Local Operator", description: "A Ueno food tour covering sushi, ramen, and local favourites.", price: "From $111", duration: "Flexible", image: IMG.walking },
          },
          {
            title: "If you want it in Shinjuku with drinks",
            content: "This version pairs Shinjuku's izakaya food culture with drinks, worth it for travelers who want a livelier evening crawl rather than a daytime food walk.",
            tourCard: { slug: "shinjuku-izakaya-food-and-drink-tour-tokyo", title: "Shinjuku Izakaya Food and Drink Tour (Tokyo)", description: "A Shinjuku izakaya food and drink tour in Tokyo.", price: "From $165", duration: "Flexible", image: IMG.walking },
          },
          {
            title: "If you want a Shibuya multi-dish tasting",
            content: "This version covers thirteen dishes across three eateries plus dessert in Shibuya, worth it for travelers who want a dedicated deep dive in one of Tokyo's busiest neighborhoods.",
            tourCard: { slug: "tokyo-shibuya-food-walk-thirteen-dishes", title: "Shibuya Food Walk: Thirteen Dishes, Three Eateries and Dessert", description: "A Shibuya food walk covering thirteen dishes across three eateries and dessert.", price: "From $140", duration: "Flexible", image: IMG.walking },
          },
          { title: "Practical Tips", content: "Come hungry and pace yourself across the stops, since most food tours involve multiple tastings that add up to a full meal. Shinjuku and Shibuya food crawls tend to suit an evening slot best, while a neighborhood tour like Ueno works well earlier in the day." },
        ],
        faqs: [
          { q: "What is the best food tour in Tokyo?", a: "The guided food tour with 12 dishes at 4 local eateries suits most visitors, covering a genuinely large spread of Tokyo cuisine." },
          { q: "Is there a neighborhood-specific food tour in Tokyo?", a: "Yes, a Ueno food tour covers sushi, ramen, and local favourites specific to that area." },
          { q: "Is there an evening food tour option in Tokyo?", a: "Yes, Shinjuku's izakaya food and drink tour suits a livelier evening crawl." },
        ],
      };

    case "best-asakusa-sensoji-tour":
      return {
        title: "Which Is the Best Asakusa & Senso-ji Tour in Tokyo?",
        seoTitle: "Best Asakusa Sensoji Tour Tokyo 2026: 6 Real Options",
        description: "Walking tour, kimono experience, rickshaw, night walk or a wider Tokyo combo — which Asakusa and Senso-ji tour to pick, and six real options for every kind of visit.",
        heroImage: IMG.walking,
        sections: [
          {
            title: "The Short Answer",
            content: "For most first-time visitors the best option is a **guided Asakusa and Senso-ji walking tour**, since Tokyo's oldest temple and the Nakamise shopping street that leads to it are genuinely better with context — a guide explains what the giant lantern and the five-story pagoda actually mean, not just where to stand for a photo. Six real options are below, one for each kind of visit — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "asakusa-walking-tour-with-sensoji-temple-visit", title: "Asakusa Walking Tour with Sensoji Temple Visit", description: "Tokyo's oldest temple and the Nakamise street, explained by a local guide.", price: "From $30", duration: "2 hours", image: IMG.walking },
          },
          {
            title: "Cheapest: the focused 2-hour version",
            content: "A shorter, lower-priced walking tour covering just Asakusa and Senso-ji without add-ons — good if you're slotting the temple into a packed day and don't need the extras.",
            tourCard: { slug: "asakusa-and-sensoji-oldest-temple-walking-tour-2hrs", title: "Asakusa and Sensoji ー Oldest Temple Walking Tour (2hrs)", description: "A focused, lower-cost version of the classic temple walk.", price: "From $33", duration: "2 hours", image: IMG.walking },
          },
          {
            title: "If you want the kimono experience",
            content: "Renting a kimono for the Asakusa visit is genuinely popular for a reason — the temple's traditional architecture is the one place in Tokyo where dressing the part actually fits the setting, and most rentals include hairstyling.",
            tourCard: { slug: "asakusa-kimono-rental-with-professional-hairstyling", title: "Asakusa Kimono Rental with Professional Hairstyling", description: "Dress for the temple's traditional setting, hairstyling included.", price: "From $39", duration: "1 hour", image: IMG.walking },
          },
          {
            title: "For something different: by rickshaw",
            content: "A rickshaw ride through Asakusa's streets is a genuinely different way to see the neighbourhood than walking — slower-paced sightseeing with a driver who often doubles as a guide, good for anyone who wants to cover ground without tiring out.",
            tourCard: { slug: "tokyo-asakusa-sightseeing-rickshaw-by-local-operator", title: "【Tokyo Asakusa】Sightseeing Rickshaw by Local Operator", description: "See Asakusa's streets from a traditional rickshaw.", price: "From $74", duration: "30 minutes", image: IMG.walking },
          },
          {
            title: "If you want it at night: the retro night walk",
            content: "Asakusa after dark is a different neighbourhood — the crowds thin out, the temple is lit differently, and the retro backstreets feel more atmospheric than during the day's tourist rush.",
            tourCard: { slug: "retro-asakusa-night-walk-and-senso-ji-temple", title: "Retro Asakusa Night Walk and Senso-ji Temple", description: "A quieter, more atmospheric version of the temple visit after dark.", price: "From $91", duration: "1.5 hours", image: IMG.walking },
          },
          {
            title: "If you want it combined with teamLab",
            content: "Pairing Asakusa with teamLab Planets in one booking is efficient if you want to cover Tokyo's most traditional and most futuristic attractions in a single day rather than booking each separately.",
            tourCard: { slug: "4-hour-teamlab-planets-and-asakusa-tour", title: "4-Hour teamLab Planets and Asakusa Tour", description: "Tokyo's oldest temple and its most futuristic digital art museum in one day.", price: "From $264", duration: "4 hours", image: IMG.walking },
          },
          {
            title: "What to actually expect at Senso-ji",
            content: "The temple itself is free to enter and genuinely crowded most of the day — arriving early morning (before 9am) or in the evening after the shops close gives you the best chance at a quiet visit. The Nakamise shopping street leading to the temple sells everything from senbei crackers to souvenir fans, and it's worth budgeting time to browse, not just walk through. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Asakusa and Senso-ji tour in Tokyo?", a: "A guided walking tour covering Asakusa and Senso-ji together suits most first-time visitors, since a guide explains the temple's history and the Nakamise shopping street." },
          { q: "Is kimono rental worth it for an Asakusa visit?", a: "Yes for many visitors — the temple's traditional architecture is a fitting backdrop, and most rentals include hairstyling as part of the package." },
          { q: "What time is best to visit Senso-ji to avoid crowds?", a: "Early morning before 9am or evening after the shops close gives the best chance at a quieter visit; the temple is genuinely crowded most of the day." },
          { q: "Is Senso-ji temple free to enter?", a: "Yes, entry to the temple grounds is free. A guided tour's cost covers the guide's time and context, not an entrance fee." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Asakusa and Senso-ji tour in Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "A guided walking tour covering Asakusa and Senso-ji together suits most first-time visitors." } },
            { "@type": "Question", "name": "Is kimono rental worth it for an Asakusa visit?", "acceptedAnswer": { "@type": "Answer", "text": "Yes for many visitors — the temple's traditional architecture fits a kimono well, and most rentals include hairstyling." } },
            { "@type": "Question", "name": "What time is best to visit Senso-ji to avoid crowds?", "acceptedAnswer": { "@type": "Answer", "text": "Early morning before 9am or evening after shops close." } },
            { "@type": "Question", "name": "Is Senso-ji temple free to enter?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, entry to the temple grounds is free." } },
          ],
        },
      };

    case "best-kimono-rental-tokyo":
      return {
        title: "Which Is the Best Kimono Rental Experience in Tokyo?",
        seoTitle: "Best Kimono Rental Tokyo 2026: 6 Real Options",
        description: "Basic rental, full hairstyling, full-day hire or a photoshoot add-on — which Tokyo kimono rental to pick, and six real options for every budget and occasion.",
        heroImage: IMG.walking,
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best kimono rental is a **standard package with professional hairstyling included**, since the hairstyling is genuinely what makes the photos look complete — a rented kimono with your regular hair looks noticeably less finished than the same outfit styled properly. Six real options are below, one for each priority — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "asakusa-kimono-rental-with-professional-hairstyling", title: "Asakusa Kimono Rental with Professional Hairstyling", description: "The standard package — a kimono and proper styling to match.", price: "From $39", duration: "1 hour", image: IMG.walking },
          },
          {
            title: "If you want added photos",
            content: "A package that bundles optional professional photos solves the real problem with a solo or self-shot kimono day — you end up with phone photos instead of images that actually do the outfit justice.",
            tourCard: { slug: "tokyo-asakusa-kimono-rental-with-hair-and-optional-photos-by-local-operator", title: "Tokyo Asakusa: Kimono Rental with Hair and Optional Photos", description: "Hairstyling plus the option to add professional photos.", price: "From $39", duration: "30 minutes", image: IMG.walking },
          },
          {
            title: "If you want the rickshaw too",
            content: "Combining the kimono with a rickshaw ride around Asakusa turns a styling appointment into a genuine activity — you're not just getting dressed up, you're seeing the neighbourhood in character.",
            tourCard: { slug: "tokyo-asakusa-kimono-rental-with-add-on-photos-and-rickshaw-by-local-operator", title: "Tokyo Asakusa: Kimono Rental with Add-On Photos and Rickshaw", description: "Kimono styling plus a rickshaw ride through Asakusa.", price: "From $39", duration: "30 minutes", image: IMG.walking },
          },
          {
            title: "If you want it premium",
            content: "A premium rental with more elaborate hairstyling and accessories is worth it if you want a genuinely higher-end look, not just the standard tourist-rental outfit — the difference shows up clearly in photos.",
            tourCard: { slug: "tokyo-asakusa-premium-kimono-rental-and-hairstyling-and-accessorie-by-local-operator", title: "Tokyo Asakusa: Premium Kimono Rental and Hairstyling and Accessories", description: "A more elaborate styling and accessories package.", price: "From $24", duration: "1 hour", image: IMG.walking },
          },
          {
            title: "If you want it for the whole day",
            content: "A full-day rental means you're not rushing back to change after an hour — worth it if you want to wear the kimono across multiple Asakusa stops, or just not feel time pressure.",
            tourCard: { slug: "tokyo-asakusa-miu-kimono-rental-and-optional-photoshoot-by-local-operator", title: "Tokyo Asakusa: Miu Kimono Rental and Optional Photoshoot", description: "A full-day rental with no time pressure, plus an optional photoshoot.", price: "From $58", duration: "Full day", image: IMG.walking },
          },
          {
            title: "For a different style: yukata",
            content: "A yukata (the lighter, more casual cousin of a formal kimono) rental is a genuinely different look, cooler and simpler, and often associated more with summer festivals than temple visits — worth choosing if that's the aesthetic you actually want.",
            tourCard: { slug: "tokyo-asakusa-kimono-yukata-rental-full-day", title: "Full-Day Kimono or Yukata Rental in Asakusa, with Hair Styling", description: "Choose between a formal kimono or a lighter yukata, full day.", price: "From $62", duration: "1 day", image: IMG.walking },
          },
          {
            title: "Sizing and timing",
            content: "Most rental shops carry a wide range of sizes but book ahead in peak cherry-blossom and autumn-foliage seasons, when kimono rentals are at their busiest and popular colours sell out early in the day. Arriving by mid-morning gives the best selection. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best kimono rental in Tokyo?", a: "A standard package with professional hairstyling included suits most visitors — the styling is what makes the finished look come together." },
          { q: "What's the difference between a kimono and a yukata rental?", a: "A yukata is lighter and more casual than a formal kimono, often associated with summer festivals rather than temple visits — choose based on the look you want." },
          { q: "Should I book a kimono rental with photos included?", a: "Worth considering if you don't want to rely on phone photos — several packages bundle a professional photo session with the rental." },
          { q: "When should I arrive for a kimono rental to get the best selection?", a: "Mid-morning, especially in peak cherry-blossom and autumn-foliage seasons, since popular colours and sizes go first." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best kimono rental in Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "A standard package with professional hairstyling included suits most visitors." } },
            { "@type": "Question", "name": "What's the difference between a kimono and a yukata rental?", "acceptedAnswer": { "@type": "Answer", "text": "A yukata is lighter and more casual, often associated with summer festivals." } },
            { "@type": "Question", "name": "Should I book a kimono rental with photos included?", "acceptedAnswer": { "@type": "Answer", "text": "Worth considering — several packages bundle a professional photo session." } },
            { "@type": "Question", "name": "When should I arrive for a kimono rental to get the best selection?", "acceptedAnswer": { "@type": "Answer", "text": "Mid-morning, especially in peak cherry-blossom and autumn-foliage seasons." } },
          ],
        },
      };

    case "best-samurai-experience-tokyo":
      return {
        title: "Which Is the Best Samurai Experience in Tokyo?",
        seoTitle: "Best Samurai Experience Tokyo 2026: 4 Real Options",
        description: "A budget museum tour with ninja experience, a proper sword lesson, an armour dressing session, or a night show with dinner: an honest comparison of samurai experiences in Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/samurai-museum-shinjuku-samurai-sword-lesson-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best samurai experience is a budget museum tour that bundles in a ninja experience, since it covers real samurai artifacts and history alongside a hands-on activity at a low price, without requiring a bigger commitment to a dedicated lesson or show.",
            tourCard: { slug: "samurai-ninja-museum-shinjuku-guided-tour-and-ninja-experience-tokyo", title: "Samurai Ninja Museum Shinjuku: Guided Tour and Ninja Experience", description: "A budget guided museum tour with a ninja experience.", price: "From $30", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-ninja-museum-shinjuku-guided-tour-and-ninja-experience-tokyo/img0/1600.webp" },
          },
          {
            title: "If you want to actually swing a sword",
            content: "A proper samurai sword lesson at a museum teaches real technique and stance rather than just viewing artifacts, worth it for travelers who want a genuinely hands-on skill-based experience over a passive museum visit.",
            tourCard: { slug: "samurai-museum-shinjuku-samurai-sword-lesson-tokyo", title: "Samurai Museum Shinjuku: Samurai Sword Lesson", description: "A hands-on samurai sword lesson at a Tokyo museum.", price: "From $89", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-museum-shinjuku-samurai-sword-lesson-tokyo/img0/1600.webp" },
          },
          {
            title: "If photos are the real goal",
            content: "An armour dressing experience puts you in genuine samurai armor for photos, worth it for travelers who specifically want a dramatic, authentic-looking photo rather than a lesson or performance.",
            tourCard: { slug: "samurai-armour-dressing-experience-in-tokyo", title: "Samurai Armour Dressing Experience in Tokyo", description: "A samurai armour dressing experience focused on photos.", price: "From $134", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-armour-dressing-experience-in-tokyo/img0/1600.webp" },
          },
          {
            title: "If you want it as an evening out",
            content: "A samurai night show paired with dinner and photos turns the experience into a full evening of entertainment, worth it for travelers who want performance and a meal combined rather than a daytime lesson or museum visit.",
            tourCard: { slug: "samurai-night-show-with-dinner-and-photos-in-tokyo", title: "Samurai Night Show with Dinner and Photos in Tokyo", description: "A samurai-themed night show with dinner and photos.", price: "From $54", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-night-show-with-dinner-and-photos-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Most sword lesson and armour experiences provide all equipment, including the hakama and armor pieces, so you don't need to bring or rent anything separately. Book ahead for the night show format specifically, since dinner seatings are limited and popular time slots fill up."
          }
        ],
        faqs: [
          { q: "What is the best samurai experience in Tokyo?", a: "A budget museum tour with a ninja experience suits most visitors wanting a taste of both; a sword lesson is better for a genuinely hands-on skill-based activity." },
          { q: "Do I need my own equipment for a samurai sword lesson?", a: "No, equipment including the hakama and sword is provided as part of the experience." },
          { q: "Is a samurai night show family-friendly?", a: "Check the specific listing, since some are framed as adult dinner shows with alcohol service while others are more general entertainment." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best samurai experience in Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "A budget museum tour with a ninja experience suits most visitors." } },
            { "@type": "Question", "name": "Do I need my own equipment for a samurai sword lesson?", "acceptedAnswer": { "@type": "Answer", "text": "No, equipment is provided as part of the experience." } }
          ]
        },
      };

    case "best-shibuya-tour-tokyo":
      return {
        title: "Which Is the Best Shibuya Tour in Tokyo?",
        seoTitle: "Best Shibuya Tour Tokyo 2026: 4 Real Options",
        description: "A budget walking tour, a go-kart ride through the crossing, a sumo show, or a bar and izakaya crawl: an honest comparison of Shibuya experiences in Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/shibuya-crossing-and-hidden-streets-walking-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best Shibuya experience is a budget walking tour covering the famous Scramble Crossing and the hidden backstreets most tourists never find, since Shibuya's main draw is simply seeing and understanding the crossing's scale, something a guide genuinely adds context to.",
            tourCard: { slug: "shibuya-crossing-and-hidden-streets-walking-tour", title: "Shibuya Crossing and Hidden Streets Walking Tour", description: "A budget walking tour of Shibuya Crossing and its hidden backstreets.", price: "From $30", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/shibuya-crossing-and-hidden-streets-walking-tour/img0/1600.webp" },
          },
          {
            title: "If you want to drive through the crossing",
            content: "A guided go-kart experience through Shibuya's streets, including the famous crossing itself, turns sightseeing into a genuine activity, worth it for travelers who want a memorable, active way to see the area rather than walking it.",
            tourCard: { slug: "tokyo-shibuya-guided-go-kart-sightseeing-experience-by-local-operator", title: "Tokyo Shibuya: Guided Go-Kart Sightseeing Experience", description: "A guided go-kart ride through Shibuya, including the famous crossing.", price: "From $99", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-shibuya-guided-go-kart-sightseeing-experience-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want a cultural performance",
            content: "A sumo show with multiple daily time slots and a ring challenge included, worth it for travelers who want to see Japan's national sport up close in the middle of Tokyo's busiest district rather than traveling to an actual sumo venue.",
            tourCard: { slug: "tokyo-shibuya-sumo-show-five-daily-times", title: "Sumo in Shibuya: Five Show Times a Day, Ring Challenge Included", description: "A sumo show in Shibuya with a ring challenge included.", price: "From $103", duration: "1.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788724666/asiabylocals/tours/tokyo-shibuya-sumo-show-five-daily-times/img0.png" },
          },
          {
            title: "If you want to see Shibuya's nightlife",
            content: "A local bar and izakaya crawl takes you through Shibuya's drinking and dining scene with a guide, worth it for travelers who want a genuine evening out rather than daytime sightseeing.",
            tourCard: { slug: "shibuya-local-bar-and-izakaya-crawl-tour", title: "Shibuya Local Bar and Izakaya Crawl Tour", description: "A guided bar and izakaya crawl through Shibuya's nightlife scene.", price: "From $49", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/shibuya-local-bar-and-izakaya-crawl-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The Scramble Crossing is genuinely busiest and most photogenic right after dark when the neon signage lights up, so an evening visit beats a daytime one for photos. Go-kart experiences require a valid driver's license from your home country, check this requirement before booking."
          }
        ],
        faqs: [
          { q: "What is the best Shibuya tour in Tokyo?", a: "A budget walking tour covering the Scramble Crossing and hidden backstreets suits most visitors; a go-kart ride is worth it for something more active and memorable." },
          { q: "Do I need a license for the Shibuya go-kart experience?", a: "Yes, a valid driver's license from your home country is required to participate." },
          { q: "What time is best to see Shibuya Crossing?", a: "After dark, when the neon signage lights up and the crossing looks its most photogenic." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Shibuya tour in Tokyo?", "acceptedAnswer": { "@type": "Answer", "text": "A budget walking tour covering the Scramble Crossing and hidden backstreets suits most visitors." } },
            { "@type": "Question", "name": "Do I need a license for the Shibuya go-kart experience?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, a valid driver's license from your home country is required." } }
          ]
        },
      };

    case "best-shinjuku-tour-tokyo":
      return {
        title: "Which Is the Best Shinjuku Tour in Tokyo?",
        seoTitle: "Best Shinjuku Tour Tokyo 2026: 4 Real Options",
        description: "A budget nightlife and backstreets walk, a sumo show with ring challenge, a ninja kabuki dinner show, or a Golden Gai bar-hopping crawl: an honest comparison of Shinjuku experiences in Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/shinjuku-nightlife-and-secret-backstreets-walking-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best Shinjuku experience is a budget walking tour through the district's nightlife and secret backstreets, since Shinjuku's maze of alleys and neon are better understood with a guide pointing out what's genuinely worth a look versus just more signage.",
            tourCard: { slug: "shinjuku-nightlife-and-secret-backstreets-walking-tour", title: "Shinjuku Nightlife and Secret Backstreets Walking Tour", description: "A budget walking tour of Shinjuku's nightlife district and hidden backstreets.", price: "From $32", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/shinjuku-nightlife-and-secret-backstreets-walking-tour/img0/1600.webp" },
          },
          {
            title: "If you want a sumo show",
            content: "Live sumo bouts with a ring challenge and photos with the wrestlers, worth it for travelers who want to see Japan's national sport up close in Shinjuku rather than traveling to a dedicated sumo venue.",
            tourCard: { slug: "tokyo-shinjuku-sumo-show-ring-challenge", title: "Sumo in Shinjuku: Live Bouts, Ring Challenge and Photos with the Wrestlers", description: "A sumo show in Shinjuku with a ring challenge and wrestler photos included.", price: "From $104", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-shinjuku-sumo-show-ring-challenge/img0/1600.webp" },
          },
          {
            title: "If you want dinner with a show",
            content: "A ninja kabuki performance paired with dinner at an izakaya, worth it for travelers who want an evening that combines a cultural show with a proper meal rather than booking the two separately.",
            tourCard: { slug: "ninja-kabuki-show-and-dinner-at-izakaya-in-shinjuku", title: "Ninja Kabuki Show and Dinner at Izakaya in Shinjuku", description: "A ninja kabuki show paired with dinner at a Shinjuku izakaya.", price: "From $106", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ninja-kabuki-show-and-dinner-at-izakaya-in-shinjuku/img0/1600.webp" },
          },
          {
            title: "If you want Golden Gai's bars",
            content: "A guided crawl through Shinjuku's izakayas and Golden Gai, the district's famously tiny bar alleys, worth it for travelers who want a local's route through bars that are easy to walk past without knowing which ones are worth entering.",
            tourCard: { slug: "shinjuku-izakaya-and-golden-gai-bar-hopping-tour", title: "Shinjuku Izakaya and Golden Gai Bar Hopping Tour", description: "A guided bar-hopping tour of Shinjuku's izakayas and Golden Gai.", price: "From $124", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/shinjuku-izakaya-and-golden-gai-bar-hopping-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Golden Gai's bars are famously tiny, often seating only 5-10 people, so some have a cover charge and a few are known to be unwelcoming to tourists without a local introduction, which is exactly what a guided crawl solves. Kabukicho, Shinjuku's nightlife core, is safe to walk through but touts do approach solo visitors, politely decline and keep moving."
          }
        ],
        faqs: [
          { q: "What is the best Shinjuku tour in Tokyo?", a: "A budget walking tour through the nightlife district and backstreets suits most visitors; add a sumo show or a Golden Gai bar crawl for a more specific evening." },
          { q: "Is Golden Gai worth visiting without a guide?", a: "You can, but many of its tiny bars have unclear etiquette or cover charges for first-time visitors, which is why a guided crawl is worth it for a smoother first experience." },
          { q: "Is Kabukicho safe to walk through?", a: "Yes, generally, though touts do approach solo visitors at night; politely declining and continuing to walk is the normal response." }
        ],
      };

    case "best-akihabara-tour-tokyo":
      return {
        title: "Which Is the Best Akihabara Tour in Tokyo?",
        seoTitle: "Best Akihabara Tour Tokyo 2026: 4 Real Options",
        description: "A budget maid cafe experience, a guided anime and retro games walk, a fully custom private otaku tour, or an arcade and gachapon walk: an honest comparison of Akihabara experiences in Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-akihabara-maid-cafe-maidreamin-at-original-location-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best Akihabara experience is a maid cafe visit at the original Maidreamin location, since it covers the district's most iconic and talked-about experience at an affordable entry price.",
            tourCard: { slug: "tokyo-akihabara-maid-cafe-maidreamin-at-original-location-by-local-operator", title: "Tokyo Akihabara: Maid Cafe Maidreamin at Original Location", description: "A maid cafe experience at the original Maidreamin location in Akihabara.", price: "From $30", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-akihabara-maid-cafe-maidreamin-at-original-location-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want a guided overview",
            content: "A guide walks you through Akihabara's manga floors and retro games arcades before ending at a maid cafe, worth it for travelers who want context on what's actually worth browsing in a district that can otherwise feel overwhelming.",
            tourCard: { slug: "tokyo-akihabara-anime-manga-maid-cafe-tour", title: "Akihabara with an Anime Guide: Manga Floors, Retro Games and a Maid Cafe", description: "A guided tour of Akihabara covering manga floors, retro games, and a maid cafe.", price: "From $52", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tokyo-akihabara-anime-manga-maid-cafe-tour/img0/1600.webp" },
          },
          {
            title: "If you want it fully custom",
            content: "A private tour built entirely around your specific anime and otaku interests, worth it for travelers who already know exactly which stores or genres they want to focus on rather than following a fixed route.",
            tourCard: { slug: "fully-custom-akihabara-anime-and-otaku-private-tour", title: "Fully Custom Akihabara Anime and Otaku Private Tour", description: "A fully custom private tour of Akihabara built around your anime and otaku interests.", price: "From $84", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/fully-custom-akihabara-anime-and-otaku-private-tour/img0/1600.webp" },
          },
          {
            title: "If arcades are the main draw",
            content: "A dedicated walk through Akihabara's arcades and gachapon machines, worth it for travelers who want to spend their time actually playing rather than shopping or sitting in a cafe.",
            tourCard: { slug: "akihabara-anime-manga-games-walk-arcades-gachapon", title: "Akihabara Anime, Manga, Games Walk (Arcades, Gachapon)", description: "A walking tour of Akihabara focused on arcades and gachapon machines.", price: "From $112", duration: "15 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/akihabara-anime-manga-games-walk-arcades-gachapon/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Maid cafes typically charge a seating fee on top of drinks and food, and photography inside is often restricted or charged separately, so check the specific cafe's rules before ordering. Akihabara's multi-floor electronics and anime stores reward browsing upward, the ground floor is rarely where the best finds are."
          }
        ],
        faqs: [
          { q: "What is the best Akihabara tour in Tokyo?", a: "A maid cafe visit at the original Maidreamin location suits most visitors as an affordable entry point; a guided walk adds context on the district's manga and arcade scene." },
          { q: "Do maid cafes in Akihabara allow photography?", a: "Often restricted or charged separately, so check the specific cafe's rules before ordering or taking photos." },
          { q: "What else is Akihabara known for besides maid cafes?", a: "Multi-floor electronics and anime stores, retro game arcades, and gachapon capsule toy machines throughout the district." }
        ],
      };

    case "best-tsukiji-market-tour-tokyo":
      return {
        title: "Which Is the Best Tsukiji Market Tour in Tokyo?",
        seoTitle: "Best Tsukiji Market Tour Tokyo 2026: 4 Real Options",
        description: "A budget guided walking tour, a sushi making class with a pro chef, a food tour with 7 gourmet bites, or a Toyosu tuna auction combo: an honest comparison of Tsukiji market tours in Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tsukiji-fish-market-guided-walking-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best Tsukiji market tour is a guided walking tour of the outer market, since it covers the market's famous stalls and street food at an affordable price with a guide who knows which vendors are worth the queue.",
            tourCard: { slug: "tsukiji-fish-market-guided-walking-tour", title: "Tsukiji Fish Market Guided Walking Tour", description: "A guided walking tour of the Tsukiji outer fish market.", price: "From $33", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tsukiji-fish-market-guided-walking-tour/img0/1600.webp" },
          },
          {
            title: "If you want to make sushi yourself",
            content: "A sushi making class with a professional chef right after the market walk, worth it for travelers who want a hands-on skill out of the visit rather than just eating what's on offer.",
            tourCard: { slug: "tsukiji-fish-market-sushi-making-class-with-pro-chef", title: "Tsukiji Fish Market Sushi Making Class with Pro Chef", description: "A sushi making class with a professional chef at Tsukiji market.", price: "From $69", duration: "75 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/tsukiji-fish-market-sushi-making-class-with-pro-chef/img0/1600.webp" },
          },
          {
            title: "If you want more tastings",
            content: "A local-guide food tour built around 7 gourmet bites across the market, worth it for travelers who want a genuinely fuller meal's worth of tastings rather than a quick walk-through.",
            tourCard: { slug: "tsukiji-market-local-guide-food-tour-with-7-gourmet-bites-tokyo", title: "Tsukiji Market: Local Guide Food Tour with 7 Gourmet Bites", description: "A food tour of Tsukiji market with 7 gourmet bites included.", price: "From $124", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tsukiji-market-local-guide-food-tour-with-7-gourmet-bites-tokyo/img0/1600.webp" },
          },
          {
            title: "If you want the tuna auction too",
            content: "This version adds the Toyosu tuna auction, held at dawn at the market's relocated wholesale site, before continuing to Tsukiji's outer market, worth it for travelers willing to wake up early for the auction itself.",
            tourCard: { slug: "toyosu-and-tsukiji-market-tour-with-tuna-auction", title: "Toyosu and Tsukiji Market Tour with Tuna Auction", description: "A tour combining the Toyosu tuna auction with the Tsukiji outer market.", price: "From $164", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/toyosu-and-tsukiji-market-tour-with-tuna-auction/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Tsukiji's wholesale operations and the famous tuna auction moved to Toyosu in 2018; what remains at the original Tsukiji site is the outer market's food stalls and shops, still excellent for breakfast but not the auction itself. Go early, ideally before 9am, since the best stalls sell out and the crowds thicken fast after mid-morning."
          }
        ],
        faqs: [
          { q: "What is the best Tsukiji market tour in Tokyo?", a: "A guided walking tour of the outer market suits most visitors; add a sushi class for a hands-on skill, or the Toyosu tuna auction for the wholesale market experience." },
          { q: "Is the tuna auction still at Tsukiji?", a: "No, it moved to Toyosu in 2018; Tsukiji's original site now holds only the outer market's food stalls and shops." },
          { q: "What time should I visit Tsukiji market?", a: "Early, ideally before 9am, since the best stalls sell out and crowds thicken quickly after mid-morning." }
        ],
      };

    case "is-cat-cafe-tour-worth-it-tokyo":
      return {
        title: "Is the Gotokuji Cat Temple & Cat Cafe Tour Worth It in Tokyo?",
        description: "An honest look at Tokyo's Gotokuji Lucky Cat Temple, Shinjuku's 3D cat billboard, and Japan's largest cat cafe, all in one tour.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788726966/asiabylocals/tours/tokyo-gotokuji-cat-temple-and-cat-cafe-tour/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Gotokuji Temple is considered the origin of the lucky 'maneki-neko' beckoning cat figure seen throughout Japan, paired here with Shinjuku's famous 3D cat billboard and a visit to Japan's largest cat cafe — a themed day distinct from Akihabara's maid cafe scene.",
            tourCard: { slug: "tokyo-gotokuji-cat-temple-and-cat-cafe-tour", title: "Gotokuji Lucky Cat Temple, the Shinjuku 3D Cat and Japan's Largest Cat Cafe", description: "A tour of Gotokuji Cat Temple, the Shinjuku 3D cat billboard, and Japan's largest cat cafe.", price: "From $78", duration: "2.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788726966/asiabylocals/tours/tokyo-gotokuji-cat-temple-and-cat-cafe-tour/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Gotokuji's grounds display hundreds of small maneki-neko figures left by visitors — worth slowing down to look closely rather than just photographing from a distance." },
        ],
        faqs: [
          { q: "What is the maneki-neko?", a: "The beckoning cat figure believed to bring luck, said to originate at Gotokuji Temple in Tokyo." },
        ],
      };

    case "is-daikoku-jdm-tour-worth-it-tokyo":
      return {
        title: "Is the Daikoku JDM Tokyo Drift Night Tour Worth It?",
        description: "An honest look at the Daikoku JDM Tokyo Drift night tour, visiting Japan's famous late-night car meet culture at Daikoku Parking Area.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/daikoku-jdm-tokyo-drift-night-tour-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Daikoku Parking Area is the real-life late-night gathering spot for Japan's JDM (Japanese Domestic Market) car culture, made famous by Fast and Furious: Tokyo Drift — this tour gets you into the real scene, a genuinely unique subculture experience distinct from anything else in Tokyo.",
            tourCard: { slug: "daikoku-jdm-tokyo-drift-night-tour-by-local-operator", title: "Daikoku JDM Tokyo Drift Night Tour", description: "A night tour of Japan's famous JDM car culture at Daikoku Parking Area.", price: "From $180", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/daikoku-jdm-tokyo-drift-night-tour-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuine late-night subculture scene, not a staged show, so set expectations as an authentic cultural experience rather than a polished tourist attraction." },
        ],
        faqs: [
          { q: "Is the Daikoku JDM tour worth it in Tokyo?", a: "Yes, for car enthusiasts wanting a genuine look at Japan's real JDM car culture, distinct from anything else in the city." },
        ],
      };

    case "is-geisha-show-worth-it-tokyo":
      return {
        title: "Is the Geisha Show Performance Worth It in Tokyo?",
        description: "An honest look at Tokyo's one-hour geisha show with Q&A, games, and photos, a dedicated cultural performance distinct from spotting geisha on the street.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/1-hour-geisha-show-performance-q-and-a-games-photos-in-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This show gives a structured, up-close look at traditional geisha arts — dance, music, and conversation — with a Q&A and photo opportunity included, a genuine cultural performance rather than hoping to spot one in Kyoto's streets.",
            tourCard: { slug: "1-hour-geisha-show-performance-q-and-a-games-photos-in-tokyo", title: "1-Hour Geisha Show Performance with Q&A, Games, and Photos", description: "A one-hour geisha show performance with Q&A and photo opportunities.", price: "From $83", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/1-hour-geisha-show-performance-q-and-a-games-photos-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a performance format with audience interaction, so come ready to ask questions rather than expecting a purely silent, formal show." },
        ],
        faqs: [
          { q: "Is the geisha show worth it in Tokyo?", a: "Yes, for a genuine, structured look at traditional geisha arts with interaction, rather than hoping to spot one informally." },
        ],
      };

    case "is-ghost-stories-night-walk-worth-it-tokyo":
      return {
        title: "Is the Ghost Stories and Cemetery Night Walk Worth It in Tokyo?",
        description: "An honest look at Tokyo's ghost stories, urban legends, and cemetery night walk, a distinctly different evening activity from the city's usual food and shopping tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ghost-stories-urban-legends-and-cemetery-night-walk-in-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This walking tour covers Japanese ghost stories and urban legends with a visit to a cemetery at night, a genuinely atmospheric and different kind of evening from Tokyo's usual food, shopping, and nightlife tours.",
            tourCard: { slug: "ghost-stories-urban-legends-and-cemetery-night-walk-in-tokyo", title: "Ghost Stories, Urban Legends, and Cemetery Night Walk in Tokyo", description: "A night walking tour covering Japanese ghost stories, urban legends, and a cemetery visit.", price: "From $148", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ghost-stories-urban-legends-and-cemetery-night-walk-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable walking shoes for an evening route that covers real distance in the dark." },
        ],
        faqs: [
          { q: "Is the ghost stories and cemetery night walk worth it in Tokyo?", a: "Yes, for a genuinely atmospheric, different evening activity from the city's usual food and shopping tours." },
        ],
      };

    case "is-ninja-samurai-training-worth-it-tokyo":
      return {
        title: "Is the Ninja and Samurai Training Experience Worth It in Tokyo?",
        description: "An honest look at the ninja and samurai training experience in Tokyo, a compact introduction to both disciplines in one session.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ninja-and-samurai-training-experience-in-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Covering both ninja and samurai training basics in a single 1-hour session is an efficient, affordable way to try two distinct pieces of Japanese martial history, a good fit for travelers short on time who still want a hands-on cultural activity.",
            tourCard: { slug: "ninja-and-samurai-training-experience-in-tokyo", title: "Ninja and Samurai Training Experience", description: "A combined ninja and samurai training experience in Tokyo.", price: "From $107", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/ninja-and-samurai-training-experience-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "At just 1 hour, this is more of an introductory taste than deep training — a good fit for a quick, fun add-on rather than a serious skill-building session.",
          },
        ],
        faqs: [
          { q: "Is the ninja and samurai training experience worth it in Tokyo?", a: "Yes, it's an efficient, affordable way to try both disciplines in one quick, hands-on session." },
        ],
      };

    case "is-sushi-making-class-worth-it-tokyo":
      return {
        title: "Is the Asakusa Sushi Making Class with Matcha & Sake Worth It in Tokyo?",
        description: "An honest look at the sushi making class in Asakusa, paired with matcha and unlimited sake.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/asakusa-tokyo-sushi-making-class-matcha-and-unlimited-sake-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning hands-on sushi technique in Asakusa, with matcha and unlimited sake included, gives genuinely good value alongside the cultural skill-building, making this a solid pick for a relaxed afternoon or evening activity.",
            tourCard: { slug: "asakusa-tokyo-sushi-making-class-matcha-and-unlimited-sake-by-local-operator", title: "Asakusa Tokyo Sushi Making Class with Matcha & Unlimited Sake", description: "A sushi making class in Asakusa with matcha and unlimited sake included.", price: "From $75", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/asakusa-tokyo-sushi-making-class-matcha-and-unlimited-sake-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pace yourself with the unlimited sake if you're also planning sightseeing afterward.",
          },
        ],
        faqs: [
          { q: "Is the Asakusa sushi making class worth it in Tokyo?", a: "Yes, the included matcha and unlimited sake give genuinely good value alongside the hands-on sushi skill." },
        ],
      };

    case "is-kendo-experience-worth-it-tokyo":
      return {
        title: "Is the Japanese Kendo Experience Worth It in Tokyo?",
        description: "An honest look at the kendo experience with a high-ranked instructor in Tokyo, a genuine Japanese martial art taught with real discipline.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/japanese-kendo-experience-with-high-ranked-instructor-in-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning kendo from a genuinely high-ranked instructor gives real insight into a serious Japanese martial art and its code of discipline, distinct from a more casual, tourist-facing samurai photo-op.",
            tourCard: { slug: "japanese-kendo-experience-with-high-ranked-instructor-in-tokyo", title: "Japanese Kendo Experience with High-Ranked Instructor", description: "A kendo martial arts experience with a high-ranked instructor in Tokyo.", price: "From $124", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/japanese-kendo-experience-with-high-ranked-instructor-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable, loose clothing you can move in, since this involves genuine physical practice and drills.",
          },
        ],
        faqs: [
          { q: "Is the kendo experience worth it in Tokyo?", a: "Yes, learning from a genuinely high-ranked instructor gives real insight into a serious martial art and its discipline." },
        ],
      };

    case "is-toyosu-tuna-auction-tour-worth-it-tokyo":
      return {
        title: "Is the Private Toyosu Tuna Auction & Tsukiji Market Tour Worth It?",
        description: "An honest look at the private Toyosu tuna auction and Tsukiji outer market tour in Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-toyosu-tuna-auction-and-tsukiji-market-adventure-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Watching the genuine tuna auction at Toyosu, the successor to the famous old Tsukiji inner market, paired with the still-bustling Tsukiji outer market, gives real insight into Tokyo's seafood industry that most visitors never see up close.",
            tourCard: { slug: "private-toyosu-tuna-auction-and-tsukiji-market-adventure-tokyo", title: "Private Toyosu Tuna Auction & Tsukiji Market Adventure", description: "A private tour of the Toyosu tuna auction and Tsukiji outer market in Tokyo.", price: "From $431", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-toyosu-tuna-auction-and-tsukiji-market-adventure-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The tuna auction happens very early in the morning, so this is a genuinely early start — plan accordingly.",
          },
        ],
        faqs: [
          { q: "Is the Toyosu tuna auction tour worth it in Tokyo?", a: "Yes, it gives genuine insight into Tokyo's seafood industry that most visitors never see up close." },
        ],
      };

    case "is-tokyo-helicopter-flight-skytree-worth-it-tokyo":
      return {
        title: "Is the Tokyo Helicopter Flight Over Skytree & Tokyo Tower Worth It?",
        description: "An honest look at the 30-minute helicopter flight over Tokyo Skytree and Tokyo Tower.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788727204/asiabylocals/tours/tokyo-helicopter-flight-skytree-tokyo-tower/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Thirty minutes over Tokyo by helicopter gives a genuinely different perspective on the city's scale than any observation deck, with both Skytree and Tokyo Tower visible from above, worth it specifically for travelers wanting a memorable splurge experience rather than the most efficient way to see the skyline.",
            tourCard: { slug: "tokyo-helicopter-flight-skytree-tokyo-tower", title: "Thirty Minutes Over Tokyo by Helicopter: Skytree and Tokyo Tower", description: "A 30-minute helicopter flight over Tokyo, passing Skytree and Tokyo Tower.", price: "From $753", duration: "1 hour", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788727204/asiabylocals/tours/tokyo-helicopter-flight-skytree-tokyo-tower/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book for clear weather days when possible, since views depend entirely on visibility and flights may be rescheduled in poor conditions.",
          },
        ],
        faqs: [
          { q: "Is the Tokyo helicopter flight worth it?", a: "Yes, for travelers wanting a genuinely memorable aerial perspective on the city's scale, beyond what any observation deck offers." },
        ],
      };

    case "is-fuji-speedway-nismo-jdm-tour-worth-it-tokyo":
      return {
        title: "Is the Fuji Speedway & NISMO Private JDM Day Tour Worth It?",
        description: "An honest look at the private JDM day tour to Fuji Speedway and the NISMO museum from Tokyo.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787169097/asiabylocals/tours/fuji-speedway-nismo-jdm-day-tour/hq_tour_img_1.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining Fuji Speedway's racing circuit and the NISMO motorsports museum into one private day trip gives genuine motorsport enthusiasts a dedicated JDM-focused day that standard Mount Fuji sightseeing tours don't offer, with the mountain's southern side visible along the way.",
            tourCard: { slug: "fuji-motorsports-museum-private-tour", title: "Fuji Speedway and NISMO: Private JDM Day Tour from Tokyo", description: "A private JDM-focused day tour to Fuji Speedway and the NISMO museum.", price: "From $1019", duration: "8 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1787169097/asiabylocals/tours/fuji-speedway-nismo-jdm-day-tour/hq_tour_img_1.png" },
          },
          {
            title: "Practical Tips",
            content: "Check the circuit's event calendar before booking, since race days can affect access to certain areas of the speedway.",
          },
        ],
        faqs: [
          { q: "Is the Fuji Speedway and NISMO JDM tour worth it from Tokyo?", a: "Yes, for genuine motorsport enthusiasts wanting a dedicated JDM-focused day that standard Mount Fuji sightseeing tours don't offer." },
        ],
      };

    case "is-tateyama-kurobe-alpine-route-worth-it-tokyo":
      return {
        title: "Is the Tateyama Kurobe Alpine Route Private Day Tour Worth It?",
        description: "An honest look at the privately guided day tour of the Tateyama Kurobe Alpine Route from Tokyo.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788727464/asiabylocals/tours/tateyama-kurobe-alpine-route-private-day-tour/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "The Tateyama Kurobe Alpine Route's famous snow walls and high-altitude mountain scenery, often called the Roof of Japan, make for a genuinely dramatic day trip that few Tokyo-based itineraries attempt, worth it for travelers with enough time who want mountain scenery unlike anything closer to the city.",
            tourCard: { slug: "tateyama-kurobe-alpine-route-private-day-tour", title: "The Tateyama Kurobe Alpine Route: Snow Walls and the Roof of Japan, Privately Guided", description: "A privately guided day tour of the Tateyama Kurobe Alpine Route.", price: "From $298", duration: "12 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788727464/asiabylocals/tours/tateyama-kurobe-alpine-route-private-day-tour/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuinely long day from Tokyo — confirm start and return times with your guide, since round-trip travel eats a large share of the 12 hours.",
          },
        ],
        faqs: [
          { q: "Is the Tateyama Kurobe Alpine Route day tour worth it from Tokyo?", a: "Yes, for travelers with enough time who want dramatic high-altitude mountain scenery unlike anything closer to the city." },
        ],
      };

    case "is-aichi-meiji-village-worth-it-tokyo":
      return {
        title: "Is the Aichi Meiji Village Tour Worth It from Tokyo?",
        description: "An honest look at the Aichi Meiji Village and Japan's modernization journey tour from Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/aichi-meiji-village-and-japan-s-modernization-journey-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Meiji Village's relocated historical buildings trace Japan's rapid modernization era in a way no single Tokyo museum covers, worth it for travelers with a specific interest in Japanese architectural and social history during the Meiji period.",
            tourCard: { slug: "aichi-meiji-village-and-japan-s-modernization-journey-tokyo", title: "Aichi: Meiji Village and Japan's Modernization Journey (Tokyo)", description: "A tour of Meiji Village's relocated historical buildings tracing Japan's modernization era.", price: "From $312", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/aichi-meiji-village-and-japan-s-modernization-journey-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Allow more time than the listed duration suggests if architectural history genuinely interests you — the village covers considerable ground.",
          },
        ],
        faqs: [
          { q: "Is the Aichi Meiji Village tour worth it from Tokyo?", a: "Yes, for travelers with a specific interest in Japanese architectural and social history from the Meiji modernization era." },
        ],
      };

    case "is-kintsugi-matcha-worth-it-tokyo":
      return {
        title: "Is the Kintsugi & Matcha Experience Worth It in Tokyo?",
        description: "An honest look at the authentic kintsugi and matcha experience in Shibuya, combining a traditional Japanese repair craft with a tea ceremony.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/authentic-kintsugi-and-matcha-experience-in-shibuya-tokyo-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kintsugi, the art of repairing broken pottery with gold, carries a genuinely meaningful philosophy about embracing imperfection, and pairing it with a proper matcha tea ceremony makes this a thoughtful, slower-paced cultural activity distinct from Tokyo's usual fast-moving sightseeing.",
            tourCard: { slug: "authentic-kintsugi-and-matcha-experience-in-shibuya-tokyo-by-local-operator", title: "Authentic Kintsugi and Matcha Experience in Shibuya Tokyo", description: "A hands-on kintsugi pottery repair workshop paired with a matcha tea ceremony in Shibuya.", price: "From $360", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/authentic-kintsugi-and-matcha-experience-in-shibuya-tokyo-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "You'll take home a genuinely repaired piece of pottery, so this makes a meaningful souvenir rather than a purely disposable craft activity.",
          },
        ],
        faqs: [
          { q: "Is the kintsugi and matcha experience worth it in Tokyo?", a: "Yes, for a genuinely thoughtful, slower-paced cultural activity combining a meaningful repair craft with a proper tea ceremony." },
        ],
      };

    case "is-jleague-soccer-game-worth-it-tokyo":
      return {
        title: "Is the J-League Soccer Game with a Local Fan Worth It in Tokyo?",
        description: "An honest look at attending a J-League soccer match in Tokyo with a local fan, a genuine sports experience beyond typical sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/j-league-soccer-game-with-local-fan-and-ticket-in-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Watching a J-League match alongside a genuine local fan gives real insight into Japanese stadium culture, chants, and matchday atmosphere, worth it specifically for sports fans wanting an authentic local experience rather than another temple or museum visit.",
            tourCard: { slug: "j-league-soccer-game-with-local-fan-and-ticket-in-tokyo", title: "J-League Soccer Game with Local Fan and Ticket in Tokyo", description: "Attend a J-League soccer match in Tokyo with a local fan and included ticket.", price: "From $197", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/j-league-soccer-game-with-local-fan-and-ticket-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check the match schedule before booking your trip dates, since this only works around Tokyo's actual J-League fixture calendar.",
          },
        ],
        faqs: [
          { q: "Is the J-League soccer game with a local fan worth it in Tokyo?", a: "Yes, for sports fans wanting a genuinely authentic local matchday experience, with real insight into Japanese stadium culture." },
        ],
      };

    case "is-origami-workshop-worth-it-tokyo":
      return {
        title: "Is the Traditional Origami Workshop Worth It in Tokyo?",
        description: "An honest look at Tokyo's traditional origami workshop with a local instructor, a hands-on introduction to Japan's famous paper-folding art.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/learn-traditional-origami-with-a-local-in-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Origami is genuinely one of Japan's most recognizable traditional arts, and learning it properly from a local instructor goes well beyond folding a simple paper crane, a worthwhile quiet, hands-on activity between busier sightseeing days.",
            tourCard: { slug: "learn-traditional-origami-with-a-local-in-tokyo", title: "Learn Traditional Origami with a Local in Tokyo", description: "A hands-on traditional origami workshop with a local instructor in Tokyo.", price: "From $146", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/learn-traditional-origami-with-a-local-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A genuinely good rainy-day or low-energy activity, requiring no special fitness or prior skill to enjoy.",
          },
        ],
        faqs: [
          { q: "Is the traditional origami workshop worth it in Tokyo?", a: "Yes, for a genuinely deeper hands-on introduction to one of Japan's most recognizable traditional arts, taught properly by a local instructor." },
        ],
      };

    case "is-anime-voice-acting-worth-it-tokyo":
      return {
        title: "Is the Anime Voice Actor Studio Experience Worth It in Tokyo?",
        description: "An honest look at Tokyo's anime voice actor experience, a professional studio dubbing session for anime fans.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/become-an-anime-voice-actor-pro-studio-dubbing-in-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Recording real dubbing lines in a professional studio gives a genuinely unique behind-the-scenes look at how anime voice acting actually works, worth it specifically for anime fans wanting a hands-on creative experience rather than just visiting Akihabara's shops.",
            tourCard: { slug: "become-an-anime-voice-actor-pro-studio-dubbing-in-tokyo", title: "Become an Anime Voice Actor - Pro Studio Dubbing in Tokyo", description: "A professional studio dubbing experience for anime fans in Tokyo.", price: "From $123", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/become-an-anime-voice-actor-pro-studio-dubbing-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuinely fun novelty rather than professional training, so go in for the experience itself rather than expecting an industry breakdown.",
          },
        ],
        faqs: [
          { q: "Is the anime voice actor studio experience worth it in Tokyo?", a: "Yes, for anime fans wanting a genuinely unique, hands-on creative experience, well beyond simply browsing Akihabara's shops." },
        ],
      };

    case "is-ikebana-workshop-worth-it-tokyo":
      return {
        title: "Is the Ikebana Workshop Worth It in Tokyo?",
        description: "An honest look at Tokyo's ikebana workshop, a hands-on introduction to Japan's traditional art of flower arranging.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ikebana-workshop-in-tokyo-japanese-flower-art-experience-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ikebana is a genuinely disciplined traditional art with its own philosophy around balance and space, distinct from simply arranging flowers decoratively, making this a worthwhile quiet, meditative activity for travelers wanting real cultural depth rather than another photo stop.",
            tourCard: { slug: "ikebana-workshop-in-tokyo-japanese-flower-art-experience-by-local-operator", title: "Ikebana Workshop in Tokyo: Japanese Flower Art Experience", description: "A hands-on ikebana flower-arranging workshop in Tokyo.", price: "From $117", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ikebana-workshop-in-tokyo-japanese-flower-art-experience-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Approach this with patience — ikebana's philosophy rewards slowing down, so it's a poor fit if you're trying to squeeze it between rushed sightseeing stops.",
          },
        ],
        faqs: [
          { q: "Is the ikebana workshop worth it in Tokyo?", a: "Yes, for travelers wanting real cultural depth and a meditative pace, learning a genuinely disciplined traditional art rather than just arranging flowers decoratively." },
        ],
      };

    case "is-red-pandas-ichikawa-zoo-worth-it-tokyo":
      return {
        title: "Is the Red Pandas and Punch-kun Small-Group Day at Ichikawa City Zoo Worth It?",
        description: "An honest look at the small-group day trip to Ichikawa City Zoo for red pandas and its mascot Punch-kun.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely different animal encounter than the usual Tokyo sightseeing — Ichikawa City Zoo is known specifically for its red pandas and beloved mascot Punch-kun, a lower-key, small-group alternative to the city's bigger attractions.",
            tourCard: { slug: "tokyo-ichikawa-zoo-red-pandas-day-trip", title: "Red Pandas and Punch-kun: A Small-Group Day at Ichikawa City Zoo", description: "A small-group day trip to Ichikawa City Zoo focused on red pandas and its mascot Punch-kun.", price: "From $295", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Check feeding times in advance, since that's typically when the red pandas are most active and visible.",
          },
        ],
        faqs: [
          { q: "Is the Ichikawa City Zoo red panda day trip worth it in Tokyo?", a: "Yes, for travelers wanting a lower-key, small-group animal encounter distinct from the city's bigger attractions." },
        ],
      };

    case "is-denim-jeans-workshop-worth-it-tokyo":
      return {
        title: "Is Making Your Own Japanese Denim Jeans in Harajuku Worth It?",
        description: "An honest look at Tokyo's hands-on workshop making your own Japanese denim jeans in Harajuku.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely practical souvenir you'll actually wear — Japanese selvedge denim has a worldwide reputation for quality, and this workshop lets you craft your own pair from scratch in the heart of Harajuku's fashion district.",
            tourCard: { slug: "tokyo-harajuku-japanese-denim-jeans-workshop", title: "Make Your Own Japanese Denim Jeans in Harajuku", description: "A hands-on workshop making your own Japanese denim jeans in Harajuku.", price: "From $189", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Expect genuine sewing and craft work — this is a real hands-on class, not a pre-made pair with your name stitched on.",
          },
        ],
        faqs: [
          { q: "Is the Japanese denim jeans workshop worth it in Harajuku?", a: "Yes, for travelers wanting a genuinely practical, wearable souvenir crafted from Japan's renowned denim tradition." },
        ],
      };

    case "is-daikoku-jdm-car-meet-worth-it-tokyo":
      return {
        title: "Is the Daikoku JDM Car Meet in a GT-R R-35 Worth It in Tokyo?",
        description: "An honest look at Tokyo's Daikoku Parking Area JDM car meet experience in a GT-R R-35.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for JDM car culture enthusiasts specifically — Daikoku Parking Area is a genuine, famous gathering spot for Japan's car scene, and riding there in a GT-R R-35 puts you right in the middle of the real nighttime meet rather than just reading about it.",
            tourCard: { slug: "daikoku-jdm-car-meet-in-the-famous-303-600hp-gtr-r-35-in-tokyo", title: "Daikoku JDM Car Meet in the Famous 303 600HP GTR R-35 in Tokyo", description: "A nighttime visit to the famous Daikoku Parking Area JDM car meet in a GT-R R-35.", price: "From $279", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This runs at night, so plan your schedule around a late evening out rather than squeezing it between daytime sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the Daikoku JDM car meet worth it in Tokyo?", a: "Yes, for car culture enthusiasts wanting genuine access to Japan's famous nighttime JDM meeting spot in an iconic car." },
        ],
      };

    case "is-nikko-world-heritage-luxury-tour-worth-it-tokyo":
      return {
        title: "Is the Nikko World Heritage and Natural Private Luxury Tour Worth It from Tokyo?",
        description: "An honest look at the full-day private luxury tour to Nikko's World Heritage sites, Kegon Falls, and Lake Chuzenji from Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nikko-world-heritage-and-natural-private-luxury-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want Nikko's UNESCO shrines paired with real natural scenery in comfort — Kegon Falls and Lake Chuzenji add genuine scenic variety to the World Heritage temple sites, and the private luxury format removes the hassle of coordinating trains and buses on your own.",
            tourCard: { slug: "nikko-world-heritage-and-natural-private-luxury-tour", title: "Nikko World Heritage and Natural Private Luxury Tour", description: "A full-day private luxury tour to Nikko's World Heritage sites, Kegon Falls, and Lake Chuzenji from Tokyo.", price: "From $453", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nikko-world-heritage-and-natural-private-luxury-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuinely full day given the distance from Tokyo, so plan for an early start to make the most of time at each stop.",
          },
        ],
        faqs: [
          { q: "Is the Nikko World Heritage and natural luxury tour worth it from Tokyo?", a: "Yes, for travelers wanting Nikko's UNESCO shrines paired with Kegon Falls and Lake Chuzenji in comfortable, private transport." },
        ],
      };

    case "is-manga-drawing-workshop-worth-it-tokyo":
      return {
        title: "Is the Manga Drawing Workshop with a Pro Manga Artist Worth It in Tokyo?",
        description: "An honest look at the 2.5-hour manga drawing workshop guided by a professional manga artist in Tokyo.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/manga-drawing-workshop-guided-by-pro-manga-artist-in-tokyo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for manga and anime fans specifically — learning real technique directly from a professional manga artist, with an interpreter on hand, gives genuine skill-building rather than just a souvenir sketch.",
            tourCard: { slug: "manga-drawing-workshop-guided-by-pro-manga-artist-in-tokyo", title: "Manga Drawing Workshop Guided by Pro Manga Artist in Tokyo", description: "A 2.5-hour manga drawing workshop guided by a professional manga artist in Tokyo.", price: "From $328", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/manga-drawing-workshop-guided-by-pro-manga-artist-in-tokyo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior drawing experience is needed, but come with a specific character or style in mind to get the most out of the instructor's feedback.",
          },
        ],
        faqs: [
          { q: "Is the manga drawing workshop worth it in Tokyo?", a: "Yes, for manga and anime fans wanting genuine technique instruction directly from a professional artist." },
        ],
      };

    default:
      return null;
    }
}
