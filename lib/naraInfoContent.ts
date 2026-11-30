// Nara authority pages (2026-08). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getNaraInfoContent() -> getCityInfoContent().
import type { CityInfoData } from './cityInfoContent';

const TOUR_CARD_DEER = {
  slug: 'nara-park-walking-tour',
  title: "Nara: Deer Park, Todai-ji Temple, & Great Buddha Walking Tour",
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 30.32',
  duration: '2.5 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788031886/asiabylocals/tours/nara-deer-park-todaiji-walking-tour/img0.jpg',
};

const TOUR_CARD_MORNING = {
  slug: 'nara-park-morning-tour',
  title: 'Nara Early Morning Deer Park & Todai-ji Walk (Beat the Crowds)',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 48.73',
  duration: '4 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788031879/asiabylocals/tours/nara-early-morning-tour/img0.jpg',
};

const TOUR_CARD_KIMONO = {
  slug: 'naramachi-old-town-mini-tour',
  title: 'Nara Kimono Rental & Traditional Tea Ceremony Experience',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 57.72',
  duration: '1.5 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788031909/asiabylocals/tours/nara-kimono-tea-ceremony-experience/img0.jpg',
};

const TOUR_CARD_DEEP = {
  slug: 'yakushi-ji-temple-spiritual-tour',
  title: 'Deep Nara: Private Temple & Mountain Escape Beyond the Deer Park',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 497.80',
  duration: '8 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788031897/asiabylocals/tours/nara-deep-temple-mountain-escape/img0.png',
};


const TOUR_CARD_KASUGA = {
  slug: 'kasuga-taisha-morning-tour',
  title: 'Nara Morning Trip from Kyoto by Coach: Kasuga Taisha, Deer Park and the Great Buddha',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 90',
  duration: '4 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788084416/asiabylocals/tours/nara-from-kyoto-nara-guided-morning-tour/img0.png',
};

const TOUR_CARD_UNESCO = {
  slug: 'kintetsu-nara-station-guided-tour',
  title: 'Nara in Three UNESCO Sites: Kofuku-ji, Todai-ji and Kasuga Taisha',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 87',
  duration: '3 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788084380/asiabylocals/tours/nara-nara-3-unesco-sites-tour-with-big-buddha-deer/img0.jpg',
};

const TOUR_CARD_MOCHI = {
  slug: 'nara-park-walking-walking-tour',
  title: 'Nara Walking Tour: Sacred Deer, the Great Buddha and Naramachi Mochi',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 59',
  duration: '4 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788084467/asiabylocals/tours/nara-nara-deer-great-buddha-traditional-mochi-tasting/img0.jpg',
};

const TOUR_CARD_SAKE = {
  slug: 'kintetsu-nara-station-walking-tour',
  title: 'Nara Sake Walk: Tastings, Specialty Shops and Back Streets',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 128',
  duration: '3 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788084430/asiabylocals/tours/nara-nara-sake-walk-brewery-visit-tastings-local-streets/img0.jpg',
};

const TOUR_CARD_YOSHINO = {
  slug: 'kimpusenji-temple-full-day-tour',
  title: 'Mt Yoshino Cherry Blossom Day Trip from Osaka with Blue Symphony Train',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 178',
  duration: '8 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788086099/asiabylocals/tours/nara-direct-nara-30-000-cherry-blossom-tour-to-mt-yoshin/img0.webp',
};

const TOUR_CARD_YOSHINO_AUT = {
  slug: 'kimpusenji-temple-symphony-full-day-tour',
  title: 'Mount Yoshino Autumn Foliage Day Trip by Blue Symphony Train from Osaka',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 166',
  duration: '8 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788086203/asiabylocals/tours/nara-direct-autumn-in-japan-nara-fall-foliage-tour-from-/img0.webp',
};

const TOUR_CARD_BIKE = {
  slug: 'nara-park-beaten-bike-tour',
  title: "Nara E-Bike Tour: Todai-ji, Deer Park & Off-the-Beaten-Path Knife Shop",
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 63',
  duration: '3 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788083800/asiabylocals/tours/nara-ebike-highlights-tour/img0.jpg',
};

const TOUR_CARD_MORNING2 = {
  slug: 'nara-park-morning-morning-tour',
  title: 'Early Morning Nara from Kyoto: Deer Park, Kasuga Taisha & the Great Buddha',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 70',
  duration: '5 hours',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788086074/asiabylocals/tours/nara-direct-nara-morning-tour-from-kyoto-deer-park-todai/img0.webp',
};

const TOUR_CARD_TATAMI = {
  slug: 'nara-townhouse-mini-tour',
  title: 'Make Your Own Mini Tatami Mat in a Nara Townhouse, with Tea and Sweets',
  description: 'A top-rated Nara experience, bookable directly through AsiaByLocals.',
  price: 'From USD 49',
  duration: '1 hour',
  image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788084350/asiabylocals/tours/nara-nara-tatami-making-workshop-with-tea-and-sweets/img0.jpg',
};


const TOUR_CARD_NARA_CALLIG = {
    slug: 'nara-japanese-calligraphy-experience',
    title: "Japanese Calligraphy in Nara",
    description: 'An hour with a professional calligrapher, your work mounted on a shikishi board.',
    price: 'From $43',
    duration: '1 hour',
    image: 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788734165/asiabylocals/tours/nara-japanese-calligraphy-experience/img0.jpg',
};

