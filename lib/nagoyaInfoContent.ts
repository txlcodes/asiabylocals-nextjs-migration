// Nagoya authority pages (2026-08). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getNagoyaInfoContent() -> getCityInfoContent().
import type { CityInfoData } from './cityInfoContent';

const TOUR_CARD_CASTLE = {
  slug: 'chubu-electric-power-mirai-tower-walking-tour',
  title: 'Nagoya Castle & Samurai Heritage Private Walking Tour',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 100.80',
  duration: '3 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194159/asiabylocals/tours/nagoya-nagoya-private-castle-samurai-history-city-icons-tour/img0.jpg',
};

const TOUR_CARD_GUJO = {
  slug: 'nagoya-gujo-full-day-tour',
  title: 'Gujo, Hida-Takayama & Shirakawa-go: Full-Day Trip from Nagoya',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 71.23',
  duration: '11 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194057/asiabylocals/tours/nagoya-from-nagoya-gujo-hida-takayama-and-shirakawa-go-day-t/img0.jpg',
};

const TOUR_CARD_NIGHT = {
  slug: 'nagoya-tv-tower-evening-tour',
  title: 'Nagoya by Night: TV Tower & Sky Promenade Walking Tour',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 95.03',
  duration: '2.5 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194186/asiabylocals/tours/nagoya-nagoya-two-towers-one-night-of-urban-elegance/img0.jpg',
};

const TOUR_CARD_FOOD = {
  slug: 'kinjo-pier-food-tour',
  title: 'Nagoya Food Tour at Kinjo Pier for Cruise Passengers',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 104.96',
  duration: '2 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194099/asiabylocals/tours/nagoya-nagoya-cruise-friendly-food-tour-at-kinjo-pier/img0.jpg',
};

const TOUR_CARD_INUYAMA = {
  slug: 'inuyama-castle-full-day-tour',
  title: 'Inuyama Castle & Nakasendo Post Towns Day Trip from Nagoya',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 82.85',
  duration: '10 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194246/asiabylocals/tours/nagoya-nagoya-inuyama-castle-magome-juku-tsumago-juku-tour/img0.jpg',
};

const TOUR_CARD_TOYOTA = {
  slug: 'toyota-commemorative-museum-of-industry',
  title: 'Nagoya Full-Day Private Tour: Toyota Museum, Castle & Atsuta Shrine',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 245',
  duration: '6.5 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194134/asiabylocals/tours/nagoya-nagoya-private-day-tour-to-toyota-museum-castle-shrin/img0.jpg',
};

const TOUR_CARD_MAGOME = {
  slug: 'magome-juku-guided-tour',
  title: 'Magome-juku, Tsumago-juku & Ryujin Falls Day Tour from Nagoya',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 90',
  duration: '10 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194110/asiabylocals/tours/nagoya-magome-juku-tsumago-juku-ryujin-falls-day-tour-from-n/img0.jpg',
};

const TOUR_CARD_RAIL = {
  slug: 'scmaglev-and-railway-park-heritage-tour',
  title: 'Private Nagoya Railway, Aviation & Port Industrial Heritage Tour',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 444',
  duration: '8 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194293/asiabylocals/tours/nagoya-nagoya-private-8h-railway-aviation-port-tour/img0.png',
};

const TOUR_CARD_SUSHI = {
  slug: 'nagoya-cutting-mini-tour',
  title: 'Nagoya Tuna Cutting Show & Sushi-Making Class',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 150',
  duration: '2 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194169/asiabylocals/tours/nagoya-nagoya-tuna-cutting-show-sushi-making-experience/img0.jpg',
};

const TOUR_CARD_TOKONAME = {
  slug: 'tokoname-full-day-tour',
  title: 'Tokoname Pottery Path: Ancient Kiln Town Day Trip',
  description: 'A top-rated Nagoya experience, bookable directly through AsiaByLocals.',
  price: 'From USD 108',
  duration: '6.5 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194199/asiabylocals/tours/nagoya-tokoname-pottery-village-day-trip-from-nagoya/img0.jpg',
};


const TOUR_CARD_SHIRAKAWAGO_OBS = {
    slug: 'nagoya-shirakawago-takayama-observatory-day-trip',
    title: "Shirakawa-go and Takayama Day Trip",
    description: 'The thatched valley from the observatory above, and Takayama old town on foot.',
    price: 'From $69',
    duration: '10 hours',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788731647/asiabylocals/tours/nagoya-shirakawago-takayama-observatory-day-trip/img0.jpg',
};

