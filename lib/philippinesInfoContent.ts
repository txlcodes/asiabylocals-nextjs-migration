// Philippines (Manila + Cebu) authority pages (2026-10). Same CityInfoData
// shape as lib/taiwanInfoContent.ts / lib/malaysiaInfoContent.ts. Philippines
// launched with 677 live tours (Manila 213, Cebu 464) and zero authority
// pages — this is the first batch, 30 pages (13 Manila, 17 Cebu, weighted
// toward Cebu's larger tour count). Reached via getPhilippinesInfoContent()
// -> getCityInfoContent(). Every tourCard slug is taken from the live tour
// list: GET /api/public/tours?country=Philippines&city=Manila&status=approved
// and city=Cebu.
import type { CityInfoData } from './cityInfoContent';

export function getPhilippinesInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    // ============ MANILA ============

    case "best-time-to-visit-manila":
      return {
        title: "Best Time to Visit Manila (2026): Weather, Typhoons and Heat Month by Month",
        description: "Manila runs hot and humid year-round with a real typhoon season from June through November. Here's when to actually go, and what each season means for your itinerary.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c8d25b1bc8b9093b24ce020a81b9aaab739c288090ce928c9f2877c5033dffcf.jpg",
        fastFacts: [
          { icon: "Sun", label: "Best overall window", value: "December to February — driest, least humid, no typhoon risk" },
          { icon: "AlertTriangle", label: "Typhoon season", value: "June to November, peaking July-October" },
          { icon: "Thermometer", label: "Hottest, driest months", value: "March to May, 'summer' — temperatures often exceed 35°C" },
          { icon: "CloudRain", label: "Wettest months", value: "July to September, driven by the southwest monsoon (habagat)" },
        ],
        sections: [
          {
            title: "December to February Is the Genuinely Comfortable Window",
            content: "Manila sits close enough to the equator that there's no real cold season, but December through February is as close as it gets to comfortable: humidity drops from the suffocating mid-year peak, daytime highs settle into the low 30s°C rather than pushing 36-38°C, and typhoon risk is essentially zero. This is also the Philippines' most popular domestic travel season because of Christmas and New Year, which means flights and hotels in Manila itself are not cheap, but the weather dividend is real if you're walking Intramuros for hours or doing a Tagaytay day trip where visibility over Taal Lake actually matters.\n\nThe tradeoff is crowding at major sights and higher prices around the holidays specifically; late January through February threads the needle of good weather with lower demand.",
          },
          {
            title: "June to November Carries Genuine Typhoon Risk, Not Just Rain",
            content: "The Philippines sits directly in the Pacific typhoon belt, and Metro Manila's own typhoon season runs roughly June through November, peaking from July to October. This isn't a minor planning footnote — a direct or near-direct typhoon hit can shut down flights into and out of NAIA for a day or more, flood low-lying streets across the metro (Manila's drainage system struggles with sustained heavy rain even without a typhoon), and suspend outdoor activities and sometimes work and school city-wide. Signal warnings are issued ahead of time and are worth checking (PAGASA, the Philippine weather bureau, publishes them), but a trip booked in this window should build in at least one flexible buffer day rather than assuming a tight itinerary will hold.\n\nWithin this window, the **southwest monsoon (habagat, roughly July-September)** adds its own sustained heavy rain on top of typhoon risk, distinct from a typhoon itself in that it's a steady wet pattern rather than a single storm system. August and September are typically the wettest calendar months in Manila for this reason.",
            tourCard: { slug: "manila-manila-bay-sunset-walking-tour-waterfront", title: "Manila: Manila Bay Sunset Walking Tour & Waterfront History", description: "An evening-focused walk that works around daytime heat or an afternoon downpour.", price: "From $79", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c8d25b1bc8b9093b24ce020a81b9aaab739c288090ce928c9f2877c5033dffcf.jpg" },
          },
          {
            title: "March to May: Manila's Hot, Dry 'Summer'",
            content: "March through May is the Philippines' hot dry season, and in Manila that means daytime highs frequently exceeding 35°C with intense sun and minimal cloud cover — the heat is more of a planning issue here than the humidity, which is lower than the June-November stretch. April and May specifically are when most Manila residents try to get out of the city to the beach or mountains, which is worth knowing if you're trying to book a Tagaytay or Batangas day trip during this window.\n\nThis is a reasonable season for walking tours of Intramuros if you schedule them for early morning or late afternoon rather than midday, and it's the safest weather window outside December-February for anyone specifically avoiding typhoon risk while still wanting warm, dry days.",
          },
        ],
        faqs: [
          { q: "What is the best month to visit Manila?", a: "January and February are the strongest overall months: typhoon season has fully ended, humidity is at its lowest, and daytime temperatures are the mildest the city gets, without the holiday-season crowding of December." },
          { q: "When is typhoon season in the Philippines?", a: "Roughly June through November for Metro Manila, peaking July through October. A direct hit can suspend flights, flood streets and shut down outdoor activities city-wide for a day or more, so build flexibility into trips during this window." },
          { q: "Is Manila always hot?", a: "Yes, essentially — there's no true cold season. March to May is the hottest, driest stretch; June to November is hot and increasingly wet with typhoon risk; December to February is the mildest and driest comfortable window." },
          { q: "What is the southwest monsoon (habagat)?", a: "A seasonal wind pattern, roughly July through September, that brings sustained heavy rain to Manila distinct from a typhoon's single storm track. It overlaps with typhoon season and is the main reason August-September are the wettest calendar months." },
        ],
      };

    case "things-to-do-in-manila":
      return {
        title: "20+ Best Things to Do in Manila (2026): The Complete List",
        description: "From Intramuros and Fort Santiago to jeepney food crawls and a Manila Bay sunset — the real list of what's worth your time in the Philippine capital.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/35b2c0e467012b43d605518d1fac67230f37b8c185310e2f2326b06a6c53bb28.jpeg",
        fastFacts: [
          { icon: "Landmark", label: "Top historic site", value: "Intramuros, Manila's walled Spanish colonial core" },
          { icon: "Sunset", label: "Best free activity", value: "A Manila Bay sunset walk along the waterfront" },
          { icon: "Utensils", label: "Don't skip", value: "A guided food crawl through Binondo, the world's oldest Chinatown" },
          { icon: "MapPin", label: "Easiest day trip", value: "Tagaytay, for the Taal Volcano ridge view" },
        ],
        sections: [
          {
            title: "Intramuros: Manila's Walled Spanish Core",
            content: "**Intramuros** is the obvious starting point for any first visit — a walled district built by Spanish colonizers starting in 1571, and the historic seat of Spanish, then American, then Japanese colonial administration until much of it was flattened in the 1945 Battle of Manila. What survives and has been restored is genuinely striking: cobblestone streets, Baroque churches including San Agustin Church (a UNESCO World Heritage Site and the oldest stone church in the Philippines), and the old city walls themselves.\n\nInside Intramuros, **Fort Santiago** is the single most important stop — a citadel that served as a Spanish military fort, then infamously as a Japanese prison and execution site during WWII, and is where Filipino national hero José Rizal spent his final night before his 1896 execution. His cell and the bronze footsteps marking his last walk to the execution site are genuinely moving rather than a staged tourist add-on.",
            tourCard: { slug: "manila-tour-of-fort-santiagos-dungeons-rizals", title: "Manila: Tour of Fort Santiago's Dungeons & Rizal's Last Walk", description: "A guided walk through the citadel's WWII dungeons and Rizal's final hours.", price: "From $47", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/36fa199a7cab779366613d14f92d23bfa6c36f3abd4701ea8785946e5fb05aa2.jpg" },
          },
          {
            title: "Binondo and Chinatown: The World's Oldest Chinatown",
            content: "**Binondo**, founded in 1594, claims the title of the world's oldest continuously operating Chinatown, predating most others by centuries. It's a genuinely dense food destination — dumpling houses, century-old noodle shops and Hokkien-Filipino fusion dishes that don't exist quite the same way anywhere else, a legacy of Chinese merchants who settled Manila under Spanish rule. A guided food tour is worth it here specifically because the best stalls and shops aren't always obvious from the street, and a local guide gets you past the language and ordering barrier quickly.\n\nBinondo sits adjacent to Intramuros across the Pasig River, so the two pair naturally into a single half-day covering history and food back to back.",
            tourCard: { slug: "manila-binondo-chinatown-walking-tour-with-food", title: "Manila: Binondo Chinatown Walking Tour with Food Samples", description: "A guided crawl through the world's oldest Chinatown with tastings along the way.", price: "From $194", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2adfd9286c73fc964db3fc7c7ca20b32f882093c176da73e237ebc5e4a5b318d.jpg" },
          },
          {
            title: "Manila Bay, Ocean Park and the Waterfront",
            content: "**Manila Bay's** sunset is one of the city's best free attractions, best experienced along the Baywalk promenade between Roxas Boulevard and the Cultural Center of the Philippines — a genuinely spectacular, nearly year-round orange-red sunset over the bay's open water that locals treat as a daily ritual rather than a tourist spectacle. **Manila Ocean Park**, right next to Rizal Park, is a solid indoor option for an underwater-tunnel walk through a shark and ray tank if you want a break from the heat or a rainy-day backup.\n\nRizal Park itself (Luneta), where José Rizal was executed in 1896, anchors the waterfront with his monument and is a reasonable spot to decompress between Intramuros and the bay.",
            tourCard: { slug: "manila-ocean-park-tour-with-an-underwater-tunnel", title: "Manila Ocean Park: Tour with an Underwater Tunnel Walk", description: "An indoor aquarium walk-through that works as a heat or rain backup.", price: "From $87", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3739d74f1d646c641834f815c2ffe1dd4c2ed6d9ffa0cc1e09bd3532045f057b.jpg" },
          },
          {
            title: "If You Have More Time: Tagaytay and Beyond",
            content: "**Tagaytay**, roughly 1.5-2 hours south of Manila by road, sits on a ridge overlooking **Taal Lake and Taal Volcano**, one of the smallest active volcanoes in the world and genuinely impressive to see from the ridge with a coffee in hand. It's the most popular day trip from Manila for a reason — cooler highland air, the volcano view, and local specialties like bulalo (beef shank soup) and fresh produce from the surrounding farms.\n\nFor anyone with a full extra day, the **Banaue and Batad rice terraces** further north are a genuine bucket-list detour, though they require an overnight commitment rather than a single day. See our dedicated Taal Volcano day trip guide for the specifics on the Tagaytay option.",
            tourCard: { slug: "private-tour-manila-tagaytay-taal-volcano-day-tour", title: "Private Tour! Manila, Tagaytay & Taal Volcano Day Tour", description: "A full day covering the Tagaytay ridge view and Taal Volcano in one private trip.", price: "From $201", duration: "11 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6304876ee6b3c390549e2de990309b11d031c6621df95405850d1fbf2bca7faa.jpg" },
          },
        ],
        faqs: [
          { q: "What is Manila's number one attraction?", a: "Intramuros, the walled Spanish colonial core, is the single most important historic site, with Fort Santiago inside it as the standout stop for its WWII and José Rizal history. Binondo's Chinatown food scene and a Manila Bay sunset are close behind." },
          { q: "Is one day enough to see Manila?", a: "You can cover Intramuros, Fort Santiago, a Binondo food stop and a Manila Bay sunset in one focused day, but a Tagaytay/Taal Volcano day trip needs an additional full day of its own." },
          { q: "What is there to do in Manila besides history?", a: "A genuine amount: Binondo's food scene, Manila Ocean Park, a Manila Bay sunset walk, Makati's modern skyline and nightlife, and day trips to Tagaytay for the Taal Volcano view." },
          { q: "Is Manila good for a short layover?", a: "Reasonably — NAIA is roughly 30-45 minutes from Intramuros depending on traffic, and a focused half-day covering Intramuros and Fort Santiago fits into a long layover, though Manila's traffic makes timing tighter than it looks on a map." },
        ],
      };

    case "manila-travel-guide-2026":
      return {
        title: "Manila Travel Guide 2026: Everything You Need to Know Before You Go",
        description: "A practical first-time guide to Manila — entry rules, money, getting around, language and the traffic reality that shapes every itinerary in this city.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dd6771bdecc93347e02fe6676f14ce2aa9ce7aa4e5f271eea882a7318d5454e8.jpg",
        fastFacts: [
          { icon: "Globe", label: "Entry", value: "Most Western and many Asian nationalities visa-free for up to 30 days" },
          { icon: "DollarSign", label: "Currency", value: "Philippine Peso (PHP/₱)" },
          { icon: "Car", label: "Getting around", value: "Grab ride-hailing, jeepneys, LRT/MRT — traffic is the main planning constraint" },
          { icon: "MessageCircle", label: "Languages", value: "Filipino (Tagalog) and English, both official; English is very widely spoken" },
        ],
        sections: [
          {
            title: "Entry Rules: Visa-Free for Most, 30 Days Standard",
            content: "The Philippines runs one of the more generous visa-free regimes in Southeast Asia. Citizens of the United States, Canada, the United Kingdom, most of the EU, Australia, New Zealand and a wide range of other nationalities can enter visa-free for stays of up to **30 days**, extendable at a Bureau of Immigration office for those wanting to stay longer. Entry requires a passport valid for at least six months beyond arrival and, technically, proof of onward travel, though this is inconsistently checked.\n\nEvery arriving traveler must also complete the **eTravel registration**, a free online arrival form similar to other countries' digital arrival cards, ideally completed within 72 hours before landing. See our dedicated Philippines visa guide for the full nationality breakdown and extension process.",
          },
          {
            title: "Money and Costs",
            content: "The **Philippine Peso (₱/PHP)** is the local currency. Cards are widely accepted in malls, hotels and chain restaurants in Manila, but a large share of jeepney fares, street food, sari-sari stores and smaller eateries are cash-only, so carry pesos rather than assuming card payment everywhere. GCash, a mobile wallet, is extremely widely used by Filipinos for everyday payments but typically requires a local SIM and bank-linkable setup, so it's not a practical default for a short-term visitor.\n\nManila is good value by most standards: a hawker-style meal or jeepney-stop eatery runs roughly ₱100-200, a mid-range restaurant dinner ₱500-1,200 per person, and a 3-4 star hotel room commonly ₱3,000-6,000/night depending on location and season. Tipping isn't mandatory but is appreciated and increasingly expected in tourist-facing restaurants and for tour guides.",
          },
          {
            title: "Getting Around: Traffic Is the Real Planning Variable",
            content: "Manila's traffic is a genuine, daily, citywide constraint on itinerary planning, not an occasional inconvenience — see our dedicated traffic reality guide for the specifics, but the short version is: budget far more transit time between points than the map distance suggests, especially during weekday rush hours (roughly 7-9am and 5-8pm). **Grab** (ride-hailing) is the practical default for most visitors, far more reliable and comfortable than hailing a metered taxi, though surge pricing during rush hour and rain is common. The **LRT and MRT** elevated rail lines cover some key corridors (including a useful connection toward Intramuros) and avoid surface traffic entirely, worth using when your route lines up with a station.\n\n**Jeepneys**, the Philippines' iconic modified-jeep public transport, are the cheapest option and a genuine piece of local culture worth experiencing at least once — see our dedicated jeepney guide for how routes and fares actually work.",
            tourCard: { slug: "manila-food-tour-cooking-local-market-visit-via", title: "Manila: Food Tour! Cooking & Local Market Visit via Jeepney", description: "A guided food and market tour that uses jeepneys as transport, not just a photo op.", price: "From $82", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0383216b8ddad3cad5ea7067eeca7d08916a68c1adefa530ee5ddb78961f7f15.png" },
          },
          {
            title: "Language, Food and Everyday Etiquette",
            content: "**Filipino (Tagalog)** and **English** are both official languages, and English is spoken extremely widely — more so than in most other Southeast Asian capitals, a legacy of American colonial-era schooling, and nearly all signage, menus and transport information appear in English. This makes Manila genuinely easy to navigate independently compared to cities where a language barrier complicates every interaction.\n\nFilipino food culture is built around rice, grilled and adobo-style dishes, and a strong Spanish-Chinese-Malay fusion identity — adobo, sinigang (sour tamarind soup), lechon (whole roast pig, especially associated with Cebu) and halo-halo (a shaved-ice dessert) are the dishes worth prioritizing. Filipinos are broadly warm and hospitality-oriented toward visitors; directly asking for help is rarely met with reluctance, even through a minor communication gap.",
          },
        ],
        faqs: [
          { q: "Do I need a visa for the Philippines?", a: "Most Western nationalities and many Asian ones do not — citizens of the US, UK, most of the EU, Australia, New Zealand and others can enter visa-free for up to 30 days. Everyone must complete the free online eTravel registration before arrival regardless." },
          { q: "What currency does the Philippines use?", a: "The Philippine Peso (₱/PHP). Cards work in malls and hotels, but cash is needed for jeepneys, street food and many smaller local eateries." },
          { q: "Is English spoken in Manila?", a: "Yes, very widely — English is a co-official language and spoken fluently by most residents, a legacy of American colonial-era education. Signage and menus are typically bilingual or English-only." },
          { q: "What is the biggest practical challenge of visiting Manila?", a: "Traffic. It affects almost every itinerary decision in the city — budget significantly more transit time than map distance suggests, especially on weekdays, and see our dedicated traffic reality guide before planning a tight schedule." },
        ],
      };

    case "manila-1-day-itinerary":
      return {
        title: "The Perfect 1-Day Manila Itinerary (2026): What's Actually Possible",
        description: "A realistic single-day Manila itinerary built around Intramuros, Fort Santiago and a Manila Bay sunset — honest about what fits given the city's traffic.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e8a9a78b3d24eade6a0b93f0e3079bbe6e7a46b0ace2ba8c72ede3dae4f3544e.jpg",
        sections: [
          {
            title: "Morning: Intramuros and Fort Santiago",
            content: "Start inside **Intramuros** as early as you reasonably can — the walled district is at its most walkable before midday heat sets in, and Fort Santiago in particular benefits from fewer crowds early. Walk the old city walls, visit San Agustin Church, and give Fort Santiago itself proper time for the WWII dungeons and the José Rizal exhibit covering his final hours before execution.",
            tourCard: { slug: "manila-3-hour-intramuros-guided-walking-tour", title: "Manila: 3-Hour Intramuros Guided Walking Tour", description: "A guided morning loop through the walled city's key sights.", price: "From $76", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/35b2c0e467012b43d605518d1fac67230f37b8c185310e2f2326b06a6c53bb28.jpeg" },
          },
          {
            title: "Midday: Binondo Food Crawl",
            content: "Cross into **Binondo**, the world's oldest Chinatown, for lunch via a food tour or self-guided wandering through its noodle shops and dumpling houses — this is a short trip from Intramuros but Manila traffic means it's still worth budgeting 20-30 minutes for what looks like a nearby crossing on a map. A guided food stop here solves the ordering-language gap quickly if you're short on time.",
            tourCard: { slug: "flavors-of-manila-guided-7-food-tasting-tour-with", title: "Flavors of Manila: Guided 7+ Food Tasting Tour with a Local", description: "A compact midday food crawl that fits neatly into a one-day itinerary.", price: "From $81", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4b1974bdbe8c2ee31bdb359d1afbaf7d41777510b2ba9fc06f3f98040da33756.jpg" },
          },
          {
            title: "Evening: Manila Bay Sunset",
            content: "Close the day along **Manila Bay's Baywalk**, between Roxas Boulevard and the Cultural Center of the Philippines, for one of the city's best free experiences — a genuinely dramatic sunset over open water that's become a daily local ritual. Combine it with Rizal Park nearby if you still have energy.\n\n**The honest tradeoff of a one-day itinerary:** you will not have time to add a Tagaytay/Taal Volcano day trip or Makati's modern district. If either matters more than the Intramuros-to-bay loop above, swap this plan — Manila genuinely rewards a 3-day trip; see our 3-day itinerary for the fuller version.",
            tourCard: { slug: "manila-manila-bay-sunset-walking-tour-waterfront", title: "Manila: Manila Bay Sunset Walking Tour & Waterfront History", description: "A guided evening walk timed to the bay's sunset.", price: "From $79", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c8d25b1bc8b9093b24ce020a81b9aaab739c288090ce928c9f2877c5033dffcf.jpg" },
          },
        ],
        faqs: [
          { q: "Can you see Manila in one day?", a: "You can realistically cover Intramuros, Fort Santiago, a Binondo food stop and a Manila Bay sunset in one focused day. Tagaytay's Taal Volcano day trip and Makati won't fit — those need an additional day." },
          { q: "What's the best order for a Manila day trip?", a: "Intramuros and Fort Santiago in the morning before the heat builds, Binondo for lunch, and Manila Bay for sunset in the evening — this keeps outdoor walking in the cooler parts of the day." },
          { q: "Is traffic a problem for a one-day Manila itinerary?", a: "Yes, budget for it — even the short Intramuros-to-Binondo crossing can take longer than a map suggests. Stick to a geographically compact loop like the one above rather than zigzagging across the metro." },
        ],
      };

    case "philippines-visa-guide-for-tourists":
      return {
        title: "Philippines Visa Guide 2026: Who Needs One, Who Doesn't, and the eTravel Form",
        description: "The Philippines runs a generous 30-day visa-free regime for most nationalities. Here's who qualifies, how extensions work, and what the mandatory eTravel registration actually requires.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dd6771bdecc93347e02fe6676f14ce2aa9ce7aa4e5f271eea882a7318d5454e8.jpg",
        fastFacts: [
          { icon: "Clock", label: "Most nationalities (US/Canada/UK/EU/Australia/NZ and more)", value: "30 days visa-free on arrival" },
          { icon: "FileText", label: "Mandatory for everyone", value: "Free online eTravel registration, ideally within 72 hours before arrival" },
          { icon: "Calendar", label: "Extensions", value: "Available at a Bureau of Immigration office, typically in increments up to 59 days then beyond" },
          { icon: "Globe", label: "Passport validity", value: "At least 6 months beyond your planned departure date" },
        ],
        sections: [
          {
            title: "Who Can Enter Visa-Free, and for How Long",
            content: "The Philippines' visa-free list covers a very wide range of nationalities. **United States, Canada, United Kingdom, Japan, South Korea, Australia, New Zealand** and almost all **European Union** nationalities can enter visa-free for up to **30 days**. This is one of the more straightforward entry regimes in the region — there's no separate trial program complexity to track, as there sometimes is elsewhere in Southeast Asia, and the 30-day allowance applies consistently across most eligible passports.\n\nIf your nationality isn't on the visa-free list, you'll need to apply at a Philippine embassy or consulate in advance; this generally cannot be arranged on arrival.",
          },
          {
            title: "The eTravel Registration Is Mandatory for Everyone",
            content: "Regardless of visa-free status, every visitor must complete the **eTravel** online form, ideally within **72 hours** before arrival, through the Philippines' official government portal. This covers passport, flight and health-declaration-style details and is free — it is not a visa application, but skipping it can cause delays at the immigration counter, and third-party sites sometimes charge a fee for something free to do directly through the official portal.\n\nKeep your passport valid for at least six months beyond your planned departure, and be ready to show proof of onward or return travel if asked, though enforcement of this specific check varies.",
          },
          {
            title: "Extending Your Stay Beyond 30 Days",
            content: "Visitors wanting to stay longer than the initial 30-day visa-free period can extend at a **Bureau of Immigration** office in Manila or other major cities, typically in further increments, with fees that increase the longer and more frequently you extend. This is a routine, well-trodden process for long-stay travelers and digital nomads in the Philippines, but it does require an in-person visit and should be planned a few days ahead of your current permit's expiry rather than left to the last day.",
          },
        ],
        faqs: [
          { q: "Do Americans need a visa for the Philippines?", a: "No — US citizens can enter visa-free for up to 30 days, but must still complete the free online eTravel registration before arrival." },
          { q: "What is the Philippines' eTravel form?", a: "A mandatory online registration, separate from any visa, completed within 72 days before arrival through the official government portal. It's free and covers passport, flight and basic health details." },
          { q: "Can I extend my stay in the Philippines past 30 days?", a: "Yes — visit a Bureau of Immigration office before your current permit expires to extend in further increments. This is routine for travelers wanting to stay longer than the initial visa-free period." },
          { q: "How long must my passport be valid to enter the Philippines?", a: "At least six months beyond your planned departure date, which is checked at check-in and immigration." },
        ],
      };

    case "intramuros-fort-santiago-guide":
      return {
        title: "Intramuros and Fort Santiago Guide 2026: What to See and Rizal's Last Walk",
        description: "Manila's walled Spanish colonial core and the fort where José Rizal spent his final night — what's actually worth your time inside Intramuros and Fort Santiago.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/36fa199a7cab779366613d14f92d23bfa6c36f3abd4701ea8785946e5fb05aa2.jpg",
        fastFacts: [
          { icon: "Landmark", label: "Built", value: "Spanish colonial walled city, construction began 1571" },
          { icon: "Church", label: "Key stop", value: "San Agustin Church — UNESCO World Heritage, oldest stone church in the Philippines" },
          { icon: "History", label: "Fort Santiago's dark history", value: "Spanish military fort, later a Japanese WWII prison and execution site" },
          { icon: "Clock", label: "Time needed", value: "Half a day minimum to cover the walls, San Agustin and Fort Santiago properly" },
        ],
        sections: [
          {
            title: "Intramuros: What Survived and What Was Rebuilt",
            content: "**Intramuros** ('within the walls') was Manila's entire fortified city under Spanish rule, built starting in 1571 to defend against raids and foreign incursion. Much of what you see today is reconstruction — the district was devastated in the 1945 Battle of Manila during WWII, when Japanese forces made their last stand here and American artillery leveled most of the original structures. **San Agustin Church**, a UNESCO World Heritage Site and the oldest stone church in the Philippines (completed 1607), is the one major building that survived largely intact, and its interior ceiling trompe l'oeil paintings are worth slowing down for.\n\nWalking the old city walls themselves, particularly the Baluarte de San Diego bastion, gives a sense of the fortification's original scale even where buildings inside have been rebuilt.",
            tourCard: { slug: "manila-3-hour-intramuros-guided-walking-tour", title: "Manila: 3-Hour Intramuros Guided Walking Tour", description: "A guided loop covering the walls, San Agustin Church and the district's layout.", price: "From $76", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/35b2c0e467012b43d605518d1fac67230f37b8c185310e2f2326b06a6c53bb28.jpeg" },
          },
          {
            title: "Fort Santiago: Rizal's Final Hours and the WWII Dungeons",
            content: "**Fort Santiago**, at the river mouth within Intramuros, served first as the Spanish colonial military headquarters, then — far more darkly — as a Japanese prison and execution site during the WWII occupation. The fort's **dungeons**, partially flooded by the Pasig River at high tide, held and killed an unknown number of prisoners, and walking through them is a genuinely sobering experience rather than a staged attraction.\n\nThe fort's best-known association is with **José Rizal**, the Philippines' national hero, executed by Spanish colonial authorities in 1896 for his writing and advocacy against colonial rule. His former cell is preserved as a shrine, and bronze footprints embedded in the ground trace his actual final walk from the cell to the execution site at what is now Rizal Park nearby — a detail that makes the history concrete rather than abstract.",
            tourCard: { slug: "manila-tour-of-fort-santiagos-dungeons-rizals", title: "Manila: Tour of Fort Santiago's Dungeons & Rizal's Last Walk", description: "A guided walk through the fort's WWII history and Rizal's final hours.", price: "From $47", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/36fa199a7cab779366613d14f92d23bfa6c36f3abd4701ea8785946e5fb05aa2.jpg" },
          },
          {
            title: "Timing, Tickets and What to Pair It With",
            content: "Both Intramuros and Fort Santiago are best visited in the morning, before midday heat and crowds build — the district is largely outdoors and shadeless on its open plazas and walls. Entry to the fort carries a modest admission fee; a guided tour bundles this in and adds the historical context that's easy to miss reading signage alone, especially the Rizal narrative, which rewards a guide's storytelling.\n\nPair the visit with **Binondo**, the world's oldest Chinatown, a short crossing away, for a food stop that naturally follows a morning of history. See our dedicated Binondo and 1-day Manila itinerary guides for how to sequence the rest of the day.",
          },
        ],
        faqs: [
          { q: "How much time do you need for Intramuros and Fort Santiago?", a: "Budget at least half a day — roughly 2-3 hours for Fort Santiago alone if you want the dungeons and Rizal exhibit properly, plus another hour or two for the walls and San Agustin Church." },
          { q: "What happened to José Rizal at Fort Santiago?", a: "He spent his final night in a cell there before being executed by Spanish colonial authorities in 1896. Bronze footprints trace his actual last walk from the cell to the execution site, now Rizal Park." },
          { q: "Is San Agustin Church worth visiting?", a: "Yes — it's a UNESCO World Heritage Site and the oldest stone church in the Philippines, one of the few Intramuros structures that survived WWII largely intact, with a notable trompe l'oeil ceiling inside." },
          { q: "Is Intramuros walkable without a guide?", a: "Yes, the layout is straightforward, but a guide adds real value for Fort Santiago's history specifically — the WWII and Rizal context isn't fully conveyed by signage alone." },
        ],
      };

    case "manila-jeepney-guide":
      return {
        title: "Manila Jeepney Guide 2026: How to Actually Ride the Philippines' Icon",
        description: "Jeepneys are cheap, everywhere, and genuinely confusing on a first try. Here's how routes, fares and boarding actually work for a visitor.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0383216b8ddad3cad5ea7067eeca7d08916a68c1adefa530ee5ddb78961f7f15.png",
        fastFacts: [
          { icon: "History", label: "Origin", value: "Adapted from surplus US military jeeps left after WWII" },
          { icon: "DollarSign", label: "Base fare", value: "Roughly ₱13-15 for the first 4km, a few pesos more per additional km" },
          { icon: "MapPin", label: "Routes", value: "Painted or signed on the windshield, not centrally mapped — ask locals or a driver to confirm" },
          { icon: "FileText", label: "Note", value: "A phased 'modernization' program is gradually replacing older jeepneys with newer minibus-style units" },
        ],
        sections: [
          {
            title: "Where Jeepneys Came From and Why They Look Like That",
            content: "The jeepney grew directly out of WWII surplus — American military jeeps left behind after the war were stripped, extended, and rebuilt by Filipino mechanics into longer, open-sided passenger vehicles, then decorated with increasingly elaborate paint jobs, chrome ornaments and personal mottos that became a genuine folk art form. For decades they've been the backbone of Philippine public transport, carrying passengers along fixed routes at a flat, cheap fare, and they remain one of the country's most recognizable cultural symbols, celebrated as much as they're relied upon.\n\nA government-led **jeepney modernization program** has been gradually phasing in newer, more efficient minibus-style units to replace the classic open-sided design, a shift that's controversial among traditional drivers and operators but ongoing — expect to see both classic and modern jeepneys sharing the same routes for the foreseeable future.",
          },
          {
            title: "How to Actually Board, Pay and Get Off",
            content: "Jeepneys run **fixed routes**, usually displayed on a sign or painted directly on the vehicle's windshield or side, but there's no single centralized route map the way a metro system has one — locals learn routes by familiarity, and the easiest approach for a visitor is to ask a driver or a local at a jeepney stop whether a particular jeepney passes near your destination before boarding. Flag one down anywhere along its route (they stop on request rather than only at fixed stops), climb in through the open back, and find a seat on one of the two long benches facing each other.\n\nPay the flat **base fare** (roughly ₱13-15 for the first 4km) by passing your money forward hand to hand to other passengers until it reaches the driver — this passenger-chain payment system is standard and nobody will think it's strange that you're participating in it. Ask the driver or a passenger near the front to let you off ('Para po' — 'stop please' — is the standard phrase) when you're near your destination; jeepneys don't announce stops.",
            tourCard: { slug: "manila-food-tour-cooking-local-market-visit-via", title: "Manila: Food Tour! Cooking & Local Market Visit via Jeepney", description: "A guided tour that uses jeepneys as actual transport, with someone showing you the ropes.", price: "From $82", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0383216b8ddad3cad5ea7067eeca7d08916a68c1adefa530ee5ddb78961f7f15.png" },
          },
          {
            title: "Is It Worth the Hassle for a Visitor?",
            content: "If your main goal is efficient, predictable point-to-point transport, Grab or the LRT/MRT are more reliable choices — jeepneys don't have fixed schedules, routes can be hard to confirm with certainty, and they add to Manila's traffic and emissions. But riding at least one jeepney, even for a short stretch, is a genuinely worthwhile cultural experience precisely because of the informal, communal systems around it — the hand-to-hand fare passing, the shared bench seating, the drivers' decorated cabs.\n\nThe easiest way to try it without the route-confirmation stress is through a guided food or city tour that incorporates a jeepney leg deliberately, which is exactly what several Manila tours now do.",
          },
        ],
        faqs: [
          { q: "How much does a jeepney ride cost in Manila?", a: "Roughly ₱13-15 for the first 4km, with a few additional pesos per kilometre beyond that — one of the cheapest transport options in the city." },
          { q: "How do I know which jeepney to take?", a: "Check the route sign or windshield painting, and when in doubt, ask the driver or a local at the stop whether that jeepney passes near your destination before boarding — there's no single centralized route map." },
          { q: "How do you pay on a jeepney?", a: "Pass your fare forward hand to hand through other passengers until it reaches the driver — this is the standard system, not an informal workaround." },
          { q: "Are jeepneys being phased out?", a: "A gradual government modernization program is replacing older classic jeepneys with newer minibus-style units on some routes, but both types will likely coexist for years to come." },
        ],
      };

    case "manila-food-guide":
      return {
        title: "Manila Food Guide 2026: What to Actually Eat and Where",
        description: "Adobo, sisig, Binondo's Chinese-Filipino dumplings and halo-halo — the dishes and neighborhoods worth prioritizing on a first food-focused visit to Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4b1974bdbe8c2ee31bdb359d1afbaf7d41777510b2ba9fc06f3f98040da33756.jpg",
        fastFacts: [
          { icon: "Utensils", label: "Signature dish", value: "Adobo — meat braised in vinegar, soy sauce, garlic and bay leaf" },
          { icon: "MapPin", label: "Best food neighborhood", value: "Binondo, the world's oldest Chinatown" },
          { icon: "Flame", label: "Try at least once", value: "Sisig — sizzling chopped pork, often served still crackling on a hot plate" },
          { icon: "Dessert", label: "Classic dessert", value: "Halo-halo, a shaved-ice dessert layered with beans, jelly, fruit and leche flan" },
        ],
        sections: [
          {
            title: "The Essentials: Adobo, Sinigang and Sisig",
            content: "**Adobo** is the closest thing the Philippines has to a national dish — meat (usually chicken or pork, sometimes both together) slow-braised in vinegar, soy sauce, garlic and bay leaf until the sauce reduces into something tangy and deeply savory. Every family and restaurant has its own version, and there's genuine, good-natured national debate over whether the 'correct' version includes coconut milk, a Southern Philippine variant.\n\n**Sinigang**, a sour soup usually built on tamarind broth with pork, shrimp or fish and vegetables, is the dish most Filipinos reach for when craving home cooking. **Sisig**, originally a Pampanga specialty made from chopped pig face and offal seasoned with calamansi and chili, then popularized nationwide as a beer-hall staple served sizzling on a hot plate, is the one dish worth actively seeking out even if the description sounds unfamiliar — the texture and char matter more than the cut.",
          },
          {
            title: "Binondo: The World's Oldest Chinatown's Food Scene",
            content: "**Binondo**, founded in 1594, is Manila's single best food destination precisely because of its centuries-long Chinese-Filipino fusion — dumpling houses, noodle shops and specialties like fried siopao (steamed buns, often deep-fried in Binondo's version) and hopia (a flaky pastry with sweet mung bean or ube filling) that reflect generations of Hokkien immigrant cooking adapted to local ingredients. Eng Bee Tin, a decades-old hopia shop, and the noodle houses along Ongpin Street are the kind of stops a guided food tour specifically exists to find, since the best options aren't always the ones with English signage.\n\nA guided tour through Binondo also solves the real practical problem of a first visit: with dozens of stalls and shops crowded into a few dense blocks, it's easy to fill up on the wrong first few dishes without local guidance.",
            tourCard: { slug: "manila-binondo-chinatown-walking-tour-with-food", title: "Manila: Binondo Chinatown Walking Tour with Food Samples", description: "A guided crawl through the world's oldest Chinatown's dumpling houses and noodle shops.", price: "From $194", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2adfd9286c73fc964db3fc7c7ca20b32f882093c176da73e237ebc5e4a5b318d.jpg" },
          },
          {
            title: "Street Food, Markets and Halo-Halo",
            content: "Manila's street food scene runs on skewered grilled items (isaw — grilled chicken or pork intestine, genuinely popular rather than a dare-you dish), fish balls and kwek-kwek (orange-battered quail eggs) sold from carts across the city, best eaten standing at the cart rather than packaged to go. **Balut** (a fertilized duck egg, boiled and eaten from the shell) is the dish most visitors are curious and nervous about in equal measure — it's a genuine regional specialty worth trying with an open mind if you're inclined, not a shock-value gimmick.\n\n**Halo-halo**, a shaved-ice dessert layered with sweetened beans, jellies, fruit preserves, ube (purple yam) ice cream and leche flan, is the essential cooling dessert in Manila's heat and worth having at least once from a dedicated halo-halo spot rather than a mall food court version.",
            tourCard: { slug: "makati-discover-the-flavors-of-street-food-with", title: "Makati: Discover the Flavors of Street Food with the Balut Experience", description: "A guided street food crawl that includes trying balut with context, not just a dare.", price: "From $87", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2c2668dd0ee8c604a79abd7ceb03467ee020e90807f699be7b81d490bbb924c8.jpg" },
          },
        ],
        faqs: [
          { q: "What is the Philippines' national dish?", a: "Adobo is the closest thing — meat braised in vinegar, soy sauce, garlic and bay leaf — though every family and region has its own variant, with genuine debate over whether coconut milk belongs in it." },
          { q: "What is sisig?", a: "A Pampanga-originated dish of chopped pork face and offal, seasoned with calamansi and chili and served sizzling on a hot plate — now a beer-hall staple found across Manila." },
          { q: "Is Binondo worth a food tour?", a: "Yes — it's the world's oldest Chinatown, founded in 1594, with centuries of Chinese-Filipino fusion cooking packed into a few dense blocks. A guide helps you find the best stalls rather than guessing among dozens of options." },
          { q: "Should I try balut?", a: "If you're curious, yes, with an open mind — it's a genuine regional specialty (a boiled fertilized duck egg), not a shock-value stunt, though the texture surprises most first-timers." },
        ],
      };

    case "manila-to-boracay-travel":
      return {
        title: "Manila to Boracay Travel Guide 2026: Flights, Transfers and What to Expect",
        description: "Boracay isn't a day trip from Manila — here's the realistic flight-and-ferry route, timing and what the island looks like since its 2018 rehabilitation closure.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1048b09bdef40fc12ddb62a47f31d9c233807d3a0babfb68a2198f1a0a02d507.png",
        fastFacts: [
          { icon: "Plane", label: "Flight", value: "Manila to Caticlan (Boracay's nearest airport), roughly 1-1.25 hours" },
          { icon: "Ship", label: "Final leg", value: "A short boat transfer from Caticlan jetty port to Boracay island itself" },
          { icon: "Clock", label: "Total door-to-door", value: "Roughly 4-5 hours including airport transfers and the boat crossing" },
          { icon: "History", label: "2018 closure", value: "Boracay was closed for 6 months for environmental rehabilitation; it's reopened with stricter capacity and environmental rules" },
        ],
        sections: [
          {
            title: "There Is No Direct Road or Rail Route — You're Flying",
            content: "Boracay is not reachable overland from Manila in any practical sense; the standard route is a domestic flight from Manila to **Caticlan Airport** (officially Godofredo P. Ramos Airport), roughly 1 to 1.25 hours in the air, followed by a short tricycle or van transfer to the Caticlan jetty port, and finally a **boat crossing** of about 10-15 minutes to Boracay island itself. A secondary option flies into **Kalibo Airport**, further from the island (roughly 1.5-2 hours by road to the jetty port), used mainly when Caticlan flights are full or pricier.\n\nBudget the full journey, door to door, at around 4-5 hours including airport procedures, the road transfer and the boat crossing — this is a genuine multi-leg trip, not a quick hop, and shouldn't be treated as a day-trip option from Manila.",
          },
          {
            title: "Boracay Since the 2018 Closure: What Actually Changed",
            content: "In 2018, the Philippine government closed Boracay entirely to tourists for **six months** for environmental rehabilitation, after years of unregulated development had overwhelmed the island's sewage infrastructure and visibly degraded the water quality that made it famous in the first place. The closure was controversial and economically painful for the island's workforce, but the rehabilitation genuinely changed what Boracay looks like today: stricter **environmental regulations** (no more beachfront bars extending onto the sand, mandatory wastewater treatment connections for resorts, restrictions on certain water sports close to shore), a **daily tourist carrying capacity cap**, and ongoing enforcement that's held up reasonably well in the years since reopening.\n\nThe honest result for a visitor: White Beach's water quality is meaningfully better than its pre-2018 reputation suggested, but the island is also more regulated and less of a free-for-all than older guidebooks or reviews describe — book accommodation and activities with current operators rather than relying on pre-2018 accounts of the island.",
          },
          {
            title: "Booking the Trip and What to Pair It With",
            content: "Most visitors book the Manila-Caticlan flight and the jetty-to-island boat transfer as separate line items unless using a package that bundles them; budget airlines run multiple daily flights on this route, so flexibility on timing is rarely an issue outside peak holiday periods. If your primary interest is marine life rather than the party-beach reputation, note that whale shark encounters near Boracay are a different, smaller-scale experience than Cebu's Oslob — see our Oslob vs. Donsot comparison if you're deciding between regions for that specifically.\n\nBoracay is a worthwhile addition to a Philippines trip that includes Manila, but treat it as its own multi-day leg rather than a side trip squeezed into a Manila-based itinerary.",
            tourCard: { slug: "boracay-premium-whale-shark-tour-with-free", title: "Boracay: Premium Whale Shark Tour with Free Underwater Media", description: "A whale shark encounter option for travelers continuing on to Boracay after Manila.", price: "From $113", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1048b09bdef40fc12ddb62a47f31d9c233807d3a0babfb68a2198f1a0a02d507.png" },
          },
        ],
        faqs: [
          { q: "Can you get from Manila to Boracay in one day?", a: "You can reach Boracay within a single day's travel (roughly 4-5 hours door to door via flight and boat), but it's not a day-trip destination — plan it as a multi-day leg, not an out-and-back from Manila." },
          { q: "How do you get from Manila to Boracay?", a: "Fly from Manila to Caticlan Airport (about 1-1.25 hours), then take a short road transfer to the jetty port followed by a 10-15 minute boat crossing to the island." },
          { q: "Is Boracay still worth visiting after the 2018 closure?", a: "Yes — the rehabilitation genuinely improved water quality and enforcement, though the island is now more regulated (capacity caps, stricter beachfront rules) than its pre-2018 reputation suggests." },
          { q: "Is Kalibo or Caticlan airport better for Boracay?", a: "Caticlan is closer to the jetty port and the standard choice; Kalibo is a fallback when Caticlan flights are unavailable or costlier, adding roughly an hour of extra road transfer." },
        ],
      };

    case "manila-traffic-reality-guide":
      return {
        title: "Manila Traffic Reality Guide 2026: How Bad It Actually Is and How to Plan Around It",
        description: "Manila's traffic is a genuine itinerary constraint, not an exaggeration — here's how long things actually take and how to structure a trip around it honestly.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ea8b4edeb399b891569e5f5f35891825ab1978ffb171e4233fb4830ef0a34652.jpg",
        fastFacts: [
          { icon: "Clock", label: "Rush hour", value: "Roughly 7-9am and 5-8pm on weekdays, worse on paydays (15th/30th of the month)" },
          { icon: "AlertTriangle", label: "Rule of thumb", value: "Budget double the map-estimated travel time within Metro Manila" },
          { icon: "Train", label: "Best traffic-avoider", value: "LRT/MRT elevated rail lines, where your route lines up with a station" },
          { icon: "Car", label: "Default transport", value: "Grab ride-hailing — reliable, metered pricing, but surge-prone during rush hour and rain" },
        ],
        sections: [
          {
            title: "Why Manila's Traffic Is Different From 'Big City Traffic' Generally",
            content: "Manila's congestion is driven by a specific combination: one of the highest population densities of any capital region in the world packed into a road network that wasn't built for current vehicle volumes, a heavy reliance on private cars and ride-hailing that has grown faster than infrastructure, and a public transport system (jeepneys, buses, a limited rail network) that, while extensive, doesn't fully substitute for car trips the way denser metro systems do elsewhere in Asia. The result is traffic that's bad essentially all day on weekdays, not just at two rush-hour peaks — mid-morning and mid-afternoon trips that would be free-flowing in most cities are often still slow in Manila.\n\nRain makes it meaningfully worse, both because of flooding on low-lying roads and because more people shift from walking or jeepneys to cars and Grab during downpours, adding volume exactly when the roads are already compromised by standing water.",
          },
          {
            title: "What This Actually Means for Trip Timing",
            content: "The practical rule most frequent visitors land on: **budget roughly double** whatever a map application estimates for a trip within Metro Manila, especially during weekday daytime hours. A trip that Google Maps estimates at 20 minutes can genuinely take 45-60 minutes at midday, and considerably longer during the 5-8pm evening peak. Paydays — the 15th and 30th of each month, when many Filipino workers get paid and traffic volume spikes with shopping and errands — are reliably worse than an average weekday.\n\nThis changes how an itinerary should be built: cluster activities geographically (do everything in and around Intramuros in one block, everything in Makati in another) rather than zigzagging across the metro in a single day, and build real buffer time into any plan involving an airport transfer, since a flight missed over traffic is a common, avoidable mistake.",
            tourCard: { slug: "manila-shore-excursion-private-city-tour-from", title: "Manila Shore Excursion: Private City Tour from Cruise Port", description: "A private tour structured for exactly this constraint, with routing planned around traffic patterns.", price: "From $238", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3b510e4e3935f0ad0ba81406d0c8b1b691188f9901de77950f4a75918118f479.jpeg" },
          },
          {
            title: "What Actually Beats the Traffic",
            content: "The **LRT and MRT** elevated rail lines run above the traffic entirely and are genuinely fast when your route lines up with a station — worth actively choosing over a car or Grab trip whenever it covers the distance you need, even if it means a bit more walking at either end. **Grab** is the realistic default for most point-to-point travel since metered taxis are less consistently reliable, but build in rush-hour and rain-related surge pricing as an expected cost, not a surprise.\n\nFor anything involving a flight, treat NAIA transfer time as its own planning category: a transfer that looks like 30 minutes on a map can take well over an hour during evening rush hour, and airlines won't hold a flight for traffic.",
          },
        ],
        faqs: [
          { q: "How bad is Manila's traffic really?", a: "Genuinely bad, essentially all day on weekdays rather than just at two rush-hour peaks — budget roughly double what a map estimates for any trip within the metro." },
          { q: "What are Manila's rush hours?", a: "Roughly 7-9am and 5-8pm on weekdays, with paydays (the 15th and 30th of each month) reliably worse than an average day due to added shopping and errand traffic." },
          { q: "Is the LRT/MRT worth using to avoid traffic?", a: "Yes, whenever your route lines up with a station — it runs above surface traffic and is often the fastest option in the city for the stretches it covers." },
          { q: "How much extra time should I budget for a Manila airport transfer?", a: "Significantly more than a map suggests during rush hour — treat it as its own planning category and leave a real buffer rather than timing it tightly." },
        ],
      };

    case "boracay-day-trip-guide":
      return {
        title: "Boracay Day Trip Guide 2026: Can You Actually Do It in a Day?",
        description: "Boracay is a flight-and-boat trip, not a quick hop — here's the honest answer on whether a day trip works and what the realistic alternative looks like.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a779a9c10d9f30412d03ed1ef7ba3d247abcadabad666eaa434158333641063c.png",
        fastFacts: [
          { icon: "AlertTriangle", label: "Honest answer", value: "A true Boracay day trip from Manila is not realistic — plan it as an overnight minimum" },
          { icon: "MapPin", label: "Closer alternative", value: "Calatagan's 'Little Boracay' floating cottages, reachable from Manila in a single day" },
          { icon: "Plane", label: "If going to the real Boracay", value: "Budget 2-3 days minimum given the flight-plus-boat transfer time each way" },
          { icon: "Sun", label: "Best season", value: "November to May, outside the June-October wet and typhoon-risk season" },
        ],
        sections: [
          {
            title: "Why 'Boracay Day Trip' Is Usually the Wrong Search",
            content: "Boracay sits on a separate island reached from Manila by a roughly 1-1.25 hour flight to Caticlan followed by a boat crossing — a journey that alone consumes 4-5 hours door to door each way before you've spent any time on the island itself. Attempting it as a same-day round trip from Manila would mean more hours in transit than on the beach, and most flight schedules don't realistically support a comfortable same-day return anyway. If 'Boracay day trip from Manila' is what brought you here, the honest answer is: this isn't a day-trip destination, and it's worth adjusting expectations before booking flights.\n\nA genuine Boracay visit deserves at least 2-3 days once you've committed to the travel time required to get there — see our Manila to Boracay travel guide for the full route breakdown.",
          },
          {
            title: "The Real Manila Day-Trip Alternative: Calatagan's 'Little Boracay'",
            content: "If what you actually want is a white-sand, turquoise-water beach day without committing to a multi-day Boracay trip, **Calatagan** in Batangas — roughly 2-3 hours from Manila by road — has earned the nickname 'Little Boracay' for its own stretch of pale sand and clear shallow water, with floating cottages and island-hopping day trips that are genuinely doable as a single long day from Manila. It's not Boracay's scale or exact quality, but it solves the specific problem of wanting that beach experience without the flight.\n\nThis is the honest substitution most Manila-based itineraries should make if beach time matters more than the Boracay name specifically.",
            tourCard: { slug: "manila-little-boracay-private-tour-with-floating", title: "Manila: Little Boracay Private Tour with Floating Cottage", description: "A genuine single-day beach trip from Manila, without the flight Boracay itself requires.", price: "From $421", duration: "12 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a779a9c10d9f30412d03ed1ef7ba3d247abcadabad666eaa434158333641063c.png" },
          },
          {
            title: "If You Do Commit to Boracay, What to Prioritize",
            content: "Once you've budgeted the flight and boat transfer properly, Boracay's **White Beach** is the main draw, now operating under the stricter post-2018 environmental rules covering water quality, beach-vendor regulation and a daily visitor capacity. Island-hopping, sunset sailing on a traditional paraw boat and whale shark tours near the island are the activities most visitors add once they're there, though whale shark encounters here are a different, smaller-scale experience than the larger, more established Oslob interaction near Cebu.\n\nTime your trip for **November through May** to avoid the June-October wet and typhoon-risk window that affects this part of the Philippines much as it does Manila.",
          },
        ],
        faqs: [
          { q: "Can you visit Boracay in one day from Manila?", a: "Not realistically — the flight-plus-boat journey alone takes 4-5 hours each way, consuming most of a day before you've spent time on the island. Plan at least 2-3 days if Boracay specifically is the goal." },
          { q: "Is there a closer alternative to Boracay from Manila?", a: "Yes — Calatagan in Batangas, nicknamed 'Little Boracay,' offers a genuine white-sand beach day trip roughly 2-3 hours from Manila by road, doable in a single long day." },
          { q: "When is the best time to visit Boracay?", a: "November through May, outside the June-October wet and typhoon-risk season that affects this region of the Philippines." },
          { q: "Is Boracay's water quality actually good now?", a: "Yes, meaningfully improved since the 2018 six-month closure and environmental rehabilitation, with stricter ongoing wastewater and development regulations in place." },
        ],
      };

    case "manila-3-day-itinerary":
      return {
        title: "The Perfect 3-Day Manila Itinerary (2026): A Full, Realistic Plan",
        description: "Three days gives Manila enough room for the city core, a Tagaytay/Taal Volcano day trip and Makati's modern side — here's how to structure it around the traffic.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6304876ee6b3c390549e2de990309b11d031c6621df95405850d1fbf2bca7faa.jpg",
        sections: [
          {
            title: "Day 1: The Historic Core — Intramuros, Fort Santiago and Binondo",
            content: "Follow the one-day plan as your first day: Intramuros and Fort Santiago in the morning before the heat and crowds build, Binondo's Chinatown for lunch, and a Manila Bay sunset to close it out. This front-loads the headline historic sights in one geographically compact zone, which matters given Manila's traffic — see our traffic reality guide before planning any day that crosses the metro more than once.",
          },
          {
            title: "Day 2: Tagaytay and Taal Volcano",
            content: "Dedicate a full day to **Tagaytay**, roughly 1.5-2 hours south of Manila, for the ridge-top view over **Taal Lake and Taal Volcano**, one of the smallest active volcanoes in the world. Most day trips combine the volcano viewpoint with a local lunch (bulalo, the beef shank soup Tagaytay is known for) and sometimes a coffee farm or art museum stop. Leave Manila early to beat both the heat and the return traffic back into the city in the evening.",
            tourCard: { slug: "private-tour-manila-tagaytay-taal-volcano-day-tour", title: "Private Tour! Manila, Tagaytay & Taal Volcano Day Tour", description: "A full day covering the Tagaytay ridge and Taal Volcano view, departing early to manage traffic both ways.", price: "From $201", duration: "11 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6304876ee6b3c390549e2de990309b11d031c6621df95405850d1fbf2bca7faa.jpg" },
          },
          {
            title: "Day 3: Makati, Local Life and a Final Food Crawl",
            content: "Spend your final day in **Makati**, Manila's modern financial and shopping district, a sharp contrast to Intramuros' colonial core — malls, rooftop bars and a genuinely different pace. Balance it with something more grounded: a community-life tour through one of Manila's dense residential districts, which several operators run specifically to give an honest, non-sanitized picture of how most Manila residents actually live, alongside the skyscrapers.\n\nClose the trip with one more food stop — a street food crawl through Makati or a return to Binondo if you didn't get enough the first time.",
            tourCard: { slug: "manila-chef-curated-food-tour-of-makati-by", title: "Manila: Chef-Curated Food Tour of Makati by Motorcycle", description: "A guided food crawl through Makati that skips the traffic by using motorcycle transport between stops.", price: "From $113", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f662d2a7f11233b2fb18a7584c3d9ed1737efea4bb2a56b0945ef172a4522272.jpg" },
          },
          {
            title: "If You Have a 4th Day: Hundred Islands or Banaue",
            content: "A fourth day opens up a genuine further-afield option: **Hundred Islands National Park** in Pangasinan for island-hopping and snorkeling, or the **Banaue and Batad rice terraces** further north, both long but doable overnight additions rather than something to squeeze into the three-day core above.",
          },
        ],
        faqs: [
          { q: "Is 3 days enough for Manila?", a: "Yes, for a well-rounded first visit — the historic core (Intramuros, Fort Santiago, Binondo), a full day for Tagaytay and Taal Volcano, and a day in Makati covers Manila's genuinely different sides without overreaching given the traffic." },
          { q: "Should I add Boracay to a 3-day Manila trip?", a: "No — Boracay requires its own multi-day commitment given the flight-and-boat travel time. Treat it as a separate leg of a longer Philippines trip, not an add-on to a 3-day Manila itinerary." },
          { q: "What's the best day to do the Tagaytay trip?", a: "Any day with a clear-weather forecast, departing as early as possible — both for the Taal Volcano view and to get back into Manila before the worst of the evening traffic." },
        ],
      };

    case "taal-volcano-day-trip":
      return {
        title: "Taal Volcano Day Trip Guide 2026: Tagaytay, the Ridge View and Visiting the Crater",
        description: "One of the smallest active volcanoes in the world sits an easy day trip from Manila — here's the ridge-view option most visitors take and what actually visiting the crater involves.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6304876ee6b3c390549e2de990309b11d031c6621df95405850d1fbf2bca7faa.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Distance from Manila", value: "Tagaytay ridge, roughly 1.5-2 hours by road" },
          { icon: "Mountain", label: "Taal Volcano", value: "One of the smallest active volcanoes in the world, sitting inside Taal Lake" },
          { icon: "AlertTriangle", label: "Access note", value: "Crater access has been restricted at times since the 2020 eruption — check current alert status before planning a crater hike" },
          { icon: "Coffee", label: "Local specialty", value: "Bulalo (beef shank soup) and Tagaytay-grown coffee" },
        ],
        sections: [
          {
            title: "The Ridge View: What Most Visitors Actually Do",
            content: "**Tagaytay** sits on a ridge overlooking **Taal Lake**, with Taal Volcano itself rising from an island within the lake — a genuinely striking geography where you're looking at a volcano that sits inside a lake that itself occupies the caldera of an even older, larger volcanic system. For the vast majority of day-trippers from Manila, the visit is this ridge view, enjoyed from a restaurant terrace, a viewpoint park or one of Tagaytay's coffee shops, rather than an actual hike to the crater — and this alone is worth the trip for the view and the cooler highland air compared to Manila's heat.\n\nTagaytay itself has developed into a genuine weekend destination for Manila residents, with restaurants, resorts and farm-to-table produce stops that make the ridge-view option a relaxed half-day rather than a strenuous outing.",
            tourCard: { slug: "manila-tagaytay-half-day-tour-with-local-snack", title: "Manila: Tagaytay Half-Day Tour with Local Snack & Art Museum", description: "A relaxed ridge-view visit paired with a local snack stop and an art museum, no crater hike required.", price: "From $216", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4c0666e1810b4a5fc8e42cb2f06c00e91aa4e6b91bc769373d97785b014f6efc.jpg" },
          },
          {
            title: "Visiting the Crater: What It Actually Involves, and the 2020 Eruption",
            content: "For visitors who want more than the ridge view, reaching the volcano's actual crater historically involved a boat crossing from the lakeshore followed by a hike or horseback ride up to the crater rim overlooking Taal's own smaller crater lake inside. This changed meaningfully after Taal's **January 2020 eruption**, a significant event that forced evacuations across the region and led to periods of restricted or fully closed access to the volcano island itself depending on the current alert level set by PHIVOLCS, the Philippine volcanology institute.\n\nAccess has reopened and tightened multiple times since 2020 depending on volcanic activity — if a crater visit specifically matters to your trip, check PHIVOLCS' current alert level and tour operator availability close to your travel dates rather than assuming historical crater-hike itineraries are currently running.",
          },
          {
            title: "Combining It With a Wider Tagaytay-Area Day",
            content: "Most full-day tours from Manila pair the Taal Volcano ridge view with other Tagaytay-area stops: a coffee farm visit and tasting (Tagaytay grows a notable amount of the Philippines' civet-processed kape barako and kopi luwak-style coffee), Sky Ranch for a quick amusement-park stop with its own ridge view, or Picnic Grove's viewpoint. A private tour with hotel pickup makes the most sense given Manila's traffic — see our traffic reality guide for why timing the departure early matters as much for the return as the arrival.",
            tourCard: { slug: "manila-coffee-farm-tour-tasting-experience-in", title: "Manila: Coffee Farm Tour & Tasting Experience in Tagaytay", description: "A coffee-focused add-on to the Taal Volcano ridge view, covering the region's distinctive civet and kopi luwak-style coffee.", price: "From $345", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/41b59fb7ff848f74031853156fa59745b01adc7d6244f1244c7c71bc6390030a.jpg" },
          },
        ],
        faqs: [
          { q: "Can you visit Taal Volcano from Manila in a day?", a: "Yes — Tagaytay, the ridge-view town overlooking the volcano, is roughly 1.5-2 hours from Manila by road, making a half or full day trip genuinely practical." },
          { q: "Can you still hike to Taal Volcano's crater?", a: "Access has been restricted at times since the volcano's January 2020 eruption, depending on current volcanic activity. Check PHIVOLCS' alert level and operator availability close to your travel dates rather than assuming historical crater-hike tours are running." },
          { q: "Do you need to hike to enjoy Taal Volcano?", a: "No — most visitors only do the ridge view from Tagaytay, which requires no hiking and is the standard, relaxed version of this day trip." },
          { q: "What should I eat in Tagaytay?", a: "Bulalo, a beef shank soup the area is known for, and locally grown coffee, including civet and kopi luwak-style varieties, are the two specialties worth prioritizing." },
        ],
      };

    // ============ CEBU ============

    case "best-time-to-visit-cebu":
      return {
        title: "Best Time to Visit Cebu (2026): Weather, Typhoons and Whale Shark Season",
        description: "Cebu is drier than Manila overall but still sits in the Pacific typhoon belt. Here's when to go, and why the timing matters differently depending on whether diving or island-hopping is the priority.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26eb511bcac63318af95c2418702f563a17f3567d203a2776c2fbb3245a7c3ef.jpg",
        fastFacts: [
          { icon: "Sun", label: "Best overall window", value: "December to May — drier, lower typhoon risk, clearer diving visibility" },
          { icon: "AlertTriangle", label: "Typhoon season", value: "June to November, peaking July-October, with some years hit harder than others" },
          { icon: "Fish", label: "Whale sharks at Oslob", value: "Present year-round — unlike seasonal sightings elsewhere, Oslob's provisioning makes them a consistent draw" },
          { icon: "CloudRain", label: "Wettest months", value: "October to December in Cebu's southern towns including Oslob and Moalboal" },
        ],
        sections: [
          {
            title: "December to May Is the Reliable Window",
            content: "Cebu runs drier overall than Manila thanks to its geography, but it still sits inside the Pacific typhoon belt, and the comfortable, lower-risk window runs roughly **December through May**. Within that stretch, December through February brings the mildest temperatures and lowest humidity, while March through May heats up noticeably (often exceeding 33-35°C) but stays largely dry, making it workable for beach and island days if you manage sun exposure.\n\nThis window also lines up with the best underwater visibility for diving and snorkeling around Moalboal and the Camotes Islands, since calmer seas and less runoff from rain keep the water clearer than during the wetter months.",
          },
          {
            title: "June to November: Typhoon Risk, Real but Regionally Variable",
            content: "Cebu's typhoon season runs roughly **June through November**, peaking July through October, similar to the rest of the Philippines — but the island's central location means it's sometimes spared direct hits that devastate Luzon or the Visayas' more exposed coasts in a given year, and sometimes isn't. There's no way to predict a specific year's severity months ahead, so the realistic approach for a trip in this window is building flexibility into any multi-day plan, particularly for boat-dependent activities like Oslob's whale shark tours or island-hopping, which are the first things cancelled in rough seas or storm warnings.\n\nSouthern Cebu towns including Oslob and Moalboal see their heaviest rainfall roughly October through December, somewhat later than the June-peak pattern further north, worth knowing if your itinerary is specifically built around those towns.",
            tourCard: { slug: "cebu-oslob-whale-shark-tour-sumilon-island", title: "Cebu: Oslob Whale Shark Tour, Sumilon Island & Tumalog Falls", description: "A boat-dependent day combining three of southern Cebu's highlights — worth having flexible dates during storm season.", price: "From $227", duration: "12 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26eb511bcac63318af95c2418702f563a17f3567d203a2776c2fbb3245a7c3ef.jpg" },
          },
          {
            title: "Why Whale Shark Timing Works Differently Here",
            content: "Unlike many whale shark destinations worldwide where sightings cluster around a seasonal plankton bloom, **Oslob's** whale sharks are present essentially **year-round** because local fishermen provision them with shrimp daily, a practice that's made encounters near-certain on any given morning but is also genuinely controversial — see our dedicated Oslob whale sharks guide for the honest rundown of the ethics debate. This means the 'best time' question for Oslob specifically is less about the whale sharks themselves and more about sea conditions and crowd levels, which both favor the December-May window.",
          },
        ],
        faqs: [
          { q: "What is the best month to visit Cebu?", a: "January through April offers the best combination of dry weather, calm seas for island-hopping and diving, and lower typhoon risk — though March-May adds real heat." },
          { q: "Is Oslob's whale shark season year-round?", a: "Yes, unusually — because the whale sharks are provisioned daily by local fishermen rather than drawn by a seasonal plankton bloom, sightings are near-certain any day of the year, weather permitting." },
          { q: "When is typhoon season in Cebu?", a: "Roughly June through November, peaking July-October, similar to the rest of the Philippines, though Cebu's central location sometimes spares it from the direct hits that affect more exposed coasts." },
          { q: "When is the rainiest time in southern Cebu towns like Oslob and Moalboal?", a: "Roughly October through December, somewhat later in the year than the June-peak pattern seen further north in the Philippines." },
        ],
      };

    case "things-to-do-in-cebu":
      return {
        title: "25+ Best Things to Do in Cebu (2026): The Complete List",
        description: "From Oslob's whale sharks and Kawasan Falls canyoneering to Magellan's Cross and the Camotes Islands — the real list of what's worth your time in Cebu, organized by region.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a585eec8aa1511eff1f7180824adc66ea6d09cfb817452a7dca98d9eacff84f3.png",
        fastFacts: [
          { icon: "Fish", label: "Top marine experience", value: "Oslob's whale sharks, though see our ethics guide before booking" },
          { icon: "Droplet", label: "Best adventure activity", value: "Kawasan Falls canyoneering" },
          { icon: "Landmark", label: "Essential history stop", value: "Magellan's Cross and the Basilica Minore del Santo Niño" },
          { icon: "Fish", label: "World-class diving", value: "Moalboal's sardine run and Pescador Island" },
        ],
        sections: [
          {
            title: "Cebu City: History, Lechon and the Basilica",
            content: "**Magellan's Cross**, planted in 1521 and marking the site of the Philippines' first Catholic baptism, and the adjacent **Basilica Minore del Santo Niño** (the country's oldest Roman Catholic church) anchor Cebu City's historic core — see our dedicated Magellan's Cross and Basilica guide for the full history. **Fort San Pedro**, a Spanish military fort built shortly after, rounds out the colonial-era sights within easy walking distance.\n\nNo visit to Cebu City is complete without **lechon** — whole roast pig, and Cebu's version is widely regarded (including by Filipinos from other regions) as the country's best, thanks to a distinctive stuffing of lemongrass, onions and spices that flavors the meat from the inside during the long roast.",
            tourCard: { slug: "cebu-city-tour-of-christianitys-roots-in-the", title: "Cebu: City Tour of Christianity's Roots in the Philippines", description: "A guided loop through Magellan's Cross, the Basilica and Fort San Pedro.", price: "From $76", duration: "6 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d6f0eeca47f1d1602377dcfb453880973dcc660fea9fc2fe32783b5f98dbecc7.png" },
          },
          {
            title: "South Cebu: Whale Sharks, Canyoneering and Waterfalls",
            content: "**Oslob**, roughly 2.5-3 hours south of Cebu City, is where the vast majority of visitors swim with whale sharks, provisioned daily by local fishermen, making encounters near-certain but also genuinely controversial on conservation grounds — read our Oslob whale sharks guide before booking rather than treating it as an uncomplicated must-do. **Kawasan Falls**, further north along the same southern coast, offers the region's best adventure activity: canyoneering down a series of waterfalls and natural pools via jumps, rappels and swims, finishing at the main falls' striking turquoise pool.\n\nMany day tours pair Oslob with **Tumalog Falls**, a lighter, curtain-style waterfall nearby, and **Sumilon Island**, a sandbar island reachable by boat known for its shifting sandbar and marine sanctuary.",
            tourCard: { slug: "cebu-kawasan-falls-canyoneering-tour-with-hotel", title: "Cebu: Kawasan Falls Canyoneering Tour with Hotel Pickup", description: "The full canyoneering route down Kawasan's waterfalls and pools.", price: "From $345", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a585eec8aa1511eff1f7180824adc66ea6d09cfb817452a7dca98d9eacff84f3.png" },
          },
          {
            title: "Moalboal and the Diving Scene",
            content: "**Moalboal**, on Cebu's southwestern coast, is built around two world-class underwater draws within easy reach of shore: the **sardine run**, a dense, swirling shoal of millions of sardines visible just offshore essentially year-round, and **Pescador Island**, a short boat ride out with some of the region's best reef diving and a chance of thresher sharks for certified divers. Moalboal's shore-accessible sardine run in particular is unusual — most destinations require a longer boat trip for anything this dramatic.\n\nSee our dedicated Moalboal sardine run and Cebu diving guides for logistics on both.",
            tourCard: { slug: "cebu-moalboal-scuba-diving-sardines-run-pescador", title: "Cebu: Moalboal Scuba Diving, Sardines Run & Pescador Snorkel", description: "Both of Moalboal's signature underwater experiences in one guided day.", price: "From $259", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2c79efd74626b51b0b930ddebb991094b0ecfe753eced67e4f2996403a29dd8.jpg" },
          },
          {
            title: "Island Hopping and Day Trips From Cebu",
            content: "**Bohol**, reachable by a roughly 2-hour fast ferry from Cebu City, makes a genuinely worthwhile day trip for the Chocolate Hills and a Loboc River cruise — see our Cebu to Bohol travel guide for the full route. Closer to Cebu City, **Mactan Island** (where Cebu's international airport sits) and nearby reef spots offer easier half-day island-hopping and freediving without the ferry commitment.\n\nFor something further afield and less touristed, the **Camotes Islands**, a few hours by boat, pair caves, a freshwater lake and quieter beaches in a single long day trip, and **Siquijor**, reachable from southern Cebu or neighboring islands, adds a genuinely different, slower island atmosphere with its own folklore reputation — see our Siquijor day trip guide.",
            tourCard: { slug: "from-cebu-bohol-day-trip-with-loboc-river-cruise", title: "From Cebu: Bohol Day Trip with Loboc River Cruise & Lunch", description: "The Chocolate Hills and a river cruise lunch, round-tripped from Cebu in a single day.", price: "From $235", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1fd7bc0d5db837d86b5c768005af8bf1acc87efd45a3fb712604a2c5af54b82c.png" },
          },
        ],
        faqs: [
          { q: "What is Cebu's number one attraction?", a: "Oslob's whale shark encounters draw the most visitors, though Kawasan Falls canyoneering and Moalboal's sardine run and diving are equally strong draws depending on what you're after — and the whale shark experience specifically carries an ethics debate worth reading about first." },
          { q: "Is one day enough to see Cebu?", a: "You can cover Cebu City's historic core and lechon in one focused day, but Cebu genuinely rewards 3+ days once you add Oslob/Kawasan Falls to the south and a Bohol or Moalboal day trip." },
          { q: "What is there to do in Cebu besides beaches?", a: "A great deal: Magellan's Cross and the Basilica's history, Cebu City's lechon and heritage food scene, Kawasan Falls canyoneering, and the Chocolate Hills on a Bohol day trip." },
          { q: "Is Cebu good for diving?", a: "Yes, genuinely world-class in parts — Moalboal's shore-accessible sardine run and Pescador Island are the standout spots, with Camotes and Mactan offering easier, more casual options." },
        ],
      };

    case "cebu-travel-guide-2026":
      return {
        title: "Cebu Travel Guide 2026: Everything You Need to Know Before You Go",
        description: "A practical first-time guide to Cebu — getting in, getting around, where to base yourself, and how this island differs from Manila for a first-time Philippines visitor.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1fd7bc0d5db837d86b5c768005af8bf1acc87efd45a3fb712604a2c5af54b82c.png",
        fastFacts: [
          { icon: "Plane", label: "Airport", value: "Mactan-Cebu International Airport (CEB), with direct international connections" },
          { icon: "DollarSign", label: "Currency", value: "Philippine Peso (PHP/₱)" },
          { icon: "Car", label: "Getting around", value: "Grab in Cebu City; private van or driver for south Cebu day trips" },
          { icon: "MessageCircle", label: "Languages", value: "Cebuano (Bisaya) locally, with Filipino and English widely spoken" },
        ],
        sections: [
          {
            title: "Getting In and the Case for Flying Direct to Cebu",
            content: "**Mactan-Cebu International Airport (CEB)** has enough direct international connections (from parts of East Asia, the Middle East and beyond) that many visitors skip Manila entirely and fly straight into Cebu, which is worth considering if Cebu and the Visayas are your main interest — it avoids Manila's traffic and an internal domestic flight. If you are connecting through Manila, the domestic flight to Cebu runs under 1.5 hours and multiple carriers operate it frequently throughout the day.\n\nThe airport sits on Mactan Island, a short bridge crossing from Cebu City itself, and many beach resorts are also on Mactan, meaning some visitors barely need to enter Cebu City proper if their focus is beach time plus day trips.",
          },
          {
            title: "Where to Base Yourself",
            content: "**Cebu City** proper is the practical base for history, food and access to south Cebu day trips (Oslob, Kawasan Falls, Moalboal), with a wider range of hotel price points than Mactan's resort-heavy stretch. **Mactan Island**, across the bridge from Cebu City and home to the airport, concentrates Cebu's beach resorts and is the better base if relaxing poolside or beachside between day trips matters more than city access.\n\nFor travelers prioritizing south Cebu specifically — whale sharks, canyoneering, Moalboal diving — basing in or near **Moalboal or Oslob** for a night or two cuts out the long round-trip drive from Cebu City and is worth considering over a rushed single-day tour from the city.",
            tourCard: { slug: "cebu-private-full-day-customizable-car-charter", title: "Cebu: Private Full-Day Customizable Car Charter with Driver", description: "A flexible private charter useful for structuring your own base-and-day-trip combination.", price: "From $130", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bea537d3939623dc173be01f063ad6247ad5f5387bd8265942b7c15a821d1f7f.jpeg" },
          },
          {
            title: "Money, Language and How Cebu Differs From Manila",
            content: "**Cebuano (Bisaya)** is the dominant local language rather than Tagalog, though Filipino (Tagalog) is understood and English remains very widely spoken, including in tourist-facing businesses, so communication is rarely a barrier. The currency and general cost structure mirror Manila's — cards work in malls and hotels, cash is needed for markets, jeepneys (also present in Cebu) and smaller eateries.\n\nThe biggest practical difference from Manila is pace and traffic: Cebu City has real congestion of its own, especially around rush hour, but nothing approaching Manila's scale, and south Cebu's rural roads move at a genuinely relaxed pace once you're clear of the city. This makes Cebu feel considerably less frantic for a first-time Philippines visitor, even though it's the country's second-largest metro area.",
          },
          {
            title: "Planning South Cebu Day Trips Realistically",
            content: "Oslob (for whale sharks) and Kawasan Falls sit roughly 2.5-3 hours south of Cebu City by road, which makes an early departure essential if you want a full, unrushed day — most tours leave Cebu City hotels around 4-5am specifically to catch Oslob's whale shark window before the boats get crowded and the sea gets choppier later in the morning. Moalboal sits a further stretch beyond Oslob, meaning combining both whale sharks and Moalboal diving in a single day is a long, early day rather than a relaxed one; splitting them across two days is the more comfortable option if your schedule allows it.",
          },
        ],
        faqs: [
          { q: "Should I fly directly to Cebu or via Manila?", a: "If Cebu and the Visayas are your main focus, flying directly into Mactan-Cebu International Airport saves a domestic connection and avoids Manila's traffic entirely. Connect via Manila only if you're also spending time there." },
          { q: "Is Cebu City or Mactan Island the better base?", a: "Cebu City suits travelers prioritizing history, food and south Cebu day trips; Mactan suits those who want beach-resort access and don't mind a bridge crossing into the city when needed." },
          { q: "Is English widely spoken in Cebu?", a: "Yes — while Cebuano (Bisaya) is the dominant local language rather than Tagalog, English remains very widely spoken, especially in tourist-facing businesses." },
          { q: "How early should I leave for an Oslob or Kawasan Falls day trip?", a: "Most tours depart Cebu City around 4-5am to reach Oslob's whale sharks before crowds and choppier seas set in later in the morning — this isn't optional padding, it's the standard schedule." },
        ],
      };

    case "cebu-1-day-itinerary":
      return {
        title: "The Perfect 1-Day Cebu Itinerary (2026): What's Actually Possible",
        description: "A realistic single-day Cebu itinerary — and an honest note that the headline south Cebu activities genuinely need their own full day, not a squeeze-in.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d6f0eeca47f1d1602377dcfb453880973dcc660fea9fc2fe32783b5f98dbecc7.png",
        sections: [
          {
            title: "If You Only Have One Day: Stay in Cebu City",
            content: "With just one day, the honest answer is to stay within Cebu City rather than attempting Oslob or Kawasan Falls, both of which require 2.5-3 hours of driving each way and deserve a dedicated day. Start at **Magellan's Cross** and the **Basilica Minore del Santo Niño**, then walk to nearby **Fort San Pedro**, covering the city's Spanish colonial founding in a compact morning loop.",
            tourCard: { slug: "cebu-city-tour-of-christianitys-roots-in-the", title: "Cebu: City Tour of Christianity's Roots in the Philippines", description: "A guided morning loop through Magellan's Cross, the Basilica and Fort San Pedro.", price: "From $76", duration: "6 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d6f0eeca47f1d1602377dcfb453880973dcc660fea9fc2fe32783b5f98dbecc7.png" },
          },
          {
            title: "Afternoon: Lechon Lunch and a Heritage Walk",
            content: "Make time for a proper **lechon** lunch — Cebu's version, roast whole pig stuffed with lemongrass and spices, is widely considered the country's best — then spend the afternoon on a heritage walking tour through Cebu City's older districts, pairing history with local food stops you'd otherwise miss on your own.",
            tourCard: { slug: "cebu-city-heritage-walk-and-food-crawl", title: "Cebu City Heritage Walk and Food Crawl", description: "An afternoon loop combining heritage sites with local food stops, including lechon.", price: "From $100", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b7fd2825254b05dbcb9bfc76ad0ef74f950cccc579f9edab5a171f00c76f0e3a.jpg" },
          },
          {
            title: "Evening: Mactan Sunset or Food Crawl",
            content: "If you're based near Mactan, close the day with a sunset by the water; if you're in Cebu City, an after-dark food crawl through the city's night markets and casual eateries is the better fit.\n\n**The honest tradeoff of a one-day Cebu itinerary:** Oslob's whale sharks, Kawasan Falls canyoneering and Moalboal's sardine run will not fit — each genuinely needs its own full day given the drive time south. If any of those matter more than the city-core loop above, this isn't the plan for you; see our 3-day itinerary instead.",
            tourCard: { slug: "cebu-after-dark-private-city-tour-with-food-crawl", title: "Cebu: After Dark Private City Tour with Food Crawl and Guide", description: "An evening alternative that covers the city's night food scene.", price: "From $194", duration: "4.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/79cfd680deb524767c69dd8a40007f6790d841f3d94f3014e860e7e231917eb6.jpeg" },
          },
        ],
        faqs: [
          { q: "Can you do Oslob whale sharks in a one-day Cebu city-focused itinerary?", a: "No, not comfortably alongside anything else — Oslob is 2.5-3 hours each way from Cebu City, and the whale shark window is early morning, so it genuinely needs its own dedicated day." },
          { q: "What's the best single-day plan if you're only in Cebu briefly?", a: "Stay within Cebu City: Magellan's Cross, the Basilica, Fort San Pedro, a lechon lunch and a heritage or food-focused walk cover the city's highlights without the long south-Cebu drive." },
          { q: "Is Cebu City worth a day on its own, without the south Cebu day trips?", a: "Yes — the historic core, food scene and heritage walks genuinely fill a satisfying single day even without Oslob or Kawasan Falls." },
        ],
      };

    case "cebu-island-hopping-guide":
      return {
        title: "Cebu Island Hopping Guide 2026: Which Islands, and How to Choose",
        description: "From quick Mactan-area reef stops to multi-day Camotes and Siquijor trips — here's how Cebu's island-hopping options actually differ and which fits your timeframe.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1fd7bc0d5db837d86b5c768005af8bf1acc87efd45a3fb712604a2c5af54b82c.png",
        fastFacts: [
          { icon: "Clock", label: "Quickest option", value: "Mactan-area reef islands (Gilutungan, Nalusuan) — half-day from Cebu City" },
          { icon: "Ship", label: "Classic full-day option", value: "Bohol via fast ferry, roughly 2 hours each way" },
          { icon: "MapPin", label: "Further and quieter", value: "Camotes Islands — caves, a freshwater lake, fewer crowds" },
          { icon: "Compass", label: "Most atmospheric", value: "Siquijor — slower pace, folklore reputation, best as an overnight" },
        ],
        sections: [
          {
            title: "Half-Day Options Close to Cebu City: Gilutungan and Nalusuan",
            content: "For visitors without a full day to spare, the **Gilutungan and Nalusuan** marine sanctuary islands off Mactan's coast offer a genuinely worthwhile half-day island-hopping and snorkeling trip without the long drive south toward Oslob or the ferry commitment to Bohol. Expect clear water over a protected reef, a sandbar stop, and lunch typically included on guided packages — a reasonable option if your schedule is tight or you're easing into a trip before tackling the longer south Cebu day.",
            tourCard: { slug: "cebu-gilutungan-and-nalusuan-island-hopping-tour", title: "Cebu: Gilutungan and Nalusuan Island Hopping Tour with Lunch", description: "A half-day reef and sandbar trip close to Mactan, no long drive required.", price: "From $108", duration: "6 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1fd7bc0d5db837d86b5c768005af8bf1acc87efd45a3fb712604a2c5af54b82c.png" },
          },
          {
            title: "Bohol: The Classic Full-Day Ferry Trip",
            content: "**Bohol**, reachable by a roughly 2-hour fast ferry from Cebu City's pier, is the most popular single-island day trip, built around the **Chocolate Hills** (over a thousand distinctive grass-covered limestone mounds that turn brown in the dry season, giving them their name) and a **Loboc River cruise** lunch on a floating restaurant. It's a long day — ferry both ways plus the inland drive to the Chocolate Hills eats a real chunk of time — but it's genuinely one of the Philippines' most recognizable landscapes and worth the commitment. See our dedicated Cebu to Bohol travel guide for the full logistics.",
            tourCard: { slug: "from-cebu-bohol-day-trip-with-loboc-river-cruise", title: "From Cebu: Bohol Day Trip with Loboc River Cruise & Lunch", description: "The Chocolate Hills and a river cruise lunch, round-tripped from Cebu in a single long day.", price: "From $235", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1fd7bc0d5db837d86b5c768005af8bf1acc87efd45a3fb712604a2c5af54b82c.png" },
          },
          {
            title: "Camotes and Siquijor: For a Longer, Quieter Trip",
            content: "The **Camotes Islands**, a few hours by boat from Cebu, pair caves, a freshwater lake and noticeably quieter beaches than Mactan or Bohol's more trafficked spots — worth it specifically if the goal is fewer crowds rather than headline landmarks. **Siquijor**, reached from southern Cebu or neighboring islands, has a genuinely different, slower atmosphere and a long-standing local reputation for folk healing and mysticism that shapes how Filipinos themselves talk about the island — see our dedicated Siquijor day trip guide, though an overnight is the better way to actually experience it rather than a rushed single day.\n\nBoth are better suited to travelers with an extra day or two to spend, rather than being squeezed into a south-Cebu-focused itinerary.",
            tourCard: { slug: "cebu-full-day-camotes-islands-tour-caves-lake", title: "Cebu: Full-Day Camotes Islands Tour - Caves, Lake & Beach", description: "A full day covering Camotes' caves, freshwater lake and beaches.", price: "From $326", duration: "14 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a41b0b3471aaa32dcc9f80c2ab43b82a068f359d934c615367cb493ff463dfa.jpg" },
          },
        ],
        faqs: [
          { q: "What's the easiest island-hopping option from Cebu City?", a: "The Gilutungan and Nalusuan reef islands off Mactan, doable as a half-day trip without a long drive or ferry commitment." },
          { q: "How long does the Bohol day trip from Cebu take?", a: "A full day — roughly 2 hours each way by fast ferry plus inland driving time to the Chocolate Hills, typically structured as an 8+ hour round trip." },
          { q: "Is Siquijor worth visiting from Cebu?", a: "Yes, but it's better as an overnight than a rushed day trip — the island's slower pace and folklore reputation are part of the appeal, and a single day doesn't do it justice." },
          { q: "Are the Camotes Islands touristy?", a: "Less so than Mactan or Bohol — that's the main draw if you want caves, a freshwater lake and beaches without the crowds." },
        ],
      };

    case "oslob-whale-sharks-guide":
      return {
        title: "Oslob Whale Sharks Guide 2026: What It Involves and the Ethics Debate, Honestly",
        description: "Oslob's whale shark encounters are near-guaranteed and genuinely spectacular, but the daily provisioning that makes them possible is a real conservation controversy. Here's both sides.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26eb511bcac63318af95c2418702f563a17f3567d203a2776c2fbb3245a7c3ef.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Location", value: "Oslob, roughly 2.5-3 hours south of Cebu City" },
          { icon: "Clock", label: "Best time", value: "Early morning, 6-9am, before crowds and choppier seas" },
          { icon: "AlertTriangle", label: "The core issue", value: "Whale sharks are fed daily by local fishermen, altering their natural migratory behavior" },
          { icon: "Fish", label: "What you get", value: "Near-certain sightings, unlike wild encounters elsewhere that depend on seasonal migration" },
        ],
        sections: [
          {
            title: "What Actually Happens on an Oslob Whale Shark Tour",
            content: "Visitors board small outrigger boats before dawn and paddle or motor out to a designated area just offshore, where local fishermen — who have fed whale sharks here daily for years — draw the animals close with shrimp (uyap), allowing snorkelers and divers in the water to see and swim near them at close range. The experience is genuinely spectacular: whale sharks are the largest fish in the ocean, often 5-7 metres long at Oslob, and seeing one glide past at arm's length is unlike almost any other wildlife encounter available to a non-diver at this price point.\n\nStrict rules are enforced on-site: no touching the animals, no sunscreen before entering the water (it affects their skin), a flotation vest is typically required for non-swimmers, and boats operate in a tightly managed, numbered rotation to limit crowding in the water at any one time.",
            tourCard: { slug: "from-panglao-oslob-whale-shark-snorkeling-day", title: "From Panglao: Oslob Whale Shark Snorkeling Day Trip by Ferry", description: "The core Oslob whale shark experience, for travelers based in Bohol rather than Cebu City.", price: "From $127", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af44ac0c6a024808a73f203c0fd249a21632dac36b9f44eb73d323105caaaf8.jpg" },
          },
          {
            title: "The Honest Ethics Debate: Provisioning Changes Wild Behavior",
            content: "This is the part most tour marketing skips, and it deserves a direct answer: whale sharks are naturally migratory, filter-feeding animals that typically pass through an area seasonally rather than staying put. Oslob's daily provisioning has effectively trained a resident population to linger near the feeding site year-round, a behavioral change that marine biologists and conservation groups (including WWF Philippines) have raised genuine concern about — habituation to boats and hand-feeding, increased risk of boat-strike injuries (documented on some individual sharks), and disruption of natural feeding and migration patterns that we don't yet fully understand the long-term consequences of.\n\nThe counterargument, made by the local community and some tourism economists, is that the provisioning program has given Oslob's fishing families a far more stable, lucrative income than fishing itself ever did, with that income tied directly to the whale sharks' wellbeing and survival, creating a strong local incentive against harming them even as the practice remains scientifically debated. Both things are true at once: Oslob's program likely helps local livelihoods and almost certainly alters wild whale shark behavior in ways that aren't fully understood.",
          },
          {
            title: "If You Decide to Go, How to Do It More Responsibly",
            content: "If you choose to visit despite the ethics debate, a few things reduce harm: never touch the sharks even if a guide seems lax about enforcing it, skip sunscreen before entering the water or use a reef-safe variety applied well before arrival, keep a respectful distance rather than crowding a shark that's clearly trying to move away, and choose an operator that visibly limits group sizes in the water rather than packing boats to capacity. If the ethics genuinely don't sit right with you, **Donsol** in Luzon offers a wild, unprovisioned whale shark encounter during its seasonal window — see our Oslob vs. Donsol comparison for the tradeoffs between the two.",
            tourCard: { slug: "cebu-oslob-whale-shark-tour-sumilon-island", title: "Cebu: Oslob Whale Shark Tour, Sumilon Island & Tumalog Falls", description: "Pairs the whale shark encounter with Sumilon Island and Tumalog Falls for a fuller day.", price: "From $227", duration: "12 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26eb511bcac63318af95c2418702f563a17f3567d203a2776c2fbb3245a7c3ef.jpg" },
          },
        ],
        faqs: [
          { q: "Are whale sharks guaranteed at Oslob?", a: "Sightings are near-certain, weather permitting, because the sharks are fed daily by local fishermen rather than appearing seasonally — this is also the core of the ethics debate around the practice." },
          { q: "Is swimming with whale sharks at Oslob ethical?", a: "It's genuinely debated — daily provisioning alters natural migratory and feeding behavior and raises boat-strike risk, while also funding local fishing families whose income is now tied to the sharks' survival. There's no fully clean answer." },
          { q: "What's the alternative to Oslob for whale sharks?", a: "Donsol, in Luzon, offers wild, unprovisioned encounters during its seasonal window (roughly November-June), generally considered the more ethical option, though sightings there are seasonal rather than guaranteed." },
          { q: "What time should I arrive at Oslob for whale sharks?", a: "As early as possible, ideally in the 6-9am window — both because sea conditions are calmer and because crowds and boat traffic increase significantly later in the morning." },
        ],
      };

    case "moalboal-sardine-run-guide":
      return {
        title: "Moalboal Sardine Run Guide 2026: The Shore-Accessible Spectacle Explained",
        description: "Millions of sardines swirl just offshore at Moalboal, visible to snorkelers without a boat — here's how reliable it is and how to actually see it.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2c79efd74626b51b0b930ddebb991094b0ecfe753eced67e4f2996403a29dd8.jpg",
        fastFacts: [
          { icon: "Fish", label: "What it is", value: "A dense, swirling shoal of millions of sardines, present near-year-round" },
          { icon: "MapPin", label: "Access", value: "Shore-accessible from Panagsama Beach — no boat required for snorkelers" },
          { icon: "Clock", label: "Best time of day", value: "Early morning, before boat traffic and other swimmers disperse the shoal" },
          { icon: "Fish", label: "Bonus wildlife", value: "Sea turtles and occasional thresher sharks nearby at Pescador Island" },
        ],
        sections: [
          {
            title: "Why Moalboal's Sardine Run Is Unusual",
            content: "Most large-shoal fish spectacles around the world require a boat trip to a specific offshore location and often depend on a seasonal migration window. Moalboal's sardine run is different: the shoal — millions of sardines moving as a single, shifting silver mass — congregates close enough to **Panagsama Beach** that snorkelers can swim out directly from shore and be inside or alongside it within minutes, no boat required, and it's present near year-round rather than on a tight seasonal schedule. This combination of scale, accessibility and reliability is genuinely rare, and it's the main reason Moalboal has built an entire dive-town identity around this one phenomenon.\n\nSwimming inside the shoal as it parts and reforms around you, sometimes with free-divers or scuba divers passing beneath, is one of the more disorienting and memorable few minutes of marine wildlife most visitors will experience anywhere.",
          },
          {
            title: "How Reliable Is It, and When to Go",
            content: "The sardine run isn't a 100% daily guarantee — the shoal can shift position along the reef, move slightly further out, or thin out on an unlucky day — but local dive shops track its general location closely and have a strong track record of finding it. Morning visits, before the day's boat traffic, snorkel tour groups and general swimmer volume increase, give the best odds of an undisturbed encounter, since the sardines are sensitive to disruption and tend to compress tighter or disperse when crowded.\n\nA guided tour isn't strictly necessary for the shore-accessible version, but one adds genuine value by knowing the shoal's current position on a given day rather than you guessing from the beach.",
            tourCard: { slug: "cebu-twin-falls-tour-with-sardine-run-sea-turtle", title: "Cebu: Twin Falls Tour with Sardine Run & Sea Turtle Search", description: "Pairs the sardine run with a sea turtle search and a waterfall stop for a fuller day.", price: "From $227", duration: "14 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8c8798cd2cdcec4d3a613bad75b7b7b87c8857e25ac57976d273d9a782f23036.jpg" },
          },
          {
            title: "Pescador Island and What to Pair It With",
            content: "**Pescador Island**, a short boat ride from Panagsama Beach, extends the Moalboal underwater experience with better reef diving, clearer water further from shore, and occasional **thresher shark** sightings for certified divers willing to go deeper. It's a natural pairing with the shore-accessible sardine run for a fuller day: sardines in the morning close to the beach, then a boat trip to Pescador for a second, more involved dive or snorkel session.\n\nSee our Cebu diving guide for how Moalboal compares to the island's other dive spots if you're deciding where to spend limited dive days.",
            tourCard: { slug: "cebu-moalboal-scuba-diving-sardines-run-pescador", title: "Cebu: Moalboal Scuba Diving, Sardines Run & Pescador Snorkel", description: "The full Moalboal combination — sardine run plus a Pescador Island boat trip.", price: "From $259", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2c79efd74626b51b0b930ddebb991094b0ecfe753eced67e4f2996403a29dd8.jpg" },
          },
        ],
        faqs: [
          { q: "Do you need a boat to see Moalboal's sardine run?", a: "No — it's shore-accessible from Panagsama Beach, and snorkelers can swim out directly. A boat trip is only needed to extend the day to Pescador Island for diving." },
          { q: "Is the sardine run guaranteed at Moalboal?", a: "Not 100%, but it's present near year-round and local dive shops track its position reliably — morning visits before crowds build give the best odds." },
          { q: "What else can you see near the sardine run?", a: "Sea turtles are commonly spotted nearby, and Pescador Island, a short boat ride away, adds a chance of thresher sharks for certified divers." },
          { q: "Is Moalboal good for non-divers?", a: "Yes — the sardine run itself is a snorkeling-level experience accessible to non-divers directly from the beach, no certification required." },
        ],
      };

    case "kawasan-falls-canyoneering":
      return {
        title: "Kawasan Falls Canyoneering Guide 2026: What the Full Route Actually Involves",
        description: "Jumps, rappels and swims down a series of waterfalls finishing at Kawasan's turquoise main pool — here's what canyoneering actually involves and how fit you need to be.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a585eec8aa1511eff1f7180824adc66ea6d09cfb817452a7dca98d9eacff84f3.png",
        fastFacts: [
          { icon: "MapPin", label: "Location", value: "Badian, roughly 3 hours south of Cebu City" },
          { icon: "Droplet", label: "Activity", value: "Canyoneering — a mix of hiking, cliff jumps, rope rappels and swims through a series of waterfalls" },
          { icon: "Clock", label: "Duration", value: "Roughly 3-4 hours for the canyoneering route itself" },
          { icon: "AlertTriangle", label: "Fitness note", value: "Moderate fitness required; not recommended for non-swimmers or those uncomfortable with heights" },
        ],
        sections: [
          {
            title: "What Canyoneering at Kawasan Actually Involves",
            content: "Unlike simply hiking to Kawasan Falls' famous turquoise main pool (which is also possible on its own, without the canyoneering route), the canyoneering experience starts further upstream and works its way down through a series of smaller waterfalls and natural rock pools via a mix of hiking, scrambling, rope-assisted rappels down rock faces, and cliff jumps of varying heights (typically with the option to opt out of the higher jumps if you're not comfortable). Guides lead every group, fit harnesses and helmets, and set the pace based on group confidence — this isn't a solo or unguided activity, and operators won't let you attempt it without a guide.\n\nThe route finishes at Kawasan Falls' main, most photographed pool — a genuinely striking turquoise basin fed by the final, largest waterfall — which makes for a dramatic conclusion after the series of smaller drops leading up to it.",
            tourCard: { slug: "cebu-kawasan-falls-canyoneering-tour-with-hotel", title: "Cebu: Kawasan Falls Canyoneering Tour with Hotel Pickup", description: "The full guided canyoneering route, with equipment and hotel pickup included.", price: "From $345", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a585eec8aa1511eff1f7180824adc66ea6d09cfb817452a7dca98d9eacff84f3.png" },
          },
          {
            title: "How Fit Do You Need to Be",
            content: "Canyoneering at Kawasan requires moderate fitness and basic swimming ability — you'll be in and out of water repeatedly, climbing over wet rocks, and the rope rappels, while guided, do require some upper-body strength and nerve. It's not an extreme-fitness activity, and operators accommodate a wide range of ages and ability levels by adjusting which jumps and rappels a given group attempts, but it is genuinely more physical than a standard waterfall hike, and non-swimmers or anyone uncomfortable with heights should talk to the operator beforehand rather than being surprised mid-route.\n\nWear quick-dry clothing and secure footwear (not flip-flops); most operators provide a dry bag for phones and valuables but water damage risk is real throughout the route.",
          },
          {
            title: "Timing, Crowds and Pairing It With Oslob",
            content: "Kawasan Falls sits close enough to Oslob (roughly 30-45 minutes further along the southern coast) that many day tours combine a morning whale shark swim with afternoon canyoneering, though this makes for a genuinely long, physically demanding day — worth splitting across two days if your schedule allows rather than cramming both into one. Weekday visits see noticeably fewer groups on the route than weekends, when the main pool in particular can get crowded with both canyoneering groups and casual day visitors who hiked in without the canyoneering route.",
          },
        ],
        faqs: [
          { q: "Do I need to be an experienced swimmer for Kawasan canyoneering?", a: "Basic swimming ability is required since the route involves repeated water crossings and swims, but you don't need to be an expert — guides manage pacing and can adjust which jumps you attempt." },
          { q: "How long does Kawasan Falls canyoneering take?", a: "Roughly 3-4 hours for the guided canyoneering route itself, not including the drive from Cebu City, which adds about 3 hours each way." },
          { q: "Can I skip the canyoneering and just see Kawasan Falls?", a: "Yes — the main pool is also reachable by a standard hike without the canyoneering route, if you want the view without the jumps and rappels." },
          { q: "Can you combine Kawasan Falls with Oslob's whale sharks in one day?", a: "Yes, they're roughly 30-45 minutes apart, but it makes for a long, physically demanding day — consider splitting them across two days if your schedule allows." },
        ],
      };

    case "cebu-food-guide":
      return {
        title: "Cebu Food Guide 2026: Lechon, Sutukil and What to Actually Eat",
        description: "Cebu's lechon is the country's best by most Filipinos' own admission — here's that, plus sutukil, dried mangoes and the other dishes worth your appetite.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c7085f662b41c318fff9a3612274d4789d737c80dab97ec493e57d1af1cd6cd9.png",
        fastFacts: [
          { icon: "Utensils", label: "Signature dish", value: "Lechon — whole roast pig, stuffed with lemongrass and spices" },
          { icon: "Flame", label: "Local dining concept", value: "Sutukil (sugba-tola-kilaw) — grilled, soup and raw-marinated seafood in one meal" },
          { icon: "Dessert", label: "Souvenir food", value: "Dried mangoes — Cebu's export-quality version is considered the country's best" },
          { icon: "MapPin", label: "Best food neighborhood", value: "Carbon Market area and Larsian for street-level grilled food" },
        ],
        sections: [
          {
            title: "Lechon: Why Cebu's Version Is Considered the Country's Best",
            content: "**Lechon** — whole pig, slow-roasted over charcoal until the skin crackles — is cooked across the Philippines, but Cebu's version has a specific reputation, even among Filipinos from other regions, for being the country's best, owed to a distinctive stuffing of lemongrass, onions, garlic and native spices packed inside the cavity before roasting, which flavors the meat from the inside out as it cooks. The result needs minimal sauce, unlike some regional versions that lean on a liver-based gravy to carry the flavor.\n\nSeveral long-standing Cebu lechon institutions (CnT and Rico's among the best known) have built national reputations specifically on this technique, and trying lechon here rather than elsewhere in the Philippines is a genuine, defensible food pilgrimage, not hype.",
          },
          {
            title: "Sutukil: Grilled, Soup and Raw, All in One Meal",
            content: "**Sutukil** is a Cebuano dining concept, not a single dish — the name is a portmanteau of **su**gba (grilled), **tu**la (soup) and **ki**law (raw fish marinated in vinegar and calamansi, similar to ceviche) — where you pick fresh seafood at a market stall and have it prepared all three ways for the same meal. It's most associated with Mactan's Lapu-Lapu area, where seafood markets sit directly beside the restaurants that cook what you've just chosen, letting you watch the whole process from catch to plate.\n\nThis is worth seeking out specifically for the variety it packs into one seating — grilled squid, a sour fish soup, and fresh kilawin all from the same catch, rather than committing to one preparation style for the whole meal.",
            tourCard: { slug: "cebu-city-heritage-walk-and-food-crawl", title: "Cebu City Heritage Walk and Food Crawl", description: "A guided food crawl that includes Cebu's local specialties with heritage context.", price: "From $100", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b7fd2825254b05dbcb9bfc76ad0ef74f950cccc579f9edab5a171f00c76f0e3a.jpg" },
          },
          {
            title: "Street Food, Markets and Dried Mangoes",
            content: "**Larsian**, a cluster of grilled-food stalls in Cebu City, is the classic spot for cheap, casual grilled pork and chicken skewers (pork barbecue and chicken inasal-style) eaten standing or at shared outdoor tables, a genuinely local evening habit rather than a tourist construction. The **Carbon Market** area offers a denser, more chaotic produce-and-street-food scene for anyone wanting to see where Cebu's own households shop.\n\n**Dried mangoes** are Cebu's best-known food souvenir — the island's export-grade dried mango (brands like 7D and Philippine Brand are widely available) is considered the Philippines' benchmark for the product internationally, and it's worth buying here specifically rather than assuming any Philippine dried mango is the same quality.",
          },
        ],
        faqs: [
          { q: "Why is Cebu's lechon considered the best in the Philippines?", a: "Its distinctive lemongrass-and-spice stuffing flavors the meat from inside the cavity during roasting, a technique long-standing Cebu institutions have built national reputations on — most other regional lechon relies more heavily on a sauce." },
          { q: "What is sutukil?", a: "A Cebuano dining concept combining grilled (sugba), soup (tula) and raw marinated (kilaw) preparations of the same fresh seafood catch in one meal, most associated with Mactan's Lapu-Lapu seafood markets." },
          { q: "Where can I try cheap, casual grilled food in Cebu City?", a: "Larsian, a long-standing cluster of grilled-food stalls serving pork and chicken skewers, is the classic local spot for an informal evening meal." },
          { q: "Are Cebu's dried mangoes actually better than elsewhere in the Philippines?", a: "They're widely considered the country's benchmark for export-grade dried mango, so yes — worth buying here specifically as a food souvenir." },
        ],
      };

    case "cebu-3-day-itinerary":
      return {
        title: "The Perfect 3-Day Cebu Itinerary (2026): A Full, Realistic Plan",
        description: "Three days gives Cebu enough room for the city core, Oslob and Kawasan Falls in the south, and either Moalboal or Bohol — here's how to structure it.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26eb511bcac63318af95c2418702f563a17f3567d203a2776c2fbb3245a7c3ef.jpg",
        sections: [
          {
            title: "Day 1: Cebu City — History, Lechon and Heritage",
            content: "Follow the one-day plan as your first day: Magellan's Cross, the Basilica and Fort San Pedro in the morning, a proper lechon lunch, and a heritage walk or food crawl through the afternoon and evening. This front-loads the city's history and food before the long south-Cebu days ahead.",
          },
          {
            title: "Day 2: Oslob Whale Sharks and Kawasan Falls Canyoneering",
            content: "Dedicate a long day to the south: an early (4-5am) departure for **Oslob's** whale sharks before crowds build, followed by **Kawasan Falls** canyoneering roughly 30-45 minutes further along the coast. This is a genuinely demanding day physically and in terms of travel time — budget for an early start and a late return, and read our Oslob whale sharks ethics guide before committing to this stop specifically.",
            tourCard: { slug: "cebu-south-highlights-tour-of-oslob-sumilon", title: "Cebu: South Highlights Tour of Oslob, Sumilon & Moalboal", description: "A combined south-Cebu day touching whale sharks and Moalboal's coastline.", price: "From $141", duration: "14 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/937623030f32f282609f0f262f994de3fcc90cf8a03834fec41072ef8400c30e.png" },
          },
          {
            title: "Day 3: Moalboal's Sardine Run or a Bohol Day Trip",
            content: "Choose based on your interest: **Moalboal** for the shore-accessible sardine run and Pescador Island diving if underwater wildlife is the priority, or a **Bohol** day trip via fast ferry for the Chocolate Hills and a Loboc River cruise if you'd rather see a different island's landscape. Both are full days in their own right and shouldn't be combined with each other or with the Oslob/Kawasan day above.",
            tourCard: { slug: "cebu-moalboal-scuba-diving-sardines-run-pescador", title: "Cebu: Moalboal Scuba Diving, Sardines Run & Pescador Snorkel", description: "The full Moalboal day if underwater wildlife is your priority for day three.", price: "From $259", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2c79efd74626b51b0b930ddebb991094b0ecfe753eced67e4f2996403a29dd8.jpg" },
          },
          {
            title: "If You Have a 4th Day: Camotes or Siquijor",
            content: "A fourth day opens up the quieter **Camotes Islands** or an overnight start toward **Siquijor** for its slower pace and folklore reputation — both genuine additions rather than something to squeeze into the three-day core above.",
          },
        ],
        faqs: [
          { q: "Is 3 days enough for Cebu?", a: "Yes, for a well-rounded first visit — the city core, a south Cebu day covering Oslob and Kawasan Falls, and a third day for either Moalboal or Bohol covers Cebu's genuinely different sides." },
          { q: "Should I do Oslob and Moalboal on the same day?", a: "It's possible but makes for a very long day given the distances involved — splitting Kawasan Falls (near Oslob) and Moalboal across two separate days is more comfortable if your schedule allows it." },
          { q: "Should I add Bohol or Camotes to a 3-day Cebu trip?", a: "Bohol fits well as day three if Moalboal doesn't interest you as much; Camotes and Siquijor are better suited to a 4th day or a longer trip given their own travel time." },
        ],
      };

    case "cebu-to-bohol-travel":
      return {
        title: "Cebu to Bohol Travel Guide 2026: The Ferry Route and Day Trip Logistics",
        description: "The Chocolate Hills and a Loboc River cruise are a genuine day trip from Cebu via fast ferry — here's the route, timing and what the day actually looks like.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1fd7bc0d5db837d86b5c768005af8bf1acc87efd45a3fb712604a2c5af54b82c.png",
        fastFacts: [
          { icon: "Ship", label: "Ferry time", value: "Roughly 2 hours each way by fast ferry from Cebu City pier" },
          { icon: "Clock", label: "Total day length", value: "Roughly 8-10 hours round trip including inland travel on Bohol" },
          { icon: "MapPin", label: "Headline sight", value: "The Chocolate Hills — over a thousand grass-covered limestone mounds" },
          { icon: "Ship", label: "Signature activity", value: "A Loboc River cruise lunch on a floating restaurant" },
        ],
        sections: [
          {
            title: "The Ferry Route: What to Expect",
            content: "Multiple fast ferry operators run between **Cebu City's pier** and **Tagbilaran**, Bohol's main port, with the crossing taking roughly **2 hours** each way. Several daily departures run in both directions, so there's flexibility in timing, though the earliest morning departure is the standard choice for a day trip since it maximizes time on Bohol itself before the return crossing. Bring a form of ID for ferry check-in, similar to a domestic flight, and arrive at the pier with some buffer time before departure given standard port security and boarding procedures.\n\nSeasickness is rarely an issue on the larger fast ferries operating this specific route, but anyone particularly prone to it should consider the earliest, generally calmer morning crossing.",
          },
          {
            title: "What a Bohol Day Trip Actually Covers",
            content: "Once on Bohol, the standard day-trip circuit covers the **Chocolate Hills** — a genuinely striking landscape of over a thousand grass-covered limestone mounds that turn a distinctive brown color in the dry season, giving them their name — followed by a **Loboc River cruise**, where lunch is served buffet-style on a floating restaurant drifting gently down the river, often with live local music performed on board. Many itineraries also add a stop at the **Tarsier Sanctuary**, home to one of the world's smallest primates, native to Bohol and parts of the southern Philippines, and the **Baclayon Church**, one of the oldest stone churches in the country.\n\nThe full circuit, including the inland drive between Tagbilaran port and the Chocolate Hills (roughly 1-1.5 hours each way), makes this a genuinely full day rather than a relaxed half-day trip.",
            tourCard: { slug: "from-cebu-bohol-day-trip-with-loboc-river-cruise", title: "From Cebu: Bohol Day Trip with Loboc River Cruise & Lunch", description: "The ferry crossing bundled with the Chocolate Hills circuit and river cruise lunch.", price: "From $235", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1fd7bc0d5db837d86b5c768005af8bf1acc87efd45a3fb712604a2c5af54b82c.png" },
          },
          {
            title: "Day Trip vs. Overnight: Which Makes More Sense",
            content: "A day trip genuinely works for the Chocolate Hills and Loboc River circuit specifically, but it leaves no time for Bohol's other draws — Panglao Island's beaches and the Oslob-style whale shark tours departing from Panglao itself, or Balicasag Island's diving and snorkeling. If those interest you as much as the Chocolate Hills, an overnight or two-night stay on Bohol is a better use of the ferry crossing than cramming everything into a single long day from Cebu.",
          },
        ],
        faqs: [
          { q: "How long is the ferry from Cebu to Bohol?", a: "Roughly 2 hours each way on a fast ferry between Cebu City's pier and Tagbilaran, Bohol's main port." },
          { q: "Can you see the Chocolate Hills in a day trip from Cebu?", a: "Yes — it's the standard day-trip circuit, combined with a Loboc River cruise lunch, though it makes for a full 8-10 hour day including the ferry crossings and inland driving." },
          { q: "Is it better to do Bohol as a day trip or an overnight?", a: "A day trip covers the Chocolate Hills and river cruise well, but an overnight is better if you also want Panglao's beaches or Balicasag's diving." },
          { q: "What else is on a typical Bohol day-trip itinerary?", a: "The Tarsier Sanctuary (home to one of the world's smallest primates) and Baclayon Church, one of the Philippines' oldest stone churches, are common additions alongside the Chocolate Hills and river cruise." },
        ],
      };

    case "magellan-cross-basilica-guide":
      return {
        title: "Magellan's Cross and Basilica Minore del Santo Niño Guide 2026",
        description: "The 1521 cross marking the Philippines' first Catholic baptism and the country's oldest Roman Catholic church sit side by side in Cebu City — here's the history and what to actually see.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d6f0eeca47f1d1602377dcfb453880973dcc660fea9fc2fe32783b5f98dbecc7.png",
        fastFacts: [
          { icon: "History", label: "Magellan's Cross", value: "Planted 1521, marking the first Catholic baptism in the Philippines" },
          { icon: "Church", label: "Basilica Minore del Santo Niño", value: "The Philippines' oldest Roman Catholic church, founded 1565" },
          { icon: "MapPin", label: "Location", value: "Both sit side by side in Cebu City's historic downtown core" },
          { icon: "Landmark", label: "Nearby", value: "Fort San Pedro, a short walk away, rounds out the colonial-era sights" },
        ],
        sections: [
          {
            title: "Magellan's Cross: Marking 1521",
            content: "**Magellan's Cross** commemorates the cross planted by Portuguese explorer Ferdinand Magellan's expedition in 1521, marking the site of the first Catholic baptism in what would become the Philippines — a pivotal moment in the islands' colonial and religious history, since it preceded over three centuries of Spanish colonial rule that followed. The cross housed today, inside an octagonal kiosk-style chapel, is widely believed to be a later replica encasing fragments of the original, a detail historians debate but that doesn't diminish the site's symbolic weight for Filipino Catholics, who still visit to light candles and pray rather than treating it as a purely historical relic.\n\nThe surrounding plaza is small and easy to see in minutes, but its significance as the starting point of Philippine Christianity is worth understanding before a quick photo and move-on.",
          },
          {
            title: "Basilica Minore del Santo Niño: The Country's Oldest Church",
            content: "Standing directly beside Magellan's Cross, the **Basilica Minore del Santo Niño**, founded in 1565, is the oldest Roman Catholic church in the Philippines, built to house the **Santo Niño** image — a statue of the Child Jesus reputedly given by Magellan's expedition to the local queen as a baptismal gift, and considered one of the most venerated Catholic icons in the country. The basilica hosts the massive **Sinulog Festival** every January, one of the Philippines' largest religious and cultural celebrations, drawing enormous crowds of devotees and dancers in a street parade honoring the Santo Niño.\n\nInside, the basilica's interior and an attached museum display historical artifacts related to the Santo Niño's veneration and Cebu's early colonial history, worth the extra time if you're visiting outside a service.",
            tourCard: { slug: "cebu-city-tour-of-christianitys-roots-in-the", title: "Cebu: City Tour of Christianity's Roots in the Philippines", description: "A guided loop through Magellan's Cross, the Basilica and Fort San Pedro with historical context.", price: "From $76", duration: "6 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d6f0eeca47f1d1602377dcfb453880973dcc660fea9fc2fe32783b5f98dbecc7.png" },
          },
          {
            title: "Practical Tips and What to Pair It With",
            content: "Both sites are free to visit, though the basilica may ask for a modest donation and dress modestly expected inside (covered shoulders, no very short shorts). Weekday mornings are noticeably calmer than weekends, when local devotees visit in larger numbers for mass and personal prayer, and January's Sinulog Festival period is both the most atmospheric and most crowded time to be here by a wide margin.\n\n**Fort San Pedro**, a Spanish-built military fort from the same colonial period, sits a short walk away and naturally extends a historic-core visit into a half-day loop, often paired with a lechon lunch stop given how central this district is to Cebu City.",
          },
        ],
        faqs: [
          { q: "What is Magellan's Cross?", a: "A cross marking the site of the first Catholic baptism in the Philippines in 1521, planted during Ferdinand Magellan's expedition. The cross on display today is widely believed to encase fragments of the original inside a later replica." },
          { q: "What is the oldest church in the Philippines?", a: "The Basilica Minore del Santo Niño in Cebu City, founded in 1565, standing directly beside Magellan's Cross in the city's historic downtown core." },
          { q: "Is there an entrance fee for Magellan's Cross or the Basilica?", a: "No, both are free to visit, though the basilica may welcome a modest donation and expects modest dress inside." },
          { q: "What is the Sinulog Festival?", a: "One of the Philippines' largest religious and cultural celebrations, held every January at the Basilica Minore del Santo Niño, honoring the Santo Niño with a massive street parade and dance competition." },
        ],
      };

    case "cebu-beaches-guide":
      return {
        title: "Cebu Beaches Guide 2026: Mactan, Bantayan, Camotes and Which to Choose",
        description: "From resort-lined Mactan to Bantayan's quieter white sand and the Camotes Islands — here's how Cebu's beach options actually differ.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a16a72585927842964febcf8171a2630d696431da0b9d67bca5fd1d8abcd90e.jpeg",
        fastFacts: [
          { icon: "MapPin", label: "Easiest access", value: "Mactan Island — resort beaches a short bridge crossing from Cebu City" },
          { icon: "Ship", label: "Quieter, further option", value: "Bantayan Island — a few hours by road and boat, less developed" },
          { icon: "MapPin", label: "Mid-distance option", value: "Camotes Islands — caves and lake plus beaches, a few hours by boat" },
          { icon: "Sun", label: "Best season", value: "December to May, drier and calmer seas for beach and water activities" },
        ],
        sections: [
          {
            title: "Mactan Island: Convenient, Resort-Dense, Not Untouched",
            content: "**Mactan Island**, home to Cebu's international airport and a short bridge crossing from Cebu City, concentrates most of the island's beach resorts, making it the obvious choice for travelers who want beach access without a long day-trip commitment. The beaches here are mostly resort-managed rather than wild public stretches — **Bluewater Maribago** and similar properties sell day-pass access to their pools, beach frontage and buffet dining even for non-guests, a practical option if you're not staying at a beach resort but still want a beach day.\n\nMactan's water is generally clear and calm, good for casual swimming and freediving trips to nearby reef spots, though it's not the untouched, empty-beach experience some visitors picture before arriving.",
            tourCard: { slug: "bluewater-maribago-beach-resort-entry-ticket", title: "Bluewater Maribago Beach Resort Entry Ticket", description: "Day-pass access to a Mactan beach resort's pool, beach and buffet without staying overnight.", price: "From $97", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a16a72585927842964febcf8171a2630d696431da0b9d67bca5fd1d8abcd90e.jpeg" },
          },
          {
            title: "Bantayan Island: Further, Quieter, Genuinely White Sand",
            content: "**Bantayan Island**, reachable by a few hours of road travel to a port followed by a ferry crossing, offers noticeably quieter, whiter-sand beaches than Mactan's resort strip, with a more laid-back, less developed atmosphere overall. It's a worthwhile destination specifically for travelers prioritizing beach quality and fewer crowds over convenience, and it also offers freediving and scuba diving options for those wanting to add an underwater element to a beach-focused day or overnight.",
            tourCard: { slug: "bantayan-mangroves-eco-park-and-beaches-tour-with", title: "Bantayan: Mangroves Eco Park and Beaches Tour with Transfer", description: "Covers Bantayan's beaches alongside a mangrove eco park stop, with transfer included.", price: "From $82", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/def9afc802946ac4fbdef12fe9b7eef5a828e7a29fd4122e5d04425bbc1ab9b6.jpg" },
          },
          {
            title: "Camotes Islands: Beaches Plus Caves and a Freshwater Lake",
            content: "The **Camotes Islands**, a few hours by boat from Cebu, pair their own quieter beaches with two genuinely distinct additions: cave systems with swimmable underground pools, and **Lake Danao**, a freshwater lake unusual for an island this size. This combination makes Camotes worth considering over a straightforward beach-only destination if variety matters as much as the beach itself — see our Cebu island hopping guide for how it compares to Bantayan and Bohol as a destination choice.",
          },
        ],
        faqs: [
          { q: "Which Cebu beach is most convenient from the city?", a: "Mactan Island — a short bridge crossing from Cebu City, concentrating most of the island's beach resorts, though it's more developed and resort-managed than a wild beach experience." },
          { q: "Which Cebu beach is quietest and least developed?", a: "Bantayan Island generally offers quieter, whiter sand and fewer crowds than Mactan, at the cost of a longer road-and-ferry journey to reach." },
          { q: "Can you visit a Mactan beach resort without staying overnight?", a: "Yes — most Mactan resorts, including Bluewater Maribago, sell day-pass access covering the beach, pool and buffet for non-overnight guests." },
          { q: "What makes the Camotes Islands different from other Cebu beach options?", a: "They pair quiet beaches with cave systems and Lake Danao, a freshwater lake unusual for an island this size, adding variety beyond the beach itself." },
        ],
      };

    case "siquijor-day-trip-guide":
      return {
        title: "Siquijor Day Trip Guide 2026: Getting There and Whether a Day Is Enough",
        description: "Siquijor's slower pace and folklore reputation are part of its appeal — here's how to get there from Cebu and the honest answer on whether a day trip does it justice.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a38d4330845723cacde97cb49d4f4f156870cb27d414cac620f18a12c05d6015.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Access", value: "Boat from southern Cebu, Bohol (Tagbilaran) or Negros, not direct from Cebu City" },
          { icon: "History", label: "Reputation", value: "A long-standing Filipino association with folk healing and mysticism" },
          { icon: "Clock", label: "Honest verdict", value: "A day trip is possible but an overnight captures the island's actual character better" },
          { icon: "Droplet", label: "Highlights", value: "Cambugahay Falls, Salagdoong Beach, old Spanish-era churches" },
        ],
        sections: [
          {
            title: "Siquijor's Folklore Reputation, and Why It's Not Just Marketing",
            content: "**Siquijor** carries a genuine, long-standing reputation within the Philippines itself as a center of folk healing, herbal medicine and mysticism, dating back generations — local healers (mananambal) practicing traditional remedies and rituals are a real, living part of island culture, not an invention for tourists. This reputation shapes how Filipinos themselves talk about and visit the island, often with a mix of curiosity and genuine respect, distinct from how most beach-destination islands get marketed.\n\nThat said, the island's actual day-to-day character for a visitor is calm and unhurried rather than ominous — quiet roads, old Spanish-era churches, and a noticeably slower pace than Cebu or Bohol.",
          },
          {
            title: "Getting There: No Direct Route From Cebu City",
            content: "Siquijor has no direct ferry or flight connection from Cebu City itself — the practical routes run via a boat from **southern Cebu** (near Oslob/Santander), from **Tagbilaran** on Bohol, or from **Negros Island** (Dumaguete), with Dumaguete generally offering the most frequent crossings. This makes a true day trip from Cebu City logistically demanding: you're combining a multi-hour road trip south plus a boat crossing each way, leaving a genuinely short window on the island itself once travel time is subtracted.\n\nTravelers based in Bohol or already near Dumaguete have a considerably easier day-trip logistics picture than those starting from Cebu City directly.",
            tourCard: { slug: "the-best-of-siquijor-island-tour", title: "The Best of Siquijor Island Tour", description: "A guided loop covering the island's main highlights for travelers who've made the crossing.", price: "From $61", duration: "6 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a38d4330845723cacde97cb49d4f4f156870cb27d414cac620f18a12c05d6015.jpg" },
          },
          {
            title: "What a Day on Siquijor Actually Covers, and Why an Overnight Is Better",
            content: "A typical single-day circuit covers **Cambugahay Falls** (a multi-tiered waterfall with a rope swing into one of its pools), **Salagdoong Beach**, a cliff-diving spot with clear water, and a stop at one of the island's centuries-old Spanish colonial churches. This is a satisfying but rushed version of what Siquijor offers — the island's real appeal is its unhurried pace, and a single day spent mostly in transit and moving between stops doesn't let that register the way staying even one night does.\n\nGiven the travel time involved from Cebu specifically, an overnight is the more honest recommendation if Siquijor genuinely interests you, rather than treating it as a quick add-on to a Cebu-based trip.",
          },
        ],
        faqs: [
          { q: "Can you visit Siquijor in a day trip from Cebu City?", a: "Technically yes, but it's logistically demanding — there's no direct route, requiring a road trip south plus a boat crossing each way, leaving limited time on the island itself." },
          { q: "Is Siquijor actually about witchcraft and folklore?", a: "It has a genuine, long-standing Filipino reputation as a center of folk healing and traditional medicine, which is real local culture rather than tourist marketing, though the island's day-to-day feel is calm rather than ominous." },
          { q: "What are Siquijor's main highlights?", a: "Cambugahay Falls (with a rope swing), Salagdoong Beach for cliff diving, and several centuries-old Spanish colonial churches." },
          { q: "Is an overnight better than a day trip to Siquijor?", a: "Yes — given the travel time involved from Cebu and the island's slower-paced appeal, an overnight lets you actually experience what makes Siquijor distinct rather than rushing through a checklist." },
        ],
      };

    case "cebu-diving-guide":
      return {
        title: "Cebu Diving Guide 2026: Moalboal, Pescador, Bantayan and Choosing a Spot",
        description: "From Moalboal's sardine run and thresher sharks to Bantayan's calmer reefs — here's how Cebu's main dive destinations compare for different experience levels.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2c79efd74626b51b0b930ddebb991094b0ecfe753eced67e4f2996403a29dd8.jpg",
        fastFacts: [
          { icon: "Fish", label: "Signature dive site", value: "Pescador Island, off Moalboal — reef wall, occasional thresher sharks" },
          { icon: "Fish", label: "Non-diver highlight", value: "Moalboal's shore-accessible sardine run, snorkel-friendly" },
          { icon: "Droplet", label: "Beginner-friendly option", value: "Bantayan Island and Mactan's reef spots — calmer, shallower" },
          { icon: "Sun", label: "Best visibility", value: "December to May, drier season with calmer seas" },
        ],
        sections: [
          {
            title: "Moalboal and Pescador Island: The Main Draw for Experienced Divers",
            content: "**Moalboal**, on Cebu's southwestern coast, is the island's most important dive destination, built around two features within a short boat ride of each other: the shore-accessible **sardine run** (a snorkeling-level experience as much as a diving one) and **Pescador Island**, a short boat trip out offering a dramatic reef wall, dense fish life, and a real — though not guaranteed — chance of **thresher sharks**, a deep-water species rarely seen this accessibly elsewhere without a liveaboard trip. Pescador rewards divers with some open-water comfort and buoyancy control more than complete beginners, given depths and occasional current.\n\nMoalboal has a dense cluster of dive shops offering everything from single fun dives to full certification courses, making it a practical base for a multi-day diving stay rather than a single day trip from Cebu City.",
            tourCard: { slug: "cebu-moalboal-scuba-diving-sardines-run-pescador", title: "Cebu: Moalboal Scuba Diving, Sardines Run & Pescador Snorkel", description: "A combined scuba and snorkel day covering both Moalboal signature experiences.", price: "From $259", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2c79efd74626b51b0b930ddebb991094b0ecfe753eced67e4f2996403a29dd8.jpg" },
          },
          {
            title: "Oslob and Sumilon: Diving Alongside Whale Sharks",
            content: "For divers wanting to add scuba to the Oslob whale shark experience rather than snorkeling, some operators offer a **diving option during the whale shark encounter** itself, plus separate dive trips to **Sumilon Island's** marine sanctuary nearby, known for healthy reef and a sandbar that shifts position with the tides and seasons. This is a reasonable way to combine south Cebu's headline marine attraction with a proper dive day, though see our Oslob whale sharks ethics guide before treating the whale shark portion as an uncomplicated choice.",
            tourCard: { slug: "cebu-oslob-whaleshark-scuba-diving-sumilon", title: "Cebu: Oslob Whaleshark Scuba Diving & Sumilon Sanctuary", description: "A diving-focused version of the Oslob experience, paired with Sumilon's marine sanctuary.", price: "From $442", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f225126f53bc4048328a6b7ca9ddb9442e5d355ce66836916ee8395032d176c3.jpg" },
          },
          {
            title: "Calmer, Beginner-Friendly Options: Bantayan and Mactan",
            content: "If you're newer to diving or traveling with mixed-experience groups, **Bantayan Island** and the reef spots around **Mactan** offer shallower, calmer conditions better suited to discover-scuba experiences and open-water students than Moalboal's current-exposed sites. These areas won't deliver Pescador's drama, but they're a sensible, lower-pressure way to try diving for the first time or log easy dives without committing to Moalboal's more demanding conditions.",
            tourCard: { slug: "bantayan-island-discover-scuba-diving", title: "Bantayan Island: Discover Scuba Diving", description: "A beginner-friendly introductory dive in Bantayan's calmer waters.", price: "From $86", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/71e0315539977b0c0ca7feb49eeab47d77a93f663367bc26dc8440576abcdcf3.jpg" },
          },
        ],
        faqs: [
          { q: "Where is the best diving in Cebu?", a: "Moalboal and its offshore Pescador Island are the island's standout dive destination, combining the shore-accessible sardine run with a dramatic reef wall and occasional thresher shark sightings." },
          { q: "Can beginners dive in Cebu?", a: "Yes — Bantayan Island and Mactan's reef spots offer calmer, shallower conditions well suited to discover-scuba experiences and new open-water divers, as an alternative to Moalboal's more demanding sites." },
          { q: "Can you dive with whale sharks at Oslob?", a: "Some operators offer a diving option alongside the standard snorkeling encounter, often paired with a separate trip to Sumilon Island's marine sanctuary." },
          { q: "When is the best diving visibility in Cebu?", a: "December through May, during the drier season with calmer seas, generally offers the clearest water for diving across Cebu's main sites." },
        ],
      };

    case "oslob-vs-donsol-whale-sharks":
      return {
        title: "Oslob vs. Donsol Whale Sharks 2026: Which Should You Actually Choose?",
        description: "Oslob guarantees sightings through daily feeding; Donsol offers a wild, seasonal, unprovisioned encounter. Here's an honest comparison of both.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26eb511bcac63318af95c2418702f563a17f3567d203a2776c2fbb3245a7c3ef.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Oslob", value: "Cebu, year-round sightings via daily shrimp feeding — near-guaranteed" },
          { icon: "MapPin", label: "Donsol", value: "Luzon (Sorsogon), seasonal (roughly November-June), wild and unprovisioned" },
          { icon: "AlertTriangle", label: "Ethics", value: "Donsol is generally considered the more conservation-conscious choice" },
          { icon: "Fish", label: "Reliability tradeoff", value: "Oslob near-certain; Donsol genuinely depends on the day and season" },
        ],
        sections: [
          {
            title: "The Core Difference: Provisioned vs. Wild",
            content: "**Oslob**, in southern Cebu, offers near-guaranteed whale shark sightings because local fishermen feed the animals shrimp daily, drawing them close to shore in a designated area where snorkelers and divers interact with them at close range essentially any day of the year. **Donsol**, on the Bicol Peninsula in Luzon, takes the opposite approach: whale sharks appear there seasonally (roughly November through June, peaking February-May) as part of their natural feeding migration drawn by seasonal plankton blooms, with strict no-touch, no-feeding protocols enforced by the local tourism office in partnership with WWF Philippines.\n\nThis single difference — fed versus wild — shapes essentially every other tradeoff between the two destinations.",
          },
          {
            title: "Reliability and Access",
            content: "Oslob's near-certainty is its biggest practical advantage: if your trip dates are fixed and you specifically want to guarantee a whale shark encounter, Oslob delivers that far more reliably than Donsol, where sightings depend on the day's conditions and are genuinely not guaranteed even within the main season, and are essentially absent outside it. Oslob is also considerably easier to reach as a day trip from Cebu City (roughly 2.5-3 hours by road), while Donsol requires its own dedicated trip to the Bicol region, generally not combinable with a Cebu-based itinerary in the same visit.\n\nIf your Philippines trip is centered on Cebu specifically, Donsol simply isn't a practical add-on; it's a separate regional destination.",
            tourCard: { slug: "cebu-oslob-whale-shark-tour-sumilon-island", title: "Cebu: Oslob Whale Shark Tour, Sumilon Island & Tumalog Falls", description: "The practical choice for Cebu-based travelers who want a near-guaranteed whale shark encounter.", price: "From $227", duration: "12 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26eb511bcac63318af95c2418702f563a17f3567d203a2776c2fbb3245a7c3ef.jpg" },
          },
          {
            title: "The Honest Ethics Comparison",
            content: "Marine biologists and conservation groups, including WWF Philippines, have generally been more supportive of Donsol's model — strict distance rules, no feeding, no touching, trained local spotters and boatmen, and an encounter structure built around observing natural wild behavior rather than altering it. Oslob's daily provisioning, by contrast, has drawn documented concern over habituation, altered migratory behavior and boat-strike injury risk to individual sharks, even as it's provided Oslob's fishing community a more stable livelihood than fishing itself did.\n\nThere's no obligation to choose Donsol on ethical grounds alone — reasonable people land on different sides of this — but it's worth making the choice knowingly rather than assuming both options are ethically equivalent. See our dedicated Oslob whale sharks guide for the fuller breakdown of that specific debate.",
          },
        ],
        faqs: [
          { q: "Which is better, Oslob or Donsol, for whale sharks?", a: "It depends on your priority: Oslob offers near-guaranteed, easily accessible sightings from Cebu; Donsol offers a wild, seasonal, more conservation-conscious encounter but requires its own trip to Luzon and isn't guaranteed." },
          { q: "Can you visit Donsol from Cebu easily?", a: "No — Donsol is on Luzon's Bicol Peninsula and isn't a practical day trip or easy add-on from a Cebu-based itinerary; it requires its own separate trip." },
          { q: "Is Donsol's whale shark season year-round like Oslob's?", a: "No — Donsol's sightings are seasonal, roughly November through June and peaking February-May, tied to a natural plankton-driven feeding migration rather than daily provisioning." },
          { q: "Which is considered more ethical, Oslob or Donsol?", a: "Donsol is generally viewed more favorably by marine conservation groups for its wild, unprovisioned, strictly regulated model, though Oslob's program does support local fishing livelihoods directly." },
        ],
      };

    case "cebu-waterfalls-guide":
      return {
        title: "Cebu Waterfalls Guide 2026: Kawasan, Tumalog, Twin Falls and More Compared",
        description: "From Kawasan's canyoneering route to Tumalog's curtain-style falls and Twin Falls near Moalboal — here's how Cebu's main waterfalls actually differ.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/251f11cb53903c84ea5c2149952270a2ecf7199dc730d1f2f3c9f56790115f6a.png",
        fastFacts: [
          { icon: "Droplet", label: "Most adventurous", value: "Kawasan Falls — full canyoneering route with jumps and rappels" },
          { icon: "Droplet", label: "Easiest access, most photogenic", value: "Tumalog Falls — a wide, curtain-style waterfall near Oslob" },
          { icon: "Droplet", label: "Combine with wildlife", value: "Twin Falls — often paired with the Moalboal sardine run and sea turtle search" },
          { icon: "MapPin", label: "Region", value: "Most of Cebu's notable waterfalls sit in the island's south, near Oslob and Moalboal" },
        ],
        sections: [
          {
            title: "Kawasan Falls: The Canyoneering Headliner",
            content: "**Kawasan Falls**, in Badian, is the island's best-known waterfall largely because of its canyoneering route — a guided, multi-stage descent through a series of smaller waterfalls via jumps, rope rappels and swims, finishing at the main falls' striking turquoise pool. See our dedicated Kawasan Falls canyoneering guide for exactly what the route involves; the short version is that it's genuinely physical and not simply a scenic walk, though the main pool is also reachable by a standard hike for anyone who wants the view without the adventure activity.",
            tourCard: { slug: "cebu-kawasan-falls-canyoneering-tour-with-hotel", title: "Cebu: Kawasan Falls Canyoneering Tour with Hotel Pickup", description: "The full guided canyoneering route down to Kawasan's main pool.", price: "From $345", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a585eec8aa1511eff1f7180824adc66ea6d09cfb817452a7dca98d9eacff84f3.png" },
          },
          {
            title: "Tumalog Falls: The Easy, Photogenic Pair to Oslob",
            content: "**Tumalog Falls**, a short distance from Oslob, is a wide, gentle, curtain-style waterfall cascading down in multiple thin sheets rather than a single dramatic drop — easy to reach via a short walk or motorbike habal-habal ride from the parking area, and genuinely photogenic without requiring the fitness or commitment Kawasan's canyoneering route demands. It's the natural pairing for anyone already in Oslob for the whale sharks, since it adds a scenic, low-effort stop to the same day without much extra travel.",
            tourCard: { slug: "cebu-oslob-whale-shark-tour-sumilon-island", title: "Cebu: Oslob Whale Shark Tour, Sumilon Island & Tumalog Falls", description: "Pairs the whale shark encounter with a stop at Tumalog Falls in the same day.", price: "From $227", duration: "12 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/26eb511bcac63318af95c2418702f563a17f3567d203a2776c2fbb3245a7c3ef.jpg" },
          },
          {
            title: "Twin Falls and Other Southern Cebu Waterfalls",
            content: "**Twin Falls**, near Moalboal, is often bundled into day tours alongside the sardine run and a sea turtle search, functioning more as a scenic add-on to a marine-wildlife-focused day than a standalone destination the way Kawasan is. Several smaller, less-marketed waterfalls exist across southern Cebu's interior, generally reached only through local guides or as part of broader countryside tours, worth asking about if you're specifically looking to get away from the better-known, more crowded spots.",
            tourCard: { slug: "cebu-twin-falls-tour-with-sardine-run-sea-turtle", title: "Cebu: Twin Falls Tour with Sardine Run & Sea Turtle Search", description: "Combines Twin Falls with Moalboal's sardine run and a sea turtle search in one day.", price: "From $227", duration: "14 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8c8798cd2cdcec4d3a613bad75b7b7b87c8857e25ac57976d273d9a782f23036.jpg" },
          },
        ],
        faqs: [
          { q: "Which Cebu waterfall is best for an adventure activity?", a: "Kawasan Falls, specifically for its canyoneering route — a guided descent with jumps, rappels and swims through a series of smaller falls before reaching the main turquoise pool." },
          { q: "Which Cebu waterfall is easiest to visit?", a: "Tumalog Falls, near Oslob — a short walk or habal-habal ride from the parking area, with no canyoneering or hiking commitment required, making it an easy pairing with a whale shark day." },
          { q: "Can you see Kawasan Falls without doing the canyoneering route?", a: "Yes — the main pool is also reachable by a standard hike for visitors who want the view without the jumps, rappels and swims of the full canyoneering route." },
          { q: "Where is Twin Falls?", a: "Near Moalboal, usually visited as part of a combined day with the sardine run and a sea turtle search rather than as a standalone destination." },
        ],
      };

    case "pagsanjan-falls-day-trip-guide":
      return {
        title: "Pagsanjan Falls Day Trip Guide 2026 (Manila)",
        description: "Pagsanjan Falls, famous for its boatman-paddled canoe ride through rapids, is a different kind of day trip from Manila's Taal Volcano/Tagaytay circuit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fec7832d1a300f77cc77208de2930d44c2cc024936b6be6a827d65228288ec8c.jpeg",
        fastFacts: [
          { icon: "MapPin", label: "Distance from Manila", value: "Roughly 2-3 hours by road" },
          { icon: "Waves", label: "Signature experience", value: "Boatman-paddled canoe ride upriver through rapids to the falls" },
        ],
        sections: [
          {
            title: "What Makes This Different",
            content: "Unlike Tagaytay's ridge-view volcano scenery, Pagsanjan Falls is about the journey itself — local boatmen paddle visitors upriver through a series of rapids and narrow gorges to reach the falls, often combined with Hidden Valley Springs for a natural swimming stop.",
            tourCard: { slug: "from-manila-pagsangjan-falls-and-hidden-valley", title: "From Manila: Pagsangjan Falls and Hidden Valley Day Trip", description: "A day trip to Pagsanjan Falls and Hidden Valley Springs.", price: "From $488", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fec7832d1a300f77cc77208de2930d44c2cc024936b6be6a827d65228288ec8c.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Expect to get wet during the canoe ride through the rapids — bring a dry bag for electronics and wear clothes you don't mind getting splashed.",
          },
        ],
        faqs: [
          { q: "What is special about Pagsanjan Falls?", a: "A boatman-paddled canoe ride upriver through rapids and gorges to reach the falls, different from a typical scenic viewpoint." },
          { q: "How far is Pagsanjan Falls from Manila?", a: "Roughly 2-3 hours by road." },
        ],
      };

    case "best-food-tour-manila":
      return {
        title: "Which Is the Best Food Tour in Manila?",
        seoTitle: "Best Food Tour Manila 2026",
        description: "A standard Binondo food tour with 15+ tastings, a general street food tour, a night market version, or a chef-curated Makati tour: an honest comparison of Manila food tours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/062c92d46fcca7cad55c78f9403b012f21b10fc8ae2d1e33bf4af40a67cc4d58.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best food tour covers Binondo, the world's oldest Chinatown, with 15 or more tastings, since its centuries of Chinese-Filipino fusion cuisine is a genuinely different food scene from Manila's broader street food.",
            tourCard: { slug: "manila-manila-meals-food-tour-in-binondo-with-15", title: "Manila: Manila Meals Food Tour in Binondo with 15+ Tastings", description: "A Binondo food tour with 15 or more tastings.", price: "From $57", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/062c92d46fcca7cad55c78f9403b012f21b10fc8ae2d1e33bf4af40a67cc4d58.jpeg" },
          },
          {
            title: "If you want general Manila street food",
            content: "This version covers Manila's broader street food scene rather than focusing narrowly on Binondo, worth it for travelers who want a wider sampling of general Filipino street food.",
            tourCard: { slug: "manila-street-food-tour-with-local-guide", title: "Manila Street Food Tour with Local Guide", description: "A general Manila street food tour with a local guide.", price: "From $76", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8210d7ccf598b60f10cfc07eba55fdddfc7dc8c6b6fadc1dff9ecfd92d47346d.jpg" },
          },
          {
            title: "If you want it at a night market",
            content: "This version is built around a Manila night market, worth it for travelers who want to see the city's food scene come alive after dark rather than during the day.",
            tourCard: { slug: "manila-night-market-and-street-food-tour", title: "Manila Night Market and Street Food Tour", description: "A night market and street food tour in Manila.", price: "From $76", duration: "2.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8210d7ccf598b60f10cfc07eba55fdddfc7dc8c6b6fadc1dff9ecfd92d47346d.jpg" },
          },
          {
            title: "If you want a chef-curated version in Makati",
            content: "This version is a chef-curated food tour of Makati by motorcycle, worth it for travelers who want a more upscale, carefully selected route through the business district's food scene.",
            tourCard: { slug: "manila-chef-curated-food-tour-of-makati-by", title: "Manila: Chef-Curated Food Tour of Makati by Motorcycle", description: "A chef-curated food tour of Makati by motorcycle.", price: "From $113", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f662d2a7f11233b2fb18a7584c3d9ed1737efea4bb2a56b0945ef172a4522272.jpg" },
          },
          { title: "Practical Tips", content: "Go hungry; these tours typically include multiple stops with generous samples, so a light breakfast beforehand is sensible. Mention dietary restrictions when booking, since fusion dishes in Binondo especially can include ingredients you might not recognize by name." },
        ],
        faqs: [
          { q: "What is the best food tour in Manila?", a: "A Binondo-focused tour with 15+ tastings suits most visitors for its genuinely distinct Chinese-Filipino cuisine; go general street food or night market for broader Filipino flavors." },
          { q: "Why is Binondo special for food tours?", a: "It's recognized as the world's oldest Chinatown, with centuries of unique Chinese-Filipino fusion cuisine distinct from general Filipino street food." },
          { q: "How many tastings are included on a Manila food tour?", a: "Most include 10-15 or more small tastings across several stops, enough to count as a full meal." },
        ],
      };

    case "manila-binondo-chinatown-food-tour-guide":
      return {
        title: "Manila Binondo Chinatown Food Tour Guide 2026",
        description: "Binondo is the world's oldest Chinatown, and its food tours are a genuinely different experience from Manila's other food scenes.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2e3d81e515aea28facba79a8a8639d7dfd1f156846cfb56a36a7e6cbf52e5406.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Historical note", value: "Binondo is recognized as the world's oldest Chinatown, established in 1594" },
        ],
        sections: [
          {
            title: "What Makes This Different",
            content: "Binondo's centuries of Chinese-Filipino fusion cuisine (think fresh lumpia, dim sum, and siopao from decades-old family-run stalls) is a genuinely different food scene from the broader Manila food tours, reflecting the neighborhood's unique Chinese-Filipino heritage rather than general Filipino street food.",
            tourCard: { slug: "manila-binondo-chinatown-food-tour-with-free-food", title: "Manila: Binondo Chinatown Food Tour with Free Food Samples", description: "A food tour through Binondo, the world's oldest Chinatown.", price: "From $117", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2e3d81e515aea28facba79a8a8639d7dfd1f156846cfb56a36a7e6cbf52e5406.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Go hungry — these tours typically include multiple stops with generous samples, so a light breakfast beforehand is sensible.",
          },
        ],
        faqs: [
          { q: "Why is Binondo special?", a: "It's recognized as the world's oldest Chinatown, established in 1594, with centuries of unique Chinese-Filipino fusion cuisine." },
        ],
      };

    case "manila-cooking-class-guide":
      return {
        title: "Manila Cooking Class Guide 2026",
        description: "A hands-on Filipino cooking class in Manila teaches classic dishes directly, beyond simply eating them on a food tour.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/caaf70b9296a17492b04cbc8940b132ac1ccad59935db20a2c0dceace36c1640.jpg",
        sections: [
          {
            title: "What's Included",
            content: "This hands-on class teaches you to cook classic Filipino dishes yourself, a more active alternative to the many food-tasting tours around the city — good for travelers who want a take-home skill rather than just a meal.",
            tourCard: { slug: "manila-hands-on-manila-cooking-class", title: "Manila: Hands on Manila Cooking Class", description: "A hands-on Filipino cooking class in Manila.", price: "From $65", duration: "2.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/caaf70b9296a17492b04cbc8940b132ac1ccad59935db20a2c0dceace36c1640.jpg" },
          },
        ],
        faqs: [
          { q: "Is the Manila cooking class worth it?", a: "Yes, for a hands-on skill beyond simply eating on a food tour." },
        ],
      };

    case "bantayan-island-day-trip-guide":
      return {
        title: "Bantayan Island Day Trip Guide 2026 (Cebu)",
        description: "Bantayan Island, off Cebu's northern tip, is known for white-sand beaches and traditional paraw sailing, a quieter alternative to Cebu's southern circuit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/037419806e3565039049ae4338b6041a96c8199547ea5f30581459ef096bcf94.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Location", value: "Off Cebu's northern tip, reached by road and a short ferry crossing" },
          { icon: "Waves", label: "Known for", value: "White-sand beaches and traditional paraw (outrigger) sailing" },
        ],
        sections: [
          {
            title: "What's There",
            content: "Bantayan Island offers quieter white-sand beaches than Cebu's more developed southern resorts, along with island hopping and traditional paraw sailing — a distinct, slower-paced alternative to the Kawasan/Oslob circuit most visitors do first.",
            tourCard: { slug: "bantayan-island-hopping-and-land-tour-with", title: "Bantayan: Island Hopping and Land Tour with Transfers", description: "An island hopping and land tour of Bantayan Island with transfers.", price: "From $154", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/037419806e3565039049ae4338b6041a96c8199547ea5f30581459ef096bcf94.jpg" },
          },
          {
            title: "For a Shorter Visit: Private Paraw Sailing",
            content: "If a full day trip isn't realistic, this shorter paraw sailing experience gives a taste of Bantayan's traditional outrigger sailing on its own.",
            tourCard: { slug: "bantayan-island-private-paraw-sailing-experience", title: "Bantayan Island: Private Paraw Sailing Experience", description: "A private traditional paraw sailing experience at Bantayan Island.", price: "From $49", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/59260c6c5fcddf6d002a8cb1d518fdb2ee762ce1c7035f251fc7db9e515154b6.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bantayan is far enough from Cebu City that it works best as an overnight or early-start full-day trip rather than a rushed half-day addition to another itinerary.",
          },
        ],
        faqs: [
          { q: "How do you get to Bantayan Island from Cebu?", a: "By road to Cebu's northern tip, then a short ferry crossing." },
          { q: "What is Bantayan Island known for?", a: "White-sand beaches and traditional paraw outrigger sailing, quieter than Cebu's southern resort circuit." },
        ],
      };

    case "is-temple-of-leah-tour-worth-it-cebu":
      return {
        title: "Is the Temple of Leah Tour Worth It in Cebu?",
        description: "An honest look at Cebu's Temple of Leah layover tour, a distinctive architectural landmark stop distinct from the city's beach and island day trips.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b93f71183865023e93bf823120d407d597ad7d76ddd56ede470bee13ea6b9570.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Temple of Leah is a dramatic Greco-Roman-style structure built as a memorial, sometimes called the 'Taj Mahal of Cebu' — a genuinely unique architectural stop that works well as a short layover activity, distinct from Cebu's usual beach and island-hopping day trips.",
            tourCard: { slug: "cebu-5-hour-layover-tour-to-temple-of-leah", title: "Cebu: 5-Hour Layover Tour to Temple of Leah", description: "A short layover tour to Cebu's Temple of Leah landmark.", price: "From $141", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b93f71183865023e93bf823120d407d597ad7d76ddd56ede470bee13ea6b9570.png" },
          },
          {
            title: "Practical Tips",
            content: "This is framed as a layover tour, so it's a good fit specifically if you have a few hours between flights rather than a full day in Cebu.",
          },
        ],
        faqs: [
          { q: "Is the Temple of Leah tour worth it in Cebu?", a: "Yes, for a genuinely unique architectural landmark, especially as a short layover activity." },
        ],
      };

    case "is-tops-sunset-tour-worth-it-cebu":
      return {
        title: "Is the Tops Sunset Tour Worth It in Cebu?",
        description: "An honest look at Cebu's 4-stop tour with 360-degree views from Tops, a highland viewpoint activity distinct from the city's beach and canyoneering day trips.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/504581179aea84cae1ecf197dccca3ce5962eea5b7df352c0b1d7b38c8386bb5.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Tops is a hilltop viewpoint above Cebu City giving sweeping 360-degree views over the city and strait, a genuinely different kind of stop from the beach and canyoneering activities most Cebu day trips focus on, with sunset timing making it especially worthwhile.",
            tourCard: { slug: "cebu-4-stop-tour-with-360-views-from-tops", title: "Cebu: 4-Stop Tour with 360 Views from Tops", description: "A 4-stop Cebu city tour including the panoramic Tops viewpoint.", price: "From $61", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/504581179aea84cae1ecf197dccca3ce5962eea5b7df352c0b1d7b38c8386bb5.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Time this for sunset if possible — the view over Cebu City and the strait is especially worthwhile as the light changes.",
          },
        ],
        faqs: [
          { q: "Is the Tops sunset tour worth it in Cebu?", a: "Yes, for sweeping city and strait views, genuinely different from the beach and canyoneering activities most Cebu day trips cover." },
        ],
      };

    case "is-bohol-firefly-watching-worth-it-cebu":
      return {
        title: "Is Bohol Firefly Watching Worth It from Cebu?",
        description: "An honest look at the Bohol firefly watching Loboc River night cruise, an evening nature activity distinct from the daytime Chocolate Hills and river cruise circuit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2d28d1dd51d7f165806800d3580cf425e1c069f54870a74300f6b8301c90c2c7.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Cruising the Loboc River at night to see fireflies light up the mangroves is a genuinely different experience from the daytime Chocolate Hills and lunch-buffet river cruise, worth it specifically for the nighttime atmosphere rather than as a replacement for the standard Bohol day tour.",
            tourCard: { slug: "bohol-firefly-watching-loboc-river-night-cruise", title: "Bohol: Firefly Watching Loboc River Night Cruise", description: "A nighttime river cruise on the Loboc River to watch fireflies.", price: "From $44", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2d28d1dd51d7f165806800d3580cf425e1c069f54870a74300f6b8301c90c2c7.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This runs separately from the daytime Chocolate Hills tour, so it requires staying in Bohol overnight rather than a single-day round trip from Cebu.",
          },
        ],
        faqs: [
          { q: "Is Bohol firefly watching worth it from Cebu?", a: "Yes, for a genuinely different nighttime nature experience, though it requires staying overnight in Bohol rather than a single-day trip." },
        ],
      };

    case "is-bohol-balicasag-dolphin-tour-worth-it-cebu":
      return {
        title: "Is the Bohol Balicasag Island and Dolphin Watching Tour Worth It from Cebu?",
        description: "An honest look at the Bohol Balicasag Island private tour with dolphin watching, a marine wildlife day distinct from the land-based Chocolate Hills circuit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e4a5e52c21441abf4e10583253d445bb7b6a01a1bd6a3a37469b476eccc4c583.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "This full-day tour combines dolphin watching with Balicasag Island's snorkeling and marine sanctuary, a genuinely different marine-focused day from the land-based Chocolate Hills and tarsier circuit most Bohol day trips cover.",
            tourCard: { slug: "bohol-balicasag-is-private-tour-and-dolphin", title: "Bohol: Balicasag Island Private Tour and Dolphin Watching", description: "A private tour of Balicasag Island combined with dolphin watching.", price: "From $143", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e4a5e52c21441abf4e10583253d445bb7b6a01a1bd6a3a37469b476eccc4c583.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Dolphin sightings depend on the pod's movement that day, so while common, they aren't guaranteed on every trip.",
          },
        ],
        faqs: [
          { q: "Is the Balicasag dolphin tour worth it from Cebu?", a: "Yes, for a marine-focused day of dolphin watching and snorkeling, genuinely different from the land-based Chocolate Hills circuit." },
        ],
      };

    case "is-anjo-world-snow-world-worth-it-cebu":
      return {
        title: "Is Anjo World Snow World Worth It near Cebu?",
        description: "An honest look at the Anjo World Snow World entry ticket, an indoor snow attraction distinct from Cebu's tropical beach and island-hopping activities.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8f2c0e840576d698b4610086ef321d5f298aebc60f21d48f0ab785d035235000.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Anjo World Snow World is an indoor artificial snow attraction, a novelty activity that's a complete contrast to Cebu's tropical beach and island-hopping scene — worth it specifically for the novelty of snow in a tropical country, especially with kids.",
            tourCard: { slug: "anjo-world-snow-world-entry-ticket-with-transfer", title: "Anjo World Snow World Entry Ticket with Transfer", description: "An entry ticket with transfer to Anjo World's indoor snow attraction.", price: "From $119", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8f2c0e840576d698b4610086ef321d5f298aebc60f21d48f0ab785d035235000.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Bring warm layers — the indoor snow area is kept genuinely cold, a sharp contrast to the tropical heat outside.",
          },
        ],
        faqs: [
          { q: "Is Anjo World Snow World worth it near Cebu?", a: "Yes, as a novelty indoor snow experience, especially fun for kids and a genuine contrast to Cebu's tropical outdoor activities." },
        ],
      };

    case "is-banaue-sagada-tour-worth-it-manila":
      return {
        title: "Is the Banaue Rice Terraces and Sagada Tour Worth It from Manila?",
        description: "An honest look at the 2-day Banaue Rice Terraces and Sagada tour from Manila, a UNESCO highland landscape distinct from the city's colonial Intramuros sightseeing.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d424d8aab06684ffd473c06b01caa592b680c308a511a9ffa481fe2be5eb5aab.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "The Banaue Rice Terraces, a UNESCO World Heritage site carved into the mountains over 2,000 years ago, paired with Sagada's caves and hanging coffins, is a completely different landscape and culture from Manila's colonial-era Intramuros — worth the long drive specifically for travelers wanting genuine highland Philippines beyond the capital.",
            tourCard: { slug: "banaue-rice-terraces-and-sagada-tour", title: "Banaue Rice Terraces and Sagada Tour", description: "A 2-day tour covering the Banaue Rice Terraces and Sagada.", price: "From $345", duration: "2 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d424d8aab06684ffd473c06b01caa592b680c308a511a9ffa481fe2be5eb5aab.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This requires a long overland drive each way from Manila, so treat it as a dedicated 2-day trip rather than squeezing it between other Manila activities.",
          },
        ],
        faqs: [
          { q: "Is the Banaue and Sagada tour worth it from Manila?", a: "Yes, for travelers wanting genuine highland Philippines scenery and culture, a completely different trip from Manila's colonial-era sightseeing." },
        ],
      };

    case "is-filipino-cultural-dance-dinner-show-worth-it-manila":
      return {
        title: "Is the Filipino Cultural Dance Show Dinner Worth It in Manila?",
        description: "An honest look at Manila's Filipino cultural dance show with dinner, a dedicated evening cultural performance distinct from the city's historical and food-walking tours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/11930668d4316cd76ceb9a3d3c248535f6b5d0a7642bebd03dd6560f42c911a8.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This dinner show combines traditional Filipino dances like Tinikling with a full meal, a structured evening of culture and entertainment that's a different kind of activity from Manila's daytime Intramuros walks or food tours.",
            tourCard: { slug: "filipino-cultural-dance-show-dinner", title: "Filipino Cultural Dance Show Dinner", description: "A dinner show featuring traditional Filipino cultural dance performances.", price: "From $286", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/11930668d4316cd76ceb9a3d3c248535f6b5d0a7642bebd03dd6560f42c911a8.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book this for an evening when you want a dedicated cultural experience rather than casual dining, since the show is the main draw alongside the meal.",
          },
        ],
        faqs: [
          { q: "Is the Filipino cultural dance show dinner worth it in Manila?", a: "Yes, for a dedicated evening of traditional dance and dinner, a different kind of cultural experience from daytime sightseeing." },
        ],
      };

    case "is-villa-escudero-day-tour-worth-it-manila":
      return {
        title: "Is the Villa Escudero Day Tour Worth It from Manila?",
        description: "An honest look at the private Villa Escudero day tour from Manila, a working coconut plantation and resort experience distinct from the city's historical and highland day trips.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d412c62226db5a8a769ae42b19d9a02cb8a461e060acf5251f3e57aec947771.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Villa Escudero is a working coconut plantation turned resort, known for its waterfall restaurant where you dine with your feet in flowing water — a genuinely unique format rather than a standard historical or nature day trip.",
            tourCard: { slug: "from-manila-private-villa-escudero-day-tour-with", title: "From Manila: Private Villa Escudero Day Tour", description: "A private day tour to Villa Escudero plantation resort from Manila.", price: "From $519", duration: "9 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d412c62226db5a8a769ae42b19d9a02cb8a461e060acf5251f3e57aec947771.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting wet for the waterfall restaurant experience, and bring a change for the ride back.",
          },
        ],
        faqs: [
          { q: "Is the Villa Escudero day tour worth it from Manila?", a: "Yes, for the genuinely unique waterfall restaurant experience, a different format from standard historical or nature day trips." },
        ],
      };

    case "best-intramuros-walking-tour-manila":
      return {
        title: "Which Is the Best Intramuros Walking Tour in Manila?",
        seoTitle: "Best Intramuros Walking Tour Manila 2026",
        description: "A standard heritage walking tour, a bamboo bike version, a WW2 night walking tour, or a half-day combo with Chinatown: an honest comparison of Intramuros walking tours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1490d2f837b6f5c75e163d7d1620c70c3314abc89b90bc3ac2ac0916e9a31b97.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Intramuros tour is a standard guided walking tour, since it explains the history behind the walled Spanish colonial old city's churches, forts, and museums that you'd otherwise just be photographing without context.",
            tourCard: { slug: "viva-old-manila-intramuros-walking-tour", title: "Viva Old Manila! Intramuros Walking Tour", description: "A standard guided walking tour of Intramuros.", price: "From $33", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1490d2f837b6f5c75e163d7d1620c70c3314abc89b90bc3ac2ac0916e9a31b97.jpg" },
          },
          {
            title: "If you want a bamboo bike at sunset",
            content: "This version rides bamboo bikes through Intramuros at sunset, worth it for travelers who want a more relaxed, scenic way to cover the old city's streets rather than walking in the heat.",
            tourCard: { slug: "manila-guided-sunset-bamboo-bike-tour-in", title: "Manila: Guided Sunset Bamboo Bike Tour in Intramuros", description: "A guided bamboo bike tour through Intramuros at sunset.", price: "From $48", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/263450c4a78549ca1d45b51191a7ac5d06dc88f372b7e4b2ac0494a8d40b4bda.png" },
          },
          {
            title: "If you want the WW2 history at night",
            content: "This version focuses on Intramuros's WW2 siege history after dark, worth it for travelers who want a more atmospheric, history-focused angle than the standard daytime walk.",
            tourCard: { slug: "manila-intramuros-under-siege-a-ww2-night-walking", title: "Manila: Intramuros Under Siege, a WW2 Night Walking Tour", description: "A WW2-focused night walking tour of Intramuros.", price: "From $54", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f00eb44cc01b1d190ffc13f8e811e005841174ebdcf4e773285af457934902f6.jpg" },
          },
          {
            title: "If you want Chinatown added",
            content: "This half-day version pairs Intramuros with Binondo Chinatown and Old Manila, worth it for travelers who want a broader historic-district day rather than just the walled city.",
            tourCard: { slug: "manila-intramuros-chinatown-and-old-manila-half", title: "Manila: Intramuros, Chinatown, and Old Manila Half-Day Tour", description: "A half-day tour combining Intramuros, Chinatown, and Old Manila.", price: "From $82", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d198e3b3ff1d30173f9045a5eeb04d0a9cecd33857caf96b88e85f0c05bda08.png" },
          },
          { title: "Practical Tips", content: "Go in the morning before the heat builds, or opt for a night or sunset version; most of this tour is on foot outdoors with limited shade along the old walls." },
        ],
        faqs: [
          { q: "What is the best Intramuros walking tour in Manila?", a: "A standard guided walking tour suits most visitors; go bamboo bike or night-themed for a different pace and atmosphere, or add Chinatown for a fuller day." },
          { q: "What is Intramuros?", a: "Manila's walled Spanish colonial old city, home to historic churches, forts, and museums." },
          { q: "Is Intramuros walkable in the heat?", a: "It has limited shade, so morning or evening tours are more comfortable than midday ones." },
        ],
      };

    case "is-intramuros-walking-tour-worth-it-manila":
      return {
        title: "Is the Intramuros Walking Tour Worth It in Manila?",
        description: "An honest look at the Intramuros guided walking tour, exploring Manila's walled Spanish colonial old city and its churches and museums.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a62363d00c6b60529ef1252d2f107435a0c1933bda37b8207254fbf71ab9598d.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Intramuros is Manila's walled Spanish colonial old city, and a guided walking tour explains the history behind its churches, forts, and museums that you'd otherwise just be photographing without context, making it a genuinely efficient way to see the district's history on foot.",
            tourCard: { slug: "intramuros-walking-tour-history-churches-museums", title: "Intramuros Walking Tour: History, Churches & Museums", description: "A guided walking tour of Manila's historic walled city of Intramuros.", price: "From $194", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a62363d00c6b60529ef1252d2f107435a0c1933bda37b8207254fbf71ab9598d.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Go in the morning before the heat builds — most of this tour is on foot outdoors with limited shade along the old walls.",
          },
        ],
        faqs: [
          { q: "Is the Intramuros walking tour worth it in Manila?", a: "Yes, for the historical context behind the walled city's churches and forts that you'd otherwise just be photographing without explanation." },
        ],
      };

    case "is-hundred-islands-tour-worth-it-manila":
      return {
        title: "Is the Hundred Islands Tour Worth It from Manila?",
        description: "An honest look at the 2-day Hundred Islands tour with snorkeling, reaching a national park of over a hundred small islands north of Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/457ddb35149c14a05697253381f783bca0a4341ea1ab93832cf2a54a468c2279.png",
        sections: [
          {
            title: "The Short Answer",
            content: "The Hundred Islands National Park is a scattered cluster of over a hundred small islands off the coast of Pangasinan, and this 2-day trip with island-hopping and snorkeling is a genuine beach-and-island escape, a completely different pace from Manila's history and food circuit.",
            tourCard: { slug: "from-manila-hundred-islands-tour-with-snorkeling", title: "From Manila: Hundred Islands Tour with Snorkeling", description: "A 2-day island-hopping and snorkeling trip to the Hundred Islands.", price: "From $1297", duration: "2 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/457ddb35149c14a05697253381f783bca0a4341ea1ab93832cf2a54a468c2279.png" },
          },
          {
            title: "Practical Tips",
            content: "Given the 2-day length and distance, this is a real trip commitment, not a casual day out — plan your Manila itinerary around it accordingly.",
          },
        ],
        faqs: [
          { q: "Is the Hundred Islands tour worth it from Manila?", a: "Yes, for a genuine island-hopping beach escape, a completely different pace from Manila's usual history and food circuit." },
        ],
      };

    case "is-pampanga-hot-springs-tour-worth-it-manila":
      return {
        title: "Is the Pampanga Thermal Pools and Volcanic Sand Tour Worth It?",
        description: "An honest look at the Angeles City Pampanga thermal pools and volcanic sand tour, a geothermal activity tied to the Mount Pinatubo eruption's lasting landscape.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d83ca1ba1ba3d7cae55962e003c4bb122997fb84e0ab5967e69c5a2e61289ab.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Pampanga's thermal pools and volcanic sand spa treatments are a direct legacy of the 1991 Mount Pinatubo eruption, giving a genuinely different geothermal wellness experience than anything Manila itself offers, worth the trip for travelers specifically after this kind of activity.",
            tourCard: { slug: "angeles-city-pampanga-thermal-pools-volcanic-sand", title: "Angeles City: Pampanga Thermal Pools & Volcanic Sand", description: "A tour of Pampanga's thermal pools and volcanic sand spa treatments.", price: "From $453", duration: "7 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d83ca1ba1ba3d7cae55962e003c4bb122997fb84e0ab5967e69c5a2e61289ab.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring swimwear and a towel for the thermal pools, and expect the volcanic sand treatments to be genuinely hot — ask your guide about the right duration for sensitive skin.",
          },
        ],
        faqs: [
          { q: "Is the Pampanga thermal pools tour worth it?", a: "Yes, for a genuinely unique geothermal wellness experience tied to Mount Pinatubo's eruption, unlike anything in Manila itself." },
        ],
      };

    case "is-baguio-city-tour-worth-it-manila":
      return {
        title: "Is the Baguio City Tour Worth It from Manila?",
        description: "An honest look at the private 2-day Baguio city tour, Manila's closest escape to the cool mountain air of the Philippines' summer capital.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6741d1df77d237d6fa4e24108a6a03348cc944102844e794f8c032ec6f09fa59.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Baguio is known as the Philippines' summer capital for its genuinely cool mountain climate, a real change of pace from Manila's tropical heat, and this 2-day private tour gives enough time to actually settle into the city rather than rushing through on a single long day.",
            tourCard: { slug: "from-manila-private-2-day-baguio-city-tour", title: "From Manila: Private 2-Day Baguio City Tour", description: "A private 2-day city tour of Baguio from Manila.", price: "From $1039", duration: "2 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6741d1df77d237d6fa4e24108a6a03348cc944102844e794f8c032ec6f09fa59.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Pack a light jacket — Baguio's mountain altitude makes it noticeably cooler than Manila, especially in the evenings." ,
          },
        ],
        faqs: [
          { q: "Is Baguio worth visiting from Manila?", a: "Yes, for genuinely cooler mountain air and a real change of pace from Manila's tropical heat." },
        ],
      };

    case "best-tagaytay-taal-volcano-tour-manila":
      return {
        title: "Which Is the Best Tagaytay and Taal Volcano Tour from Manila?",
        seoTitle: "Best Tagaytay Taal Volcano Tour Manila 2026",
        description: "A budget half-day countryside tour, a culture-and-nature full-day version, a snack-and-art-museum combo, or a Taal Volcano and hidden waterfalls tour: an honest comparison of Tagaytay and Taal Volcano tours from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6569a4c08c15996668cc2d80ef08d5530941f0599de690579630ceee96759e25.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Tagaytay tour is a half-day countryside trip, since Tagaytay's ridge sits close enough to Manila for an easy escape with sweeping views of Taal Volcano, an active volcano inside its own lake, without a multi-day commitment.",
            tourCard: { slug: "from-manila-tagaytay-countryside-wonders-a-half", title: "From Manila: Tagaytay Countryside Wonders: A Half-Day Tour", description: "A half-day countryside tour of Tagaytay with Taal Volcano views.", price: "From $130", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6569a4c08c15996668cc2d80ef08d5530941f0599de690579630ceee96759e25.jpg" },
          },
          {
            title: "If you want a fuller cultural day",
            content: "This full-day version frames the trip around both culture and nature, worth it for travelers who want more context and stops beyond just the volcano viewpoint.",
            tourCard: { slug: "manila-tagaytay-explore-culture-nature-in-one-day", title: "Manila-Tagaytay: Explore Culture & Nature in One Day", description: "A full-day Tagaytay tour combining culture and nature.", price: "From $130", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c9dfe189f9834b0757c849914f07c69e7656d0d0d622418dae3401e4d4397995.png" },
          },
          {
            title: "If you want a snack stop and art museum",
            content: "This version adds a local snack stop and an art museum visit, worth it for travelers who want a bit of food and culture built into the half-day escape.",
            tourCard: { slug: "manila-tagaytay-half-day-tour-with-local-snack", title: "Manila: Tagaytay Half-Day Tour with Local Snack & Art Museum", description: "A half-day Tagaytay tour with a local snack stop and art museum visit.", price: "From $216", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4c0666e1810b4a5fc8e42cb2f06c00e91aa4e6b91bc769373d97785b014f6efc.jpg" },
          },
          {
            title: "If you want hidden waterfalls added",
            content: "This version pairs Taal Volcano views with a visit to hidden waterfalls, worth it for travelers who want more natural scenery beyond the volcano viewpoint itself.",
            tourCard: { slug: "from-manila-taal-volcano-hidden-waterfalls-tour", title: "From Manila: Taal Volcano & Hidden Waterfalls Tour", description: "A tour combining Taal Volcano views with hidden waterfalls.", price: "From $205", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6cee4ac5755870a77720ff99ea392533a90dc182ca5bd41e8f9fe2c6a4aa8759.jpg" },
          },
          { title: "Practical Tips", content: "Check current volcanic activity advisories before booking; Taal is an active volcano and access to certain viewpoints or boat crossings can change based on the alert level. Bring a light jacket, since Tagaytay's ridge elevation makes it noticeably cooler than Manila." },
        ],
        faqs: [
          { q: "What is the best Tagaytay and Taal Volcano tour from Manila?", a: "A half-day countryside tour suits most visitors; go full-day for more culture, or add hidden waterfalls for more scenery." },
          { q: "Is Taal Volcano safe to visit?", a: "Access depends on current volcanic activity levels, so check advisories before booking, especially if a boat crossing to the crater lake is part of the plan." },
          { q: "Why is Tagaytay cooler than Manila?", a: "It sits on a ridge at higher elevation, giving it noticeably cooler air than the capital." },
        ],
      };

    case "is-tagaytay-taal-day-trip-worth-it-manila":
      return {
        title: "Is the Tagaytay and Taal Volcano Day Trip Worth It from Manila?",
        description: "An honest look at the Tagaytay day trip with Taal Volcano views, Manila's closest easy escape to cooler ridgeline air and volcanic scenery.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c2efd10cedccace824625d0852cebb42b642cdbe30c7805409715177dfcb8f54.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Tagaytay sits on a ridge with sweeping views of Taal Volcano, an active volcano sitting inside its own lake, making this an easy and genuinely scenic half-day escape from Manila's heat without requiring a multi-day trip like Baguio.",
            tourCard: { slug: "from-manila-tagaytay-day-trip-with-taal-views-2", title: "From Manila: Tagaytay Day Trip with Taal Views", description: "A day trip to Tagaytay with views of Taal Volcano.", price: "From $685", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c2efd10cedccace824625d0852cebb42b642cdbe30c7805409715177dfcb8f54.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Check current volcanic activity advisories before booking — Taal is an active volcano and access to certain viewpoints can change based on alert level." ,
          },
        ],
        faqs: [
          { q: "Is Tagaytay worth a day trip from Manila?", a: "Yes, it's the city's easiest scenic escape, with ridgeline views of an active volcano sitting inside its own lake." },
        ],
      };

    case "is-makati-rooftop-bar-hopping-worth-it-manila":
      return {
        title: "Is Makati Rooftop Bar Hopping Worth It in Manila?",
        description: "An honest look at the Makati rooftop bar hopping tour with a local guide, covering the business district's elevated nightlife scene.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a09741e957481b31027e95bf81c600669d9a722373f5ca3e5877e143dd85805b.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Makati's rooftop bars give skyline views over the business district, and a guided bar hop solves the real problem of not knowing which venues are actually worth the cover charge and taxi fare among the many scattered rooftops across the district.",
            tourCard: { slug: "makati-rooftop-barhopping-with-local-guide", title: "Makati Rooftop Bar Hopping with Local Guide", description: "A guided rooftop bar hopping tour through Makati.", price: "From $76", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a09741e957481b31027e95bf81c600669d9a722373f5ca3e5877e143dd85805b.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "A good evening activity for solo travelers or small groups who'd rather not spend an evening guessing which rooftop bars are worth the taxi fare." ,
          },
        ],
        faqs: [
          { q: "Is Makati rooftop bar hopping worth it?", a: "Yes, for a local guide's knowledge of which rooftop venues among the district's many options are genuinely worth the cover charge." },
        ],
      };

    case "is-oslob-whale-shark-watching-worth-it-cebu":
      return {
        title: "Is Oslob Whale Shark Watching Worth It in Cebu?",
        description: "An honest look at Oslob's whale shark watching experience, one of the most famous and most debated wildlife activities in the Philippines.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2b261bd6a953a7a10df09c7306176b5c5f0ad9226a690b3b1f6bdfbd3927059b.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Oslob offers one of the most reliable whale shark encounters anywhere in the world, but it's also one of the Philippines' most debated wildlife activities, since the sharks are fed to keep them near the boats — a genuinely different, hand-fed encounter than a wild open-water sighting elsewhere.",
            tourCard: { slug: "cebu-oslob-whale-shark-watching", title: "Cebu: Oslob Whale Shark Watching", description: "A whale shark watching experience at Oslob, Cebu.", price: "From $76", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2b261bd6a953a7a10df09c7306176b5c5f0ad9226a690b3b1f6bdfbd3927059b.jpg" },
          },
          {
            title: "Practical Tips",
            content: "If the feeding practice is a concern for you, research the specific operator's approach beforehand, and choose a reef-safe sunscreen given how close you'll be to the animals.",
          },
        ],
        faqs: [
          { q: "Is Oslob whale shark watching ethical?", a: "It's genuinely debated — the sharks are fed to stay near the boats, which gives a near-guaranteed sighting but differs from an unmanaged wild encounter. Research your specific operator's practices if this matters to you." },
        ],
      };

    case "is-kawasan-falls-canyoneering-worth-it-cebu":
      return {
        title: "Is Kawasan Falls Canyoneering Worth It in Cebu?",
        description: "An honest look at Kawasan Falls canyoneering, Cebu's signature adventure activity combining cliff jumps, rock slides, and waterfall swims.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cd8e3140114f49fa86e699f37cb201537ea8fc6fa906e1e35965e406cec2c41e.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Canyoneering down the river toward Kawasan Falls means cliff jumping, natural rock slides, and swimming through turquoise pools along the way, making it a genuinely active adventure activity rather than a passive waterfall photo stop.",
            tourCard: { slug: "cebu-half-day-kawasan-falls-canyoneering", title: "Cebu: Half-Day Kawasan Falls Canyoneering", description: "A half-day canyoneering adventure down to Kawasan Falls.", price: "From $78", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cd8e3140114f49fa86e699f37cb201537ea8fc6fa906e1e35965e406cec2c41e.png" },
          },
          {
            title: "Practical Tips",
            content: "This involves genuine cliff jumps and swimming, so come with reasonable swimming confidence and secure footwear that can get wet." ,
          },
        ],
        faqs: [
          { q: "Is Kawasan Falls canyoneering worth it?", a: "Yes, for a genuinely active adventure with cliff jumps and rock slides, distinct from a passive waterfall sightseeing stop." },
        ],
      };

    case "is-moalboal-sardine-run-worth-it-cebu":
      return {
        title: "Is the Moalboal Sardine Run Worth It in Cebu?",
        description: "An honest look at Moalboal's sardine run snorkeling tour, swimming alongside a massive, dense school of sardines just offshore.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/55db645f040ff746270d7c64dc5819531912bf1e39314acdab41317e9fe5c2cd.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Moalboal's sardine run is a massive, dense school of millions of sardines that stays close to shore year-round, giving a genuinely dramatic snorkeling experience that doesn't require a boat ride far offshore or scuba certification.",
            tourCard: { slug: "moalboal-island-snorkeling-tour-with-sardine-run", title: "Moalboal: Island Snorkeling Tour with Sardine Run", description: "A snorkeling tour to see Moalboal's famous sardine run.", price: "From $30", duration: "45 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/55db645f040ff746270d7c64dc5819531912bf1e39314acdab41317e9fe5c2cd.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "The sardine shoal stays close to shore, so this is an easy, low-cost activity to pair with other Moalboal stops like Kawasan Falls on the same day." ,
          },
        ],
        faqs: [
          { q: "Is the Moalboal sardine run worth it?", a: "Yes, for a genuinely dramatic close-to-shore snorkeling experience that needs no scuba certification or long boat ride." },
        ],
      };

    case "is-chocolate-hills-loboc-river-tour-worth-it-cebu":
      return {
        title: "Is the Bohol Chocolate Hills and Loboc River Tour Worth It?",
        description: "An honest look at the guided Chocolate Hills and tarsier tour from Cebu, reaching Bohol's most iconic landscape and its tiny endangered primates.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fdd421b7f2adabc96a5becdc391f3c5c7757229606cac1b9c5b899482c2a4e8.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "The Chocolate Hills are Bohol's single most iconic landscape, hundreds of symmetrical grass-covered mounds turning brown in the dry season, and this tour usually pairs them with a stop to see the tiny, endangered tarsier primates and often a Loboc River lunch cruise.",
            tourCard: { slug: "bohol-guided-chocolate-hills-tarsiers-tour", title: "Bohol: Guided Chocolate Hills & Tarsiers Tour", description: "A guided tour to the Chocolate Hills and a tarsier sanctuary in Bohol.", price: "From $51", duration: "7 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fdd421b7f2adabc96a5becdc391f3c5c7757229606cac1b9c5b899482c2a4e8.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "The Chocolate Hills look most dramatic in the dry season when the grass actually turns brown — in the wet season they stay green." ,
          },
        ],
        faqs: [
          { q: "Is the Chocolate Hills tour worth it from Cebu?", a: "Yes, it's Bohol's single most iconic landscape, and pairing it with tarsier viewing and a river lunch cruise makes for a well-rounded day." },
        ],
      };

    case "is-bantayan-island-tour-worth-it-cebu":
      return {
        title: "Is the Bantayan Island Tour Worth It from Cebu?",
        description: "An honest look at the Bantayan Island hopping tour, a quieter beach escape in northern Cebu compared to the busier south coast attractions.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fea3b900e5a72cbd71d7e160a34d0958d4e20cf5576b0861e74c8e69781b6e9d.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Bantayan Island sits off Cebu's northern tip, genuinely quieter than the Oslob-Moalboal-Kawasan circuit in the south, with white-sand beaches and a handful of small islands reachable on this half-day hopping tour.",
            tourCard: { slug: "bantayan-island-half-day-3-stop-island-hopping", title: "Bantayan Island: Half-Day 3-Stop Island Hopping", description: "A half-day island-hopping tour around Bantayan Island.", price: "From $150", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fea3b900e5a72cbd71d7e160a34d0958d4e20cf5576b0861e74c8e69781b6e9d.png" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for travelers who've already done the busier southern Cebu circuit and want a quieter beach day instead." ,
          },
        ],
        faqs: [
          { q: "Is Bantayan Island worth visiting from Cebu?", a: "Yes, for genuinely quieter beaches than the busier Oslob-Moalboal-Kawasan circuit in southern Cebu." },
        ],
      };

    case "is-cebu-city-heritage-tour-worth-it":
      return {
        title: "Is the Cebu City Heritage Tour Worth It?",
        description: "An honest look at the Cebu City heritage tour, covering the country's oldest Spanish colonial sites including Magellan's Cross and Fort San Pedro.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a668889575946a22836d0c52ad223549c5fd1af36aa78cc44ab4d646d052961e.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Cebu City holds some of the Philippines' oldest Spanish colonial sites, including Magellan's Cross and Fort San Pedro, a genuine history lesson to pair with the more common island-hopping and canyoneering activities that dominate most Cebu itineraries.",
            tourCard: { slug: "cebu-1-cebu-city-heritage-tour-w-hillyland", title: "Cebu: City Heritage Tour with Hillyland", description: "A guided heritage tour of Cebu City's Spanish colonial sites.", price: "From $78", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a668889575946a22836d0c52ad223549c5fd1af36aa78cc44ab4d646d052961e.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good first-day activity before heading out to the island-hopping and canyoneering circuit that takes up most of a typical Cebu trip." ,
          },
        ],
        faqs: [
          { q: "Is the Cebu City heritage tour worth it?", a: "Yes, for a genuine history lesson at some of the Philippines' oldest Spanish colonial sites, a good complement to Cebu's usual adventure activities." },
        ],
      };

    case "is-manila-ocean-park-worth-it-manila":
      return {
        title: "Is Manila Ocean Park Worth It?",
        description: "An honest look at Manila Ocean Park, an oceanarium with an underwater tunnel and marine exhibits right on Manila Bay.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3739d74f1d646c641834f815c2ffe1dd4c2ed6d9ffa0cc1e09bd3532045f057b.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Walking through the underwater tunnel surrounded by sharks and rays is a genuine highlight for families and kids, and at just 2 hours it's an easy, air-conditioned break between heavier Manila sightseeing stops.",
            tourCard: { slug: "manila-ocean-park-tour-with-an-underwater-tunnel", title: "Manila Ocean Park Tour with Underwater Tunnel", description: "A tour of Manila Ocean Park, including its underwater tunnel exhibit.", price: "From $87", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3739d74f1d646c641834f815c2ffe1dd4c2ed6d9ffa0cc1e09bd3532045f057b.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick specifically for families with younger kids wanting an air-conditioned break from the heat and heavier historical sightseeing.",
          },
        ],
        faqs: [
          { q: "Is Manila Ocean Park worth it?", a: "Yes, especially for families, the underwater tunnel is a genuine highlight and an easy air-conditioned break from the heat." },
        ],
      };

    case "is-bataan-wwii-memorial-tour-worth-it-manila":
      return {
        title: "Is the Bataan WWII Memorial Tour Worth It from Manila?",
        description: "An honest look at the Bataan WWII memorial tour, covering the historic Death March route and memorial sites, distinct from Intramuros' WWII history.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a0befffc860ee824c6c72b80b7d428c579c193bdc94bf0c226670242697625c.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Bataan covers a genuinely different, more somber chapter of WWII history than Intramuros' Walled City sites, following the Death March route and memorial markers, making it a good fit for travelers with a deeper interest in the Philippines' wartime history.",
            tourCard: { slug: "bataan-wwii-memorial-tour-a-historical-guide", title: "Bataan WWII Memorial Tour: A Historical Guide", description: "A guided WWII memorial tour of Bataan, covering the Death March route and historic sites.", price: "From $539", duration: "9 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a0befffc860ee824c6c72b80b7d428c579c193bdc94bf0c226670242697625c.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This is a long day with significant drive time, so it suits travelers with a genuine, deeper interest in WWII history beyond Intramuros' sites.",
          },
        ],
        faqs: [
          { q: "Is the Bataan WWII memorial tour worth it from Manila?", a: "Yes, for travelers with a deeper interest in WWII history, it covers a genuinely different, more somber chapter than Intramuros' sites." },
        ],
      };

    case "is-pampanga-ube-farm-tour-worth-it-manila":
      return {
        title: "Is the Pampanga Ube Farm Tour Worth It from Manila?",
        description: "An honest look at the Pampanga ube farm tour with snacks, a day trip centered on the Philippines' famous purple yam.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fa341657b389544acbe3c70e0731b9d56313e936101c94c55d7687c31a0971d.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Ube is a genuine Filipino culinary icon, and seeing it actually grown and harvested on a working farm, paired with tastings, gives real context beyond just eating ube desserts in Manila's cafes and restaurants.",
            tourCard: { slug: "from-manila-pampanga-ube-farm-tour-with-snacks", title: "From Manila: Pampanga Ube Farm Tour with Snacks", description: "A day trip to a working ube farm in Pampanga with tastings included.", price: "From $410", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fa341657b389544acbe3c70e0731b9d56313e936101c94c55d7687c31a0971d.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for travelers who already love Filipino ube desserts and want to see where the ingredient actually comes from.",
          },
        ],
        faqs: [
          { q: "Is the Pampanga ube farm tour worth it from Manila?", a: "Yes, seeing ube actually grown and harvested gives real context beyond just eating the desserts in Manila." },
        ],
      };

    case "is-zambales-island-hopping-worth-it-manila":
      return {
        title: "Is the Zambales Island Hopping Day Trip Worth It from Manila?",
        description: "An honest look at the Zambales island hopping day trip from Manila, a beach and snorkeling escape distinct from Hundred Islands.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e8838a30cb80991cbe3142dadded316aea86741804bbce7026daeccd083fa569.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Zambales offers a genuinely different stretch of islands and beaches from the more commonly covered Hundred Islands further north, with good snorkeling spots that see fewer crowds, though the long drive each way makes this a full 12-hour day.",
            tourCard: { slug: "from-manila-zambales-island-hopping-day-trip", title: "From Manila: Zambales Island Hopping Day Trip", description: "A day trip to Zambales for island hopping and snorkeling from Manila.", price: "From $533", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e8838a30cb80991cbe3142dadded316aea86741804bbce7026daeccd083fa569.png" },
          },
          {
            title: "Practical Tips",
            content: "It's a genuinely long day with significant drive time each way, so this suits travelers who specifically want to avoid Hundred Islands' bigger crowds.",
          },
        ],
        faqs: [
          { q: "Is the Zambales island hopping day trip worth it from Manila?", a: "Yes, it offers a genuinely different, less crowded stretch of islands than Hundred Islands, worth the long drive for travelers wanting quieter snorkeling spots." },
        ],
      };

    case "is-fort-santiago-tour-worth-it-manila":
      return {
        title: "Is the Fort Santiago Guided Tour Worth It in Manila?",
        description: "An honest look at the guided tour of Fort Santiago, the Spanish-era citadel in Manila's Intramuros district.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e987fec16e9f16ccef2dbce45dc8e5d92e82421b2fb39a59302ff674e674e23e.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Fort Santiago is a genuinely significant Spanish-era citadel where national hero José Rizal was imprisoned before his execution, and a guided visit adds real historical context you'd otherwise miss just walking the grounds.",
            tourCard: { slug: "manila-fort-santiago-guided-tour", title: "Manila: Fort Santiago Guided Tour", description: "A guided tour of Fort Santiago in Manila's Intramuros district.", price: "From $33", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e987fec16e9f16ccef2dbce45dc8e5d92e82421b2fb39a59302ff674e674e23e.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Pair it with a wider Intramuros walking tour since the fort itself is a short visit at just an hour.",
          },
        ],
        faqs: [
          { q: "Is the Fort Santiago tour worth it in Manila?", a: "Yes, a guide adds genuine historical context tied to national hero José Rizal that's easy to miss walking the grounds alone." },
        ],
      };

    case "is-dessert-museum-worth-it-manila":
      return {
        title: "Is the Dessert Museum Worth It in Manila?",
        description: "An honest look at The Dessert Museum, an interactive, Instagram-oriented attraction in Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2dd147b619aa9fb2c4f6a0196b42fb6f133eb380fb55986a935db51a56c842b4.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a genuinely fun, air-conditioned indoor attraction built around colorful, photo-friendly dessert-themed rooms — a good pick specifically for families, kids, and anyone wanting a playful break from Manila's history-heavy sightseeing.",
            tourCard: { slug: "manila-the-dessert-museum-entry-ticket", title: "Manila: The Dessert Museum Entry Ticket", description: "Entry ticket to The Dessert Museum in Manila.", price: "From $33", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2dd147b619aa9fb2c4f6a0196b42fb6f133eb380fb55986a935db51a56c842b4.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "A good midday break during the hottest part of the day, since it's entirely indoors and air-conditioned.",
          },
        ],
        faqs: [
          { q: "Is The Dessert Museum worth it in Manila?", a: "Yes, especially for families and kids wanting a fun, playful break from the city's history-heavy sightseeing." },
        ],
      };

    case "is-manila-bay-night-cruise-worth-it-manila":
      return {
        title: "Is the Manila Bay Night Cruise, Foodie Tour and 3D Theater Worth It?",
        description: "An honest look at the Manila Bay night cruise bundled with a foodie tour and 3D theater experience.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4045813f7a6bd37773badda72dbf40393784940848226f9e06c4cf4a019aec00.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Bundling a sunset bay cruise, food tastings, and a 3D theater experience into one evening booking covers a genuinely varied mix of activities, good value for travelers who want to pack a lot into one night rather than booking each separately.",
            tourCard: { slug: "manila-manila-bay-night-cruise-foodie-tour-3d", title: "Manila: Manila Bay Night Cruise, Foodie Tour & 3D Theater", description: "A combined Manila Bay night cruise, foodie tour, and 3D theater experience.", price: "From $61", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4045813f7a6bd37773badda72dbf40393784940848226f9e06c4cf4a019aec00.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Check the sunset time before booking so the cruise portion lines up with the best light over the bay.",
          },
        ],
        faqs: [
          { q: "Is the Manila Bay night cruise and foodie tour worth it?", a: "Yes, it's a good-value bundle for travelers wanting a varied evening without booking each activity separately." },
        ],
      };

    case "is-tondo-walking-tour-worth-it-manila":
      return {
        title: "Is the Tondo Walking Tour Worth It in Manila?",
        description: "An honest, even-handed look at the Tondo walking tour, visiting one of Manila's oldest and most densely populated districts.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/39f515683a25dcbb317adc21b1d1ccc97372107037e3fe7bee7e7e15588259f4.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Tondo is a genuine, historically significant working-class district, and this tour is framed around local life and untold stories rather than treating poverty as a spectacle — whether it's right for you depends on your comfort with the format and confidence that the specific operator and guide genuinely benefit the community they're walking you through.",
            tourCard: { slug: "tondo-walking-tour-local-life-untold-stories", title: "Tondo Walking Tour: Local Life & Untold Stories", description: "A walking tour of Tondo focused on local life and community stories.", price: "From $65", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/39f515683a25dcbb317adc21b1d1ccc97372107037e3fe7bee7e7e15588259f4.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Ask the operator directly how the tour benefits the community and whether local guides from Tondo itself lead the walk — a genuinely ethical operator should answer this clearly and specifically.",
          },
        ],
        faqs: [
          { q: "Is a community walking tour in Tondo ethical?", a: "It depends on the specific operator — ask directly how the community benefits and whether local guides lead the walk, and expect a clear, specific answer." },
          { q: "Is the Tondo walking tour worth it in Manila?", a: "It can be, for travelers genuinely interested in local life and history rather than treating the district as a spectacle — confirm the operator's community-benefit model first." },
        ],
      };

    case "is-lakbay-museo-worth-it-manila":
      return {
        title: "Is the Lakbay Museo Entry Ticket Worth It in Manila?",
        description: "An honest look at Lakbay Museo, an interactive, walk-through Filipino history museum in Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2dd147b619aa9fb2c4f6a0196b42fb6f133eb380fb55986a935db51a56c842b4.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Lakbay Museo presents Philippine history through immersive, walk-through dioramas rather than static glass cases, worth it specifically for travelers who find traditional museums dry and want a more visual, photo-friendly way to absorb the country's history.",
            tourCard: { slug: "manila-lakbay-museo-entry-ticket", title: "Manila: Lakbay Museo Entry Ticket", description: "Entry ticket to Lakbay Museo, an interactive Filipino history museum in Manila.", price: "From $35", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2dd147b619aa9fb2c4f6a0196b42fb6f133eb380fb55986a935db51a56c842b4.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Budget close to the full allotted time, since each themed room is designed to be walked through slowly and photographed rather than rushed.",
          },
        ],
        faqs: [
          { q: "Is Lakbay Museo worth it in Manila?", a: "Yes, especially for travelers who want a visual, interactive way to learn Philippine history rather than a traditional static museum." },
        ],
      };

    case "is-smokey-mountain-community-tour-worth-it-manila":
      return {
        title: "Is the Smokey Mountain Community Life Tour Worth It in Manila?",
        description: "An honest, even-handed look at the 3-hour community life and Smokey Mountain history tour in Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/39f515683a25dcbb317adc21b1d1ccc97372107037e3fe7bee7e7e15588259f4.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "This tour walks through the history and present-day community life around Smokey Mountain, once Manila's largest garbage dump and now a densely populated residential area, worth it specifically for travelers wanting an honest, non-sanitized picture of the city rather than only its tourist core, provided the operator genuinely benefits the community.",
            tourCard: { slug: "manila-3-hour-community-life-smokey-mountain", title: "Manila: 3-Hour Community Life & Smokey Mountain History Tour", description: "A 3-hour tour covering community life and the history of Smokey Mountain in Manila.", price: "From $64", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/39f515683a25dcbb317adc21b1d1ccc97372107037e3fe7bee7e7e15588259f4.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "As with any community-focused tour, ask the operator directly how proceeds support the area and whether guides are from the community itself before booking.",
          },
        ],
        faqs: [
          { q: "Is a Smokey Mountain community tour ethical?", a: "It depends on the operator — confirm how the tour benefits the community and whether local guides lead it before booking." },
          { q: "Is the Smokey Mountain history tour worth it in Manila?", a: "Yes, for travelers genuinely interested in the city's full history and present-day community life, not as a spectacle." },
        ],
      };

    case "is-manila-wwii-history-walking-tour-worth-it":
      return {
        title: "Is the Manila WWII History Walking Tour Worth It?",
        description: "An honest look at the WWII history walking tour through Manila, covering the Battle of Manila's key sites.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a0befffc860ee824c6c72b80b7d428c579c193bdc94bf0c226670242697625c.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "This walking tour covers the Battle of Manila's key sites within the city itself, a more compact alternative to the day-long Bataan WWII memorial tour, worth it specifically for travelers who want the city-based WWII history without committing to a full-day trip outside Manila.",
            tourCard: { slug: "manila-wwii-history-walking-tour", title: "Manila: WWII History Walking Tour", description: "A guided walking tour covering key WWII and Battle of Manila history sites in the city.", price: "From $78", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a0befffc860ee824c6c72b80b7d428c579c193bdc94bf0c226670242697625c.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "If you want the deeper, full memorial-site experience at Bataan itself, book that separately — this city walking tour is a shorter, complementary introduction.",
          },
        ],
        faqs: [
          { q: "Is the Manila WWII walking tour worth it?", a: "Yes, specifically for travelers wanting a compact, city-based introduction to the Battle of Manila without a full day trip to Bataan." },
        ],
      };

    case "is-manila-oldest-cemetery-tour-worth-it":
      return {
        title: "Is the Manila Oldest Cemetery Walking Tour Worth It?",
        description: "An honest look at the walking tour of Manila's oldest cemetery, known for its elaborate mausoleums and history.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4045813f7a6bd37773badda72dbf40393784940848226f9e06c4cf4a019aec00.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Manila's oldest cemetery is known for elaborate, mansion-like mausoleums built for wealthy families, and this guided tour is worth it specifically for travelers interested in local history and architecture told through an angle most itineraries skip entirely.",
            tourCard: { slug: "manila-oldest-cemetery-walking-tour", title: "Manila: Oldest Cemetery Walking Tour", description: "A guided walking tour of Manila's oldest cemetery and its historic mausoleums.", price: "From $78", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4045813f7a6bd37773badda72dbf40393784940848226f9e06c4cf4a019aec00.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Dress respectfully and keep your voice down, since this remains an active cemetery for local families, not purely a tourist site.",
          },
        ],
        faqs: [
          { q: "Is the Manila cemetery walking tour worth it?", a: "Yes, for travelers interested in local history and architecture told through an unusual, rarely-covered angle." },
        ],
      };

    case "is-mount-pinatubo-hike-worth-it-manila":
      return {
        title: "Is the Mount Pinatubo Day Hike Worth It from Manila?",
        description: "An honest look at the Mount Pinatubo day hike only private tour from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/52f69574b10346e2780670274c09276b4e981294b75bf0dbfd50a69a763d42f4.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Hiking to Mount Pinatubo's striking turquoise crater lake, formed after the 1991 eruption, gives a genuinely dramatic landscape and real physical activity beyond Manila's heritage sites, worth it for travelers wanting a serious day hike with a payoff view.",
            tourCard: { slug: "mtpinatubo-hike-day-hike-only-from-manila-private", title: "Mt.Pinatubo: Hike Day Hike only from MANILA PRIVATE TOUR", description: "A private day hike to Mount Pinatubo's crater lake from Manila.", price: "From $776", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/52f69574b10346e2780670274c09276b4e981294b75bf0dbfd50a69a763d42f4.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear real hiking shoes and sun protection — most of the trek crosses exposed volcanic ash terrain with little shade.",
          },
        ],
        faqs: [
          { q: "Is the Mount Pinatubo hike worth it from Manila?", a: "Yes, for travelers wanting a genuinely dramatic crater lake view and serious physical activity beyond Manila's heritage sites." },
        ],
      };

    case "is-tarlac-wwii-tunnels-worth-it-manila":
      return {
        title: "Is the Tarlac WWII History and Tunnels Tour Worth It from Manila?",
        description: "An honest look at the Tarlac WWII history, tunnels and cultural wonders tour from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/99e2551e4dc7a0a8a1fd219c296144234cab84f6e3e6d12d6469e8d3125b122e.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Tarlac's WWII tunnels and historical sites give a genuinely different regional angle on the war than Bataan or Manila's own memorials, worth it for travelers with real interest in Philippine WWII history who've already covered the more commonly visited sites.",
            tourCard: { slug: "from-manila-tarlac-wwii-history-tunnels-cultural", title: "From Manila: Tarlac WWII History, Tunnels & Cultural Wonders", description: "A tour covering Tarlac's WWII tunnels and cultural sites from Manila.", price: "From $524", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/99e2551e4dc7a0a8a1fd219c296144234cab84f6e3e6d12d6469e8d3125b122e.png" },
          },
          {
            title: "Practical Tips",
            content: "Bring a flashlight or ask your guide for one, since some of the tunnel sections have limited lighting.",
          },
        ],
        faqs: [
          { q: "Is the Tarlac WWII tunnels tour worth it from Manila?", a: "Yes, for travelers with real interest in Philippine WWII history wanting a different regional angle than Bataan or Manila's own sites." },
        ],
      };

    case "is-nueva-ecija-countryside-worth-it-manila":
      return {
        title: "Is the Nueva Ecija Nature and Countryside Day Trip Worth It from Manila?",
        description: "An honest look at the Nueva Ecija nature and countryside day trip from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fe798e2a8d712b14c46f3909923e1c35863475f2668ed420c89d4a6ab1cc0588.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Nueva Ecija's rice-growing countryside gives a genuine rural Philippines experience rarely covered by Manila's standard day-trip circuit, worth it for travelers wanting real agricultural scenery and a slower pace rather than another heritage or beach destination.",
            tourCard: { slug: "from-manila-nueva-ecija-nature-countryside-day", title: "From Manila: Nueva Ecija Nature & Countryside Day Trip", description: "A nature and countryside day trip to Nueva Ecija from Manila.", price: "From $507", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fe798e2a8d712b14c46f3909923e1c35863475f2668ed420c89d4a6ab1cc0588.png" },
          },
          {
            title: "Practical Tips",
            content: "Ask what's included at the specific countryside stops, since the itinerary can vary between operators." }
        ],
        faqs: [
          { q: "Is the Nueva Ecija countryside day trip worth it from Manila?", a: "Yes, for travelers wanting a genuine rural Philippines experience rarely covered by the standard Manila day-trip circuit." }
        ],
      };

    case "is-calatagan-island-hopping-lighthouse-worth-it-manila":
      return {
        title: "Is the Calatagan Island Hopping and Lighthouse Tour Worth It?",
        description: "An honest look at the Calatagan island hopping, snorkeling and lighthouse tour from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f06feae3c81eefc81df337b5ee84dc54f621e92deb8e5f7d0cd2b582b674d3e0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Calatagan's island hopping, snorkeling and a historic lighthouse stop give a fuller day of beach and coastal sightseeing than a simple 'Little Boracay' beach visit alone, worth it for travelers wanting more structure and variety in their Batangas beach day.",
            tourCard: { slug: "calatagan-island-hopping-snorkeling-and-a", title: "Calatagan: Island Hopping, Snorkeling, and a Lighthouse Tour", description: "An island hopping, snorkeling and lighthouse tour in Calatagan from Manila.", price: "From $474", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f06feae3c81eefc81df337b5ee84dc54f621e92deb8e5f7d0cd2b582b674d3e0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring reef-safe sunscreen and your own snorkel gear if you have a preferred fit." }
        ],
        faqs: [
          { q: "Is the Calatagan island hopping and lighthouse tour worth it from Manila?", a: "Yes, for travelers wanting a fuller, more structured day of beach and coastal sightseeing than a simple beach visit alone." }
        ],
      };

    case "is-puning-hot-spring-worth-it-manila":
      return {
        title: "Is the Puning Hot Spring Admission Ticket Worth It from Manila?",
        description: "An honest look at the Puning Hot Spring admission ticket from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/43b6965356dac5602a4fd635f2b4b9a1b443bfd6fa60f4738636d7555b0eb18f.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Puning's natural volcanic hot springs near Mount Pinatubo give a genuinely relaxing soak fed by real geothermal water, worth it for travelers wanting a wellness stop distinct from Manila's city sightseeing and heritage circuit.",
            tourCard: { slug: "puning-hot-spring-hot-spring-admission-ticket", title: "Puning Hot Spring: Hot Spring Admission Ticket", description: "An admission ticket to the Puning volcanic hot springs.", price: "From $653", duration: "6 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/43b6965356dac5602a4fd635f2b4b9a1b443bfd6fa60f4738636d7555b0eb18f.png" },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit and towel, and check whether the volcanic mud-bath add-on interests you, since it's often offered alongside the springs." }
        ],
        faqs: [
          { q: "Is the Puning Hot Spring admission worth it from Manila?", a: "Yes, for travelers wanting a genuinely relaxing geothermal soak distinct from Manila's city sightseeing and heritage circuit." }
        ],
      };

    case "is-subic-golf-worth-it-manila":
      return {
        title: "Is the Subic Day Golf Entry Worth It from Manila?",
        description: "An honest look at the Subic day golf entry from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4d26195f7ca14cfbbd54b8762d128f99f379266dc0acf753ad5e7fe8eccda6a8.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Subic's golf courses give genuine course access in a scenic former naval base setting, worth it for golfers wanting to play a round outside Manila rather than another sightseeing day.",
            tourCard: { slug: "subic-day-golf-entry", title: "Subic: Day Golf Entry", description: "A day golf entry pass to courses in Subic from Manila.", price: "From $690", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4d26195f7ca14cfbbd54b8762d128f99f379266dc0acf753ad5e7fe8eccda6a8.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Confirm whether clubs and a caddy are included in the entry fee, since policies vary between Subic's different courses." }
        ],
        faqs: [
          { q: "Is the Subic day golf entry worth it from Manila?", a: "Yes, for golfers wanting genuine course access in a scenic setting, rather than another sightseeing day in Manila." }
        ],
      };

    case "is-pampanga-cessna-scenic-flight-worth-it-manila":
      return {
        title: "Is the Pampanga Cessna Scenic Flight Worth It from Manila?",
        description: "An honest look at the Pampanga Cessna scenic flight from Manila or Subic.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5f69562cdb81d5cfee5597ae151c83d2359dfae0499d911ccaef4b3e6584ba6a.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A scenic flight over Pampanga in a small Cessna plane gives a genuinely exceptional aerial view of the region's landscape, including Mount Pinatubo, that no ground tour can match, worth it for travelers wanting a memorable splurge.",
            tourCard: { slug: "from-manilasubic-pampanga-cessna-scenic-flight", title: "From Manila/Subic: Pampanga Cessna Scenic Flight Plane", description: "A scenic Cessna flight over Pampanga from Manila or Subic.", price: "From $636", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5f69562cdb81d5cfee5597ae151c83d2359dfae0499d911ccaef4b3e6584ba6a.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book morning flights when possible, since visibility and air conditions are typically better before afternoon heat builds." }
        ],
        faqs: [
          { q: "Is the Pampanga Cessna scenic flight worth it from Manila?", a: "Yes, for travelers wanting a genuinely exceptional aerial view of the region, including Mount Pinatubo, that no ground tour can offer." }
        ],
      };

    case "is-inflatable-island-water-park-worth-it-manila":
      return {
        title: "Is the Inflatable Island Water Park Worth It from Manila?",
        description: "An honest look at the Inflatable Island water park with roundtrip transfers from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/08b69e0f5d95118ce5b4499833574dc6e228a80b7919f20fe14ab7664054bc44.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "A massive floating inflatable obstacle course gives genuine active, family-friendly fun distinct from Manila's heritage and museum circuit, worth it for families and groups wanting a full day of water-based activity.",
            tourCard: { slug: "inflatable-island-water-park-roundtrip-transfers", title: "Inflatable Island Water Park Roundtrip Transfers from Manila", description: "A day at the Inflatable Island water park with roundtrip transfers from Manila.", price: "From $647", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/08b69e0f5d95118ce5b4499833574dc6e228a80b7919f20fe14ab7664054bc44.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a secure dry bag for valuables, since the inflatable course involves genuine splashing and falls into the water." }
        ],
        faqs: [
          { q: "Is the Inflatable Island water park worth it from Manila?", a: "Yes, for families and groups wanting genuine active, water-based fun distinct from Manila's heritage and museum circuit." }
        ],
      };

    case "is-pampanga-roots-recipes-worth-it-manila":
      return {
        title: "Is the Pampanga Roots & Recipes Tour Worth It from Manila?",
        description: "An honest look at the Pampanga Roots and Recipes tour, a culinary deep-dive into the Philippines' culinary capital.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/23719ff49d2440d4a6cae7b47f83643c67a5bf240bf6919fdaade2ad8a0f314c.png",
        sections: [
          { title: "The Short Answer", content: "Pampanga is genuinely regarded as the culinary capital of the Philippines, and this tour gives real access to its food heritage and recipes, worth it for food-focused travelers wanting depth beyond Manila's own restaurant scene.", tourCard: { slug: "from-manila-pampanga-roots-recipes-tour", title: "From Manila: Pampanga Roots & Recipes Tour", description: "A culinary tour of Pampanga's food heritage and recipes from Manila.", price: "From $1089", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/23719ff49d2440d4a6cae7b47f83643c67a5bf240bf6919fdaade2ad8a0f314c.png" } },
          { title: "Practical Tips", content: "Come hungry — genuine Kapampangan food culture means multiple tastings throughout the day, not a single meal." },
        ],
        faqs: [
          { q: "Is the Pampanga Roots & Recipes tour worth it from Manila?", a: "Yes, for food-focused travelers wanting genuine depth into the Philippines' culinary capital, beyond Manila's own restaurant scene." },
        ],
      };

    case "is-rizal-pilgrimage-worth-it-manila":
      return {
        title: "Is the Rizal Pilgrimage and Historic Churches Day Trip Worth It from Manila?",
        description: "An honest look at the Rizal Pilgrimage day trip, tracing sites connected to the Philippines' national hero.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/818fc101c8f4f3859a4cb54e3efaba5506f9be4e593ba9f8b766aa8c64352d13.png",
        sections: [
          { title: "The Short Answer", content: "Tracing sites connected to José Rizal and visiting historic churches gives genuine insight into Philippine national history, worth it for travelers wanting depth on Rizal's legacy rather than a single museum stop.", tourCard: { slug: "from-manila-rizal-pilgrimage-historic-churches", title: "From Manila: Rizal Pilgrimage & Historic Churches Day Trip", description: "A day trip tracing sites connected to José Rizal and historic churches from Manila.", price: "From $302", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/818fc101c8f4f3859a4cb54e3efaba5506f9be4e593ba9f8b766aa8c64352d13.png" } },
          { title: "Practical Tips", content: "Read up on Rizal's biography beforehand — the sites genuinely mean more with that historical context in mind." },
        ],
        faqs: [
          { q: "Is the Rizal Pilgrimage and historic churches day trip worth it from Manila?", a: "Yes, for travelers wanting genuine depth on José Rizal's legacy and national history, beyond a single museum visit." },
        ],
      };

    case "is-tanay-farming-archery-worth-it-manila":
      return {
        title: "Is the Private Tanay Mountain Farming and Archery Trip Worth It from Manila?",
        description: "An honest look at the Tanay mountain farming and archery trip, combining rural agriculture with an active sport.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7eeb40b1518a2595325d23ce1dfb3b7947492bf53c1bfa852ea84a2796b26d6f.png",
        sections: [
          { title: "The Short Answer", content: "Combining genuine hands-on mountain farming with archery gives a mix of rural agriculture and active sport that's a real change from Manila's Taal Volcano and Tagaytay circuit, worth it for travelers wanting hands-on variety.", tourCard: { slug: "from-manila-private-tanay-mountain-farming", title: "From Manila: Private Tanay Mountain Farming & Archery Trip", description: "A private trip combining mountain farming and archery in Tanay from Manila.", price: "From $332", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7eeb40b1518a2595325d23ce1dfb3b7947492bf53c1bfa852ea84a2796b26d6f.png" } },
          { title: "Practical Tips", content: "Wear clothes you don't mind getting dirty — genuine farming activity involves real soil and physical work." },
        ],
        faqs: [
          { q: "Is the Tanay mountain farming and archery trip worth it from Manila?", a: "Yes, for travelers wanting a genuine hands-on mix of rural agriculture and active sport, a real change from the usual Taal Volcano circuit." },
        ],
      };

    case "is-angeles-city-heritage-worth-it-manila":
      return {
        title: "Is the Angeles City Heritage, Culture and Food Tour Worth It from Manila?",
        description: "An honest look at the Angeles City heritage, culture, and food tour from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d518a96c58bd0d95e15022fec7d8609e416604afa923e9153fc0d28fd60e6a69.png",
        sections: [
          { title: "The Short Answer", content: "Angeles City's heritage sites, local culture, and food scene give a genuinely different side of the region than Manila's own Intramuros circuit, worth it for travelers wanting to explore beyond the capital's usual historic district.", tourCard: { slug: "from-manila-angeles-city-heritage-culture-food", title: "From Manila: Angeles City Heritage, Culture & Food Tour", description: "A heritage, culture, and food tour of Angeles City from Manila.", price: "From $296", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d518a96c58bd0d95e15022fec7d8609e416604afa923e9153fc0d28fd60e6a69.png" } },
          { title: "Practical Tips", content: "Go in hungry and curious — the food scene here is a genuine highlight alongside the heritage sites." },
        ],
        faqs: [
          { q: "Is the Angeles City heritage, culture and food tour worth it from Manila?", a: "Yes, for travelers wanting a genuinely different side of the region beyond Manila's own Intramuros heritage circuit." },
        ],
      };

    case "is-hulugan-pagsanjan-falls-worth-it-manila":
      return {
        title: "Is the Hulugan Falls and Pagsanjan Falls Waterfall Adventure Worth It from Manila?",
        description: "An honest look at the combined Hulugan Falls and Pagsanjan Falls waterfall adventure from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/251f11cb53903c84ea5c2149952270a2ecf7199dc730d1f2f3c9f56790115f6a.png",
        sections: [
          { title: "The Short Answer", content: "Combining two genuinely distinct waterfalls — Hulugan's impressive drop and Pagsanjan's famous boatman-paddled canoe ride — gives a fuller waterfall adventure day than visiting just one, worth it for travelers wanting maximum scenic payoff.", tourCard: { slug: "manila-hulugan-falls-pagsanjan-falls-waterfall", title: "Manila: Hulugan Falls & Pagsanjan Falls Waterfall Adventure", description: "A combined waterfall adventure visiting Hulugan Falls and Pagsanjan Falls from Manila.", price: "From $378", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/251f11cb53903c84ea5c2149952270a2ecf7199dc730d1f2f3c9f56790115f6a.png" } },
          { title: "Practical Tips", content: "Pack a change of clothes — you'll genuinely get wet at both waterfall stops, especially during the canoe ride." },
        ],
        faqs: [
          { q: "Is the Hulugan Falls and Pagsanjan Falls waterfall adventure worth it from Manila?", a: "Yes, for travelers wanting a fuller waterfall day combining two genuinely distinct falls rather than visiting just one." },
        ],
      };

    case "is-las-casas-filipinas-worth-it-cebu":
      return {
        title: "Is Las Casas Filipinas Heritage Village Worth It near Cebu?",
        description: "An honest look at Las Casas Filipinas de Acuzar, a heritage village of restored and relocated Spanish-colonial-era buildings.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6c67cbfbece07d116c5a2881a15d3458d9594a4185430f0e71413ff17a09d136.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Las Casas gathers restored and relocated Spanish-colonial-era buildings from across the Philippines into one walkable heritage village, giving a genuinely different, more immersive sense of period architecture than a single historic site alone.",
            tourCard: { slug: "las-casas-filipinas-heritage-village-daypass", title: "Las Casas Filipinas Heritage Village Daypass", description: "A daypass to Las Casas Filipinas, a heritage village of restored Spanish-colonial buildings.", price: "From $119", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6c67cbfbece07d116c5a2881a15d3458d9594a4185430f0e71413ff17a09d136.png" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable walking shoes — the village is genuinely large, with multiple building clusters spread across the grounds.",
          },
        ],
        faqs: [
          { q: "Is Las Casas Filipinas worth it?", a: "Yes, gathering restored colonial-era buildings into one walkable village gives a genuinely immersive sense of period architecture." },
        ],
      };

    case "is-cebu-safari-park-worth-it-cebu":
      return {
        title: "Is Cebu Safari and Adventure Park Worth It?",
        description: "An honest look at Cebu Safari and Adventure Park, a wildlife park with both animal encounters and adventure activities.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d36ddb8b3a32841c1af9a72e724962d7db1533b91e25ed25386cbfe37d285a85.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining wildlife encounters with adventure activities in one park makes this a solid family day, a genuine break from Cebu's heavily water-based island-hopping and canyoneering circuit.",
            tourCard: { slug: "cebu-safari-and-adventure-park-entry-with", title: "Cebu Safari and Adventure Park Entry", description: "An entry ticket to Cebu Safari and Adventure Park, with transfer included.", price: "From $179", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d36ddb8b3a32841c1af9a72e724962d7db1533b91e25ed25386cbfe37d285a85.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick specifically for families wanting a land-based day away from the usual water activities Cebu is known for.",
          },
        ],
        faqs: [
          { q: "Is Cebu Safari and Adventure Park worth it?", a: "Yes, it's a solid family day that's a genuine break from Cebu's usual water-based island-hopping and canyoneering." },
        ],
      };

    case "is-padi-certification-worth-it-cebu":
      return {
        title: "Is the PADI Open Water Certification Course Worth It in Cebu?",
        description: "An honest look at taking a PADI Open Water scuba certification course in Cebu, a genuine investment for travelers who want to keep diving long-term.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3ec51d3849555dc4ec73d2e0068a63c7427c701cb9a7d57606a854ff88982ca5.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Cebu's clear waters and established dive infrastructure make it a genuinely good place to earn a real PADI Open Water certification, a worthwhile 2-day investment for travelers who plan to keep diving at other destinations afterward, not just a single discover-dive outing.",
            tourCard: { slug: "cebu-padi-open-water-certification-course", title: "Cebu PADI Open Water Certification Course", description: "A 2-day PADI Open Water scuba diving certification course in Cebu.", price: "From $442", duration: "2 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3ec51d3849555dc4ec73d2e0068a63c7427c701cb9a7d57606a854ff88982ca5.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuine certification course, not a casual dive — expect classroom sessions and skill tests alongside the actual diving.",
          },
        ],
        faqs: [
          { q: "Is the PADI Open Water certification worth it in Cebu?", a: "Yes, for travelers who plan to keep diving afterward, Cebu's clear waters and dive infrastructure make it a genuinely good place to certify." },
        ],
      };

    case "is-catch-cook-eat-worth-it-cebu":
      return {
        title: "Is the Catch, Cook & Eat Experience with Local Fishermen Worth It in Cebu?",
        description: "An honest look at joining local fishermen to catch your own seafood, then cook and eat it, in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4af22c39231c14c22ecfda45cf36dc78b211077f4ea026df9be43846a5c7ad59.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Catching your own seafood alongside real local fishermen before cooking and eating it gives genuinely hands-on insight into coastal life that a standard seafood restaurant meal simply can't offer, and the freshness is hard to beat.",
            tourCard: { slug: "cebu-catch-cook-eat-with-local-fishermen", title: "Cebu Catch, Cook & Eat with Local Fishermen", description: "A hands-on experience catching, cooking, and eating seafood with local fishermen in Cebu.", price: "From $227", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4af22c39231c14c22ecfda45cf36dc78b211077f4ea026df9be43846a5c7ad59.png" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuine full-day experience, not a quick activity, so plan your other sightseeing around it accordingly.",
          },
        ],
        faqs: [
          { q: "Is the catch, cook and eat experience worth it in Cebu?", a: "Yes, it gives genuinely hands-on insight into coastal life and the freshest seafood you'll find, beyond a standard restaurant meal." },
        ],
      };

    case "is-osmena-casino-peak-tour-worth-it-cebu":
      return {
        title: "Is the Osmeña Peak, Casino Peak and Cambais Falls Scenic Tour Worth It in Cebu?",
        description: "An honest look at the Osmeña Peak, Casino Peak, and Cambais Falls scenic tour in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/241abf464412f9aad620af259d262211cb69298b8b298539295c1c6481f0b32b.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Osmeña Peak is Cebu's highest point, with genuinely striking jagged rock formations and panoramic views, and combining it with Casino Peak and Cambais Falls in one tour covers Cebu's rugged highland scenery most beach-and-island itineraries skip entirely.",
            tourCard: { slug: "cebu-osmena-peak-casino-peak-cambais-falls-scenic", title: "Cebu: Osmeña Peak, Casino Peak & Cambais Falls Scenic Tour", description: "A scenic tour of Osmeña Peak, Casino Peak, and Cambais Falls in Cebu.", price: "From $39", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/241abf464412f9aad620af259d262211cb69298b8b298539295c1c6481f0b32b.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Wear proper footwear for the peak hikes — this is genuine highland terrain, not a paved viewpoint.",
          },
        ],
        faqs: [
          { q: "Is the Osmeña Peak and Casino Peak tour worth it in Cebu?", a: "Yes, for genuinely striking highland scenery most beach-and-island itineraries skip entirely." },
        ],
      };

    case "is-heritage-local-market-tour-worth-it-cebu":
      return {
        title: "Is the Cebu Heritage Interpretation and Local Market Adventure Worth It?",
        description: "An honest look at the Cebu heritage interpretation and local market adventure tour.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd2e26655d15e39128b1cde1f66a1ea8dcef6a2220f2085f008f252b5a44283e.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing historical interpretation of Cebu City's colonial-era landmarks with a genuine working local market visit gives context most sightseeing-only heritage tours skip, showing how the city's history connects to everyday life today.",
            tourCard: { slug: "cebu-heritage-interpretation-local-market", title: "Cebu Heritage Interpretation & Local Market Adventure", description: "A guided tour combining heritage interpretation with a local market visit in Cebu.", price: "From $39", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd2e26655d15e39128b1cde1f66a1ea8dcef6a2220f2085f008f252b5a44283e.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Bring cash for the market stop — it's a genuine working market, not a curated tourist stall setup.",
          },
        ],
        faqs: [
          { q: "Is the heritage and local market tour worth it in Cebu?", a: "Yes, for connecting the city's colonial-era history to genuine everyday local market life, beyond a sightseeing-only tour." },
        ],
      };

    case "is-carbon-market-jeepney-tour-worth-it-cebu":
      return {
        title: "Is the Carbon Market, Food and Jeepney Ride Tour Worth It in Cebu?",
        description: "An honest look at the Carbon Market food tour with a jeepney ride and bar stop in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/57342259a49334936371bd8e746489157205b728187e6e2ead2aafceb3ba17ab.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Carbon Market is Cebu's oldest and largest public market, and riding there by jeepney, the Philippines' iconic (and genuinely chaotic) public transport, gives a far more authentic local experience than a taxi ride to a curated food stop.",
            tourCard: { slug: "cebu-carbon-market-food-jeepney-ride-bar", title: "Cebu: Carbon Market Food + Jeepney ride + Bar", description: "A food tour of Carbon Market with a jeepney ride and bar stop.", price: "From $50", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/57342259a49334936371bd8e746489157205b728187e6e2ead2aafceb3ba17ab.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Come with an appetite — Carbon Market has a genuine range of street food, so pace yourself across the stops.",
          },
        ],
        faqs: [
          { q: "Is the Carbon Market and jeepney ride tour worth it in Cebu?", a: "Yes, the jeepney ride itself is a genuinely authentic slice of Filipino life, not just a transport detail." },
        ],
      };

    case "is-pub-crawl-worth-it-cebu":
      return {
        title: "Is the Cebu Sip and Stroll Pub Crawl Worth It?",
        description: "An honest look at the Cebu Sip & Stroll nightlife pub crawl.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0cc49d279ecbd9bdb2dd6c2ee808b0a3212a056f0d6c93abd9fc983f13a8e559.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A guided pub crawl takes the guesswork out of finding Cebu's best bars and nightlife spots, with a local host moving the group between venues — genuinely useful for solo travelers and groups who don't want to spend an evening bar-hopping blind.",
            tourCard: { slug: "pub-crawl-cebu-sip-stroll-a-nightlife-adventure", title: "Pub Crawl; Cebu Sip & Stroll: A Nightlife Adventure", description: "A guided pub crawl through Cebu's nightlife scene.", price: "From $54", duration: "6 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0cc49d279ecbd9bdb2dd6c2ee808b0a3212a056f0d6c93abd9fc983f13a8e559.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick specifically for solo travelers and groups who want a safer, social way to see the city's nightlife rather than bar-hopping alone.",
          },
        ],
        faqs: [
          { q: "Is the Cebu pub crawl worth it?", a: "Yes, especially for solo travelers and groups wanting a safer, social way to see the city's nightlife without bar-hopping alone." },
        ],
      };

    case "best-tours-in-manila":
      return {
        title: "Best Tours in Manila — 2026, Honestly Compared",
        seoTitle: "Best Tours in Manila 2026: Top-Rated Picks by Category",
        description: "The best Manila tours for 2026, picked by category — Intramuros walking tour, Tagaytay & Taal Volcano, Baguio's cool mountain air and a cultural dinner show — with real prices and an honest note on how we chose them.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1490d2f837b6f5c75e163d7d1620c70c3314abc89b90bc3ac2ac0916e9a31b97.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Start with **Intramuros** — Manila's walled Spanish colonial old city, and the single most efficient way to get the city's history in a few hours on foot.\n\nBelow is our honest, by-category breakdown — real tours, real prices, no inflated ratings.",
            tourCard: { slug: "viva-old-manila-intramuros-walking-tour", title: "Viva Old Manila! Intramuros Walking Tour", description: "Manila's walled Spanish colonial old city, explained on foot.", price: "From $33", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1490d2f837b6f5c75e163d7d1620c70c3314abc89b90bc3ac2ac0916e9a31b97.jpg" },
          },
          {
            title: "Best Easy Escape: Tagaytay & Taal Volcano",
            content: "**Tagaytay** sits on a ridge with sweeping views of Taal, an active volcano sitting inside its own lake — the easiest, most scenic half-day escape from Manila's heat without needing an overnight trip.",
            tourCard: { slug: "manila-private-tour-tagaytay-highlands-and-taal", title: "Manila: Private Tour! Tagaytay Highlands and Taal Volcano", description: "Ridgeline volcano views, a half-day from the city.", price: "From $126", duration: "7 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eae3fbce18e94579aa0917b1750405937c1bcc5cec7b9f49e7a5a2a2e421b287.jpg" },
          },
          {
            title: "Best for Cooler Air: Baguio",
            content: "Known as the Philippines' summer capital for its genuinely cool mountain climate, **Baguio** is the real change of pace from Manila's tropical heat — this private tour with an accredited guide covers the city's history properly in one day.",
            tourCard: { slug: "baguio-history-culture-private-tour-accredited", title: "Baguio: History & Culture Private Tour, Accredited Tour Guide", description: "Cool mountain air and a proper history tour, in one day from Manila.", price: "From $184", duration: "9 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d7eed53c752e36108f6865324dd01cbf1c901c563fd009ef6175e003d560ca3b.jpg" },
          },
          {
            title: "Best Evening Experience: Cultural Dinner Show",
            content: "A **private dinner paired with a cultural show and city tour** is the right way to close a day in Manila — folk dance and food in one evening, rather than splitting them across two separate bookings.",
            tourCard: { slug: "manila-private-dinner-with-cultural-show-and-city", title: "Manila: Private Dinner with Cultural Show and City Tour", description: "Filipino folk dance and dinner, with a city tour built in.", price: "From $126", duration: "6 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2a0d52c6f71bbb62453a3d039cde3af41a3f0b7ccd62d110082777f78b33778b.jpg" },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Manila tours](/philippines/manila)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Manila?", a: "An Intramuros walking tour is the most efficient way to get the city's history in a few hours. For a half-day escape, Tagaytay and Taal Volcano is the easiest scenic option." },
          { q: "Should I visit Baguio or Tagaytay from Manila?", a: "Tagaytay for an easy half-day; Baguio if you want a full day specifically for cooler mountain air and a deeper history tour." },
          { q: "What is the best evening activity in Manila?", a: "A private dinner with a Filipino cultural dance show and city tour, combining food and folk performance in one evening." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Manila?", "acceptedAnswer": { "@type": "Answer", "text": "An Intramuros walking tour for history, or Tagaytay and Taal Volcano for an easy scenic half-day escape." } },
                { "@type": "Question", "name": "Should I visit Baguio or Tagaytay from Manila?", "acceptedAnswer": { "@type": "Answer", "text": "Tagaytay for an easy half-day; Baguio for a full day of cooler mountain air." } }
              ]
            }
          ]
        },
      };

    case "best-oslob-whale-shark-tour-cebu":
      return {
        title: "Which Is the Best Oslob Whale Shark Tour in Cebu?",
        seoTitle: "Best Oslob Whale Shark Tour Cebu 2026: 4 Real Options",
        description: "Budget standalone watching, a priority-line upgrade, a canyoneering combo, or a Sumilon Island day: an honest comparison of Oslob whale shark tours from Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2b261bd6a953a7a10df09c7306176b5c5f0ad9226a690b3b1f6bdfbd3927059b.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Oslob whale shark tour is a standalone watching trip, since the whale shark encounter itself is identical across every operator, booked through the same cooperative that manages the site. With dozens of near-identical combo listings, the real decision is whether you want the encounter alone or paired with another Cebu activity in the same long day.",
            tourCard: { slug: "cebu-oslob-whale-shark-watching", title: "Cebu Oslob: Whale Shark Watching", description: "A standalone Oslob whale shark watching trip from Cebu.", price: "From $76", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2b261bd6a953a7a10df09c7306176b5c5f0ad9226a690b3b1f6bdfbd3927059b.jpg" },
          },
          {
            title: "If you want to skip the queue",
            content: "A priority-line version gets you into the water faster than the standard shared queue, worth it for travelers who've heard about the long waits during peak hours and want to minimize time standing around rather than swimming.",
            tourCard: { slug: "cebu-oslob-whaleshark-experience-with-priority", title: "Cebu: Oslob Whaleshark Experience with Priority Line", description: "An Oslob whale shark tour with priority queue access.", price: "From $151", duration: "14 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2f2748fb7b730ff41246d2426a11a6cb9e85d95d491860eb464391cc0a9ae896.png" },
          },
          {
            title: "If you want adventure added",
            content: "Pairing the whale shark swim with Kawasan Falls canyoneering turns a wildlife morning into a full day of water-based adventure, worth it for travelers who want both the calm swim and the adrenaline of cliff jumps and rock slides in one booking.",
            tourCard: { slug: "cebu-oslob-whale-shark-experience-kawasan", title: "Cebu: Oslob Whale Shark Experience & Kawasan Canyoneering", description: "A combo day pairing the Oslob whale shark swim with Kawasan Falls canyoneering.", price: "From $160", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1483b6fef4dceaedd286369126d81240915db36947de51759aeddbc86427c4c0.jpeg" },
          },
          {
            title: "If you want an island beach day added",
            content: "This version follows the whale shark swim with a day on Sumilon Island, a sandbar beach a short boat ride from Oslob, worth it for travelers who want to end the morning's wildlife encounter with a relaxed beach afternoon rather than heading straight back.",
            tourCard: { slug: "cebu-oslob-whale-shark-swim-and-sumilon-island", title: "Cebu: Oslob Whale Shark Swim and Sumilon Island Day Tour", description: "A day combining the Oslob whale shark swim with Sumilon Island.", price: "From $113", duration: "11 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6146154a3827e033.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "The feeding practice that makes whale shark sightings near-guaranteed at Oslob is genuinely debated among marine biologists and travelers; research your specific operator's approach beforehand if animal welfare is a priority for you. Arrive as early as possible regardless of which tour you book, since the water gets genuinely crowded with swimmers and boats by mid-morning."
          }
        ],
        faqs: [
          { q: "What is the best Oslob whale shark tour in Cebu?", a: "A standalone watching trip suits most visitors, since the encounter itself is identical across operators; add canyoneering or an island day if you want more activity in the same trip." },
          { q: "Is whale shark feeding at Oslob ethical?", a: "It's genuinely debated. The feeding practice is what makes sightings near-guaranteed, but some travelers and marine biologists raise welfare concerns, so it's worth researching your operator's specific approach." },
          { q: "What time should I book an Oslob whale shark tour?", a: "As early as possible. The site gets genuinely crowded with swimmers and boats by mid-morning, and an early slot gives calmer water and a less rushed encounter." }
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "What is the best Oslob whale shark tour in Cebu?", "acceptedAnswer": { "@type": "Answer", "text": "A standalone watching trip suits most visitors, since the encounter itself is identical across operators." } },
          { "@type": "Question", "name": "Is whale shark feeding at Oslob ethical?", "acceptedAnswer": { "@type": "Answer", "text": "It's genuinely debated; research your operator's specific approach if animal welfare matters to you." } }
        ] },
      };

    case "best-kawasan-falls-canyoneering-tour-cebu":
      return {
        title: "Which Is the Best Kawasan Falls Canyoneering Tour in Cebu?",
        seoTitle: "Best Kawasan Falls Canyoneering Tour Cebu 2026: 4 Real Options",
        description: "Standard half-day with lunch, a zipline add-on, a Moalboal sardine run combo, or the full-course route from pickup: an honest comparison of Kawasan Falls canyoneering tours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cd8e3140114f49fa86e699f37cb201537ea8fc6fa906e1e35965e406cec2c41e.png",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Kawasan Falls canyoneering tour is a standard half-day trip with lunch included, since the core route, cliff jumps, rock slides, and a swim at the main falls, is the same across nearly every operator. With over 30 similar listings, the real decision is whether you want a zipline added, another activity bundled in, or the full extended course rather than the standard route.",
            tourCard: { slug: "cebu-half-day-kawasan-falls-canyoneering", title: "Cebu: Half-Day Kawasan Falls Canyoneering & Exclusive Lunch", description: "The standard half-day canyoneering route down to Kawasan Falls with lunch.", price: "From $78", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cd8e3140114f49fa86e699f37cb201537ea8fc6fa906e1e35965e406cec2c41e.png" },
          },
          {
            title: "If you want more adrenaline",
            content: "Adding ziplining to the canyoneering route gives a second kind of adrenaline activity in the same trip, worth it for travelers who want to fly across the canyon as well as jump and slide through it.",
            tourCard: { slug: "cebu-kawasan-canyoneering-with-ziplining-adventure", title: "Cebu: Kawasan Canyoneering with Ziplining Adventure", description: "Kawasan Falls canyoneering combined with ziplining.", price: "From $84", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/23e9301f6dbcb58036f6b45d94996ebf12c7cc556aff658ba28f30fe7cd92de3.jpeg" },
          },
          {
            title: "If you want it paired with the sardine run",
            content: "This version pairs canyoneering with the Moalboal sardine run snorkel, worth it for travelers who want to combine the canyon's adrenaline with a calmer underwater wildlife encounter in the same day.",
            tourCard: { slug: "cebu-moalboal-sardines-run-kawasan-falls", title: "Cebu: Moalboal Sardines Run & Kawasan Falls Canyoneering", description: "Kawasan Falls canyoneering combined with the Moalboal sardine run.", price: "From $87", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e334442023807ef424306850c45e3c1871119729fc8c6fd950d41467f9e7ce5b.png" },
          },
          {
            title: "If you want the full extended course",
            content: "A full-course version with hotel pickup covers more of the canyon's jumps and slides over a longer day, worth it for travelers who've done canyoneering before and want the complete route rather than the standard shortened version most tours run.",
            tourCard: { slug: "cebu-pick-up-full-course-kawasan-canyoneering", title: "Cebu Pick-up: Full Course Kawasan Canyoneering with Lunch", description: "The full extended canyoneering course at Kawasan Falls with hotel pickup.", price: "From $212", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/724c61d12c6c236918224e6fd399246aeb94ad8fa01849ee2a75236ac31a5cea.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Canyoneering involves genuine cliff jumps of varying heights, so tell your guide upfront if you're not comfortable with the tallest ones, there's almost always an easier route down. Wear quick-dry clothes and proper water shoes, not sandals, since the rocks are slippery and your shoes need to stay on through the jumps and swims."
          }
        ],
        faqs: [
          { q: "What is the best Kawasan Falls canyoneering tour in Cebu?", a: "A standard half-day tour with lunch suits most visitors, since the core canyoneering route is the same across operators; add a zipline or the sardine run for more variety." },
          { q: "Is Kawasan Falls canyoneering safe for beginners?", a: "Yes, guides lead every jump and can point out easier alternatives to the tallest cliffs for less confident participants." },
          { q: "What should I wear for Kawasan Falls canyoneering?", a: "Quick-dry clothes and proper water shoes rather than sandals, since the rocks are slippery and shoes need to stay secure through jumps and swims." }
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "What is the best Kawasan Falls canyoneering tour in Cebu?", "acceptedAnswer": { "@type": "Answer", "text": "A standard half-day tour with lunch suits most visitors." } },
          { "@type": "Question", "name": "Is Kawasan Falls canyoneering safe for beginners?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, guides lead every jump and can point out easier alternatives." } }
        ] },
      };

    case "best-moalboal-sardine-run-tour-cebu":
      return {
        title: "Which Is the Best Moalboal Sardine Run Tour in Cebu?",
        seoTitle: "Best Moalboal Sardine Run Tour Cebu 2026: 4 Real Options",
        description: "Budget quick snorkel, a small-group full-day trip, a Pescador Island combo, or a scuba diving upgrade: an honest comparison of Moalboal sardine run tours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/47cf151b7e97928abc5310e98ae986197d90c1011765452938401009ed588867.png",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Moalboal sardine run tour is a budget-friendly snorkel trip, since swimming through the massive sardine shoal just offshore is the core experience regardless of which operator you book, and a quick dedicated session covers it without a full-day commitment.",
            tourCard: { slug: "moalboal-cebu-snorkel-tour-sardines-run-turtle", title: "Moalboal Cebu: Snorkel Tour - Sardines Run & Turtle Watching", description: "A quick, budget-friendly snorkel tour of the Moalboal sardine run with turtle watching.", price: "From $30", duration: "45 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/47cf151b7e97928abc5310e98ae986197d90c1011765452938401009ed588867.png" },
          },
          {
            title: "If you want it in a smaller group",
            content: "A small-group version spreads the sardine run over a full day with fewer people sharing the boat, worth it for travelers who'd rather not snorkel alongside a large crowd in the water.",
            tourCard: { slug: "moalboal-badian-small-group-sardine-run", title: "Moalboal & Badian: Small-Group Sardine Run Snorkeling Tour", description: "A small-group, full-day sardine run snorkeling tour.", price: "From $130", duration: "14 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3e339ca6d976458f444e3dea817d1c69f7edf3643284c468dc3538c123a565df.png" },
          },
          {
            title: "If you want more snorkeling spots added",
            content: "Pairing the sardine run with Pescador Island, known for its coral wall and marine life, and a stop at Mantayupan Falls, worth it for travelers who want multiple distinct snorkeling and sightseeing spots in one day rather than just the sardine shoal.",
            tourCard: { slug: "cebu-pescador-island-sardine-run-mantayupan-falls", title: "Cebu: Pescador Island, Sardine Run & Mantayupan Falls", description: "A day combining Pescador Island, the sardine run, and Mantayupan Falls.", price: "From $97", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a6306bdcf4e4201edb1eee46d1bade53f6c7be4b76138a61bb662fd0fc558be5.png" },
          },
          {
            title: "If you want to dive rather than snorkel",
            content: "A scuba diving version lets certified divers get closer to the sardine shoal and Pescador Island's coral wall than snorkeling allows, worth it for travelers with diving experience who want a deeper, more immersive encounter.",
            tourCard: { slug: "cebu-moalboal-scuba-diving-sardines-run-pescador", title: "Cebu: Moalboal Scuba Diving, Sardines Run & Pescador Snorkel", description: "A scuba diving tour of the sardine run and Pescador Island.", price: "From $259", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2c79efd74626b51b0b930ddebb991094b0ecfe753eced67e4f2996403a29dd8.jpg" },
          },
          {
            title: "Practical Tips",
            content: "The sardine shoal's exact location just offshore can shift slightly day to day, so a boat and guide genuinely help rather than snorkeling out from the beach alone. Pair this with a turtle sighting where possible, since turtles often feed in the same area and most tours build in a chance to see them alongside the sardines."
          }
        ],
        faqs: [
          { q: "What is the best Moalboal sardine run tour in Cebu?", a: "A budget snorkel tour suits most visitors for a quick, affordable encounter; go small-group or add Pescador Island for a fuller day." },
          { q: "Do I need to dive to see the Moalboal sardine run?", a: "No, the sardine shoal swims close enough to the surface that snorkeling is the standard way to see it; diving is an option for a deeper, more immersive view for certified divers." },
          { q: "Can I see turtles on a Moalboal sardine run tour?", a: "Often, yes. Turtles frequently feed in the same waters, and most tours build in a chance to spot them alongside the sardine shoal." }
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "What is the best Moalboal sardine run tour in Cebu?", "acceptedAnswer": { "@type": "Answer", "text": "A budget snorkel tour suits most visitors for a quick, affordable encounter." } },
          { "@type": "Question", "name": "Do I need to dive to see the Moalboal sardine run?", "acceptedAnswer": { "@type": "Answer", "text": "No, snorkeling is the standard way to see it since the shoal swims close to the surface." } }
        ] },
      };

    case "best-island-hopping-tour-cebu":
      return {
        title: "Which Is the Best Island Hopping Tour near Cebu?",
        seoTitle: "Best Island Hopping Tour Cebu 2026: 4 Real Options",
        description: "A standard Panglao combo with Balicasag and Virgin Island, a budget version with snorkeling, a dolphin-and-turtle version, or a Cebu-side Gilutungan and Nalusuan tour: an honest comparison of island hopping tours near Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b00510497c9eca7b79e6bfcca89c81c6547b2e4c26f56918a8021a81492a46c1.png",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best island hopping tour covers Balicasag and Virgin Island from Panglao, since these are the region's two most popular snorkeling stops, both reachable in a single day with good reef visibility.",
            tourCard: { slug: "bohol-panglao-island-hopping-in-balicasag-and", title: "Bohol: Panglao Island Hopping in Balicasag and Virgin Island", description: "An island hopping tour covering Balicasag and Virgin Island from Panglao.", price: "From $33", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b00510497c9eca7b79e6bfcca89c81c6547b2e4c26f56918a8021a81492a46c1.png" },
          },
          {
            title: "If you want it with dedicated snorkeling",
            content: "This version puts more emphasis on the snorkeling portion itself, worth it for travelers who want to spend more time in the water rather than quick stops at each island.",
            tourCard: { slug: "panglao-island-hopping-tour-snorkeling-by", title: "Panglao: Island Hopping Tour & Snorkeling by Southwest Tours", description: "An island hopping and snorkeling tour from Panglao.", price: "From $47", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4ccfd610dc6775aad8761e7308a972ed284c504d34f18c18448fe4616c3e6120.jpg" },
          },
          {
            title: "If you want dolphin watching and turtles added",
            content: "This version adds dolphin watching and a sea turtle swim to the island hopping, worth it for travelers who want more wildlife sightings beyond the reef snorkeling alone.",
            tourCard: { slug: "bohol-dolphin-watching-sea-turtle-swim-island", title: "Bohol Dolphin Watching & Sea Turtle Swim Island Hopping Tour", description: "An island hopping tour combining dolphin watching and a sea turtle swim.", price: "From $64", duration: "6 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/464d76e6026315dfcebe19ae51f79d2c9bd397774613721cb15334f252ba883b.jpg" },
          },
          {
            title: "If you want it on the Cebu side",
            content: "This version stays on Cebu Island itself, covering Gilutungan and Nalusuan islands with lunch, worth it for travelers based in Cebu City who don't want to cross over to Bohol or Panglao.",
            tourCard: { slug: "cebu-gilutungan-and-nalusuan-island-hopping-tour", title: "Cebu: Gilutungan and Nalusuan Island Hopping Tour with Lunch", description: "An island hopping tour of Gilutungan and Nalusuan islands with lunch, staying on the Cebu side.", price: "From $108", duration: "6 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/77fe161ee72364a0a9b8fac8b37ac4a609ad8bba6913c43ecdd87d962762b0b1.jpeg" },
          },
          { title: "Practical Tips", content: "Morning departures give calmer seas and better visibility for snorkeling before afternoon winds pick up. Bring reef-safe sunscreen, since several of these stops are protected marine sanctuaries with entrance fees that support conservation." },
        ],
        faqs: [
          { q: "What is the best island hopping tour near Cebu?", a: "A Panglao-based tour covering Balicasag and Virgin Island suits most visitors; add dolphin watching for more wildlife, or stay on the Cebu side if you don't want to cross to Bohol." },
          { q: "Is island hopping near Cebu good for snorkeling?", a: "Yes, Balicasag and Virgin Island are known for good reef visibility and are popular dedicated snorkeling stops." },
          { q: "Do I need to cross to Bohol for island hopping?", a: "Not necessarily; Cebu-side tours to Gilutungan and Nalusuan islands stay on Cebu Island itself." },
        ],
      };

    case "best-mactan-island-hopping-tour-cebu":
      return {
        title: "Which Is the Best Mactan Island Hopping Tour in Cebu?",
        seoTitle: "Best Mactan Island Hopping Tour Cebu 2026",
        description: "A budget sunset speedboat cruise, a clear-water snorkeling and island hopping combo, a private picnic lunch version, or a full 3-island hopping tour: an honest comparison of Mactan island hopping tours in Cebu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cebu-mactan-island-sunset-speedboat-cruise-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Mactan island hopping experience is a sunset speedboat cruise with drinks, since it covers the area's reefs and coastline at the lowest price among the real options without needing a full day.",
            tourCard: { slug: "cebu-mactan-island-sunset-speedboat-cruise-with", title: "Cebu: Mactan Island Sunset Speedboat Cruise with Drinks", description: "A sunset speedboat cruise around Mactan Island with drinks included.", price: "From $65", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/cebu-mactan-island-sunset-speedboat-cruise-with/img0/1600.webp" },
          },
          {
            title: "If you want clear-water snorkeling",
            content: "This version combines clear-water snorkeling with island hopping and lunch, worth it for travelers who want real time in the water rather than just a scenic boat ride.",
            tourCard: { slug: "mactan-cebu-clear-water-snorkeling-island-hopping", title: "Mactan, Cebu: Clear-Water Snorkeling, Island Hopping & Lunch", description: "A Mactan island hopping tour combining clear-water snorkeling and lunch.", price: "From $130", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/mactan-cebu-clear-water-snorkeling-island-hopping/img0/1600.webp" },
          },
          {
            title: "If you want it private with a picnic",
            content: "This version is a private tour with a picnic lunch, worth it for travelers who want their own boat and pace rather than joining a shared group.",
            tourCard: { slug: "cebu-mactan-island-hopping-picnic-lunch-private", title: "Cebu Mactan Island Hopping + Picnic Lunch (Private Tour)", description: "A private Mactan island hopping tour with a picnic lunch.", price: "From $194", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/cebu-mactan-island-hopping-picnic-lunch-private/img0/1600.webp" },
          },
          {
            title: "If you want to cover 3 islands",
            content: "This version extends the day to 3 islands with a fresh boat lunch, worth it for travelers who want to maximize the number of stops in a single outing.",
            tourCard: { slug: "cebu-mactan-3-island-hopping-with-fresh-boat-lunch", title: "Cebu: Mactan 3-Island Hopping with Fresh Boat Lunch", description: "A 3-island hopping tour around Mactan with a fresh boat lunch.", price: "From $261", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/cebu-mactan-3-island-hopping-with-fresh-boat-lunch/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Mactan's island hopping stays close to Cebu City and the airport, making it the more convenient choice over a Bohol-based island hopping day if you don't want the extra ferry crossing. Morning departures give calmer seas and better snorkeling visibility before afternoon winds pick up." },
        ],
        faqs: [
          { q: "What is the best Mactan island hopping tour in Cebu?", a: "A sunset speedboat cruise suits most visitors at the lowest price; add snorkeling for water time, or go private or multi-island for a fuller day." },
          { q: "Is Mactan or Bohol better for island hopping from Cebu?", a: "Mactan is more convenient since it stays close to Cebu City and the airport without a ferry crossing; Bohol requires more travel but reaches different islands like Balicasag and Virgin Island." },
          { q: "What time is best for Mactan island hopping?", a: "Morning departures give calmer seas and better snorkeling visibility before afternoon winds pick up." },
        ],
      };

    case "best-bantayan-island-tour-cebu":
      return {
        title: "Which Is the Best Bantayan Island Tour from Cebu?",
        seoTitle: "Best Bantayan Island Tour Cebu 2026",
        description: "A budget land tour with swimming, a Virgin Island and Hilantagaan boat trip, a half-day 3-stop island-hopping tour, or a full day trip from Cebu: an honest comparison of Bantayan Island tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bantayan-island-land-tour-with-swimming-at-ogtong/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Bantayan Island tour is a land tour with swimming at Ogtong Cave, since it covers the island's beaches and a scenic cave swim at the lowest price among the real options.",
            tourCard: { slug: "bantayan-island-land-tour-with-swimming-at-ogtong", title: "Bantayan Island: Land Tour with Swimming at Ogtong Cave", description: "A Bantayan Island land tour including swimming at Ogtong Cave.", price: "From $54", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/bantayan-island-land-tour-with-swimming-at-ogtong/img0/1600.webp" },
          },
          {
            title: "If you want to reach other islands",
            content: "This version is a boat trip to the nearby Hilantagaan and Virgin Island, worth it for travelers who want to see beyond Bantayan itself to the smaller surrounding islands.",
            tourCard: { slug: "from-bantayan-island-hilantagaan-virgin-island", title: "From Bantayan Island: Hilantagaan & Virgin Island Boat Trip", description: "A boat trip from Bantayan Island to Hilantagaan and Virgin Island.", price: "From $143", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-bantayan-island-hilantagaan-virgin-island/img0/1600.webp" },
          },
          {
            title: "If you want a focused half day",
            content: "This version is a half-day 3-stop island-hopping tour, worth it for travelers who want a shorter, more efficient outing rather than a full day away.",
            tourCard: { slug: "bantayan-island-half-day-3-stop-island-hopping", title: "Bantayan Island: Half-Day 3-Stop Island-Hopping Tour", description: "A half-day island-hopping tour with 3 stops around Bantayan Island.", price: "From $150", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/bantayan-island-half-day-3-stop-island-hopping/img0/1600.webp" },
          },
          {
            title: "If you're coming straight from Cebu",
            content: "This version is a full day trip from Cebu covering both Bantayan Island and Virgin Island, worth it for travelers based in Cebu City who want the whole trip, including transport, handled in one booking.",
            tourCard: { slug: "from-cebu-bantayan-island-and-virgin-island-day", title: "From Cebu: Bantayan Island and Virgin Island Day Tour", description: "A full day trip from Cebu covering Bantayan Island and Virgin Island.", price: "From $291", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/from-cebu-bantayan-island-and-virgin-island-day/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Bantayan Island sits off Cebu's northern tip, so a day trip from Cebu City involves a genuine multi-hour drive plus a ferry crossing, making it a long day unless you stay overnight on the island. Its white-sand beaches are considered among the best in the Visayas region, closer to Boracay's quality than typical day-trip beaches near Cebu City." },
        ],
        faqs: [
          { q: "What is the best Bantayan Island tour from Cebu?", a: "A land tour with swimming at Ogtong Cave suits most visitors at the lowest price; add Hilantagaan and Virgin Island for more islands, or book a full day trip from Cebu if you're not staying overnight." },
          { q: "How far is Bantayan Island from Cebu City?", a: "It's off Cebu's northern tip, requiring a multi-hour drive plus a ferry crossing, making it a long day trip unless you stay overnight." },
          { q: "Are Bantayan Island's beaches worth the trip?", a: "Yes, they're considered among the best in the Visayas region, closer in quality to Boracay than typical beaches near Cebu City." },
        ],
      };

    case "best-temple-of-leah-sirao-garden-tour-cebu":
      return {
        title: "Which Is the Best Temple of Leah and Sirao Garden Tour in Cebu?",
        seoTitle: "Best Temple of Leah Sirao Garden Tour Cebu 2026",
        description: "A budget half-day Sirao Garden tour, a photo tour adding Temple of Leah and La Vie, a Taoist Temple combo, or a sunset version with dinner: an honest comparison of Temple of Leah and Sirao Garden tours in Cebu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cebu-city-with-sirao-garden-half-day-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to see this highland area is a half-day Cebu City tour with Sirao Garden, since it covers the colorful flower garden alongside city sightseeing at the lowest price among the real options.",
            tourCard: { slug: "cebu-city-with-sirao-garden-half-day-tour", title: "Cebu City with Sirao Garden Half Day Tour", description: "A half-day Cebu City tour including Sirao Garden.", price: "From $77", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/cebu-city-with-sirao-garden-half-day-tour/img0/1600.webp" },
          },
          {
            title: "If photos are the priority",
            content: "This version is framed as a dedicated photo tour covering Sirao Garden, Temple of Leah, and La Vie, worth it for travelers who want composition guidance and multiple scenic backdrops.",
            tourCard: { slug: "cebu-photo-tour-of-sirao-garden-temple-of-leah", title: "Cebu: Photo Tour of Sirao Garden, Temple of Leah & La Vie", description: "A photo tour covering Sirao Garden, Temple of Leah, and La Vie in Cebu.", price: "From $87", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/cebu-photo-tour-of-sirao-garden-temple-of-leah/img0/1600.webp" },
          },
          {
            title: "If you want a Taoist Temple added",
            content: "This version pairs Temple of Leah and Sirao Garden with a visit to the Taoist Temple, worth it for travelers who want a third religious or cultural landmark in the same outing.",
            tourCard: { slug: "cebu-temple-of-leah-sirao-garden-taoist-temple", title: "Cebu: Temple of Leah, Sirao Garden, & Taoist Temple Tour", description: "A tour combining Temple of Leah, Sirao Garden, and the Taoist Temple.", price: "From $151", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/cebu-temple-of-leah-sirao-garden-taoist-temple/img0/1600.webp" },
          },
          {
            title: "If you want sunset with dinner",
            content: "This version is a highlands sunset tour with Temple of Leah and dinner included, worth it for travelers who want the golden-hour light over the city view followed by a meal.",
            tourCard: { slug: "cebu-highlands-sunset-tour-with-temple-of-leah", title: "Cebu: Highlands Sunset Tour with Temple of Leah & Dinner", description: "A highlands sunset tour with Temple of Leah and dinner included.", price: "From $162", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/cebu-highlands-sunset-tour-with-temple-of-leah/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Temple of Leah is a privately built Roman-inspired temple dedicated to a businessman's late wife, so it's a modern monument rather than an ancient religious site, worth knowing before you go in expecting centuries of history. Sirao Garden's flowers bloom best in the cooler, drier months, so check seasonal conditions if the garden's colors are your main reason for visiting." },
        ],
        faqs: [
          { q: "What is the best Temple of Leah and Sirao Garden tour in Cebu?", a: "A half-day Cebu City tour with Sirao Garden suits most visitors at the lowest price; go for a dedicated photo tour, add the Taoist Temple, or book sunset with dinner for a fuller evening." },
          { q: "Is Temple of Leah an ancient temple?", a: "No, it's a modern, privately built Roman-inspired monument dedicated to a businessman's late wife, not an ancient religious site." },
          { q: "When is the best time to see Sirao Garden's flowers?", a: "During the cooler, drier months, when the garden's blooms are at their best." },
        ],
      };

    case "best-firefly-watching-tour-bohol":
      return {
        title: "Which Is the Best Firefly Watching Tour in Bohol?",
        seoTitle: "Best Firefly Watching Tour Bohol 2026",
        description: "A budget Loboc River night cruise, a standard nature-dependent river cruise, an Abatan River kayaking eco-tour, or a sustainable mangrove tunnel kayaking trail: an honest comparison of firefly watching tours in Bohol.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bohol-firefly-watching-loboc-river-night-cruise/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best firefly watching tour is a Loboc River night cruise, since it covers the river's seasonal firefly displays at the lowest price among the real options, with a boat doing the work rather than paddling yourself.",
            tourCard: { slug: "bohol-firefly-watching-loboc-river-night-cruise", title: "Bohol Firefly Watching: Loboc River Night Cruise", description: "A night cruise on the Loboc River to watch fireflies.", price: "From $44", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/bohol-firefly-watching-loboc-river-night-cruise/img0/1600.webp" },
          },
          {
            title: "If you want the standard nature cruise",
            content: "This version is a standard river cruise explicitly marketed as nature-dependent, worth it for travelers who understand sightings vary by season and want a straightforward boat experience.",
            tourCard: { slug: "bohol-firefly-watching-river-cruise-nature", title: "Bohol: Firefly Watching River Cruise (Nature-Dependent)", description: "A nature-dependent river cruise for firefly watching in Bohol.", price: "From $42", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/bohol-firefly-watching-river-cruise-nature/img0/1600.webp" },
          },
          {
            title: "If you'd rather paddle yourself",
            content: "This version is a kayaking eco-tour on the Abatan River, worth it for travelers who want an active, hands-on alternative to sitting on a cruise boat.",
            tourCard: { slug: "bohol-abatan-river-firefly-kayaking-eco-tour", title: "Bohol: Abatan River Firefly Kayaking Eco-Tour", description: "A kayaking eco-tour on the Abatan River for firefly watching.", price: "From $79", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/bohol-abatan-river-firefly-kayaking-eco-tour/img0/1600.webp" },
          },
          {
            title: "If sustainability matters to you",
            content: "This version is a sustainable mangrove tunnel and firefly kayaking trail, worth it for travelers who want a tour explicitly run with conservation practices through a mangrove ecosystem.",
            tourCard: { slug: "bohol-sustainable-mangrove-tunnels-firefly", title: "Bohol: SUSTAINABLE Mangrove Tunnels & Firefly Kayaking Trail", description: "A sustainable kayaking trail through mangrove tunnels for firefly watching.", price: "From $103", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/bohol-sustainable-mangrove-tunnels-firefly/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Firefly numbers genuinely vary by season and weather, so tours are honestly marketed as nature-dependent rather than guaranteed; a dry, moonless night generally gives the best viewing conditions. Fireflies are sensitive to light and noise, so keep phone flashlights off and voices low once your guide signals you've reached a viewing area." },
        ],
        faqs: [
          { q: "What is the best firefly watching tour in Bohol?", a: "A Loboc River night cruise suits most visitors at the lowest price; go kayaking on the Abatan River for an active option, or a sustainable mangrove trail if conservation practices matter to you." },
          { q: "Are firefly sightings guaranteed in Bohol?", a: "No, numbers vary by season and weather, so most tours are honestly marketed as nature-dependent rather than guaranteed." },
          { q: "What conditions are best for firefly watching?", a: "A dry, moonless night generally gives the best viewing conditions, with minimal light and noise once you reach the viewing area." },
        ],
      };

    case "best-puerto-princesa-underground-river-tour":
      return {
        title: "Which Is the Best Puerto Princesa Underground River Tour?",
        seoTitle: "Best Puerto Princesa Underground River Tour 2026",
        description: "A budget guided day trip, a standard tour from the city, a boat tour with a souvenir kit, or a version adding Honda Bay island hopping: an honest comparison of Puerto Princesa Underground River tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-puerto-princesa-underground-river-guided-day/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Underground River tour is a guided day trip, since it covers the UNESCO-listed cave system at the lowest price among the real options.",
            tourCard: { slug: "from-puerto-princesa-underground-river-guided-day", title: "From Puerto Princesa: Underground River Guided Day Trip", description: "A guided day trip to the Puerto Princesa Underground River.", price: "From $52", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-puerto-princesa-underground-river-guided-day/img0/1600.webp" },
          },
          {
            title: "If you're starting from the city proper",
            content: "This version departs directly from Puerto Princesa city proper, worth it for travelers who want pickup and drop-off handled from their city accommodation rather than a separate transfer point.",
            tourCard: { slug: "puerto-princesa-underground-river-tour-from-city", title: "Puerto Princesa: Underground River Tour From City Proper", description: "An Underground River tour departing from Puerto Princesa city proper.", price: "From $65", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/puerto-princesa-underground-river-tour-from-city/img0/1600.webp" },
          },
          {
            title: "If you want a keepsake included",
            content: "This version includes a boat tour and a souvenir kit, worth it for travelers who want a physical memento of the visit bundled into the booking.",
            tourCard: { slug: "puerto-princesa-underground-river-boat-tour", title: "Puerto Princesa Underground River: Boat Tour & Souvenir Kit", description: "An Underground River boat tour with a souvenir kit included.", price: "From $90", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/puerto-princesa-underground-river-boat-tour/img0/1600.webp" },
          },
          {
            title: "If you want Honda Bay added",
            content: "This version pairs the Underground River with multiple days of Honda Bay island hopping, worth it for travelers who want to extend their Puerto Princesa time across both the cave system and nearby islands.",
            tourCard: { slug: "puerto-princesa-3-days-honda-bay-island-hopping", title: "Puerto Princesa 3 Days Honda Bay Island Hopping", description: "A 3-day itinerary covering Honda Bay island hopping from Puerto Princesa.", price: "From $133", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/puerto-princesa-3-days-honda-bay-island-hopping/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "The Underground River is a UNESCO World Heritage Site and one of the New7Wonders of Nature, with daily visitor numbers capped by permit, so book ahead in peak season rather than assuming you can walk up and join a boat. The cave tour covers only a portion of the full river system by boat, with bats and swiftlets commonly seen along the ceiling, so bring a light jacket since the cave interior is noticeably cooler than outside." },
        ],
        faqs: [
          { q: "What is the best Puerto Princesa Underground River tour?", a: "A guided day trip suits most visitors at the lowest price; pick a city-proper departure for convenience, or add Honda Bay island hopping for a fuller multi-day Puerto Princesa itinerary." },
          { q: "Do I need to book the Underground River tour in advance?", a: "Yes, daily visitor numbers are capped by permit, so booking ahead in peak season is strongly advised rather than assuming a walk-up spot." },
          { q: "Is the Underground River a UNESCO site?", a: "Yes, it's a UNESCO World Heritage Site and one of the New7Wonders of Nature." },
        ],
      };

    case "best-el-nido-island-hopping-tour":
      return {
        title: "Which Is the Best El Nido Island Hopping Tour?",
        seoTitle: "Best El Nido Island Hopping Tour 2026: A, B, C or D?",
        description: "A budget Tour A to the Big and Small Lagoons, a Tour B to Snake Island and Entalula, a combo booking both A and C, or a private exclusive tour: an honest comparison of El Nido's famous lettered island hopping tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/el-nido-tour-a/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best El Nido island hopping tour is Tour A, since it covers the famous Big and Small Lagoons and Secret Lagoon at the lowest price among the real options, the combination most visitors picture when they think of El Nido.",
            tourCard: { slug: "el-nido-tour-a", title: "El Nido Tour A", description: "El Nido's classic Tour A covering the Big and Small Lagoons.", price: "From $33", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/el-nido-tour-a/img0/1600.webp" },
          },
          {
            title: "If you want Tour B's islands",
            content: "This version is Tour B, covering Snake Island, Entalula, and Cathedral Cave, worth it for travelers who want El Nido's second classic route with different islands and a cave stop.",
            tourCard: { slug: "el-nido-tour-b-snake-island-entalula-caves-escape", title: "El Nido Tour B: Snake Island, Entalula & Caves Escape", description: "El Nido's Tour B covering Snake Island, Entalula, and a caves stop.", price: "From $37", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/el-nido-tour-b-snake-island-entalula-caves-escape/img0/1600.webp" },
          },
          {
            title: "If you want two tours in one day",
            content: "This version combines Tour A and Tour C by speedboat in a single day, worth it for travelers on a tight schedule who want to cover two of El Nido's iconic routes without using two separate days.",
            tourCard: { slug: "el-nido-tour-a-c-two-iconic-tours-in", title: "El Nido Tour A & C: Two Iconic Tours in One Day by Speedboat", description: "A combined Tour A and Tour C route in El Nido in a single day by speedboat.", price: "From $104", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/el-nido-tour-a-c-two-iconic-tours-in/img0/1600.webp" },
          },
          {
            title: "If you want it private",
            content: "This version is a private, exclusive version of Tour B, worth it for travelers who want their own boat rather than sharing with a group of strangers.",
            tourCard: { slug: "el-nido-privateexclusive-island-hopping-tour-b", title: "El Nido: Private/Exclusive Island Hopping Tour B", description: "A private, exclusive version of El Nido's Tour B.", price: "From $302", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/el-nido-privateexclusive-island-hopping-tour-b/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "El Nido's island hopping is organized into standardized lettered tours (A, B, C, and D), each covering a fixed set of islands and lagoons, so the real choice is which letter matches what you want to see rather than comparing random itineraries. The Small Lagoon on Tour A often requires kayaking or swimming in through a narrow opening, so be prepared to get wet regardless of which boat you book." },
        ],
        faqs: [
          { q: "What is the best El Nido island hopping tour?", a: "Tour A suits most visitors at the lowest price, covering the famous Big and Small Lagoons; Tour B offers a different route with Snake Island and a cave, and combining A and C in one day suits a tight schedule." },
          { q: "What is the difference between El Nido's Tour A, B, C, and D?", a: "Each letter covers a different fixed set of islands and lagoons; Tour A includes the Big and Small Lagoons, Tour B covers Snake Island and Entalula, and C and D cover other combinations further from town." },
          { q: "Do I need to swim for El Nido's lagoon tours?", a: "Often yes, since the Small Lagoon on Tour A requires kayaking or swimming through a narrow opening, so be prepared to get wet." },
        ],
      };

    case "best-siargao-island-hopping-tour":
      return {
        title: "Which Is the Best Siargao Island Hopping Tour?",
        seoTitle: "Best Siargao Island Hopping Tour 2026",
        description: "A budget tri-island hopping tour, a drone and mermaid tail version, a Sugba Lagoon and Magpupungko combo, or a Sohoton Cove tour with a jellyfish sanctuary: an honest comparison of Siargao island hopping tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/siargao-tri-island-hopping-shared-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Siargao island hopping tour is the tri-island shared tour, since it covers Naked, Daku, and Guyam Islands at the lowest price among the real options.",
            tourCard: { slug: "siargao-tri-island-hopping-shared-tour", title: "Siargao Tri Island Hopping (Shared Tour)", description: "A shared tri-island hopping tour covering Naked, Daku, and Guyam Islands.", price: "From $41", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/siargao-tri-island-hopping-shared-tour/img0/1600.webp" },
          },
          {
            title: "If you want drone photos",
            content: "This version adds drone footage and a mermaid tail photo prop to the same tri-island route, worth it for travelers who want polished social media content from the trip.",
            tourCard: { slug: "the-best-siargao-tri-island-with-drone-mermaid", title: "The Best Siargao Tri-Island with Drone & Mermaid Tail", description: "A tri-island hopping tour with drone footage and a mermaid tail photo prop.", price: "From $40", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/the-best-siargao-tri-island-with-drone-mermaid/img0/1600.webp" },
          },
          {
            title: "If you want Sugba Lagoon added",
            content: "This version covers Sugba Lagoon, Magpupungko Rock Pools, and a river tour instead of the tri-island route, worth it for travelers who want Siargao's famous lagoon and tide-pool swimming spots.",
            tourCard: { slug: "siargao-sugba-lagoon-magpupungko-rock-pools-river", title: "Siargao: Sugba Lagoon, Magpupungko Rock Pools & River Tour", description: "A tour covering Sugba Lagoon, Magpupungko Rock Pools, and a river.", price: "From $54", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/siargao-sugba-lagoon-magpupungko-rock-pools-river/img0/1600.webp" },
          },
          {
            title: "If you want caves and wildlife",
            content: "This version is a Sohoton Island Hopping Tour that includes a jellyfish sanctuary, worth it for travelers who want cave exploration and a genuine wildlife encounter alongside the island hopping.",
            tourCard: { slug: "siargaosohoton-island-hopping-tour-with-jellyfish", title: "Siargao: Sohoton Island Hopping Tour with Jellyfish Sanctuary", description: "A Sohoton island hopping tour including a jellyfish sanctuary.", price: "From $119", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/siargaosohoton-island-hopping-tour-with-jellyfish/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Siargao is primarily known as a surfing destination, so if waves matter more to you than lagoons and islands, book a dedicated surf package separately rather than expecting it folded into an island hopping tour. The tri-island route (Naked, Daku, Guyam) stays close to the mainland and is a shorter day than the Sugba Lagoon or Sohoton Cove routes, which involve longer boat rides." },
        ],
        faqs: [
          { q: "What is the best Siargao island hopping tour?", a: "A tri-island shared tour covering Naked, Daku, and Guyam suits most visitors at the lowest price; go for Sugba Lagoon for the famous lagoon swim, or Sohoton Cove for caves and a jellyfish sanctuary." },
          { q: "Is Siargao just for surfing?", a: "No, though it's primarily known as a surfing destination; island hopping to lagoons, rock pools, and nearby islets is a major separate activity for non-surfers too." },
          { q: "Which Siargao island hopping route is shortest?", a: "The tri-island route to Naked, Daku, and Guyam stays close to the mainland, making it a shorter day than the Sugba Lagoon or Sohoton Cove routes." },
        ],
      };

    case "best-port-barton-island-hopping-tour":
      return {
        title: "Which Is the Best Port Barton Island Hopping Tour?",
        seoTitle: "Best Port Barton Island Hopping Tour 2026",
        description: "A budget tour to swim with sea turtles, a full-day shared Tour A, a version with drone and underwater photos, or a 2-day trip from Puerto Princesa: an honest comparison of Port Barton island hopping tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/port-barton-island-hopping-tour-to-swim-with-sea/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Port Barton island hopping tour is one built around swimming with sea turtles, since it covers the area's calmer, quieter waters and genuine wildlife encounter at the lowest price among the real options.",
            tourCard: { slug: "port-barton-island-hopping-tour-to-swim-with-sea", title: "Port Barton: Island-Hopping Tour to Swim with Sea Turtles", description: "An island-hopping tour in Port Barton to swim with sea turtles.", price: "From $41", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/port-barton-island-hopping-tour-to-swim-with-sea/img0/1600.webp" },
          },
          {
            title: "If you want the standard shared route",
            content: "This version is the full-day shared Tour A, worth it for travelers who want the standard, most commonly booked island-hopping circuit around Port Barton.",
            tourCard: { slug: "port-barton-full-day-shared-island-hopping-tour-a", title: "Port Barton: Full-day Shared Island Hopping Tour A", description: "A full-day shared island hopping tour, Tour A, in Port Barton.", price: "From $44", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/port-barton-full-day-shared-island-hopping-tour-a/img0/1600.webp" },
          },
          {
            title: "If you want polished photos and video",
            content: "This version includes drone and underwater photography, worth it for travelers who want professional-quality footage of the trip without arranging their own equipment.",
            tourCard: { slug: "port-barton-island-hopping-with-drone-and", title: "Port Barton: Island Hopping with Drone and Underwater Photos", description: "An island hopping tour in Port Barton including drone and underwater photography.", price: "From $52", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/port-barton-island-hopping-with-drone-and/img0/1600.webp" },
          },
          {
            title: "If you want more time overall",
            content: "This version is a 2-day trip from Puerto Princesa, worth it for travelers who want to extend their Port Barton time across multiple days rather than a single rushed day trip.",
            tourCard: { slug: "from-puerto-princesa-2-day-port-barton-island", title: "From Puerto Princesa: 2-Day Port Barton Island Hopping Tour", description: "A 2-day Port Barton island hopping tour from Puerto Princesa.", price: "From $151", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-puerto-princesa-2-day-port-barton-island/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Port Barton is noticeably less developed and crowded than El Nido or Coron, so it suits travelers who want a quieter, more laid-back version of Palawan's island hopping scene. The drive from Puerto Princesa takes a few hours over rough roads, so build real travel time into your schedule if doing it as a day trip." },
        ],
        faqs: [
          { q: "What is the best Port Barton island hopping tour?", a: "A tour built around swimming with sea turtles suits most visitors at the lowest price; the standard shared Tour A is the most commonly booked route, and a 2-day trip suits those wanting more time." },
          { q: "Is Port Barton quieter than El Nido or Coron?", a: "Yes, it's noticeably less developed and crowded, suiting travelers who want a more laid-back island hopping experience." },
          { q: "How far is Port Barton from Puerto Princesa?", a: "A few hours by road over rough terrain, so build real travel time into your schedule, especially for a day trip." },
        ],
      };

    case "best-balabac-island-hopping-tour":
      return {
        title: "Which Is the Best Balabac Island Hopping Tour?",
        seoTitle: "Best Balabac Island Hopping Tour 2026",
        description: "A budget 3-day expedition from Puerto Princesa, a 4-day tour with Onok Island turtles, a speedboat version, or a full 4D3N overnight experience: an honest comparison of Balabac island hopping tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-puerto-princesa-3-day-2-night-expedition-to/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Balabac island hopping tour is a 3-day, 2-night expedition from Puerto Princesa, since it covers Balabac's famously turquoise sandbars and islands at the lowest price among the real options.",
            tourCard: { slug: "from-puerto-princesa-3-day-2-night-expedition-to", title: "From Puerto Princesa: 3-Day, 2-Night Expedition to Balabac", description: "A 3-day, 2-night expedition to Balabac from Puerto Princesa.", price: "From $425", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-puerto-princesa-3-day-2-night-expedition-to/img0/1600.webp" },
          },
          {
            title: "If you want turtle sightings",
            content: "This version is a 4-day island-hopping tour specifically including Onok Island, known for its turtle population, worth it for travelers who want a genuine wildlife encounter built into the itinerary.",
            tourCard: { slug: "balabac-4-day-island-hopping-tour-with-onok", title: "Balabac: 4-Day Island-Hopping Tour with Onok Island Turtles", description: "A 4-day Balabac island hopping tour including Onok Island's turtles.", price: "From $465", duration: "4 days", image: "https://images.asiabylocals.com/asiabylocals/tours/balabac-4-day-island-hopping-tour-with-onok/img0/1600.webp" },
          },
          {
            title: "If you want a faster boat",
            content: "This version travels by speedboat rather than a standard boat, worth it for travelers who want to spend less time in transit and more time at each island stop.",
            tourCard: { slug: "palawan-balabac-island-hopping-via-speedboat", title: "Palawan: Balabac Island Hopping via Speedboat", description: "A Balabac island hopping tour using a speedboat.", price: "From $539", duration: "4 days", image: "https://images.asiabylocals.com/asiabylocals/tours/palawan-balabac-island-hopping-via-speedboat/img0/1600.webp" },
          },
          {
            title: "If you want an overnight on Onok Island",
            content: "This version is a full 4D3N tour including an overnight stay directly on Onok Island, worth it for travelers who want to wake up on the island itself rather than returning to a mainland base each night.",
            tourCard: { slug: "balabac-4d3n-island-tour-onok-island-overnight", title: "Balabac: 4D3N Island Tour & Onok Island Overnight Experience", description: "A 4D3N Balabac island tour with an overnight stay on Onok Island.", price: "From $1425", duration: "4 days", image: "https://images.asiabylocals.com/asiabylocals/tours/balabac-4d3n-island-tour-onok-island-overnight/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Balabac is one of the Philippines' most remote and least-visited island groups, which is exactly why its sandbars and water stay so pristine, but it also means genuinely limited infrastructure and multi-day commitment to get there and back. Weather and sea conditions affect departures more than at closer destinations like El Nido or Coron, so build flexibility into your travel dates." },
        ],
        faqs: [
          { q: "What is the best Balabac island hopping tour?", a: "A 3-day, 2-night expedition from Puerto Princesa suits most travelers at the lowest price; add Onok Island for turtles, a speedboat for less transit time, or an overnight stay for a fuller island experience." },
          { q: "Why is Balabac so expensive compared to El Nido or Coron?", a: "It's one of the Philippines' most remote island groups with limited infrastructure, requiring a longer, multi-day commitment that drives up the cost compared to closer, more developed destinations." },
          { q: "Is Balabac worth the extra effort?", a: "Many travelers find it worth it precisely because it's so remote and less visited, keeping its sandbars and water genuinely pristine compared to busier island destinations." },
        ],
      };

    case "best-coron-island-hopping-tour":
      return {
        title: "Which Is the Best Coron Island Hopping Tour?",
        seoTitle: "Best Coron Island Hopping Tour 2026",
        description: "A budget beaches and islands boat tour with lunch, a reefs and wrecks snorkeling tour, a dugong and turtle watching trip, or a 3-day expedition to El Nido: an honest comparison of Coron island hopping tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-coron-town-beaches-and-islands-boat-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Coron island hopping tour is a beaches and islands boat tour with lunch, since it covers the area's famous lagoons and limestone cliffs at the lowest price among the real options.",
            tourCard: { slug: "from-coron-town-beaches-and-islands-boat-tour", title: "From Coron Town: Beaches and Islands Boat Tour with Lunch", description: "A boat tour from Coron Town covering beaches and islands, with lunch included.", price: "From $55", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-coron-town-beaches-and-islands-boat-tour/img0/1600.webp" },
          },
          {
            title: "If wrecks and reefs are the draw",
            content: "This version focuses on Coron's famous WWII shipwrecks and coral reefs with snorkeling equipment included, worth it for travelers who came specifically for the wreck diving and snorkeling history.",
            tourCard: { slug: "coron-reefs-and-wrecks-tour-with-snorkeling", title: "Coron: Reefs and Wrecks Tour with Snorkeling Equipment", description: "A tour of Coron's reefs and WWII shipwrecks with snorkeling equipment included.", price: "From $54", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/coron-reefs-and-wrecks-tour-with-snorkeling/img0/1600.webp" },
          },
          {
            title: "If you want wildlife encounters",
            content: "This version is a dugong watching trip with sea turtle and coral garden stops, worth it for travelers who want a genuine wildlife encounter alongside the usual lagoon sightseeing.",
            tourCard: { slug: "coron-dugong-watching-with-sea-turtle-and-coral", title: "Coron: Dugong Watching with Sea Turtle and Coral Garden Tour", description: "A dugong watching tour in Coron with sea turtle and coral garden stops.", price: "From $185", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/coron-dugong-watching-with-sea-turtle-and-coral/img0/1600.webp" },
          },
          {
            title: "If you want to continue to El Nido",
            content: "This version is a multi-day island hopping expedition connecting Coron to El Nido, worth it for travelers who want to cover both of Palawan's famous island destinations in one overland and boat journey.",
            tourCard: { slug: "from-coron-3-day-island-hopping-expedition-to-el", title: "From Coron: 3-Day Island Hopping Expedition to El Nido", description: "A 3-day island hopping expedition from Coron to El Nido.", price: "From $408", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-coron-3-day-island-hopping-expedition-to-el/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Coron's lagoons, including the famous Kayangan Lake, often require a separate environmental fee paid locally on top of the tour price, so budget cash for entrance fees at each stop. The area's WWII Japanese shipwrecks make it one of the world's best wreck-diving destinations, so bring or rent proper snorkel gear even on a non-diving tour to appreciate the underwater history." },
        ],
        faqs: [
          { q: "What is the best Coron island hopping tour?", a: "A beaches and islands boat tour with lunch suits most visitors at the lowest price; go for wrecks and reefs if diving history interests you, or book the multi-day expedition to continue on to El Nido." },
          { q: "Are there extra fees for Coron's lagoons?", a: "Yes, often a separate environmental fee paid locally at each stop, on top of the tour price, so budget cash for entrance fees." },
          { q: "Is Coron good for diving?", a: "Yes, its WWII Japanese shipwrecks make it one of the world's best wreck-diving destinations." },
        ],
      };

    case "best-chocolate-hills-tour-cebu":
      return {
        title: "Which Is the Best Chocolate Hills Tour in Bohol?",
        seoTitle: "Best Chocolate Hills Tour Bohol 2026: 4 Real Options",
        description: "A budget backpacker special, a standard guided combo with tarsiers, a Loboc River cruise version, or a premium river experience: an honest comparison of Chocolate Hills tours in Bohol.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fdd421b7f2adabc96a5becdc391f3c5c7757229606cac1b9c5b899482c2a4e8.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Chocolate Hills tour is a standard guided combo covering both the hills and the tiny, endangered tarsier primates, since the two sights are almost always paired together and a guide adds genuine context on the hills' geology and the tarsier conservation effort.",
            tourCard: { slug: "bohol-guided-chocolate-hills-tarsiers-tour", title: "Bohol: Guided Chocolate Hills & Tarsiers Tour", description: "A standard guided tour of Bohol's Chocolate Hills and tarsier sanctuary.", price: "From $51", duration: "7 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fdd421b7f2adabc96a5becdc391f3c5c7757229606cac1b9c5b899482c2a4e8.jpeg" },
          },
          {
            title: "Cheapest: Backpacker Special",
            content: "A budget version covering the same core sights at a lower price, worth it for travelers who want the hills and tarsiers without extra add-ons driving the cost up.",
            tourCard: { slug: "bohol-budget-chocolate-hills-tarsiers-backpacker", title: "Bohol: Budget Chocolate Hills & Tarsiers - Backpacker Special", description: "A budget-friendly Chocolate Hills and tarsiers tour in Bohol.", price: "From $46", duration: "8.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/12ad39483f8fedc196b34117a709a9c6efd0879ba7ed71aed3544947deebfafb.jpeg" },
          },
          {
            title: "If you want a river cruise added",
            content: "This version adds a Loboc River cruise with lunch served on board, worth it for travelers who want a relaxed boat ride and meal built into the countryside day rather than just the hills and tarsiers.",
            tourCard: { slug: "bohol-countryside-tour-with-loboc-river-cruise", title: "Bohol Countryside Tour with Loboc River Cruise & Lunch", description: "A countryside tour combining the Chocolate Hills with a Loboc River cruise and lunch.", price: "From $62", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/173227fee797ffe6650452f25d9f5e834d41fb1159a4c1eba19ed14f36712780.png" },
          },
          {
            title: "Most Comprehensive: Premium River Experience",
            content: "This version pairs the hills and tarsiers with a more premium river experience, worth it for travelers who want a fuller, more comfortable countryside day without piecing together separate bookings.",
            tourCard: { slug: "bohol-premium-chocolate-hills-tarsiers-river", title: "Bohol: Premium Chocolate Hills, Tarsiers & River Experience", description: "A premium Bohol tour combining the Chocolate Hills, tarsiers, and a river experience.", price: "From $63", duration: "7 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d8bcbd0fd21bb19199d0a6b897eebccabc542c457f77594333e3a96a1372859b.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "The Chocolate Hills get their famous brown color during the dry season, roughly December to May, when the grass covering them dries out; they're green the rest of the year, so time your visit based on which look you actually want. Tarsiers are nocturnal and genuinely stressed by flash photography, so keep flash off and voices low at the sanctuary."
          }
        ],
        faqs: [
          { q: "What is the best Chocolate Hills tour in Bohol?", a: "A standard guided tour combining the hills with tarsiers suits most visitors, since the two sights are almost always paired together." },
          { q: "When do the Chocolate Hills actually turn brown?", a: "During the dry season, roughly December to May, when the grass covering the hills dries out; they're green for the rest of the year." },
          { q: "Can I photograph the tarsiers with flash?", a: "No, flash photography genuinely stresses these nocturnal animals, so keep flash off and voices low at the sanctuary." }
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "What is the best Chocolate Hills tour in Bohol?", "acceptedAnswer": { "@type": "Answer", "text": "A standard guided tour combining the hills with tarsiers suits most visitors." } },
          { "@type": "Question", "name": "When do the Chocolate Hills actually turn brown?", "acceptedAnswer": { "@type": "Answer", "text": "During the dry season, roughly December to May." } }
        ] },
      };

    case "best-tours-in-cebu":
      return {
        title: "Best Tours in Cebu — 2026, Honestly Compared",
        seoTitle: "Best Tours in Cebu 2026: Top-Rated Picks by Category",
        description: "The best Cebu tours for 2026, picked by category — Oslob whale sharks, Kawasan Falls canyoneering, and Bohol's Chocolate Hills and tarsiers — with real prices and an honest note on how we chose them.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2b261bd6a953a7a10df09c7306176b5c5f0ad9226a690b3b1f6bdfbd3927059b.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "**Oslob whale shark watching** is Cebu's single most famous wildlife activity — one of the most reliable whale shark encounters anywhere in the world, though the feeding practice that makes sightings near-guaranteed is genuinely debated, so research your operator if that matters to you.\n\nBelow is our honest, by-category breakdown — real tours, real prices, no inflated ratings.",
            tourCard: { slug: "cebu-oslob-whale-shark-watching", title: "Cebu: Oslob Whale Shark Watching", description: "One of the most reliable whale shark encounters anywhere.", price: "From $76", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2b261bd6a953a7a10df09c7306176b5c5f0ad9226a690b3b1f6bdfbd3927059b.jpg" },
          },
          {
            title: "Best Adventure Activity: Kawasan Falls Canyoneering",
            content: "**Canyoneering down to Kawasan Falls** means cliff jumps, natural rock slides and turquoise-pool swims along the way — Cebu's signature active adventure, not a passive waterfall photo stop.",
            tourCard: { slug: "cebu-half-day-kawasan-falls-canyoneering", title: "Cebu: Half-Day Kawasan Falls Canyoneering", description: "Cliff jumps and rock slides down to the falls.", price: "From $78", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cd8e3140114f49fa86e699f37cb201537ea8fc6fa906e1e35965e406cec2c41e.png" },
          },
          {
            title: "Best Day Trip: Bohol's Chocolate Hills",
            content: "The **Chocolate Hills** are Bohol's single most iconic landscape — hundreds of symmetrical grass mounds turning brown in dry season — and this tour pairs them with the tiny, endangered tarsier primates and a river lunch cruise.",
            tourCard: { slug: "bohol-guided-chocolate-hills-tarsiers-tour", title: "Bohol: Guided Chocolate Hills & Tarsiers Tour", description: "Bohol's iconic hills, tarsiers, and a river lunch cruise.", price: "From $51", duration: "7 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fdd421b7f2adabc96a5becdc391f3c5c7757229606cac1b9c5b899482c2a4e8.jpeg" },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Cebu tours](/philippines/cebu)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Cebu?", a: "Oslob whale shark watching is the most famous, though research the feeding practice if animal ethics matter to you. Kawasan Falls canyoneering is the best adventure pick." },
          { q: "Is the Chocolate Hills tour worth the trip to Bohol?", a: "Yes — it's Bohol's single most iconic landscape, and pairing it with tarsier viewing and a river cruise makes for a well-rounded day from Cebu." },
          { q: "Is Oslob whale shark watching ethical?", a: "It's genuinely debated since the sharks are fed to stay near the boats — research your specific operator's practices if this matters to you." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Cebu?", "acceptedAnswer": { "@type": "Answer", "text": "Oslob whale shark watching and Kawasan Falls canyoneering are the two standout picks." } },
                { "@type": "Question", "name": "Is the Chocolate Hills tour worth the trip to Bohol?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's Bohol's single most iconic landscape." } }
              ]
            }
          ]
        },
      };

    case "is-mount-manunggal-hike-worth-it-cebu":
      return {
        title: "Is the Mount Manunggal Guided Hike Worth It in Cebu?",
        description: "An honest look at the Mount Manunggal guided hike in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2a506edc9d6d5669703d3d9ba594cf16f77a83c13e3921649c257892fee05b6e.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Mount Manunggal is a genuinely scenic highland hike away from Cebu's beach and whale-shark circuit, worth it for travelers who want a mountain day with real elevation and views rather than another water-based activity.",
            tourCard: { slug: "cebu-mount-manunggal-guided-hike", title: "Cebu: Mount Manunggal Guided Hike", description: "A guided hike up Mount Manunggal in Cebu's highlands.", price: "From $76", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2a506edc9d6d5669703d3d9ba594cf16f77a83c13e3921649c257892fee05b6e.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear proper hiking shoes and bring more water than you think you'll need — the trail has real elevation gain.",
          },
        ],
        faqs: [
          { q: "Is the Mount Manunggal guided hike worth it in Cebu?", a: "Yes, for travelers wanting a genuine mountain day with real elevation, as a change from the island's water-based activities." },
        ],
      };

    case "is-cebu-food-walk-worth-it-cebu":
      return {
        title: "Is the Cebu Food Walk (Street Eats to Michelin Bib Gourmand) Worth It?",
        description: "An honest look at the Cebu food walk covering street eats through Michelin Bib Gourmand spots.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/619c25e4e4d64e096216f6db9710c2f3876fe23995f5abed1634d466d36b607f.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This walk spans a genuine range from cheap street-stall eats to Michelin Bib Gourmand-recognized spots, worth it for travelers who want a curated food itinerary rather than guessing which stalls and restaurants are actually worth the visit.",
            tourCard: { slug: "cebu-food-walk-street-eats-to-michelin-bib", title: "Cebu Food Walk: Street Eats to Michelin Bib Gourmand", description: "A guided food walk spanning street eats to Michelin Bib Gourmand spots.", price: "From $100", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/619c25e4e4d64e096216f6db9710c2f3876fe23995f5abed1634d466d36b607f.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Pace yourself across the stops — this covers a genuine range of tastings, so don't fill up early.",
          },
        ],
        faqs: [
          { q: "Is the Cebu food walk worth it?", a: "Yes, it's a genuinely curated range from street eats to Michelin-recognized spots, taking the guesswork out of where to eat." },
        ],
      };

    case "is-mactan-sunset-speedboat-cruise-worth-it-cebu":
      return {
        title: "Is the Mactan Island Sunset Speedboat Cruise Worth It in Cebu?",
        description: "An honest look at the Mactan Island sunset speedboat cruise with drinks in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8c74a822d64c508a32bc85b5c476e2268b760b59461ca5449b67d5f705b5d338.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A straightforward sunset speedboat cruise around Mactan Island with drinks included, worth it specifically for the golden-hour views over the water rather than as a full day's activity — a good easy add-on to a beach day on Mactan.",
            tourCard: { slug: "cebu-mactan-island-sunset-speedboat-cruise-with", title: "Cebu: Mactan Island Sunset Speedboat Cruise with Drinks", description: "A sunset speedboat cruise around Mactan Island with drinks.", price: "From $65", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8c74a822d64c508a32bc85b5c476e2268b760b59461ca5449b67d5f705b5d338.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Check the exact departure time against sunset that day so you don't miss the golden-hour window.",
          },
        ],
        faqs: [
          { q: "Is the Mactan Island sunset speedboat cruise worth it in Cebu?", a: "Yes, as an easy add-on to a Mactan beach day, mainly for the golden-hour water views." },
        ],
      };

    case "is-jet-ski-rental-worth-it-cebu":
      return {
        title: "Is the Jet Ski Rental Experience Worth It in Cebu?",
        description: "An honest look at the jet ski rental and snorkeling experience in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d4e3c95164cf1404f1315fe80aee6ba86d7fbe5f2b28271d533a265c8e485606.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A short, high-energy jet ski session paired with a snorkeling stop, worth it for travelers wanting an active water activity distinct from Cebu's slower-paced island-hopping boat tours.",
            tourCard: { slug: "cebu-jet-ski-rental-experience-snorkeling-activity", title: "Cebu: Jet Ski Rental Experience & Snorkeling Activity", description: "A jet ski rental experience paired with snorkeling.", price: "From $82", duration: "30 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d4e3c95164cf1404f1315fe80aee6ba86d7fbe5f2b28271d533a265c8e485606.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask about the license or briefing requirement beforehand — some operators require a short safety orientation before you ride.",
          },
        ],
        faqs: [
          { q: "Is the jet ski rental experience worth it in Cebu?", a: "Yes, for a short, active water activity that's a genuine change of pace from the island's slower boat tours." },
        ],
      };

    case "is-mount-naupa-hiking-worth-it-cebu":
      return {
        title: "Is the Mount Naupa Hiking Tour Worth It in Cebu?",
        description: "An honest look at the guided Mount Naupa hike, known for its 360-degree mountain views.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d4e3c95164cf1404f1315fe80aee6ba86d7fbe5f2b28271d533a265c8e485606.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Mount Naupa delivers a genuine 360-degree panoramic payoff for a moderate climb, worth it specifically for travelers who want a hiking day without the longer, harder commitment of Osmeña Peak or Mount Manunggal.",
            tourCard: { slug: "cebu-mount-naupa-hiking-360-degree-mountain-view", title: "Cebu: Mount Naupa Hiking 360 degree mountain View", description: "A guided hike up Mount Naupa with 360-degree mountain views.", price: "From $76", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d4e3c95164cf1404f1315fe80aee6ba86d7fbe5f2b28271d533a265c8e485606.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear proper hiking shoes and start early to avoid climbing during the hottest part of the day.",
          },
        ],
        faqs: [
          { q: "Is Mount Naupa worth hiking in Cebu?", a: "Yes, it offers a genuine 360-degree payoff for a moderate climb, a good middle-ground option between an easy walk and Osmeña Peak's longer trek." },
        ],
      };

    case "is-bantayan-fundive-scuba-worth-it-cebu":
      return {
        title: "Is the Bantayan Island Fundive Scuba Adventure Worth It?",
        description: "An honest look at the fundive scuba adventure off Bantayan Island, Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d4e3c95164cf1404f1315fe80aee6ba86d7fbe5f2b28271d533a265c8e485606.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This guided fundive gets certified divers into Bantayan's reefs without the time commitment of a full PADI course, worth it specifically for already-certified divers who just want a dive, not a certification.",
            tourCard: { slug: "bantayan-island-fundive-scuba-adventure", title: "Bantayan Island: Fundive Scuba Adventure", description: "A guided fundive scuba adventure off Bantayan Island.", price: "From $76", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d4e3c95164cf1404f1315fe80aee6ba86d7fbe5f2b28271d533a265c8e485606.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring your dive certification card — this is a fundive for already-licensed divers, not a beginner course like the PADI certification option.",
          },
        ],
        faqs: [
          { q: "Do I need a dive certification for the Bantayan fundive?", a: "Yes, this is for already-certified divers; beginners should book a PADI certification course instead." },
          { q: "Is the Bantayan fundive worth it?", a: "Yes, for certified divers wanting a quick, guided dive without a full course commitment." },
        ],
      };

    case "is-cebu-cooking-class-worth-it":
      return {
        title: "Is the Cebu Traditional Cuisine Cooking Class Worth It?",
        description: "An honest look at the hands-on Cebuano cuisine cooking class in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/caaf70b9296a17492b04cbc8940b132ac1ccad59935db20a2c0dceace36c1640.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This hands-on class teaches traditional Cebuano dishes rather than generic Filipino recipes, worth it specifically for travelers who want to take a real regional skill home rather than just eating during a food walk.",
            tourCard: { slug: "cebu-traditional-cuisine-cooking-class", title: "Cebu Traditional Cuisine Cooking Class", description: "A hands-on cooking class teaching traditional Cebuano dishes.", price: "From $108", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/caaf70b9296a17492b04cbc8940b132ac1ccad59935db20a2c0dceace36c1640.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Come hungry — most classes end with eating everything you cooked as your meal.",
          },
        ],
        faqs: [
          { q: "Is the Cebu cooking class worth it?", a: "Yes, especially if you want to learn specific Cebuano recipes to recreate at home, rather than just tasting dishes on a food walk." },
        ],
      };

    case "is-live-fire-shooting-worth-it-cebu":
      return {
        title: "Is the Live-Fire Shooting Experience Worth It in Cebu?",
        description: "An honest look at the authentic live-fire shooting range entry ticket in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d4e3c95164cf1404f1315fe80aee6ba86d7fbe5f2b28271d533a265c8e485606.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A short, supervised session firing real live-ammunition firearms at a proper range, worth it specifically for travelers curious about shooting who can't easily try this legally back home.",
            tourCard: { slug: "cebu-philippines-authentic-live-fire-shooting", title: "Cebu, Philippines: Authentic Live-Fire Shooting Entry Ticket", description: "An entry ticket to an authentic live-fire shooting range experience in Cebu.", price: "From $108", duration: "30 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d4e3c95164cf1404f1315fe80aee6ba86d7fbe5f2b28271d533a265c8e485606.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a valid ID, and expect a mandatory safety briefing before you're handed any firearm.",
          },
        ],
        faqs: [
          { q: "Is the live-fire shooting experience worth it in Cebu?", a: "Yes, for travelers curious about shooting real firearms in a short, supervised, legal setting." },
        ],
      };

    case "is-balabac-4d3n-onok-island-worth-it-cebu":
      return {
        title: "Is the Balabac 4D3N Island Tour & Onok Island Overnight Worth It?",
        description: "An honest look at the 4D3N Balabac island tour with an overnight on Onok Island.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c0bd9914a1c1cf7d08b4c52b5694f9a5ba7414db2fb9ea580aab2564556db24b.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Balabac's turquoise waters and sandbars are among the Philippines' least-visited island landscapes precisely because they're remote, and a 4-day trip with an overnight on Onok Island gives genuine time to see multiple islands rather than rushing through on a day trip.",
            tourCard: { slug: "balabac-4d3n-island-tour-onok-island-overnight", title: "BALABAC: 4D3N Island Tour & Onok Island Overnight Experience", description: "A 4-day, 3-night Balabac island tour with an overnight stay on Onok Island.", price: "From $1425", duration: "4 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c0bd9914a1c1cf7d08b4c52b5694f9a5ba7414db2fb9ea580aab2564556db24b.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Confirm what accommodation on Onok Island actually looks like before booking, since facilities on remote islands like this are genuinely basic.",
          },
        ],
        faqs: [
          { q: "Is the Balabac 4D3N island tour with Onok Island overnight worth it?", a: "Yes, for travelers wanting genuine time across several remote islands rather than rushing Balabac as a single day trip." },
        ],
      };

    case "is-kalanggaman-malapascua-combo-worth-it-cebu":
      return {
        title: "Is the Kalanggaman & Malapascua Island Combo Worth It from Cebu?",
        description: "An honest look at the Kalanggaman and Malapascua Island combo tour with lunch and transfer from Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/35b953a7e32ce75db88ae3014b62c16376937ef480af8f4c8ccdecbc50a9ddff.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining Kalanggaman's famous sandbar with Malapascua's thresher-shark diving reputation in one 2-day trip covers two of northern Cebu's standout islands without the logistics of booking them separately.",
            tourCard: { slug: "kalanggaman-malapascua-island-w-lunch-transfer-fr", title: "Kalanggaman & Malapascua Island W/ Lunch & Transfer fr Cebu", description: "A 2-day combo tour of Kalanggaman and Malapascua Islands with lunch and transfer from Cebu.", price: "From $582", duration: "2 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/35b953a7e32ce75db88ae3014b62c16376937ef480af8f4c8ccdecbc50a9ddff.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Pack reef-safe sunscreen and bring cash for Kalanggaman's island entrance fee, which is collected locally.",
          },
        ],
        faqs: [
          { q: "Is the Kalanggaman and Malapascua combo worth it from Cebu?", a: "Yes, for travelers wanting both of northern Cebu's standout islands covered in one trip without arranging separate transport." },
        ],
      };

    case "is-sorsogon-pilgrimage-tour-worth-it-cebu":
      return {
        title: "Is the Sorsogon Pilgrimage Day Tour with Guide & Snacks Worth It?",
        description: "An honest look at the Sorsogon pilgrimage day tour with guide and snacks.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5bf2d61bf1149bd3aa4c0808757538e46872da01b82c459abf9c741171d937c5.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Sorsogon's pilgrimage churches and shrines draw genuine religious significance for Filipino Catholic travelers, and a guided day with snacks included takes the planning out of visiting several sites in one trip.",
            tourCard: { slug: "sorsogon-pilgrimage-day-tour-with-guide-snacks", title: "Sorsogon: Pilgrimage Day Tour with Guide & Snacks", description: "A guided pilgrimage day tour of Sorsogon's churches and shrines, with snacks included.", price: "From $626", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5bf2d61bf1149bd3aa4c0808757538e46872da01b82c459abf9c741171d937c5.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly for church visits, since several pilgrimage sites maintain active religious dress expectations.",
          },
        ],
        faqs: [
          { q: "Is the Sorsogon pilgrimage day tour worth it?", a: "Yes, for travelers with genuine interest in the region's pilgrimage churches and shrines, with the planning and snacks handled." },
        ],
      };

    case "is-aguinid-inambakan-tumalog-falls-worth-it-cebu":
      return {
        title: "Is the Aguinid, Inambakan and Tumalog Falls Private Tour Worth It?",
        description: "An honest look at the private tour covering Aguinid, Inambakan, and Tumalog Falls in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cf82a7da0fd500100c5413e693b2fc01b2e5b84a259fa4ebadc8377edfe76fa2.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Covering three distinct waterfalls in one private day gives genuine variety beyond the single-waterfall day trips most itineraries settle for, worth it for travelers wanting to see multiple sides of southern Cebu's waterfall scenery.",
            tourCard: { slug: "cebu-aguinid-inambakan-and-tumalog-falls-private", title: "Cebu: Aguinid, Inambakan, and Tumalog Falls Private Tour", description: "A private tour covering Aguinid, Inambakan, and Tumalog Falls in southern Cebu.", price: "From $386", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cf82a7da0fd500100c5413e693b2fc01b2e5b84a259fa4ebadc8377edfe76fa2.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a change of clothes and water shoes, since all three waterfall stops involve genuine wading or swimming.",
          },
        ],
        faqs: [
          { q: "Is the Aguinid, Inambakan and Tumalog Falls tour worth it in Cebu?", a: "Yes, for travelers wanting to see three genuinely different waterfalls in one day, rather than a single-waterfall stop." },
        ],
      };

    case "is-dumaguete-kawasan-canyoneering-worth-it-cebu":
      return {
        title: "Is the Dumaguete Kawasan Canyoneering Adventure Worth It?",
        description: "An honest look at the Kawasan canyoneering adventure with lunch from Dumaguete.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8cde7ec9dc41b7a3bee79a81e8a77bca7632a1df0839b74e346c8ef167fd8645.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Running the Kawasan canyoneering route from Dumaguete rather than the more common Cebu City departure point gives travelers based on the southern side a genuinely more convenient option, with the same cliff-jumping and waterfall rappelling.",
            tourCard: { slug: "dumaguete-kawasan-canyoneering-adventure-with", title: "Dumaguete: Kawasan Canyoneering Adventure with Lunch", description: "A canyoneering adventure at Kawasan Falls with lunch, departing from Dumaguete.", price: "From $473", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8cde7ec9dc41b7a3bee79a81e8a77bca7632a1df0839b74e346c8ef167fd8645.png" },
          },
          {
            title: "Practical Tips",
            content: "Wear quick-dry clothing and secure footwear with good grip, since the canyoneering route involves cliff jumps and wet rock scrambling.",
          },
        ],
        faqs: [
          { q: "Is the Dumaguete Kawasan canyoneering adventure worth it?", a: "Yes, for travelers based on the southern side wanting a genuinely more convenient departure point for the same cliff-jumping and waterfall rappelling route." },
        ],
      };

    case "is-elnido-coron-expedition-worth-it-cebu":
      return {
        title: "Is the El Nido Private 3-Day Palawan Expedition to Coron Worth It?",
        description: "An honest look at the private 3-day Palawan expedition from El Nido to Coron.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/58f3b0045a3c1e6e5b2ca9594cc8be627b742cfd7eb56100fce81abe9c55a75f.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Traveling by boat between El Nido and Coron over 3 days covers remote island stops that neither standalone destination tour reaches, worth it for travelers wanting the full Palawan expedition experience rather than choosing just one base.",
            tourCard: { slug: "el-nido-private-3-day-palawan-expedition-to-coron", title: "El Nido: Private 3-Day Palawan Expedition to Coron", description: "A private 3-day boat expedition through Palawan from El Nido to Coron.", price: "From $4773", duration: "3 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/58f3b0045a3c1e6e5b2ca9594cc8be627b742cfd7eb56100fce81abe9c55a75f.png" },
          },
          {
            title: "Practical Tips",
            content: "Pack light and water-resistant, since this is a genuine multi-day boat expedition with island camping involved.",
          },
        ],
        faqs: [
          { q: "Is the El Nido to Coron 3-day expedition worth it?", a: "Yes, for travelers wanting the full Palawan experience with remote island stops that neither standalone destination tour reaches." },
        ],
      };

    case "is-bohol-zipbike-plunge-worth-it-cebu":
      return {
        title: "Is the Bohol Adventure from Cebu: Zipbike, Plunge & Thrill Rides Worth It?",
        description: "An honest look at the Bohol zipbike, plunge, and thrill rides adventure from Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c735ac231dfd7f069840fe239bf18399d7b9abce8cc13a20a3ba0c5e3708eef9.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Packing zipbiking, a plunge ride, and other thrill attractions into one Bohol day gives genuine adrenaline variety beyond the standard Chocolate Hills and Loboc River sightseeing most Bohol day trips stick to.",
            tourCard: { slug: "bohol-adventure-from-cebu-zipbike-plunge-thrill", title: "Bohol Adventure from Cebu: Zipbike, Plunge & Thrill Rides", description: "A day of zipbiking, a plunge ride, and thrill attractions in Bohol from Cebu.", price: "From $335", duration: "7.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c735ac231dfd7f069840fe239bf18399d7b9abce8cc13a20a3ba0c5e3708eef9.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Check height and weight restrictions for the thrill rides before booking, since several attractions have safety limits.",
          },
        ],
        faqs: [
          { q: "Is the Bohol Zipbike, Plunge and Thrill Rides adventure worth it from Cebu?", a: "Yes, for travelers wanting genuine adrenaline variety beyond the standard Chocolate Hills and Loboc River sightseeing." },
        ],
      };

    case "is-mactan-island-hopping-worth-it-cebu":
      return {
        title: "Is the Mactan Private Island-Hopping Tour Worth It in Cebu?",
        description: "An honest look at the Mactan private island-hopping tour with snorkeling in Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2515e4404920c1b9b72ff68c6ed7f42c1d8877b69f8860b31a1f45ad87485a1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A private boat and guide covering Mactan's nearby marine sanctuary islands gives genuine flexibility over a shared group tour, with snorkeling over protected reefs reachable without the longer drive south to Oslob, worth it for travelers wanting an easier, half-day island escape.",
            tourCard: { slug: "cebu-mactan-private-island-hopping-tour-with", title: "Cebu: Mactan Private Island-Hopping Tour With Snorkeling", description: "A private island-hopping tour with snorkeling around Mactan, Cebu.", price: "From $949", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d2515e4404920c1b9b72ff68c6ed7f42c1d8877b69f8860b31a1f45ad87485a1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring your own snorkel gear if you have it, though most operators include rental as part of the package.",
          },
        ],
        faqs: [
          { q: "Is the Mactan private island-hopping tour worth it in Cebu?", a: "Yes, for travelers wanting an easier, flexible half-day island escape without the longer drive south to Oslob." },
        ],
      };

    case "is-kalanggaman-island-worth-it-cebu":
      return {
        title: "Is the Kalanggaman Island Day Trip Worth It from Cebu?",
        description: "An honest look at the Kalanggaman Island day trip with transfers from Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/662b1c3f644db89b02636c40c25310af90913159a94719b0fd77da6cbb1729e5.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Kalanggaman's narrow sandbar and turquoise water are genuinely among the best beach scenery in the Visayas, and a day trip with transfers removes the logistics of reaching this remote island yourself, worth it for travelers chasing the Philippines' most photogenic sandbars.",
            tourCard: { slug: "cebu-kalanggaman-island-day-trip-with-transfers", title: "Cebu: Kalanggaman Island Day Trip with Transfers", description: "A day trip to Kalanggaman Island with transfers from Cebu.", price: "From $432", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/662b1c3f644db89b02636c40c25310af90913159a94719b0fd77da6cbb1729e5.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This is a long day given the distance — confirm total travel time with the operator before booking.",
          },
        ],
        faqs: [
          { q: "Is the Kalanggaman Island day trip worth it from Cebu?", a: "Yes, for travelers chasing the Philippines' most photogenic sandbars, with transfers handling the otherwise tricky logistics." }
        ],
      };

    case "is-scenic-flight-bohol-chocolate-hills-worth-it-cebu":
      return {
        title: "Is the Private Scenic Flight over Bohol's Chocolate Hills Worth It?",
        description: "An honest look at the private scenic flight over Bohol's Chocolate Hills from Cebu.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/600ef4624184385aa2edf974ea36d20c6da8e1366d707563f894717bef626274.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Seeing the Chocolate Hills' thousand-plus limestone mounds from the air gives a genuinely different, more complete view of the formation than the ground-level viewpoint most Bohol day trips use, worth it for travelers wanting a memorable aerial perspective rather than the standard ferry-and-bus itinerary.",
            tourCard: { slug: "cebu-private-scenic-flight-over-bohols-chocolate", title: "Cebu: Private Scenic Flight over Bohol's Chocolate Hills", description: "A private scenic flight over the Chocolate Hills in Bohol from Cebu.", price: "From $485", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/600ef4624184385aa2edf974ea36d20c6da8e1366d707563f894717bef626274.png" },
          },
          {
            title: "Practical Tips",
            content: "Book early morning flights for the calmest air and the clearest views over the hills below." }
        ],
        faqs: [
          { q: "Is the scenic flight over Bohol's Chocolate Hills worth it from Cebu?", a: "Yes, for a genuinely different, more complete aerial view of the formation than the standard ground-level viewpoint." }
        ],
      };

    case "is-whale-shark-monkey-sanctuary-turtle-worth-it-cebu":
      return {
        title: "Is the Whale Shark, Monkey Sanctuary and Turtle Snorkeling Tour Worth It?",
        description: "An honest look at the Cebu whale shark, monkey sanctuary and turtle snorkeling combo tour.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8e13a72fc6b5598d6b57e16d731391b0751b850b4989b5110e7dd8127e32c8.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Adding a monkey sanctuary stop and turtle snorkeling to the standard Oslob whale shark experience gives a fuller day of wildlife encounters than the whale shark swim alone, worth it for travelers wanting to maximize animal encounters in one premium outing.",
            tourCard: { slug: "cebu-whale-shark-monkey-sanctuary-turtle", title: "Cebu: Whale Shark, Monkey Sanctuary & Turtle Snorkeling Tour", description: "A combo tour covering whale sharks, a monkey sanctuary and turtle snorkeling in Cebu.", price: "From $2652", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8e13a72fc6b5598d6b57e16d731391b0751b850b4989b5110e7dd8127e32c8.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "As with any Oslob whale shark booking, research the operator's feeding practices if the ethics of the encounter matter to you." }
        ],
        faqs: [
          { q: "Is the whale shark, monkey sanctuary and turtle tour worth it in Cebu?", a: "Yes, for travelers wanting to maximize wildlife encounters in one premium day, beyond the whale shark swim alone." }
        ],
      };

    case "is-wwii-great-raid-tour-worth-it-manila":
      return {
        title: "Is the Manila WWII Great Raid Tour with Expert Guide Worth It?",
        description: "An honest look at Manila's WWII Great Raid tour, covering the famous 1945 Cabanatuan rescue raid.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for WWII history enthusiasts specifically — this tour covers the famous 1945 raid that rescued Allied POWs from a Japanese camp, led by an expert guide who can explain the raid's tactical and historical significance in real depth.",
            tourCard: { slug: "manila-wwii-great-raid-tour-with-expert-guide", title: "MANILA: WWII Great Raid Tour with Expert Guide", description: "A guided tour of the sites connected to the famous 1945 WWII rescue raid near Manila.", price: "From $690", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A guide with genuine depth on the raid's history adds a lot here — ask about the guide's background before booking if historical accuracy matters to you." }
        ],
        faqs: [
          { q: "Is the WWII Great Raid tour worth it in Manila?", a: "Yes, for WWII history enthusiasts wanting real depth on the famous 1945 rescue raid rather than a generic heritage tour." }
        ],
      };

    case "is-holistic-wellness-retreat-tour-worth-it-manila":
      return {
        title: "Is the Manila Holistic Wellness Retreat Tour Worth It?",
        description: "An honest look at Manila's holistic wellness retreat day tour with lunch included.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Worth it if you want a genuine slow-down day rather than more sightseeing — this retreat-style tour focuses on wellness practices and relaxation outside Manila, with lunch included, a real contrast to the city's usual history and food-focused tours.",
            tourCard: { slug: "from-manila-holistic-wellness-retreat-tour-with", title: "From Manila: Holistic Wellness Retreat Tour with Lunch", description: "A holistic wellness retreat day tour from Manila with lunch included.", price: "From $539", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Go in with no fixed agenda — this works best as a genuine break from a busy itinerary rather than another box to check." }
        ],
        faqs: [
          { q: "Is the holistic wellness retreat tour worth it from Manila?", a: "Yes, for travelers wanting a genuine slow-down day of wellness and relaxation, distinct from Manila's usual sightseeing pace." }
        ],
      };

    case "is-happyland-immersion-tour-worth-it-manila":
      return {
        title: "Is the Manila Happyland Immersion Tour Worth It?",
        description: "An honest look at Manila's Happyland community immersion tour with hotel pickup and drop.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Worth it specifically for travelers wanting to understand Manila's full social reality, not just its tourist sights — this is a community immersion tour through Happyland, one of the city's lower-income areas, run respectfully with local guides rather than as spectacle.",
            tourCard: { slug: "manilahappyland-immersion-tour-with-hotel-pick-up", title: "Manila:Happyland Immersion Tour with hotel pick up & drop", description: "A community immersion tour through Manila's Happyland area, with hotel pickup and drop.", price: "From $281", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Approach this with genuine respect and curiosity rather than treating it as a spectacle — ask the guide how the tour supports the local community." }
        ],
        faqs: [
          { q: "Is the Happyland immersion tour worth it in Manila?", a: "Yes, for travelers genuinely interested in understanding Manila's full social reality, approached respectfully rather than as spectacle." }
        ],
      };

    case "is-malacanang-heritage-tour-worth-it-manila":
      return {
        title: "Is the Manila Malacañang Heritage Tour Worth It?",
        description: "An honest look at Manila's Malacañang heritage tour with hotel pickup and drop.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for travelers interested in Philippine political history — Malacañang Palace has been the official residence of Philippine presidents for over a century, and this heritage tour covers its history and architecture with hotel pickup and drop included.",
            tourCard: { slug: "manila-malacanang-heritage-tour-with-hotel-pickup", title: "Manila: Malacañang Heritage Tour with Hotel Pickup & Drop", description: "A heritage tour of Malacañang Palace in Manila with hotel pickup and drop.", price: "From $281", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Confirm access rules in advance, since visits to the presidential palace can be subject to tighter security and schedule changes than standard heritage sites." }
        ],
        faqs: [
          { q: "Is the Malacañang heritage tour worth it in Manila?", a: "Yes, for travelers interested in Philippine political history and the official presidential residence." }
        ],
      };

    case "is-divisoria-binondo-street-food-dare-tour-worth-it-manila":
      return {
        title: "Is the Manila Divisoria & Binondo Street Food Dare Tour Worth It?",
        description: "An honest look at Manila's Divisoria and Binondo street food dare tour.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for adventurous eaters specifically — this tour is framed as a genuine 'dare,' pushing past the usual safe street food stops into Divisoria and Binondo's more challenging local specialties, distinct from a standard, milder food walking tour.",
            tourCard: { slug: "manila-divisoria-binondo-street-food-dare-tour", title: "Manila: Divisoria & Binondo Street Food Dare Tour", description: "An adventurous street food tour through Divisoria and Binondo in Manila.", price: "From $315", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Come with an adventurous palate and an empty stomach — this is framed as a genuine challenge, not a gentle introduction to Filipino street food." }
        ],
        faqs: [
          { q: "Is the Divisoria and Binondo street food dare tour worth it in Manila?", a: "Yes, for adventurous eaters wanting genuinely challenging local street food, beyond a standard, milder food tour." }
        ],
      };

    case "is-bataan-heritage-history-tour-worth-it-manila":
      return {
        title: "Is the Bataan Heritage and History Tour with Lunch Worth It from Manila?",
        description: "An honest look at the full-day Bataan heritage and history tour from Manila, visiting Las Casas Filipinas De Acuzar with lunch.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/748713b59085d73f360a6f1234283a05b8b44f979aaff7a09abf083592ab52df.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for travelers interested in Philippine WWII and colonial history specifically — the Bataan region carries real historical weight, and pairing the restored Spanish-colonial Las Casas Filipinas De Acuzar village with lunch makes for a substantial full-day heritage trip from Manila.",
            tourCard: { slug: "manila-bataan-heritage-and-history-tour-with-lunch", title: "Manila: Bataan Heritage and History Tour with Lunch", description: "A full-day Bataan heritage and history tour from Manila, visiting Las Casas Filipinas De Acuzar with lunch.", price: "From $552", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/748713b59085d73f360a6f1234283a05b8b44f979aaff7a09abf083592ab52df.png" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuinely long day given the distance from Manila, so confirm your pickup time leaves enough buffer for the return drive.",
          },
        ],
        faqs: [
          { q: "Is the Bataan heritage and history tour worth it from Manila?", a: "Yes, for travelers interested in Philippine WWII and colonial history, with a substantial heritage village visit and lunch included." },
        ],
      };

    case "is-urban-charms-gondola-bliss-cityscape-worth-it-manila":
      return {
        title: "Is the Manila Urban Charms & Gondola Bliss Cityscape Tour Worth It?",
        description: "An honest look at the full-day Manila tour combining The Mind Museum and a Makati gondola ride.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4a8d85cae1d790009c8c096d872b8686903a47aede0f63757c3fbcc3ef25de82.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want Manila's modern, polished side rather than its historic districts — pairing The Mind Museum's science exhibits with a scenic gondola ride over Makati gives a genuinely different, family-friendly angle on the city than Intramuros or Binondo.",
            tourCard: { slug: "manila-urban-charms-gondola-bliss-cityscape-tour", title: "Manila Urban Charms & Gondola Bliss Cityscape Tour", description: "A full-day Manila tour combining The Mind Museum and a Makati gondola ride.", price: "From $481", duration: "7 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4a8d85cae1d790009c8c096d872b8686903a47aede0f63757c3fbcc3ef25de82.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for families with kids, since The Mind Museum's exhibits are genuinely interactive and hands-on.",
          },
        ],
        faqs: [
          { q: "Is the Urban Charms and Gondola Bliss cityscape tour worth it in Manila?", a: "Yes, for travelers wanting Manila's modern, family-friendly side rather than its historic districts." },
        ],
      };

    case "is-calatagan-floating-cottage-worth-it-manila":
      return {
        title: "Is the Calatagan Floating Cottage Adventure Worth It from Manila?",
        description: "An honest look at the full-day Calatagan floating cottage adventure from Manila.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/53eca486fbbab73a9801fdb926682c8210d112f79bf6c7a886eaf9a921ba34b6.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a relaxed beach-day alternative to Manila's usual city sightseeing — Calatagan's floating cottages give a genuinely different setting for swimming and marine life viewing than a standard resort beach day.",
            tourCard: { slug: "from-manila-calatagan-floating-cottage-adventure", title: "From Manila: Calatagan Floating Cottage Adventure", description: "A full-day Calatagan floating cottage adventure from Manila.", price: "From $464", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/53eca486fbbab73a9801fdb926682c8210d112f79bf6c7a886eaf9a921ba34b6.png" },
          },
          {
            title: "Practical Tips",
            content: "Bring reef-safe sunscreen and a waterproof bag for your phone, since swimming and marine life viewing are the main activities.",
          },
        ],
        faqs: [
          { q: "Is the Calatagan floating cottage adventure worth it from Manila?", a: "Yes, for travelers wanting a relaxed, genuinely different beach-day setting than a standard resort day." },
        ],
      };

    case "is-mactan-island-hopping-snorkeling-worth-it-cebu":
      return {
        title: "Is the Mactan Private Island-Hopping & Snorkeling Boat Tour Worth It from Cebu?",
        description: "An honest look at the half-day private island-hopping and snorkeling boat tour to Nalusuan Island near Mactan.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1a5e3f8192c4682d5584bce43fe871a377a5d4810755f699d984a4e53234c52b.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if your schedule is tight or you're easing into your Cebu trip — the Gilutungan and Nalusuan marine sanctuary islands near Mactan give a genuinely worthwhile half-day of snorkeling and island-hopping without the long drive south or a ferry commitment to Bohol.",
            tourCard: { slug: "mactan-private-island-hopping-snorkeling-boat-tour", title: "Mactan: Private Island-Hopping & Snorkeling Boat Tour", description: "A half-day private island-hopping and snorkeling boat tour to Nalusuan Island near Mactan.", price: "From $380", duration: "6 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1a5e3f8192c4682d5584bce43fe871a377a5d4810755f699d984a4e53234c52b.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good choice for a shorter first or last day in Cebu, when a full-day trip to Oslob or Bohol doesn't fit your schedule.",
          },
        ],
        faqs: [
          { q: "Is the Mactan island-hopping and snorkeling tour worth it from Cebu?", a: "Yes, for travelers with a tight schedule wanting a genuinely worthwhile half-day without the long drive or ferry commitment of Oslob or Bohol." },
        ],
      };

    default:
      return null;
  }
}