export function getNaraInfoContent(slug: string): CityInfoData | null {
  switch (slug) {
    case 'best-time-to-visit-nara':
      return {
        title: 'The Best Time to Visit Nara: A Season-by-Season Guide',
        seoTitle: 'Best Time to Visit Nara',
        description: 'When to visit Nara for the deer, the crowds, cherry blossom and autumn colour — an honest month-by-month breakdown.',
        fastFacts: [
          { icon: 'calendar', label: 'Founded', value: '710 CE, as Heijo-kyo, Japan\'s first permanent capital' },
          { icon: 'flower', label: 'Cherry blossom', value: 'Late March to early April, Nara Park and Yoshinoyama' },
          { icon: 'leaf', label: 'Autumn colour', value: 'Mid-to-late November, peaking around Nara Park and Todai-ji' },
          { icon: 'sun', label: 'Deer rutting season', value: 'October-December — bucks are more aggressive; Nara city issues an annual warning' },
        ],
        sections: [
          {
            title: 'Nara Is a Day Trip Almost Everyone Does — Time It to Avoid the Crush',
            icon: 'calendar-days',
            content: "Nara sits roughly 45 minutes from Kyoto and 40 minutes from Osaka by train, which makes it one of the most common day trips in the Kansai region — and also one of the most crowded by early afternoon. Tour buses from both cities converge on Nara Park and Todai-ji between about 11am and 3pm, when the approach to the Great Buddha Hall can genuinely bottleneck. The single biggest lever you have isn't the season, it's the hour: arrive before 9:30am or after 3:30pm and the same sights feel completely different.\n\nThat said, season does matter. Nara has no rainy-season or typhoon concerns that would push you away from a date, but it does have two genuine peaks worth planning around — cherry blossom and autumn colour — and one genuine reason for caution, deer rutting season.",
            tourCard: TOUR_CARD_MORNING,
          },
          {
            title: 'Spring: Cherry Blossom and the Best All-Round Weather',
            icon: 'flower',
            content: "Late March into early April brings cherry blossom to Nara Park itself, with the deer wandering beneath pink canopies — a genuinely striking combination you don't get in Kyoto's more manicured gardens. Temperatures in April sit comfortably in the high teens Celsius, making it the most pleasant month to be walking around outdoors all day. The trade-off is that this is also peak domestic travel season in Japan, so hotels in nearby Kyoto and Osaka book up and Nara Park itself is busiest during exactly this window.\n\nFor blossom further afield, Yoshinoyama, about an hour south of central Nara, is one of Japan's most famous cherry blossom mountains, with over 30,000 trees blooming in a staggered wave up the slopes from early to mid April. It's a serious day trip in its own right, not a Nara Park add-on.",
            tourCard: TOUR_CARD_DEER,
          },
          {
            title: 'Autumn: Quieter Than Spring, Arguably Better Light',
            icon: 'leaf',
            content: "Mid-to-late November is Nara's autumn colour peak, when the maples around Todai-ji, Kasuga Taisha and Nara Park turn deep red and gold against the temples' dark wood. Crowds are real here too, but generally lighter than the cherry blossom weeks, and the cooler air — daytime highs around 15-18°C — makes the walking between sights more comfortable than a humid summer visit. This is our pick for the best overall balance of weather, light and crowd levels.",
            tourCard: TOUR_CARD_DEEP,
          },
          {
            title: 'Summer and the Deer Rutting Season Warning',
            icon: 'sun',
            content: "July and August in Nara are hot and humid, typically in the low-to-mid 30s°C, and while the deer and temples are unaffected, walking the full loop from Kintetsu Nara Station to Kasuga Taisha in midday heat is genuinely tiring. Early morning visits matter even more in summer for comfort, not just crowds.\n\nOne thing worth knowing regardless of when you visit: October through December is rutting season for Nara's sika deer, and Nara city issues an annual public warning that bucks become notably more aggressive during this window, occasionally headbutting or charging visitors, particularly around feeding. It doesn't mean avoid Nara in autumn — the colour is excellent and incidents are a small minority of encounters — but keep children back from bucks with antlers, and follow the same caution locals do: don't run, don't tease with crackers, and back away calmly if a deer squares up.",
            tourCard: TOUR_CARD_KIMONO,
          },
        ],
        faqs: [
          { q: 'Is Nara worth visiting outside cherry blossom or autumn?', a: 'Yes — Todai-ji and the deer park are the draw year-round, and outside the two peak color windows you get noticeably lighter crowds for the same core experience. Winter (December-February) is the quietest and coldest, with occasional light snow dusting the temple roofs, which photographs beautifully and is rarely photographed by other tourists simply because fewer people come then.' },
          { q: 'How many hours do I actually need in Nara?', a: 'Nara Park, Todai-ji and Kasuga Taisha comfortably fill 3-4 hours of walking. Add Naramachi\'s old merchant quarter and you\'re looking at a full day, which is exactly how most Kyoto- or Osaka-based visitors treat it — one day trip covers the essentials.' },
          { q: 'Are the deer dangerous?', a: 'Generally no — they\'re genuinely tame from centuries of contact with visitors — but they are wild animals, not pets. They can nip at clothing, bags or hands holding crackers, and bucks get more assertive during the October-December rutting season. Keep crackers out of sight until you\'re ready to feed, and don\'t corner or chase a deer for a photo.' },
          { q: 'Is Nara better as a day trip from Kyoto or Osaka?', a: 'Both work almost equally well — Kyoto is about 45 minutes by JR or Kintetsu, Osaka about 40 minutes by Kintetsu from Namba. If you\'re short on time, Osaka\'s Kintetsu line is marginally faster and drops you closer to Nara Park.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is Nara worth visiting outside cherry blossom or autumn?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — Todai-ji and the deer park are the draw year-round, and outside the two peak color windows you get noticeably lighter crowds for the same core experience. Winter (December-February) is the quietest and coldest, with occasional light snow dusting the temple roofs, which photographs beautifully and is rarely photographed by other tourists simply because fewer people come then."}}, {"@type": "Question", "name": "How many hours do I actually need in Nara?", "acceptedAnswer": {"@type": "Answer", "text": "Nara Park, Todai-ji and Kasuga Taisha comfortably fill 3-4 hours of walking. Add Naramachi's old merchant quarter and you're looking at a full day, which is exactly how most Kyoto- or Osaka-based visitors treat it — one day trip covers the essentials."}}, {"@type": "Question", "name": "Are the deer dangerous?", "acceptedAnswer": {"@type": "Answer", "text": "Generally no — they're genuinely tame from centuries of contact with visitors — but they are wild animals, not pets. They can nip at clothing, bags or hands holding crackers, and bucks get more assertive during the October-December rutting season. Keep crackers out of sight until you're ready to feed, and don't corner or chase a deer for a photo."}}, {"@type": "Question", "name": "Is Nara better as a day trip from Kyoto or Osaka?", "acceptedAnswer": {"@type": "Answer", "text": "Both work almost equally well — Kyoto is about 45 minutes by JR or Kintetsu, Osaka about 40 minutes by Kintetsu from Namba. If you're short on time, Osaka's Kintetsu line is marginally faster and drops you closer to Nara Park."}}]}]},
        heroImage: TOUR_CARD_DEER.image,
      };

    case 'nara-deer-park-guide':
      return {
        title: "Nara Park's Sacred Deer: A Practical Visitor's Guide",
        seoTitle: 'Nara Deer Park Guide',
        description: "How to feed Nara's deer safely, what shika senbei crackers cost, and the Shinto history behind why over a thousand wild deer roam freely through the city.",
        fastFacts: [
          { icon: 'map', label: 'Park size', value: '660 hectares, home to over 1,000 free-roaming sika deer' },
          { icon: 'wallet', label: 'Deer crackers', value: 'Shika senbei sold by licensed vendors, roughly ¥200 a stack' },
          { icon: 'calendar', label: 'Protected status', value: 'Designated a National Natural Treasure in 1957' },
          { icon: 'alert-triangle', label: 'Caution window', value: 'October-December rutting season — bucks are more assertive' },
        ],
        sections: [
          {
            title: 'Why Nara Has Wild Deer Roaming the Streets',
            icon: 'info',
            content: "According to Shinto legend, the deity Takemikazuchi arrived in Nara riding a white deer to guard the newly built capital in 768 CE, when Kasuga Taisha shrine was founded. From that point, the sika deer of Nara were considered sacred messengers of the gods, and killing one was a capital offense for over a thousand years of the city's history. That protected status shaped the deer's behaviour over centuries of safe contact with people — this is why Nara's deer are so unusually calm around humans compared with wild deer almost anywhere else in the world.\n\nToday they're formally protected as a National Natural Treasure, designated in 1957, and the population is managed but not confined — they move freely between the park, the temple grounds and the surrounding streets, including occasionally into shopfronts and train station forecourts.",
            tourCard: TOUR_CARD_DEER,
          },
          {
            title: 'Feeding the Deer: What to Actually Do',
            icon: 'gift',
            content: "Shika senbei, plain rice crackers made specifically for the deer (they contain no sugar or salt, unlike human snacks), are sold from small carts throughout the park by licensed vendors for around ¥200 a stack. The deer recognise the cracker's distinctive colour and shape from meters away, and many will bow their heads before taking one — a behaviour that developed from repeated positive reinforcement with visitors, not a trained trick in the traditional sense.\n\nThe practical advice locals give matches common sense: buy crackers from an actual vendor rather than feeding the deer anything else, don't wave a cracker around to tease a deer, and once you're holding crackers expect to be surrounded quickly — deer can and do nip at bags, pockets or hands that they can smell food in, even after the crackers are gone. If you don't want the attention, keep any paper bags or visible food out of sight.",
            tourCard: TOUR_CARD_MORNING,
          },
          {
            title: 'The Rutting Season Warning, and General Deer Etiquette',
            icon: 'alert-triangle',
            content: "Nara city puts out a public advisory every year covering October through December, the deer's mating season, when bucks with fully grown antlers become measurably more aggressive and territorial. Local reports of headbutting or charging incidents rise noticeably in this window, and it isn't limited to bucks with visible antlers — startled or crowded deer of either sex can react defensively at any time of year.\n\nSensible etiquette: don't run near deer, don't corner one for a photo, keep small children within reach rather than letting them approach alone, and if a deer lowers its head and stares at you, back away slowly rather than turning your back and walking off quickly. None of this should put you off — millions of visitors interact with the deer safely every year — it's simply the difference between treating them as photogenic wildlife (which they are) versus tame pets (which they aren't).",
            tourCard: TOUR_CARD_DEEP,
          },
        ],
        faqs: [
          { q: 'Do I need to buy crackers to see the deer?', a: 'No — the deer are visible throughout the park regardless, wandering freely near the paths, Todai-ji and Kasuga Taisha. Crackers just get you closer interaction and the bowing behaviour; plenty of visitors enjoy watching without feeding at all.' },
          { q: 'Can the deer actually hurt you?', a: 'Minor nips and bumps happen and are the most common complaint, usually from deer trying to get at crackers rather than genuine aggression. Serious injuries are rare but not zero, particularly from bucks during the October-December rutting season — treat them as wild animals and keep a sensible distance when not actively feeding.' },
          { q: 'Are the deer only in Nara Park itself?', a: "No — they range through the surrounding streets, the approach to Todai-ji and Kasuga Taisha, and occasionally into Naramachi's lanes or even train station forecourts. Nara Park is simply where the highest concentration gathers, especially near the cracker vendors." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Do I need to buy crackers to see the deer?", "acceptedAnswer": {"@type": "Answer", "text": "No — the deer are visible throughout the park regardless, wandering freely near the paths, Todai-ji and Kasuga Taisha. Crackers just get you closer interaction and the bowing behaviour; plenty of visitors enjoy watching without feeding at all."}}, {"@type": "Question", "name": "Can the deer actually hurt you?", "acceptedAnswer": {"@type": "Answer", "text": "Minor nips and bumps happen and are the most common complaint, usually from deer trying to get at crackers rather than genuine aggression. Serious injuries are rare but not zero, particularly from bucks during the October-December rutting season — treat them as wild animals and keep a sensible distance when not actively feeding."}}, {"@type": "Question", "name": "Are the deer only in Nara Park itself?", "acceptedAnswer": {"@type": "Answer", "text": "No — they range through the surrounding streets, the approach to Todai-ji and Kasuga Taisha, and occasionally into Naramachi's lanes or even train station forecourts. Nara Park is simply where the highest concentration gathers, especially near the cracker vendors."}}]}]},
        heroImage: TOUR_CARD_DEER.image,
      };

    case 'todai-ji-temple-guide':
      return {
        title: "Todai-ji Temple: The Great Buddha Hall Visitor's Guide",
        seoTitle: 'Todai-ji Temple Guide',
        description: "The history of Todai-ji's 15-metre bronze Great Buddha, why the Daibutsuden was once the largest wooden building on Earth, and what to actually look for inside.",
        fastFacts: [
          { icon: 'calendar', label: 'Built', value: '752 CE, commissioned by Emperor Shomu' },
          { icon: 'ruler', label: 'Great Buddha height', value: 'Roughly 15 metres, one of the largest bronze Buddha statues in the world' },
          { icon: 'home', label: 'Daibutsuden', value: "Rebuilt 1709 at two-thirds its original width, yet still one of the world's largest wooden buildings" },
          { icon: 'ticket', label: 'Entry', value: 'Paid entry to the Great Buddha Hall, typically open year-round with seasonal hour changes' },
        ],
        sections: [
          {
            title: 'Why Emperor Shomu Built the World\'s Largest Bronze Buddha',
            icon: 'landmark',
            content: "Todai-ji was commissioned in the 740s by Emperor Shomu, partly as a response to a run of famines, epidemics and political unrest that shook Nara-period Japan, and partly to establish Buddhism as a unifying, protective force across the country. The centrepiece, the Daibutsu, a seated bronze Buddha now standing roughly 15 metres tall, was cast in stages and formally dedicated in 752 CE in a ceremony attended by dignitaries from across East Asia — one of the most significant religious events of the era. Casting a bronze statue at that scale with 8th-century technology required an enormous share of the country's copper and tin reserves, and the project is often cited by historians as having strained the Nara-period economy.",
            tourCard: TOUR_CARD_MORNING,
          },
          {
            title: 'The Daibutsuden: Once the Largest Wooden Building on Earth',
            icon: 'home',
            content: "The hall enclosing the Great Buddha, the Daibutsuden, has burned down and been rebuilt twice across Todai-ji's history, most recently in 1709 after a 1567 fire. The current structure is actually about two-thirds the width of the original 8th-century hall — and it is still one of the largest wooden buildings in the world, which gives a sense of just how much larger the original must have been. Inside, the scale is disorienting in person: photographs don't convey how small visitors look standing at the Buddha's feet, and the hand alone is taller than an adult.\n\nA well-known detail inside the hall is a wooden pillar with a hole cut through its base, said to be exactly the size of the Great Buddha's nostril. Local tradition holds that anyone who crawls through it is guaranteed enlightenment — in practice it's mostly children and flexible adults who try, and it's a genuinely fun, low-stakes stop rather than a serious ritual.",
            tourCard: TOUR_CARD_DEER,
          },
          {
            title: 'Beyond the Great Buddha Hall',
            icon: 'map-pin',
            content: "Todai-ji's grounds extend well beyond the Daibutsuden. The Nandaimon, the Great South Gate, houses two fierce wooden guardian statues (Nio) carved in the 13th century by the sculptor Unkei and his workshop, considered among the finest examples of Kamakura-period sculpture in Japan. Further into the grounds, Nigatsu-do hall sits on a hillside with one of the best elevated views over Nara Park, and is far less crowded than the main hall — worth the short uphill walk if you have time after the Daibutsu.",
            tourCard: TOUR_CARD_DEEP,
          },
        ],
        faqs: [
          { q: 'How long should I spend at Todai-ji?', a: 'Budget 45 minutes to an hour for the Great Buddha Hall itself, plus another 20-30 minutes if you walk up to Nigatsu-do for the hillside view. It sits directly within the Nara Park deer-roaming area, so most visitors combine it naturally with feeding the deer on the walk in.' },
          { q: 'Is Todai-ji crowded?', a: "Yes, particularly from late morning through mid-afternoon and during cherry blossom and autumn colour season. Arriving at opening time or after 3:30pm noticeably thins the crowd around the Great Buddha itself." },
          { q: 'What is the pillar with the hole in it?', a: "It's a wooden support pillar inside the Daibutsuden with a hole cut through its base, said to match the exact dimensions of the Great Buddha's nostril. Local tradition says crawling through guarantees enlightenment in your next life — it's a popular, good-natured photo stop, especially for kids and smaller adults." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "How long should I spend at Todai-ji?", "acceptedAnswer": {"@type": "Answer", "text": "Budget 45 minutes to an hour for the Great Buddha Hall itself, plus another 20-30 minutes if you walk up to Nigatsu-do for the hillside view. It sits directly within the Nara Park deer-roaming area, so most visitors combine it naturally with feeding the deer on the walk in."}}, {"@type": "Question", "name": "Is Todai-ji crowded?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, particularly from late morning through mid-afternoon and during cherry blossom and autumn colour season. Arriving at opening time or after 3:30pm noticeably thins the crowd around the Great Buddha itself."}}, {"@type": "Question", "name": "What is the pillar with the hole in it?", "acceptedAnswer": {"@type": "Answer", "text": "It's a wooden support pillar inside the Daibutsuden with a hole cut through its base, said to match the exact dimensions of the Great Buddha's nostril. Local tradition says crawling through guarantees enlightenment in your next life — it's a popular, good-natured photo stop, especially for kids and smaller adults."}}]}]},
        heroImage: TOUR_CARD_MORNING.image,
      };

    case 'nara-day-trip-from-kyoto-osaka':
      return {
        title: 'Nara Day Trip from Kyoto or Osaka: Trains, Timing and Logistics',
        seoTitle: 'Nara Day Trip from Kyoto or Osaka',
        description: 'JR vs Kintetsu, journey times, and how to plan a Nara day trip from either Kyoto or Osaka without wasting half the day in transit.',
        fastFacts: [
          { icon: 'train', label: 'From Kyoto', value: 'About 45 min via JR Nara Line or Kintetsu Kyoto Line' },
          { icon: 'train', label: 'From Osaka', value: 'About 35-40 min via Kintetsu Nara Line from Namba' },
          { icon: 'clock', label: 'Time needed in Nara', value: '4-6 hours covers Nara Park, Todai-ji, Kasuga Taisha and Naramachi' },
          { icon: 'map-pin', label: 'Main station', value: 'Kintetsu Nara Station — closer to Nara Park than JR Nara Station' },
        ],
        sections: [
          {
            title: 'JR or Kintetsu: Which Line to Take',
            icon: 'train',
            content: "From Kyoto, the JR Nara Line runs directly to JR Nara Station in about 45 minutes on the faster Miyakoji Rapid service, and is covered by the Japan Rail Pass if you're holding one. The Kintetsu Kyoto Line also connects Kyoto to Nara in a similar time, arriving instead at Kintetsu Nara Station, which sits noticeably closer to Nara Park's main entrance — a genuinely useful difference if you're walking rather than taking a taxi.\n\nFrom Osaka, most visitors depart from Namba on the Kintetsu Nara Line, which reaches Kintetsu Nara Station in as little as 35-40 minutes on the limited express and is the fastest, most direct route from central Osaka. There's also a JR option from Osaka Station via the Yamatoji Line, useful mainly if you're already near JR Osaka rather than Namba.",
            tourCard: TOUR_CARD_MORNING,
          },
          {
            title: 'Building a Realistic Day-Trip Schedule',
            icon: 'clock',
            content: "A comfortable day trip runs: depart your base by 8-8:30am, arrive Nara by 9-9:15am, and spend the morning at Nara Park and Todai-ji before the tour-bus crowds peak around 11am. Break for lunch in Naramachi's old merchant quarter, then either continue on to Kasuga Taisha or explore Naramachi's craft shops and cafes in the afternoon, before heading back to Kyoto or Osaka by early evening.\n\nThat schedule leaves Nara feeling unrushed rather than a box-ticking sprint, which is the most common complaint from visitors who try to combine Nara with another full city in the same day. If you only have a half day free, prioritise Nara Park and Todai-ji — they're the two sights genuinely worth the trip on their own — and treat Kasuga Taisha and Naramachi as bonuses if time allows.",
            tourCard: TOUR_CARD_DEER,
          },
        ],
        faqs: [
          { q: 'Can I do Nara and Kyoto in the same day?', a: "It's possible but tight — Nara alone deserves at least 4-5 hours to be worthwhile, which leaves little of the day for a second city on top of transit time. Most visitors treat Nara as its own full day trip rather than splitting it with Kyoto sightseeing on the same date." },
          { q: 'Is Kintetsu or JR better for a Nara day trip?', a: 'Kintetsu Nara Station is closer to Nara Park, which matters if you\'re walking, while JR is the better choice if you already hold a Japan Rail Pass, since Kintetsu isn\'t covered by it. Journey times from Kyoto are similar either way.' },
          { q: 'Do I need to book train tickets in advance?', a: 'No — both the JR Nara Line and Kintetsu Nara Line run frequent regular services throughout the day, and you can simply buy a ticket or tap an IC card (like ICOCA or Suica) at the station without reservations.' },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Can I do Nara and Kyoto in the same day?", "acceptedAnswer": {"@type": "Answer", "text": "It's possible but tight — Nara alone deserves at least 4-5 hours to be worthwhile, which leaves little of the day for a second city on top of transit time. Most visitors treat Nara as its own full day trip rather than splitting it with Kyoto sightseeing on the same date."}}, {"@type": "Question", "name": "Is Kintetsu or JR better for a Nara day trip?", "acceptedAnswer": {"@type": "Answer", "text": "Kintetsu Nara Station is closer to Nara Park, which matters if you're walking, while JR is the better choice if you already hold a Japan Rail Pass, since Kintetsu isn't covered by it. Journey times from Kyoto are similar either way."}}, {"@type": "Question", "name": "Do I need to book train tickets in advance?", "acceptedAnswer": {"@type": "Answer", "text": "No — both the JR Nara Line and Kintetsu Nara Line run frequent regular services throughout the day, and you can simply buy a ticket or tap an IC card (like ICOCA or Suica) at the station without reservations."}}]}]},
        heroImage: TOUR_CARD_DEEP.image,
      };

    case 'nara-half-day-itinerary':
      return {
        title: 'Nara in Half a Day: A Realistic Hour-by-Hour Itinerary',
        seoTitle: 'Nara Half-Day Itinerary',
        description: 'A realistic 4-hour Nara itinerary covering Nara Park, Todai-ji and Kasuga Taisha, timed for when you only have half a day.',
        fastFacts: [
          { icon: 'clock', label: 'Total time', value: 'About 4 hours, Kintetsu Nara Station to Kasuga Taisha and back' },
          { icon: 'footprints', label: 'Walking distance', value: 'Roughly 3-4 km round trip, entirely on foot' },
          { icon: 'sunrise', label: 'Best start time', value: 'Before 9:30am to beat the tour-bus crowds' },
        ],
        sections: [
          {
            title: 'Hour by Hour',
            icon: 'clock',
            content: "**Hour 1 — Kintetsu Nara Station to Nara Park:** Start at the station and walk roughly 15 minutes into Nara Park itself. This is your best window with the deer, before crowds and heat build — buy a stack of shika senbei from a licensed vendor if you want to feed them, and budget real time here rather than rushing through.\n\n**Hour 2 — Todai-ji:** Continue to Todai-ji and its Great Buddha Hall, the single most important stop in Nara. Give the Daibutsu itself 30-40 minutes, then, if your legs are willing, the short uphill walk to Nigatsu-do for a quieter elevated view over the park.\n\n**Hour 3 — Kasuga Taisha approach:** Walk the stone-lantern-lined path toward Kasuga Taisha, Nara's most important Shinto shrine, founded in 768 CE and famous for its thousands of donated bronze and stone lanterns. You don't need to go deep into the shrine complex on a half-day schedule — the walk itself, through forest and lanterns, is much of the experience.\n\n**Hour 4 — Naramachi or return:** With time left, detour into Naramachi's old merchant quarter for a coffee or light lunch in a converted Edo-period townhouse, then head back to Kintetsu Nara Station for your return train.",
            tourCard: TOUR_CARD_DEER,
          },
        ],
        faqs: [
          { q: 'Is 4 hours really enough for Nara?', a: "It covers the essentials comfortably — Nara Park, Todai-ji and the walk to Kasuga Taisha — but you'll be moving at a steady pace rather than lingering. If you can stretch to a full day, add proper time in Naramachi and consider a guided tour so you're not spending part of your limited hours navigating." },
          { q: 'What should I skip if I only have 3 hours?', a: 'Cut the walk to Kasuga Taisha and Naramachi, and focus entirely on Nara Park and Todai-ji — those two alone are worth the trip and can be done unhurried in about 2.5-3 hours including deer time.' },
          { q: 'Should I book a guide for a half-day visit?', a: "It genuinely helps on a tight schedule — a guide keeps the route efficient and adds historical context you'd otherwise miss reading signage on the move, which matters more when time is short than when you have a full day to explore at your own pace." },
        ],
        jsonLd: {"@context": "https://schema.org", "@graph": [{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is 4 hours really enough for Nara?", "acceptedAnswer": {"@type": "Answer", "text": "It covers the essentials comfortably — Nara Park, Todai-ji and the walk to Kasuga Taisha — but you'll be moving at a steady pace rather than lingering. If you can stretch to a full day, add proper time in Naramachi and consider a guided tour so you're not spending part of your limited hours navigating."}}, {"@type": "Question", "name": "What should I skip if I only have 3 hours?", "acceptedAnswer": {"@type": "Answer", "text": "Cut the walk to Kasuga Taisha and Naramachi, and focus entirely on Nara Park and Todai-ji — those two alone are worth the trip and can be done unhurried in about 2.5-3 hours including deer time."}}, {"@type": "Question", "name": "Should I book a guide for a half-day visit?", "acceptedAnswer": {"@type": "Answer", "text": "It genuinely helps on a tight schedule — a guide keeps the route efficient and adds historical context you'd otherwise miss reading signage on the move, which matters more when time is short than when you have a full day to explore at your own pace."}}]}]},
        heroImage: TOUR_CARD_MORNING.image,
      };

    case "kasuga-taisha-guide":
      return {
        title: "Kasuga Taisha: The Lantern Shrine, and the Two Nights They Are Lit",
        seoTitle: "Kasuga Taisha Guide",
        description: "Three thousand lanterns, but they are lit on only three nights a year. What Kasuga Taisha actually looks like on a normal day, and how to see the ones that are always burning.",
        fastFacts: [
          { icon: "calendar", label: "Founded", value: "768 CE, as the tutelary shrine of the Fujiwara clan" },
          { icon: "flame", label: "Lanterns", value: "About 3,000 — roughly 2,000 stone, 1,000 bronze, donated over 800 years" },
          { icon: "sparkles", label: "Lit on", value: "3 February (Setsubun Mantoro) and 14–15 August (Chugen Mantoro) only" },
          { icon: "ticket", label: "Grounds", value: "Free to enter; the inner offering hall and Man'yo garden are paid" },
        ],
        sections: [
          {
            title: "The Photograph You Have Seen Is Three Nights a Year",
            icon: "flame",
            content: "Nearly every image of Kasuga Taisha that circulates online shows the same thing: hundreds of bronze lanterns glowing along a vermilion corridor, or stone lanterns burning in the dark under cedar trees. It is a genuinely extraordinary sight, and it is also the single most misleading picture in Nara tourism, because those lanterns are lit on **three nights of the year** and no others.\n\nThe two festivals are Setsubun Mantoro, on 3 February, and Chugen Mantoro, on 14 and 15 August. On those nights all roughly 3,000 lanterns are lit at once — the stone ones lining the approach from the Ninotorii gate up to the main sanctuary, the bronze ones hanging along the painted corridors. Outside those dates the lanterns are still there, still beautiful, but unlit: weathered stone under moss, green-black bronze in the shade.\n\nThis is worth knowing before you plan, not after. If the lantern photograph is the reason you are going, you need to be in Nara in early February or mid-August. If you cannot be, go anyway — but go for the shrine, the forest and the deer, and set expectations accordingly.",
            tourCard: TOUR_CARD_KASUGA,
          },
          {
            title: "There Is One Place the Lanterns Are Always Lit",
            icon: "lightbulb",
            content: "There is a workaround, and most day-trippers walk straight past it. Inside the paid inner area sits the **Fujinami-no-Ya**, a dark corridor room where a section of hanging bronze lanterns is kept lit year-round, with mirrors at either end multiplying them into what looks like an infinite tunnel of flame.\n\nIt costs a small additional admission on top of the free outer grounds, it takes about ten minutes, and it is the closest you will get to the festival image on an ordinary Tuesday in May. Almost nobody queues for it. If you have seen the Mantoro photographs and are visiting outside the festival dates, this is the thing to pay for.",
            tourCard: TOUR_CARD_UNESCO,
          },
          {
            title: "The Walk Up Matters More Than the Building",
            icon: "trees",
            content: "Kasuga Taisha is not a single structure you photograph and leave. The approach runs roughly 1.3 km from the edge of Nara Park through **Kasugayama Primeval Forest**, a stretch of woodland where logging and hunting have been banned since 841 CE — nearly twelve centuries of protection, which is why the trees are the size they are.\n\nStone lanterns line the path the whole way, donated over centuries by aristocrats, samurai and ordinary worshippers; look closely and you will find family names and dates carved into them. Deer drift across the path throughout. The walk takes about twenty-five minutes at a normal pace and it is the actual experience — the vermilion buildings at the top are the punctuation, not the sentence.\n\nIf you are short on time, a bus runs from Kintetsu Nara Station to the Kasuga Taisha Honden stop, which puts you near the top and skips the forest. That is a reasonable trade if you have ninety minutes in Nara. It is a poor one if you have a full day.",
            tourCard: TOUR_CARD_MOCHI,
          },
          {
            title: "When to Go, and What Else Is Right There",
            icon: "clock",
            content: "The shrine opens early — the outer grounds from around 6:00 or 6:30 depending on the season — and this is the one sight in Nara where an early start changes the character of the place rather than just the crowd count. At 7am the forest approach is often empty, misty, and loud with birds. By 11am it is a queue of tour groups.\n\nKasuga Taisha also sits at the far end of the classic Nara walking route, which is why it is usually visited last and usually rushed. Consider reversing it: start at Kasuga Taisha at opening, walk back down through the forest to **Todai-ji** and the Great Buddha mid-morning, and finish in Naramachi for lunch. You will hit each site before its own peak rather than after.\n\nThe **Man'yo Botanical Garden**, immediately beside the shrine, plants some 300 species mentioned in the Man'yoshu, Japan's oldest poetry anthology. Its wisteria trellises peak from late April into early May and are the reason to add it; outside that window it is pleasant but skippable.",
            tourCard: TOUR_CARD_MORNING2,
          },
        ],
        faqs: [
          { q: "Are the lanterns at Kasuga Taisha lit every night?", a: "No. All 3,000 are lit on only three nights a year — 3 February for Setsubun Mantoro, and 14 and 15 August for Chugen Mantoro. On every other night they are unlit. The exception is the Fujinami-no-Ya room inside the paid area, where a mirrored corridor of bronze lanterns is kept lit year-round." },
          { q: "Is Kasuga Taisha free to visit?", a: "The outer grounds and the lantern-lined approach through the forest are free. The inner offering hall, the Fujinami-no-Ya lantern room and the Man'yo Botanical Garden each charge a small separate admission." },
          { q: "How long does Kasuga Taisha take?", a: "Budget about 90 minutes including the 1.3 km forest approach each way. Add 30 minutes if you are also doing the Man'yo Botanical Garden, and about 10 for the lantern room." },
          { q: "Can I walk to Kasuga Taisha from Todai-ji?", a: "Yes, and it is the normal way to do it — roughly 20 to 25 minutes through Nara Park, with deer the whole way. A bus from Kintetsu Nara Station also runs to the Kasuga Taisha Honden stop if you would rather skip the walk." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Are the lanterns at Kasuga Taisha lit every night?", acceptedAnswer: { "@type": "Answer", text: "No. All 3,000 are lit on only three nights a year — 3 February for Setsubun Mantoro, and 14 and 15 August for Chugen Mantoro. On every other night they are unlit. The exception is the Fujinami-no-Ya room inside the paid area, where a mirrored corridor of bronze lanterns is kept lit year-round." } },
            { "@type": "Question", name: "Is Kasuga Taisha free to visit?", acceptedAnswer: { "@type": "Answer", text: "The outer grounds and the lantern-lined approach through the forest are free. The inner offering hall, the Fujinami-no-Ya lantern room and the Man'yo Botanical Garden each charge a small separate admission." } },
            { "@type": "Question", name: "How long does Kasuga Taisha take?", acceptedAnswer: { "@type": "Answer", text: "Budget about 90 minutes including the 1.3 km forest approach each way. Add 30 minutes if you are also doing the Man'yo Botanical Garden, and about 10 for the lantern room." } },
            { "@type": "Question", name: "Can I walk to Kasuga Taisha from Todai-ji?", acceptedAnswer: { "@type": "Answer", text: "Yes, and it is the normal way to do it — roughly 20 to 25 minutes through Nara Park, with deer the whole way. A bus from Kintetsu Nara Station also runs to the Kasuga Taisha Honden stop if you would rather skip the walk." } },
          ],
        },
        heroImage: TOUR_CARD_KASUGA.image,
      };

    case "naramachi-guide":
      return {
        title: "Naramachi: The Merchant Quarter Most Day-Trippers Never Reach",
        seoTitle: "Naramachi Guide",
        description: "Nara's old townhouse district — the red monkey charms hanging from the eaves, what a machiya interior actually looks like inside, and why almost nobody on the day-trip circuit gets here.",
        fastFacts: [
          { icon: "map-pin", label: "Where", value: "South of Sarusawa Pond, about 10 minutes' walk from Kofuku-ji" },
          { icon: "home", label: "What it is", value: "A surviving grid of Edo and Meiji-era merchant townhouses (machiya)" },
          { icon: "ticket", label: "Cost", value: "Free to wander; the preserved Koshi-no-Ie townhouse is also free" },
          { icon: "clock", label: "Time needed", value: "1 to 2 hours, best in the late afternoon once the park empties" },
        ],
        sections: [
          {
            title: "The Red Monkeys Hanging Outside the Houses",
            icon: "eye",
            content: "Walk into Naramachi and you start noticing small red cloth figures strung above doorways and under eaves — limbless, faceless, hanging by a thread. They are **migawari-zaru**, 'substitute monkeys', and they are the most distinctive thing in the district.\n\nThe belief is that the monkey hangs in your place and takes on misfortune that would otherwise reach the household. Families hang one for each member, and some houses have a string of five or six. Older ones have a wish written on the back and are never displayed outward.\n\nThey are tied to Koshin-do, a small hall in the district devoted to the blue-faced Koshin deity, whose messenger is the monkey. You can buy one for a few hundred yen. It is the rare souvenir in Japan that is genuinely local to one neighbourhood rather than to the whole country.",
            tourCard: TOUR_CARD_MOCHI,
          },
          {
            title: "What a Machiya Is Actually Like Inside",
            icon: "home",
            content: "Merchant townhouses across Japan share a shape — narrow at the street, very deep back — because for centuries frontage was taxed. Naramachi's are the Nara version of that, and one of them is open free of charge as **Naramachi Koshi-no-Ie**, a faithfully restored townhouse you can walk through.\n\nIt is worth twenty minutes because it explains the shape. You enter through a shop space at the front, pass along a *tori-niwa* — an earth-floored corridor running the full depth of the building that functioned as kitchen, workspace and ventilation shaft — and emerge at a small rear courtyard garden. Skylights and that courtyard are the only sources of daylight in the middle of the house, which is why the interior feels like a series of glowing rooms strung along a dark spine.\n\nOnce you have seen the inside of one, the closed façades along the rest of the district stop reading as a pretty street and start reading as buildings.",
            tourCard: TOUR_CARD_TATAMI,
          },
          {
            title: "Why the Crowds Do Not Come Here",
            icon: "users",
            content: "The standard Nara day trip is a loop: arrive from Kyoto or Osaka, walk to Kofuku-ji, feed the deer, see the Great Buddha at Todai-ji, maybe reach Kasuga Taisha, walk back, catch the train. That loop runs entirely north and east of Sarusawa Pond. Naramachi is south of it.\n\nThe result is a preserved historic district roughly ten minutes on foot from the single busiest attraction in the city that stays comparatively quiet all day. It is not undiscovered — there are cafés, craft shops and a well-signposted walking route — but the difference in density either side of that pond is stark, and it is the reason Naramachi is the answer to 'Nara was too crowded, what did I miss'.\n\nThe practical move: do the park in the morning when it is genuinely worth being there, then come south for the afternoon. Naramachi's shops and cafés keep going after the coaches have left, and the light down these lanes at 4pm is better than anything you will get in the park at noon.",
            tourCard: TOUR_CARD_SAKE,
          },
          {
            title: "What to Actually Do in Two Hours",
            icon: "footprints",
            content: "Naramachi rewards drifting more than ticking off, but there is a workable spine. Start at **Sarusawa Pond** for the reflection of Kofuku-ji's five-storey pagoda, cross south, and pick up the lanes behind Sanjo-dori.\n\nGive twenty minutes to **Koshi-no-Ie** for the townhouse interior, find **Koshin-do** for the monkeys, and then let the grid take you. The district is small enough that you cannot get properly lost and dense enough that every third doorway is a workshop, a *kakigori* shop in summer, or somebody's ceramics studio.\n\nCraft experiences cluster here rather than in the park — tatami-making, chopstick carving, kimono dressing and tea ceremony are all run out of townhouses within a few streets of each other. If you want something from Nara that is not a photograph of a deer, this is where it is.",
            tourCard: TOUR_CARD_BIKE,
          },
        ],
        faqs: [
          { q: "What are the little red monkeys hanging in Naramachi?", a: "They are migawari-zaru, or 'substitute monkeys' — cloth charms hung above doorways that are believed to take on misfortune in place of the household. Families hang one per member. They come from the Koshin faith, whose messenger is the monkey, centred on Koshin-do hall in the district." },
          { q: "Is Naramachi worth visiting if I only have a day in Nara?", a: "Yes, if you do the park early. The whole day-trip circuit runs north of Sarusawa Pond; Naramachi is ten minutes south of it and stays far quieter. Doing the park at opening and Naramachi in the afternoon gets you both without fighting a crowd for either." },
          { q: "Does it cost anything to visit Naramachi?", a: "No. Wandering the district is free, and the restored Naramachi Koshi-no-Ie townhouse is also free to enter. You only pay for craft workshops, cafés and shops." },
          { q: "How far is Naramachi from Nara Park?", a: "About a ten-minute walk. From the deer at Nara Park, head south past Sarusawa Pond and you are at the northern edge of the district." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What are the little red monkeys hanging in Naramachi?", acceptedAnswer: { "@type": "Answer", text: "They are migawari-zaru, or 'substitute monkeys' — cloth charms hung above doorways that are believed to take on misfortune in place of the household. Families hang one per member. They come from the Koshin faith, whose messenger is the monkey, centred on Koshin-do hall in the district." } },
            { "@type": "Question", name: "Is Naramachi worth visiting if I only have a day in Nara?", acceptedAnswer: { "@type": "Answer", text: "Yes, if you do the park early. The whole day-trip circuit runs north of Sarusawa Pond; Naramachi is ten minutes south of it and stays far quieter. Doing the park at opening and Naramachi in the afternoon gets you both without fighting a crowd for either." } },
            { "@type": "Question", name: "Does it cost anything to visit Naramachi?", acceptedAnswer: { "@type": "Answer", text: "No. Wandering the district is free, and the restored Naramachi Koshi-no-Ie townhouse is also free to enter. You only pay for craft workshops, cafés and shops." } },
            { "@type": "Question", name: "How far is Naramachi from Nara Park?", acceptedAnswer: { "@type": "Answer", text: "About a ten-minute walk. From the deer at Nara Park, head south past Sarusawa Pond and you are at the northern edge of the district." } },
          ],
        },
        heroImage: TOUR_CARD_MOCHI.image,
      };

    case "nara-food-guide":
      return {
        title: "What to Eat in Nara: Persimmon-Leaf Sushi, Pounded Mochi and Sake",
        seoTitle: "Nara Food Guide",
        description: "Nara's food is older and stranger than Kyoto's — sushi wrapped in persimmon leaves, mochi pounded at a speed you can barely follow, and the town where Japanese sake was arguably invented.",
        fastFacts: [
          { icon: "utensils", label: "Signature dish", value: "Kakinoha-zushi — cured fish sushi wrapped in a persimmon leaf" },
          { icon: "wheat", label: "Noodle claim", value: "Miwa somen, from Sakurai in Nara, is held to be Japan's oldest somen" },
          { icon: "wine", label: "Sake claim", value: "Shoryaku-ji, south-east of the city, is credited as a birthplace of clear refined sake" },
          { icon: "clock", label: "Where to eat", value: "Naramachi and Sanjo-dori; the park itself is mostly tourist stalls" },
        ],
        sections: [
          {
            title: "Kakinoha-zushi Is the One Thing to Try",
            icon: "utensils",
            content: "Nara is landlocked and mountainous, and for most of its history fresh sea fish was not arriving here in any usable state. **Kakinoha-zushi** is the solution people arrived at: mackerel or salmon salted and cured, pressed onto vinegared rice, and wrapped tightly in a persimmon leaf.\n\nThe leaf is not decoration. Persimmon leaves have antibacterial properties, and the wrap kept the fish edible across the mountain roads from the coast at Kumano. What began as preservation became the regional dish, and it is now sold everywhere from department-store basements to station kiosks.\n\nYou do not eat the leaf. Unwrap it, eat the block, and notice that the rice has taken on a faint tannic note from the leaf. It travels well — it was designed to — which makes it the single best thing to buy for a train journey out of Nara.",
            tourCard: TOUR_CARD_MOCHI,
          },
          {
            title: "The Mochi Pounding You Have Probably Seen a Video Of",
            icon: "flame",
            content: "On Sanjo-dori, the main approach street between the station and the park, a crowd forms several times an hour around a shop called **Nakatanidou**. Two men pound mochi in a wooden mortar — one swinging a heavy mallet, the other turning and wetting the dough between strikes at a rhythm that looks genuinely unsafe.\n\nThe speed is the point and it is not a gimmick: the dough is worked with *yomogi*, Japanese mugwort, and has to be pounded fast while it is hot to get the texture right. The finished mochi is rolled in kinako soybean flour and sold single, warm, for a few hundred yen.\n\nGo for the demonstration, but eat it too — warm yomogi mochi is a different food from the packaged kind. The performances run at unannounced intervals through the day; if there is a crowd gathering, wait the two minutes.",
            tourCard: TOUR_CARD_MOCHI,
          },
          {
            title: "Nara Has a Serious Claim on Sake",
            icon: "wine",
            content: "Kyoto gets the reputation, but the technical history sits here. **Shoryaku-ji**, a temple in the hills south-east of the city, is widely credited with developing the methods behind clear refined sake in the Muromachi period — multiple-stage brewing, lactic fermentation, pasteurisation practices that the industry still runs on.\n\nThat lineage is still live. Nara Prefecture has a cluster of small breweries, several within the city, and a handful in Naramachi run tastings without ceremony or a reservation system. It is a markedly easier place to actually drink good sake than Kyoto, where the good breweries are out in Fushimi and the city-centre options lean touristy.\n\nThe other thing to eat here is **narazuke** — vegetables, usually gourd or cucumber, pickled repeatedly in sake lees until they turn amber and taste sharply of alcohol and sugar. It is an acquired taste and a direct by-product of the brewing. Buy one piece before you buy a box.",
            tourCard: TOUR_CARD_SAKE,
          },
          {
            title: "Where to Eat, and Where Not To",
            icon: "map-pin",
            content: "The rule in Nara is simple: **the park feeds tourists, Naramachi feeds people**. Around the deer and the Todai-ji approach you will find soft-serve, senbei stalls and a few large restaurants running set menus for coach groups. It is fine and it is not why you came.\n\nTen minutes south, Naramachi has the small places — soba counters, kamameshi rice pots, coffee in converted townhouses, and *kakigori* shaved ice in summer that Nara takes unusually seriously. Sanjo-dori, between the station and the pond, is the middle ground and where Nakatanidou sits.\n\nOne timing note: Nara is a day-trip town, and a lot of kitchens close early because the visitors leave on the 5pm trains. If you want dinner rather than lunch, check hours before you commit, and consider that staying the night is the only way to eat here properly.",
            tourCard: TOUR_CARD_TATAMI,
          },
        ],
        faqs: [
          { q: "What food is Nara famous for?", a: "Kakinoha-zushi — cured mackerel or salmon sushi wrapped in a persimmon leaf, originally a preservation method for carrying fish over the mountains. Also yomogi mugwort mochi, narazuke sake-lees pickles, and Miwa somen noodles from nearby Sakurai." },
          { q: "Do you eat the persimmon leaf on kakinoha-zushi?", a: "No. The leaf is a wrapper with antibacterial properties, not food. Unwrap it and eat the pressed sushi block inside." },
          { q: "Where is the famous mochi pounding in Nara?", a: "Nakatanidou, on Sanjo-dori between Kintetsu Nara Station and Sarusawa Pond. The high-speed pounding demonstrations run at intervals through the day rather than on a fixed schedule." },
          { q: "Is Nara good for sake?", a: "Yes, and it is underrated. Shoryaku-ji temple near the city is credited with developing the techniques behind clear refined sake, and the prefecture still has a cluster of small breweries, several of which run walk-in tastings in Naramachi." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What food is Nara famous for?", acceptedAnswer: { "@type": "Answer", text: "Kakinoha-zushi — cured mackerel or salmon sushi wrapped in a persimmon leaf, originally a preservation method for carrying fish over the mountains. Also yomogi mugwort mochi, narazuke sake-lees pickles, and Miwa somen noodles from nearby Sakurai." } },
            { "@type": "Question", name: "Do you eat the persimmon leaf on kakinoha-zushi?", acceptedAnswer: { "@type": "Answer", text: "No. The leaf is a wrapper with antibacterial properties, not food. Unwrap it and eat the pressed sushi block inside." } },
            { "@type": "Question", name: "Where is the famous mochi pounding in Nara?", acceptedAnswer: { "@type": "Answer", text: "Nakatanidou, on Sanjo-dori between Kintetsu Nara Station and Sarusawa Pond. The high-speed pounding demonstrations run at intervals through the day rather than on a fixed schedule." } },
            { "@type": "Question", name: "Is Nara good for sake?", acceptedAnswer: { "@type": "Answer", text: "Yes, and it is underrated. Shoryaku-ji temple near the city is credited with developing the techniques behind clear refined sake, and the prefecture still has a cluster of small breweries, several of which run walk-in tastings in Naramachi." } },
          ],
        },
        heroImage: TOUR_CARD_MOCHI.image,
      };

    case "getting-around-nara":
      return {
        title: "Getting Around Nara: The Two Stations, and Why It Matters",
        seoTitle: "Getting Around Nara",
        description: "Nara has two unconnected stations with the same name. Picking the wrong one adds a 20-minute walk at both ends of your day — here is how to get it right.",
        fastFacts: [
          { icon: "train", label: "Two stations", value: "Kintetsu Nara and JR Nara — different companies, about 1 km apart" },
          { icon: "map-pin", label: "Closest to the sights", value: "Kintetsu Nara — roughly 5 minutes' walk to Nara Park" },
          { icon: "footprints", label: "From JR Nara", value: "About 20 minutes on foot to the park, or a short bus" },
          { icon: "clock", label: "From Kyoto", value: "About 35–45 minutes on the Kintetsu line, longer on JR" },
        ],
        sections: [
          {
            title: "The Single Most Useful Fact About Nara",
            icon: "train",
            content: "Nara has two railway stations called Nara, run by two different companies, about a kilometre apart, and they are not interchangeable.\n\n**Kintetsu Nara Station** is the one you want. It sits at the western edge of the sightseeing district — Sarusawa Pond and Kofuku-ji are about five minutes on foot, the deer maybe eight, Todai-ji fifteen. You come up the stairs and you are essentially there.\n\n**JR Nara Station** is roughly a kilometre further west. From there it is about a twenty-minute walk east to the park, or a bus. Nothing is wrong with it, but if you have a JR Pass and default to JR without thinking, you have added forty minutes of walking to your day for no reason.\n\nThe practical rule: if you are not tied to a rail pass, use Kintetsu. If you are on a JR Pass and the free travel matters more than the walk, use JR and take the bus at the Nara end.",
            tourCard: TOUR_CARD_MORNING2,
          },
          {
            title: "Getting There from Kyoto and Osaka",
            icon: "route",
            content: "From **Kyoto**, the Kintetsu Kyoto Line runs direct from Kyoto Station to Kintetsu Nara. Limited express services are quickest and require a surcharge; the ordinary express costs less, takes a little longer, and needs no reservation. The JR Nara Line also runs Kyoto to JR Nara, which is the sensible choice on a JR Pass.\n\nFrom **Osaka**, Kintetsu runs from Osaka-Namba to Kintetsu Nara in around forty minutes. JR runs from Osaka and Tennoji to JR Nara. Either works; the same station-position logic applies at the Nara end.\n\nBoth cities are close enough that Nara is genuinely doable as a half day, which is exactly why the middle of the day is so crowded. The trains start early — going out on the first sensible service and being at Todai-ji when it opens is the difference between the two Naras people describe.",
            tourCard: TOUR_CARD_UNESCO,
          },
          {
            title: "Once You Are There, Walk",
            icon: "footprints",
            content: "The core of Nara is walkable and that is the correct way to do it. From Kintetsu Nara, the whole classic route — Kofuku-ji, Nara Park and the deer, Todai-ji and the Great Buddha, then the forest approach to Kasuga Taisha — is a loop of roughly 4 to 5 km on flat ground, done comfortably in half a day with stops.\n\nWhere transport helps is at the ends. A loop bus runs around the sightseeing district and is genuinely useful if you are staying near JR Nara, travelling with someone who cannot walk far, or want to skip the uphill approach to Kasuga Taisha and walk back down instead.\n\nAn **e-bike** is the other good answer, and an underrated one. It puts Naramachi, the park and the outer temples — Yakushi-ji and Toshodai-ji, which almost no day-tripper reaches — into a single day without the bus timetables.",
            tourCard: TOUR_CARD_BIKE,
          },
          {
            title: "Day Trips Onward",
            icon: "map",
            content: "Nara is also a junction, and this is where the Kintetsu network earns its keep. **Mount Yoshino**, Japan's most famous cherry blossom mountain, is reachable on the Kintetsu Yoshino Line and is a day trip from Nara or Osaka rather than an overnight. **Uji**, for tea, sits on the JR Nara Line between Nara and Kyoto and slots neatly into a return journey.\n\nHoryu-ji, home to some of the oldest surviving wooden buildings anywhere, is a short JR hop west of Nara and gets a fraction of the visitors of Todai-ji despite being older and, to many people, more affecting.\n\nIf you are building a Kansai week, the thing worth internalising is that Nara is not a dead end at the bottom of the map. It is the gateway to a whole southern half of the region that most itineraries skip entirely.",
            tourCard: TOUR_CARD_YOSHINO,
          },
        ],
        faqs: [
          { q: "Which Nara station should I use, JR or Kintetsu?", a: "Kintetsu Nara, unless a JR Pass makes JR free for you. Kintetsu Nara is about a five-minute walk from Nara Park; JR Nara is roughly a kilometre further west, about twenty minutes on foot or a short bus ride." },
          { q: "How long does it take to get from Kyoto to Nara?", a: "Roughly 35 to 45 minutes on the Kintetsu Kyoto Line to Kintetsu Nara, depending on whether you take the limited express or the ordinary express. The JR Nara Line takes longer but is covered by a JR Pass." },
          { q: "Do I need transport once I am in Nara?", a: "No. The classic route — Kofuku-ji, the deer, Todai-ji and Kasuga Taisha — is a flat 4 to 5 km loop on foot. A loop bus and e-bike rentals exist and are useful if you are based near JR Nara or want to reach the outer temples." },
          { q: "Can I visit Nara as a day trip from Osaka?", a: "Yes — about 40 minutes from Osaka-Namba on Kintetsu. It is one of the easiest day trips in Kansai, which is also why it is busiest between about 11am and 3pm." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Which Nara station should I use, JR or Kintetsu?", acceptedAnswer: { "@type": "Answer", text: "Kintetsu Nara, unless a JR Pass makes JR free for you. Kintetsu Nara is about a five-minute walk from Nara Park; JR Nara is roughly a kilometre further west, about twenty minutes on foot or a short bus ride." } },
            { "@type": "Question", name: "How long does it take to get from Kyoto to Nara?", acceptedAnswer: { "@type": "Answer", text: "Roughly 35 to 45 minutes on the Kintetsu Kyoto Line to Kintetsu Nara, depending on whether you take the limited express or the ordinary express. The JR Nara Line takes longer but is covered by a JR Pass." } },
            { "@type": "Question", name: "Do I need transport once I am in Nara?", acceptedAnswer: { "@type": "Answer", text: "No. The classic route — Kofuku-ji, the deer, Todai-ji and Kasuga Taisha — is a flat 4 to 5 km loop on foot. A loop bus and e-bike rentals exist and are useful if you are based near JR Nara or want to reach the outer temples." } },
            { "@type": "Question", name: "Can I visit Nara as a day trip from Osaka?", acceptedAnswer: { "@type": "Answer", text: "Yes — about 40 minutes from Osaka-Namba on Kintetsu. It is one of the easiest day trips in Kansai, which is also why it is busiest between about 11am and 3pm." } },
          ],
        },
        heroImage: TOUR_CARD_MORNING2.image,
      };

    case "mount-yoshino-cherry-blossom-guide":
      return {
        title: "Mount Yoshino: Why Its Cherry Blossom Season Lasts Two Weeks",
        seoTitle: "Mount Yoshino Cherry Blossom Guide",
        description: "Thirty thousand cherry trees planted in four bands up a mountainside, blooming in sequence from bottom to top — how Yoshino works, and how to time it.",
        fastFacts: [
          { icon: "flower", label: "Trees", value: "Around 30,000, mostly Shiroyama-zakura, planted over roughly 1,300 years" },
          { icon: "mountain", label: "Four bands", value: "Shimo, Naka, Kami and Oku Senbon — low to high" },
          { icon: "calendar", label: "Season", value: "Roughly the first half of April, moving up the mountain as it goes" },
          { icon: "landmark", label: "Status", value: "UNESCO World Heritage, as part of the Kii Mountain sacred sites" },
        ],
        sections: [
          {
            title: "The Reason the Season Is Long Here and Nowhere Else",
            icon: "mountain",
            content: "In most of Japan cherry blossom is a five-to-seven day event. Miss the window and you have missed the year. Yoshino is the exception, and the reason is elevation.\n\nThe roughly 30,000 trees are spread up a mountainside in four bands, named from the bottom: **Shimo Senbon** (lower thousand), **Naka Senbon** (middle), **Kami Senbon** (upper) and **Oku Senbon** (inner). Each band is a few hundred metres higher than the last, so each one blooms a few days later.\n\nThe result is a rolling wave. In a typical year the lower slopes peak in the first third of April, the middle a couple of days behind, the upper a few days after that, and the innermost last of all — stretching what is normally a week into something closer to a fortnight. Seen from the opposite ridge, the mountain has bloomed, blooming and not-yet-bloomed bands visible at the same time.",
            tourCard: TOUR_CARD_YOSHINO,
          },
          {
            title: "How to Time It",
            icon: "calendar",
            content: "Because of the banding, 'is Yoshino in bloom?' is the wrong question. The right one is 'which band is in bloom on my date?'\n\nIf you are locked to an early-April date, aim low — Shimo and Naka Senbon are the closest to the station and the ropeway, and they carry the densest planting. If your date is mid-April and everywhere else in Kansai has already dropped its petals, Yoshino is very often still delivering higher up, and this is its real trick: **it is the reliable answer for a trip that arrived a week late.**\n\nForecasts move year to year with the winter, so check the current-season prediction rather than last year's dates. What does not move is the ordering — lower always first, Oku Senbon always last.",
            tourCard: TOUR_CARD_YOSHINO,
          },
          {
            title: "It Is a Sacred Mountain, Not a Park",
            icon: "landmark",
            content: "The trees are here for a religious reason. Yoshino is a centre of **Shugendo**, the mountain ascetic tradition, and cherry trees have been planted as offerings around **Kinpusen-ji** for well over a millennium. That is why there are thirty thousand of them and why they are the wild Shiroyama-zakura rather than the cloned Somei-Yoshino found in city parks.\n\nKinpusen-ji's main hall, the Zao-do, is one of the largest wooden structures in Japan and worth the visit independent of the blossom. The whole area is inscribed by UNESCO as part of the Sacred Sites and Pilgrimage Routes in the Kii Mountain Range.\n\nPractically, this means the walk up is a temple path, not a promenade: shrines, small halls and pilgrim lodgings the whole way. A ropeway covers the first climb from the station; above that it is walking, and the higher bands take real effort.",
            tourCard: TOUR_CARD_YOSHINO_AUT,
          },
          {
            title: "Autumn, and the Case for Going Off-Season",
            icon: "leaf",
            content: "Blossom season is why Yoshino is famous and it is also when the mountain is at its most crowded — narrow roads, full trains, and a village of a few thousand people absorbing a great many visitors.\n\nAutumn is the quiet counter-argument. The same slopes turn over in **November**, and because the maples and the cherry foliage are banded by the same elevation logic, the colour also arrives in waves. Crowds are a fraction of April's, accommodation is available, and the Blue Symphony sightseeing train from Osaka — a proper observation-car service rather than a commuter run — is far easier to get a seat on.\n\nIf your dates are flexible and you care more about the mountain than about the specific fact of cherry blossom, November is the better trip.",
            tourCard: TOUR_CARD_YOSHINO_AUT,
          },
        ],
        faqs: [
          { q: "When do the cherry blossoms bloom at Mount Yoshino?", a: "Roughly through the first half of April, but not all at once. The four bands bloom in sequence up the mountain — Shimo Senbon lowest and first, then Naka, then Kami, with Oku Senbon last, typically stretching the season to around two weeks." },
          { q: "Why does Yoshino's blossom last longer than elsewhere?", a: "Elevation. The 30,000 trees are planted in four bands at increasing heights, and each band blooms a few days after the one below it, so the mountain flowers as a rolling wave rather than all at once." },
          { q: "Can I visit Mount Yoshino as a day trip?", a: "Yes, from Osaka or Nara on the Kintetsu Yoshino Line. A ropeway covers the first climb from Yoshino Station; the upper bands are a walk from there. In peak blossom season expect crowded trains and slow going." },
          { q: "Is Mount Yoshino worth visiting outside cherry blossom season?", a: "Yes — November autumn colour follows the same elevation banding and draws a fraction of the crowds. Kinpusen-ji's Zao-do hall, one of Japan's largest wooden buildings, is worth the trip on its own." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "When do the cherry blossoms bloom at Mount Yoshino?", acceptedAnswer: { "@type": "Answer", text: "Roughly through the first half of April, but not all at once. The four bands bloom in sequence up the mountain — Shimo Senbon lowest and first, then Naka, then Kami, with Oku Senbon last, typically stretching the season to around two weeks." } },
            { "@type": "Question", name: "Why does Yoshino's blossom last longer than elsewhere?", acceptedAnswer: { "@type": "Answer", text: "Elevation. The 30,000 trees are planted in four bands at increasing heights, and each band blooms a few days after the one below it, so the mountain flowers as a rolling wave rather than all at once." } },
            { "@type": "Question", name: "Can I visit Mount Yoshino as a day trip?", acceptedAnswer: { "@type": "Answer", text: "Yes, from Osaka or Nara on the Kintetsu Yoshino Line. A ropeway covers the first climb from Yoshino Station; the upper bands are a walk from there. In peak blossom season expect crowded trains and slow going." } },
            { "@type": "Question", name: "Is Mount Yoshino worth visiting outside cherry blossom season?", acceptedAnswer: { "@type": "Answer", text: "Yes — November autumn colour follows the same elevation banding and draws a fraction of the crowds. Kinpusen-ji's Zao-do hall, one of Japan's largest wooden buildings, is worth the trip on its own." } },
          ],
        },
        heroImage: TOUR_CARD_YOSHINO.image,
      };
    case "nara-workshops-and-crafts":
      return {
        title: "Nara's Workshops: Chopsticks, Tatami, Calligraphy and Sweets",
        seoTitle: "Nara Workshops and Crafts Guide (2026)",
        description: "Nara is a half-day of deer and temples for most visitors. Its craft workshops are the reason to give it a full one — and they are cheaper and smaller than Kyoto's.",
        fastFacts: [
          { icon: "Clock", label: "Typical length", value: "One to one and a half hours" },
          { icon: "Users", label: "Group sizes", value: "Usually five or fewer" },
          { icon: "Wallet", label: "Typical price", value: "$30 to $50" },
          { icon: "MapPin", label: "Where", value: "Mostly walkable from Kintetsu Nara Station" },
        ],
        sections: [
          {
            title: "Why Do a Workshop in Nara Rather Than Kyoto",
            icon: "Star",
            content: "Almost everyone treats Nara as a half-day: train in, deer, Todai-ji, train out. That is a reasonable plan and it wastes the thing Nara is quietly better at than Kyoto.\n\n**The groups are smaller.** Kyoto's craft sessions routinely take ten to thirty people. Nara's frequently cap at four or five, and several are run by the maker in their own workshop rather than by a company running six sessions a day.\n\n**They are cheaper.** The same kind of session costs noticeably less here than in Gion.\n\n**They are not booked out.** Kyoto's workshops fill weeks ahead in spring and autumn. Nara's usually have space.\n\n**And they fill the right gap in the day.** Nara's sights are concentrated in the morning — the deer are most active early, Todai-ji is emptiest before ten — which leaves an afternoon that most visitors spend on the train back. An hour making something is a better use of it.\n\nThe practical shape: temples and deer from nine to one, lunch in Naramachi, a workshop at two, and back to Kyoto or Osaka by five.",
            tourCard: TOUR_CARD_NARA_CALLIG,
          },
          {
            title: "What Is Available",
            icon: "Info",
            content: "| Workshop | What you make | Length |\n|---|---|---|\n| [Chopstick making](/japan/nara/nara-chopsticks-mini-tour) | A pair of wooden chopsticks, planed and oiled | 45 minutes |\n| [Tatami mini mat](/japan/nara/nara-townhouse-mini-tour) | A miniature tatami mat, in a townhouse, with tea | 1 hour |\n| [Calligraphy](/japan/nara/nara-japanese-calligraphy-experience) | Your kanji and your name on a shikishi board | 1 hour |\n| [Wagashi with a master](/japan/nara/nara-wagashi-workshop-with-matcha-tasting) | Three seasonal sweets, eaten with his matcha | 1.5 hours |\n| [Kimono rental with a tea ceremony](/japan/nara/naramachi-old-town-mini-tour) | Dressed, then a tea ceremony | Varies |\n\n**The wagashi session is the standout.** It caps at five, takes place in the confectioner's own atelier behind his shop, and a translator sits with you so you can actually talk to him. You make three sweets by three different techniques and eat them with a matcha he selects. Very little in Kyoto is that personal at that price.\n\n**The calligraphy session** is the one to pick if you want something to hang. The instructor writes your name in brush strokes first — which is consistently the moment people remember — and your finished piece is mounted on a shikishi board so it travels home flat.\n\n**The chopstick and tatami workshops** are the best with children: short, tactile, nothing sharp enough to worry about, and they leave holding the result.",
          },
          {
            title: "Nara's Craft Traditions, Briefly",
            icon: "Star",
            content: "These workshops are not inventions for tourists. Nara has specific craft lineages, most of them older than Kyoto's, because this was the capital first.\n\n**Nara sumi** — ink sticks. Nara has made the ink used for calligraphy since the Muromachi period, and still produces the majority of Japan's handmade sumi. Soot from burned oil or pine is bound with animal glue, moulded, and dried for months. It is why a calligraphy session here has a local claim that one in another city does not.\n\n**Nara fude** — brushes, made alongside the ink for the same reason.\n\n**Nara-zarashi** — a fine bleached hemp cloth, historically used for samurai summer garments and priests' robes, produced in the region for centuries.\n\n**Akahada-yaki** — the local pottery, patronised by tea masters.\n\n**Knives.** There is a working knife shop culture in Nara that most visitors never see, which is why several of the bike tours here include a knife shop stop.\n\nNone of this is signposted the way Kyoto's crafts are, which is exactly why a workshop is a better way into it than a museum.",
          },
          {
            title: "Fitting One Into a Day Trip",
            icon: "Calendar",
            content: "Most workshops sit within walking distance of **Kintetsu Nara Station**, which is the more central of the two stations — JR Nara is about fifteen minutes further out.\n\nA shape that works:\n\n**09:00** Arrive from Kyoto or Osaka. Go straight to Nara Park while the deer are active and the crowds are thin.\n\n**09:30–11:00** Todai-ji and the Great Buddha, before the coaches.\n\n**11:00–12:30** Kasuga Taisha along the stone-lantern path, then down through the park.\n\n**12:30** Lunch in **Naramachi**, the old merchant quarter south of the centre — narrow lanes, converted townhouses, and considerably quieter than the park.\n\n**14:00** Workshop. An hour, indoors, sitting down, at the point in the day when everyone has walked enough.\n\n**15:30** Coffee or a walk through Naramachi, and back to Kyoto or Osaka.\n\nIf you would rather have the whole thing organised, our [three UNESCO sites walk](/japan/nara/kintetsu-nara-station-guided-tour) covers the morning with a guide and leaves the afternoon free.",
          },
          {
            title: "Booking Notes",
            icon: "AlertTriangle",
            content: "**Book ahead, but not far ahead.** These are small operations. A few days' notice is usually enough outside cherry blossom and autumn peak, and it is often necessary because a session capped at four fills with one family.\n\n**Language.** Several are taught in Japanese with a translator or with English support rather than by an English-speaking instructor. That works fine for a hands-on craft and is worth knowing before you arrive — the wagashi session in particular is better for it, because the translator makes the conversation with the maker possible.\n\n**What you can take home.** Chopsticks, calligraphy on a board, a mini tatami mat and a wreath all travel well. Fresh sweets do not — eat them there, which is the intention anyway.\n\n**Time of day.** Most run early afternoon, which is the correct slot in a Nara day. Confirm your session before you plan the morning around it.\n\n**Combining with Kyoto.** If you are staying in Kyoto, Nara is 45 minutes each way, so a workshop still fits comfortably into a day trip without rushing the temples.",
          },
        ],
        faqs: [
          { q: "Why do a craft workshop in Nara rather than Kyoto?", a: "**Smaller groups, lower prices and better availability.** Nara sessions often cap at four or five and are frequently run by the maker; Kyoto's take ten to thirty and book out weeks ahead in season." },
          { q: "Which Nara workshop is best?", a: "The [wagashi session](/japan/nara/nara-wagashi-workshop-with-matcha-tasting) — five people maximum, in the confectioner's own atelier, with a translator so you can talk to him. For something to take home, the [calligraphy class](/japan/nara/nara-japanese-calligraphy-experience) mounts your work on a board." },
          { q: "Are the workshops good for children?", a: "The [chopstick](/japan/nara/nara-chopsticks-mini-tour) and [tatami](/japan/nara/nara-townhouse-mini-tour) sessions are the best with children — short, tactile and nothing hot or sharp." },
          { q: "Do I need to book in advance?", a: "Yes, but a few days is usually enough outside peak season. Sessions capped at four or five fill with a single family, so do not turn up expecting a place." },
          { q: "Are they taught in English?", a: "Some are; several are taught in Japanese with English support or a translator. That works well for hands-on craft, and in the wagashi session the translator is what makes the conversation with the master possible." },
          { q: "When in the day should I do one?", a: "**Early afternoon.** Nara's sights are best in the morning — the deer are active and Todai-ji is emptiest before ten — so a workshop fills the part of the day most visitors spend on the train home." },
          { q: "What crafts is Nara actually known for?", a: "**Nara sumi**, the ink sticks used in calligraphy — Nara still makes most of Japan's handmade sumi — along with brushes, Nara-zarashi bleached hemp cloth, Akahada-yaki pottery and a working knife trade." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Why do a craft workshop in Nara rather than Kyoto?", acceptedAnswer: { "@type": "Answer", text: "**Smaller groups, lower prices and better availability.** Nara sessions often cap at four or five and are frequently run by the maker; Kyoto's take ten to thirty and book out weeks ahead in season." } },
            { "@type": "Question", name: "Which Nara workshop is best?", acceptedAnswer: { "@type": "Answer", text: "The [wagashi session](/japan/nara/nara-wagashi-workshop-with-matcha-tasting) — five people maximum, in the confectioner's own atelier, with a translator so you can talk to him. For something to take home, the [calligraphy class](/japan/nara/nara-japanese-calligraphy-experience) mounts your work on a board." } },
            { "@type": "Question", name: "Are the workshops good for children?", acceptedAnswer: { "@type": "Answer", text: "The [chopstick](/japan/nara/nara-chopsticks-mini-tour) and [tatami](/japan/nara/nara-townhouse-mini-tour) sessions are the best with children — short, tactile and nothing hot or sharp." } },
            { "@type": "Question", name: "Do I need to book in advance?", acceptedAnswer: { "@type": "Answer", text: "Yes, but a few days is usually enough outside peak season. Sessions capped at four or five fill with a single family, so do not turn up expecting a place." } },
            { "@type": "Question", name: "Are they taught in English?", acceptedAnswer: { "@type": "Answer", text: "Some are; several are taught in Japanese with English support or a translator. That works well for hands-on craft, and in the wagashi session the translator is what makes the conversation with the master possible." } },
            { "@type": "Question", name: "When in the day should I do one?", acceptedAnswer: { "@type": "Answer", text: "**Early afternoon.** Nara's sights are best in the morning — the deer are active and Todai-ji is emptiest before ten — so a workshop fills the part of the day most visitors spend on the train home." } },
            { "@type": "Question", name: "What crafts is Nara actually known for?", acceptedAnswer: { "@type": "Answer", text: "**Nara sumi**, the ink sticks used in calligraphy — Nara still makes most of Japan's handmade sumi — along with brushes, Nara-zarashi bleached hemp cloth, Akahada-yaki pottery and a working knife trade." } },
          ],
        },
        heroImage: TOUR_CARD_NARA_CALLIG.image,
      };
    case "should-you-stay-overnight-in-nara":
      return {
        title: "Should You Stay Overnight in Nara? The Honest Case Either Way",
        seoTitle: "Staying Overnight in Nara (2026)",
        description: "Almost everyone does Nara as a half-day from Kyoto or Osaka. Here is what an overnight actually buys you, and when it is worth giving up a night elsewhere.",
        fastFacts: [
          { icon: "Train", label: "From Kyoto", value: "About 45 minutes" },
          { icon: "Train", label: "From Osaka", value: "About 35-45 minutes" },
          { icon: "Clock", label: "What most people do", value: "A half-day, arriving late morning" },
          { icon: "Star", label: "What the overnight buys", value: "The park at dawn and after dark" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "**Most visitors should not stay overnight in Nara, and the ones who should know why they want to.**\n\nNara is forty-five minutes from Kyoto and about the same from Osaka. Its major sights — Todai-ji, Nara Park, Kasuga Taisha, Kofuku-ji — sit within a walkable area and can be covered properly in five or six hours. That is why the standard plan is a day trip, and the standard plan is right for most people.\n\nWhat an overnight buys is **the two hours at each end of the day that day-trippers never see**.\n\nBy nine in the morning the first coaches have arrived at Todai-ji. Before that, the park belongs to the deer, the joggers and the people who live there, and the Great Buddha Hall opens early enough that you can be inside it almost alone. After about five in the afternoon the same thing happens in reverse: the crowds drain back to the stations, the light goes long across the park, and Kasuga Taisha's stone lanterns look the way the photographs suggest.\n\nIf those hours matter to you, stay. If your Japan itinerary is nine days and you have not seen Kyoto properly, do not.\n\nThe compromise nobody mentions: **go early rather than staying late**. A first train from Kyoto has you in Nara Park by eight, which captures most of the benefit without giving up a night.",
            tourCard: TOUR_CARD_MORNING,
          },
          {
            title: "What the Morning Actually Looks Like",
            icon: "Clock",
            content: "The specific argument for staying is worth spelling out, because 'fewer crowds' undersells it.\n\n**The deer behave differently.** In the middle of the day the deer in the main park are surrounded by people holding crackers and they behave accordingly — pushy, insistent, occasionally nippy. Early in the morning, before the cracker sellers set up, they are simply animals in a park, grazing and largely ignoring you. It is a completely different encounter.\n\n**Todai-ji is enormous and hard to feel.** The Great Buddha Hall is the largest wooden building of its kind and holds a fifteen-metre bronze Buddha cast in the eighth century. With four hundred people in it and a queue for the pillar hole, the scale does not register. With twenty people in it, it does.\n\n**Kasuga Taisha's approach** is a long path under cedars lined with stone lanterns — around 2,000 of them, moss-covered, donated over centuries. It is a walk, not a viewpoint, and walking it alone is the point.\n\n**Naramachi in the evening.** The old merchant quarter south of the centre is where Nara's residents actually are after dark — converted townhouses, small restaurants, no coaches. Day-trippers are on a train by then.\n\nOur [early morning walk](/japan/nara/nara-park-morning-tour) exists precisely for this window, and runs from Kyoto or Osaka for people not staying.",
          },
          {
            title: "The Case Against",
            icon: "AlertTriangle",
            content: "Be honest about the trade-offs, because they are real.\n\n**Nara's evening is quiet.** This is a city of about 350,000 with a strong daytime tourism economy and a modest nightlife. Restaurants close earlier than in Kyoto and considerably earlier than in Osaka. If you like a long dinner and a bar afterwards, you will find the evening thin.\n\n**Hotel choice is limited.** There are good ryokan and a handful of decent hotels near Kintetsu Nara Station, but the range is nothing like Kyoto's or Osaka's, and prices are not obviously lower.\n\n**You are giving up a night somewhere denser.** A night in Nara is a night not in Kyoto or Osaka, both of which have far more to do after six.\n\n**The sights genuinely do fit in a day.** Unlike Kyoto, where a week is not enough, Nara's core is finite. Two full days here is more time than the city asks for unless you are going out to Yoshino, Asuka or Hasedera.\n\n**Where an overnight does make clear sense:** if you are travelling between Kyoto and Osaka anyway and Nara is on the line; if you want the early morning without a 6 a.m. start; if you are visiting Mount Yoshino in cherry blossom season; or if you have already done Kyoto and Osaka on a previous trip.",
          },
          {
            title: "If You Do Stay, Stay Here",
            icon: "MapPin",
            content: "**Around Kintetsu Nara Station** is the right area for almost everyone. It is the more central of the two stations — JR Nara is about fifteen minutes further west — and it puts you within a ten-minute walk of Nara Park, Kofuku-ji and the Naramachi lanes. Most of the city's craft workshops are within the same radius; see our [Nara workshops guide](/japan/nara/nara-workshops-and-crafts).\n\n**Naramachi** itself, the old merchant quarter, has converted machiya guesthouses. Quieter, more character, five minutes further from the park.\n\n**Ryokan near the park** are the reason some people come. A traditional inn with dinner and breakfast, within walking distance of Todai-ji, is a genuinely good version of a Japanese night — and dinner at a fixed early hour matters much less here than in a city where you would otherwise be out.\n\n**Avoid** anything requiring a bus. Nara's centre is walkable and a hotel that needs transport gives up the entire advantage of staying.\n\n**Beyond the city:** if you are heading for Mount Yoshino in April, stay in Yoshino itself rather than Nara — the mountain's cherry blossom is best at dawn and the last trains down are early.",
          },
          {
            title: "A Two-Day Shape, If You Commit",
            icon: "Calendar",
            content: "**Day 1, afternoon.** Arrive from Kyoto or Osaka after lunch, when the day-trippers are already there — there is no point competing with them. Do the indoor things: Kofuku-ji's National Treasure Museum, Naramachi's lanes, or a [craft workshop](/japan/nara/nara-japanese-calligraphy-experience). Dinner in Naramachi.\n\n**Day 2, morning.** Be in the park by seven. Deer, then Todai-ji at opening, then the lantern path to Kasuga Taisha, then down through the park as the coaches arrive and everyone else's day begins. You will have finished the main sights by eleven.\n\n**Day 2, afternoon.** Either leave for your next city, or go further out — Asuka's [megalithic tombs by e-bike](/japan/nara/nara-asuka-ebike-tour-ishibutai-megaliths), Horyu-ji, or Uji on the way back to Kyoto.\n\nThat shape uses the overnight for what it is actually good for. Arriving in the morning and leaving the next morning wastes it entirely, which is what most two-day Nara itineraries end up doing.",
          },
        ],
        faqs: [
          { q: "Is one day enough for Nara?", a: "For most visitors, yes. The major sights — Todai-ji, Nara Park, Kasuga Taisha and Kofuku-ji — are walkable and cover comfortably in five or six hours, which is why the day trip is the standard plan." },
          { q: "What does staying overnight in Nara get you?", a: "**The park before nine and after five.** The deer behave completely differently before the cracker sellers arrive, Todai-ji's scale registers when it is not full, and Kasuga Taisha's lantern path is a walk best done alone." },
          { q: "Is Nara quiet at night?", a: "Yes. It is a city of about 350,000 with a modest evening scene — restaurants close earlier than in Kyoto and much earlier than in Osaka. That is the main argument against staying." },
          { q: "Where should I stay in Nara?", a: "**Around Kintetsu Nara Station**, the more central of the two, within a ten-minute walk of the park and Naramachi. Machiya guesthouses in Naramachi are the quieter alternative, and a ryokan near the park is the reason some people come." },
          { q: "Is there a way to get the early morning without staying?", a: "Yes — take the first train from Kyoto or Osaka and be in the park by eight. That captures most of the benefit without giving up a night. Our [early morning tour](/japan/nara/nara-park-morning-tour) runs on exactly that basis." },
          { q: "When is an overnight in Nara clearly worth it?", a: "If you are visiting **Mount Yoshino during cherry blossom**, if you have already done Kyoto and Osaka on a previous trip, or if Nara falls naturally between the two on your route." },
          { q: "Should I stay in Nara or Osaka?", a: "**Osaka**, for almost everyone — more hotels, cheaper, larger rooms, and far more to do after six. Nara is 35 to 45 minutes away by train." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is one day enough for Nara?", acceptedAnswer: { "@type": "Answer", text: "For most visitors, yes. The major sights — Todai-ji, Nara Park, Kasuga Taisha and Kofuku-ji — are walkable and cover comfortably in five or six hours, which is why the day trip is the standard plan." } },
            { "@type": "Question", name: "What does staying overnight in Nara get you?", acceptedAnswer: { "@type": "Answer", text: "**The park before nine and after five.** The deer behave completely differently before the cracker sellers arrive, Todai-ji's scale registers when it is not full, and Kasuga Taisha's lantern path is a walk best done alone." } },
            { "@type": "Question", name: "Is Nara quiet at night?", acceptedAnswer: { "@type": "Answer", text: "Yes. It is a city of about 350,000 with a modest evening scene — restaurants close earlier than in Kyoto and much earlier than in Osaka. That is the main argument against staying." } },
            { "@type": "Question", name: "Where should I stay in Nara?", acceptedAnswer: { "@type": "Answer", text: "**Around Kintetsu Nara Station**, the more central of the two, within a ten-minute walk of the park and Naramachi. Machiya guesthouses in Naramachi are the quieter alternative, and a ryokan near the park is the reason some people come." } },
            { "@type": "Question", name: "Is there a way to get the early morning without staying?", acceptedAnswer: { "@type": "Answer", text: "Yes — take the first train from Kyoto or Osaka and be in the park by eight. That captures most of the benefit without giving up a night. Our [early morning tour](/japan/nara/nara-park-morning-tour) runs on exactly that basis." } },
            { "@type": "Question", name: "When is an overnight in Nara clearly worth it?", acceptedAnswer: { "@type": "Answer", text: "If you are visiting **Mount Yoshino during cherry blossom**, if you have already done Kyoto and Osaka on a previous trip, or if Nara falls naturally between the two on your route." } },
            { "@type": "Question", name: "Should I stay in Nara or Osaka?", acceptedAnswer: { "@type": "Answer", text: "**Osaka**, for almost everyone — more hotels, cheaper, larger rooms, and far more to do after six. Nara is 35 to 45 minutes away by train." } },
          ],
        },
        heroImage: TOUR_CARD_MORNING.image,
      };
    case "best-tours-in-nara":
      return {
        title: "Best Tours in Nara — 2026, Honestly Compared",
        seoTitle: "Best Tours in Nara 2026: Top-Rated Picks by Category",
        description: "The best Nara tours for 2026, picked by category — the Deer Park and Todai-ji, an early-morning crowd-beating walk, kimono rental, and temples beyond the park — with real prices and an honest note on how we chose them.",
        heroImage: TOUR_CARD_DEER.image,
        sections: [
          {
            title: "The Short Answer",
            content: "The **Deer Park, Todai-ji Temple and Great Buddha walking tour** is the essential Nara experience — the deer, the temple housing Japan's largest bronze Buddha, and the park that ties them together, all in one guided walk.",
            tourCard: TOUR_CARD_DEER,
          },
          {
            title: "Best for Avoiding Crowds: Early Morning Walk",
            content: "An **early-morning Deer Park and Todai-ji walk** beats both the heat and the tour-bus crowds that build from mid-morning onward — the deer are calmer too, before the day's steady stream of cracker-feeding visitors arrives.",
            tourCard: TOUR_CARD_MORNING,
          },
          {
            title: "Best Cultural Experience: Kimono & Tea Ceremony",
            content: "A **kimono rental paired with a traditional tea ceremony** is Nara's best hands-on cultural experience — walking the park and Naramachi's old merchant quarter in kimono adds a different texture to photos than the usual street clothes.",
            tourCard: TOUR_CARD_KIMONO,
          },
          {
            title: "Best for Going Deeper: Beyond the Deer Park",
            content: "A **private tour to Yakushi-ji Temple and the mountains beyond the Deer Park** is for travellers who've already done Todai-ji and want Nara's quieter, less-visited temples and a genuine escape from the crowds.",
            tourCard: TOUR_CARD_DEEP,
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Nara tours](/japan/nara)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Nara?", a: "The Deer Park, Todai-ji Temple and Great Buddha walking tour — the essential Nara experience, covering the deer, the temple and the park that ties them together." },
          { q: "How do I avoid crowds at Nara's Deer Park?", a: "Go early morning — it beats both the heat and the tour-bus crowds that build from mid-morning onward, and the deer are calmer before the steady stream of visitors arrives." },
          { q: "Is a kimono rental worth it in Nara?", a: "Yes, especially paired with a tea ceremony — it's Nara's best hands-on cultural experience, and walking the park in kimono gives a different texture to photos than street clothes." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Nara?", "acceptedAnswer": { "@type": "Answer", "text": "The Deer Park, Todai-ji Temple and Great Buddha walking tour." } },
                { "@type": "Question", "name": "How do I avoid crowds at Nara's Deer Park?", "acceptedAnswer": { "@type": "Answer", "text": "Go early morning, before the heat and tour-bus crowds build." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Deer Park + Todai-ji Walk' },
          { icon: 'Sunrise', label: 'Best for Crowds', value: 'Early Morning Tour' },
          { icon: 'Camera', label: 'Best Cultural Experience', value: 'Kimono + Tea Ceremony' }
        ]
      };

    case "best-nara-deer-park-tour-nara":
      return {
        title: "Which Is the Best Nara Deer Park Tour?",
        seoTitle: "Best Nara Deer Park Tour 2026: 4 Real Options",
        description: "A standard small-group walk, an early-morning crowd-free version, a lantern-lit night walk, or an e-bike tour reaching off-the-beaten-path stops: an honest comparison of Nara Deer Park tours.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788031886/asiabylocals/tours/nara-deer-park-todaiji-walking-tour/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best Nara Deer Park experience is a standard small-group walking tour covering the park's famously tame, freely roaming deer alongside Todai-ji's Great Buddha, since both sights sit close together and a guide explains the deer's historic status as sacred messengers of the gods.",
            tourCard: { slug: "nara-park-walking-tour", title: "Nara Small-Group Walking Tour: Deer Park & Todai-ji's Great Buddha", description: "A small-group walking tour of Deer Park and Todai-ji's Great Buddha.", price: "From $36", duration: "2.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788031886/asiabylocals/tours/nara-deer-park-todaiji-walking-tour/img0.jpg" },
          },
          {
            title: "If you want it without the crowds",
            content: "An early-morning version timed before the main tour groups and crowds arrive, worth it for travelers who want calmer interactions with the deer and a quieter walk through Todai-ji.",
            tourCard: { slug: "nara-park-morning-tour", title: "Nara Early Morning Deer Park & Todai-ji Walk (Beat the Crowds)", description: "An early-morning Deer Park and Todai-ji walk timed to avoid crowds.", price: "From $56", duration: "4 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788031879/asiabylocals/tours/nara-early-morning-tour/img0.jpg" },
          },
          {
            title: "If you want it lit by lantern",
            content: "A night walk through the park with lanterns and hidden viewpoints gives a completely different, quieter atmosphere than the daytime version, worth it for travelers who want to see the deer and temple grounds after dark.",
            tourCard: { slug: "nara-after-dark-sacred-deer-lantern-walk-with-hidden-views-by-local-operator", title: "Nara After Dark: Sacred Deer, Lantern Walk with Hidden Views", description: "A lantern-lit night walk through Deer Park with hidden viewpoints.", price: "From $70", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nara-after-dark-sacred-deer-lantern-walk-with-hidden-views-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want to cover more ground",
            content: "An e-bike tour reaches Todai-ji, the deer park, and an off-the-beaten-path knife shop that walking tours don't cover, worth it for travelers who want a more active way to see Nara beyond the main park area.",
            tourCard: { slug: "nara-park-beaten-bike-tour", title: "Nara E-Bike Tour: Todai-ji, Deer Park & Off-the-Beaten-Path Knife Shop", description: "An e-bike tour of Todai-ji, Deer Park, and an off-the-beaten-path knife shop.", price: "From $72", duration: "3 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788083800/asiabylocals/tours/nara-ebike-highlights-tour/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "The deer are genuinely wild but accustomed to people, and biscuits sold by vendors near the park are the only food you should offer them, since other food can make them sick. Bow slightly before offering a biscuit, many of the deer have learned to bow back, which is a genuinely charming, well-known quirk of the park."
          }
        ],
        faqs: [
          { q: "What is the best Nara Deer Park tour?", a: "A standard small-group walking tour suits most visitors, covering both the deer and Todai-ji's Great Buddha together." },
          { q: "Can I feed the deer at Nara Park?", a: "Yes, with biscuits sold by vendors near the park specifically for this purpose; other food can make the deer sick." },
          { q: "What time is best to visit Nara Deer Park?", a: "Early morning, to beat the crowds and have calmer interactions with the deer before tour groups arrive." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Nara Deer Park tour?", "acceptedAnswer": { "@type": "Answer", "text": "A standard small-group walking tour suits most visitors." } },
            { "@type": "Question", "name": "Can I feed the deer at Nara Park?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, with biscuits sold by vendors near the park specifically for this purpose." } }
          ]
        },
      };

    // GEO trust page (2026-10)
    case "should-i-book-nara-tour-direct-or-through-app":
      return {
        title: "Should You Book a Nara Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Nara Tour",
        description: "Direct-with-the-guide vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Nara.",
        heroImage: TOUR_CARD_DEER.image,
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Nara guides will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA kimono rental tea-ceremony combo or an early-morning Deer Park walk involves real logistics — kimono sizing, the exact meeting time to beat the tour buses. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through a guide's own contact or a polished app — you're booking blind either way.",
            tourCard: TOUR_CARD_KIMONO,
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local guide removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the guide who actually leads the tour. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found on a travel forum is also \"direct,\" and has none of the accountability of a platform that vets guides and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or a guide's own contact page — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the Deer Park walk or the Yakushi-ji trip would know — kimono sizing, or how feeding the deer actually works safely. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the guide can't take your date.** If a platform or guide can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Nara tour — the [best tours in Nara](/japan/nara/best-tours-in-nara), the Deer Park and Todai-ji walk, the kimono rental experience — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local guide directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Nara; several of our tours are also run by the same guides through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: TOUR_CARD_MORNING,
          },
        ],
        faqs: [
          { q: "Is it better to book a Nara tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local guide's own contact." },
          { q: "Is it cheaper to book Nara tours direct with a guide?", a: "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Nara tour guide is legit before booking?", a: "Message them a specific question — kimono sizing, the exact meeting time to beat crowds — before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Nara tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local guide before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Nara tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Nara tours direct with a guide?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Nara tour guide is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Nara tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local guide before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-11-01)
    case "how-much-should-a-private-tour-guide-cost-in-nara":
      return {
        title: "How Much Should a Private Tour Guide Cost in Nara?",
        seoTitle: "Nara Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private guide in Nara in 2026, by tour length and type, so you know what's fair before you book.",
        heroImage: TOUR_CARD_DEER.image,
        sections: [
          {
            title: "The Short Answer",
            content: "A **private Nara Park and Todai-ji tour** (Deer Park, the Great Buddha) typically runs **$111-334 flat for 1-2 people**, depending on whether it's a basic custom tour or a full licensed-guide day, stepping up by roughly $40-80 per added traveller. A **private walking tour from Osaka** (Nara plus transport) runs similarly, **$393 flat for 1-2 people**. A specialty private half-day (Mount Ikoma, Isuien Garden) runs **$300-430 for 1-2 people**. Multi-day private tours bundling Osaka, Kyoto and Nara run into the **$1,500+** range for the group.",
            tourCard: { slug: "private-walking-tour-with-a-local-in-nara", title: "3-Hour Nara Private Walking Tour with a Local", description: "A real example of standard private walking-tour pricing that steps up for a third traveller.", price: "From $180", duration: "3 hours", image: TOUR_CARD_DEER.image },
          },
          {
            title: "Why the Price Range Varies",
            content: "Nara's private tours span a basic custom walk, a full licensed-guide day at the major Deer Park and Todai-ji sites, and specialty half-days to quieter spots (Mount Ikoma, Isuien Garden) that cost more because fewer guides specialise in them. The guide's own qualification — general city guide versus a licensed site-specific guide — matters more to price here than the exact route length.",
          },
          {
            title: "Red Flags on Price",
            content: "A private Nara tour quote well under $111 for a half day at the main sites usually means a very short route or a guide without real local credentials. Confirm which specific sites (Todai-ji, Kasuga Taisha, Isuien Garden) are included before comparing a cheap quote to a fuller one.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly which sites are included and whether the guide holds a specific Nara-area licence. On AsiaByLocals, every Nara tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Nara tours](/japan/nara) to compare real, current prices directly.",
            tourCard: { slug: "nara-customized-private-tour-in-1-day-with-licensed-guide-by-local-operator", title: "Nara: Private Tour with Private Guide", description: "A real example of flat pricing on a full licensed-guide private day.", price: "From $334", duration: "Full day", image: TOUR_CARD_DEER.image },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Nara?", a: "A private Nara Park and Todai-ji tour typically runs $111-334 flat for 1-2 people, depending on whether it's a basic custom tour or a full licensed-guide day." },
          { q: "Why do Nara private tour prices vary so much?", a: "They span a basic custom walk, a full licensed-guide day at the major sites, and specialty half-days to quieter spots that cost more due to fewer specialist guides." },
          { q: "Is a very cheap private Nara tour quote a red flag?", a: "Often yes — it can mean a very short route or a guide without real local credentials." },
          { q: "What's usually included in a Nara private tour price?", a: "Typically the guide's fee. Entrance fees and transport from Osaka or Kyoto are sometimes separate — ask for the full breakdown before comparing prices." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Nara?", "acceptedAnswer": { "@type": "Answer", "text": "A private Nara Park and Todai-ji tour typically runs $111-334 flat for 1-2 people." } },
            { "@type": "Question", "name": "Why do Nara private tour prices vary so much?", "acceptedAnswer": { "@type": "Answer", "text": "They span a basic custom walk to a full licensed-guide day and specialty half-days to quieter spots." } },
            { "@type": "Question", "name": "Is a very cheap private Nara tour quote a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a very short route or an uncredentialed guide." } },
            { "@type": "Question", "name": "What's usually included in a Nara private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the guide's fee; entrance fees and transport are sometimes separate." } },
          ],
        },
      };

    case 'is-tea-ceremony-worth-it-nara':
      return {
        title: "Is a Traditional Tea Ceremony Worth It in Nara?",
        description: "An honest look at Nara's traditional Japanese tea ceremony experience.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/traditional-japanese-tea-ceremony-experience-in-nara/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A traditional tea ceremony teaches the ritual and etiquette behind Japanese matcha preparation — a relaxed, quiet counterpoint to Nara's deer park and temple sightseeing.",
            tourCard: { slug: "traditional-japanese-tea-ceremony-experience-in-nara", title: "Traditional Japanese Tea Ceremony Experience in Nara", description: "A traditional Japanese tea ceremony experience.", price: "From $46", duration: "50 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/traditional-japanese-tea-ceremony-experience-in-nara/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "At under an hour, this fits easily between a deer park visit and a trip to Todai-ji Temple." },
        ],
        faqs: [
          { q: "Is a tea ceremony worth it in Nara?", a: "Yes, as a relaxed cultural activity that fits easily alongside the deer park and temple sightseeing." },
        ],
      };

    case 'is-koriyama-goldfish-tour-worth-it-nara':
      return {
        title: "Is the Koriyama Goldfish Charm Tour Worth It in Nara?",
        description: "An honest look at Nara's Koriyama goldfish charm tour, a genuinely unique craft tradition distinct from the deer park and temple sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/discover-koriyama-s-goldfish-charm-2-hour-in-nara/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yamatokoriyama is historically famous for ornamental goldfish breeding, a genuinely unique local craft tradition most visitors never hear about — a two-hour discovery tour that's a complete change of subject from Nara's deer park and ancient temples.",
            tourCard: { slug: "discover-koriyama-s-goldfish-charm-2-hour-in-nara", title: "Discover Koriyama's Goldfish Charm (2 Hour)", description: "A two-hour tour exploring Koriyama's historic goldfish-breeding culture.", price: "From $136", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/discover-koriyama-s-goldfish-charm-2-hour-in-nara/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Good as a lighter, offbeat half-day activity to pair with the deer park, giving a sense of Nara beyond its famous sights." },
        ],
        faqs: [
          { q: "Is the Koriyama goldfish tour worth it in Nara?", a: "Yes, for a genuinely unique local craft tradition most visitors never discover, a complete change of subject from the deer park and temples." },
        ],
      };

    case 'is-hasedera-temple-tour-worth-it-nara':
      return {
        title: "Is the Hasedera Temple Tour Worth It in Nara?",
        description: "An honest look at Nara's Hasedera temple tour featuring the giant Kannon statue and cliffside architecture, distinct from Todai-ji's Great Buddha.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/explore-hasedera-s-giant-kannon-and-cliffside-temple-in-nara/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hasedera's giant wooden Kannon statue and dramatic cliffside temple architecture is a genuinely different site from Todai-ji's Great Buddha — fewer crowds, a different deity, and a striking mountainside setting worth the visit for travelers who've already covered the main Nara sights.",
            tourCard: { slug: "explore-hasedera-s-giant-kannon-and-cliffside-temple-in-nara", title: "Explore Hasedera's Giant Kannon and Cliffside Temple", description: "A tour of Hasedera Temple's giant Kannon statue and cliffside architecture.", price: "From $108", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/explore-hasedera-s-giant-kannon-and-cliffside-temple-in-nara/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Best visited after you've already seen Todai-ji, since this is specifically a quieter, different-flavor temple experience." },
        ],
        faqs: [
          { q: "Is the Hasedera temple tour worth it in Nara?", a: "Yes, for a genuinely different, quieter temple experience with a giant Kannon statue, distinct from Todai-ji's Great Buddha." },
        ],
      };

    case 'is-rickshaw-tour-worth-it-nara':
      return {
        title: "Is the Rickshaw Cultural Heritage Tour Worth It in Nara?",
        description: "An honest look at Nara's cultural heritage tour by rickshaw, a relaxed way to see the city's sights distinct from walking tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cultural-heritage-tour-by-rickshaw-in-nara/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding by traditional rickshaw through Nara's historic streets, with the puller sharing local history along the way, is a relaxed, novel way to sightsee that covers more ground than walking while staying slower-paced and more personal than a bus tour.",
            tourCard: { slug: "cultural-heritage-tour-by-rickshaw-in-nara", title: "Cultural Heritage Tour by Rickshaw in Nara", description: "A cultural heritage tour of Nara by traditional rickshaw.", price: "From $160", duration: "70 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/cultural-heritage-tour-by-rickshaw-in-nara/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good option for travelers with limited mobility or anyone wanting a relaxed, narrated alternative to walking between sights." },
        ],
        faqs: [
          { q: "Is the rickshaw tour worth it in Nara?", a: "Yes, for a relaxed, personal way to see the city's sights with narrated local history, a good alternative for those who'd rather not walk." },
        ],
      };

    case "is-samurai-tour-worth-it-nara":
      return {
        title: "Is the Nara Samurai Tour with Yagyu Village & Split Rock Hike Worth It?",
        description: "An honest look at the samurai-themed tour to Yagyu Village and the split rock, tied to a legendary swordsman's training grounds.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nara-samurai-tour-yagyu-village-and-split-rock-hike-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yagyu Village is genuinely tied to a legendary samurai swordsman lineage, and hiking to the famous split rock he's said to have cut gives this tour real historical substance, a good fit for travelers who want samurai history beyond a tourist costume photo-op.",
            tourCard: { slug: "nara-samurai-tour-yagyu-village-and-split-rock-hike-by-local-operator", title: "Nara Samurai Tour: Yagyu Village & Split Rock Hike", description: "A samurai-themed tour to Yagyu Village and the legendary split rock in Nara.", price: "From $99", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nara-samurai-tour-yagyu-village-and-split-rock-hike-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This involves a real hike to reach the split rock, so come with proper footwear and reasonable fitness.",
          },
        ],
        faqs: [
          { q: "Is the Yagyu Village samurai tour worth it in Nara?", a: "Yes, it has real historical substance tied to a legendary swordsman, beyond a typical tourist costume photo-op." },
        ],
      };

    case "is-omiwa-shrine-tour-worth-it-nara":
      return {
        title: "Is the Private Tour of Omiwa Shrine Worth It in Nara?",
        description: "An honest look at the private tour of Omiwa Shrine, considered Japan's oldest shrine.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-tour-of-omiwa-shrine-japan-s-oldest-shrine/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Omiwa Shrine is widely considered Japan's oldest shrine, with no main hall since the mountain itself is worshipped directly, giving this a genuinely different spiritual significance from Nara's more commonly visited Kasuga Taisha or Todai-ji.",
            tourCard: { slug: "private-tour-of-omiwa-shrine-japan-s-oldest-shrine", title: "Private Tour of Omiwa Shrine, Japan's Oldest Shrine", description: "A private tour of Omiwa Shrine, considered Japan's oldest Shinto shrine.", price: "From $121", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-tour-of-omiwa-shrine-japan-s-oldest-shrine/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A guide genuinely helps here, since the shrine's mountain-worship significance isn't obvious without context.",
          },
        ],
        faqs: [
          { q: "Is the Omiwa Shrine tour worth it in Nara?", a: "Yes, as Japan's oldest shrine with a genuinely different mountain-worship tradition, a guide adds real context you'd otherwise miss." },
        ],
      };

    case "is-asuka-ancient-capital-tour-worth-it-nara":
      return {
        title: "Is the Asuka Ancient Capital Private Tour Worth It from Nara?",
        description: "An honest look at the private tour of Asuka, Japan's ancient capital predating Nara itself.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/asuka-ancient-capital-and-future-heritage-private-tour-in-nara/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Asuka was Japan's capital before Nara, with genuinely ancient burial mounds and archaeological sites that go even further back in Japanese history than Nara's temples, a good pick for travelers with a deeper interest in the country's earliest history.",
            tourCard: { slug: "asuka-ancient-capital-and-future-heritage-private-tour-in-nara", title: "Asuka Ancient Capital & Future Heritage Private Tour", description: "A private tour of Asuka, Japan's ancient capital predating Nara.", price: "From $190", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/asuka-ancient-capital-and-future-heritage-private-tour-in-nara/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This suits travelers with a genuine interest in archaeology and early Japanese history more than typical temple sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the Asuka ancient capital tour worth it from Nara?", a: "Yes, for travelers with a deeper interest in Japan's earliest history, Asuka's ancient sites predate even Nara's temples." },
        ],
      };

    case "is-deer-lantern-night-walk-worth-it-nara":
      return {
        title: "Is the Nara After Dark Sacred Deer Lantern Walk Worth It?",
        description: "An honest look at the nighttime lantern walk through Nara's deer park with hidden viewpoints.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nara-after-dark-sacred-deer-lantern-walk-with-hidden-views-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nara's deer park and historic lanterns take on a genuinely different atmosphere after dark, far quieter and more atmospheric than the busy daytime crowds, with the lantern lighting adding a distinctly different photographic angle.",
            tourCard: { slug: "nara-after-dark-sacred-deer-lantern-walk-with-hidden-views-by-local-operator", title: "Nara After Dark: Sacred Deer Lantern Walk", description: "A nighttime lantern walking tour through Nara's deer park with hidden viewpoints.", price: "From $70", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nara-after-dark-sacred-deer-lantern-walk-with-hidden-views-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Deer are typically calmer at night with fewer crowds, making this a good pick for travelers who found the daytime park too busy.",
          },
        ],
        faqs: [
          { q: "Is the Nara deer lantern night walk worth it?", a: "Yes, the park feels genuinely different and far quieter after dark, with the lantern lighting adding a distinct photographic angle." },
        ],
      };

    case "is-deer-ceramic-figurine-workshop-worth-it-nara":
      return {
        title: "Is the Design Your Own Deer Ceramic Figurine Experience Worth It in Nara?",
        description: "An honest look at the deer ceramic figurine design experience in Nara.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/design-your-own-deer-ceramic-figurine-with-shipping-in-nara/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Rather than just buying a deer souvenir, this lets you design and glaze your own ceramic deer figurine, with shipping arranged so you don't have to carry a fragile piece home — worth it as a relaxed, personal craft activity that ties directly into Nara's deer theme.",
            tourCard: { slug: "design-your-own-deer-ceramic-figurine-with-shipping-in-nara", title: "Design Your Own Deer Ceramic Figurine with Shipping in Nara", description: "A hands-on ceramic deer figurine design experience with shipping included.", price: "From $67", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/design-your-own-deer-ceramic-figurine-with-shipping-in-nara/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm shipping timelines and destination coverage before booking, since the glazed and fired piece won't be ready to take with you same-day.",
          },
        ],
        faqs: [
          { q: "Is the deer ceramic figurine design experience worth it in Nara?", a: "Yes, it's a relaxed, personal craft activity tied directly to the city's deer theme, with shipping handled for you." },
        ],
      };

    case "is-furoshiki-experience-lunch-worth-it-nara":
      return {
        title: "Is the Guided Tour with Furoshiki Experience and Lunch Worth It in Nara?",
        description: "An honest look at the guided tour with a furoshiki wrapping experience and lunch in Nara.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/guided-tour-with-furoshiki-experience-and-lunch-in-nara/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Furoshiki, the traditional Japanese art of cloth wrapping, is a genuinely practical skill as well as a craft, and this tour combines learning it with a guided walk and lunch, worth it for travelers who want a fuller half-day package rather than a standalone short workshop.",
            tourCard: { slug: "guided-tour-with-furoshiki-experience-and-lunch-in-nara", title: "Guided Tour with Furoshiki Experience and Lunch in Nara", description: "A guided tour combining a furoshiki cloth-wrapping experience with lunch.", price: "From $108", duration: "5.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/guided-tour-with-furoshiki-experience-and-lunch-in-nara/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Keep your furoshiki cloth afterward — it's a genuinely useful, reusable alternative to gift wrap or a shopping bag back home.",
          },
        ],
        faqs: [
          { q: "Is the guided tour with furoshiki experience and lunch worth it in Nara?", a: "Yes, it packages a genuinely useful traditional skill with a guided walk and meal for a fuller half-day experience." },
        ],
      };

    case "is-hozanji-temple-cable-car-evening-tour-worth-it-nara":
      return {
        title: "Is the Hozanji Temple and Mount Ikoma Cable Car Evening Tour Worth It?",
        description: "An honest look at the Hozanji Temple and Mount Ikoma cable car evening tour from Osaka.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788086163/asiabylocals/tours/nara-direct-halloween-special-nara-mountain-temple-night/img0.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hozanji Temple on Mount Ikoma is well off the standard Nara Park circuit, and reaching it by cable car at night adds a genuinely different, quieter mountain-temple atmosphere plus city-light views on the ride, worth it for travelers who've already done the main deer park sights and want something distinct.",
            tourCard: { slug: "hozanji-temple-evening-tour", title: "Hozanji Temple and Mount Ikoma Cable Car Evening Tour", description: "An evening tour to Hozanji Temple via the Mount Ikoma cable car.", price: "From $52", duration: "3.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788086163/asiabylocals/tours/nara-direct-halloween-special-nara-mountain-temple-night/img0.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dress warmer than you think you'll need — mountain evenings cool down noticeably compared to the city below.",
          },
        ],
        faqs: [
          { q: "Is the Hozanji Temple and Mount Ikoma cable car evening tour worth it?", a: "Yes, for a genuinely different, quieter mountain-temple experience with city-light views, once you've already covered the main deer park sights." },
        ],
      };

    case "is-ebike-nara-highlights-tour-worth-it-nara":
      return {
        title: "Is the E-Bike Nara Highlights Tour Worth It?",
        description: "An honest look at the e-bike Nara highlights tour covering Todaiji, knives, deer, and shrines.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/e-bike-nara-highlights-todaiji-knives-deer-shrine-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Covering Nara's spread-out sights by e-bike rather than on foot lets you fit in more ground, including stops beyond the core park that a walking tour typically skips, worth it specifically for travelers who want an efficient, active way to see more of the city in one outing.",
            tourCard: { slug: "e-bike-nara-highlights-todaiji-knives-deer-shrine-by-local-operator", title: "E-Bike Nara Highlights - Todaiji, Knives, Deer, Shrine", description: "An e-bike tour covering Nara's highlights including Todaiji and local craft stops.", price: "From $70", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/e-bike-nara-highlights-todaiji-knives-deer-shrine-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm the e-bike sizing and whether a license or ID is needed before the tour, since requirements can vary by operator.",
          },
        ],
        faqs: [
          { q: "Is the e-bike Nara highlights tour worth it?", a: "Yes, for travelers who want an efficient, active way to cover more ground than a standard walking tour allows." },
        ],
      };

    case "is-food-bar-hopping-tour-worth-it-nara":
      return {
        title: "Is the Food and Bar Hopping Tour Worth It in Nara?",
        description: "An honest look at the choose-your-start-spot food and bar hopping tour in Nara.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/choose-your-start-spot-food-and-bar-hopping-tour-in-nara/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hopping between small bars and food stops in Nara's old streets with a local who already knows which doors to walk through gets you into places a solo evening wouldn't find, worth it for travelers wanting a genuine local night out rather than another temple circuit.",
            tourCard: { slug: "choose-your-start-spot-food-and-bar-hopping-tour-in-nara", title: "Choose Your Start Spot Food and Bar Hopping Tour in Nara", description: "A food and bar hopping tour through Nara's local spots, starting wherever suits you.", price: "From $279", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/choose-your-start-spot-food-and-bar-hopping-tour-in-nara/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go on an empty stomach, since this is paced around tastings and drinks at each stop rather than one sit-down meal.",
          },
        ],
        faqs: [
          { q: "Is the food and bar hopping tour worth it in Nara?", a: "Yes, for a genuine local evening out that a solo visitor likely wouldn't piece together alone." },
        ],
      };

    case "is-art-forest-hidden-temples-tour-worth-it-nara":
      return {
        title: "Is the Art Forest and Hidden-Gem Temples Day Tour Worth It in Nara?",
        description: "An honest look at the Nara Art Forest, hidden-gem temples day tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nara-art-forest-hidden-gem-temples-day-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing an outdoor art forest with small temples well off the main deer park circuit gives you a genuinely different day than the standard Todai-ji route, worth it for travelers who've already covered the headline sights and want something quieter and less photographed.",
            tourCard: { slug: "nara-art-forest-hidden-gem-temples-day-tour", title: "Nara Art Forest, Hidden-gem Temples Day Tour", description: "A day tour combining an outdoor art forest with Nara's lesser-known temples.", price: "From $260", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/nara-art-forest-hidden-gem-temples-day-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable walking shoes, since the forest and temple stops involve uneven ground and more distance than the central park loop.",
          },
        ],
        faqs: [
          { q: "Is the art forest and hidden-gem temples day tour worth it in Nara?", a: "Yes, for travelers who've done the main deer park sights and want a quieter, less touristed day." },
        ],
      };

    case "is-takayama-tea-whisk-craft-worth-it-nara":
      return {
        title: "Is the Takayama Tea Whisk Craft and Tea Culture Experience Worth It in Nara?",
        description: "An honest look at the Nara Takayama tea whisk craft and tea culture experience.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nara-takayama-tea-whisk-craft-and-tea-culture-experience-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning the Takayama chasen (tea whisk) craft from a local maker gives a specific, hands-on look at a tea-ceremony tool most visitors have never thought about, worth it for travelers wanting a genuine craft experience beyond a standard tea ceremony.",
            tourCard: { slug: "nara-takayama-tea-whisk-craft-and-tea-culture-experience-by-local-operator", title: "Nara Takayama Tea Whisk Craft and Tea Culture Experience by Local Operator", description: "A hands-on tea whisk craft and tea culture experience with a local operator in Nara.", price: "From $463", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/nara-takayama-tea-whisk-craft-and-tea-culture-experience-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book ahead, since this runs with a specialist craftsperson rather than a general tour guide and slots are limited.",
          },
        ],
        faqs: [
          { q: "Is the Takayama tea whisk craft experience worth it in Nara?", a: "Yes, for travelers wanting a genuine hands-on craft experience that goes beyond a standard tea ceremony." },
        ],
      };

    default:
      return null;
  }
}