export function getNagoyaInfoContent(slug: string): CityInfoData | null {
  switch (slug) {
    case 'best-time-to-visit-nagoya':
      return {
        title: 'The Best Time to Visit Nagoya: A Season-by-Season Guide',
        seoTitle: 'Best Time to Visit Nagoya',
        description: 'Cherry blossom, Korankei autumn colour, and the humid summer you should plan around — an honest month-by-month guide to Nagoya.',
        fastFacts: [
          { icon: 'calendar', label: 'Founded', value: 'Castle town from 1612, when Tokugawa Ieyasu built Nagoya Castle' },
          { icon: 'flower', label: 'Cherry blossom', value: 'Late March to early April, Nagoya Castle grounds and Yamazaki River' },
          { icon: 'leaf', label: 'Autumn colour', value: 'Mid-to-late November, peaking at Korankei Gorge' },
          { icon: 'thermometer', label: 'Summer', value: 'July-August, hot and humid, often mid-30s°C with high humidity' },
        ],
        sections: [
          {
            title: "Nagoya Doesn't Have a Bad Season — But It Has a Punishing One",
            icon: 'calendar-days',
            content: "Nagoya sits in a river-plain basin between the mountains and Ise Bay, which gives it hot, humid summers and cold winters more pronounced than Kyoto or Osaka just a couple of hours away. Unlike a city built around one narrow seasonal spectacle, Nagoya's appeal — the castle, the museums, the food, the day trips into the surrounding mountains — holds up in most months. The one season worth actively planning around is July and August, when the combination of heat and humidity makes walking the castle grounds or Osu shopping streets a genuinely different experience than the same walk in October.\n\nAs Japan's fourth-largest city and the industrial heart of the Chubu region — Toyota's global headquarters sits in nearby Toyota City — Nagoya also has a business-travel rhythm that Kyoto and Osaka don't: expect hotel prices to firm up around major trade fairs and conventions, not just the tourist calendar.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: 'Spring: Castle Cherry Blossom and Comfortable Days',
            icon: 'flower',
            content: "Late March into early April brings cherry blossom to Nagoya Castle's grounds and the Yamazaki River, with the reconstructed keep's white walls and golden shachihoko roof ornaments framed against the pink canopy — a genuinely photogenic pairing. Daytime temperatures in April sit comfortably in the high teens to low 20s Celsius, making this one of the most pleasant windows for walking-heavy days, whether that's the castle grounds themselves or a day trip into the mountains toward Gujo or Hida-Takayama before the peak summer heat sets in.",
            tourCard: TOUR_CARD_GUJO,
          },
          {
            title: 'Autumn: Korankei Gorge and the Best Light of the Year',
            icon: 'leaf',
            content: "Mid-to-late November is Nagoya's autumn colour peak, and the standout destination is Korankei Gorge in nearby Toyota City, one of the Tokai region's most celebrated maple-viewing spots — over 4,000 maple trees line the Tomoe River, and the gorge runs an evening illumination during the peak weeks that turns the reflections on the water into the main event. Shikizakura, an unusual cherry variety that blooms lightly in autumn alongside the maples at nearby Obara, adds a second, less crowded reason to time a visit for this window. Daytime highs around 15-18°C make this comfortable walking weather without summer's humidity.",
            tourCard: TOUR_CARD_INUYAMA,
          },
          {
            title: 'Summer and Winter: What to Actually Expect',
            icon: 'thermometer',
            content: "July and August are Nagoya's least forgiving months — daytime highs regularly reach the mid-30s°C with humidity that makes it feel hotter, and this is also when the city's food culture (hitsumabushi, tebasaki, miso katsu) becomes genuinely appealing as an excuse to sit indoors. If you're here in summer, front-load outdoor plans for early morning and treat the afternoon as air-conditioned museum and shopping time — the Toyota Commemorative Museum and SCMAGLEV and Railway Park are both built for exactly this kind of day.\n\nWinter (December-February) is cold but rarely severe, with occasional light snow rather than the heavy accumulation of Hokkaido or the Japan Alps proper. It's Nagoya's quietest, cheapest season, and a legitimate option if you're prioritising indoor sights and day trips like Kamikochi's winter closure aside — most of the surrounding mountain routes stay accessible with proper layers.",
            tourCard: TOUR_CARD_NIGHT,
          },
        ],
        faqs: [
          { q: 'Is Nagoya worth visiting outside cherry blossom or autumn?', a: "Yes — Nagoya's appeal is broader than a single seasonal spectacle. The castle, Atsuta Shrine, the Toyota museums and the food scene all hold up year-round, and the surrounding day trips (Inuyama, Tokoname, the Nakasendo post towns) don't depend on a bloom or colour window the way, say, Kyoto's gardens do. Summer heat is the main thing to plan around, not a lack of things to do in other months." },
          { q: 'How hot does Nagoya get in summer?', a: "Genuinely hot and humid — daytime highs commonly reach the mid-30s°C in July and August, with humidity that makes it feel worse than the number suggests. If you're visiting in summer, plan outdoor sightseeing for morning and evening, and treat midday as indoor time." },
          { q: 'When is the Korankei Gorge autumn colour at its peak?', a: 'Roughly mid-to-late November, when the gorge runs an evening illumination through the peak weeks. It sits in Toyota City, about an hour from central Nagoya, and is the single best autumn day trip from the city.' },
          { q: 'Does Nagoya have a rainy season?', a: "Yes — like the rest of central Japan, Nagoya has a tsuyu (rainy season) roughly from early June to mid-July, with frequent overcast, humid days and periodic heavy rain. It's not a reason to avoid the city entirely, but it's worth knowing before booking a trip built around outdoor walking." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is Nagoya worth visiting outside cherry blossom or autumn?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — Nagoya's appeal is broader than a single seasonal spectacle. The castle, Atsuta Shrine, the Toyota museums and the food scene all hold up year-round, and the surrounding day trips (Inuyama, Tokoname, the Nakasendo post towns) don't depend on a bloom or colour window the way, say, Kyoto's gardens do. Summer heat is the main thing to plan around, not a lack of things to do in other months."}}, {"@type": "Question", "name": "How hot does Nagoya get in summer?", "acceptedAnswer": {"@type": "Answer", "text": "Genuinely hot and humid — daytime highs commonly reach the mid-30s°C in July and August, with humidity that makes it feel worse than the number suggests. If you're visiting in summer, plan outdoor sightseeing for morning and evening, and treat midday as indoor time."}}, {"@type": "Question", "name": "When is the Korankei Gorge autumn colour at its peak?", "acceptedAnswer": {"@type": "Answer", "text": "Roughly mid-to-late November, when the gorge runs an evening illumination through the peak weeks. It sits in Toyota City, about an hour from central Nagoya, and is the single best autumn day trip from the city."}}, {"@type": "Question", "name": "Does Nagoya have a rainy season?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — like the rest of central Japan, Nagoya has a tsuyu (rainy season) roughly from early June to mid-July, with frequent overcast, humid days and periodic heavy rain. It's not a reason to avoid the city entirely, but it's worth knowing before booking a trip built around outdoor walking."}}]}]},
        heroImage: TOUR_CARD_CASTLE.image,
      };

    case 'nagoya-castle-guide':
      return {
        title: "Nagoya Castle: A Visitor's Guide to the Golden Shachihoko City Symbol",
        seoTitle: 'Nagoya Castle Guide',
        description: "The history behind Nagoya Castle's golden roof ornaments, why the keep is concrete not wood, and what's actually worth seeing on the grounds.",
        fastFacts: [
          { icon: 'calendar', label: 'Built', value: '1612, commissioned by Tokugawa Ieyasu for his ninth son' },
          { icon: 'flame', label: 'Destroyed', value: 'May 1945, in Allied bombing raids — only a handful of turrets and gates survived' },
          { icon: 'building', label: 'Rebuilt', value: '1959, in concrete rather than the original wood' },
          { icon: 'star', label: 'City symbol', value: "The pair of golden shachihoko (mythical tiger-fish) on the roof ridge" },
        ],
        sections: [
          {
            title: 'Why Tokugawa Ieyasu Built a Castle Here in 1612',
            icon: 'landmark',
            content: "Nagoya Castle was commissioned in 1612 by Tokugawa Ieyasu, founder of the Tokugawa shogunate, for his ninth son Yoshinao — part of a strategic ring of castles meant to secure the routes between Osaka and Edo (Tokyo) as the newly unified Japan settled into peace after centuries of civil war. The site put Nagoya at the center of a planned castle town, and the Owari branch of the Tokugawa family that ruled from it became one of the three most senior branches of the shogunate.\n\nThe castle's defining feature from the outset was its pair of golden shachihoko — mythical creatures with a tiger's head and a fish's body, believed in folklore to protect buildings from fire — mounted on the main keep's roof ridge. They became so closely associated with the city that a stylised shachihoko still appears on Nagoya's municipal emblem today.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: 'Why the Keep Is Concrete, Not the Original Wood',
            icon: 'flame',
            content: "In May 1945, Allied bombing raids destroyed the main keep along with most of the castle's original structures — a fate shared by a number of Japan's historic castles in the final months of the war. Only a handful of corner turrets and gates on the outer grounds survived intact, and those original structures are now designated Important Cultural Properties, distinct from the reconstructed keep itself.\n\nThe current main keep dates to 1959, rebuilt in ferroconcrete rather than traditional wood — a common postwar choice driven by cost and fire-safety codes rather than a lack of will to rebuild authentically. Inside, it now functions largely as a museum, with displays on the castle's history and Owari-era artifacts; the observation floor gives a wide view over the castle grounds and the city beyond.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: 'What to Actually See on the Grounds',
            icon: 'map-pin',
            content: "Beyond the main keep, the grounds include the reconstructed Honmaru Palace, rebuilt using traditional wooden techniques and completed in 2018 after a painstaking, decades-long project — arguably a more historically faithful experience than the concrete keep itself, with elaborately painted sliding doors reproduced from surviving pre-war photographs and fragments. The surviving original structures — several corner turrets and the Ote-mon gate — are worth seeking out specifically if authentic Edo-period construction matters to you, since they're easy to walk past without realising their significance next to the much larger reconstructed keep.\n\nFor the craft rather than the architecture, Seto is forty minutes away and gave Japanese its word for ceramics — our [pottery wheel session](/japan/nagoya/seto-pottery-wheel-experience-from-nagoya) puts you at the wheel with a potter of fifty years' experience and ships two fired pieces home.",
            tourCard: TOUR_CARD_INUYAMA,
          },
        ],
        faqs: [
          { q: 'Is Nagoya Castle worth visiting if I\'ve already seen Osaka or Himeji Castle?', a: "Yes, for a different reason each time. Himeji is the country's best-preserved original wooden castle; Osaka Castle, like Nagoya's, is a postwar concrete reconstruction, but Nagoya's reconstructed Honmaru Palace — rebuilt with traditional wooden techniques and finished in 2018 — is a genuinely rare, historically faithful addition that neither of the other two has." },
          { q: 'How long should I spend at Nagoya Castle?', a: "About 1.5 to 2 hours covers the main keep, the Honmaru Palace, and a walk around the grounds to the surviving original turrets and gates. Add more time if the museum displays inside the keep interest you." },
          { q: 'What do the golden shachihoko actually represent?', a: "They're mythical creatures — tiger-headed, fish-bodied — from Japanese folklore, believed to protect buildings from fire by summoning rain. They're a common feature on Japanese castle roofs, but Nagoya's pair became so iconic that a stylised version appears on the city's own municipal emblem." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is Nagoya Castle worth visiting if I've already seen Osaka or Himeji Castle?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, for a different reason each time. Himeji is the country's best-preserved original wooden castle; Osaka Castle, like Nagoya's, is a postwar concrete reconstruction, but Nagoya's reconstructed Honmaru Palace — rebuilt with traditional wooden techniques and finished in 2018 — is a genuinely rare, historically faithful addition that neither of the other two has."}}, {"@type": "Question", "name": "How long should I spend at Nagoya Castle?", "acceptedAnswer": {"@type": "Answer", "text": "About 1.5 to 2 hours covers the main keep, the Honmaru Palace, and a walk around the grounds to the surviving original turrets and gates. Add more time if the museum displays inside the keep interest you."}}, {"@type": "Question", "name": "What do the golden shachihoko actually represent?", "acceptedAnswer": {"@type": "Answer", "text": "They're mythical creatures — tiger-headed, fish-bodied — from Japanese folklore, believed to protect buildings from fire by summoning rain. They're a common feature on Japanese castle roofs, but Nagoya's pair became so iconic that a stylised version appears on the city's own municipal emblem."}}]}]},
        heroImage: TOUR_CARD_CASTLE.image,
      };

    case 'getting-around-nagoya':
      return {
        title: 'Getting Around Nagoya: Subway, Buses and Day-Trip Trains',
        seoTitle: 'Getting Around Nagoya',
        description: "Nagoya's subway network, the Me-guru sightseeing bus loop, and the train lines that reach Inuyama, Tokoname and the mountains beyond.",
        fastFacts: [
          { icon: 'train', label: 'Subway', value: '6 lines, flat-ish fares from ¥210, covers almost every major sight' },
          { icon: 'bus', label: 'Me-guru bus', value: 'Tourist loop bus linking Nagoya Castle, museums and Atsuta Shrine, one-day pass available' },
          { icon: 'map-pin', label: 'Main hub', value: 'Nagoya Station — JR, Meitetsu, Kintetsu and subway all converge here' },
          { icon: 'plane', label: 'Airport', value: 'Chubu Centrair International Airport, ~30-40 min by Meitetsu train' },
        ],
        sections: [
          {
            title: 'The Subway Covers Almost Everything You Need',
            icon: 'train',
            content: "Nagoya's subway network has six lines and is genuinely comprehensive for a city its size — the Sakuradori and Higashiyama lines alone connect Nagoya Station to the castle, Sakae's entertainment district, and Higashiyama Zoo, while the Meijo Line loops past Nagoya Castle and out toward Atsuta Shrine. Fares start around ¥210 for short hops, and a one-day subway pass is worth it if you're making more than a few trips, since it also unlocks small discounts at some museums.\n\nNagoya Station itself is the connecting point for almost everything beyond the subway — JR lines for the Shinkansen and regional trains, Meitetsu lines toward Chubu Centrair Airport and Inuyama, and Kintetsu lines toward Nara and Osaka.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: 'The Me-guru Bus: Built for Tourists, Not Locals',
            icon: 'bus',
            content: "The Me-guru is a dedicated sightseeing loop bus that stops at Nagoya Station, Nagoya Castle, the Tokugawa Art Museum, Atsuta Shrine and several other major sights, running at roughly 20-30 minute intervals. A one-day pass costs a modest flat fee and also gets you small discounts at several of the attractions it stops at — it's specifically designed to solve the problem of Nagoya's sights being spread out rather than clustered in one walkable core, unlike central Kyoto.",
            tourCard: TOUR_CARD_NIGHT,
          },
          {
            title: 'Day Trips: Where the Trains Actually Go',
            icon: 'map',
            content: "Meitetsu's Inuyama Line reaches Inuyama Castle — one of Japan's twelve surviving original castle keeps — in about 30 minutes, making it the easiest genuine day trip from Nagoya. Tokoname, the pottery town near Chubu Centrair Airport, is a similar distance on the Meitetsu Airport Line. For the mountain routes — Gujo, Hida-Takayama, Shirakawa-go, and the Nakasendo post towns of Magome-juku and Tsumago-juku — direct trains exist but connections are limited enough that most visitors use a guided day tour with private transport rather than piecing together local buses on unfamiliar mountain roads.",
            tourCard: TOUR_CARD_GUJO,
          },
        ],
        faqs: [
          { q: 'Do I need a car in Nagoya?', a: "No — the subway and Meitetsu/JR trains cover the city and its nearest day trips (Inuyama, Tokoname) comfortably. The exception is the mountain routes further out (Shirakawa-go, Kamikochi, the Nakasendo trail), where a guided tour with a private vehicle is genuinely more practical than public transport." },
          { q: 'Is the Me-guru bus worth it over the subway?', a: "If your day is built around the castle, Atsuta Shrine and the Tokugawa Art Museum specifically, yes — it links them directly with a one-day pass and small attraction discounts. For anything else, the regular subway is usually faster and covers more ground." },
          { q: 'How do I get from Chubu Centrair Airport into the city?', a: "The Meitetsu Airport Line runs directly from the airport to Nagoya Station in about 30-40 minutes on the fastest services, making it one of the more convenient airport-to-city-center connections in Japan." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Do I need a car in Nagoya?", "acceptedAnswer": {"@type": "Answer", "text": "No — the subway and Meitetsu/JR trains cover the city and its nearest day trips (Inuyama, Tokoname) comfortably. The exception is the mountain routes further out (Shirakawa-go, Kamikochi, the Nakasendo trail), where a guided tour with a private vehicle is genuinely more practical than public transport."}}, {"@type": "Question", "name": "Is the Me-guru bus worth it over the subway?", "acceptedAnswer": {"@type": "Answer", "text": "If your day is built around the castle, Atsuta Shrine and the Tokugawa Art Museum specifically, yes — it links them directly with a one-day pass and small attraction discounts. For anything else, the regular subway is usually faster and covers more ground."}}, {"@type": "Question", "name": "How do I get from Chubu Centrair Airport into the city?", "acceptedAnswer": {"@type": "Answer", "text": "The Meitetsu Airport Line runs directly from the airport to Nagoya Station in about 30-40 minutes on the fastest services, making it one of the more convenient airport-to-city-center connections in Japan."}}]}]},
        heroImage: TOUR_CARD_GUJO.image,
      };

    case 'nagoya-food-guide':
      return {
        title: "Nagoya Food Guide: Hitsumabushi, Tebasaki and Miso Katsu Explained",
        seoTitle: 'Nagoya Food Guide',
        description: "Why Nagoya's food scene is genuinely distinct from Kyoto or Osaka — hitsumabushi, tebasaki, miso katsu and where to actually try them.",
        fastFacts: [
          { icon: 'utensils', label: 'Signature dish', value: 'Hitsumabushi — grilled eel over rice, traditionally eaten three different ways' },
          { icon: 'flame', label: 'Wings', value: 'Tebasaki — twice-fried chicken wings, a Nagoya bar-food invention' },
          { icon: 'droplet', label: 'The sauce', value: 'Haccho miso — a dark, intensely savoury red miso used across Nagoya cuisine' },
          { icon: 'coffee', label: 'Morning custom', value: "Nagoya's kissaten (cafes) serve free toast/egg with morning coffee — a distinct local tradition" },
        ],
        sections: [
          {
            title: 'Nagoya-meshi: A Food Identity Distinct From Kyoto and Osaka',
            icon: 'utensils',
            content: "Nagoya's food culture, collectively nicknamed Nagoya-meshi, runs on a different flavour base than the delicate dashi of Kyoto or the punchy street food of Osaka: haccho miso, a dark, intensely savoury red soybean paste fermented for at least two years, shows up across the city's signature dishes and gives Nagoya cuisine a heavier, more robust character. It's easy to miss Nagoya-meshi entirely if you're passing through on the Shinkansen without stopping, but the city treats its food identity as seriously as its castle.",
            tourCard: TOUR_CARD_FOOD,
          },
          {
            title: 'Hitsumabushi: Grilled Eel, Eaten Three Ways',
            icon: 'flame',
            content: "Hitsumabushi is Nagoya's best-known specialty: grilled unagi (freshwater eel) served over rice in a wooden tub, but eaten in a specific, deliberate sequence rather than all at once. The first quarter is eaten plain, to appreciate the eel and rice on their own; the second is topped with condiments like nori, wasabi and scallions; the third is doused in dashi broth to turn it into a light ochazuke; and the fourth is eaten however you preferred the first three. The ritual turns a single dish into three or four distinct eating experiences, and it's genuinely part of the appeal, not a gimmick.",
            tourCard: TOUR_CARD_FOOD,
          },
          {
            title: 'Tebasaki, Miso Katsu and the Nagoya Bar Snack Tradition',
            icon: 'beer',
            content: "Tebasaki — twice-fried chicken wings finished in a sweet-savoury glaze and dusted with sesame and pepper — were invented in Nagoya as a bar snack and have since spread across Japan, but the originals here are still considered the standard. Miso katsu applies the same haccho miso logic to tonkatsu: a breaded, deep-fried pork cutlet finished with a dark, sweet-savoury miso sauce instead of the usual Worcestershire-style tonkatsu sauce found elsewhere in Japan. Both are best tried in Nagoya's izakaya and casual eateries around Sakae and the station area rather than at tourist-facing restaurants, where the versions tend to be milder than the local original.\n\nNagoya has an unusually strong set of cooking classes for a city this size: [bento with Hatcho miso](/japan/nagoya/nagoya-bento-making-hatcho-miso-soy-sauce-tasting), [udon and gyoza](/japan/nagoya/nagoya-udon-and-gyoza-cooking-class), [takoyaki](/japan/nagoya/nagoya-takoyaki-cooking-class), [ramen in a working shop](/japan/nagoya/nagoya-ramen-making-class-at-a-working-shop) and [Aichi wagashi with matcha](/japan/nagoya/nagoya-aichi-wagashi-and-matcha-workshop).",
            tourCard: TOUR_CARD_INUYAMA,
          },
        ],
        faqs: [
          { q: 'Is Nagoya food spicier or heavier than Kyoto/Osaka food?', a: "Heavier and more savoury rather than spicier — the defining flavour is haccho miso, a dark, fermented red miso used across Nagoya-meshi dishes, which gives everything from katsu sauce to soup a deeper, more intense base than Kyoto's lighter dashi-driven cuisine or Osaka's sauce-forward street food." },
          { q: "What's the proper way to eat hitsumabushi?", a: "Traditionally in three or four stages: first plain, to taste the eel and rice on their own; then with condiments like nori and wasabi; then with dashi broth poured over to make an ochazuke; and the last portion however you liked the previous three best. It's meant to be a deliberate ritual, not eaten all in one go." },
          { q: 'Where did tebasaki chicken wings actually come from?', a: "They're a genuine Nagoya invention — twice-fried wings finished in a sweet-savoury glaze, originally created as an izakaya bar snack. They've since spread across Japan, but Nagoya's originals are still considered the reference version." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is Nagoya food spicier or heavier than Kyoto/Osaka food?", "acceptedAnswer": {"@type": "Answer", "text": "Heavier and more savoury rather than spicier — the defining flavour is haccho miso, a dark, fermented red miso used across Nagoya-meshi dishes, which gives everything from katsu sauce to soup a deeper, more intense base than Kyoto's lighter dashi-driven cuisine or Osaka's sauce-forward street food."}}, {"@type": "Question", "name": "What's the proper way to eat hitsumabushi?", "acceptedAnswer": {"@type": "Answer", "text": "Traditionally in three or four stages: first plain, to taste the eel and rice on their own; then with condiments like nori and wasabi; then with dashi broth poured over to make an ochazuke; and the last portion however you liked the previous three best. It's meant to be a deliberate ritual, not eaten all in one go."}}, {"@type": "Question", "name": "Where did tebasaki chicken wings actually come from?", "acceptedAnswer": {"@type": "Answer", "text": "They're a genuine Nagoya invention — twice-fried wings finished in a sweet-savoury glaze, originally created as an izakaya bar snack. They've since spread across Japan, but Nagoya's originals are still considered the reference version."}}]}]},
        heroImage: TOUR_CARD_FOOD.image,
      };

    case 'nagoya-day-trips':
      return {
        title: 'The Best Day Trips from Nagoya: Castles, Mountains and Pottery Towns',
        seoTitle: 'Best Day Trips from Nagoya',
        description: "Inuyama's original castle, the Nakasendo post towns, Tokoname pottery village, and the mountain routes to Shirakawa-go — honestly ranked.",
        fastFacts: [
          { icon: 'train', label: 'Closest', value: 'Inuyama Castle, ~30 min by Meitetsu train' },
          { icon: 'mountain', label: 'Furthest common trip', value: 'Shirakawa-go / Hida-Takayama, ~2-3 hours, best by guided tour' },
          { icon: 'droplet', label: 'Pottery town', value: 'Tokoname, near Chubu Centrair Airport' },
          { icon: 'leaf', label: 'Autumn pick', value: 'Korankei Gorge, Toyota City, ~1 hour' },
        ],
        sections: [
          {
            title: 'Inuyama Castle: The Closest Genuinely Great Day Trip',
            icon: 'landmark',
            content: "Inuyama Castle is one of only twelve castles in Japan with an original wooden keep still standing from the feudal era — unlike Nagoya's own concrete reconstruction, this one predates World War II entirely and is designated a National Treasure. It sits about 30 minutes from central Nagoya on the Meitetsu Inuyama Line, making it the easiest legitimate castle-focused day trip in the region, and the old town below the castle retains enough Edo-period character to justify a couple of extra hours of walking beyond the keep itself.",
            tourCard: TOUR_CARD_INUYAMA,
          },
          {
            title: 'Magome-juku and Tsumago-juku: Walking the Nakasendo',
            icon: 'route',
            content: "The Nakasendo was one of five official Edo-period routes connecting Edo (Tokyo) and Kyoto through the mountains, and its best-preserved stretch runs between the post towns of Magome-juku and Tsumago-juku — a roughly 8km hiking trail through forest that's become one of Japan's most popular short historic walks. Both towns have restored their Edo-period streetscapes without cars, and the trail between them (with luggage-forwarding services available) is genuinely walkable in a half-day for most fitness levels, making it a rare combination of real history and manageable hiking.",
            tourCard: TOUR_CARD_GUJO,
          },
          {
            title: "Tokoname: Nagoya's Pottery Town, Right by the Airport",
            icon: 'droplet',
            content: 'Tokoname is one of Japan\'s Six Ancient Kilns, a pottery tradition dating back roughly a thousand years, and its "Pottery Footpath" (Yakimono Sanpo-michi) winds through a hillside neighbourhood lined with kiln walls, ceramic pipe fences and maneki-neko (lucky cat) figures — Tokoname is also the country\'s largest producer of these ceramic cats. Its proximity to Chubu Centrair Airport makes it a genuinely practical stop on a departure day, not just a dedicated day trip.',
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: 'Further Out: Shirakawa-go, Hida-Takayama and Gujo',
            icon: 'mountain',
            content: "Shirakawa-go, a UNESCO World Heritage village of steep thatched-roof gassho-zukuri farmhouses built to shed heavy mountain snow, and the nearby preserved Edo-period merchant town of Hida-Takayama, are the standout mountain day trips from Nagoya — but at 2-3 hours each way with limited direct public transport, most visitors do these as a guided day tour with private transport rather than assembling local trains and buses themselves. Gujo, en route, adds a smaller castle town with its own clear mountain-stream water running through the streets.",
            tourCard: TOUR_CARD_GUJO,
          },
        ],
        faqs: [
          { q: "What's the single best day trip from Nagoya?", a: "For most first-time visitors, Inuyama Castle — it's the closest (about 30 minutes by train), has a genuine original wooden castle keep rather than a reconstruction, and pairs with a walkable old town, all doable independently without a guided tour." },
          { q: 'Can I do Shirakawa-go as a day trip from Nagoya?', a: "Yes, but it's a long day — 2-3 hours each way with limited direct public transport, so most visitors book a guided day tour with private transport rather than piecing it together themselves. It's usually combined with Hida-Takayama and/or Gujo on the same day." },
          { q: 'Is the Magome-juku to Tsumago-juku walk difficult?', a: "No — it's roughly 8km through forest and small hills, manageable for most fitness levels in about 3 hours at a relaxed pace, and luggage-forwarding services exist so you don't have to carry bags between the two towns." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What's the single best day trip from Nagoya?", "acceptedAnswer": {"@type": "Answer", "text": "For most first-time visitors, Inuyama Castle — it's the closest (about 30 minutes by train), has a genuine original wooden castle keep rather than a reconstruction, and pairs with a walkable old town, all doable independently without a guided tour."}}, {"@type": "Question", "name": "Can I do Shirakawa-go as a day trip from Nagoya?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, but it's a long day — 2-3 hours each way with limited direct public transport, so most visitors book a guided day tour with private transport rather than piecing it together themselves. It's usually combined with Hida-Takayama and/or Gujo on the same day."}}, {"@type": "Question", "name": "Is the Magome-juku to Tsumago-juku walk difficult?", "acceptedAnswer": {"@type": "Answer", "text": "No — it's roughly 8km through forest and small hills, manageable for most fitness levels in about 3 hours at a relaxed pace, and luggage-forwarding services exist so you don't have to carry bags between the two towns."}}]}]},
        heroImage: TOUR_CARD_INUYAMA.image,
      };

    case 'nagoya-2-day-itinerary':
      return {
        title: 'Nagoya in Two Days: A Realistic Hour-by-Hour Itinerary',
        seoTitle: 'Nagoya 2-Day Itinerary',
        description: 'A practical two-day Nagoya itinerary — castle and city on day one, a mountain or pottery day trip on day two.',
        fastFacts: [
          { icon: 'calendar', label: 'Day 1', value: 'Nagoya Castle, Osu shopping district, Sakae at night' },
          { icon: 'calendar', label: 'Day 2', value: 'One day trip — Inuyama, Tokoname, or a mountain route' },
          { icon: 'train', label: 'Getting around', value: 'Subway day pass on Day 1, train or guided tour on Day 2' },
        ],
        sections: [
          {
            title: 'Day 1: The City Itself',
            icon: 'calendar',
            content: "**Morning (9am-12pm):** Start at Nagoya Castle — give it 1.5-2 hours to cover the main keep, the reconstructed Honmaru Palace, and a walk around the grounds to the surviving original turrets. Arriving near opening avoids the worst of the midday crowds, especially in cherry blossom or autumn colour season.\n\n**Afternoon (12pm-4pm):** Head to Osu, Nagoya's atmospheric shopping and food district, built around the historic Osu Kannon temple — it's a good lunch stop and a genuinely interesting mix of old shotengai arcades, electronics shops and vintage clothing. If museums interest you more than shopping, the Tokugawa Art Museum (Owari-Tokugawa family treasures) or the Toyota Commemorative Museum of Industry and Technology are both worth the detour instead.\n\n**Evening (5pm onward):** Sakae is Nagoya's main nightlife and dining district — this is where to try tebasaki and miso katsu properly, in an izakaya rather than a tourist restaurant. The Nagoya TV Tower and Sky Promenade give a good elevated view over the city if you want a proper evening finish.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: 'Day 2: Pick One Day Trip',
            icon: 'map',
            content: "**Closest option — Inuyama (half day):** Take the Meitetsu Inuyama Line (~30 min) to see one of Japan's twelve original wooden castle keeps, then walk the old town below it. Doable independently, back in Nagoya by early afternoon if you want to combine it with something else.\n\n**Craft option — Tokoname (half day):** A similar train distance, built around the Pottery Footpath's kiln walls and maneki-neko figures — a good choice if you're departing from Chubu Centrair Airport that evening, since it's right on the way.\n\n**Mountain option — full day:** Gujo, Hida-Takayama and Shirakawa-go, or the Magome-juku to Tsumago-juku Nakasendo walk, both work as full-day trips but are genuinely better done as a guided tour given the limited direct public transport — book this the night before if you want it locked in for your second day.",
            tourCard: TOUR_CARD_GUJO,
          },
        ],
        faqs: [
          { q: 'Is two days enough for Nagoya?', a: "Two days covers the city itself comfortably plus one meaningful day trip. If mountain routes like Shirakawa-go are the priority, consider a third day, since those are full-day commitments on their own." },
          { q: 'Should I book Day 2 in advance?', a: "If you're doing a guided tour to the mountains (Shirakawa-go, Hida-Takayama, the Nakasendo trail), yes — book at least the night before, since these run on fixed group departure times. Inuyama and Tokoname are flexible, walk-in options via regular trains." },
          { q: 'What should I skip if I only have one day, not two?', a: "Skip the day trip and focus entirely on Nagoya Castle, Osu, and Sakae — that's a complete, unrushed day covering the city's essentials without a long train or tour commitment eating into your time." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is two days enough for Nagoya?", "acceptedAnswer": {"@type": "Answer", "text": "Two days covers the city itself comfortably plus one meaningful day trip. If mountain routes like Shirakawa-go are the priority, consider a third day, since those are full-day commitments on their own."}}, {"@type": "Question", "name": "Should I book Day 2 in advance?", "acceptedAnswer": {"@type": "Answer", "text": "If you're doing a guided tour to the mountains (Shirakawa-go, Hida-Takayama, the Nakasendo trail), yes — book at least the night before, since these run on fixed group departure times. Inuyama and Tokoname are flexible, walk-in options via regular trains."}}, {"@type": "Question", "name": "What should I skip if I only have one day, not two?", "acceptedAnswer": {"@type": "Answer", "text": "Skip the day trip and focus entirely on Nagoya Castle, Osu, and Sakae — that's a complete, unrushed day covering the city's essentials without a long train or tour commitment eating into your time."}}]}]},
        heroImage: TOUR_CARD_CASTLE.image,
      };

    case "ghibli-park-guide":
      return {
        title: "Ghibli Park: How the Tickets Actually Work, and What It Is Not",
        seoTitle: "Ghibli Park Guide",
        description: "Tickets go on sale on the 10th, two months ahead, first-come-first-served — not a lottery. What Ghibli Park is, what it is not, and how to get in from overseas.",
        fastFacts: [
          { icon: "map-pin", label: "Where", value: "Aichi Expo Memorial Park, Nagakute — about 40 minutes from central Nagoya" },
          { icon: "ticket", label: "Tickets released", value: "The 10th of each month, 2pm Japan time, for two months ahead" },
          { icon: "users", label: "Sale type", value: "First-come, first-served queue — not a lottery, except the summer break" },
          { icon: "alert-triangle", label: "Important", value: "No rides. It is a walk-through world, not a theme park" },
        ],
        sections: [
          {
            title: "The Ticket Rule Almost Everyone Gets Wrong",
            icon: "ticket",
            content: "The single most common piece of bad advice about Ghibli Park is that tickets are a lottery. They are not, for most of the year.\n\nEach month's tickets are released **on the 10th of the month, at 2:00pm Japan time, for the month two months ahead**. So November's tickets go on sale on 10 September. It is a first-come, first-served queue — you join a virtual waiting room and you either get through or you do not.\n\nThe exception is the Japanese summer break, roughly July and August, when an advance lottery is added because demand is extreme. Outside that window, it is purely a matter of being online and ready at the right minute.\n\nFrom overseas you buy through **Lawson Ticket** or **Klook**. Make the account days before, not on the day — creating one while a queue is moving is how people miss out. Set an alarm for 2:00pm JST and convert it to your own timezone properly; being ten minutes late is usually the difference between going and not going.",
            tourCard: TOUR_CARD_TOYOTA,
          },
          {
            title: "It Is Not a Theme Park, and That Trips People Up",
            icon: "alert-triangle",
            content: "Ghibli Park has **no rides**. There is no rollercoaster, no log flume, no parade. It is a set of built environments dropped into an existing park, designed to be walked through and looked at.\n\nWhat you get instead is craftsmanship: rooms recreated from the films at full scale, with the objects on the desks and the food on the tables built as real props. The **Grand Warehouse** is the indoor centrepiece and the one with a timed entry slot. **Dondoko Forest** holds Satsuki and Mei's house from *My Neighbour Totoro*, built as a working 1950s Japanese home. **Valley of Witches** covers *Kiki's Delivery Service* and *Howl's Moving Castle*. **Hill of Youth** and **Mononoke Village** complete the set.\n\nIf you arrive expecting Disneyland with Totoro, you will be disappointed within an hour. If you arrive expecting to walk slowly through the inside of the films, it is one of the most detailed things of its kind anywhere. Manage the expectation of anyone you bring, especially children who have been promised a 'theme park'.",
            tourCard: TOUR_CARD_NIGHT,
          },
          {
            title: "Getting There from Nagoya",
            icon: "train",
            content: "Ghibli Park sits inside **Aichi Expo Memorial Park** in Nagakute, east of the city, on the site of the 2005 World Expo.\n\nFrom Nagoya Station take the subway Higashiyama Line east to Fujigaoka, then change to the **Linimo** — a short magnetic-levitation line, itself a small novelty — to **Ai-Chikyuhaku-Kinen-Koen** station. The park entrance is right there. Allow roughly 40 minutes door to door, more at peak times.\n\nThe park areas are spread across a large site with real distances between them. Walking between the furthest points takes time, and the Grand Warehouse timed slot is not flexible, so plan the order rather than wandering. Comfortable shoes matter more here than at most attractions.",
            tourCard: TOUR_CARD_RAIL,
          },
          {
            title: "If You Could Not Get Tickets",
            icon: "lightbulb",
            content: "Sellouts are normal, and a failed ticket grab does not have to sink the day. **Aichi Expo Memorial Park itself is free and open**, and it is a genuinely large, pleasant park with a public pool, ice rink and cycling paths — you can go, see the exteriors and the setting, and not pay anything.\n\nMore usefully, Nagoya's own attractions are underrated precisely because visitors treat the city as a Ghibli transit stop. The **Toyota Commemorative Museum of Industry and Technology**, **Atsuta Shrine** and the SCMaglev and Railway Park all sit within the city and none require months of planning.\n\nAnd if the trip is specifically about Studio Ghibli, the **Ghibli Museum in Mitaka**, Tokyo, is a separate institution with its own separate ticketing — smaller, older, and a completely different experience. People conflate the two constantly. They are not the same place and one ticket does not cover the other.",
            tourCard: TOUR_CARD_CASTLE,
          },
        ],
        faqs: [
          { q: "Are Ghibli Park tickets a lottery?", a: "Not usually. Tickets go on sale on the 10th of each month at 2pm Japan time, for the month two months ahead, on a first-come first-served basis through Lawson Ticket or Klook. A lottery is added only for the Japanese summer break in July and August." },
          { q: "Does Ghibli Park have rides?", a: "No. It is a walk-through park of recreated sets and buildings from the films, not a ride-based theme park. Expect detailed environments to explore rather than attractions to queue for." },
          { q: "How do I get to Ghibli Park from Nagoya?", a: "Subway Higashiyama Line to Fujigaoka, then the Linimo maglev line to Ai-Chikyuhaku-Kinen-Koen station, which is at the park entrance. About 40 minutes in total from Nagoya Station." },
          { q: "Is Ghibli Park the same as the Ghibli Museum?", a: "No. The Ghibli Museum is in Mitaka, Tokyo, and is a separate, smaller institution with its own ticketing. Ghibli Park is in Nagakute near Nagoya. A ticket for one does not admit you to the other." },
          { q: "What are the five areas of Ghibli Park?", a: "Ghibli's Grand Warehouse, Hill of Youth, Dondoko Forest, Mononoke Village and Valley of Witches. The Grand Warehouse is indoors and requires a timed entry slot." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Are Ghibli Park tickets a lottery?", acceptedAnswer: { "@type": "Answer", text: "Not usually. Tickets go on sale on the 10th of each month at 2pm Japan time, for the month two months ahead, on a first-come first-served basis through Lawson Ticket or Klook. A lottery is added only for the Japanese summer break in July and August." } },
            { "@type": "Question", name: "Does Ghibli Park have rides?", acceptedAnswer: { "@type": "Answer", text: "No. It is a walk-through park of recreated sets and buildings from the films, not a ride-based theme park. Expect detailed environments to explore rather than attractions to queue for." } },
            { "@type": "Question", name: "How do I get to Ghibli Park from Nagoya?", acceptedAnswer: { "@type": "Answer", text: "Subway Higashiyama Line to Fujigaoka, then the Linimo maglev line to Ai-Chikyuhaku-Kinen-Koen station, which is at the park entrance. About 40 minutes in total from Nagoya Station." } },
            { "@type": "Question", name: "Is Ghibli Park the same as the Ghibli Museum?", acceptedAnswer: { "@type": "Answer", text: "No. The Ghibli Museum is in Mitaka, Tokyo, and is a separate, smaller institution with its own ticketing. Ghibli Park is in Nagakute near Nagoya. A ticket for one does not admit you to the other." } },
            { "@type": "Question", name: "What are the five areas of Ghibli Park?", acceptedAnswer: { "@type": "Answer", text: "Ghibli's Grand Warehouse, Hill of Youth, Dondoko Forest, Mononoke Village and Valley of Witches. The Grand Warehouse is indoors and requires a timed entry slot." } },
          ],
        },
        heroImage: TOUR_CARD_TOYOTA.image,
      };

    case "best-nagoya-castle-tour-nagoya":
      return {
        title: "Which Is the Best Nagoya Castle Tour?",
        seoTitle: "Best Nagoya Castle Tour 2026: Honest Comparison",
        description: "A standard castle and samurai heritage walk, a budget local-flavor version, a kimono-rental combo, or a Tokugawa Garden pairing: an honest comparison of Nagoya Castle tours.",
        heroImage: TOUR_CARD_CASTLE.image,
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Nagoya Castle tour is a standard castle and samurai heritage walking tour, since it covers the grounds, the reconstructed Honmaru Palace, and the surviving original turrets with a guide who can explain the history, including that the main keep itself has been closed to visitors since 2018.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: "Cheapest: with Local Flavor and Samurai Tales",
            content: "A shorter, lower-priced version that pairs the castle grounds with local food stops and samurai history, good for travelers who want the essentials without the longer private format.",
            tourCard: { slug: "2-5-hour-nagoya-tour-castle-and-local-flavor-samurai-tales-by-local-operator", title: "2.5-Hour Nagoya Tour: Castle and Local Flavor Samurai Tales", description: "A budget castle tour combining samurai history with local food stops.", price: "From $67", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/2-5-hour-nagoya-tour-castle-and-local-flavor-samurai-tales-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want it with kimono rental",
            content: "This version includes dressing in a kimono in Sakae before being guided through the castle grounds, worth it for travelers who want the photos and the novelty of exploring in traditional dress.",
            tourCard: { slug: "nagoya-kimono-rental-and-castle-city-tour", title: "Kimono in Nagoya: Dressed in Sakae, Guided Through the Castle", description: "A kimono rental experience combined with a guided castle tour.", price: "From $87", duration: "4.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788734470/asiabylocals/tours/nagoya-kimono-rental-and-castle-city-tour/img0.jpg" },
          },
          {
            title: "If you want Tokugawa Garden added",
            content: "This version pairs the castle with Tokugawa Garden, a traditional Japanese garden tied to the same Owari-Tokugawa family that built the castle, worth it for travelers who want a quieter, greener contrast to the castle grounds.",
            tourCard: { slug: "tokugawa-garden-and-castle-samurai-heritage-tour", title: "Tokugawa Garden and Castle Samurai Heritage Tour", description: "A tour combining Tokugawa Garden with Nagoya Castle and samurai heritage.", price: "From $91", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tokugawa-garden-and-castle-samurai-heritage-tour/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "The main keep has been closed to visitors since May 2018 and is being rebuilt in wood, with completion targeted around 2032, so don't plan around climbing the tower itself. The Honmaru Palace beside it, reconstructed with traditional methods and opened in 2018, is open now and arguably the better building to see." },
        ],
        faqs: [
          { q: "What is the best Nagoya Castle tour?", a: "A standard castle and samurai heritage walking tour suits most visitors; add kimono rental or Tokugawa Garden depending on what interests you." },
          { q: "Can I go inside Nagoya Castle's main keep?", a: "No, the main keep has been closed to visitors since May 2018 for seismic reasons and is being rebuilt in wood, targeted for completion around 2032." },
          { q: "What can I still see at Nagoya Castle?", a: "The grounds, gardens, moats, surviving original turrets and gates, and the reconstructed Honmaru Palace are all open." },
        ],
      };

    case "nagoya-castle-keep-closure":
      return {
        title: "Nagoya Castle: The Keep Is Closed — Here Is What You Can Still See",
        seoTitle: "Nagoya Castle Keep Closure",
        description: "The main keep has been shut since 2018 and will be for years. The Honmaru Palace beside it is open, brand new, and arguably the better building.",
        fastFacts: [
          { icon: "alert-triangle", label: "Main keep", value: "Closed to visitors since May 2018 on seismic and ageing grounds" },
          { icon: "hammer", label: "Being rebuilt", value: "In wood, as originally built; completion targeted around 2032" },
          { icon: "door-open", label: "Open instead", value: "Honmaru Palace, reconstructed with traditional methods, opened 2018" },
          { icon: "landmark", label: "Grounds", value: "Open — gardens, walls, moats and the palace are all accessible" },
        ],
        sections: [
          {
            title: "The Keep You See in Photos, You Cannot Go Into",
            icon: "alert-triangle",
            content: "Nagoya Castle's main keep — the big green-roofed tower with the golden *shachihoko* fish on the ridge — **closed to the public in May 2018** and has not reopened. It is structurally aged and does not meet modern seismic standards.\n\nThere is a second thing worth knowing: the tower standing there now is not the original. The castle burned in 1945 and the keep was rebuilt in 1959 in ferro-concrete, in the postwar style of a lot of Japanese castle reconstructions. What is happening now is a second reconstruction — this time in **wood**, using traditional methods, with completion targeted around 2032.\n\nSo if your mental image of visiting Nagoya Castle is climbing the tower for the view, adjust it. You can walk the grounds, photograph the keep from outside, and see it from every angle. You cannot go in, and you will not be able to for years.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: "The Palace Is the Reason to Come Now",
            icon: "door-open",
            content: "The **Honmaru Palace** is the answer, and it is a better building than the concrete keep ever was.\n\nIt was the residence and audience hall of the Owari branch of the Tokugawa family, destroyed in 1945, and rebuilt over roughly a decade using **only traditional materials and methods**, following detailed prewar plans, photographs and surveys that had survived. It opened fully in 2018 — the same year the keep closed.\n\nWhat you walk through is hinoki cypress, gold-leaf sliding screens repainted from the originals, and rooms arranged by rank so that the further in you are admitted, the more elaborate the decoration. It is loud, gold and startlingly bright, which is what these interiors actually looked like before four centuries of soot.\n\nBecause it is new, everything is crisp. Because it is a faithful reconstruction, it is not a museum display — it is the building. That combination is rare and it is why the castle is still very much worth the ticket despite the closed keep.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: "If You Want an Original Keep, Go to Inuyama",
            icon: "landmark",
            content: "Only twelve castle keeps in Japan survive from the feudal era without having been destroyed and rebuilt. Nagoya's is not one of them. **Inuyama Castle**, about 40 minutes north of Nagoya, is.\n\nIt is small, steep and wooden, with worn stairs you climb in socks and a top-floor balcony over the Kiso River. It is a National Treasure and it is what a castle keep is actually like — cramped, dark, and built for defence rather than display. Standing in it after seeing Nagoya's concrete tower from the outside is a useful contrast.\n\nInuyama pairs naturally with the Nakasendo post towns further north, which is how most day trips out of Nagoya are structured. If castles are the reason you came to this region, do Nagoya's palace and Inuyama's keep, in that order.",
            tourCard: TOUR_CARD_INUYAMA,
          },
          {
            title: "What Else Is on the Grounds",
            icon: "trees",
            content: "The site is large and the ticket covers all of it. The **Ninomaru Garden** is a formal Edo-period garden in the second bailey, quiet and mostly ignored by visitors heading straight for the keep. The stone walls and moats are original in large stretches and worth walking the perimeter for.\n\n**Kinshachi Yokocho**, a food street beside the east and west gates, does Nagoya's specialities — *miso katsu*, *hitsumabushi* grilled eel, *tebasaki* wings — in a compact row. It is aimed at visitors but the food is genuinely local rather than generic.\n\nAllow about two hours for the palace, garden and grounds. Cherry blossom in early April and autumn colour in late November are the two windows when the grounds themselves become the attraction.",
            tourCard: TOUR_CARD_SUSHI,
          },
        ],
        faqs: [
          { q: "Can you go inside Nagoya Castle?", a: "Not the main keep — it has been closed to the public since May 2018 for ageing and seismic reasons, and is being rebuilt in wood with completion targeted around 2032. The Honmaru Palace next to it is open, as are the grounds and gardens." },
          { q: "Is Nagoya Castle still worth visiting with the keep closed?", a: "Yes, for the Honmaru Palace. It was rebuilt using only traditional materials and methods from surviving prewar plans and opened in 2018 — gold-leaf screens, hinoki cypress and rooms graded by rank. The grounds, moats and Ninomaru Garden are also open." },
          { q: "Why is Nagoya Castle's keep being rebuilt in wood?", a: "The tower standing today is a 1959 ferro-concrete reconstruction of the original, which burned in 1945. It closed in 2018 as ageing and seismically unsound, and the decision was taken to rebuild it in wood using traditional methods rather than repair the concrete." },
          { q: "Where can I see an original Japanese castle keep near Nagoya?", a: "Inuyama Castle, about 40 minutes north. It is one of only twelve keeps in Japan surviving from the feudal era and is designated a National Treasure." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Can you go inside Nagoya Castle?", acceptedAnswer: { "@type": "Answer", text: "Not the main keep — it has been closed to the public since May 2018 for ageing and seismic reasons, and is being rebuilt in wood with completion targeted around 2032. The Honmaru Palace next to it is open, as are the grounds and gardens." } },
            { "@type": "Question", name: "Is Nagoya Castle still worth visiting with the keep closed?", acceptedAnswer: { "@type": "Answer", text: "Yes, for the Honmaru Palace. It was rebuilt using only traditional materials and methods from surviving prewar plans and opened in 2018 — gold-leaf screens, hinoki cypress and rooms graded by rank. The grounds, moats and Ninomaru Garden are also open." } },
            { "@type": "Question", name: "Why is Nagoya Castle's keep being rebuilt in wood?", acceptedAnswer: { "@type": "Answer", text: "The tower standing today is a 1959 ferro-concrete reconstruction of the original, which burned in 1945. It closed in 2018 as ageing and seismically unsound, and the decision was taken to rebuild it in wood using traditional methods rather than repair the concrete." } },
            { "@type": "Question", name: "Where can I see an original Japanese castle keep near Nagoya?", acceptedAnswer: { "@type": "Answer", text: "Inuyama Castle, about 40 minutes north. It is one of only twelve keeps in Japan surviving from the feudal era and is designated a National Treasure." } },
          ],
        },
        heroImage: TOUR_CARD_CASTLE.image,
      };

    case "atsuta-shrine-guide":
      return {
        title: "Atsuta Shrine: The Sword You Will Never See",
        seoTitle: "Atsuta Shrine Guide",
        description: "Atsuta holds one of the three Imperial Regalia of Japan, and it is never displayed to anyone. What you can actually see at Nagoya's oldest and most important shrine.",
        fastFacts: [
          { icon: "landmark", label: "Founded", value: "Traditionally around 1,900 years ago — among Japan's oldest shrines" },
          { icon: "sword", label: "Enshrined here", value: "Kusanagi-no-Tsurugi, one of the three Imperial Regalia" },
          { icon: "eye-off", label: "On display", value: "Never. The sword is not shown to the public, or to almost anyone" },
          { icon: "trees", label: "Grounds", value: "About 190,000 m² of forest inside the city; free to enter" },
        ],
        sections: [
          {
            title: "The Most Important Object in Nagoya Is Invisible",
            icon: "eye-off",
            content: "Atsuta Jingu enshrines the **Kusanagi-no-Tsurugi**, the Grass-Cutting Sword — one of the three Imperial Regalia of Japan, alongside the mirror at Ise and the jewel in Tokyo.\n\nIt is not on display. It has never been a museum object, and it is not shown to the public, to visitors, or in practice to almost anyone at all. Even the emperor is not held to view it directly. Descriptions of it that circulate come from a handful of disputed historical accounts.\n\nThis is worth understanding before you go, because it defines the visit. You are not going to see the sword. You are going to a working shrine whose significance is entirely a matter of what is understood to be inside a building you cannot enter. If you need an object to look at, the **Treasure Hall** on the grounds displays swords, masks and documents from the shrine's collection, and is the closest thing to a physical payoff.",
            tourCard: TOUR_CARD_TOYOTA,
          },
          {
            title: "What You Actually Experience",
            icon: "trees",
            content: "What Atsuta gives you is space and trees. The grounds run to roughly 190,000 square metres of forest in the middle of a large industrial city, and the approach — a long gravel path under camphor trees, some of them said to be a thousand years old — is the point.\n\nIt is not visually spectacular in the way Kyoto's famous shrines are. There is no vermilion tunnel, no photogenic gate over water. The buildings are in the plain **Shinmei-zukuri** style, unpainted cypress with a thatched roof, the same architectural language as Ise. Restraint is the aesthetic.\n\nThat plainness is why it is quiet. Atsuta receives millions of visitors a year, overwhelmingly Japanese, and outside New Year it absorbs them easily. On an ordinary weekday morning you can walk the main approach nearly alone, ten minutes from a subway station in Japan's fourth-largest city.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: "Eat the Kishimen on the Grounds",
            icon: "utensils",
            content: "Inside the shrine precinct is **Miyakishimen**, an open-sided restaurant serving *kishimen* — Nagoya's flat, wide wheat noodle — under the trees.\n\nIt is the local speciality and this is the canonical place to eat it: broth, flat noodles, a scatter of dried bonito, spring onion and fried tofu, eaten at wooden tables with the forest around you. There is usually a queue at lunch and it moves.\n\nKishimen is one of the reasons Nagoya's food is worth taking seriously rather than treating as a stopover. The city has a genuinely distinct regional cuisine — red *hatcho* miso in everything, *miso katsu*, *tebasaki* wings, *hitsumabushi* eel served three ways in one bowl — and none of it tastes like Tokyo or Osaka.",
            tourCard: TOUR_CARD_SUSHI,
          },
          {
            title: "Getting There, and What to Pair It With",
            icon: "train",
            content: "Atsuta is south of the city centre, a few minutes' walk from **Jingu-mae** on the Meitetsu line or **Jingu-nishi** on the Meijo subway line. From Nagoya Station it is about fifteen minutes.\n\nIt pairs naturally with the **SCMaglev and Railway Park** further south near the port, or with Osu, the covered shopping district, on the way back in. A common half-day is Atsuta in the morning while it is quiet, kishimen for lunch on the grounds, then Osu or the port in the afternoon.\n\nOne timing note: the shrine's biggest day by a wide margin is *hatsumode*, the first shrine visit of the New Year, when attendance runs into the millions across the first few days of January. If you are in Nagoya then, going is a genuine cultural experience — but it is a crowd event, not a quiet walk under trees.",
            tourCard: TOUR_CARD_RAIL,
          },
        ],
        faqs: [
          { q: "Can you see the sword at Atsuta Shrine?", a: "No. Kusanagi-no-Tsurugi, one of the three Imperial Regalia, is enshrined at Atsuta but is never displayed — not to the public and in practice not to anyone. The Treasure Hall on the grounds shows other swords and artefacts from the shrine's collection." },
          { q: "Is Atsuta Shrine worth visiting?", a: "Yes, if you want a working shrine with genuine significance rather than a photogenic one. The draw is 190,000 m² of ancient forest in the middle of Nagoya, plain Ise-style architecture, and how quiet it stays despite millions of annual visitors." },
          { q: "What should I eat at Atsuta Shrine?", a: "Kishimen — Nagoya's flat wheat noodle — at Miyakishimen, the open-sided restaurant inside the shrine grounds. It is the local speciality and the canonical place to try it." },
          { q: "How do I get to Atsuta Shrine?", a: "Jingu-mae station on the Meitetsu line, or Jingu-nishi on the Meijo subway line — both a few minutes' walk. About fifteen minutes from Nagoya Station." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Can you see the sword at Atsuta Shrine?", acceptedAnswer: { "@type": "Answer", text: "No. Kusanagi-no-Tsurugi, one of the three Imperial Regalia, is enshrined at Atsuta but is never displayed — not to the public and in practice not to anyone. The Treasure Hall on the grounds shows other swords and artefacts from the shrine's collection." } },
            { "@type": "Question", name: "Is Atsuta Shrine worth visiting?", acceptedAnswer: { "@type": "Answer", text: "Yes, if you want a working shrine with genuine significance rather than a photogenic one. The draw is 190,000 m² of ancient forest in the middle of Nagoya, plain Ise-style architecture, and how quiet it stays despite millions of annual visitors." } },
            { "@type": "Question", name: "What should I eat at Atsuta Shrine?", acceptedAnswer: { "@type": "Answer", text: "Kishimen — Nagoya's flat wheat noodle — at Miyakishimen, the open-sided restaurant inside the shrine grounds. It is the local speciality and the canonical place to try it." } },
            { "@type": "Question", name: "How do I get to Atsuta Shrine?", acceptedAnswer: { "@type": "Answer", text: "Jingu-mae station on the Meitetsu line, or Jingu-nishi on the Meijo subway line — both a few minutes' walk. About fifteen minutes from Nagoya Station." } },
          ],
        },
        heroImage: TOUR_CARD_TOYOTA.image,
      };

    case "toyota-museums-guide":
      return {
        title: "The Three Toyota Attractions Near Nagoya, and Which One to Pick",
        seoTitle: "Toyota Museums Nagoya Guide",
        description: "There are three different Toyota sites around Nagoya and people book the wrong one constantly. What each is, where it is, and which one you actually want.",
        fastFacts: [
          { icon: "factory", label: "In the city", value: "Toyota Commemorative Museum of Industry and Technology — looms and cars" },
          { icon: "car", label: "At head office", value: "Toyota Kaikan Museum, Toyota City — current models, plus the plant tour" },
          { icon: "calendar", label: "Plant tour", value: "Advance booking essential; runs on weekdays and pauses for shutdowns" },
          { icon: "landmark", label: "Out of town", value: "Toyota Automobile Museum, Nagakute — global motoring history, not just Toyota" },
        ],
        sections: [
          {
            title: "Three Different Places, Very Similar Names",
            icon: "alert-triangle",
            content: "This is the single most common Nagoya planning mistake, and it costs people a day.\n\n**Toyota Commemorative Museum of Industry and Technology** is in Nagoya city itself, in the original Toyoda brick weaving mill. It covers how a loom company became a car company.\n\n**Toyota Kaikan Museum** is at the company's head office in Toyota City, about an hour away. It shows current and near-future models, and it is the departure point for the **factory tour**.\n\n**Toyota Automobile Museum** is in Nagakute, near Ghibli Park, and is a general history of the automobile worldwide — Fords, Mercedes, Citroëns — not a Toyota showroom.\n\nThey are three separate sites with three separate purposes. Booking a hotel near one because you meant another is an easy and annoying error.",
            tourCard: TOUR_CARD_TOYOTA,
          },
          {
            title: "The One in the City Is the Best of Them",
            icon: "factory",
            content: "If you only do one, do the **Commemorative Museum of Industry and Technology**, and the reason is the looms.\n\nToyota did not begin as a car maker. Sakichi Toyoda invented automatic looms, and the textile machinery pavilion runs those machines — actual working nineteenth and twentieth-century looms, operated in front of you, getting progressively more automated as you walk the room. It is loud, mechanical and genuinely gripping in a way a car showroom is not.\n\nThe automobile pavilion then picks up the same thread: how the metalworking and precision the loom business demanded became the basis for building cars. It is a museum about *how a company changes what it makes*, which is a far more interesting subject than the cars themselves.\n\nIt is inside Nagoya, reachable on the Meitetsu line in minutes, and takes two to three hours.",
            tourCard: TOUR_CARD_TOYOTA,
          },
          {
            title: "The Factory Tour Needs Planning",
            icon: "calendar",
            content: "The **plant tour** at Toyota City is the one people most want and most often miss, because it cannot be done on a whim.\n\nIt requires **advance reservation**, places are limited, it runs on weekdays only, and it pauses entirely during company shutdowns — New Year, Golden Week, the summer break — as well as for maintenance periods. English-supported sessions are fewer than Japanese ones.\n\nIf you want it, book it before you fix the rest of your Nagoya dates, then build around it. Treating it as a maybe on the day means not going. Check the official reservation page for the current window, since the rules and capacity have changed more than once.\n\nThe Kaikan Museum at the same site is walk-in and does not need a reservation, so a failed plant booking is not a wasted trip — but the assembly line is the actual draw.",
            tourCard: TOUR_CARD_RAIL,
          },
          {
            title: "Pairing It with the Rest of the Region",
            icon: "route",
            content: "The city museum slots into a normal Nagoya day: castle in the morning, Toyota museum after lunch, Atsuta or Osu in the evening. That is the efficient version and it is what most private day tours here are built around.\n\nThe **Automobile Museum in Nagakute** is the one to combine with **Ghibli Park**, since both sit in the same eastern suburb on the Linimo line. If you have a Ghibli ticket for a morning slot, the car museum is a sensible afternoon.\n\nFor anyone whose interest is industrial rather than automotive specifically, Nagoya has an unusually deep bench: the **SCMaglev and Railway Park** near the port has the record-holding maglev test vehicles, and the region's ceramics and aviation heritage are both museum-grade. This is a manufacturing city and its best attractions reflect that honestly.",
            tourCard: TOUR_CARD_TOKONAME,
          },
        ],
        faqs: [
          { q: "Which Toyota museum should I visit in Nagoya?", a: "The Toyota Commemorative Museum of Industry and Technology, inside Nagoya city. It runs original working looms and traces how a textile machinery company became a car maker — more interesting than a model showroom and much easier to reach than the head office." },
          { q: "How do I book the Toyota factory tour?", a: "Reserve in advance through Toyota's official site. It runs on weekdays only, has limited places, English sessions are fewer, and it pauses for New Year, Golden Week, the summer break and maintenance. Book it before fixing your other Nagoya dates." },
          { q: "What is the difference between the Toyota museums?", a: "Three sites: the Commemorative Museum of Industry and Technology in Nagoya city covers looms and the origins of the company; the Toyota Kaikan Museum at head office in Toyota City shows current models and hosts the plant tour; the Toyota Automobile Museum in Nagakute is a global history of the car, not Toyota-specific." },
          { q: "Can I combine a Toyota museum with Ghibli Park?", a: "Yes — the Toyota Automobile Museum in Nagakute is in the same eastern suburb as Ghibli Park, on the Linimo line, so the two pair naturally in one day." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Which Toyota museum should I visit in Nagoya?", acceptedAnswer: { "@type": "Answer", text: "The Toyota Commemorative Museum of Industry and Technology, inside Nagoya city. It runs original working looms and traces how a textile machinery company became a car maker — more interesting than a model showroom and much easier to reach than the head office." } },
            { "@type": "Question", name: "How do I book the Toyota factory tour?", acceptedAnswer: { "@type": "Answer", text: "Reserve in advance through Toyota's official site. It runs on weekdays only, has limited places, English sessions are fewer, and it pauses for New Year, Golden Week, the summer break and maintenance. Book it before fixing your other Nagoya dates." } },
            { "@type": "Question", name: "What is the difference between the Toyota museums?", acceptedAnswer: { "@type": "Answer", text: "Three sites: the Commemorative Museum of Industry and Technology in Nagoya city covers looms and the origins of the company; the Toyota Kaikan Museum at head office in Toyota City shows current models and hosts the plant tour; the Toyota Automobile Museum in Nagakute is a global history of the car, not Toyota-specific." } },
            { "@type": "Question", name: "Can I combine a Toyota museum with Ghibli Park?", acceptedAnswer: { "@type": "Answer", text: "Yes — the Toyota Automobile Museum in Nagakute is in the same eastern suburb as Ghibli Park, on the Linimo line, so the two pair naturally in one day." } },
          ],
        },
        heroImage: TOUR_CARD_TOYOTA.image,
      };

    case "nakasendo-magome-tsumago-guide":
      return {
        title: "Walking the Nakasendo: Magome to Tsumago from Nagoya",
        seoTitle: "Magome to Tsumago Nakasendo Guide",
        description: "The most accessible surviving stretch of Japan's Edo-era highway — an 8 km walk between two preserved post towns, done as a day trip from Nagoya.",
        fastFacts: [
          { icon: "footprints", label: "The walk", value: "About 8 km, Magome-juku to Tsumago-juku, roughly 2.5 to 3 hours" },
          { icon: "mountain", label: "Terrain", value: "Uphill from Magome to the Magome Pass, then downhill to Tsumago" },
          { icon: "landmark", label: "What it is", value: "Two preserved post towns on the Edo-era Nakasendo highway" },
          { icon: "train", label: "From Nagoya", value: "About 1.5 hours by train and bus to the Magome end" },
        ],
        sections: [
          {
            title: "What the Nakasendo Was",
            icon: "landmark",
            content: "In the Edo period two highways connected Kyoto and Edo. The Tokaido ran along the coast; the **Nakasendo** ran inland through the mountains. Along it were sixty-nine *shukuba* — post towns where travellers, merchants and daimyo processions rested, changed horses and slept.\n\nMost of the Nakasendo is now road. Two adjacent post towns in the Kiso Valley, **Magome-juku** and **Tsumago-juku**, were preserved instead — Tsumago in particular was the subject of a deliberate conservation campaign from the 1960s, when residents agreed not to sell, rent or destroy the buildings.\n\nThe result is a village where power lines are buried, vending machines are hidden behind wooden screens and cars are kept out during the day. It is not a reconstruction. These are the actual buildings, still lived in.",
            tourCard: TOUR_CARD_MAGOME,
          },
          {
            title: "The Walk Itself",
            icon: "footprints",
            content: "The trail between them is roughly **8 km and takes about two and a half to three hours** at a steady pace. It is a real walk but not a hard one — a stone-paved and forest path climbing from Magome to the Magome Pass, then descending through cedar and bamboo into Tsumago.\n\nDo it **Magome to Tsumago**, not the reverse. Magome sits higher on its own hillside but the pass is between them, and this direction puts the climb in the first hour when you are fresh and the long descent at the end. It also finishes in the better-preserved of the two towns, which is the right way round.\n\nAlong the way you pass waterfalls, a teahouse where a volunteer serves free tea, and **bear bells** mounted on posts that walkers ring as they pass. The bells are not decorative. Ring them.\n\nBoth towns run a **luggage forwarding service** between them in season — drop your bag in Magome in the morning, collect it in Tsumago in the afternoon. If you are walking with a suitcase in tow, use it.",
            tourCard: TOUR_CARD_MAGOME,
          },
          {
            title: "Doing It from Nagoya",
            icon: "train",
            content: "Nagoya is the natural base, better than Tokyo or Kyoto, and this is one of the strongest arguments for stopping in the city at all.\n\nThe standard route is a JR train up the Chuo Line to **Nakatsugawa**, then a local bus to Magome. Allow about an hour and a half. At the Tsumago end, a bus runs to **Nagiso** station to pick the line back up. Buses are infrequent — check the return times before you start walking, because missing the last one is the classic mistake here.\n\nThat timetable dependency is why a lot of people do this on an organised day trip instead: transport is handled, the timing is guaranteed, and you walk rather than watch a clock. Either works. Independently it is entirely doable, but it needs the bus times written down.",
            tourCard: TOUR_CARD_INUYAMA,
          },
          {
            title: "When to Go",
            icon: "calendar",
            content: "**Late October into November** is the best window. The Kiso Valley turns properly, the walking temperature is ideal, and the cedar forest sections are at their most atmospheric.\n\nSpring is the second choice — fresh green and manageable temperatures. **Summer** is humid and the forest holds the heat; it is doable but start early. **Winter** brings snow and ice on the pass; the towns are beautiful and very quiet, but the trail can be genuinely slippery and daylight is short.\n\nWhatever the season, start early. Both towns are day-trip destinations and both empty by late afternoon, which means the last hour of the walk and the first hour in Tsumago are often the quietest and best part of the day. Staying overnight in a Tsumago *minshuku* is the upgrade — the town after the buses leave is a different place entirely.",
            tourCard: TOUR_CARD_MAGOME,
          },
        ],
        faqs: [
          { q: "How long is the Magome to Tsumago walk?", a: "About 8 km, taking roughly two and a half to three hours at a steady pace. It climbs from Magome to the Magome Pass, then descends into Tsumago." },
          { q: "Should I walk Magome to Tsumago or the other way?", a: "Magome to Tsumago. The pass sits between them, so this direction puts the climb first while you are fresh and gives you a long descent at the end — and it finishes in Tsumago, the better-preserved of the two towns." },
          { q: "Can I do the Nakasendo walk as a day trip from Nagoya?", a: "Yes, and Nagoya is the best base for it. JR Chuo Line to Nakatsugawa, then a bus to Magome — about an hour and a half. Return by bus from Tsumago to Nagiso station. Check the bus times before you start walking; they are infrequent." },
          { q: "When is the best time to walk the Nakasendo?", a: "Late October into November for autumn colour and ideal walking temperatures. Spring is a good second. Summer is humid, and winter brings snow and ice on the pass with short daylight." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How long is the Magome to Tsumago walk?", acceptedAnswer: { "@type": "Answer", text: "About 8 km, taking roughly two and a half to three hours at a steady pace. It climbs from Magome to the Magome Pass, then descends into Tsumago." } },
            { "@type": "Question", name: "Should I walk Magome to Tsumago or the other way?", acceptedAnswer: { "@type": "Answer", text: "Magome to Tsumago. The pass sits between them, so this direction puts the climb first while you are fresh and gives you a long descent at the end — and it finishes in Tsumago, the better-preserved of the two towns." } },
            { "@type": "Question", name: "Can I do the Nakasendo walk as a day trip from Nagoya?", acceptedAnswer: { "@type": "Answer", text: "Yes, and Nagoya is the best base for it. JR Chuo Line to Nakatsugawa, then a bus to Magome — about an hour and a half. Return by bus from Tsumago to Nagiso station. Check the bus times before you start walking; they are infrequent." } },
            { "@type": "Question", name: "When is the best time to walk the Nakasendo?", acceptedAnswer: { "@type": "Answer", text: "Late October into November for autumn colour and ideal walking temperatures. Spring is a good second. Summer is humid, and winter brings snow and ice on the pass with short daylight." } },
          ],
        },
        heroImage: TOUR_CARD_MAGOME.image,
      };
    case "is-nagoya-worth-visiting":
      return {
        title: "Is Nagoya Worth Visiting? An Honest Answer",
        seoTitle: "Is Nagoya Worth Visiting? (2026)",
        description: "Nagoya is Japan's fourth-largest city and the one travellers skip. Where that reputation comes from, when it is deserved, and the specific cases where Nagoya is the right call.",
        fastFacts: [
          { icon: "Train", label: "From Tokyo", value: "About 1h40 by Shinkansen" },
          { icon: "Train", label: "From Kyoto", value: "About 35 minutes" },
          { icon: "Clock", label: "Worth staying", value: "One to two nights, or as a base" },
          { icon: "Star", label: "Strongest case", value: "Day trips into the Japanese Alps" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "**Nagoya is not a sightseeing city, and pretending otherwise is why visitors leave disappointed.** It is Japan's manufacturing capital — Toyota, aerospace, machine tools — and it was flattened in 1945 and rebuilt for cars and industry rather than for walking. If your measure is temples and old streets, Kyoto is thirty-five minutes away and will win every time.\n\nBut two arguments make Nagoya genuinely worth stopping in, and neither is about the city centre.\n\n**It is the best base in Japan for the mountains.** Shirakawa-go, Takayama, the Kiso Valley post towns, Kamikochi in the Japanese Alps and the Tateyama Kurobe Alpine Route are all day trips from here. From Tokyo or Kyoto they are overnight expeditions. That single fact is the strongest case for the city.\n\n**Its museums are exceptional and specific.** The [Toyota Commemorative Museum](/japan/nagoya/nagoya-toyota-commemorative-museum-guided-tour) traces a loom company becoming a car company with live machinery. The [Tokugawa Art Museum](/japan/nagoya/nagoya-tokugawa-art-museum-guided-tour) holds one samurai family's possessions kept together since the Edo period. Ghibli Park is here. These are better than their equivalents in larger cities because they are not competing for your attention with a hundred temples.\n\nA reasonable verdict: **one to two nights, or use it as a base for three or four.** Do not give it a week.",
            tourCard: TOUR_CARD_SHIRAKAWAGO_OBS,
          },
          {
            title: "Where the Bad Reputation Comes From",
            icon: "Info",
            content: "It is worth being specific, because the criticism is half fair.\n\nNagoya was bombed heavily in 1945 and rebuilt on a grid with unusually wide roads — Hisaya Odori is a hundred metres across. That produced a functional, prosperous, low-rise-and-glass city with very little pre-war fabric, and it does not photograph well.\n\nThe castle, the obvious anchor, has an added complication: **the main keep has been closed to visitors since 2018** on safety grounds, pending a rebuild in wood. The Honmaru Palace beside it is open and is genuinely excellent — a meticulous reconstruction with reproduced painted screens — but visitors who arrive expecting to climb the keep are told no at the gate. That single fact accounts for a fair share of the disappointment.\n\nNagoya also has the misfortune of sitting on the Shinkansen between Tokyo and Kyoto, which makes it the easiest place in Japan to pass through. Most people do.\n\nWhat the criticism misses is that Nagoya is not trying to be a tourist city. It has the highest concentration of manufacturing in Japan, and what it is genuinely good at — industry, craft, food and access to the mountains — is not what a temple itinerary measures.",
          },
          {
            title: "The Day Trips, Which Are the Real Argument",
            icon: "Train",
            content: "This is what Nagoya is for.\n\n| Destination | What it is | From Nagoya |\n|---|---|---|\n| [Shirakawa-go and Takayama](/japan/nagoya/nagoya-shirakawago-takayama-observatory-day-trip) | UNESCO thatched village and a preserved merchant town | Full day by coach |\n| Magome and Tsumago | Restored Edo post towns on the Nakasendo, joined by a walkable pass | Full day |\n| Kamikochi | Alpine valley in the Northern Japan Alps, open late April to mid-November | Full day |\n| [Tateyama Kurobe Alpine Route](/japan/tokyo/tateyama-kurobe-alpine-route-private-day-tour) | Cable cars and tunnel buses to 2,450 m; snow walls in spring | Long day or overnight |\n| Ise and Toba | Ise Grand Shrine, the most important shrine in Shinto | Full day |\n| Inuyama | One of only twelve original castle keeps in Japan | Half day |\n\nThe Kiso Valley and Shirakawa-go in particular are awkward from anywhere else. If those are on your list, staying in Nagoya rather than commuting from Kyoto saves you several hours a day.\n\nInuyama is the one to do if you were disappointed by Nagoya Castle's closed keep — its keep is original, National Treasure listed, and you climb it in socks up very steep wooden stairs.",
          },
          {
            title: "What to Actually Do in the City",
            icon: "MapPin",
            content: "A day and a half in Nagoya itself, spent well:\n\n**Nagoya Castle's Honmaru Palace.** Not the keep, which is closed. The palace is a reconstruction done properly — the painted screens reproduced by artists over a decade — and it is more impressive inside than the castle looks from outside.\n\n**The Toyota Commemorative Museum of Industry and Technology.** Housed in the group's original red-brick mill, with looms running and the whole argument from an automatic loom to a hydrogen car laid out. [A guide](/japan/nagoya/nagoya-toyota-commemorative-museum-guided-tour) makes the through-line coherent.\n\n**The Tokugawa Art Museum.** The Owari Tokugawa family's own possessions, kept together for four centuries — armour, tea utensils, Noh costumes, wedding trousseaus. [Guided](/japan/nagoya/nagoya-tokugawa-art-museum-guided-tour), it explains how a warrior class became a class of patrons.\n\n**Atsuta Shrine.** One of Shinto's most important sites, holding one of the three imperial regalia, in a large wooded precinct in the middle of the city.\n\n**Osu.** The shopping arcades — second-hand clothes, electronics, anime goods, street food, antiques, around a temple. The most enjoyable two hours in central Nagoya, and where the [maid cafe](/japan/nagoya/nagoya-osu-maid-cafe-experience) is.\n\n**Ghibli Park**, in Aichi Expo Park outside the city, for anyone who cares about the films. Tickets are date-and-time specific and sell out; book well ahead.\n\nNagoya's other strength is craft and discipline, and it is unusually deep for a city this size: a [private koto lesson](/japan/nagoya/nagoya-private-koto-lesson-with-musician) in a tatami room, [kyudo archery at a working dojo](/japan/nagoya/nagoya-private-kyudo-archery-lesson-toyoake-dojo), [dressing as a Shinto priest or miko at Wakaoe Shrine](/japan/nagoya/nagoya-shinto-priest-shrine-maiden-experience), a [shimenawa wreath workshop](/japan/nagoya/nagoya-shimenawa-wreath-making-workshop), and the [Nagoya Touken sword museum](/japan/nagoya/nagoya-sword-museum-admission-ticket), which can display two hundred blades at once for under twelve dollars.",
            tourCard: TOUR_CARD_TOYOTA,
          },
          {
            title: "The Food Is a Genuine Reason to Come",
            icon: "Utensils",
            content: "Nagoya-meshi is a distinct regional cuisine and it is unlike anything in Tokyo or Kyoto. The reason is **Hatcho miso** — pure soybean miso from Okazaki nearby, fermented in cedar barrels under stacked stones for two years or more, almost black and intensely savoury.\n\nWhat to eat:\n\n- **Miso katsu** — pork cutlet under a dark miso sauce. The dish that defines the city.\n- **Hitsumabushi** — grilled eel over rice, eaten in three stages: plain, with condiments, then with dashi poured over. The ritual is half the point.\n- **Tebasaki** — peppery fried chicken wings, eaten with beer.\n- **Miso nikomi udon** — thick udon simmered in miso broth in a clay pot, served aggressively hot.\n- **Ogura toast** — thick buttered toast with sweet red bean paste, from Nagoya's substantial coffee-shop culture.\n\nThe coffee shops deserve a note of their own: order a morning coffee in Nagoya before about eleven and you will usually be given toast and an egg with it, at no extra cost. It is a local institution.\n\nIf you want to cook rather than eat, the city has a strong set of classes — [bento with Hatcho miso](/japan/nagoya/nagoya-bento-making-hatcho-miso-soy-sauce-tasting), [udon and gyoza](/japan/nagoya/nagoya-udon-and-gyoza-cooking-class), [takoyaki](/japan/nagoya/nagoya-takoyaki-cooking-class) and [ramen in a working shop](/japan/nagoya/nagoya-ramen-making-class-at-a-working-shop).",
          },
          {
            title: "So Should You Go?",
            icon: "Calendar",
            content: "**Yes, if:** you want Shirakawa-go, Takayama, the Kiso Valley or the Alps without an overnight; you care about industrial history or samurai material culture; you are travelling with children who would rather do a cooking class than a fifth temple; or you want Ghibli Park.\n\n**No, if:** you have ten days in Japan and have not yet seen Kyoto, Nara and Tokyo properly. Nagoya is a second-trip city or a base, not a first-trip highlight.\n\n**The honest compromise** most people should make: stop for one night on the way between Tokyo and Kyoto, use the day for a museum and Osu, and take one mountain day trip. That gets you the best of Nagoya without giving up anything you came to Japan for.",
          },
        ],
        faqs: [
          { q: "Is Nagoya worth visiting?", a: "**As a base, yes; as a sightseeing city, not particularly.** It is Japan's manufacturing capital, rebuilt after 1945 with little old fabric. Its value is exceptional museums, distinctive food, and day-trip access to Shirakawa-go, Takayama, the Kiso Valley and the Alps that no other city offers." },
          { q: "How long should I spend in Nagoya?", a: "**One to two nights**, or three to four if you are using it as a base for mountain day trips. It does not reward a longer stay on its own." },
          { q: "Can you go inside Nagoya Castle?", a: "**The main keep has been closed since 2018** pending a wooden rebuild. The **Honmaru Palace** beside it is open and is genuinely excellent — a decade-long reconstruction with reproduced painted screens. If you want to climb an original keep, go to Inuyama." },
          { q: "What is Nagoya famous for?", a: "Manufacturing — Toyota began here as a loom company — and **Nagoya-meshi**, a regional cuisine built on Hatcho miso: miso katsu, hitsumabushi eel, tebasaki wings and miso nikomi udon." },
          { q: "What are the best day trips from Nagoya?", a: "**Shirakawa-go and Takayama**, the **Magome to Tsumago** walk on the Nakasendo, **Kamikochi** in the Alps, the **Tateyama Kurobe Alpine Route**, **Ise Grand Shrine** and **Inuyama Castle**. Several of these are impractical as day trips from anywhere else." },
          { q: "Is Nagoya good with children?", a: "Yes — better than Kyoto. Ghibli Park, the Toyota museum's live machinery, the Osu arcades and a strong set of cooking classes all work well, and the city is less demanding about quiet than Kyoto is." },
          { q: "What is the Nagoya morning service?", a: "Order a coffee in a Nagoya kissaten before about 11:00 and you are usually served toast and a boiled egg with it at no extra charge. It is a local institution and worth doing at least once." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Nagoya worth visiting?", acceptedAnswer: { "@type": "Answer", text: "**As a base, yes; as a sightseeing city, not particularly.** It is Japan's manufacturing capital, rebuilt after 1945 with little old fabric. Its value is exceptional museums, distinctive food, and day-trip access to Shirakawa-go, Takayama, the Kiso Valley and the Alps that no other city offers." } },
            { "@type": "Question", name: "How long should I spend in Nagoya?", acceptedAnswer: { "@type": "Answer", text: "**One to two nights**, or three to four if you are using it as a base for mountain day trips. It does not reward a longer stay on its own." } },
            { "@type": "Question", name: "Can you go inside Nagoya Castle?", acceptedAnswer: { "@type": "Answer", text: "**The main keep has been closed since 2018** pending a wooden rebuild. The **Honmaru Palace** beside it is open and is genuinely excellent — a decade-long reconstruction with reproduced painted screens. If you want to climb an original keep, go to Inuyama." } },
            { "@type": "Question", name: "What is Nagoya famous for?", acceptedAnswer: { "@type": "Answer", text: "Manufacturing — Toyota began here as a loom company — and **Nagoya-meshi**, a regional cuisine built on Hatcho miso: miso katsu, hitsumabushi eel, tebasaki wings and miso nikomi udon." } },
            { "@type": "Question", name: "What are the best day trips from Nagoya?", acceptedAnswer: { "@type": "Answer", text: "**Shirakawa-go and Takayama**, the **Magome to Tsumago** walk on the Nakasendo, **Kamikochi** in the Alps, the **Tateyama Kurobe Alpine Route**, **Ise Grand Shrine** and **Inuyama Castle**. Several of these are impractical as day trips from anywhere else." } },
            { "@type": "Question", name: "Is Nagoya good with children?", acceptedAnswer: { "@type": "Answer", text: "Yes — better than Kyoto. Ghibli Park, the Toyota museum's live machinery, the Osu arcades and a strong set of cooking classes all work well, and the city is less demanding about quiet than Kyoto is." } },
            { "@type": "Question", name: "What is the Nagoya morning service?", acceptedAnswer: { "@type": "Answer", text: "Order a coffee in a Nagoya kissaten before about 11:00 and you are usually served toast and a boiled egg with it at no extra charge. It is a local institution and worth doing at least once." } },
          ],
        },
        heroImage: TOUR_CARD_SHIRAKAWAGO_OBS.image,
      };
    case "where-to-stay-in-nagoya":
      return {
        title: "Where to Stay in Nagoya: Meieki or Sakae, and Why It Matters Less Than You Think",
        seoTitle: "Where to Stay in Nagoya (2026)",
        description: "Nagoya has two centres four minutes apart on the subway. Which one to pick depends entirely on whether you are here for the city or for the mountains beyond it.",
        fastFacts: [
          { icon: "Train", label: "Best for day trips", value: "Meieki, at Nagoya Station" },
          { icon: "MapPin", label: "Best for eating and evenings", value: "Sakae" },
          { icon: "Clock", label: "Between them", value: "Four minutes on the Higashiyama line" },
          { icon: "Wallet", label: "Versus Kyoto and Tokyo", value: "Noticeably cheaper" },
        ],
        sections: [
          {
            title: "Two Centres, Four Minutes Apart",
            icon: "Star",
            content: "Nagoya's accommodation question is simpler than most Japanese cities because there are only two answers, and the subway ride between them takes four minutes.\n\n**Meieki** is the area around Nagoya Station — the Shinkansen, the Meitetsu and Kintetsu private lines, the airport train, and the JR Chuo line into the mountains. It is a wall of towers with department stores and restaurant floors inside them.\n\n**Sakae** is the commercial and entertainment centre, about two kilometres east: the TV Tower, Hisaya Odori Park, the department stores, the bars, and the Osu shopping arcades just south of it.\n\n**The deciding question is what you came for.** Nagoya's strongest argument as a destination is the day trips — Shirakawa-go, Takayama, the Kiso Valley post towns, Kamikochi, Ise — and almost all of them leave from Nagoya Station or from a coach stop beside it. If that is your trip, stay at Meieki and save yourself an hour a day.\n\nIf you are here for the city itself — the museums, Osu, the food, an evening — stay in Sakae, where you can walk out of the hotel into something.\n\nOur [Shirakawa-go and Takayama day trip](/japan/nagoya/nagoya-shirakawago-takayama-observatory-day-trip) departs from beside Nagoya Station, which is a fair illustration of the point.",
            tourCard: TOUR_CARD_SHIRAKAWAGO_OBS,
          },
          {
            title: "Meieki: The Practical Choice",
            icon: "Train",
            content: "**What it gets you:** the Shinkansen to Tokyo in about an hour forty and to Kyoto in thirty-five minutes; the Meitetsu line to Centrair airport and out to Inuyama and Seto; the JR Chuo line to the Kiso Valley; and the coach departure points for Shirakawa-go and Takayama.\n\nIt is also the best-covered part of the city in bad weather — the station complex, the department stores and the underground concourses connect a long way without going outside.\n\n**What it costs you:** character. Meieki is towers and concourses, and the eating is inside buildings rather than on streets. That is not a criticism of the food — the restaurant floors and the department store basements are excellent — but you will not stumble on anything.\n\n**Who it suits:** anyone using Nagoya as a base, anyone with an early train, and anyone visiting in a Nagoya summer, which is genuinely hot and humid.\n\n**A practical note:** Nagoya Station is large and the exits matter. Check which side of the station your hotel is on before you arrive with luggage.",
          },
          {
            title: "Sakae: The Better Evening",
            icon: "MapPin",
            content: "**What it gets you:** the part of Nagoya that behaves like a city. Hisaya Odori Park runs through it — a hundred-metre-wide green strip with the TV Tower on it — and the streets either side hold the department stores, the bars and the restaurants.\n\n**Osu** is a ten-minute walk south, and it is the most enjoyable district in the city: several hundred metres of covered arcades selling second-hand clothes, electronics, anime goods, antiques and street food, built around a temple. Two hours there is a better introduction to Nagoya than any museum.\n\nThe city's craft and cooking sessions are concentrated here too — [calligraphy](/japan/nagoya/nagoya-calligraphy-class-with-tea-and-sweets) and [kimono](/japan/nagoya/nagoya-kimono-rental-and-castle-city-tour) in Sakae itself, the [maid cafe](/japan/nagoya/nagoya-osu-maid-cafe-experience) in Osu.\n\n**What it costs you:** four minutes on the subway to the station, and slightly more effort on a day-trip morning.\n\n**Who it suits:** anyone staying two nights or more, anyone who wants to walk to dinner, and anyone whose Nagoya is about the city rather than the mountains beyond it.\n\n**Nagoya Castle** is north of both areas, twenty minutes by subway from either — it does not favour one choice over the other.",
          },
          {
            title: "The Other Options",
            icon: "Info",
            content: "**Kanayama** is the second transport hub, south of Sakae, where the JR, Meitetsu and subway lines meet. It is cheaper than both main areas, well connected, and unremarkable. A reasonable budget choice.\n\n**Fushimi** sits between Meieki and Sakae and splits the difference — quieter than Sakae, more walkable than Meieki, and close to the Noritake garden and the science museum.\n\n**Near Centrair airport** only makes sense for a very early flight. The airport is on an artificial island about thirty minutes from the city.\n\n**Inuyama**, forty minutes north, is worth considering for a night if you want a castle town rather than a city — it has one of the twelve original castle keeps in Japan and a preserved main street, and it is quiet in the evening in a good way.\n\n**Or do not stay at all.** Nagoya is thirty-five minutes from Kyoto by Shinkansen, which means a day trip in either direction is entirely practical. If your interest is the [Toyota museum](/japan/nagoya/nagoya-toyota-commemorative-museum-guided-tour), the [Tokugawa Art Museum](/japan/nagoya/nagoya-tokugawa-art-museum-guided-tour) or Ghibli Park rather than the mountains, a day trip from Kyoto works. See our [honest assessment of the city](/japan/nagoya/is-nagoya-worth-visiting) for when it is worth basing yourself here.",
          },
          {
            title: "Practical Notes",
            icon: "Wallet",
            content: "**Nagoya is cheaper than Tokyo, Kyoto and Osaka** for equivalent rooms, and it rarely sells out. It is one of the few major Japanese cities where booking a few weeks ahead is usually enough — the exceptions are Golden Week, Obon and any weekend with a major event at the dome.\n\n**Rooms are generally larger** than in Kyoto, which matters for families.\n\n**Airports.** Centrair (Chubu Centrair International) is about thirty minutes from Nagoya Station on the Meitetsu μ-Sky. Many international visitors arrive at Haneda, Narita or Kansai instead and reach Nagoya by Shinkansen.\n\n**Summer is hot.** Nagoya sits in a basin and July and August are humid and heavy. That is a real argument for Meieki, where you can move between the station, the hotel and the department stores underground.\n\n**Ghibli Park** is in Aichi Expo Park, about an hour east of the centre by train. Tickets are date-and-time specific and sell out well ahead — book them before you book the hotel, not after.\n\n**Length of stay.** One to two nights for the city; three to four if you are using Nagoya as a base for the mountains, which is the strongest reason to be here at all.",
          },
        ],
        faqs: [
          { q: "Should I stay at Nagoya Station or in Sakae?", a: "**Nagoya Station (Meieki)** if you are using the city as a base for Shirakawa-go, Takayama, the Kiso Valley or Ise — almost every day trip leaves from there. **Sakae** if you want to walk out into the city in the evening." },
          { q: "How far apart are the two areas?", a: "**Four minutes** on the Higashiyama subway line, or a twenty-five minute walk. Neither choice cuts you off from the other." },
          { q: "Is Nagoya cheaper than Kyoto or Osaka?", a: "Yes, noticeably, for equivalent rooms — and the rooms are generally larger. It also rarely sells out, so a few weeks' notice is usually enough outside Golden Week and Obon." },
          { q: "Where is the budget option?", a: "**Kanayama**, the second transport hub south of Sakae, where the JR, Meitetsu and subway lines meet. Cheaper than both main areas and well connected." },
          { q: "Do I need to stay in Nagoya at all?", a: "Not necessarily — it is **thirty-five minutes from Kyoto by Shinkansen**, so the museums and Ghibli Park work as a day trip. Stay if you want the mountain day trips, which are impractical from anywhere else." },
          { q: "How many nights do I need?", a: "**One to two** for the city itself; **three to four** if you are using it as a base for Shirakawa-go, Takayama, Kamikochi or the Alpine Route." },
          { q: "When should I book Ghibli Park?", a: "Before you book the hotel. Tickets are date-and-time specific and sell out well in advance, and the park is about an hour east of the centre." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Should I stay at Nagoya Station or in Sakae?", acceptedAnswer: { "@type": "Answer", text: "**Nagoya Station (Meieki)** if you are using the city as a base for Shirakawa-go, Takayama, the Kiso Valley or Ise — almost every day trip leaves from there. **Sakae** if you want to walk out into the city in the evening." } },
            { "@type": "Question", name: "How far apart are the two areas?", acceptedAnswer: { "@type": "Answer", text: "**Four minutes** on the Higashiyama subway line, or a twenty-five minute walk. Neither choice cuts you off from the other." } },
            { "@type": "Question", name: "Is Nagoya cheaper than Kyoto or Osaka?", acceptedAnswer: { "@type": "Answer", text: "Yes, noticeably, for equivalent rooms — and the rooms are generally larger. It also rarely sells out, so a few weeks' notice is usually enough outside Golden Week and Obon." } },
            { "@type": "Question", name: "Where is the budget option?", acceptedAnswer: { "@type": "Answer", text: "**Kanayama**, the second transport hub south of Sakae, where the JR, Meitetsu and subway lines meet. Cheaper than both main areas and well connected." } },
            { "@type": "Question", name: "Do I need to stay in Nagoya at all?", acceptedAnswer: { "@type": "Answer", text: "Not necessarily — it is **thirty-five minutes from Kyoto by Shinkansen**, so the museums and Ghibli Park work as a day trip. Stay if you want the mountain day trips, which are impractical from anywhere else." } },
            { "@type": "Question", name: "How many nights do I need?", acceptedAnswer: { "@type": "Answer", text: "**One to two** for the city itself; **three to four** if you are using it as a base for Shirakawa-go, Takayama, Kamikochi or the Alpine Route." } },
            { "@type": "Question", name: "When should I book Ghibli Park?", acceptedAnswer: { "@type": "Answer", text: "Before you book the hotel. Tickets are date-and-time specific and sell out well in advance, and the park is about an hour east of the centre." } },
          ],
        },
        heroImage: TOUR_CARD_SHIRAKAWAGO_OBS.image,
      };
    case "takayama-shirakawago-day-trip-from-nagoya":
      return {
        title: "Takayama and Shirakawa-go from Nagoya: The Gassho Farmhouses, the Old Town, and How to Do Both in One Day",
        seoTitle: "Takayama & Shirakawa-go Day Trip from Nagoya 2026",
        description: "Nagoya is the closest big city to the Hida mountains. How to reach Takayama's Edo-era streets and the thatched village of Shirakawa-go in a day, by the Hida limited express and bus or by tour, the order that works, the winter light-up, and the honest case for staying overnight.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/shirakawa-go-and-hida-takayama-old-streets-day-tour/img0/1600.webp",
        fastFacts: [
          { icon: "train", label: "Nagoya to Takayama", value: "2 h 20 by the Hida limited express" },
          { icon: "bus", label: "Takayama to Shirakawa-go", value: "50 minutes by Nohi bus, reserve" },
          { icon: "landmark", label: "Shirakawa-go", value: "World Heritage 1995, about 100 gassho houses" },
          { icon: "clock", label: "Day trip length", value: "12 to 13 hours by public transport; 10 to 11 by tour" },
          { icon: "calendar", label: "Light-up", value: "Selected January and February evenings, reservation only" },
          { icon: "ticket", label: "Tour price", value: "USD 90 to 140 coach; USD 500+ private" },
        ],
        sections: [

          {
            title: "Why from Nagoya",
            icon: "map",
            content: "Takayama and Shirakawa-go sit in the Hida mountains of Gifu, and Nagoya is the nearest gateway: the Hida limited express follows the Kiso and Hida river gorges north to Takayama in about two hours twenty, a journey that is a sight in itself, and Shirakawa-go is a fifty-minute bus beyond. From Tokyo or Kyoto the same trip needs Nagoya as the change anyway, which is why the tours start here. The [Nagoya day trips](/japan/nagoya/nagoya-day-trips) page compares it with Ise and the Kiso valley.",
            tourCard: {
              slug: "shirakawa-go-and-hida-takayama-old-streets-day-tour",
              title: "Shirakawa-go and Hida Takayama Old Streets Day Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 93.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/shirakawa-go-and-hida-takayama-old-streets-day-tour/img0/1600.webp",
            },
          },
          {
            title: "Shirakawa-go",
            icon: "landmark",
            content: "Ogimachi village in Shirakawa-go is a valley of gassho-zukuri farmhouses, steep thatched roofs like praying hands built to shed the three metres of snow the valley gets, some 250 years old and several still lived in. The view everyone wants is from the Shiroyama viewpoint above the village, a fifteen-minute walk or a shuttle bus. Two or three houses open as museums (Wada house is the largest); the open-air museum across the river gathers houses saved from flooded valleys. Two hours is enough; a whole day is too long unless it is snowing, when it is the best-looking village in Japan.",
            tourCard: {
              slug: "nagoya-exclusive-shirakawa-go-gassho-village-and-takayama-tour-by-local-operator",
              title: "Nagoya Exclusive: Shirakawa-go Gassho Village and Takayama Tour by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.50",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-exclusive-shirakawa-go-gassho-village-and-takayama-tour-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Takayama",
            icon: "home",
            content: "Takayama's Sanmachi district is three streets of Edo-period merchant houses, sake breweries marked by cedar balls over the door, and miso and beef shops, best before 10:00 when the morning markets run along the Miyagawa river and at the Jinya, the only surviving provincial government house of the shogunate, which is the site to pay for. Hida beef is the lunch: skewers on the street, or a set at a counter for USD 25 to 40. The Yatai Kaikan shows the festival floats that parade in April and October.",
            tourCard: {
              slug: "hida-takayama-shirakawa-go-observatory",
              title: "Hida Takayama, Shirakawa-go+Observatory",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 75.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hida-takayama-shirakawa-go-observatory/img0/1600.webp",
            },
          },
          {
            title: "Doing it in a day",
            icon: "clock",
            content: "By public transport: Hida express at about 7:40 from Nagoya, Takayama at 10:00, bus to Shirakawa-go at 10:50 (reserve the seat online, they sell out), village until 14:30, bus back, Takayama's old town from 15:30 to 17:30, express home at 17:40 or 18:40, Nagoya by 21:00. It works, but the old town gets its last two hours and the sun. Coach tours from Nagoya, USD 90 to 140, run a similar loop with the bus queues handled and about 90 minutes at each; private car tours cost USD 500 to 800 per group and can reverse the order to hit Shirakawa-go at 9:00, empty.",
            tourCard: {
              slug: "shirakawa-go-from-takayama-nagoya-one-day-bus-ticket-by-local-operator",
              title: "Shirakawa-go from Takayama/Nagoya One day Bus ticket by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 28.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/shirakawa-go-from-takayama-nagoya-one-day-bus-ticket-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Staying over and winter",
            icon: "calendar",
            content: "The honest advice is one night in Takayama: the morning markets, the old town before the day trippers, and the Hida beef dinner are the parts a day trip cuts. In winter the valley is under snow from late December to March, the Shirakawa-go light-up runs on a handful of January and February evenings for reservation holders only (parking and shuttle bookings open months ahead and go within days), and the Hida express runs through a white gorge; it is the season the tours are built for. The [Nagoya best time](/japan/nagoya/best-time-to-visit-nagoya) page covers the city end.",
            tourCard: {
              slug: "obara-cherry-blossoms-and-korankei-autumn-illumination-in-nagoya",
              title: "Obara Cherry Blossoms and Korankei Autumn Illumination in Nagoya",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 95.50",
              duration: "6.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/obara-cherry-blossoms-and-korankei-autumn-illumination-in-nagoya/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can you do Takayama and Shirakawa-go in one day from Nagoya?", a: "Yes, with an early Hida express and a reserved bus: Shirakawa-go late morning to mid-afternoon, Takayama's old town for the last two hours. Tours do the same loop in 10 to 11 hours." },
          { q: "How do I get from Nagoya to Shirakawa-go?", a: "Hida limited express to Takayama (2 h 20) then the Nohi bus (50 minutes), or a direct Gifu bus from Nagoya's Meitetsu bus centre in about 3 hours." },
          { q: "Is Shirakawa-go worth it?", a: "Yes, for two hours: the viewpoint, one or two farmhouse interiors and the walk through the village. In snow it is exceptional." },
          { q: "When is the Shirakawa-go light-up?", a: "Selected Sunday evenings in January and February, reservation only, with parking and shuttle bookings released months ahead." },
        ],
      };

    case "nagoya-samurai-experiences":
      return {
        title: "Samurai Nagoya: Sword Classes, the Castle's Samurai Performers, Inuyama, and Why This Region Made the Shoguns",
        seoTitle: "Nagoya Samurai Experiences Guide 2026",
        description: "Nagoya is the home region of Nobunaga, Hideyoshi and Ieyasu, the three unifiers, and it sells samurai in a way Tokyo cannot: the castle's performance troupe, sword and iaido classes, the Tokugawa Art Museum's real armour and blades, and Inuyama's original keep. What each involves and how to combine them.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/castle-samurai-history-and-tokugawa-art-museum/img0/1600.webp",
        fastFacts: [
          { icon: "landmark", label: "The three unifiers", value: "Nobunaga, Hideyoshi, Ieyasu were all from this region" },
          { icon: "users", label: "Castle performers", value: "Nagoya Omotenashi Bushotai, daily at the castle" },
          { icon: "ticket", label: "Sword class", value: "USD 50 to 120, 60 to 90 minutes" },
          { icon: "clock", label: "Tokugawa Art Museum", value: "2 hours; armour, swords, the Genji scrolls" },
          { icon: "map", label: "Inuyama castle", value: "National treasure keep, 30 minutes by Meitetsu" },
          { icon: "calendar", label: "Nagoya festival", value: "October, with the three unifiers' procession" },
        ],
        sections: [

          {
            title: "Why Nagoya",
            icon: "landmark",
            content: "The three men who unified Japan in the 16th century all came from what is now Aichi: Oda Nobunaga from Nagoya's Kiyosu, Toyotomi Hideyoshi from Nakamura ward, Tokugawa Ieyasu from Okazaki. Ieyasu built Nagoya castle in 1612 for his son, and his Owari branch of the family ruled here until 1871, which is why the Tokugawa Art Museum holds the largest private samurai collection in the country. Samurai in Nagoya is not a theme; it is the local history, and the experiences are anchored to real places. The [Nagoya castle guide](/japan/nagoya/nagoya-castle-guide) covers the site.",
            tourCard: {
              slug: "castle-samurai-history-and-tokugawa-art-museum",
              title: "Castle, Samurai History and Tokugawa Art Museum",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 140.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/castle-samurai-history-and-tokugawa-art-museum/img0/1600.webp",
            },
          },
          {
            title: "At the castle",
            icon: "users",
            content: "The Nagoya Omotenashi Bushotai, a troupe of performers in the persona of the three unifiers and their generals, greet visitors in the castle grounds daily and stage sword performances at weekends; they are polished, they speak some English, and they are free with the castle ticket. The rebuilt Honmaru palace, completed in 2018 in cypress with reproduced gold-leaf screens, is the finest reconstruction of a samurai residence in Japan and the reason to pay the entry even while the main keep stays closed; the [keep closure page](/japan/nagoya/nagoya-castle-keep-closure) has the current status.",
            tourCard: {
              slug: "tokugawa-garden-and-castle-samurai-heritage-tour",
              title: "Tokugawa Garden and Castle Samurai Heritage Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 62.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tokugawa-garden-and-castle-samurai-heritage-tour/img0/1600.webp",
            },
          },
          {
            title: "Classes",
            icon: "shield",
            content: "Sword experiences in Nagoya run from 60-minute samurai-costume sessions with choreographed moves and photos, to iaido and kenjutsu classes taught by practitioners with wooden swords and, for adults, a supervised tameshigiri cut through a rolled tatami mat with live steel. Prices USD 50 to 70 for the costume version and USD 90 to 120 for a taught class with a cut. Several run inside or beside the castle grounds and at studios in Sakae. Children from about six take the costume sessions; the cutting is adults only.",
            tourCard: {
              slug: "inuyama-castle-magome-juku-and-tsumago-juku-tour-in-nagoya",
              title: "Inuyama Castle, Magome-juku, and Tsumago-juku Tour in Nagoya",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 108.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/inuyama-castle-magome-juku-and-tsumago-juku-tour-in-nagoya/img0/1600.webp",
            },
          },
          {
            title: "The real objects",
            icon: "book",
            content: "The Tokugawa Art Museum in the east of the city holds the Owari Tokugawa treasures: armour worn by Ieyasu, dozens of swords including national treasures, the tea utensils, and, in a rotating display each November, the 12th-century Tale of Genji scrolls. Two hours with the garden next door. The Nagoya City Museum and the Toyota museums are elsewhere; this is the one for the samurai. Okazaki castle, forty minutes east on the Meitetsu, has Ieyasu's birthplace and a decent museum of his life.",
            tourCard: {
              slug: "castle-samurai-and-hidden-merchant-streets-walk-in-nagoya",
              title: "Castle, Samurai and Hidden Merchant Streets Walk in Nagoya",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 136.50",
              duration: "2.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/castle-samurai-and-hidden-merchant-streets-walk-in-nagoya/img0/1600.webp",
            },
          },
          {
            title: "Inuyama and combining",
            icon: "map",
            content: "Inuyama castle, thirty minutes north on the Meitetsu, has the oldest original keep in Japan (1537) on a bluff over the Kiso river, steep wooden stairs and a view from the top balcony with no glass. Its old town street below has sake, dango and a small museum of the festival floats. A samurai day pairs the castle performers and the Honmaru palace in the morning, a sword class at midday, and Inuyama in the afternoon; the Tokugawa Art Museum replaces Inuyama on wet days. The [Nagoya 2-day itinerary](/japan/nagoya/nagoya-2-day-itinerary) fits it around the rest.",
            tourCard: {
              slug: "tokugawa-art-museum-guided-tour",
              title: "Tokugawa Art Museum Guided Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 123.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tokugawa-art-museum-guided-tour/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Are there samurai shows in Nagoya?", a: "Yes. The Nagoya Omotenashi Bushotai performs in the castle grounds daily with sword shows at weekends, free with the castle ticket." },
          { q: "Can I take a sword class in Nagoya?", a: "Yes, from 60-minute costume sessions to iaido and tameshigiri classes with a real cut for adults, USD 50 to 120." },
          { q: "Where can I see real samurai armour and swords in Nagoya?", a: "The Tokugawa Art Museum, which holds the Owari Tokugawa family collection including Ieyasu's armour and national-treasure swords." },
          { q: "Is Inuyama castle worth visiting?", a: "Yes. It has Japan's oldest original keep, thirty minutes from Nagoya, with an open top balcony over the Kiso river." },
        ],
      };

    case "best-tours-in-nagoya":
      return {
        title: "Best Tours in Nagoya — 2026, Honestly Compared",
        seoTitle: "Best Tours in Nagoya 2026: Top-Rated Picks by Category",
        description: "The best Nagoya tours for 2026, picked by category — Nagoya Castle, a night tower walk, and day trips to Inuyama and Gujo/Hida-Takayama — with real prices and an honest note on how we chose them.",
        heroImage: TOUR_CARD_CASTLE.image,
        sections: [
          {
            title: "The Short Answer",
            content: "A **Nagoya Castle and Samurai Heritage private walking tour** is the essential Nagoya experience — the reconstructed keep, the painstakingly rebuilt Honmaru Palace, and the samurai history that explains why the city looks the way it does.",
            tourCard: TOUR_CARD_CASTLE,
          },
          {
            title: "Best Day Trip: Inuyama & Nakasendo Post Towns",
            content: "**Inuyama Castle and the Nakasendo post towns** (Magome-juku and Tsumago-juku) are the best single day trip from Nagoya for travellers who want a genuine historic town feel rather than a reconstructed landmark.",
            tourCard: TOUR_CARD_INUYAMA,
          },
          {
            title: "Best Longer Day Trip: Gujo, Takayama & Shirakawa-go",
            content: "A **full-day trip to Gujo, Hida-Takayama and Shirakawa-go** covers the mountain side of the Chubu region in one long but genuinely worthwhile day — thatched-roof villages and old post towns well outside Nagoya's urban reach.",
            tourCard: TOUR_CARD_GUJO,
          },
          {
            title: "Best Evening Experience: Nagoya by Night",
            content: "A **TV Tower and Sky Promenade walking tour** at night is the best way to see Nagoya's skyline after dark — less visited than the castle, and a good lower-key close to a full day of sightseeing.",
            tourCard: TOUR_CARD_NIGHT,
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Nagoya tours](/japan/nagoya)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Nagoya?", a: "A Nagoya Castle and Samurai Heritage private walking tour — the reconstructed keep, the rebuilt Honmaru Palace, and the samurai history behind the city." },
          { q: "What is the best day trip from Nagoya?", a: "Inuyama Castle and the Nakasendo post towns (Magome-juku, Tsumago-juku) for a shorter day, or Gujo, Hida-Takayama and Shirakawa-go for a longer mountain-focused day." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Nagoya?", "acceptedAnswer": { "@type": "Answer", "text": "A Nagoya Castle and Samurai Heritage private walking tour." } },
                { "@type": "Question", "name": "What is the best day trip from Nagoya?", "acceptedAnswer": { "@type": "Answer", "text": "Inuyama Castle and the Nakasendo post towns, or Gujo, Hida-Takayama and Shirakawa-go for a longer day." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Nagoya Castle Walking Tour' },
          { icon: 'Map', label: 'Best Day Trip', value: 'Inuyama + Nakasendo' },
          { icon: 'Moon', label: 'Best Evening', value: 'TV Tower Night Walk' }
        ]
      };

    case "best-shirakawago-takayama-tour-nagoya":
      return {
        title: "Which Is the Best Shirakawa-go and Takayama Tour from Nagoya?",
        seoTitle: "Best Shirakawa-go Takayama Tour Nagoya 2026: 4 Real Options",
        description: "A budget bus ticket, a standard full-day combo with Takayama, a dedicated UNESCO village day, or a Kanazawa pairing: an honest comparison of Shirakawa-go tours from Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/shirakawa-go-and-takayama-day-tour-from-nagoya-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best option is a standard full-day tour combining Shirakawa-go's UNESCO-listed thatched-roof gassho village with Takayama's preserved old town, since both sit in the same mountainous region and are almost always paired to make the long drive from Nagoya worthwhile.",
            tourCard: { slug: "shirakawa-go-and-takayama-day-tour-from-nagoya-by-local-operator", title: "Shirakawa-go and Takayama Day Tour from Nagoya", description: "A standard full-day tour combining Shirakawa-go and Takayama from Nagoya.", price: "From $64", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/shirakawa-go-and-takayama-day-tour-from-nagoya-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Cheapest: Bus Ticket Only",
            content: "If you're already in Takayama or planning your own itinerary, a standalone bus ticket to Shirakawa-go is the lowest-cost way to reach the village, worth it for travelers with their own transport plan who just need the connection.",
            tourCard: { slug: "shirakawa-go-from-takayama-nagoya-one-day-bus-ticket-by-local-operator", title: "Shirakawa-go from Takayama/Nagoya One Day Bus Ticket", description: "A standalone bus ticket to Shirakawa-go from Takayama or Nagoya.", price: "From $29", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/shirakawa-go-from-takayama-nagoya-one-day-bus-ticket-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want it focused on the village alone",
            content: "A dedicated UNESCO Village day tour keeps the focus squarely on Shirakawa-go without splitting time with Takayama, worth it for travelers who want more time exploring the village itself and its historic farmhouses.",
            tourCard: { slug: "shirakawa-go-unesco-village-day-tour", title: "Shirakawa-go UNESCO Village Day Tour", description: "A dedicated day tour focused on the Shirakawa-go UNESCO village.", price: "From $94", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/shirakawa-go-unesco-village-day-tour/img0/1600.webp" },
          },
          {
            title: "If you want Kanazawa added instead",
            content: "This version pairs Shirakawa-go with Kanazawa, a different historic city known for its samurai district and gold leaf craft, worth it for travelers who want a different combination than the standard Takayama pairing.",
            tourCard: { slug: "day-trip-to-shirakawago-and-kanazawa", title: "Day Trip to Shirakawago and Kanazawa", description: "A day trip combining Shirakawa-go with Kanazawa.", price: "From $116", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/day-trip-to-shirakawago-and-kanazawa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The observatory viewpoint above the village gives the classic wide shot of the thatched-roof houses that most photos show, don't skip the short walk up if your tour includes it. Winter brings snow-covered roofs that are genuinely stunning but also the coldest, most weather-dependent time to visit, so check conditions if traveling in that season."
          }
        ],
        faqs: [
          { q: "What is the best Shirakawa-go tour from Nagoya?", a: "A standard full-day combo with Takayama suits most visitors, since both sit in the same region and are commonly paired together." },
          { q: "Can Shirakawa-go be visited without Takayama?", a: "Yes, several dedicated village-only tours exist, or you can take a standalone bus ticket if you're already nearby with your own itinerary." },
          { q: "What's the best viewpoint for photos at Shirakawa-go?", a: "The observatory above the village, which gives the classic wide shot of the thatched-roof gassho houses most photos show." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Shirakawa-go tour from Nagoya?", "acceptedAnswer": { "@type": "Answer", "text": "A standard full-day combo with Takayama suits most visitors." } },
            { "@type": "Question", "name": "Can Shirakawa-go be visited without Takayama?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, dedicated village-only tours exist, or a standalone bus ticket for independent travelers." } }
          ]
        },
      };

    // GEO trust page (2026-10)
    case "should-i-book-nagoya-tour-direct-or-through-app":
      return {
        title: "Should You Book a Nagoya Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Nagoya Tour",
        description: "Direct-with-the-guide vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Nagoya.",
        heroImage: TOUR_CARD_CASTLE.image,
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Nagoya guides will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA full-day Shirakawa-go trip or an Inuyama day out involves real logistics — the actual drive time, whether the thatched-roof village visit runs in winter snow. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through a guide's own contact or a polished app — you're booking blind either way.",
            tourCard: TOUR_CARD_GUJO,
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local guide removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the guide who actually leads the trip. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found on a travel forum is also \"direct,\" and has none of the accountability of a platform that vets guides and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or a guide's own contact page — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the castle tour or the Inuyama day trip would know — whether the Honmaru Palace section is open that day, or how the itinerary flexes around weather. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the guide can't take your date.** If a platform or guide can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Nagoya tour — the [best tours in Nagoya](/japan/nagoya/best-tours-in-nagoya), the Nagoya Castle walking tour, the Inuyama day trip — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local guide directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Nagoya; several of our tours are also run by the same guides through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: TOUR_CARD_INUYAMA,
          },
        ],
        faqs: [
          { q: "Is it better to book a Nagoya tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local guide's own contact." },
          { q: "Is it cheaper to book Nagoya tours direct with a guide?", a: "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Nagoya tour guide is legit before booking?", a: "Message them a specific question — whether the Honmaru Palace is open, a weather contingency for a day trip — before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Nagoya tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local guide before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Nagoya tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Nagoya tours direct with a guide?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Nagoya tour guide is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Nagoya tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local guide before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-11-01)
    case "how-much-should-a-private-tour-guide-cost-in-nagoya":
      return {
        title: "How Much Should a Private Tour Guide Cost in Nagoya?",
        seoTitle: "Nagoya Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private guide in Nagoya in 2026, by tour type, so you know what's fair before you book.",
        heroImage: TOUR_CARD_CASTLE.image,
        sections: [
          {
            title: "The Short Answer",
            content: "A **private custom walking tour with a local guide in Nagoya** typically runs **$186-227 flat for 1-4 people** for a half day, since a single guide's fee doesn't change with a small group. A **short specialty experience** (bonsai workshop, koto lesson, calligraphy) runs cheaper and often **per person from the first traveller** — around $57-151 solo, roughly doubling per added person — since there's a genuine per-head material or instruction cost. A **multi-day private journey** (the 2-day Nakasendo and Kiso Valley trip) runs **$1,440 flat for the group**.",
            tourCard: { slug: "nagoya-private-custom-tour-with-local-guide-by-local-operator", title: "Nagoya Private Custom Tour with Local Guide (4 hours)", description: "A real example of flat pricing for 1-4 people on a guided walking tour.", price: "From $189", duration: "4 hours", image: TOUR_CARD_CASTLE.image },
          },
          {
            title: "Why Walking Tours and Workshops Price Differently",
            content: "A guided city walking tour's cost is mostly the guide's time, which is why it stays flat for a small group. A workshop (bonsai, koto, pottery) has a genuine per-person cost — materials, a second instructor slot, individual attention — which is why those step up per traveller from the very first added person, unlike a walking tour.",
          },
          {
            title: "Red Flags on Price",
            content: "A private walking-tour quote well under $150-180 for a half day often means a shorter route or a guide without real local credentials. For workshops, a price far under the per-person range above may mean a shared class rather than a genuinely private session — ask directly whether other guests will be in the room.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly whether the quote is flat for the group or per person, and whether a workshop session is genuinely private or shared. On AsiaByLocals, every Nagoya tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Nagoya tours](/japan/nagoya) to compare real, current prices directly.",
            tourCard: { slug: "private-bonsai-workshop-with-master-ajisawa-in-nagoya", title: "Nagoya: Private Bonsai Workshop with Master Ajisawa (1 hour)", description: "A real example of per-person pricing for a specialty workshop experience.", price: "From $114", duration: "1 hour", image: TOUR_CARD_CASTLE.image },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Nagoya?", a: "A private custom walking tour typically runs $186-227 flat for 1-4 people for a half day. A specialty workshop (bonsai, koto, pottery) runs $57-151 per person." },
          { q: "Why do some Nagoya private experiences charge per person while others are flat?", a: "A walking tour's cost is mostly the guide's time, so it stays flat for a small group. A workshop has real per-person material and instruction costs, so it steps up per traveller." },
          { q: "Is a very cheap private walking tour quote in Nagoya a red flag?", a: "Often yes — it can mean a shorter route or a guide without real local credentials." },
          { q: "What's usually included in a Nagoya private tour price?", a: "Typically the guide's fee. Entrance fees, materials for workshops, and transport are sometimes separate — ask for the full breakdown before comparing prices." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Nagoya?", "acceptedAnswer": { "@type": "Answer", "text": "A private custom walking tour typically runs $186-227 flat for 1-4 people for a half day." } },
            { "@type": "Question", "name": "Why do some Nagoya private experiences charge per person while others are flat?", "acceptedAnswer": { "@type": "Answer", "text": "A walking tour's cost is mostly the guide's time; a workshop has real per-person material costs." } },
            { "@type": "Question", "name": "Is a very cheap private walking tour quote in Nagoya a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a shorter route or an uncredentialed guide." } },
            { "@type": "Question", "name": "What's usually included in a Nagoya private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the guide's fee; entrance fees, materials and transport are sometimes separate." } },
          ],
        },
      };

    case 'is-miso-brewery-tour-worth-it-nagoya':
      return {
        title: "Is the Miso Brewery Tour Worth It in Nagoya?",
        description: "An honest look at Nagoya's historic miso brewery tour combined with sushi roll making.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/historic-miso-brewery-tour-and-sushi-roll-making-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nagoya is famous for Hatcho miso, a dark, rich-flavored variety made at centuries-old breweries — this tour shows the production process and pairs it with a hands-on sushi roll-making session.",
            tourCard: { slug: "historic-miso-brewery-tour-and-sushi-roll-making-in-nagoya", title: "Historic Miso Brewery Tour and Sushi Roll Making in Nagoya", description: "A historic miso brewery tour with sushi roll making.", price: "From $124", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/historic-miso-brewery-tour-and-sushi-roll-making-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Nagoya's cuisine (miso katsu, miso ramen) is distinct from other regions of Japan — this tour is a good introduction before trying the local dishes." },
        ],
        faqs: [
          { q: "What is Hatcho miso?", a: "A dark, rich-flavored miso variety specific to Nagoya, made at centuries-old breweries." },
        ],
      };

    case 'is-inuyama-castle-day-trip-worth-it-nagoya':
      return {
        title: "Is the Inuyama Castle Day Trip Worth It from Nagoya?",
        description: "An honest look at the Inuyama Castle and Nakasendo post towns day trip from Nagoya.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194246/asiabylocals/tours/nagoya-nagoya-inuyama-castle-magome-juku-tsumago-juku-tour/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Inuyama Castle is one of Japan's oldest surviving original castle keeps, and this day trip pairs it with Magome-juku and Tsumago-juku, preserved Edo-period post towns along the historic Nakasendo trail — a genuinely different day from Nagoya's modern city sights.",
            tourCard: { slug: "inuyama-castle-full-day-tour", title: "Inuyama Castle & Nakasendo Post Towns Day Trip from Nagoya", description: "A day trip to Inuyama Castle and the Nakasendo post towns.", price: "From $95", duration: "10 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788194246/asiabylocals/tours/nagoya-nagoya-inuyama-castle-magome-juku-tsumago-juku-tour/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This is a full-day commitment covering multiple stops — a good pick if you want a historical contrast to Nagoya's industrial, modern character." },
        ],
        faqs: [
          { q: "What is special about Inuyama Castle?", a: "It's one of Japan's oldest surviving original castle keeps." },
        ],
      };

    case 'is-atsuta-shrine-tour-worth-it-nagoya':
      return {
        title: "Is the Atsuta Shrine and Sword Museum Tour Worth It in Nagoya?",
        description: "An honest look at Nagoya's Atsuta Shrine and sword museum guided tour, one of Japan's most sacred Shinto shrines, distinct from the city's castle sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/atsuta-shrine-and-sword-museum-guided-tour-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Atsuta Shrine is one of Japan's most sacred Shinto sites, said to house one of the three Imperial Regalia, paired here with a sword museum showcasing traditional Japanese blade craftsmanship — a genuinely different cultural depth from Nagoya Castle's modern-history focus.",
            tourCard: { slug: "atsuta-shrine-and-sword-museum-guided-tour-in-nagoya", title: "Atsuta Shrine and Sword Museum Guided Tour in Nagoya", description: "A guided tour of Atsuta Shrine and its sword museum.", price: "From $156", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/atsuta-shrine-and-sword-museum-guided-tour-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The shrine grounds are forested and peaceful, a good quiet contrast if you've just come from a busier city-center sight." },
        ],
        faqs: [
          { q: "Is the Atsuta Shrine tour worth it in Nagoya?", a: "Yes, for one of Japan's most sacred Shinto sites, a genuinely different cultural depth from Nagoya Castle's modern history." },
        ],
      };

    case 'is-ise-jingu-day-trip-worth-it-nagoya':
      return {
        title: "Is the Ise Jingu Shrine and Wedded Rocks Day Trip Worth It from Nagoya?",
        description: "An honest look at the Ise Jingu Shrine and wedded rocks day tour from Nagoya, visiting Japan's most important Shinto shrine complex.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ise-jingu-shrine-and-wedded-rocks-day-tour-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ise Jingu is widely considered Japan's most important Shinto shrine complex, paired here with the Meoto Iwa 'wedded rocks' coastal rock formation — a genuinely significant pilgrimage site and a scenic coastal stop, a completely different day from Nagoya's modern city sights.",
            tourCard: { slug: "ise-jingu-shrine-and-wedded-rocks-day-tour-in-nagoya", title: "Ise Jingu Shrine and Wedded Rocks Day Tour from Nagoya", description: "A day tour to Ise Jingu Shrine and the Meoto Iwa wedded rocks.", price: "From $98", duration: "10.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ise-jingu-shrine-and-wedded-rocks-day-tour-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a long day trip given the distance, so budget the full day rather than combining it with city sightseeing." },
        ],
        faqs: [
          { q: "Is the Ise Jingu day trip worth it from Nagoya?", a: "Yes, for visiting Japan's most important Shinto shrine complex, a genuinely significant pilgrimage site worth the long day trip." },
        ],
      };

    case 'is-legoland-japan-worth-it-nagoya':
      return {
        title: "Is LEGOLAND Japan Worth It in Nagoya?",
        description: "An honest look at the LEGOLAND Japan Resort and Sea Life Nagoya combo ticket, a family-friendly theme park distinct from Nagoya's castle and shrine sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/legoland-japan-resort-and-sea-life-nagoya-combo-ticketz-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "LEGOLAND Japan combined with the adjacent Sea Life Nagoya aquarium makes for a genuine family theme-park day, a complete change of pace from Nagoya's castle and shrine sightseeing — worth it specifically for families traveling with kids.",
            tourCard: { slug: "legoland-japan-resort-and-sea-life-nagoya-combo-ticketz-by-local-operator", title: "LEGOLAND Japan Resort and Sea Life Nagoya Combo Ticket", description: "A combo ticket for LEGOLAND Japan Resort and Sea Life Nagoya aquarium.", price: "From $72", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/legoland-japan-resort-and-sea-life-nagoya-combo-ticketz-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The combo ticket is a good value if you plan to do both attractions, since booking them separately usually costs more." },
        ],
        faqs: [
          { q: "Is LEGOLAND Japan worth it in Nagoya?", a: "Yes, especially for families with kids wanting a theme-park day, a complete change of pace from the city's historical sightseeing." },
        ],
      };

    case "nagoya-toyota-commemorative-museum-guided-tour":
      return {
        title: "Nagoya Toyota Commemorative Museum Guided Tour",
        description: "A guided tour of the Toyota Commemorative Museum of Industry and Technology, tracing the company's journey from automatic looms to cars.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-toyota-commemorative-museum-guided-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Housed in the group's original red-brick mill, with looms still running, a guide makes the through-line from automatic loom to hydrogen car genuinely coherent rather than a disconnected set of exhibits.",
            tourCard: { slug: "nagoya-toyota-commemorative-museum-guided-tour", title: "Nagoya Toyota Commemorative Museum Guided Tour", description: "A guided tour of the Toyota Commemorative Museum of Industry and Technology in Nagoya.", price: "From $113", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-toyota-commemorative-museum-guided-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Live loom demonstrations run on a schedule, so ask your guide to time the visit around one if you want to see the machinery in action.",
          },
        ],
        faqs: [
          { q: "Is the Toyota Commemorative Museum guided tour worth it in Nagoya?", a: "Yes, a guide makes the company's loom-to-car history genuinely coherent, rather than a disconnected set of exhibits." },
        ],
      };

    case "nagoya-tokugawa-art-museum-guided-tour":
      return {
        title: "Nagoya Tokugawa Art Museum Guided Tour",
        description: "A guided tour of the Tokugawa Art Museum, holding the Owari Tokugawa family's own possessions kept together for four centuries.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-tokugawa-art-museum-guided-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Owari Tokugawa family's armour, tea utensils, Noh costumes, and wedding trousseaus have been kept together for four centuries, and a guide explains how a warrior class transformed into a class of patrons, context that's easy to miss browsing the galleries alone.",
            tourCard: { slug: "nagoya-tokugawa-art-museum-guided-tour", title: "Nagoya Tokugawa Art Museum Guided Tour", description: "A guided tour of the Tokugawa Art Museum in Nagoya.", price: "From $129", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-tokugawa-art-museum-guided-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pair this with the nearby Tokugawa Garden for a fuller sense of the family's legacy beyond the museum collection alone.",
          },
        ],
        faqs: [
          { q: "Is the Tokugawa Art Museum guided tour worth it in Nagoya?", a: "Yes, a guide explains how a warrior class became a class of patrons, context easy to miss browsing the galleries alone." },
        ],
      };

    case "nagoya-osu-maid-cafe-experience":
      return {
        title: "Nagoya Osu Maid Cafe Experience",
        description: "A priority-entry maid cafe experience in Osu, Nagoya's shopping and anime district.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-osu-maid-cafe-experience/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A maid cafe is a genuinely distinctive piece of Japanese pop culture, and priority entry removes the hassle of a long wait, making this an easy, affordable addition to a visit to Osu's shopping arcades and anime shops.",
            tourCard: { slug: "nagoya-osu-maid-cafe-experience", title: "Nagoya Osu Maid Cafe Experience", description: "A priority-entry maid cafe experience in Nagoya's Osu district.", price: "From $33", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-osu-maid-cafe-experience/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Photography rules are typically strict inside — confirm what's allowed before you go in to avoid an awkward moment.",
          },
        ],
        faqs: [
          { q: "Is the Osu maid cafe experience worth it in Nagoya?", a: "Yes, it's an affordable, easy way to try a genuinely distinctive piece of Japanese pop culture while exploring Osu." },
        ],
      };

    case "nagoya-private-koto-lesson-with-musician":
      return {
        title: "Nagoya Private Koto Lesson with a Professional Musician",
        description: "A private koto lesson with a professional musician in a tatami room in Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-private-koto-lesson-with-musician/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning the koto, a traditional 13-stringed Japanese instrument, one-on-one from a professional musician in a genuine tatami room setting gives real hands-on insight into an instrument most visitors only ever hear, never play.",
            tourCard: { slug: "nagoya-private-koto-lesson-with-musician", title: "Nagoya Private Koto Lesson with Musician", description: "A private koto lesson with a professional musician in Nagoya.", price: "From $52", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-private-koto-lesson-with-musician/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No musical background is needed — the lesson starts from the absolute basics of posture and plucking technique.",
          },
        ],
        faqs: [
          { q: "Is the private koto lesson worth it in Nagoya?", a: "Yes, it gives genuine hands-on insight into an instrument most visitors only ever hear, never play themselves." },
        ],
      };

    case "nagoya-private-kyudo-archery-lesson-toyoake-dojo":
      return {
        title: "Nagoya Private Kyudo Archery Lesson at a Working Dojo in Toyoake",
        description: "A private kyudo (Japanese archery) lesson at a genuine working dojo in Toyoake, near Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-private-kyudo-archery-lesson-toyoake-dojo/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Training at a genuine working dojo, rather than a tourist-facing setup, gives real insight into kyudo as a meditative discipline, with proper instruction on form and breathing from the ground up.",
            tourCard: { slug: "nagoya-private-kyudo-archery-lesson-toyoake-dojo", title: "Nagoya Private Kyudo Archery Lesson at Toyoake Dojo", description: "A private kyudo archery lesson at a working dojo in Toyoake, near Nagoya.", price: "From $260", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-private-kyudo-archery-lesson-toyoake-dojo/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable, loose clothing you can move in — this is genuine physical practice at a real dojo, not a casual demonstration.",
          },
        ],
        faqs: [
          { q: "Is the kyudo archery lesson worth it in Nagoya?", a: "Yes, training at a genuine working dojo gives real insight into kyudo as a meditative discipline, not a tourist setup." },
        ],
      };

    case "nagoya-shinto-priest-shrine-maiden-experience":
      return {
        title: "Nagoya Shinto Priest or Shrine Maiden Experience at Wakaoe Shrine",
        description: "A hands-on experience dressing and performing as a Shinto priest or shrine maiden (miko) at Wakaoe Shrine in Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-shinto-priest-shrine-maiden-experience/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Dressing in genuine Shinto priest or shrine maiden robes at an active shrine, rather than a studio photo set, gives this experience real spiritual and cultural context beyond a standard costume rental.",
            tourCard: { slug: "nagoya-shinto-priest-shrine-maiden-experience", title: "Nagoya Shinto Priest or Shrine Maiden Experience", description: "A Shinto priest or shrine maiden experience at Wakaoe Shrine in Nagoya.", price: "From $52", duration: "105 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-shinto-priest-shrine-maiden-experience/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Approach this with genuine respect for the active shrine setting, not purely as a costume photo-op.",
          },
        ],
        faqs: [
          { q: "Is the Shinto priest or shrine maiden experience worth it in Nagoya?", a: "Yes, the active shrine setting gives it real spiritual and cultural context beyond a standard costume rental." },
        ],
      };

    case "nagoya-shimenawa-wreath-making-workshop":
      return {
        title: "Nagoya Shimenawa Wreath Making Workshop",
        description: "A hands-on workshop making a traditional shimenawa, the sacred rope wreath used in Shinto ritual and New Year decoration.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-shimenawa-wreath-making-workshop/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Shimenawa rope wreaths mark sacred spaces in Shinto practice and are a familiar New Year decoration across Japan, and making your own by hand gives genuine insight into a craft most visitors only see hanging at shrine entrances.",
            tourCard: { slug: "nagoya-shimenawa-wreath-making-workshop", title: "Nagoya Shimenawa Wreath Making Workshop", description: "A hands-on shimenawa wreath making workshop in Nagoya.", price: "From $52", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-shimenawa-wreath-making-workshop/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good short, affordable activity to pair with a shrine visit, since you'll immediately recognize shimenawa at the entrance afterward.",
          },
        ],
        faqs: [
          { q: "Is the shimenawa wreath making workshop worth it in Nagoya?", a: "Yes, it gives genuine insight into a craft most visitors only ever see hanging at shrine entrances." },
        ],
      };

    case "nagoya-sword-museum-admission-ticket":
      return {
        title: "Nagoya Touken Sword Museum Admission Ticket",
        description: "An admission ticket to the Nagoya Touken sword museum, which can display up to two hundred Japanese blades at once.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-sword-museum-admission-ticket/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Seeing up to two hundred genuine Japanese swords on display at once, at an admission price under twelve dollars, is a genuinely good value stop for anyone interested in traditional Japanese craftsmanship and metalwork.",
            tourCard: { slug: "nagoya-sword-museum-admission-ticket", title: "Nagoya Touken Sword Museum Admission Ticket", description: "An admission ticket to the Nagoya Touken sword museum.", price: "From $15", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/nagoya-sword-museum-admission-ticket/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good short, affordable add-on to pair with the nearby Atsuta Shrine or other central Nagoya sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the Nagoya sword museum worth it?", a: "Yes, at a low admission price, seeing up to two hundred genuine swords on display is genuinely good value." },
        ],
      };

    case "custom-fragrance-workshop-in-nagoya":
      return {
        title: "Is the Custom Fragrance Workshop Worth It in Nagoya?",
        description: "An honest look at the custom fragrance workshop in Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/custom-fragrance-workshop-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A quick, personal craft activity where you blend your own custom fragrance to take home, worth it as a short, relaxed stop rather than a major cultural activity — a good fit if you're already in Sakae or Osu and want something to add on.",
            tourCard: { slug: "custom-fragrance-workshop-in-nagoya", title: "Custom Fragrance Workshop in Nagoya", description: "A hands-on custom fragrance blending workshop.", price: "From $65", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/custom-fragrance-workshop-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check airline liquid restrictions before flying home with your finished fragrance.",
          },
        ],
        faqs: [
          { q: "Is the custom fragrance workshop worth it in Nagoya?", a: "Yes, as a short, relaxed personal craft add-on rather than a standalone major activity." },
        ],
      };

    case "nagoya-takoyaki-cooking-class":
      return {
        title: "Is the Takoyaki Cooking Class Worth It in Nagoya?",
        description: "An honest look at the takoyaki cooking class in Nagoya.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788734457/asiabylocals/tours/nagoya-takoyaki-cooking-class/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning the batter, the octopus filling, and the signature flip technique gives real insight into a dish most visitors only ever eat from a street stall, worth it for travelers who want a genuinely hands-on food experience rather than another sit-down meal.",
            tourCard: { slug: "nagoya-takoyaki-cooking-class", title: "Takoyaki from Scratch in Nagoya: Batter, Octopus and the Flip", description: "A hands-on takoyaki cooking class covering batter, filling and technique.", price: "From $104", duration: "2 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788734457/asiabylocals/tours/nagoya-takoyaki-cooking-class/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "The flip technique takes a few tries to get right — don't be discouraged if your first batch comes out uneven.",
          },
        ],
        faqs: [
          { q: "Is the takoyaki cooking class worth it in Nagoya?", a: "Yes, it's a genuinely hands-on way to learn a dish most visitors only ever eat from a street stall." },
        ],
      };

    case "osu-kannon-retro-shops-and-pop-culture-walk-in-nagoya":
      return {
        title: "Is the Osu Kannon, Retro Shops and Pop Culture Walk Worth It in Nagoya?",
        description: "An honest look at the Osu Kannon, retro shops and pop culture walking tour in Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/osu-kannon-retro-shops-and-pop-culture-walk-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This guided walk covers Osu Kannon temple alongside the district's retro shops and pop-culture stores with a guide pointing out what's actually worth stopping at, worth it for travelers who'd otherwise wander Osu's dense arcades without context on what they're looking at.",
            tourCard: { slug: "osu-kannon-retro-shops-and-pop-culture-walk-in-nagoya", title: "Osu Kannon, Retro Shops and Pop Culture Walk in Nagoya", description: "A guided walk through Osu Kannon temple, retro shops and pop-culture stores.", price: "From $143", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/osu-kannon-retro-shops-and-pop-culture-walk-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a bit of extra cash — the retro shops and pop-culture stores on this route are easy places to end up buying something.",
          },
        ],
        faqs: [
          { q: "Is the Osu Kannon, retro shops and pop culture walk worth it in Nagoya?", a: "Yes, a guide adds real context to Osu's dense arcades that's easy to miss wandering on your own." },
        ],
      };

    case "golden-palace-and-futuristic-oasis-walk-in-nagoya":
      return {
        title: "Is the Golden Palace and Futuristic Oasis Walk Worth It in Nagoya?",
        description: "An honest look at the golden palace and futuristic oasis walking tour in Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/golden-palace-and-futuristic-oasis-walk-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This walk pairs Nagoya Castle's golden shachihoko landmarks with a stop at the city's modern Oasis 21 structure, giving a genuine contrast between historic and contemporary Nagoya in one guided outing, worth it for travelers who want more context than wandering between the two sites alone would give.",
            tourCard: { slug: "golden-palace-and-futuristic-oasis-walk-in-nagoya", title: "Golden Palace and Futuristic Oasis Walk in Nagoya", description: "A guided walk covering Nagoya Castle's golden landmarks and the modern Oasis 21 structure.", price: "From $143", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/golden-palace-and-futuristic-oasis-walk-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable shoes — this is a longer walking route covering two distinct parts of the city.",
          },
        ],
        faqs: [
          { q: "Is the golden palace and futuristic oasis walk worth it in Nagoya?", a: "Yes, it gives a genuine contrast between historic and contemporary Nagoya in one guided outing." },
        ],
      };

    case "miso-factory-and-fox-statue-temple-eco-tour-from-nagoya-by-local-operator":
      return {
        title: "Is the Miso Factory and Fox Statue Temple Eco Tour Worth It in Nagoya?",
        description: "An honest look at the miso factory and fox statue temple eco tour from Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/miso-factory-and-fox-statue-temple-eco-tour-from-nagoya-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing a working miso factory visit with Toyokawa Inari's striking rows of fox statues gives a genuinely distinct combination of craft and culture outside the usual castle-and-Osu circuit, worth it for travelers wanting something different from the standard city sights.",
            tourCard: { slug: "miso-factory-and-fox-statue-temple-eco-tour-from-nagoya-by-local-operator", title: "Miso Factory and Fox Statue Temple Eco Tour from Nagoya by Local Operator", description: "An eco tour combining a miso factory visit with a fox statue temple near Nagoya.", price: "From $293", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/miso-factory-and-fox-statue-temple-eco-tour-from-nagoya-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come hungry — the miso factory stop usually includes tastings, so pace your other meals around it.",
          },
        ],
        faqs: [
          { q: "Is the miso factory and fox statue temple eco tour worth it in Nagoya?", a: "Yes, it pairs a working miso factory with the striking fox statues of Toyokawa Inari for a genuinely different day outside the usual city sights." },
        ],
      };

    case "choose-meieki-sakae-kanayama-or-osu-bar-hop-in-nagoya":
      return {
        title: "Is the Meieki, Sakae, Kanayama or Osu Bar Hop Worth It in Nagoya?",
        description: "An honest look at the choose-your-district bar hop tour in Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/choose-meieki-sakae-kanayama-or-osu-bar-hop-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Letting you pick your starting district — Meieki, Sakae, Kanayama or Osu — before hopping between local bars with a guide gets you into spots a solo night out would likely miss, worth it for travelers wanting a genuine evening out tailored to where they're already staying.",
            tourCard: { slug: "choose-meieki-sakae-kanayama-or-osu-bar-hop-in-nagoya", title: "Choose Meieki, Sakae, Kanayama or Osu Bar Hop in Nagoya", description: "A bar hopping tour in Nagoya with your choice of starting district.", price: "From $280", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/choose-meieki-sakae-kanayama-or-osu-bar-hop-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pick the district closest to your hotel when booking, since the route is built around that starting point.",
          },
        ],
        faqs: [
          { q: "Is the bar hop tour worth it in Nagoya?", a: "Yes, for a genuine local evening out built around whichever district you're staying in, getting you into bars a solo visitor would likely miss." },
        ],
      };

    case "tokoname-flexible-food-tour-from-centrair-or-town-center-in-nagoya":
      return {
        title: "Is the Tokoname Flexible Food Tour Worth It from Nagoya?",
        description: "An honest look at the Tokoname flexible food tour from Centrair or the town center.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tokoname-flexible-food-tour-from-centrair-or-town-center-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Starting the food tour from either Centrair airport or Tokoname's town center gives real flexibility around flight times, and the pottery town's food stops are a genuinely different outing from central Nagoya's food scene, worth it for travelers with a layover or an early flight who still want a proper meal.",
            tourCard: { slug: "tokoname-flexible-food-tour-from-centrair-or-town-center-in-nagoya", title: "Tokoname: Flexible Food Tour from Centrair or Town Center in Nagoya", description: "A flexible food tour through Tokoname starting from either Centrair airport or the town center.", price: "From $271", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tokoname-flexible-food-tour-from-centrair-or-town-center-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "If you're using this around a flight, confirm the exact pickup point with the operator, since Centrair and the town center are different starting locations.",
          },
        ],
        faqs: [
          { q: "Is the Tokoname food tour worth it from Nagoya?", a: "Yes, especially for travelers with a Centrair layover or early flight, since it starts flexibly from either the airport or the town center." },
        ],
      };

    case "samurai-kendo-practice-experience-in-nagoya":
      return {
        title: "Is the Samurai Kendo Practice Experience Worth It in Nagoya?",
        description: "An honest look at the samurai kendo practice experience in Nagoya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/samurai-kendo-practice-experience-in-nagoya/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Trying real kendo technique — stance, strikes, the bogu armor — gives a hands-on feel for Japanese swordsmanship that watching a demonstration doesn't, worth it for travelers wanting an active cultural experience distinct from Nagoya's other samurai-themed tours.",
            tourCard: { slug: "samurai-kendo-practice-experience-in-nagoya", title: "Samurai Kendo Practice Experience in Nagoya", description: "A hands-on kendo practice session covering stance, strikes and armor in Nagoya.", price: "From $148", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/samurai-kendo-practice-experience-in-nagoya/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear loose, comfortable clothing you can move in under the practice armor.",
          },
        ],
        faqs: [
          { q: "Is the kendo practice experience worth it in Nagoya?", a: "Yes, for a genuinely hands-on feel for Japanese swordsmanship that a demonstration alone wouldn't give." },
        ],
      };

    default:
      return null;
  }
}
