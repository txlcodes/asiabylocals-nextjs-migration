// Taiwan (Taipei) authority pages (2026-10). Same CityInfoData shape as
// hongkongInfoContent.ts / cityInfoContent.ts. Taipei launched with 157 live
// tours and zero authority pages — this is the first batch, 15 pages.
// Reached via getTaiwanInfoContent() -> getCityInfoContent(). Every tourCard
// slug is taken from the live tour list: GET /api/public/tours?country=Taiwan&city=Taipei&status=approved
import type { CityInfoData } from './cityInfoContent';

export function getTaiwanInfoContent(slug: string): CityInfoData | null {
  switch (slug) {
    case "best-time-to-visit-taipei":
      return {
        title: "Best Time to Visit Taipei (2026): Weather, Typhoons and Crowds Month by Month",
        description: "Taipei's weather is mild but humid most of the year, with a real typhoon risk from July through October. Here's when to actually go.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6372d948037878a6e34ad1f4372d7b7e8d465401e9e5117513061493b6cf362f.jpg",
        fastFacts: [
          { icon: "Sun", label: "Best overall window", value: "October to December — drier, cooler, lower typhoon risk" },
          { icon: "AlertTriangle", label: "Typhoon season", value: "July to October, peaking August-September" },
          { icon: "CloudRain", label: "Wettest months", value: "May to June (plum rain season, 'meiyu')" },
          { icon: "Thermometer", label: "Coolest months", value: "December to February, 12-18°C, occasional cold fronts" },
        ],
        sections: [
          {
            title: "October to December Is the Safest, Most Comfortable Window",
            content: "Taipei's autumn is the period most visitors end up happiest with: typhoon season is winding down by late October, humidity drops out of the oppressive summer range, and daytime temperatures settle into a comfortable low-to-mid 20s°C. Rainfall is lower than spring or summer, and the light is generally clearer, which matters if you're planning a Jiufen or Yangmingshan day trip where views are the whole point. This window also lines up with the city's own seasonal food calendar — persimmon season in the hills around Taipei, and the cooler evenings that make a night market crawl through Shilin or Raohe genuinely pleasant rather than a sweat-soaked errand.\n\nThe tradeoff is that this is also when most other travelers are thinking the same thing, so book Jiufen day-trip transport and any timed-entry tickets (Taipei 101, the National Palace Museum) a few days ahead rather than assuming same-day availability.",
          },
          {
            title: "Why Summer (June-September) Carries Real Typhoon Risk, Not Just Heat",
            content: "June through September in Taipei is hot and humid — daytime highs regularly in the low-to-mid 30s°C with afternoon humidity that makes it feel hotter still — but the bigger planning issue is typhoon season, which runs roughly July through October and peaks in August and September. A direct hit doesn't just mean rain: Taiwan issues work-and-school suspension orders for the whole city when a typhoon is expected to make a close pass, which shuts down the MRT above-ground sections, outdoor attractions, cable cars like Maokong, and most day-trip transport to Jiufen or Yangmingshan for at least a day. Trips during this window should build in at least one flexible day and avoid stacking a single must-see activity (a mountain day trip, a specific food tour) into the only day you have.\n\nThe upside: this is also when hotel rates are softest, and indoor attractions — the National Palace Museum, Taipei 101's indoor observatory, the city's dense indoor food scene — are entirely unaffected by a storm.",
            tourCard: { slug: "taipei-city-highlights-tour-with-taipei-101", title: "Taipei: City Highlights Tour with Taipei 101 Observatory", description: "An indoor-heavy highlights loop that still works on a rainy or storm-adjacent day.", price: "From $89", duration: "9 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png" },
          },
          {
            title: "Spring's Plum Rain and Winter's Mild, Overcast Cool",
            content: "May and June bring Taiwan's 'meiyu' or plum rain season — a stretch of persistent, often heavy rain driven by a seasonal front, distinct from a typhoon in that it's steady drizzle and downpours rather than a single storm system. It's workable if you don't mind an umbrella as a daily accessory, but it's not the season to count on clear Yangmingshan or Jiufen views.\n\nWinter (December-February) is mild by most standards — daytime highs of 12-18°C, rarely colder — but Taipei's basin geography traps humidity and cloud cover, so expect more grey, drizzly days than genuinely cold ones. It's a reasonable time to visit if your priority is indoor food culture and museums over hiking and lookout points, and hotel rates tend to be gentler outside the Lunar New Year period itself, which shifts year to year and briefly shuts many local businesses.",
          },
        ],
        faqs: [
          { q: "What is the best month to visit Taipei?", a: "November is generally the strongest single month: typhoon season has largely wound down, humidity is lower, and daytime temperatures sit in a comfortable low-to-mid 20s°C range." },
          { q: "When is Taiwan's typhoon season?", a: "Roughly July through October, peaking in August and September. A direct hit can suspend work, school, the MRT's above-ground sections and most day-trip transport for a day or more, so build flexibility into trips during this window." },
          { q: "Is Taipei humid year-round?", a: "Mostly yes — even winter carries noticeable humidity because of the city's basin geography. Summer (June-September) is the most oppressive stretch; autumn (October-December) is the driest comfortable window." },
          { q: "What is Taiwan's plum rain season?", a: "A period of persistent rain, called 'meiyu', typically in May and June, driven by a seasonal weather front rather than a single storm. It's distinct from typhoon season but equally worth planning around if clear skies matter to your itinerary." },
        ],
      };

    case "things-to-do-in-taipei":
      return {
        title: "25+ Best Things to Do in Taipei (2026): The Complete List",
        description: "From Taipei 101 and Longshan Temple to night markets and Jiufen — the real list of what's worth your time in Taipei, organized by how much time you have.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        fastFacts: [
          { icon: "Building", label: "Top landmark", value: "Taipei 101 Observatory" },
          { icon: "Landmark", label: "Best day trip", value: "Jiufen's old mountain streets and teahouses" },
          { icon: "Utensils", label: "Don't skip", value: "A proper night market crawl — Shilin, Raohe or Ningxia" },
          { icon: "Mountain", label: "Free afternoon", value: "Elephant Mountain (Xiangshan) for the classic Taipei 101 skyline shot" },
        ],
        sections: [
          {
            title: "The Essentials: What Everyone Should Do At Least Once",
            content: "**Taipei 101** anchors the Xinyi district and is the obvious starting point — once the world's tallest building, it still holds one of the better city views in Asia from its 89th-floor observatory, and the tuned mass damper visible through glass on one of the upper floors is a genuinely interesting piece of engineering most visitors have never seen in person. Pair a Taipei 101 visit with a short hike up **Elephant Mountain (Xiangshan)** nearby, which gives the reverse view — the tower itself lit up against the Taipei skyline — and is free, requiring only a steep but short climb up stone steps.\n\nFor religious and historic sites, **Longshan Temple** in Wanhua is the most atmospheric: a working Buddhist and Taoist temple founded in 1738, still busy with locals burning incense and praying rather than staged for tourists. Combine it with a walk through **Dadaocheng** and **Dihua Street**, Taipei's old merchant quarter of herbal medicine shops, dried-goods stalls and restored Qing-and-Japanese-era shophouses.",
            tourCard: { slug: "taipei-longshan-temple-dihua-street-taipei-101", title: "Taipei: Longshan Temple, Dihua Street & Taipei 101 Tour", description: "Longshan Temple, the Dadaocheng old quarter and Taipei 101 in one guided loop.", price: "From $466", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c6e6382cd4e43257d35e28c523c9ac75b5c4bd79122f4ce9656a2ca3ef3fbd4.png" },
          },
          {
            title: "Night Markets: Taipei's Real Evening Culture",
            content: "Night markets are not a tourist add-on in Taipei, they're how a large part of the city actually eats dinner. **Shilin Night Market** is the biggest and most famous, sprawling across a covered market building and surrounding streets near Jiantan MRT station, with everything from giant fried chicken cutlets to stinky tofu. **Raohe Street Night Market**, entered through a dramatic temple gate, is more compact and widely considered to have a stronger food-to-tourist-trap ratio. **Ningxia Night Market** is smaller again and leans harder into Taiwanese comfort-food classics — oyster omelets, braised pork rice, herbal soups — in a tighter, more walkable footprint than Shilin's sprawl.\n\nNone of these require a guide to enjoy, but a guided food walk is worth it on a first visit specifically to get past the language barrier at stalls and to avoid wasting stomach space on the wrong first few dishes.",
            tourCard: { slug: "taipei-2-hour-raohe-night-market-walking-tour", title: "Taipei: 2-Hour Raohe Night Market Walking Tour", description: "A guided walk through Raohe's stalls with a local pointing out what's actually good.", price: "From $78", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9a93e9c213f8958b4ec19e656eddff00cf009f5799d4da38df6f883acb67576b.png" },
          },
          {
            title: "Jiufen and the Northeast Coast: A Half-Day Out of the City",
            content: "**Jiufen**, a former gold-mining town built into a steep hillside about an hour from Taipei, is famous for its narrow lantern-lit old street and the teahouses that inspired comparisons to Hayao Miyazaki's *Spirited Away* — the resemblance is more atmosphere than direct reference, but it's real enough that the town draws heavy crowds, especially on weekends and holidays. Go on a weekday if your schedule allows it; the alleys are narrow enough that weekend crowds genuinely slow movement to a shuffle.\n\nMost day trips pair Jiufen with **Shifen**, where you can release your own sky lantern over the old train tracks, and sometimes **Yehliu Geopark**, known for its wind-and-wave-carved rock formations including the famous 'Queen's Head'. Budget a full day for the combination rather than trying to rush all three.",
            tourCard: { slug: "from-taipei-jiufen-and-shifen-day-trip-with-guide", title: "From Taipei: Jiufen and Shifen Day Trip with Guide Bus Tour", description: "A guided day covering Jiufen's old street and Shifen's lantern release and waterfall.", price: "From $62", duration: "7.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e47d3f0f962cc7bd362da4d85a5ae1f321fceebb78a91f3c8ffaa921ddf757.jpg" },
          },
          {
            title: "If You Have More Time: Hot Springs, Tea Culture and the Mountains",
            content: "**Beitou**, a 20-minute MRT ride from the city center, has been a hot-spring district since the Japanese colonial era, with both public bathhouses and private hotel springs fed by the same geothermal valley that still steams visibly at Beitou Thermal Valley. **Maokong**, reachable by a scenic gondola from Taipei Zoo station, is a tea-growing hillside with open-air teahouses looking back over the city — a slower, greener contrast to the Xinyi skyline.\n\nFor hikers, **Yangmingshan National Park** sits inside the city's administrative boundary yet feels like a different province entirely, with sulfur vents, grassland trails and seasonal flower blooms. See our dedicated guides to Jiufen, Beitou, Maokong and Yangmingshan for the specifics on each.",
            tourCard: { slug: "from-taipei-private-maokong-gondola-tea-culture", title: "From Taipei: Private Maokong Gondola & Tea Culture Day Tour", description: "The gondola ride up and a proper tea-tasting stop in the hills above the city.", price: "From $546", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4582daf2ac14268b503fdf943a54e9cf5b7f442c689b80a04ef2d861aca7a428.jpeg" },
          },
        ],
        faqs: [
          { q: "What is Taipei's number one attraction?", a: "Taipei 101 is the single most-visited landmark, mainly for the 89th-floor observatory view and the visible tuned mass damper, but Longshan Temple and the night markets are close behind for what locals consider essential." },
          { q: "Is one day enough to see Taipei?", a: "You can cover Taipei 101, a temple or old-quarter walk and one night market in a focused single day, but Taipei rewards 3+ days once you add Jiufen, Beitou's hot springs and Yangmingshan." },
          { q: "What is there to do in Taipei besides shopping?", a: "A great deal: Taipei 101 and Elephant Mountain's skyline views, Longshan Temple, night market food crawls, Jiufen's old street, Beitou's hot springs, and Maokong's tea-growing hills reached by gondola." },
          { q: "Is Taipei good for a short layover?", a: "Yes — Taoyuan Airport is roughly 40-50 minutes from the city center by MRT, and Taipei 101 plus a night market can realistically fit into a single layover day of 10+ hours." },
        ],
      };

    case "taipei-travel-guide-2026":
      return {
        title: "Taipei Travel Guide 2026: Everything You Need to Know Before You Go",
        description: "A practical first-time guide to Taipei — entry rules, money, getting around, language and what makes this city different from mainland China.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6372d948037878a6e34ad1f4372d7b7e8d465401e9e5117513061493b6cf362f.jpg",
        fastFacts: [
          { icon: "Globe", label: "Entry", value: "Most Western and many Asian nationalities visa-free, 30-90 days depending on passport" },
          { icon: "DollarSign", label: "Currency", value: "New Taiwan Dollar (TWD/NT$)" },
          { icon: "Train", label: "Getting around", value: "MRT subway, buses — EasyCard covers all of it" },
          { icon: "MessageCircle", label: "Languages", value: "Mandarin Chinese and Taiwanese Hokkien widely spoken; English limited outside tourist areas" },
        ],
        sections: [
          {
            title: "Entry Rules: Who Needs a Visa, and the Arrival Card",
            content: "Taiwan runs one of the more generous visa-free regimes in Asia for a wide range of nationalities. Citizens of the United States, Canada, the United Kingdom, most of the EU, Australia, New Zealand, Japan and South Korea, among others, can enter visa-free for up to 90 days. Several Southeast Asian nationalities, including Thailand, Brunei and the Philippines, have had a shorter visa-free trial extended into 2026 as well, typically for 14 days. Regardless of visa-free status, every visitor needs a passport valid well beyond the planned stay and must complete Taiwan's online **Arrival Card (TWAC)** within three days before landing — this is a straightforward form, not a visa application, but skipping it can cause delays at immigration.\n\nTaiwan's entry system is entirely separate from mainland China's and from Hong Kong's — don't assume any exemption or visa from one covers the others if your trip spans more than one.",
          },
          {
            title: "Money, Cards and the EasyCard",
            content: "The **New Taiwan Dollar (TWD, often written NT$)** is the local currency. Credit cards are widely accepted in malls, hotels and chain restaurants, but a large share of night market stalls, small eateries and local shops are cash-only or prefer it, so carry some NT$ rather than assuming card payment everywhere. The single most useful purchase for any visitor is an **EasyCard** — a rechargeable contactless smart card that covers the MRT, city buses, many convenience store purchases, and bike-share docks, functionally the same role Hong Kong's Octopus or Japan's Suica play in their own cities.\n\nTipping is not expected in Taiwan — restaurants often add a 10% service charge automatically on larger bills, and further tipping beyond that is unusual rather than appreciated.",
          },
          {
            title: "Getting Around: The MRT and EasyCard Do Most of the Work",
            content: "Taipei's **MRT** subway system is clean, frequent, and easy for a first-time visitor to navigate without local help — stations are signed in English as well as Chinese, announcements are bilingual, and a direct line connects **Taoyuan International Airport** to the city center in roughly 40-50 minutes. Buy an EasyCard at any MRT station or convenience store on arrival and top it up at station machines or 7-Eleven counters; tapping in and out is faster than buying single-journey tickets for every ride, especially if you're adding a few day trips to Jiufen or Beitou that start from an MRT station.\n\nTaxis are plentiful, metered and reasonably priced, though language can be a barrier outside the tourist core — having your destination written in Chinese characters (most hotels will do this for you) smooths this out considerably. Scooters are everywhere and part of the city's texture, but renting one as a short-term visitor without a Taiwan-recognized license is legally complicated and not advisable.",
            tourCard: { slug: "airport-transfer-from-tpe-airport-to-taipei-city", title: "Airport Transfer: From TPE Airport to Taipei City", description: "A private transfer that skips the MRT learning curve on arrival day.", price: "From $121", duration: "1.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eba596335b324cca4d31cd6ee96c04a55d022a8989e855f46c20a540be7bc9b8.jpg" },
          },
          {
            title: "Language, Food and Everyday Etiquette",
            content: "**Mandarin Chinese** is the official and dominant language, with **Taiwanese Hokkien** widely spoken among older generations and in daily life, especially outside the city center. English is taught in schools and spoken by many younger residents and in hospitality settings, but it's noticeably less universal than in Hong Kong or Singapore — menus at smaller local eateries and night market stalls are often Chinese-only, which is part of why a guided food tour is worth it on a first visit.\n\nNight market food culture, dim-sum-adjacent dumpling houses and genuinely excellent bubble tea (invented in Taiwan, with competing claims between a Taichung and a Tainan teahouse over who did it first) define Taipei's food identity more than formal restaurants do. Taipei is dense and efficient but generally warmer and more patient with visitors than some other major Asian cities — locals are often willing to help with directions even through a language gap.",
          },
        ],
        faqs: [
          { q: "Do I need a visa for Taiwan?", a: "Most Western nationalities and many Asian ones do not — Taiwan's visa-free regime covers the US, UK, most of the EU, Australia, New Zealand, Japan and South Korea for up to 90 days, with some Southeast Asian nationalities on a shorter extended trial. Everyone must complete the online Arrival Card before landing regardless." },
          { q: "What currency does Taiwan use?", a: "The New Taiwan Dollar (TWD/NT$). Credit cards are widely accepted in malls and hotels, but cash is still preferred or required at many night market stalls and small local eateries." },
          { q: "Is English spoken in Taipei?", a: "To a moderate degree — younger residents and hospitality staff often speak some English, but it's less universal than in Hong Kong or Singapore, and many night market and local-eatery menus are Chinese-only." },
          { q: "Is Taiwan the same as mainland China for visa purposes?", a: "No. Taiwan runs its own entirely separate immigration and visa system. A mainland China or Hong Kong visa or exemption does not apply to Taiwan, and vice versa." },
        ],
      };

    case "taipei-1-day-itinerary":
      return {
        title: "The Perfect 1-Day Taipei Itinerary (2026): What's Actually Possible",
        description: "A realistic single-day Taipei itinerary built around Taipei 101, a temple walk and a night market dinner — honest about what fits and what doesn't.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        sections: [
          {
            title: "Morning: Longshan Temple and the Old Quarter",
            content: "Start at **Longshan Temple** in Wanhua — it's at its most atmospheric early, before tour groups arrive, with locals already burning incense and praying. From there, walk or take a short MRT ride to **Dadaocheng and Dihua Street**, the old merchant quarter of herbal medicine shops and restored shophouses, for an hour of unhurried wandering and maybe a Taiwanese tea or snack stop.",
            tourCard: { slug: "taipei-dadaocheng-dihua-street-temple-walking-tour", title: "Taipei: Dadaocheng & Dihua Street & Temple Walking Tour", description: "A guided morning loop through the old quarter and a working temple.", price: "From $39", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg" },
          },
          {
            title: "Midday: Taipei 101 and Elephant Mountain",
            content: "Head to Xinyi district for **Taipei 101**'s 89th-floor observatory, timing it for a clear-weather window if the forecast allows — the city view is the whole point, and a hazy or rainy day blunts it. Afterward, if you still have energy, climb **Elephant Mountain (Xiangshan)** a short walk from the tower: a steep but short set of stone steps that rewards you with the classic reverse shot of Taipei 101 against the skyline, best around late afternoon or just before sunset.",
            tourCard: { slug: "taipei-city-landmarks-taipei-101-express-din-tai", title: "Taipei: City Landmarks, Taipei 101 Express & Din Tai Fung", description: "Fast-track Taipei 101 access bundled with a city landmarks loop and a Din Tai Fung meal.", price: "From $477", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6372d948037878a6e34ad1f4372d7b7e8d465401e9e5117513061493b6cf362f.jpg" },
          },
          {
            title: "Evening: A Night Market Dinner",
            content: "Close the day at a night market — **Raohe** if you want something more compact and food-focused, **Shilin** if you want the full sprawling experience with more browsing alongside the eating. Either way, go hungry and order small portions from several stalls rather than filling up on the first thing you see.\n\n**The honest tradeoff of a one-day itinerary:** you will not have time to add Jiufen, Beitou's hot springs, or a proper museum visit. If any of those matter more than the temple-to-tower-to-market loop above, swap this plan rather than cramming — Taipei genuinely rewards a 3-day trip; see our 3-day itinerary for the fuller version.",
            tourCard: { slug: "taipei-private-night-market-food-tour", title: "Taipei: Private Night Market Food Tour", description: "A guided evening crawl that gets past the language barrier at the stalls.", price: "From $176", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8daab221e31cf4b4164f0555ebea8bc61021f2fd4f1f8f934d28876f7386ed10.jpg" },
          },
        ],
        faqs: [
          { q: "Can you see Taipei in one day?", a: "You can realistically cover Longshan Temple, the Dadaocheng old quarter, Taipei 101 and a night market dinner in one focused day. Jiufen, Beitou and the museums won't fit — those need additional days." },
          { q: "What's the best order for a Taipei day trip?", a: "Longshan Temple and the old quarter in the morning before crowds build, Taipei 101 around midday, Elephant Mountain in late afternoon for the skyline light, then a night market for dinner." },
          { q: "Is Taipei 101 worth doing if I only have one day?", a: "Yes, if the weather forecast is clear — the observatory view is the single highest-value stop for a short visit, and it pairs naturally with the free Elephant Mountain hike nearby." },
        ],
      };

    case "taipei-3-day-itinerary":
      return {
        title: "The Perfect 3-Day Taipei Itinerary (2026): A Full, Realistic Plan",
        description: "Three days gives Taipei enough room for the city core, a Jiufen day trip and Beitou's hot springs — here's how to structure it.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e47d3f0f962cc7bd362da4d85a5ae1f321fceebb78a91f3c8ffaa921ddf757.jpg",
        sections: [
          {
            title: "Day 1: The City Core — Temples, Taipei 101 and a Night Market",
            content: "Follow the one-day plan as your first day: Longshan Temple and Dadaocheng in the morning, Taipei 101 and Elephant Mountain around midday and late afternoon, a night market for dinner. This front-loads the headline sights and leaves days two and three free to go further out without rushing.",
          },
          {
            title: "Day 2: Jiufen, Shifen and the Northeast Coast",
            content: "Dedicate a full day to **Jiufen**'s lantern-lit old street and teahouses, paired with **Shifen** for a sky lantern release over the old train tracks. Go early and, if your schedule allows any flexibility at all, pick a weekday — Jiufen's narrow alleys genuinely struggle under weekend and holiday crowd volume. Some day-trip itineraries also add **Yehliu Geopark**'s wind-carved coastal rock formations; decide whether you want the fuller three-stop version or a more relaxed two-stop day before booking.",
            tourCard: { slug: "taipei-jiufen-half-day-trip-with-guide-bus-tour", title: "Taipei: Jiufen Half-Day Trip with Guide │Bus Tour", description: "A focused half-day to Jiufen if you'd rather spend the rest of the day elsewhere.", price: "From $33", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8634492ea2e010718b8cf7d39aa8ab9183b537c586c805fb935f62fbcdef5e35.jpg" },
          },
          {
            title: "Day 3: Beitou's Hot Springs and Yangmingshan",
            content: "Spend your final day in Taipei's volcanic north. **Beitou**, a short MRT ride from the city center, has been a hot-spring resort district since the Japanese colonial era, with both public bathhouses and private hotel springs. Combine it with **Yangmingshan National Park**, sitting inside the city limits but feeling like a different province, with sulfur vents, grassland trails and seasonal flower blooms depending on the month.\n\nIf you have any energy left on the evening of day three, Ningxia or Shilin night market is a good way to close the trip with one more round of local food before you fly out.",
            tourCard: { slug: "from-taipei-beitou-tamsui-day-tour-with-a-hot", title: "From Taipei: Beitou & Tamsui Day Tour with a Hot Spring Bath", description: "The Beitou hot spring district paired with the Tamsui riverside, including a bath.", price: "From $348", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/84536ba39b45cab8a028a2a8ef621b01dd6d33e49f49a01e4ab5e73b0432cc8a.jpg" },
          },
          {
            title: "If You Have a 4th Day: Taroko Gorge or Sun Moon Lake",
            content: "A fourth day opens up a genuine day trip further afield — either **Taroko Gorge** near Hualien on the east coast by high-speed rail, or **Sun Moon Lake** in the central mountains — both long but doable days, or better as an overnight if your schedule allows it. Either is a clean, self-contained add-on rather than something to squeeze into the three-day core above.",
          },
        ],
        faqs: [
          { q: "Is 3 days enough for Taipei?", a: "Yes, for a well-rounded first visit — the city core's temples and Taipei 101, a full day for Jiufen and Shifen on the northeast coast, and a day in Beitou's hot springs and Yangmingshan covers Taipei's genuinely different sides without rushing." },
          { q: "Should I add Taroko Gorge to a 3-day Taipei trip?", a: "Only as a 4th day or a separate overnight, not instead of one of the three core days above — Taroko Gorge is a worthwhile but long day trip by high-speed rail and shouldn't eat into Jiufen or Beitou time." },
          { q: "What's the best day to visit Jiufen?", a: "Any weekday, if you can choose — the old street's narrow alleys get noticeably more crowded on weekends and around public holidays. Arrive earlier in the day regardless." },
        ],
      };

    case "taiwan-visa-guide-for-tourists":
      return {
        title: "Taiwan Visa Guide 2026: Who Needs One, Who Doesn't, and the Arrival Card",
        description: "Taiwan runs a generous, separate visa-free regime from mainland China. Here's who can enter without a visa, for how long, and what the online Arrival Card actually requires.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6372d948037878a6e34ad1f4372d7b7e8d465401e9e5117513061493b6cf362f.jpg",
        fastFacts: [
          { icon: "Clock", label: "US / Canada / UK / most EU / Australia / NZ / Japan / South Korea", value: "Up to 90 days visa-free" },
          { icon: "Clock", label: "Singapore / Malaysia and some others", value: "Up to 30 days visa-free" },
          { icon: "Clock", label: "Thailand / Brunei / Philippines", value: "14-day visa-free trial, extended into 2026" },
          { icon: "FileText", label: "Mandatory for everyone", value: "Online Taiwan Arrival Card (TWAC), completed within 3 days before arrival" },
        ],
        sections: [
          {
            title: "Who Can Enter Visa-Free, and for How Long",
            content: "Taiwan's visa-free list is broad for a country its size. **United States, Canada, United Kingdom, Japan, South Korea, Australia, New Zealand** and most **European Union** nationalities can enter visa-free for up to **90 days**. A number of other nationalities, including **Singapore and Malaysia**, get a shorter **30-day** visa-free allowance. Taiwan has also extended a trial visa-free entry program for **Thailand, Brunei and the Philippines** covering stays of up to **14 days**, running through July 2026 at the time of writing — check the current status before booking if you're traveling on one of these passports, since trial programs can be adjusted or made permanent.\n\nIf your nationality isn't covered by any of these arrangements, you'll need to apply for a visa through a Taiwan representative office in advance; this cannot be arranged on arrival.",
          },
          {
            title: "The Taiwan Arrival Card (TWAC) Is Mandatory for Everyone",
            content: "Regardless of visa-free status, every visitor must complete the **Taiwan Arrival Card (TWAC)** online, within **three days** before landing. This is a straightforward digital form covering passport details, flight information and a Taiwan contact address, not a visa application or a payment — but it's a hard requirement, and arriving without having completed it can cause delays or complications at the immigration counter. Complete it through Taiwan's official immigration portal rather than a third-party site charging a service fee for something free to do directly.\n\nPassports should be valid well beyond the planned stay, and immigration officers can ask for proof of onward travel, so keep a return or connecting flight itinerary accessible rather than only in email.",
          },
          {
            title: "Taiwan's Entry System Is Separate From China's and Hong Kong's",
            content: "This is the detail that trips up travelers combining a multi-stop Asia itinerary: Taiwan, mainland China and Hong Kong each run their own, entirely separate immigration systems. A visa-free allowance or visa for one does not extend to either of the others. If your trip includes more than one of these, treat each as its own entry requirement from the start, with its own arrival card or visa process, rather than assuming one covers the trip.",
          },
        ],
        faqs: [
          { q: "Do Americans need a visa for Taiwan?", a: "No — US citizens can enter visa-free for up to 90 days, but must still complete the online Taiwan Arrival Card within three days before arrival." },
          { q: "What is the Taiwan Arrival Card?", a: "A mandatory online form, separate from any visa, that every visitor completes within three days before landing. It covers passport, flight and contact details and is free through Taiwan's official immigration portal." },
          { q: "Do Southeast Asian travelers need a visa for Taiwan?", a: "It depends on nationality — Singapore and Malaysia get 30 days visa-free, while Thailand, Brunei and the Philippines are on an extended 14-day visa-free trial through July 2026. Check current status before booking since trial programs can change." },
          { q: "Is a Taiwan visa the same as a China visa?", a: "No. Taiwan, mainland China and Hong Kong each run entirely separate immigration systems. A visa or exemption for one does not cover the others." },
        ],
      };

    case "taipei-101-tickets-guide":
      return {
        title: "Taipei 101 Observatory Tickets Guide 2026: Prices, Floors and What's Worth Booking",
        description: "What Taipei 101's observatory actually costs, the difference between the 89th-floor deck and the premium options, and whether an express ticket is worth paying for.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        fastFacts: [
          { icon: "Ticket", label: "Standard 89F Observatory", value: "Roughly NT$600 / US$19 per adult" },
          { icon: "Ticket", label: "89F + 101F combo", value: "Roughly US$28 per adult" },
          { icon: "Star", label: "Fast-track 89F", value: "Roughly US$36, skips the general entry queue" },
          { icon: "MapPin", label: "Note", value: "Ticket counter temporarily relocated to the 1st floor of the Office Tower as of July 2026" },
        ],
        sections: [
          {
            title: "What You're Actually Paying For",
            content: "The main **89th-floor Observatory** is the standard ticket almost everyone buys, giving an enclosed, climate-controlled 360-degree view of Taipei from roughly 390 metres up, along with a close look at the building's famous **tuned mass damper** — a giant steel sphere suspended between the 87th and 92nd floors that counteracts building sway during typhoons and earthquakes, visible through glass and genuinely one of the more interesting pieces of structural engineering open to the public anywhere. A combo ticket extending access to the **101st floor** outdoor-adjacent deck costs more but adds a higher, more exposed vantage point for visitors who want it.\n\nA premium outdoor experience, marketed as a 'Skyline' ticket, takes small groups onto an open-air platform near the top for a meaningfully higher price than the standard deck — worth it only if an open-air photo opportunity specifically matters to you, since the enclosed 89F deck already delivers the main view.",
          },
          {
            title: "Standard, Combo and Fast-Track Pricing",
            content: "As of 2026, the standard **89th-floor Observatory** ticket runs roughly **NT$600, around US$19** per adult. A combo covering both the **89F and 101F** decks runs closer to **US$28**. A **fast-track 89F** ticket, which skips the general ticket-counter queue, costs roughly **US$36** — worth considering on weekends or during peak tourist months (October-December) when the standard line can run long, less necessary on a quiet weekday morning.\n\nBundled packages combining the observatory ticket with a Taipei MRT day pass and a stored-value EasyCard are also sold, which make sense if you haven't already bought an EasyCard for the rest of your trip and plan to use the MRT heavily that day.",
            tourCard: { slug: "taipei-city-highlights-tour-with-taipei-101", title: "Taipei: City Highlights Tour with Taipei 101 Observatory", description: "Observatory access bundled into a guided city highlights day, without a separate ticket-counter stop.", price: "From $89", duration: "9 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png" },
          },
          {
            title: "Timing, the Entrance Relocation and What to Pair It With",
            content: "As of July 2026, the **ticket counter and entrance** were temporarily relocated to the **1st floor of the Office Tower** rather than the mall-level entrance most guides and signage still reference — worth checking the official site for the current entry point on the day of your visit rather than relying on an older map. For the clearest views, aim for a clear-weather morning or the hour before sunset; midday haze is common in warmer months.\n\nPair the visit with the **Elephant Mountain (Xiangshan)** hike nearby for the reverse shot — the tower itself against the skyline — which is free and takes most visitors well under an hour round trip.",
          },
        ],
        faqs: [
          { q: "How much does the Taipei 101 Observatory cost?", a: "The standard 89th-floor deck is roughly NT$600, about US$19 per adult. A combo adding the 101st floor runs closer to US$28, and fast-track entry costs roughly US$36." },
          { q: "Is Taipei 101's fast-track ticket worth it?", a: "On weekends or during peak season (October-December), yes — the standard queue can run long. On a quiet weekday, the time saved is usually minor." },
          { q: "What is the tuned mass damper at Taipei 101?", a: "A giant steel sphere suspended inside the building between the 87th and 92nd floors that counteracts sway from wind and earthquakes. It's visible through glass from inside the observatory and is one of the tower's most distinctive features beyond the view itself." },
          { q: "Where is the Taipei 101 Observatory entrance?", a: "As of July 2026, the ticket counter and entrance were temporarily moved to the 1st floor of the Office Tower rather than the previous mall-level entrance — check the official site for the current entry point before your visit." },
        ],
      };

    case "taipei-mrt-easycard-guide":
      return {
        title: "Taipei MRT and EasyCard Guide 2026: How to Get Around Without the Confusion",
        description: "What an EasyCard actually costs, where to buy one, and how Taipei's MRT system covers almost everywhere a first-time visitor needs to go.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eba596335b324cca4d31cd6ee96c04a55d022a8989e855f46c20a540be7bc9b8.jpg",
        fastFacts: [
          { icon: "CreditCard", label: "EasyCard cost", value: "Roughly NT$100 for the card itself, no deposit required for most versions" },
          { icon: "Train", label: "Airport to city", value: "Taoyuan Airport MRT, roughly 40-50 minutes to Taipei Main Station" },
          { icon: "MapPin", label: "Where to buy", value: "Any MRT station counter or vending machine, or 7-Eleven and other convenience stores" },
          { icon: "DollarSign", label: "Discount", value: "EasyCard fares are roughly 20% cheaper than single-journey paper tickets on the MRT" },
        ],
        sections: [
          {
            title: "What the EasyCard Actually Is and Why You Want One",
            content: "The **EasyCard** is a rechargeable contactless smart card that covers the Taipei MRT, city buses, many convenience stores and fast-food chains, and bike-share docks across the city — functionally the same role Hong Kong's Octopus card or Japan's Suica play in their own transit systems. Tapping in and out at MRT turnstiles is faster than buying a single-journey paper ticket every ride, and EasyCard fares are discounted roughly 20% compared to paying with cash or paper tickets on the MRT, so it pays for itself quickly on anything beyond a single short visit.\n\nIt isn't strictly mandatory — paper tickets exist for every MRT journey — but given how often a multi-day visitor taps through a station or boards a bus, almost everyone recommends getting one on arrival rather than dealing with ticket machines repeatedly.",
          },
          {
            title: "Where to Buy and Top Up",
            content: "EasyCards are sold at **any MRT station's customer service counter or vending machine**, including at Taoyuan Airport's MRT station on arrival, as well as at **7-Eleven, Family Mart and other convenience store chains** found on nearly every block in the city. The card itself typically costs a flat fee with no refundable deposit on standard versions, which simplifies things compared to transit cards elsewhere that require a deposit return process before leaving.\n\nTopping up is just as easy: MRT station add-value machines, convenience store counters, and increasingly mobile top-up through a linked app all work. Keep a rough mental tally of your balance on a multi-day trip so you're not caught with an empty card at a turnstile.",
            tourCard: { slug: "airport-transfer-from-tpe-airport-to-taipei-city", title: "Airport Transfer: From TPE Airport to Taipei City", description: "A private transfer for arrival day, before you've set up an EasyCard for independent MRT travel.", price: "From $121", duration: "1.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eba596335b324cca4d31cd6ee96c04a55d022a8989e855f46c20a540be7bc9b8.jpg" },
          },
          {
            title: "The MRT System Itself: What It Covers and Doesn't",
            content: "Taipei's MRT network is clean, frequent and signed bilingually in Chinese and English, with announcements in both languages plus Taiwanese and Hakka on some lines. It covers the city core comprehensively, including a direct line to **Taoyuan International Airport** (roughly 40-50 minutes to Taipei Main Station) and out to **Beitou**'s hot spring district.\n\nWhat it doesn't cover: day trips to **Jiufen**, **Shifen** or **Yangmingshan**, which require a bus, a tour, or a taxi from the nearest MRT station, since none of those sit directly on the rail network. Factor that transfer into your day-trip planning rather than assuming the MRT gets you the whole way.",
          },
        ],
        faqs: [
          { q: "How much does an EasyCard cost in Taipei?", a: "Roughly NT$100 for the card itself on standard versions, with no refundable deposit required — simpler than some other cities' transit card systems." },
          { q: "Where can I buy an EasyCard?", a: "Any MRT station counter or vending machine, including at Taoyuan Airport on arrival, plus 7-Eleven, Family Mart and other convenience stores across the city." },
          { q: "Does the EasyCard save money over paper tickets?", a: "Yes — EasyCard fares on the MRT run roughly 20% cheaper than single-journey paper tickets, on top of the convenience of not queuing at a ticket machine each ride." },
          { q: "Does the MRT go to Jiufen or Yangmingshan?", a: "No — neither sits directly on the MRT network. Both require a bus, guided tour or taxi connection from the nearest station, so budget that transfer time separately." },
        ],
      };

    case "shilin-night-market-guide":
      return {
        title: "Shilin Night Market Guide 2026: What to Eat and How to Navigate It",
        description: "Taipei's biggest night market is a maze of stalls and side streets — here's what's actually worth eating and how to avoid wasting your appetite on the wrong first stop.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8daab221e31cf4b4164f0555ebea8bc61021f2fd4f1f8f934d28876f7386ed10.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Location", value: "Near Jiantan MRT station, Shilin District" },
          { icon: "Clock", label: "Busiest hours", value: "7pm to 11pm, later on weekends" },
          { icon: "Utensils", label: "Signature dish", value: "Giant fried chicken cutlet (da ji pai)" },
          { icon: "DollarSign", label: "Payment", value: "Mostly cash; some larger stalls now take mobile payment" },
        ],
        sections: [
          {
            title: "Taipei's Biggest Night Market, Not Its Most Intimate",
            content: "**Shilin Night Market** is the largest and most famous night market in Taipei, sprawling across an underground food court building (the Shilin Market proper) and the surrounding streets of stalls, clothing shops and arcade games. It's a genuine local institution, not a tourist construction, but its scale and fame mean it's also the most crowded option on weekend evenings, so arrive earlier (around 6-7pm) if you want room to move and shorter stall queues.\n\nThe layout can be disorienting on a first visit — stalls spill across several intersecting streets beyond the main covered market — so picking a rough direction and committing to it works better than trying to see everything in one pass.",
          },
          {
            title: "What to Actually Eat",
            content: "The **giant fried chicken cutlet (da ji pai)**, larger than your face and a genuine Shilin specialty, is the single most photographed dish here and worth the hype. **Stinky tofu**, fermented and deep-fried, smells far stronger than it tastes and is worth trying with an open mind rather than skipping on smell alone. Other staples worth seeking out include oyster omelets, grilled squid on a stick, bubble tea from one of the market's many stands, and shaved ice piles for dessert in warmer months.\n\nSkip the generic souvenir t-shirt stalls unless something specifically catches your eye — the food is why this market has its reputation, not the retail.",
            tourCard: { slug: "taipei-private-night-market-food-tour", title: "Taipei: Private Night Market Food Tour", description: "A guided crawl that picks the right stalls and skips the generic ones.", price: "From $176", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8daab221e31cf4b4164f0555ebea8bc61021f2fd4f1f8f934d28876f7386ed10.jpg" },
          },
          {
            title: "Getting There and When to Go",
            content: "Shilin Night Market sits a short walk from **Jiantan MRT station** on the Red Line, well signed from the exit. It runs into the night, but the busiest window is roughly **7pm to 11pm**, stretching later on Friday and Saturday. If you want to eat without queuing extensively at every stall, a weekday evening or an early-evening weekend visit before 7pm is the better call.\n\nBring cash — most stalls are cash-only or strongly prefer it, and while mobile payment has spread to some of the larger vendors, it's not universal enough to rely on.",
          },
        ],
        faqs: [
          { q: "How do I get to Shilin Night Market?", a: "Take the MRT Red Line to Jiantan station — the market is a short, well-signed walk from the exit." },
          { q: "What should I eat at Shilin Night Market?", a: "The giant fried chicken cutlet is the signature dish. Stinky tofu, oyster omelets, grilled squid and bubble tea are also classic choices worth seeking out." },
          { q: "Is Shilin Night Market cash-only?", a: "Mostly, yes — bring cash. Some larger stalls accept mobile payment, but it isn't universal across the market." },
          { q: "When is the best time to visit Shilin Night Market?", a: "Around 6-7pm on a weekday for the shortest queues, or expect heavier crowds after 7pm, especially on weekends." },
        ],
      };

    case "jiufen-day-trip-guide":
      return {
        title: "Jiufen Day Trip Guide 2026: Getting There, Crowds and the Spirited Away Connection",
        description: "Jiufen's lantern-lit old street draws Spirited Away comparisons and heavy weekend crowds in equal measure — here's how to actually enjoy it.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e47d3f0f962cc7bd362da4d85a5ae1f321fceebb78a91f3c8ffaa921ddf757.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Distance from Taipei", value: "About an hour by bus or guided tour" },
          { icon: "Clock", label: "Best time", value: "Weekday, arriving before 11am" },
          { icon: "Camera", label: "Known for", value: "Narrow lantern-lit old street, teahouses, Spirited Away comparisons" },
          { icon: "Utensils", label: "Try", value: "Taro balls (yu yuan) and local tea at a hillside teahouse" },
        ],
        sections: [
          {
            title: "A Former Gold-Mining Town, Now Taipei's Most Photographed Day Trip",
            content: "**Jiufen** grew up as a gold-mining settlement in the Japanese colonial era, and its steep, narrow streets built into the hillside above the coast still reflect that layout today. The town's fame exploded internationally after visitors began drawing comparisons between its lantern-lit teahouses and alleys and the bathhouse town in Hayao Miyazaki's *Spirited Away* — the connection is more atmospheric resemblance than a confirmed direct inspiration, but it's strong enough that the comparison now drives a large share of Jiufen's visitor numbers, especially from fans specifically seeking that feeling.\n\nThe result is a genuinely beautiful, atmospheric old street that is also, by most visitor accounts, badly overcrowded on weekends and holidays — the narrow alleys weren't built for the current volume of foot traffic, and movement can slow to a shuffle at peak hours.",
          },
          {
            title: "When to Go: Weekday Mornings Are the Real Answer",
            content: "If your schedule allows any choice at all, visit Jiufen on a **weekday**, and arrive **before 11am** if possible — the difference in crowd density between a weekday morning and a Saturday afternoon is dramatic, not subtle. Avoid Taiwanese public holidays entirely if you can; crowd levels on those days are reported as dramatically worse than even a normal weekend.\n\nMost visitors reach Jiufen either by public bus from Taipei (cheaper, slower, requires a transfer) or by joining a guided day tour that handles transport and often pairs it with Shifen's sky lantern release and sometimes Yehliu Geopark's coastal rock formations.",
            tourCard: { slug: "taipei-jiufen-half-day-trip-with-guide-bus-tour", title: "Taipei: Jiufen Half-Day Trip with Guide │Bus Tour", description: "A focused half-day trip that gets you there and back without the public-bus transfer logistics.", price: "From $33", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8634492ea2e010718b8cf7d39aa8ab9183b537c586c805fb935f62fbcdef5e35.jpg" },
          },
          {
            title: "What to Do and Eat Once You're There",
            content: "Walk the main old street (Jiufen Old Street / Shuqi Road) for its shop stalls, then climb one of the side staircases for the classic red-lantern photo looking back down toward the sea — this shot is genuinely worth the detour and less crowded than the main thoroughfare. Stop at one of the hillside teahouses for a pot of local tea with a view, and try **taro balls (yu yuan)**, a Jiufen specialty served in a sweet syrup or soup, alongside other street snacks along the main street.\n\nMost day trips pair Jiufen with **Shifen**, a short distance away, where visitors write wishes on paper sky lanterns and release them over the old train tracks — book this as part of a combined day rather than a separate trip, since the two towns are naturally paired by most tour operators and transport routes.",
            tourCard: { slug: "from-taipei-jiufen-and-shifen-day-trip-with-guide", title: "From Taipei: Jiufen and Shifen Day Trip with Guide Bus Tour", description: "Jiufen's old street and Shifen's lantern release in a single guided day.", price: "From $62", duration: "7.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e47d3f0f962cc7bd362da4d85a5ae1f321fceebb78a91f3c8ffaa921ddf757.jpg" },
          },
        ],
        faqs: [
          { q: "Is Jiufen really the inspiration for Spirited Away?", a: "Not confirmed directly — the resemblance between Jiufen's lantern-lit teahouses and the film's bathhouse town is atmospheric rather than an acknowledged direct source, but the comparison is strong enough that it now drives much of the town's tourism." },
          { q: "How do I get from Taipei to Jiufen?", a: "By public bus (cheaper, with a transfer) or a guided day tour (simpler, usually combined with Shifen and sometimes Yehliu Geopark), roughly an hour each way." },
          { q: "When should I visit Jiufen to avoid crowds?", a: "A weekday morning, arriving before 11am, and avoiding Taiwanese public holidays entirely — weekend and holiday crowds are reported as dramatically worse than weekday visits." },
          { q: "What should I eat in Jiufen?", a: "Taro balls (yu yuan) served in syrup or soup are the local specialty, alongside tea at one of the hillside teahouses and various street snacks along the old street." },
        ],
      };

    case "taipei-hot-springs-guide":
      return {
        title: "Taipei Hot Springs Guide 2026: Beitou, Wulai and Yangmingshan Compared",
        description: "Taipei sits on real volcanic geology, which means genuine hot springs inside and near the city limits — here's how Beitou, Wulai and Yangmingshan's options actually differ.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fb8ecdd3799b61e6b317f26aff64bda69434b789d0e131a1085ee9a6516fbabd.jpeg",
        fastFacts: [
          { icon: "MapPin", label: "Closest option", value: "Beitou — roughly 20 minutes from the city center by MRT" },
          { icon: "Droplet", label: "Spring types", value: "White sulfur and green sulfur springs, fed by the Datun Volcano Group" },
          { icon: "MapPin", label: "Furthest option", value: "Wulai — an indigenous Atayal town with springs and a waterfall, about an hour out" },
          { icon: "FileText", label: "Etiquette", value: "Most public bathhouses require full nudity in gender-separated sections; private rooms available for mixed groups" },
        ],
        sections: [
          {
            title: "Beitou: The Closest, Most Historic Option",
            content: "**Beitou** has been a hot-spring resort district since the Japanese colonial era, roughly a 20-minute MRT ride from central Taipei, with the geothermal heat sourced from the same **Datun Volcano Group** that shapes much of Taipei's northern geography. **Beitou Thermal Valley**, a visibly steaming, milky-green sulfur pool too hot to bathe in directly, is the area's signature sight and free to view from a walking path. The actual bathing options range from inexpensive public bathhouses (gender-separated, typically requiring nudity) to private hotel spring rooms that cost more but suit couples, families or anyone uncomfortable with a communal bathhouse setting.\n\nBeitou's proximity makes it the easiest of the three options to add onto a half-day that also includes Tamsui's riverside promenade nearby.",
            tourCard: { slug: "taipei-4-hour-beitou-hot-springs-heritage-walking", title: "Taipei: 4-Hour Beitou Hot Springs & Heritage Walking Tour", description: "A guided walk through Beitou's hot spring valley and historic bathhouse district.", price: "From $181", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fb8ecdd3799b61e6b317f26aff64bda69434b789d0e131a1085ee9a6516fbabd.jpeg" },
          },
          {
            title: "Yangmingshan: Hot Springs Inside a National Park",
            content: "**Yangmingshan National Park**, also fed by the Datun Volcano Group, holds its own cluster of hot spring facilities alongside hiking trails, grassland and seasonal flower blooms, with **Sulfur Valley (Liuhuang Valley)** showing visible steam vents and sulfur deposits similar to Beitou's thermal valley but in a more rugged, less developed setting. This is the better choice if you want hot springs combined with genuine hiking in the same outing, rather than a standalone bathhouse visit.\n\nMost visitors reach Yangmingshan by bus from an MRT station rather than directly by rail, so budget the connection time when planning a half-day or full-day visit.",
            tourCard: { slug: "yangmingshan-beitou-geothermal-wonders-day-tour", title: "Yangmingshan & Beitou Geothermal Wonders Day Tour", description: "Both volcanic districts in one guided day, covering hiking and hot-spring sights together.", price: "From $85", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eca81846d78ade2e6748fbd0bef0773b8e8ff71e55f81896820fe66d22f22266.png" },
          },
          {
            title: "Wulai: Further Out, With a Waterfall and Indigenous Culture",
            content: "**Wulai**, about an hour from Taipei, is an Atayal indigenous mountain town with its own hot springs, a notable waterfall, a cable car and an old street of food stalls — a fuller day-trip destination than Beitou or Yangmingshan rather than a quick add-on. It's the pick if you want the hot spring experience paired with a genuinely different cultural and scenic setting, at the cost of a longer round trip.\n\nAcross all three, expect gender-separated public bathing areas to require full nudity by local custom, while private rooms (rented by time, not per-person) suit mixed-gender groups or anyone who'd rather not use a communal bath.",
            tourCard: { slug: "taipei-wulai-hot-spring-waterfall-cable-car-old", title: "Taipei: Wulai Hot Spring, Waterfall, Cable Car & Old Street", description: "The fuller Wulai day — hot spring, waterfall, cable car and old street food in one trip.", price: "From $140", duration: "9 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/74e42dfb2d94c90e64733dc3e48881ec3e2e70fcf8ced83d1356f1028934b97e.jpg" },
          },
        ],
        faqs: [
          { q: "Which Taipei hot spring area is closest to the city?", a: "Beitou, roughly a 20-minute MRT ride from central Taipei, making it the easiest to fit into a half-day." },
          { q: "Do I have to be naked at Taipei's hot springs?", a: "In most gender-separated public bathhouses, yes, by local custom. Private rooms, rented by time rather than per person, are the alternative for mixed-gender groups or anyone who prefers not to use a communal bath." },
          { q: "What's the difference between Beitou and Yangmingshan hot springs?", a: "Both are fed by the same Datun Volcano Group geothermal system. Beitou is closer and more developed with hotels and bathhouses; Yangmingshan combines its springs with national park hiking trails in a more rugged setting." },
          { q: "Is Wulai worth the longer trip compared to Beitou?", a: "If you want a hot spring paired with a waterfall, cable car and indigenous Atayal culture in one outing, yes — it's a fuller day trip rather than Beitou's quicker half-day option." },
        ],
      };

    case "taipei-food-guide":
      return {
        title: "Taipei Food Guide 2026: What to Actually Eat, Beyond the Famous Dishes",
        description: "Beef noodle soup, night market staples, and a bubble tea origin story with two competing claims — here's how to eat your way through Taipei properly.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dc20318200f555efdf09b66042c6ea37d7463a8f659e757a3d0dd5756d79e8de.jpeg",
        fastFacts: [
          { icon: "Utensils", label: "Signature dish", value: "Beef noodle soup (niu rou mian)" },
          { icon: "Utensils", label: "Night market must-try", value: "Giant fried chicken cutlet, oyster omelet, stinky tofu" },
          { icon: "Coffee", label: "Taiwan's global export", value: "Bubble tea — origin claimed by both a Taichung and a Tainan teahouse" },
          { icon: "Utensils", label: "Famous dumpling chain", value: "Din Tai Fung — originated in Taipei, now a global name" },
        ],
        sections: [
          {
            title: "Beef Noodle Soup: The Dish Locals Argue About, Not Tourists",
            content: "**Beef noodle soup (niu rou mian)** is arguably Taipei's defining dish — a rich, usually five-spice or soy-braised broth over hand-pulled noodles with tender beef chunks, served everywhere from humble street stalls to an annual citywide competition that draws genuine local rivalry over whose version is best. Every neighborhood has its own locally beloved shop, and asking a Taipei resident for their personal favorite usually gets a strong, specific opinion rather than a shrug.\n\nTaipei is also the birthplace of **Din Tai Fung**, now a globally recognized dumpling chain, but the original branches still draw queues from locals as much as tourists for their soup dumplings (xiao long bao) — worth a stop even knowing it's not an undiscovered secret.",
            tourCard: { slug: "taipei-taipei-101-din-tai-fung-dinner-raohe-night", title: "Taipei: Taipei 101, Din Tai Fung Dinner & Raohe Night Market", description: "A Taipei 101 visit, a proper Din Tai Fung dinner and a Raohe market walk in one evening.", price: "From $465", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/615a63ccba5bc.jpeg" },
          },
          {
            title: "Night Market Staples Worth Seeking Out",
            content: "Beyond beef noodle soup, Taipei's night market food culture is where most visitors build their real sense of the city's flavors: the **giant fried chicken cutlet**, **oyster omelets** (a savory egg-and-starch pancake with fresh oysters), **stinky tofu** (fermented and deep-fried, stronger in smell than taste), **braised pork rice (lu rou fan)**, and grilled or fried squid on a stick. Most of these show up across multiple markets — Shilin, Raohe and Ningxia each have their own strong versions — so repetition across a multi-day trip isn't a bad thing.\n\nA guided food tour on your first night is genuinely useful here, less for the logistics of finding stalls and more for navigating a mostly Chinese-language ordering process at smaller vendors.",
            tourCard: { slug: "taipei-food-tour-with-12-taiwanese-tastings", title: "Taipei: Food Tour with 12+ Taiwanese Tastings", description: "Twelve-plus tastings guided by a local, built for a first-night orientation to the food scene.", price: "From $73", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4a87893e8407e0d0bfe688b382f3e7103a4fac2681896191c8aaaaf9ebce8665.jpeg" },
          },
          {
            title: "Bubble Tea's Disputed Birthplace",
            content: "**Bubble tea** (boba, or pearl milk tea) was invented in Taiwan, though the exact origin is genuinely disputed between two competing claims — a Taichung teahouse and a Tainan teahouse both claim to have created the drink, and the dispute has never been definitively settled. Whichever version came first, Taipei is full of excellent, inexpensive bubble tea shops on nearly every block, and it's worth trying several different styles — classic black milk tea, fruit teas, and brown sugar versions with fresh tapioca — rather than assuming one shop represents the whole category.\n\nFor a sit-down meal beyond street food, Taipei's dense scene of small, specialized restaurants — a shop that only does beef noodle soup, another that only does dumplings — rewards seeking out a specific dish rather than a generalist restaurant.",
          },
        ],
        faqs: [
          { q: "What is Taipei's most famous dish?", a: "Beef noodle soup (niu rou mian) is widely considered the city's defining dish, with intense local rivalry over which shop makes the best version, including an annual citywide competition." },
          { q: "Where was bubble tea invented?", a: "In Taiwan, though the exact origin is disputed between competing claims from a Taichung teahouse and a Tainan teahouse — the dispute has never been definitively resolved." },
          { q: "Is Din Tai Fung worth visiting in Taipei if it's a global chain now?", a: "Yes, for most visitors — it originated in Taipei, and the original branches still draw genuine local demand for the soup dumplings, not just tourist traffic." },
          { q: "What should I try at a Taipei night market?", a: "The giant fried chicken cutlet, oyster omelet, stinky tofu, braised pork rice and grilled squid are the core staples, appearing in slightly different versions across Shilin, Raohe and Ningxia night markets." },
        ],
      };

    case "taipei-temples-guide":
      return {
        title: "Taipei Temples Guide 2026: Longshan, Confucius and the City's Working Faith",
        description: "Taipei's temples are active places of worship, not museum pieces — here's how to visit Longshan Temple and others respectfully and get the most out of them.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07ee1f514ef3b84e0c0c0781cfcb37438fdee4f2e95d15bbe98e93c4ba3e6274.jpeg",
        fastFacts: [
          { icon: "Landmark", label: "Most-visited temple", value: "Longshan Temple, Wanhua district, founded 1738" },
          { icon: "MapPin", label: "Nearest MRT", value: "Longshan Temple station, Blue Line, direct exit" },
          { icon: "Users", label: "Faith practiced", value: "A blend of Buddhism, Taoism and folk religion — common across Taiwanese temples" },
          { icon: "FileText", label: "Etiquette", value: "Dress modestly, keep voices low, don't walk through the center of the main door threshold" },
        ],
        sections: [
          {
            title: "Longshan Temple: Taipei's Most Atmospheric and Most Visited",
            content: "**Longshan Temple**, founded in 1738 in the Wanhua district, is Taipei's best-known and most atmospheric temple — a working house of worship blending Buddhist, Taoist and folk religious practice, still genuinely busy with locals praying, burning incense and consulting fortune-telling blocks rather than staged for visitors. The temple has survived fires, an earthquake and WWII bombing damage over its history, with the current structure reflecting several waves of rebuilding and restoration.\n\nA direct MRT stop (Longshan Temple station, Blue Line) makes it one of the easiest major sights in the city to reach without any planning, and it's free to enter, though donations are appreciated.",
            tourCard: { slug: "taipeis-origin-longshan-temple-taiwan-cultural", title: "Taipei's Origin & Longshan Temple - Taiwan Cultural Tour", description: "A guided cultural walk centered on Longshan Temple and the old Wanhua district around it.", price: "From $26", duration: "2.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07ee1f514ef3b84e0c0c0781cfcb37438fdee4f2e95d15bbe98e93c4ba3e6274.jpeg" },
          },
          {
            title: "Etiquette: What's Expected, Not Just Suggested",
            content: "Because Taipei's major temples are active places of worship rather than tourist attractions dressed up as religious sites, a few etiquette points matter more than at a purely historic monument: dress reasonably modestly, keep voices low inside the main halls, and avoid stepping directly through the center of the main entrance threshold, which is traditionally reserved — enter slightly to one side instead, as locals do. Photography is generally fine in most areas, but be considerate around people actively praying rather than treating them as photo subjects.\n\nIncense burning follows a specific order and hand position at most temples; if you want to participate rather than just observe, watching how locals do it first, or asking a guide, avoids an awkward misstep.",
          },
          {
            title: "Beyond Longshan: Other Temples Worth a Visit",
            content: "Taipei's **Confucius Temple** in Datong district offers a different, quieter register — a scholarly, Ming-and-Qing-style complex built to honor Confucius rather than a deity, with none of Longshan's incense smoke or crowd noise, making it a good contrast if you've already done Longshan. Several smaller neighborhood temples throughout Dadaocheng and Dihua Street are worth a passing look if you're already walking that area, even without planning a dedicated stop.\n\nMost visitors pair a Longshan Temple visit with the nearby Dadaocheng and Dihua Street old quarter and sometimes a stop at Taipei 101, since all three sit within a reasonable MRT-connected loop across the western and central parts of the city.",
            tourCard: { slug: "taipei-longshan-temple-dihua-street-taipei-101", title: "Taipei: Longshan Temple, Dihua Street & Taipei 101 Tour", description: "Links Longshan Temple with the old quarter and the modern skyline in one guided day.", price: "From $466", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c6e6382cd4e43257d35e28c523c9ac75b5c4bd79122f4ce9656a2ca3ef3fbd4.png" },
          },
        ],
        faqs: [
          { q: "What is the most famous temple in Taipei?", a: "Longshan Temple in Wanhua district, founded in 1738, is Taipei's best-known and most visited, blending Buddhist, Taoist and folk religious practice in a still-active house of worship." },
          { q: "How do I get to Longshan Temple?", a: "Take the MRT Blue Line to Longshan Temple station, which has a direct exit near the temple entrance." },
          { q: "Is it free to visit Longshan Temple?", a: "Yes, entry is free, though donations toward the temple's upkeep are appreciated." },
          { q: "What should I wear or avoid doing at Taipei's temples?", a: "Dress reasonably modestly, keep your voice down inside the main halls, and avoid walking directly through the center of the main entrance threshold — enter slightly to one side, as locals do." },
        ],
      };

    case "yangmingshan-national-park-guide":
      return {
        title: "Yangmingshan National Park Guide 2026: Hiking, Hot Springs and When to Go",
        description: "A volcanic national park inside Taipei's own city limits — sulfur vents, grassland trails and seasonal flower blooms, all reachable by bus from the MRT.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cbb024dd3226f8cc19f6f86e505db9bf0d5f5ad4c73f81a468a03c1f5f4bcfd7.jpeg",
        fastFacts: [
          { icon: "Mountain", label: "Terrain", value: "Volcanic — part of the Datun Volcano Group, with active fumaroles" },
          { icon: "MapPin", label: "Access", value: "Bus from Jiantan or Shilin MRT stations; no direct MRT line" },
          { icon: "Flower", label: "Peak bloom", value: "Cherry blossoms and azaleas, typically February-April depending on species" },
          { icon: "Droplet", label: "Feature", value: "Sulfur Valley (Liuhuang Valley) — visible steam vents and sulfur deposits" },
        ],
        sections: [
          {
            title: "A National Park Inside the City Limits",
            content: "**Yangmingshan National Park** sits almost entirely within Taipei's own administrative boundary, yet its volcanic terrain — part of the **Datun Volcano Group** — makes it feel like an entirely different landscape from the dense urban core just down the mountain. Active geothermal features including fumaroles (steam and gas vents) and sulfur deposits are visible at several points in the park, most dramatically at **Sulfur Valley (Liuhuang Valley)**, where hiking trails wind past steaming ground and mineral-stained rock.\n\nThe park's elevation and volcanic soil also support a genuinely different ecosystem from lowland Taipei — grassland, reed fields and seasonal flower displays that draw their own dedicated visitors separate from the hot-spring crowd.",
          },
          {
            title: "Hiking Trails and What to See",
            content: "Yangmingshan offers a range of trail difficulties, from short, accessible boardwalk paths near the visitor center to longer routes up **Qixing Mountain**, the highest peak in the Taipei basin area, for visitors wanting a genuine hiking day rather than a scenic drive-through. Seasonal highlights shift through the year: **cherry blossoms and azaleas** bloom roughly February through April depending on species and elevation, while **silver grass (miscanthus)** turns the hillsides a distinctive silvery color in autumn, typically October-November.\n\nBring layers regardless of season — the park's elevation means noticeably cooler and often windier conditions than central Taipei, even on a day that feels warm down in the city.",
            tourCard: { slug: "taipei-yangmingshan-national-park-hiking-day-tour", title: "Taipei: Yangmingshan National Park Hiking Day Tour", description: "A full guided hiking day through the park's trails and volcanic features.", price: "From $581", duration: "9 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cbb024dd3226f8cc19f6f86e505db9bf0d5f5ad4c73f81a468a03c1f5f4bcfd7.jpeg" },
          },
          {
            title: "Getting There and Pairing It With Beitou",
            content: "There's no direct MRT line into Yangmingshan — the standard route is an MRT ride to **Jiantan or Shilin station**, followed by a connecting bus up the mountain. This makes a guided tour or a private transfer meaningfully more convenient than public transit alone if you're short on time, since the bus schedule and transfer add real logistics overhead for a first-time visitor.\n\nBecause Yangmingshan shares the same Datun Volcano Group geothermal system as **Beitou**'s hot springs, many day trips combine both — hiking and volcanic sightseeing in the park, followed by a hot spring soak in Beitou on the way back toward the city center. See our dedicated Taipei hot springs guide for how the two compare.",
            tourCard: { slug: "from-taipei-beitou-yangmingshan-private-day-tour", title: "From Taipei: Beitou & Yangmingshan Private Day Tour", description: "Combines the national park's trails with a Beitou hot spring stop in one private day.", price: "From $273", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5adf02b9a92dc2465d171e149d64887572c8c7932681c4c9d489fdaec9cb52c6.jpg" },
          },
        ],
        faqs: [
          { q: "How do I get to Yangmingshan from Taipei?", a: "Take the MRT to Jiantan or Shilin station, then a connecting bus up the mountain — there's no direct MRT line into the park itself." },
          { q: "When do the flowers bloom at Yangmingshan?", a: "Cherry blossoms and azaleas typically bloom February through April depending on species and elevation; silver grass turns the hillsides silvery in October-November." },
          { q: "Is Yangmingshan the same volcanic system as Beitou's hot springs?", a: "Yes — both are fed by the Datun Volcano Group's geothermal activity, which is why many day trips combine Yangmingshan's hiking with a Beitou hot spring soak." },
          { q: "Is Yangmingshan good for a casual visit, or only serious hikers?", a: "Both — short boardwalk paths near the visitor center suit a casual visit, while longer routes up Qixing Mountain give genuine hikers a full day." },
        ],
      };

    case "taroko-gorge-day-trip":
      return {
        title: "Taroko Gorge Day Trip from Taipei (2026): Is It Actually Doable in a Day?",
        description: "Taroko Gorge's marble canyon is Taiwan's most dramatic natural landmark, but it's a genuinely long day from Taipei — here's the honest logistics.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/914e6dd4cbb598a32d3d83becf65282b1eca7473b0710116e60936d530f99cef.jpeg",
        fastFacts: [
          { icon: "Train", label: "Getting there", value: "High-speed/express rail to Hualien, roughly 2-2.5 hours each way from Taipei" },
          { icon: "Clock", label: "Honest day length", value: "12+ hours round trip including gorge time — a long day, not a leisurely one" },
          { icon: "Mountain", label: "Highlight", value: "Swallow Grotto and Tunnel of Nine Turns marble-walled trails" },
          { icon: "AlertTriangle", label: "Risk factor", value: "Trail and road closures are common after rain or seismic activity — check conditions before booking" },
        ],
        sections: [
          {
            title: "What Taroko Gorge Actually Is",
            content: "**Taroko Gorge**, part of Taroko National Park near Hualien on Taiwan's east coast, is a dramatic marble-walled canyon carved by the Liwu River over millions of years, with sheer cliff faces, suspension bridges and trails cut directly into the rock. It's consistently rated among Taiwan's most spectacular natural sights, with trails like **Swallow Grotto (Yanzikou)** and the **Tunnel of Nine Turns** letting visitors walk directly along the marble canyon walls rather than just viewing it from a distance.\n\nThe area sits in an active seismic and typhoon-prone zone, which means trail and road closures after heavy rain or earthquakes are a real, recurring part of visiting — check current conditions close to your travel date rather than assuming the trails you've read about are open.",
          },
          {
            title: "The Honest Logistics of a Day Trip from Taipei",
            content: "Taroko Gorge is roughly a **2 to 2.5-hour train ride** from Taipei to Hualien by express or high-speed rail, followed by further transport (bus, taxi or tour vehicle) into the gorge itself. A round-trip day adds up to **12 or more hours** once you include the gorge time, making this a genuinely long, early-start-to-late-return day rather than a relaxed outing — doable, but tiring, and with limited buffer if transport runs late in either direction.\n\nAn overnight in Hualien, splitting the gorge across parts of two days, is the more comfortable version of this trip if your overall itinerary has room for it — a day trip is the compressed, higher-effort option for visitors who specifically don't have a spare night to give it.",
            tourCard: { slug: "taipei-taipei-hualien-one-day-tour", title: "Taipei: Taipei-Hualien One Day Tour", description: "A single-day Hualien and Taroko-area trip, handling the long rail and transport logistics for you.", price: "From $485", duration: "1 day", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/914e6dd4cbb598a32d3d83becf65282b1eca7473b0710116e60936d530f99cef.jpeg" },
          },
          {
            title: "If You Can Spare an Overnight",
            content: "Splitting the trip across **two days** — traveling to Hualien in the afternoon, exploring the gorge the following morning before a more relaxed return — removes almost all of the time pressure a single day imposes, and leaves room to add Hualien's own coastal sights or Yilan on the way back. Several operators run combined **Hualien and Yilan** overnight packages structured exactly this way.\n\nWhichever version you choose, book transport and any gorge-area accommodation in advance during peak domestic travel periods (Taiwanese national holidays), when both trains and hotel rooms in Hualien fill up well ahead of the date.",
            tourCard: { slug: "from-taipei-2-day-hualien-private-tour-with-hotel", title: "From Taipei: 2-Day Hualien Private Tour with Hotel Stay", description: "The overnight version, removing the single-day time pressure entirely.", price: "From $1703", duration: "2 days", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5e8e7383b8959d017c2c556c35fc260a4d3f00951741841d604f808adba4e41a.jpeg" },
          },
        ],
        faqs: [
          { q: "Can you visit Taroko Gorge in a day trip from Taipei?", a: "Yes, but it's a genuinely long day — roughly 12 or more hours round trip including a 2-2.5 hour train ride each way to Hualien plus gorge time. It's doable but tiring, with little buffer for delays." },
          { q: "Is Taroko Gorge ever closed?", a: "Trail and road sections close periodically after heavy rain or seismic activity, since the area sits in an active typhoon and earthquake zone. Check current conditions close to your travel date rather than assuming full access." },
          { q: "Is an overnight in Hualien better than a day trip?", a: "For most visitors, yes — it removes the time pressure of a single long day and leaves room to see more of the gorge and Hualien's coastal area without rushing." },
          { q: "What are the best trails in Taroko Gorge?", a: "Swallow Grotto (Yanzikou) and the Tunnel of Nine Turns are the most commonly recommended, letting visitors walk directly along the marble canyon walls rather than viewing them from a distance." },
        ],
      };

    case "taipei-bubble-tea-origin-guide":
      return {
        title: "Taipei Bubble Tea Guide 2026: The Disputed Origin and Where to Actually Drink It",
        description: "Bubble tea was born in Taiwan, but two teahouses still argue over who invented it. Here's the real history and where to try it properly in Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dc20318200f555efdf09b66042c6ea37d7463a8f659e757a3d0dd5756d79e8de.jpeg",
        fastFacts: [
          { icon: "Coffee", label: "Invented", value: "Taiwan, early-to-mid 1980s" },
          { icon: "MapPin", label: "Competing origin claims", value: "Chun Shui Tang (Taichung) vs. Hanlin Tea Room (Tainan)" },
          { icon: "DollarSign", label: "Typical price in Taipei", value: "NT$40-70 (roughly US$1.30-2.30) per cup" },
          { icon: "Utensils", label: "Classic order", value: "Pearl milk tea (zhenzhu naicha) — black tea, milk, tapioca pearls" },
        ],
        sections: [
          {
            title: "Two Teahouses, One Unresolved Argument",
            content: "Bubble tea — known locally as 'pearl milk tea' (zhenzhu naicha) or simply boba — was invented in Taiwan in the early 1980s, and that part isn't disputed. Who invented it is. **Chun Shui Tang** in Taichung says a staff member first dropped sweetened tapioca balls into iced tea during a 1980s product meeting, and the chain has pursued the claim seriously enough to take it to court in Taiwan, without a definitive ruling in their favor. **Hanlin Tea Room** in Tainan tells a different story, tracing their own tapioca-milk-tea recipe to a local market ingredient their founder started using around the same period. Neither account has been settled as the official history, and most food writers who've looked into it treat the dispute as permanently unresolved rather than leaning toward either side.\n\nWhat's not in dispute is the scale of what followed: bubble tea became one of Taiwan's most recognizable cultural exports, with Taiwanese-founded chains now operating in dozens of countries, long after the drink outgrew its origin story.",
          },
          {
            title: "What Makes a Proper Cup, Beyond the Pearls",
            content: "A classic pearl milk tea is built on three things done well: a black tea base brewed strong enough to hold up against milk and sugar, fresh tapioca pearls cooked that day (pearls left sitting too long turn hard and chalky, a real quality marker worth noticing), and a sugar level you choose yourself — nearly every Taipei shop lets you specify sugar at 0%, 30%, 50%, 70% or 100%, along with ice level, which is a level of customization most visitors haven't encountered at home. Brown sugar versions, made with fresh tapioca cooked in brown sugar syrup rather than plain sugar water, became their own sub-category in the 2010s and are worth trying as a variant rather than a replacement for the classic.\n\nBeyond milk tea, Taipei's bubble tea shops also do fruit teas (grapefruit and passionfruit are common strong versions), cheese foam teas, and taro-flavored drinks — none of these are lesser options, they're just a different branch of the same shop's menu.",
            tourCard: { slug: "taipei-formosa-flavours-food-tour-with-12-tastings", title: "Taipei: Formosa Flavours Food Tour with 12+ Tastings", description: "A guided tastings tour that puts bubble tea in context alongside Taipei's other defining flavors.", price: "From $73", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4a87893e8407e0d0bfe688b382f3e7103a4fac2681896191c8aaaaf9ebce8665.jpeg" },
          },
          {
            title: "Where to Drink It in Taipei",
            content: "You don't need a destination shop — bubble tea stands are on nearly every block in Taipei, and a small independent stand is often just as good as a famous chain's flagship. That said, both Chun Shui Tang and Hanlin Tea Room operate Taipei branches if you want to taste each side of the origin debate for yourself and form your own opinion. Night markets (Shilin, Raohe, Ningxia) are reliable spots for a quick cup between food stalls, and most shops serve cups meant to be finished within an hour or two rather than nursed, since the ice dilutes the tea and the pearls firm up as they cool.\n\nPrices run roughly NT$40-70 (about US$1.30-2.30) for a standard cup, making it one of the cheapest, most repeatable small pleasures of a Taipei trip.",
          },
        ],
        faqs: [
          { q: "Who really invented bubble tea?", a: "It's genuinely disputed. Chun Shui Tang in Taichung and Hanlin Tea Room in Tainan both claim to have created it in the early-to-mid 1980s, and the dispute has never been definitively resolved, including a court case that didn't settle it either way." },
          { q: "What should I order at a Taipei bubble tea shop?", a: "Classic pearl milk tea (zhenzhu naicha) — black tea, milk and tapioca pearls — is the standard starting point. You'll be asked to specify a sugar level (0-100%) and ice level, which is normal and expected." },
          { q: "How much does bubble tea cost in Taipei?", a: "Roughly NT$40-70, about US$1.30-2.30, for a standard cup at most stands and shops." },
          { q: "Is brown sugar bubble tea different from regular bubble tea?", a: "Yes — it uses fresh tapioca pearls cooked in brown sugar syrup rather than plain sugar water, giving a deeper caramel note. It's a popular variant from the 2010s, not a replacement for the classic version." },
        ],
      };

    case "elephant-mountain-hike-guide":
      return {
        title: "Elephant Mountain (Xiangshan) Hike Guide 2026: Taipei's Free Skyline View",
        description: "A short, steep stone staircase above Xinyi district delivers Taipei's single best Taipei 101 photo. Here's how to time it and what to expect.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        fastFacts: [
          { icon: "Mountain", label: "Climb time", value: "20-40 minutes to the main viewpoint, depending on pace" },
          { icon: "MapPin", label: "Nearest MRT", value: "Xiangshan station, Red Line — direct trailhead access" },
          { icon: "Camera", label: "Best for", value: "The classic Taipei 101 skyline shot from Six Giant Rocks viewpoint" },
          { icon: "Clock", label: "Best time", value: "Late afternoon into sunset and blue hour; arrive before golden hour on weekends" },
        ],
        sections: [
          {
            title: "A Short, Steep Climb With an Outsized Reward",
            content: "**Elephant Mountain**, known locally as Xiangshan, is a low hill directly behind Taipei's Xinyi district that happens to sit at exactly the right angle to frame Taipei 101 against the rest of the skyline — which is why it's become the single most repeated skyline photo of the city. The climb itself is a set of stone steps, steep enough to raise your heart rate but short enough that most reasonably fit visitors reach the main viewpoint, known as **Six Giant Rocks**, in well under 40 minutes. It's not a wilderness hike; it's closer to a long, vertical staircase with trees on either side and lookout platforms at a few points along the way.\n\nThe trail is free, open-air and unticketed, which makes it one of the better value stops in the entire city for the amount of visual payoff it delivers.",
            tourCard: { slug: "taipei-city-highlights-tour-with-taipei-101", title: "Taipei: City Highlights Tour with Taipei 101 Observatory", description: "Pair the Taipei 101 observatory with the reverse skyline view from Elephant Mountain nearby.", price: "From $89", duration: "9 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png" },
          },
          {
            title: "Timing It Around Sunset, and Managing the Crowd",
            content: "The viewpoint's popularity means the window around sunset and the half-hour after (blue hour, when the city lights come on but the sky still holds some color) draws a genuine crowd, especially on clear evenings and weekends — expect to share the main rock ledge with other photographers and to wait a turn for an unobstructed shot. Arriving 30-45 minutes before sunset gets you there ahead of the peak crush and gives time to find a spot before the light gets good. A weekday evening is noticeably calmer than a weekend one.\n\nBring a headlamp or phone flashlight for the walk back down after dark — the steps are lit but unevenly, and footing matters more descending than climbing.",
          },
          {
            title: "What to Bring and What Not to Expect",
            content: "Wear real shoes, not sandals — the steps are uneven stone and can be damp after rain, when they also get genuinely slippery. There are a couple of lower viewpoints along the way if you don't want to go all the way to Six Giant Rocks, though the view improves meaningfully the higher you go. This is not a full nature hike with varied terrain; it's a focused, single-purpose climb to one specific view, which is exactly why it works well as a 30-60 minute add-on to a Taipei 101 or Xinyi district visit rather than a standalone half-day outing.",
          },
        ],
        faqs: [
          { q: "How long does the Elephant Mountain hike take?", a: "Roughly 20-40 minutes to the main Six Giant Rocks viewpoint, depending on pace and how many photo stops you make along the way." },
          { q: "Is Elephant Mountain free?", a: "Yes — it's an open, unticketed public trail with no entry fee." },
          { q: "When is the best time to hike Elephant Mountain?", a: "30-45 minutes before sunset, to arrive ahead of the peak crowd and catch both daylight and blue-hour shots of Taipei 101." },
          { q: "How do I get to the Elephant Mountain trailhead?", a: "Take the MRT Red Line to Xiangshan station — the trailhead is a short, well-signed walk from the station exit." },
        ],
      };

    case "taipei-with-kids-guide":
      return {
        title: "Taipei with Kids 2026: What Actually Works for a Family Trip",
        description: "Taipei is an easier family destination than it gets credit for — here's what genuinely works for kids, from the zoo to the night markets.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eca81846d78ade2e6748fbd0bef0773b8e8ff71e55f81896820fe66d22f22266.png",
        fastFacts: [
          { icon: "MapPin", label: "Top family stop", value: "Taipei Zoo — one of Asia's largest, with a dedicated panda house and gondola" },
          { icon: "Train", label: "Getting around", value: "MRT is stroller-friendly with elevators at most stations" },
          { icon: "Utensils", label: "Night markets with kids", value: "Go earlier (6-7pm) before peak crowds make strollers hard to navigate" },
          { icon: "Building", label: "Rainy-day backup", value: "Taipei 101 observatory and the National Palace Museum are both fully indoor" },
        ],
        sections: [
          {
            title: "Taipei Zoo Is the Single Best Family Anchor",
            content: "**Taipei Zoo**, reached directly by MRT (Taipei Zoo station, Brown Line), is one of the largest zoos in Asia and genuinely well laid out for a family day — spacious enclosures organized by continent/habitat, a dedicated panda house, and a cable car (the Maokong Gondola connects from a station near the zoo) that doubles as its own attraction for kids who'd enjoy a scenic ride regardless of what's at the other end. Budget a half-day minimum; it's large enough that rushing through in under two hours means missing most of it.\n\nPairing the zoo with Taipei Children's Amusement Park (TCAP), a short distance away with kid-scaled rides, rounds out a full day aimed squarely at younger children rather than trying to force a toddler through an adult-paced sightseeing itinerary.",
            tourCard: { slug: "taipei-family-friendly-tour-taipei-zoo-tcap-day", title: "Taipei Family-Friendly Tour (Taipei Zoo & TCAP Day Trip)", description: "A day built specifically around the zoo and the kids' amusement park, paced for families.", price: "From $150", duration: "Full day", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/eca81846d78ade2e6748fbd0bef0773b8e8ff71e55f81896820fe66d22f22266.png" },
          },
          {
            title: "The MRT Makes Taipei Easier With Kids Than It Looks",
            content: "Taipei's MRT system is stroller-friendly in a way a lot of first-time visiting parents don't expect: elevators exist at the large majority of stations, platforms are wide, and trains run frequently enough that missing one isn't a real setback. This matters because it means families aren't locked into taxis to move around, which keeps costs down and gives kids something to look at (the system is clean and visually simple to follow even for a child).\n\nNight markets work with kids too, but timing matters more than with an adult-only visit — go earlier, around 6-7pm, before the densest crowds arrive; a stroller or a tired toddler in a packed 9pm Shilin crowd is a genuinely different experience than the same market at 6:30.",
          },
          {
            title: "Rainy-Day and Indoor Backup Options",
            content: "Taipei's typhoon season and generally humid climate mean a backup plan matters. The **Taipei 101 observatory** is fully indoor and climate-controlled, and most kids are entertained by the height and the visible tuned mass damper regardless of weather outside. The **National Palace Museum** is less obviously kid-oriented on paper but has enough genuinely strange and striking objects (the jadeite cabbage carving is a reliable hit with children specifically because it looks like a vegetable made of jade) to hold attention for an hour or so if paced right rather than treated as a full scholarly visit.\n\nDin Tai Fung and other dumpling restaurants are an easy, kid-friendly food fallback across the city if night market food feels like too much of a gamble on a given night.",
          },
        ],
        faqs: [
          { q: "Is Taipei a good city for families with young kids?", a: "Yes — the MRT is stroller-friendly with elevators at most stations, Taipei Zoo is one of Asia's largest and well laid out, and food options range from adventurous night market stalls to reliably kid-friendly dumpling restaurants." },
          { q: "What's the best single family activity in Taipei?", a: "Taipei Zoo, paired with the nearby Maokong Gondola cable car and Taipei Children's Amusement Park for a full, kid-paced day." },
          { q: "Can you take kids to Taipei's night markets?", a: "Yes, but go earlier — around 6-7pm — before the densest evening crowds make strollers and tired kids harder to manage." },
          { q: "What's a good rainy-day option with kids in Taipei?", a: "The Taipei 101 observatory and the National Palace Museum are both fully indoor and climate-controlled, and work for a shorter, well-paced visit rather than a full scholarly tour." },
        ],
      };

    case "ximending-guide":
      return {
        title: "Ximending Guide 2026: Taipei's Youth Culture and Shopping District",
        description: "Ximending is Taipei's answer to a Harajuku or a Myeongdong — pedestrianized streets, street fashion, cheap eats and a genuine youth-culture energy.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07ee1f514ef3b84e0c0c0781cfcb37438fdee4f2e95d15bbe98e93c4ba3e6274.jpeg",
        fastFacts: [
          { icon: "MapPin", label: "Location", value: "Wanhua district, around Ximen MRT station" },
          { icon: "Users", label: "Known for", value: "Youth fashion, street performers, cinemas, cheap street food" },
          { icon: "Clock", label: "Busiest", value: "Weekend afternoons and evenings" },
          { icon: "MapPin", label: "Nearby pairing", value: "Longshan Temple, a short MRT ride away" },
        ],
        sections: [
          {
            title: "A Pedestrianized District Built Around Youth Culture",
            content: "**Ximending**, centered on a pedestrianized grid of streets around Ximen MRT station in Wanhua district, is Taipei's main youth-culture and street-fashion district — the closest local equivalent to Tokyo's Harajuku or Seoul's Myeongdong, though with its own distinct Taiwanese character rather than a copy of either. Street performers, buskers and small impromptu dance crews regularly set up in the open plazas, especially on weekend evenings, giving the area a genuinely lively, unscripted energy that's different from the more curated shopping streets elsewhere in the city.\n\nThe area's roots as a cinema and entertainment district go back to the Japanese colonial era, and several of its original theater buildings are still standing, now mixed in among newer fast-fashion stores and themed cafes.",
          },
          {
            title: "What to Do and Eat There",
            content: "Shopping in Ximending leans toward affordable, trend-driven fashion, sneakers, K-pop and anime merchandise, and novelty items rather than luxury retail — it's a browsing district more than a destination-purchase one. Food is a strong draw in its own right: small stalls and shops serving things like oyster mee sua (a thick, savory noodle soup with oysters), stinky tofu, and a range of bubble tea and dessert shops are dense throughout the grid, and prices run noticeably lower than in more tourist-oriented parts of the city.\n\nA cluster of cinemas, including some historic ones, still operates in the district, and a visit here pairs naturally with a walk to Longshan Temple, a short MRT ride or a 15-20 minute walk away, for a contrast between the area's modern energy and the temple's older, quieter atmosphere.",
            tourCard: { slug: "ximending-private-photoshoot-with-taipei", title: "Ximending: Private Photoshoot with Taipei Photographer", description: "A guided photoshoot that uses Ximending's street-art backdrops and energy as the setting.", price: "From $150", duration: "1 hour", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07ee1f514ef3b84e0c0c0781cfcb37438fdee4f2e95d15bbe98e93c4ba3e6274.jpeg" },
          },
          {
            title: "When to Go",
            content: "Weekend afternoons and evenings are when Ximending is most alive — street performers out in force, plazas busy, shops and food stalls at full swing — but that also means the heaviest foot traffic. A weekday visit trades some of that energy for an easier, less crowded walk through the same streets. Either way, this is a district best explored on foot without a fixed itinerary; wandering the side streets off the main pedestrian grid often turns up smaller, more interesting shops than the main thoroughfare.",
          },
        ],
        faqs: [
          { q: "What is Ximending known for?", a: "Youth fashion, street performers, cinemas and cheap, dense street food, centered on a pedestrianized grid of streets around Ximen MRT station — often compared to Harajuku or Myeongdong." },
          { q: "How do I get to Ximending?", a: "Take the MRT to Ximen station — the pedestrianized shopping grid starts right at the station exit." },
          { q: "Is Ximending good for shopping?", a: "For affordable, trend-driven fashion and novelty items, yes. It's not a luxury shopping district — think browsing and street finds rather than destination purchases." },
          { q: "When is the best time to visit Ximending?", a: "Weekend evenings for the most street-performer energy, or a weekday if you'd rather have an easier, less crowded walk through the same streets." },
        ],
      };

    case "taipei-museums-guide-national-palace":
      return {
        title: "Taipei Museums Guide 2026: The National Palace Museum and Beyond",
        description: "The National Palace Museum holds one of the world's great collections of Chinese imperial art — here's what to see, how long to budget, and what else is worth a stop.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cbb024dd3226f8cc19f6f86e505db9bf0d5f5ad4c73f81a468a03c1f5f4bcfd7.jpeg",
        fastFacts: [
          { icon: "Landmark", label: "Headline collection", value: "National Palace Museum — nearly 700,000 Chinese imperial artifacts" },
          { icon: "Clock", label: "Minimum visit time", value: "2-3 hours for the highlights; a full day for serious enthusiasts" },
          { icon: "MapPin", label: "Famous object", value: "The jadeite 'Jadeite Cabbage' carving" },
          { icon: "MapPin", label: "Access", value: "Bus from Shilin MRT station; no direct MRT line" },
        ],
        sections: [
          {
            title: "The National Palace Museum: One of the World's Great Collections",
            content: "The **National Palace Museum** holds nearly 700,000 pieces of Chinese imperial art and artifacts, much of it brought from Beijing's Forbidden City collection during the Chinese Civil War, making it one of the most significant collections of Chinese imperial material culture anywhere in the world, rivaled mainly by its counterpart institution in Beijing. The collection spans bronzes, ceramics, calligraphy, paintings and jade carvings across several millennia, with only a rotating fraction on display at any time given the scale of the full holdings.\n\nThe single most famous individual object is the **Jadeite Cabbage**, a small jade carving shaped into a remarkably lifelike Chinese cabbage with a locust and katydid perched on its leaves — disproportionately popular relative to its size, and usually the first thing visitors ask museum staff to point them toward.",
            tourCard: { slug: "taipei-national-palace-museum-guided-tour", title: "Taipei National Palace Museum Guided Tour", description: "A guided walk through the museum's highlights, including the Jadeite Cabbage, with context a self-guided visit would miss.", price: "From $45", duration: "2.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cbb024dd3226f8cc19f6f86e505db9bf0d5f5ad4c73f81a468a03c1f5f4bcfd7.jpeg" },
          },
          {
            title: "Getting There and How Long to Budget",
            content: "The museum sits outside the MRT network proper — the standard route is an MRT ride to **Shilin station**, followed by a connecting bus, or a taxi from there. Budget at least **2-3 hours** to see the acknowledged highlights without rushing; the full collection and building complex can easily absorb a half-day or more for anyone with a genuine interest in Chinese art history. A guided tour is worth considering here specifically because the context and history behind individual pieces — why certain bronzes or scrolls matter, how the collection ended up in Taiwan — adds considerably more than reading object labels alone.\n\nWeekday mornings are calmer than weekend afternoons, when tour groups and school visits both tend to cluster.",
          },
          {
            title: "Beyond the Palace Museum: Other Taipei Museums Worth a Stop",
            content: "Taipei's museum scene beyond the National Palace Museum is smaller but has genuine standouts. The **Taipei Fine Arts Museum** focuses on Taiwanese and international modern/contemporary art in a striking modernist building near Yuanshan station. The **Confucius Temple** in Datong functions partly as a museum of Confucian philosophy and ritual alongside its role as an active site. For a very different register, the **National Taiwan Museum**, housed in a grand colonial-era building near NTU Hospital station, covers natural history and Taiwan's own cultural history in a smaller, more manageable visit than the Palace Museum.\n\nMost first-time visitors with limited time should prioritize the National Palace Museum over the others unless a specific personal interest (contemporary art, natural history) points elsewhere.",
          },
        ],
        faqs: [
          { q: "How long should I spend at the National Palace Museum?", a: "At least 2-3 hours for the acknowledged highlights, including the Jadeite Cabbage. Serious enthusiasts can easily spend a half-day or more given the scale of the full collection." },
          { q: "How do I get to the National Palace Museum?", a: "Take the MRT to Shilin station, then a connecting bus or taxi — there's no direct MRT line to the museum itself." },
          { q: "What is the most famous object at the museum?", a: "The Jadeite Cabbage, a small jade carving shaped into a remarkably lifelike cabbage with a locust and katydid on its leaves. It's disproportionately popular relative to its size." },
          { q: "Are there other museums worth visiting in Taipei besides the National Palace Museum?", a: "Yes — the Taipei Fine Arts Museum for modern and contemporary art, and the National Taiwan Museum for natural history and local cultural history, both smaller, more manageable visits." },
        ],
      };

    case "dadaocheng-old-street-guide":
      return {
        title: "Dadaocheng and Dihua Street Guide 2026: Taipei's Old Merchant Quarter",
        description: "Herbal medicine shops, dried-goods stalls and restored Qing-and-Japanese-era shophouses — Dadaocheng is Taipei's best-preserved historic quarter.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg",
        fastFacts: [
          { icon: "Landmark", label: "Main street", value: "Dihua Street — restored Qing dynasty and Japanese colonial-era shophouses" },
          { icon: "MapPin", label: "Nearest MRT", value: "Daqiaotou or Beimen station, short walk" },
          { icon: "Utensils", label: "Known for", value: "Dried goods, herbal medicine, tea shops and Chinese New Year market stalls" },
          { icon: "Clock", label: "Visit length", value: "1.5-2.5 hours for an unhurried walk" },
        ],
        sections: [
          {
            title: "Taipei's Best-Preserved Historic Merchant Quarter",
            content: "**Dadaocheng**, the riverside district centered on **Dihua Street**, was Taipei's commercial heart in the late 19th and early 20th centuries, when the area grew rich on tea, cloth and herbal medicine trade through the nearby Tamsui River port. Much of that era's architecture survives in a way few other parts of the city can match — Qing dynasty shophouses alongside Japanese colonial baroque-revival facades, many carefully restored rather than demolished during Taipei's broader modernization. Walking Dihua Street today still means passing dried-goods shops, herbal medicine dispensaries and fabric merchants whose businesses, in some cases, have operated from the same storefronts for generations.\n\nThe area avoids feeling like a preserved museum piece specifically because these are still working, family-run businesses rather than retail fronts built for tourists.",
            tourCard: { slug: "taipei-dadaocheng-dihua-street-temple-walking-tour", title: "Taipei: Dadaocheng & Dihua Street & Temple Walking Tour", description: "A guided walk through the old quarter's shophouses and a nearby working temple.", price: "From $39", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg" },
          },
          {
            title: "What to Buy and Eat",
            content: "Dihua Street is the place to buy dried fruit, Chinese medicinal herbs, high-quality loose-leaf tea and traditional snacks like sun cakes and dried persimmons, often at prices and quality that beat what's sold in more tourist-facing shops elsewhere in the city. In the weeks before Lunar New Year, the street transforms into one of Taipei's busiest seasonal markets, with stalls spilling further out onto the sidewalks and crowds that can take real patience to move through — worth experiencing once, but go with lower expectations of a relaxed browse during that window.\n\nFood-wise, look beyond the dried-goods shops for small noodle and dumpling spots tucked into side streets, several of which have operated quietly for decades without much signage beyond a hand-painted sign.",
            tourCard: { slug: "dadaocheng-walking-tour-of-taipeis-past-present", title: "Dadaocheng: Walking Tour of Taipei's Past & Present", description: "A deeper historical walk through the district's architecture and working shops.", price: "From $45", duration: "2.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg" },
          },
          {
            title: "Getting There and Pairing It With Other Sights",
            content: "Dadaocheng is reachable by a short walk from **Daqiaotou** or **Beimen MRT station**, or combined naturally with a visit to **Longshan Temple** and **Taipei 101** as part of a broader old-quarter-to-modern-skyline loop across the western and central city. The riverside Dadaocheng Wharf, a short walk from Dihua Street, is also worth a stop for its sunset views over the Tamsui River and a rotating lineup of small cafes and bars that have moved into the area's restored warehouses in recent years.\n\nBudget 1.5-2.5 hours for an unhurried walk through the main street and a side street or two, longer if you plan to sit down for tea or a meal along the way.",
          },
        ],
        faqs: [
          { q: "What is Dadaocheng known for?", a: "Restored Qing dynasty and Japanese colonial-era shophouses along Dihua Street, historically Taipei's center for tea, cloth and herbal medicine trade, with many of those businesses still operating today." },
          { q: "How do I get to Dihua Street?", a: "A short walk from Daqiaotou or Beimen MRT station." },
          { q: "What should I buy on Dihua Street?", a: "Dried fruit, Chinese medicinal herbs, loose-leaf tea and traditional snacks like sun cakes, generally at better prices and quality than more tourist-facing shops elsewhere." },
          { q: "Is Dadaocheng busy during Lunar New Year?", a: "Yes, significantly — the street becomes one of the city's busiest seasonal markets in the weeks before the holiday, with heavier crowds than a normal visit." },
        ],
      };

    case "beitou-hot-springs-guide":
      return {
        title: "Beitou Hot Springs Guide 2026: Bathhouses, Etiquette and What to Expect",
        description: "Beitou has been Taipei's hot-spring district since the Japanese colonial era. Here's how public bathhouses and private hotel springs actually differ.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fb8ecdd3799b61e6b317f26aff64bda69434b789d0e131a1085ee9a6516fbabd.jpeg",
        fastFacts: [
          { icon: "MapPin", label: "Distance from city center", value: "Roughly 20 minutes by MRT" },
          { icon: "Droplet", label: "Spring types", value: "White sulfur (milky, mild) and green sulfur (clear, more acidic)" },
          { icon: "DollarSign", label: "Public bathhouse cost", value: "As low as NT$40-60 for basic public pools" },
          { icon: "FileText", label: "Etiquette", value: "Shower thoroughly before entering; most public pools require full nudity, gender-separated" },
        ],
        sections: [
          {
            title: "A Hot-Spring District With a Century of History",
            content: "**Beitou** became a hot-spring resort under Japanese colonial rule in the early 20th century, and the district still carries that era's architectural fingerprints — the restored **Beitou Hot Spring Museum**, originally a Japanese-era public bathhouse, is now a small museum you can tour (shoes off, as it once required of bathers) to see what the original facility looked like. The geothermal heat itself comes from the **Datun Volcano Group**, the same system feeding Yangmingshan's features nearby, and produces two distinct spring types: milky-white sulfur springs and clearer, more acidic green sulfur springs, each marketed slightly differently by the hotels and bathhouses that use them.",
            tourCard: { slug: "taipei-4-hour-beitou-hot-springs-heritage-walking", title: "Taipei: 4-Hour Beitou Hot Springs & Heritage Walking Tour", description: "A guided walk through Beitou's thermal valley and historic bathhouse district before a soak.", price: "From $181", duration: "4 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fb8ecdd3799b61e6b317f26aff64bda69434b789d0e131a1085ee9a6516fbabd.jpeg" },
          },
          {
            title: "Public Bathhouses vs. Private Hotel Rooms",
            content: "Beitou's bathing options split cleanly into two categories. **Public bathhouses** are inexpensive — some basic municipal pools cost as little as NT$40-60 — but are gender-separated and generally require full nudity, following standard Japanese-influenced bathhouse etiquette: shower thoroughly before entering the pool, keep long hair tied up and out of the water, and don't bring towels or phones into the bathing area itself. **Private hotel spring rooms**, rented by time rather than per person, cost considerably more but allow mixed-gender groups, couples or families to bathe together, and typically come with a private tub fed by the same thermal water.\n\nFirst-timers uncomfortable with communal nudity should default to a private room rather than forcing a public bathhouse visit; neither option is considered the 'correct' or more authentic way to experience Beitou.",
          },
          {
            title: "Thermal Valley, Timing and What to Bring",
            content: "**Beitou Thermal Valley**, a visibly steaming, milky-green sulfur pool too hot to bathe in directly, is the district's free, walkable signature sight and worth a stop even if you're not planning to bathe elsewhere that day. Bring your own towel and flip-flops for public bathhouses (some provide rentals, but not always), and avoid bathing on a full stomach or after heavy alcohol, which is both poor etiquette and genuinely unwise given the water temperature.\n\nBeitou pairs naturally with a visit to nearby **Tamsui**'s riverside promenade for sunset, or with **Yangmingshan National Park** further up the same volcanic system for a combined hiking-and-bathing day.",
          },
        ],
        faqs: [
          { q: "Do I have to be naked at Beitou's public bathhouses?", a: "In most gender-separated public pools, yes, by standard local etiquette. Private hotel rooms, rented by time, are the alternative for mixed-gender groups or anyone who prefers not to bathe communally." },
          { q: "How much does a Beitou hot spring cost?", a: "Basic public pools can cost as little as NT$40-60. Private hotel spring rooms cost considerably more but allow mixed-gender bathing in a private tub." },
          { q: "What's the difference between white and green sulfur springs in Beitou?", a: "White sulfur springs are milky in appearance and milder; green sulfur springs are clearer and more acidic. Both are fed by the same Datun Volcano Group geothermal system." },
          { q: "How do I get to Beitou from central Taipei?", a: "By MRT, roughly 20 minutes from the city center, with no transfer required on the main line." },
        ],
      };

    case "taipei-budget-travel-guide":
      return {
        title: "Taipei on a Budget 2026: How Cheap It Actually Is",
        description: "Taipei is one of the better value capitals in Asia for a visitor watching costs — here's where the savings are real and where they're not.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8daab221e31cf4b4164f0555ebea8bc61021f2fd4f1f8f934d28876f7386ed10.jpg",
        fastFacts: [
          { icon: "DollarSign", label: "Night market meal", value: "NT$60-150 (roughly US$2-5) per dish" },
          { icon: "Train", label: "EasyCard fare savings", value: "Roughly 20% cheaper than paper tickets on the MRT" },
          { icon: "Building", label: "Free sights", value: "Longshan Temple, Elephant Mountain, Beitou Thermal Valley, Dadaocheng's streets" },
          { icon: "Home", label: "Budget hostel bed", value: "Roughly US$15-25 per night in the city center" },
        ],
        sections: [
          {
            title: "Food Is Where Taipei's Value Is Most Obvious",
            content: "Taipei's night market economy means a genuinely good meal rarely costs more than a few dollars — most individual stall dishes run **NT$60-150, roughly US$2-5**, and a full night's worth of grazing across several stalls at Shilin, Raohe or Ningxia typically lands under US$15 even eating generously. This isn't a compromise on quality; night market food is a core part of Taiwanese food culture, not a cheap substitute for 'real' restaurants, and some of the city's most locally beloved dishes (beef noodle soup, oyster omelets, the Shilin fried chicken cutlet) are built around this price point by design, not by budget necessity.\n\nSit-down restaurants and Din Tai Fung-tier dining cost more, but even mid-range Taipei restaurants are noticeably cheaper than equivalent quality in Tokyo, Hong Kong or Singapore.",
            tourCard: { slug: "taipei-2-hour-raohe-night-market-walking-tour", title: "Taipei: 2-Hour Raohe Night Market Walking Tour", description: "A guided night market walk that maximizes value by skipping the mediocre stalls.", price: "From $78", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9a93e9c213f8958b4ec19e656eddff00cf009f5799d4da38df6f883acb67576b.png" },
          },
          {
            title: "Transport and Free Sights",
            content: "An **EasyCard** cuts MRT fares roughly 20% below paper ticket prices and covers buses too, making public transit the clear cost-effective choice over taxis for almost every trip within the city. A number of Taipei's best sights cost nothing at all: **Longshan Temple** is free to enter, the **Elephant Mountain** hike is an unticketed public trail, **Beitou Thermal Valley** is a free walkway, and simply wandering **Dadaocheng**'s old streets or a night market costs only what you choose to spend on food.\n\nTaipei 101's observatory and the National Palace Museum are the main paid exceptions among the headline sights, and both are reasonably priced relative to comparable attractions elsewhere in Asia.",
          },
          {
            title: "Accommodation and Realistic Daily Budgets",
            content: "Budget hostel beds in central Taipei run roughly **US$15-25 per night**, and clean, simple guesthouse or budget hotel rooms are available from around US$35-50. Combined with cheap night market food and EasyCard-discounted transit, a genuinely frugal daily budget of US$35-50 covers accommodation, food and local transport for most budget-conscious travelers, with day trips (Jiufen, Beitou) adding modest extra cost on top via bus or train fares rather than requiring an expensive tour every time.\n\nWhere costs rise fastest: private day-trip tours, fast-track attraction tickets, and alcohol at bars rather than convenience stores — all avoidable if cost matters more than convenience.",
          },
        ],
        faqs: [
          { q: "Is Taipei cheap to visit?", a: "Relative to Tokyo, Hong Kong or Singapore, yes — night market meals cost a few dollars, EasyCard transit is discounted and efficient, and several top sights (Longshan Temple, Elephant Mountain, Beitou Thermal Valley) are free." },
          { q: "What's a realistic daily budget for Taipei?", a: "Roughly US$35-50 per day covers budget accommodation, night market food and EasyCard-discounted local transport for a frugal traveler." },
          { q: "What are the free things to do in Taipei?", a: "Longshan Temple, the Elephant Mountain hike, Beitou Thermal Valley, and walking the old streets of Dadaocheng or any night market (food itself isn't free, but entry and browsing are)." },
          { q: "Does the EasyCard actually save money?", a: "Yes — EasyCard fares on the MRT run roughly 20% cheaper than single-journey paper tickets, and it also works on buses." },
        ],
      };

    case "taipei-luxury-travel-guide":
      return {
        title: "Luxury Taipei 2026: High-End Hotels, Private Tours and Fine Dining",
        description: "Taipei's luxury tier is quieter and less flashy than Hong Kong's or Singapore's, but it's genuinely there — here's where the money goes well.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c6e6382cd4e43257d35e28c523c9ac75b5c4bd79122f4ce9656a2ca3ef3fbd4.png",
        fastFacts: [
          { icon: "Star", label: "Known for", value: "High-end private dining, premium chauffeured day tours, understated five-star hotels" },
          { icon: "MapPin", label: "Fine dining district", value: "Xinyi, around Taipei 101" },
          { icon: "Utensils", label: "Michelin presence", value: "Multiple starred restaurants, including Taiwanese and Cantonese fine dining" },
          { icon: "Car", label: "Private transport", value: "Premium sedan/van charters common for full-day private touring" },
        ],
        sections: [
          {
            title: "A Quieter, More Food-Focused Luxury Scene",
            content: "Taipei's luxury travel identity is less about flash than Hong Kong's harbor-view hotels or Singapore's branded towers, and more about an exceptional, understated fine-dining scene and genuinely attentive five-star hospitality. The **Xinyi district**, anchored by Taipei 101, holds the densest concentration of high-end hotels and restaurants, including multiple **Michelin-starred** establishments covering everything from refined Taiwanese cuisine to Cantonese and French fine dining. The city's top hotels lean toward understated design and exceptional service over the most ostentatious lobbies, which matches a broader Taiwanese hospitality style that prizes attentiveness over spectacle.",
          },
          {
            title: "Private Touring and Chauffeured Days",
            content: "A premium sedan or van charter with a private driver is the standard way to do Taipei at the luxury tier — covering Jiufen, Beitou or a multi-stop city day without any public-transit logistics, on a schedule set entirely by the traveler rather than a group tour's timetable. This matters more in Taipei than in some destinations because several of the best day trips (Jiufen, Yangmingshan, Wulai) involve winding mountain roads where a private, air-conditioned vehicle with a driver who knows the route well is a genuine upgrade over a public bus, not just a comfort indulgence.",
            tourCard: { slug: "taipei-private-guided-tour-by-premium-sedanvan", title: "Taipei: Private Guided Tour by Premium Sedan/Van", description: "A fully private, chauffeured day built around whatever itinerary you set.", price: "From $350", duration: "Full day", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c6e6382cd4e43257d35e28c523c9ac75b5c4bd79122f4ce9656a2ca3ef3fbd4.png" },
          },
          {
            title: "Where the Spending Actually Pays Off",
            content: "The clearest luxury upgrades in Taipei are a premium Taipei 101 observatory experience with the open-air 'Skyline' tier, a private driver for multi-stop day trips, reservations at one of the city's Michelin-starred restaurants (book well ahead, especially for Taiwanese tasting-menu spots), and a private Maokong Gondola or teahouse experience away from the general public cabin queue. Luxury hotel spa packages, including private Beitou hot spring suites at five-star properties, are also a genuine step up from the public bathhouse experience for travelers specifically prioritizing privacy and comfort over the more communal, cheaper version.\n\nWhat doesn't scale with spending: night market food, which is excellent regardless of budget tier and arguably loses something in a formalized, white-tablecloth version.",
          },
        ],
        faqs: [
          { q: "Does Taipei have a serious fine-dining scene?", a: "Yes — Xinyi district holds multiple Michelin-starred restaurants spanning Taiwanese, Cantonese and French cuisine, alongside a broader scene of highly regarded independent restaurants." },
          { q: "Is a private driver worth it in Taipei?", a: "For multi-stop day trips like Jiufen or Yangmingshan, yes — it removes public-transit logistics on routes that often involve winding mountain roads, and runs on your own schedule rather than a group tour's." },
          { q: "What's a worthwhile luxury upgrade at Taipei 101?", a: "The premium open-air 'Skyline' observatory tier, for travelers who specifically want an exposed, higher vantage point beyond the standard enclosed 89th-floor deck." },
          { q: "Can you get a private hot spring experience in Beitou?", a: "Yes — several five-star hotels in Beitou offer private spring suites, a step up in privacy and comfort from the public bathhouse option." },
        ],
      };

    case "keelung-day-trip-guide":
      return {
        title: "Keelung Day Trip from Taipei 2026: The Port City Guide",
        description: "Keelung is both a cruise port and a genuine day-trip destination in its own right, built around its famous Miaokou night market and a working harbor.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9a93e9c213f8958b4ec19e656eddff00cf009f5799d4da38df6f883acb67576b.png",
        fastFacts: [
          { icon: "MapPin", label: "Distance from Taipei", value: "Roughly 45-60 minutes by train or bus" },
          { icon: "Ship", label: "Also known for", value: "A major cruise port — many shore excursions start here" },
          { icon: "Utensils", label: "Signature stop", value: "Miaokou Night Market, one of Taiwan's most famous food markets" },
          { icon: "MapPin", label: "Nearby pairing", value: "Yehliu Geopark's rock formations, a short distance further" },
        ],
        sections: [
          {
            title: "A Working Port City, Not a Polished Tourist Town",
            content: "**Keelung** sits on Taiwan's northern coast, roughly 45-60 minutes from Taipei by train or bus, and functions as both a genuine cruise port — a meaningful share of visitors arrive here specifically on a shore excursion day — and a worthwhile independent day trip for anyone based in Taipei. Unlike Jiufen's postcard prettiness, Keelung reads as a real, working harbor city, which gives it a different, less staged character: fishing boats, a functioning container port, and a downtown built around decades of maritime trade rather than a curated old-street experience.",
            tourCard: { slug: "keelung-shore-excursion-taipei-city-one-day-tour", title: "Keelung Shore Excursion: Taipei City One Day Tour", description: "Built for cruise arrivals, covering Taipei's highlights in the window a port call allows.", price: "From $120", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9a93e9c213f8958b4ec19e656eddff00cf009f5799d4da38df6f883acb67576b.png" },
          },
          {
            title: "Miaokou Night Market: Keelung's Main Event",
            content: "**Miaokou Night Market**, named for the temple at one end of the street, is consistently ranked among Taiwan's best night markets by locals, built around a compact, walkable strip dense with long-running food stalls rather than Shilin's sprawl. Specialties worth seeking out include tempura-style fried fish cakes, a thick seafood soup called 'ding bian hu', and braised pork rice variations distinct from the Taipei versions. Because Keelung sees fewer international tourists than Taipei's major markets, prices and the overall pace feel a notch more local, even though the market is well known within Taiwan itself.",
            tourCard: { slug: "keelung-guided-walking-tour-with-snacks-and-drink", title: "Keelung: Guided Walking Tour with Snacks and Drink", description: "A guided walk through Keelung's harbor and Miaokou market with a local pointing out the specialties.", price: "From $55", duration: "3 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9a93e9c213f8958b4ec19e656eddff00cf009f5799d4da38df6f883acb67576b.png" },
          },
          {
            title: "Pairing Keelung With Yehliu and the Northeast Coast",
            content: "Keelung sits naturally on the way to **Yehliu Geopark**, famous for its wind-and-wave-carved rock formations including the 'Queen's Head', making it easy to combine both into a single northeast-coast day rather than treating Keelung as a standalone trip. If you're arriving by cruise ship on a shore excursion, most operators build a combined itinerary covering Keelung's harbor area and a transfer into central Taipei for the headline sights, given the limited window a port call typically allows.\n\nIndependent travelers based in Taipei can reach Keelung directly by train from Taipei Main Station, making it one of the more straightforward rail day trips in the region without needing a bus transfer.",
          },
        ],
        faqs: [
          { q: "How far is Keelung from Taipei?", a: "Roughly 45-60 minutes by train or bus, making it a straightforward half-day or full-day trip." },
          { q: "What is Keelung known for?", a: "Its working harbor, status as a major cruise port, and Miaokou Night Market, consistently ranked among Taiwan's best food markets." },
          { q: "Can I combine Keelung with Yehliu Geopark?", a: "Yes — Keelung sits naturally on the route to Yehliu's famous rock formations, and many day trips combine both into a single northeast-coast itinerary." },
          { q: "Do cruise ships stop in Keelung?", a: "Yes, Keelung is a major cruise port for northern Taiwan, and many shore excursions use it as the gateway into central Taipei." },
        ],
      };

    case "sun-moon-lake-day-trip":
      return {
        title: "Sun Moon Lake Day Trip from Taipei 2026: Is It Worth the Distance?",
        description: "Taiwan's largest lake sits in the central mountains, a genuinely long way from Taipei — here's the honest travel time and whether a day trip makes sense.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5adf02b9a92dc2465d171e149d64887572c8c7932681c4c9d489fdaec9cb52c6.jpg",
        fastFacts: [
          { icon: "MapPin", label: "Distance from Taipei", value: "Roughly 3-3.5 hours each way by bus or high-speed rail plus transfer" },
          { icon: "Droplet", label: "What it is", value: "Taiwan's largest natural lake, in the central Nantou mountains" },
          { icon: "Clock", label: "Honest day length", value: "12+ hours round trip for a single-day visit" },
          { icon: "Ship", label: "Signature activity", value: "A boat cruise across the lake, stopping at Ita Thao and Xuanguang Temple" },
        ],
        sections: [
          {
            title: "Taiwan's Largest Lake, Deep in the Central Mountains",
            content: "**Sun Moon Lake**, in Nantou County in Taiwan's central mountains, is the island's largest natural lake and one of its most photographed landscapes — named for the contrasting round (sun) and crescent (moon) shapes of its two halves, split by Lalu Island near the center. The lake is surrounded by forested hills and several cultural sites tied to the local indigenous Thao people, including the lakeside village of **Ita Thao**, and the hillside **Wenwu Temple** and **Xuanguang Temple**, both popular boat-cruise stops.\n\nThe lake's main appeal is the combination of scenery and a slower pace than Taipei — a boat ride across calm water framed by mountains, rather than a single specific landmark to check off.",
            tourCard: { slug: "from-taipei-private-sun-moon-lake-tour-with-boat", title: "From Taipei: Private Sun Moon Lake Tour with Boat Cruise", description: "A private day trip that handles the long transfer and includes the signature lake cruise.", price: "From $420", duration: "12 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5adf02b9a92dc2465d171e149d64887572c8c7932681c4c9d489fdaec9cb52c6.jpg" },
          },
          {
            title: "The Honest Travel Time, and Whether a Day Trip Makes Sense",
            content: "Sun Moon Lake sits roughly **3 to 3.5 hours** from Taipei each way by direct bus, or by high-speed rail to Taichung followed by a connecting bus — there's no direct train to the lake itself. A single-day round trip adds up to **12 or more hours**, including boat-cruise and sightseeing time at the lake, which makes this one of the longer day trips offered out of Taipei and a genuinely tiring one if you're also planning a full day in the city before or after.\n\nFor travelers with a flexible itinerary, pairing Sun Moon Lake with **Alishan** as a 2-3 day loop through central Taiwan, rather than a single exhausting day from Taipei, gets considerably more out of the region without the same round-trip time penalty.",
            tourCard: { slug: "from-taipei-city-3-day-sun-moon-lake-alishan", title: "From Taipei City: 3-Day Sun Moon Lake & Alishan Private Tour", description: "The unhurried version, covering both central Taiwan highlights without a single-day time crunch.", price: "From $1200", duration: "3 days", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5adf02b9a92dc2465d171e149d64887572c8c7932681c4c9d489fdaec9cb52c6.jpg" },
          },
          {
            title: "What to Do Once You're There",
            content: "The boat cruise, stopping at **Ita Thao** village, **Xuanguang Temple** and **Shuishe Pier**, is the standard way to see the lake and covers its main sights in a few hours. Cyclists rate the lake's paved bikeway, considered one of Taiwan's best, as a genuine highlight if time allows a longer visit. Ita Thao village itself has a small market and food stalls reflecting Thao indigenous culture, worth a slower look rather than a rushed stop between boat departures.\n\nIf you do commit to the single-day version from Taipei, prioritize the boat cruise and one of the two temples over trying to add a lakeside hike, given how much of the day the round-trip transfer already consumes.",
          },
        ],
        faqs: [
          { q: "How far is Sun Moon Lake from Taipei?", a: "Roughly 3-3.5 hours each way by direct bus or high-speed rail to Taichung plus a connecting bus. There's no direct train to the lake." },
          { q: "Is a Sun Moon Lake day trip from Taipei worth it?", a: "It's doable but genuinely long — 12 or more hours round trip. If your schedule allows it, pairing the lake with Alishan over 2-3 days gets considerably more out of the region for similar total effort." },
          { q: "What is there to do at Sun Moon Lake?", a: "A boat cruise stopping at Ita Thao village, Xuanguang and Wenwu temples, plus one of Taiwan's best-rated paved cycling routes around the lakeshore." },
          { q: "What is Ita Thao?", a: "A lakeside village tied to the local indigenous Thao people, with a small market and food stalls, and a regular stop on the Sun Moon Lake boat cruise." },
        ],
      };

    case "alishan-day-trip-guide":
      return {
        title: "Alishan Day Trip and Overnight Guide 2026: The Sunrise Mountain Railway",
        description: "Alishan's alpine forests and narrow-gauge railway are one of Taiwan's signature mountain experiences — but the famous sunrise viewing really needs an overnight.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5e8e7383b8959d017c2c556c35fc260a4d3f00951741841d604f808adba4e41a.jpeg",
        fastFacts: [
          { icon: "Mountain", label: "What it is", value: "A high-altitude national scenic area in central Taiwan, roughly 2,200m elevation" },
          { icon: "Train", label: "Signature feature", value: "The historic narrow-gauge Alishan Forest Railway" },
          { icon: "Sun", label: "Famous for", value: "Sunrise viewing from Zhushan, and a 'sea of clouds' below the peaks" },
          { icon: "Clock", label: "Honest recommendation", value: "An overnight, not a day trip, if sunrise viewing matters to you" },
        ],
        sections: [
          {
            title: "Alpine Forest, a Historic Railway and a Famous Sunrise",
            content: "**Alishan**, a national scenic area in Taiwan's central mountains at roughly 2,200 meters elevation, is known for ancient cypress and cedar forest trails, cool mountain air that's a genuine relief from Taipei's lowland humidity, and the **Alishan Forest Railway**, a narrow-gauge line built originally for logging during the Japanese colonial era and now run as a scenic passenger service through switchbacks and forest. The area's most famous single experience is the **sunrise viewing point at Zhushan**, where visitors gather before dawn to watch the sun rise over a 'sea of clouds' settled in the valleys below — a genuinely spectacular sight on a clear morning, and one of Taiwan's most iconic mountain images.",
          },
          {
            title: "Why This One Really Needs an Overnight",
            content: "Alishan sits far enough from Taipei, and the sunrise viewing happens early enough before dawn, that a genuine single-day round trip from Taipei can't realistically include it — the logistics require either an overnight in or near the scenic area, or accepting that you'll see Alishan's forests and railway without the sunrise. Most operators sell this honestly as a **2-day** trip: travel and afternoon arrival on day one, a pre-dawn sunrise viewing and forest walk on day two before heading back. Treat any itinerary promising a same-day Taipei-to-Alishan-sunrise-and-back trip with real skepticism; the geography doesn't support it comfortably.",
            tourCard: { slug: "from-taipei-alishan-2-days-private-tour", title: "From Taipei: Alishan 2 Days Private Tour", description: "The honest version — an overnight that actually allows time for the sunrise viewing.", price: "From $890", duration: "2 days", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5e8e7383b8959d017c2c556c35fc260a4d3f00951741841d604f808adba4e41a.jpeg" },
          },
          {
            title: "Combining Alishan With Sun Moon Lake",
            content: "Because both destinations sit in Taiwan's central region and require a similarly long transfer from Taipei, combining **Alishan and Sun Moon Lake** into a single 3-day trip is the most efficient way to see both without doubling up on travel time. This also spreads the sunrise-viewing early wake-up across a fuller itinerary rather than making it the sole purpose of an overnight stay. Pack warm layers regardless of season — Alishan's altitude means noticeably cooler temperatures than lowland Taiwan, especially before dawn at the sunrise viewpoint.",
            tourCard: { slug: "from-taipei-private-3-day-tour-to-sun-moon", title: "From Taipei: Private 3-Day Tour to Sun Moon Lake and Alishan", description: "Both central Taiwan highlights in one trip, sharing the long transfer time efficiently.", price: "From $1350", duration: "3 days", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5adf02b9a92dc2465d171e149d64887572c8c7932681c4c9d489fdaec9cb52c6.jpg" },
          },
        ],
        faqs: [
          { q: "Can you see Alishan's sunrise on a day trip from Taipei?", a: "Realistically, no — the distance and the pre-dawn timing of the sunrise viewing require an overnight in or near the scenic area. Treat any same-day promise with skepticism." },
          { q: "What is the Alishan Forest Railway?", a: "A historic narrow-gauge railway originally built for logging during the Japanese colonial era, now run as a scenic passenger line through the area's switchbacks and forest." },
          { q: "How cold is it at Alishan?", a: "Noticeably cooler than lowland Taiwan given the roughly 2,200m elevation, especially before dawn — pack warm layers regardless of the season you're visiting." },
          { q: "Should I combine Alishan with Sun Moon Lake?", a: "Yes, if your schedule allows — both sit in the same central region, so combining them into a 3-day trip is more efficient than two separate long trips from Taipei." },
        ],
      };

    case "taipei-7-day-itinerary":
      return {
        title: "The Perfect 7-Day Taiwan Itinerary (2026): Taipei Plus the Rest of the Island",
        description: "A week gives Taipei's 3-day core room to extend into Sun Moon Lake, Alishan or Taroko Gorge — here's how to structure the full week without rushing.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e47d3f0f962cc7bd362da4d85a5ae1f321fceebb78a91f3c8ffaa921ddf757.jpg",
        sections: [
          {
            title: "Days 1-3: The Taipei Core",
            content: "Follow the 3-day Taipei itinerary as the foundation of the week: temples, Taipei 101 and a night market on day one, Jiufen and Shifen on day two, Beitou's hot springs and Yangmingshan on day three. This covers Taipei's genuine essentials thoroughly rather than skimming them to rush toward the rest of the island, and it's worth resisting the urge to compress this into two days just to free up more time elsewhere — Taipei rewards the full three.",
          },
          {
            title: "Days 4-5: Central Taiwan — Sun Moon Lake and Alishan",
            content: "Use a high-speed rail connection or a long-distance bus to reach **Taichung** or directly toward **Nantou**, and spend two days covering **Sun Moon Lake**'s boat cruise and **Alishan**'s forest railway and sunrise viewing — the pairing we recommend over attempting either as an exhausting single day from Taipei. This is also the point in the trip where the pace shifts from Taipei's density to Taiwan's slower, greener interior, which is a meaningful contrast most visitors comment on afterward.",
            tourCard: { slug: "from-taipei-private-3-day-tour-to-sun-moon", title: "From Taipei: Private 3-Day Tour to Sun Moon Lake and Alishan", description: "Covers both central Taiwan highlights; adapt to 2 days if your week is tighter elsewhere.", price: "From $1350", duration: "3 days", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5adf02b9a92dc2465d171e149d64887572c8c7932681c4c9d489fdaec9cb52c6.jpg" },
          },
          {
            title: "Days 6-7: Hualien and Taroko Gorge, or Back to Taipei for a Slower Finish",
            content: "If your route and transport allow it, close the trip with **Taroko Gorge** near Hualien — ideally as an overnight rather than a rushed day trip, given how much of a single day the transfer alone consumes. Alternatively, if logistics make a return to Taipei more practical from wherever central Taiwan left you, spend the final two days back in the city on anything the first three days didn't cover: a proper National Palace Museum visit, Ximending, Dadaocheng's streets at a slower pace, or a second attempt at Elephant Mountain if the weather wasn't cooperative the first time.\n\nEither version closes a full week well; which one fits depends more on your return flight's airport and your tolerance for one more long transfer day.",
            tourCard: { slug: "from-taipei-two-day-journey-through-hualien-and", title: "From Taipei: Two-Day Journey Through Hualien and Yilan Trip", description: "An overnight structure for Taroko Gorge and the east coast, removing the single-day time crunch.", price: "From $980", duration: "2 days", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/914e6dd4cbb598a32d3d83becf65282b1eca7473b0710116e60936d530f99cef.jpeg" },
          },
        ],
        faqs: [
          { q: "Is 7 days enough to see Taiwan beyond Taipei?", a: "It's enough for a well-paced trip combining Taipei's 3-day core with 2 days in central Taiwan (Sun Moon Lake and Alishan) and 2 more for either Taroko Gorge or a slower Taipei finish — not enough to also add the south or east coast in depth." },
          { q: "Should I spend all 7 days in Taipei instead?", a: "Only if you'd genuinely rather go deep on the city than see the rest of the island — Taipei alone can absorb a week, but most first-time visitors get more out of splitting time between the capital and at least one of the central mountain regions." },
          { q: "What's the most efficient way to see Sun Moon Lake and Alishan in a week-long trip?", a: "Treat them as a single 2-day central Taiwan block via high-speed rail to Taichung, rather than two separate trips from Taipei." },
          { q: "Is Taroko Gorge worth adding to a 7-day Taiwan trip?", a: "Yes, if your route allows an overnight near Hualien rather than squeezing it into a single exhausting day — it's one of Taiwan's most dramatic landscapes." },
        ],
      };

    case "taiwan-high-speed-rail-guide":
      return {
        title: "Taiwan High-Speed Rail Guide 2026: Booking, Routes and Whether It's Worth It",
        description: "Taiwan's bullet train connects Taipei to the west coast in a fraction of the drive time. Here's how booking actually works and which routes matter for visitors.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e47d3f0f962cc7bd362da4d85a5ae1f321fceebb78a91f3c8ffaa921ddf757.jpg",
        fastFacts: [
          { icon: "Train", label: "Top speed", value: "Up to 300 km/h" },
          { icon: "Clock", label: "Taipei to Taichung", value: "Roughly 50 minutes" },
          { icon: "Clock", label: "Taipei to Kaohsiung", value: "Roughly 1.5-2 hours" },
          { icon: "Ticket", label: "Booking", value: "Official THSR website or app, up to 28 days ahead; standby fares for same-day travel" },
        ],
        sections: [
          {
            title: "What the THSR Covers, and What It Doesn't",
            content: "Taiwan's **High Speed Rail (THSR)** runs down the island's west coast, connecting Taipei to Taoyuan, Hsinchu, Taichung, Tainan and Kaohsiung at speeds up to 300 km/h, cutting a drive that could take 4-5 hours down to **under 2 hours** end to end. It's the fastest and most comfortable way to reach Taichung (for Sun Moon Lake and Alishan connections) or the southern cities from Taipei. What it doesn't cover is the east coast — Hualien and Taroko Gorge are reached by a separate conventional rail line (the TRA), not the THSR, since the mountainous eastern geography has made a high-speed line there impractical to build.\n\nStations sit outside some city centers (THSR Taichung, for instance, is separate from the conventional Taichung rail station, requiring a short transfer), which is worth factoring into connection times.",
          },
          {
            title: "Booking: Easier Than It Looks",
            content: "Tickets can be booked online through the official **THSR website or app** up to 28 days in advance, with English-language booking fully supported and no need for a Taiwan phone number or local payment method for most booking paths. Walk-up and standby tickets are also available at stations for same-day travel, though reserved seats on popular routes and times (Friday evenings, holiday weekends) can sell out, so booking ahead is worth it if your schedule is fixed. A rail pass covering multiple days of THSR travel exists for visitors planning several inter-city trips, though it only pays off if you're making more than two or three rides during your visit.\n\nSeat classes are straightforward: standard cars and a pricier Business car with wider seats and a quieter cabin, plus a dedicated car for passengers with large luggage on some routes.",
            tourCard: { slug: "taipei-taipei-hualien-one-day-tour", title: "Taipei: Taipei-Hualien One Day Tour", description: "Uses the conventional TRA line rather than the THSR, since Hualien sits outside the high-speed network.", price: "From $485", duration: "1 day", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/914e6dd4cbb598a32d3d83becf65282b1eca7473b0710116e60936d530f99cef.jpeg" },
          },
          {
            title: "When the THSR Is Actually Worth It for a Visitor",
            content: "For a Taipei-based trip extending to **Sun Moon Lake, Alishan or Kaohsiung**, the THSR is close to essential — the time saved over a bus is substantial, and the comfort difference on a multi-hour journey matters. For destinations the THSR doesn't reach directly (Jiufen, Beitou, Yangmingshan, Hualien), it's irrelevant; those are MRT, bus or conventional-rail trips instead. Budget the short transfer time at THSR stations that sit outside city centers, and don't assume every THSR stop drops you exactly where you want to be without a connecting ride.",
          },
        ],
        faqs: [
          { q: "Does Taiwan's high-speed rail go to Hualien or Taroko Gorge?", a: "No — the east coast is served by a separate conventional rail line (TRA), not the THSR. The mountainous terrain has made a high-speed line to the east coast impractical." },
          { q: "How do I book THSR tickets?", a: "Through the official THSR website or app, up to 28 days in advance, with full English-language support. Walk-up and standby tickets are also available at stations for same-day travel." },
          { q: "How long does Taipei to Taichung take by THSR?", a: "Roughly 50 minutes, compared to several hours by car or conventional bus." },
          { q: "Is a Taiwan rail pass worth buying?", a: "Only if you're making more than two or three THSR trips during your visit — for a single round trip, buying individual tickets is usually simpler and not meaningfully more expensive." },
        ],
      };

    case "taipei-coffee-culture-guide":
      return {
        title: "Taipei Coffee Culture Guide 2026: Specialty Shops and the City's Cafe Scene",
        description: "Taipei's coffee scene has grown into one of Asia's more serious specialty markets, with a strong parallel culture of slow, design-forward independent cafes.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg",
        fastFacts: [
          { icon: "Coffee", label: "Known for", value: "A dense independent specialty-coffee scene, strong in third-wave roasting" },
          { icon: "MapPin", label: "Dense cafe districts", value: "Da'an, Zhongshan, and the Dadaocheng old quarter" },
          { icon: "DollarSign", label: "Typical specialty coffee price", value: "NT$120-200 (roughly US$4-6.50)" },
          { icon: "Building", label: "Café style", value: "Ranges from minimalist third-wave bars to restored old shophouses" },
        ],
        sections: [
          {
            title: "A Specialty Scene That Grew Up Fast",
            content: "Taipei's coffee culture has developed into one of the more serious specialty-coffee markets in Asia over roughly the past decade, driven by a wave of independent roasters and baristas who've competed internationally, including Taiwanese representation at the World Barista Championship. The scene isn't concentrated in one tourist-facing strip; it's spread across neighborhoods, with **Da'an district** holding a particularly dense cluster of small, design-conscious cafes, many run by owner-baristas who roast their own beans or source carefully from small international roasters.\n\nThis matters for visitors because it means a genuinely good cup of coffee is easy to find without hunting for a single famous address — the depth of the scene is broad rather than concentrated in a handful of landmark cafes.",
          },
          {
            title: "Old Shophouses Turned Into Cafes",
            content: "Alongside the minimalist third-wave bars, Taipei has a parallel strand of cafes set inside restored old buildings — particularly in **Dadaocheng**, where several Qing-and-Japanese-era shophouses along and near Dihua Street have been converted into slow, atmospheric cafes that lean into the architecture rather than hiding it. These spots tend to be slower-paced than the espresso-bar style common in Da'an, better suited to sitting with a book or a conversation for an hour than a quick takeaway order.\n\nTaiwan also grows its own coffee in small quantities, mainly in the mountains around Yunlin and Chiayi counties, and a handful of Taipei cafes specifically feature Taiwan-grown beans as a point of pride, worth seeking out if you want something distinct from the imported-bean norm.",
            tourCard: { slug: "dadaocheng-walking-tour-of-taipeis-past-present", title: "Dadaocheng: Walking Tour of Taipei's Past & Present", description: "A walk through the old quarter that naturally passes several of its restored shophouse cafes.", price: "From $45", duration: "2.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg" },
          },
          {
            title: "What to Expect Price- and Etiquette-Wise",
            content: "A specialty pour-over or espresso drink typically runs **NT$120-200, roughly US$4-6.50**, noticeably more than a convenience-store coffee but in line with specialty pricing elsewhere in the region. Many independent cafes, especially smaller ones, limit laptop use or working sessions during busy hours, or charge a modest minimum spend for longer stays — a sign of the scene's seriousness about hospitality and table turnover rather than an unusual restriction, and worth checking a shop's posted policy before settling in for a multi-hour work session.",
          },
        ],
        faqs: [
          { q: "Is Taipei known for good coffee?", a: "Yes — it has one of the more developed specialty-coffee scenes in Asia, with independent roasters and baristas who've competed internationally, concentrated especially in the Da'an district." },
          { q: "How much does specialty coffee cost in Taipei?", a: "Roughly NT$120-200, about US$4-6.50, for a specialty pour-over or espresso drink at an independent cafe." },
          { q: "Does Taiwan grow its own coffee?", a: "Yes, in small quantities, mainly in the mountains around Yunlin and Chiayi counties. A handful of Taipei cafes specifically feature Taiwan-grown beans." },
          { q: "Where are Taipei's best cafe districts?", a: "Da'an district for a dense cluster of minimalist specialty-coffee bars, and Dadaocheng for slower, atmospheric cafes set inside restored old shophouses." },
        ],
      };

    case "taipei-lgbtq-friendly-guide":
      return {
        title: "LGBTQ+ Travel in Taipei 2026: Taiwan's Status as Asia's Most Progressive Country",
        description: "Taiwan legalized same-sex marriage in 2019, the first in Asia, and Taipei hosts the region's largest Pride parade. Here's what that means for visiting travelers.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07ee1f514ef3b84e0c0c0781cfcb37438fdee4f2e95d15bbe98e93c4ba3e6274.jpeg",
        fastFacts: [
          { icon: "FileText", label: "Legal status", value: "Same-sex marriage legal since May 2019 — the first in Asia" },
          { icon: "Users", label: "Pride parade", value: "Taiwan Pride, held in Taipei each autumn — the largest in Asia" },
          { icon: "MapPin", label: "LGBTQ+ nightlife district", value: "Red House area, Ximending" },
          { icon: "Heart", label: "General attitude", value: "Widely considered Asia's most socially progressive country on LGBTQ+ issues" },
        ],
        sections: [
          {
            title: "Taiwan's Legal and Social Standing",
            content: "Taiwan became the **first place in Asia** to legalize same-sex marriage, in May 2019, following a 2017 constitutional court ruling and a subsequent legislative process. This legal milestone reflects a broader social position: Taiwan is widely regarded, including by LGBTQ+ advocacy organizations, as the most socially progressive country in Asia on LGBTQ+ issues, with anti-discrimination protections, visible public support, and a political mainstream that includes openly LGBTQ+ legislators. This doesn't mean every corner of Taiwanese society is uniformly accepting — older generations and more conservative families can hold more traditional views — but visitors, including same-sex couples, generally report Taipei as a comfortable, low-friction destination with little of the overt difficulty some other Asian capitals present.",
          },
          {
            title: "Taiwan Pride and the Red House Scene",
            content: "**Taiwan Pride**, held in Taipei each autumn, is the largest Pride event in Asia by attendance, drawing both domestic and international visitors and functioning as a genuine city-wide celebration rather than a small gathering. Outside Pride season, Taipei's LGBTQ+ nightlife centers on the area around the **Red House** in Ximending, a historic octagonal building now surrounded by bars, cafes and a small weekend market with a strong LGBTQ+-owned and LGBTQ+-friendly business presence. This gives visitors a reliable, concentrated area to find community-oriented venues rather than needing to search across the whole city.",
            tourCard: { slug: "ximending-private-photoshoot-with-taipei", title: "Ximending: Private Photoshoot with Taipei Photographer", description: "Covers the Ximending district, including the Red House area, as part of a guided photo session.", price: "From $150", duration: "1 hour", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07ee1f514ef3b84e0c0c0781cfcb37438fdee4f2e95d15bbe98e93c4ba3e6274.jpeg" },
          },
          {
            title: "Practical Notes for LGBTQ+ Travelers",
            content: "Hotel bookings for same-sex couples are routine and uneventful in Taipei, and public displays of affection, while still more common among younger generations generally across Taiwanese society regardless of orientation, don't draw the kind of attention they might in more conservative parts of Asia. Outside the capital, attitudes can be somewhat more conservative in smaller towns and rural areas, though this is a difference of degree rather than a meaningfully unsafe situation — nothing on the order of destinations where LGBTQ+ travelers need to actively plan around legal risk.\n\nFor specific venue recommendations beyond the Red House area, LGBTQ+ travel community resources and apps tend to stay current with Taipei's nightlife turnover better than a static guide can.",
          },
        ],
        faqs: [
          { q: "Is Taiwan safe for LGBTQ+ travelers?", a: "Yes — Taiwan is widely regarded as Asia's most socially progressive country on LGBTQ+ issues, with same-sex marriage legal since 2019 and strong anti-discrimination protections. Taipei specifically is considered a comfortable, low-friction destination." },
          { q: "When is Taiwan Pride?", a: "Each autumn in Taipei. It's the largest Pride event in Asia by attendance." },
          { q: "Where is Taipei's LGBTQ+ nightlife concentrated?", a: "Around the Red House in Ximending, a historic building surrounded by bars, cafes and a small market with a strong LGBTQ+-friendly business presence." },
          { q: "Was Taiwan really the first in Asia to legalize same-sex marriage?", a: "Yes — in May 2019, following a 2017 constitutional court ruling, making it the first place in Asia to do so." },
        ],
      };

    case "taipei-rainy-day-activities":
      return {
        title: "Taipei Rainy Day Guide 2026: What to Do When Typhoon Season Hits",
        description: "Taipei's humid, typhoon-prone climate means rainy days are common — here's a real backup plan that doesn't waste the day.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        fastFacts: [
          { icon: "Building", label: "Top indoor pick", value: "Taipei 101 Observatory — fully enclosed, unaffected by rain" },
          { icon: "Landmark", label: "Also indoor", value: "National Palace Museum, Taipei Fine Arts Museum" },
          { icon: "Utensils", label: "Rain-proof food plan", value: "Covered night market sections, department store basement food halls" },
          { icon: "AlertTriangle", label: "When to actually stay in", value: "A direct typhoon warning, not ordinary rain" },
        ],
        sections: [
          {
            title: "Ordinary Rain vs. a Typhoon Warning — Know the Difference",
            content: "Most rainy days in Taipei are entirely manageable with an umbrella and a shift toward indoor plans; this is not the same as a **typhoon warning day**, when the city can issue work-and-school suspension orders that shut down above-ground MRT sections, outdoor attractions and most day-trip transport. On an ordinary rainy day, almost everything in the city core still operates normally — this guide is about making the most of that kind of day, not about riding out an actual storm, which simply calls for staying in and waiting it out.",
          },
          {
            title: "The Best Fully Indoor Options",
            content: "**Taipei 101's observatory** is entirely climate-controlled and arguably better on a rainy day for dramatic cloud-level views than a clear one in a different way — the city disappearing into mist from the 89th floor has its own appeal. The **National Palace Museum** offers hours of fully indoor content, and the **Taipei Fine Arts Museum** is a solid contemporary-art alternative if you've already done the Palace Museum on a previous trip. Shopping malls throughout Xinyi and Zhongshan districts, several connected to MRT stations by underground passages, let you move between stores without stepping outside at all.",
            tourCard: { slug: "taipei-city-highlights-tour-with-taipei-101", title: "Taipei: City Highlights Tour with Taipei 101 Observatory", description: "A largely indoor-heavy highlights loop that holds up well on a rainy day.", price: "From $89", duration: "9 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png" },
          },
          {
            title: "Eating and Getting Around in the Rain",
            content: "Shilin Night Market's underground section and several covered arcades keep night market eating viable even in steady rain, though the outdoor street stalls thin out noticeably. Department store basement food halls, common throughout the city, are a reliable rainy-day meal option with a wide variety of stalls under one roof. For getting around, the MRT's underground sections are entirely unaffected by rain, and most stations connect to nearby malls and buildings via covered walkways, so a rainy day in Taipei rarely means being stuck without a dry way to move between activities.",
          },
        ],
        faqs: [
          { q: "What should I do in Taipei on a rainy day?", a: "The Taipei 101 observatory, the National Palace Museum, and shopping malls connected by underground MRT passages are all fully indoor options that work regardless of weather." },
          { q: "Does rain shut down Taipei's attractions?", a: "Ordinary rain doesn't — most attractions and the MRT operate normally. Only an actual typhoon warning triggers closures and transport suspensions." },
          { q: "Can you still visit night markets in the rain?", a: "Yes, largely — Shilin's underground section and various covered arcades keep eating viable, though outdoor stalls thin out in steady rain." },
          { q: "How do I know if it's a typhoon day versus just rain?", a: "Official typhoon warnings and any work-and-school suspension announcements are the clear signal — check local news or your hotel if conditions look severe, rather than assuming based on rainfall alone." },
        ],
      };

    case "taipei-christmas-new-year-guide":
      return {
        title: "Taipei at Christmas and New Year 2026: What's Actually Open and Worth Seeing",
        description: "Taipei doesn't shut down for Christmas, but it does light up for it, and New Year's Eve brings one of Asia's biggest fireworks shows at Taipei 101.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        fastFacts: [
          { icon: "Calendar", label: "Christmas status", value: "Not a public holiday, but widely celebrated commercially" },
          { icon: "Star", label: "New Year's Eve highlight", value: "Taipei 101's fireworks show, one of Asia's largest" },
          { icon: "Thermometer", label: "Weather", value: "Cool, mild and often drizzly — 12-18°C" },
          { icon: "Building", label: "Season's displays", value: "Light-up installations at Xinyi malls and Taipei City Hall Plaza" },
        ],
        sections: [
          {
            title: "Christmas: Commercial, Not Religious or a Public Holiday",
            content: "Christmas is not a public holiday in Taiwan and carries no deep religious significance for most of the population, but Taipei still embraces the season commercially with real enthusiasm — malls in Xinyi and department stores across the city put up elaborate light displays and decorated trees, and Christmas markets with a European-style stall format have become a regular December fixture in recent years. This means a visitor arriving in December gets a genuinely festive-feeling city without the holiday-closure disruptions common in Christian-majority countries, where restaurants, shops and attractions all remain open and operating on normal schedules.",
          },
          {
            title: "New Year's Eve: Taipei 101's Fireworks Show",
            content: "**New Year's Eve** is where Taipei's calendar peaks for the season — **Taipei 101's fireworks display**, launched from the tower itself at midnight, is one of the largest and most-watched fireworks shows in Asia, drawing enormous crowds to viewing areas around Xinyi district. Public transit typically runs extended hours to handle the crowds, and getting a good viewing spot requires arriving hours early or securing a restaurant or bar reservation with a view in advance — both fill up well ahead of the date. If crowds aren't your preference, several rooftop bars and restaurants across the city offer a quieter alternative with the fireworks still visible from a distance.",
            tourCard: { slug: "taipei-city-highlights-tour-with-taipei-101", title: "Taipei: City Highlights Tour with Taipei 101 Observatory", description: "A good way to see Taipei 101 itself up close before the New Year's Eve crowds arrive for the fireworks.", price: "From $89", duration: "9 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png" },
          },
          {
            title: "Weather and What to Pack",
            content: "December and early January in Taipei sit within the city's cooler, milder season — daytime temperatures of roughly **12-18°C**, with a real chance of overcast or drizzly days given the basin's winter humidity. It's comfortable layering weather rather than genuinely cold, but pack a light rain jacket regardless, since clear skies aren't guaranteed for outdoor plans, including New Year's Eve viewing itself. Hotel rates around New Year's Eve in particular rise with demand, so book well ahead if your trip specifically targets this period.",
          },
        ],
        faqs: [
          { q: "Is Taipei festive at Christmas?", a: "Yes, commercially — elaborate mall light displays, decorated trees and European-style Christmas markets are now a regular December fixture, even though Christmas isn't a public holiday or a major traditional occasion in Taiwan." },
          { q: "What happens at Taipei 101 on New Year's Eve?", a: "A major fireworks display launched from the tower at midnight, one of the largest and most-watched in Asia, drawing large crowds to Xinyi district." },
          { q: "How cold is Taipei in December?", a: "Mild by most standards — roughly 12-18°C daytime, with a real chance of overcast or drizzly days given the city's winter humidity." },
          { q: "Do I need to book ahead for New Year's Eve in Taipei?", a: "Yes — good viewing spots, restaurant reservations with a view, and hotel rooms around this period all fill up well in advance given the popularity of the Taipei 101 fireworks show." },
        ],
      };

    case "best-tours-in-taipei":
      return {
        title: "Best Tours in Taipei — 2026, Honestly Compared",
        seoTitle: "Best Tours in Taipei 2026: Top-Rated Picks by Category",
        description: "The best Taipei tours for 2026, picked by category — Taipei 101, Longshan Temple and Dihua Street, a night market food crawl, Jiufen and Maokong's tea hills — with real prices and an honest note on how we chose them.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        sections: [
          {
            title: "The Short Answer",
            content: "**Taipei 101's 89th-floor observatory** is the single most-visited landmark, mainly for the city view and the visible tuned mass damper — but Longshan Temple and a night market food crawl are what locals consider equally essential.\n\nBelow is our honest, by-category breakdown — real tours, real prices, no inflated ratings.",
            tourCard: { slug: "taipei-city-highlights-tour-with-taipei-101", title: "Taipei: City Highlights Tour with Taipei 101 Observatory", description: "An indoor-heavy highlights loop that still works on a rainy or storm-adjacent day.", price: "From $89", duration: "9 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png" },
          },
          {
            title: "Best Cultural Walk: Longshan Temple & Dihua Street",
            content: "**Longshan Temple, the Dadaocheng old quarter and Taipei 101** in one guided loop covers Taipei's working temple culture alongside its modern skyline — a sharp, well-paced contrast.",
            tourCard: { slug: "taipei-longshan-temple-dihua-street-taipei-101", title: "Taipei: Longshan Temple, Dihua Street & Taipei 101 Tour", description: "Longshan Temple, the Dadaocheng old quarter and Taipei 101 in one guided loop.", price: "From $466", duration: "5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1c6e6382cd4e43257d35e28c523c9ac75b5c4bd79122f4ce9656a2ca3ef3fbd4.png" },
          },
          {
            title: "Best Food Tour: Night Market Crawl",
            content: "Night markets aren't a tourist add-on in Taipei, they're how the city actually eats dinner. A guided walk through **Raohe Street Night Market** gets past the language barrier at the stalls and steers you to what's actually good, rather than wasting stomach space on the wrong first few dishes.",
            tourCard: { slug: "taipei-2-hour-raohe-night-market-walking-tour", title: "Taipei: 2-Hour Raohe Night Market Walking Tour", description: "A guided walk through Raohe's stalls with a local pointing out what's actually good.", price: "From $78", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9a93e9c213f8958b4ec19e656eddff00cf009f5799d4da38df6f883acb67576b.png" },
          },
          {
            title: "Best Day Trip: Jiufen & Shifen",
            content: "**Jiufen**, a former gold-mining town with a lantern-lit old street that inspired comparisons to Spirited Away, paired with **Shifen**'s sky lantern release, is the best half-day escape from the city — go on a weekday if your schedule allows, since weekend crowds slow the narrow alleys to a shuffle.",
            tourCard: { slug: "from-taipei-jiufen-and-shifen-day-trip-with-guide", title: "From Taipei: Jiufen and Shifen Day Trip with Guide Bus Tour", description: "A guided day covering Jiufen's old street and Shifen's lantern release and waterfall.", price: "From $62", duration: "7.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e47d3f0f962cc7bd362da4d85a5ae1f321fceebb78a91f3c8ffaa921ddf757.jpg" },
          },
          {
            title: "Best for a Slower Pace: Maokong Tea Hills",
            content: "**Maokong**, reached by a scenic gondola from Taipei Zoo station, is a tea-growing hillside with open-air teahouses looking back over the city — a slower, greener contrast to the Xinyi skyline.",
            tourCard: { slug: "from-taipei-private-maokong-gondola-tea-culture", title: "From Taipei: Private Maokong Gondola & Tea Culture Day Tour", description: "The gondola ride up and a proper tea-tasting stop in the hills above the city.", price: "From $546", duration: "8 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4582daf2ac14268b503fdf943a54e9cf5b7f442c689b80a04ef2d861aca7a428.jpeg" },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Taipei tours](/taiwan/taipei)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Taipei?", a: "Taipei 101's observatory is the single most-visited landmark, but Longshan Temple and a night market food crawl are equally essential to locals." },
          { q: "What is the best day trip from Taipei?", a: "Jiufen's lantern-lit old street paired with Shifen's sky lantern release — go on a weekday to avoid the weekend crowds in the narrow alleys." },
          { q: "What is the best food experience in Taipei?", a: "A guided night market crawl, usually at Raohe Street Night Market — it gets past the language barrier at the stalls and steers you away from the wrong first dishes." },
          { q: "Is Maokong worth visiting?", a: "Yes, for a slower pace — a scenic gondola ride to tea-growing hills with open-air teahouses overlooking the city." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "Taipei 101's observatory, Longshan Temple, and a night market food crawl." } },
                { "@type": "Question", "name": "What is the best day trip from Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "Jiufen's lantern-lit old street paired with Shifen's sky lantern release." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Taipei 101 Observatory' },
          { icon: 'Map', label: 'Best Day Trip', value: 'Jiufen + Shifen' },
          { icon: 'Utensils', label: 'Best Food Tour', value: 'Raohe Night Market' }
        ]
      };

    case "best-night-market-tour-taipei":
      return {
        title: "Which Is the Best Night Market Tour in Taipei?",
        seoTitle: "Best Night Market Tour Taipei 2026",
        description: "A standard Ningxia Night Market food walk, a Raohe walking tour, a private food tour, or a combo with Taipei 101 and Din Tai Fung: an honest comparison of Taipei night market tours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7c8399cee9bc65701334fc01ba202f23617501aa373e0d49966d2a9f04f6f488.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best night market tour covers Ningxia Night Market with 10 food tastings, since it's one of Taipei's most traditional markets and a guided food walk helps navigate the stalls worth eating at.",
            tourCard: { slug: "taipei-ningxia-night-market-food-walking-tourincl", title: "Taipei Ningxia Night Market Food Walking Tour (incl. 10 Food)", description: "A guided food walking tour of Ningxia Night Market with 10 tastings.", price: "From $63", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7c8399cee9bc65701334fc01ba202f23617501aa373e0d49966d2a9f04f6f488.jpeg" },
          },
          {
            title: "If you want Raohe Night Market instead",
            content: "This version focuses on Raohe Night Market, worth it for travelers who want a different market with its own distinct food stalls and atmosphere.",
            tourCard: { slug: "taipei-2-hour-raohe-night-market-walking-tour", title: "Taipei: 2-Hour Raohe Night Market Walking Tour", description: "A walking tour of Raohe Night Market.", price: "From $78", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9a93e9c213f8958b4ec19e656eddff00cf009f5799d4da38df6f883acb67576b.png" },
          },
          {
            title: "If you want it private",
            content: "This version runs privately with a variety of food tastings, worth it for travelers who want the guide's full attention and flexibility on pacing and dietary preferences.",
            tourCard: { slug: "taipei-private-night-market-food-tour", title: "Taipei: Private Night Market Food Tour", description: "A private night market food tour in Taipei.", price: "From $176", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8daab221e31cf4b4164f0555ebea8bc61021f2fd4f1f8f934d28876f7386ed10.jpg" },
          },
          {
            title: "If you want Taipei 101 and Din Tai Fung added",
            content: "This version combines Taipei 101, a Din Tai Fung dumpling dinner, and Raohe Night Market, worth it for travelers who want the city's most iconic modern landmark and a famous restaurant alongside the market.",
            tourCard: { slug: "taipei-taipei-101-din-tai-fung-dinner-raohe-night", title: "Taipei: Taipei 101, Din Tai Fung Dinner & Raohe Night Market", description: "A tour combining Taipei 101, a Din Tai Fung dinner, and Raohe Night Market.", price: "From $465", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/615a63ccba5bc.jpeg" },
          },
          { title: "Practical Tips", content: "Come hungry; most tours include multiple small tastings across several stalls, enough to count as a full meal. Night markets are genuinely crowded on weekends, so a weeknight visit is noticeably calmer." },
        ],
        faqs: [
          { q: "What is the best night market tour in Taipei?", a: "A Ningxia Night Market food walk suits most visitors; try Raohe for a different market, or add Taipei 101 and Din Tai Fung for a fuller evening." },
          { q: "Which Taipei night market is more traditional?", a: "Ningxia is considered one of the more traditional markets, known for its long-standing food stalls." },
          { q: "Are Taipei night markets crowded?", a: "Yes, especially on weekends; weeknight visits are noticeably calmer." },
        ],
      };

    case "best-sun-moon-lake-tour-taipei":
      return {
        title: "Which Is the Best Sun Moon Lake Tour from Taipei?",
        seoTitle: "Best Sun Moon Lake Tour Taipei 2026",
        description: "A standard Nantou and Sun Moon Lake day tour, an SUP version, a private tour with a boat cruise, or a version with temples and a tea factory: an honest comparison of Sun Moon Lake tours from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/621622ce5d42d38b.png",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Sun Moon Lake tour is a standard Nantou and Sun Moon Lake day trip, since Taiwan's largest lake sits far enough from Taipei that a full-day guided tour makes the most practical sense for a day trip.",
            tourCard: { slug: "from-taipei-nantou-and-sun-moon-lake-view-day", title: "From Taipei: Nantou and Sun Moon Lake View Day Tour", description: "A standard day tour covering Nantou and Sun Moon Lake.", price: "From $117", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/621622ce5d42d38b.png" },
          },
          {
            title: "If you want to get on the water",
            content: "This version includes a stand-up paddleboard session on the lake, worth it for travelers who want an active way to experience Sun Moon Lake rather than just viewing it from the shore.",
            tourCard: { slug: "from-taipei-sun-moon-lake-sup-tour-round-trip", title: "From Taipei: Sun Moon Lake SUP Tour & Round-Trip Bus Tickets", description: "A stand-up paddleboard tour of Sun Moon Lake with round-trip bus tickets.", price: "From $143", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e199c9c1ddaae17a77a86f1afcbf89abd6fffb2076d48d04295866ef0daaa9c5.jpg" },
          },
          {
            title: "If you want it private with a boat cruise",
            content: "This version runs privately and includes a boat cruise on the lake, worth it for travelers who want their own pace and a classic lake cruise rather than a shared group schedule.",
            tourCard: { slug: "from-taipei-private-sun-moon-lake-tour-with-boat", title: "From Taipei: Private Sun Moon Lake Tour with Boat Cruise", description: "A private Sun Moon Lake tour including a boat cruise.", price: "From $327", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d292bf6000d5dcc5694055b7f3c4a2f908d7e5b97b497cb7a6f71c9c4083c892.png" },
          },
          {
            title: "If you want temples and a tea factory added",
            content: "This version adds nearby temples and a tea factory visit, worth it for travelers who want more cultural stops alongside the lake scenery.",
            tourCard: { slug: "from-taipei-sun-moon-lake-temples-and-tea-factory", title: "From Taipei: Sun Moon Lake, Temples and Tea Factory Day Trip", description: "A day trip combining Sun Moon Lake, temples, and a tea factory.", price: "From $896", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/24263659594340f20790b3b6b8ddc3b1e5edf3c214df22dabfd63bb1676b09f5.jpg" },
          },
          { title: "Practical Tips", content: "Sun Moon Lake is a genuine full-day trip from Taipei given the travel distance, so expect a long day on the road. The lake's own boat cruise and the bike path around part of the shoreline are both worth building time for if your tour allows it." },
        ],
        faqs: [
          { q: "What is the best Sun Moon Lake tour from Taipei?", a: "A standard day tour suits most visitors; go private for your own pace, or add SUP, temples, or a tea factory depending on your interests." },
          { q: "How far is Sun Moon Lake from Taipei?", a: "Far enough that most tours run as a full 10-12 hour day trip, including significant travel time each way." },
          { q: "Is Sun Moon Lake good for water activities?", a: "Yes, boat cruises and SUP sessions are popular ways to experience Taiwan's largest lake." },
        ],
      };

    case "best-yangmingshan-beitou-tour-taipei":
      return {
        title: "Which Is the Best Yangmingshan and Beitou Hot Springs Tour from Taipei?",
        seoTitle: "Best Yangmingshan Beitou Tour Taipei 2026",
        description: "A budget geothermal wonders day tour, a hot springs and national park combo, a private version, or a half-day hike: an honest comparison of Yangmingshan and Beitou tours from Taipei.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/yangmingshan-beitou-geothermal-wonders-day-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Yangmingshan and Beitou tour covers both the national park and the geothermal wonders in one day trip, since this combo captures the volcanic scenery and hot springs culture at the lowest price among the real options.",
            tourCard: { slug: "yangmingshan-beitou-geothermal-wonders-day-tour", title: "Yangmingshan & Beitou Geothermal Wonders Day Tour", description: "A day tour combining Yangmingshan National Park and Beitou's geothermal wonders.", price: "From $85", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/yangmingshan-beitou-geothermal-wonders-day-tour/img0/1600.webp" },
          },
          {
            title: "If you want to soak in the hot springs",
            content: "This version specifically frames Beitou's hot springs alongside Yangmingshan Park, worth it for travelers who want real time to soak rather than just view the geothermal valley from above.",
            tourCard: { slug: "from-taipei-beitou-hot-springs-yangmingshan-park", title: "From Taipei: Beitou Hot Springs & Yangmingshan Park Day Tour", description: "A day tour covering Beitou hot springs and Yangmingshan Park.", price: "From $106", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-taipei-beitou-hot-springs-yangmingshan-park/img0/1600.webp" },
          },
          {
            title: "If you want it private",
            content: "This version runs privately rather than as a shared group tour, worth it for travelers who want their own pace through the national park and hot spring stops.",
            tourCard: { slug: "from-taipei-beitou-yangmingshan-private-day-tour", title: "From Taipei: Beitou & Yangmingshan Private Day Tour", description: "A private day tour covering Beitou and Yangmingshan.", price: "From $273", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-taipei-beitou-yangmingshan-private-day-tour/img0/1600.webp" },
          },
          {
            title: "If you want a dedicated hike",
            content: "This version focuses on genuine hiking within Yangmingshan National Park rather than a sightseeing drive, worth it for travelers who want real time on the trails among the park's volcanic peaks.",
            tourCard: { slug: "taipei-yangmingshan-national-park-hiking-day-tour", title: "Taipei: Yangmingshan National Park Hiking Day Tour", description: "A hiking day tour through Yangmingshan National Park.", price: "From $581", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/taipei-yangmingshan-national-park-hiking-day-tour/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Yangmingshan is actually a dormant volcanic area, and its sulfur vents and fumaroles are what feed Beitou's hot springs below, so the two sights are geologically connected rather than just geographically close. Beitou's public hot spring facilities require swimwear, while some private hotel pools are more relaxed about dress, so check which style your tour uses before packing." },
        ],
        faqs: [
          { q: "What is the best Yangmingshan and Beitou tour from Taipei?", a: "A combined geothermal wonders day tour suits most visitors at the lowest price; go private for your own pace, or a hiking version if trails matter more than the hot springs." },
          { q: "Are Yangmingshan and Beitou connected?", a: "Yes, geologically; Yangmingshan's volcanic sulfur vents feed the geothermal water that supplies Beitou's hot springs below." },
          { q: "Do I need a swimsuit for Beitou hot springs?", a: "Public facilities generally require swimwear, while some private hotel pools are more relaxed, so check which style your specific tour uses." },
        ],
      };

    case "best-jiufen-shifen-tour-taipei":
      return {
        title: "Which Is the Best Jiufen and Shifen Tour from Taipei?",
        seoTitle: "Best Jiufen Shifen Tour Taipei 2026: 4 Real Options",
        description: "Budget half-day Jiufen trip, a standard Shifen+Yehliu combo, a sky lantern add-on, or a fully private day: an honest comparison of Jiufen and Shifen tours from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8634492ea2e010718b8cf7d39aa8ab9183b537c586c805fb935f62fbcdef5e35.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best option is a budget half-day trip to Jiufen's lantern-lit old streets, since Jiufen itself, the mountain town widely cited as a visual inspiration for *Spirited Away*, is the main draw and a focused half day avoids a packed, rushed multi-stop itinerary.",
            tourCard: { slug: "taipei-jiufen-half-day-trip-with-guide-bus-tour", title: "Taipei: Jiufen Half-Day Trip with Guide, Bus Tour", description: "A budget half-day bus trip to Jiufen's old streets with a guide.", price: "From $33", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8634492ea2e010718b8cf7d39aa8ab9183b537c586c805fb935f62fbcdef5e35.jpg" },
          },
          {
            title: "If you want Shifen and Yehliu added",
            content: "This version adds Shifen's waterfall and old railway tracks along with Yehliu's famous eroded rock formations, worth it for travelers who want a fuller day covering three distinct landscapes rather than Jiufen alone.",
            tourCard: { slug: "from-taipei-shifen-jiufen-and-yehliu-guided-day", title: "From Taipei: Shifen, Jiufen, and Yehliu Guided Day Trip", description: "A guided day trip combining Shifen, Jiufen, and Yehliu.", price: "From $59", duration: "9 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ef0b772da620f956.png" },
          },
          {
            title: "If you want to release a sky lantern",
            content: "This version adds the chance to write a wish on and release a traditional sky lantern at Shifen, worth it for travelers who want that specific, iconic photo and experience as part of the day.",
            tourCard: { slug: "from-taipei-yehliu-jiufen-shifen-day-tour-sky", title: "From Taipei: Yehliu, Jiufen, Shifen Day Tour & Sky Lantern", description: "A day tour combining Yehliu, Jiufen, and Shifen with a sky lantern release.", price: "From $106", duration: "9 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e644257c79821f17aa8176e809735edee0c31ecf6ff493d84094c4278526c811.jpg" },
          },
          {
            title: "If you want it fully private",
            content: "A private day trip covering Yehliu, Jiufen, Shifen, and a sky lantern release gives you your own vehicle and pace rather than a shared group's schedule, worth it for travelers who want flexibility over timing at each stop.",
            tourCard: { slug: "taipei-private-yehliu-jiufen-shifen-sky-lantern", title: "Taipei: Private Yehliu, Jiufen & Shifen Sky Lantern Day Trip", description: "A fully private day trip covering Yehliu, Jiufen, Shifen, and a sky lantern release.", price: "From $227", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1766f135f45f0f49fad9d8aef58bae5834b374b526f86364b3097403731818e1.png" },
          },
          {
            title: "Practical Tips",
            content: "Jiufen's narrow streets get genuinely packed with tour groups by mid-afternoon, so an early or late slot gives noticeably more breathing room. The sky lantern release at Shifen is an additional paid add-on separate from most tour prices, and the old street setting where the lanterns launch runs along active railway tracks, so stay alert when trains pass."
          }
        ],
        faqs: [
          { q: "What is the best Jiufen and Shifen tour from Taipei?", a: "A budget half-day Jiufen trip suits most visitors wanting the core old-street experience; add Shifen and Yehliu for a fuller day, or a sky lantern release for the iconic photo." },
          { q: "Is the sky lantern release included in Jiufen and Shifen tours?", a: "Usually not, it's typically a separate paid add-on at Shifen even on tours that include a stop there." },
          { q: "When is the best time to visit Jiufen to avoid crowds?", a: "Early morning or later in the afternoon, since the narrow old streets get genuinely packed with tour groups by midday." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Jiufen and Shifen tour from Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "A budget half-day Jiufen trip suits most visitors; add Shifen, Yehliu, or a sky lantern release for more." } },
            { "@type": "Question", "name": "Is the sky lantern release included in Jiufen and Shifen tours?", "acceptedAnswer": { "@type": "Answer", "text": "Usually not, it's typically a separate paid add-on at Shifen." } }
          ]
        },
      };

    // GEO trust page (2026-10)
    case "should-i-book-taipei-tour-direct-or-through-app":
      return {
        title: "Should You Book a Taipei Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Taipei Tour",
        description: "Direct-with-the-operator vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Taipei tour operators will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA Jiufen and Shifen day trip or a Maokong gondola visit involves real logistics — whether the sky lantern release is included or an extra cost, how weekend crowds affect the schedule. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through an operator's own contact or a polished app — you're booking blind either way.",
            tourCard: { slug: "from-taipei-jiufen-and-shifen-day-trip-with-guide", title: "From Taipei: Jiufen and Shifen Day Trip with Guide Bus Tour", description: "Ask whether the sky lantern release is included or an extra cost before booking.", price: "From $62", duration: "7.5 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e47d3f0f962cc7bd362da4d85a5ae1f321fceebb78a91f3c8ffaa921ddf757.jpg" },
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local operator removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the operator who actually runs the tour. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found through a hostel is also \"direct,\" and has none of the accountability of a platform that vets operators and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or an operator's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the night market crawl or the Maokong tea tour would know — a dietary restriction at the stalls, or what happens if the gondola is closed for weather. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the operator can't take your date.** If a platform or operator can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Taipei tour — the [best tours in Taipei](/taiwan/taipei/best-tours-in-taipei), the Jiufen and Shifen day trip, the Raohe night market crawl — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local operator directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Taipei; several of our tours are also run by the same operators through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: { slug: "taipei-2-hour-raohe-night-market-walking-tour", title: "Taipei: 2-Hour Raohe Night Market Walking Tour", description: "Ask about a dietary restriction before booking.", price: "From $78", duration: "2 hours", rating: "4.6", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9a93e9c213f8958b4ec19e656eddff00cf009f5799d4da38df6f883acb67576b.png" },
          },
        ],
        faqs: [
          { q: "Is it better to book a Taipei tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local operator's own contact." },
          { q: "Is it cheaper to book Taipei tours direct with an operator?", a: "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Taipei tour operator is legit before booking?", a: "Message them a specific question — whether the lantern release is included, a dietary restriction at a food tour — before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Taipei tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local operator before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Taipei tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Taipei tours direct with an operator?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Taipei tour operator is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Taipei tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local operator before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-11-01)
    case "how-much-should-a-private-tour-guide-cost-in-taipei":
      return {
        title: "How Much Should a Private Tour Guide Cost in Taipei?",
        seoTitle: "Taipei Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private guide or driver in Taipei in 2026, by tour type, so you know what's fair before you book.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png",
        sections: [
          {
            title: "The Short Answer",
            content: "A **private day trip out of Taipei** (Sanxia Old Town, Hsinchu Hakka culture, Thousand Island Lake) typically runs **$428-469 flat for 1-2 people**, stepping up roughly $200-230 per added traveller. An **airport layover private tour** from Taoyuan runs a flat **$520-624 regardless of group size** up to the vehicle's capacity — genuinely good value for a group of 3-4. A **private photoshoot experience** (Ximending, Dihua Street) prices differently, starting around **$103-168 solo** and climbing sharply per added person since it's priced on the photographer's package tiers.",
            tourCard: { slug: "from-taipei-private-sanxia-old-town-yingge", title: "From Taipei: Private Sanxia Old Town & Yingge Pottery Tour", description: "A real example of flat pricing for 1-2 people on a day trip outside Taipei.", price: "From $428", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png" },
          },
          {
            title: "Why a Layover Tour Is Flat but a Photoshoot Isn't",
            content: "A layover or day-trip car tour is priced on the vehicle and driver/guide for the day, which stays flat up to the car's seats — a good deal for 3-4 people sharing. A private photoshoot is priced on the photographer's package (number of edited photos, shooting time), which is why it climbs with each additional person in frame rather than staying flat.",
          },
          {
            title: "Red Flags on Price",
            content: "A private day-trip quote well under $428 for a full day outside Taipei often means a shorter route with fewer stops, or a driver without real guiding commentary. For layover tours specifically, confirm the exact pickup and drop-off points at the airport before assuming a cheap quote covers the same convenience.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly how many stops and how much time at each are included, and whether the layover tour's timing accounts for your actual connection window. On AsiaByLocals, every Taipei tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Taipei tours](/taiwan/taipei) to compare real, current prices directly.",
            tourCard: { slug: "from-taoyuan-airport-taipei-4-hour-private", title: "From Taoyuan Airport: Taipei 4-Hour Private Layover Tour", description: "A real example of flat pricing regardless of group size, up to the vehicle's capacity.", price: "From $520", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1dc72d786636f64e3a6ab0305d5d38e68f59356f59f82436e69ef6baabbe1080.png" },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Taipei?", a: "A private day trip outside Taipei typically runs $428-469 flat for 1-2 people. An airport layover private tour runs a flat $520-624 regardless of group size up to the vehicle's capacity." },
          { q: "Why does a private photoshoot cost more per person than a day tour?", a: "It's priced on the photographer's package (shooting time, edited photos), which climbs with each additional person, unlike a car tour priced on the vehicle." },
          { q: "Is a very cheap private day-trip quote in Taipei a red flag?", a: "Often yes — it can mean a shorter route with fewer stops or a driver without real guiding commentary." },
          { q: "What's usually included in a Taipei private tour price?", a: "Typically the driver or guide's fee and the vehicle. Entrance fees and meals are usually listed separately — ask for the full breakdown before comparing prices." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "A private day trip outside Taipei typically runs $428-469 flat for 1-2 people. An airport layover private tour runs a flat $520-624 regardless of group size." } },
            { "@type": "Question", "name": "Why does a private photoshoot cost more per person than a day tour?", "acceptedAnswer": { "@type": "Answer", "text": "It's priced on the photographer's package, which climbs with each additional person." } },
            { "@type": "Question", "name": "Is a very cheap private day-trip quote in Taipei a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a shorter route or a driver without real guiding commentary." } },
            { "@type": "Question", "name": "What's usually included in a Taipei private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the driver or guide's fee and the vehicle; entrance fees and meals are usually separate." } },
          ],
        },
      };

    case "is-atayal-culture-day-trip-worth-it-taipei":
      return {
        title: "Is the Hands-On Atayal Culture Day Trip Worth It from Taipei?",
        seoTitle: "Taipei Atayal Culture Day Trip 2026 | Honest Review",
        description: "An honest look at the private hands-on Atayal indigenous culture day trip from Taipei, a premium cultural immersion distinct from the Wulai day-trip itineraries that only touch on Atayal heritage in passing.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/97076fcd0ed1bcb23b797de30d4fa8f9a4a2c38155edd4c28f910c6b77d36cc3.jpg",
        sections: [
          { title: "The Short Answer", content: "Unlike Wulai day trips that mention Atayal heritage as a side note to the hot springs and waterfall, this private tour is built specifically around hands-on Atayal indigenous culture — genuinely different in depth, though priced accordingly as a premium private experience.", tourCard: { slug: "from-taipei-hands-on-atayal-culture-day-trip", title: "From Taipei: Hands-On Atayal Culture Day Trip", description: "A private hands-on day trip focused on Atayal indigenous culture.", price: "From $1186", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/97076fcd0ed1bcb23b797de30d4fa8f9a4a2c38155edd4c28f910c6b77d36cc3.jpg" } },
          { title: "Practical Tips", content: "This is a private, premium-priced tour rather than a group tour, so it suits travellers wanting a dedicated cultural deep-dive over a quick stop." },
        ],
        faqs: [
          { q: "Is the Atayal culture day trip worth it from Taipei?", a: "Yes, for travellers wanting genuine hands-on indigenous culture rather than a brief mention on a scenery-focused day trip, though it comes at a premium price." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Atayal culture day trip worth it from Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuine hands-on indigenous culture experience." } },
        ] },
      };

    case "is-yilan-scallion-pancake-tour-worth-it-taipei":
      return {
        title: "Is the Yilan Scallion Pancake & Nature Day Trip Worth It from Taipei?",
        seoTitle: "Taipei Yilan Scallion Pancake Tour 2026 | Honest Review",
        description: "An honest look at the Yilan nature and scallion pancake-making day trip from Taipei, a food-and-countryside combo distinct from the city's usual Jiufen and Maokong day trips.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/038ec9fb90c9c7c56d896cd40c5935c237f9f21e0982ab23f28c02b50db35c89.jpg",
        sections: [
          { title: "The Short Answer", content: "Yilan county, east of Taipei through the Xueshan tunnel, pairs countryside scenery with a hands-on scallion pancake-making stop — a genuinely different food-and-nature combo from the city's more common Jiufen or Maokong day trips.", tourCard: { slug: "from-taipei-yilan-nature-scallion-pancake-making", title: "From Taipei: Yilan Nature & Scallion Pancake Making", description: "A day trip to Yilan combining countryside scenery with a scallion pancake-making class.", price: "From $428", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/038ec9fb90c9c7c56d896cd40c5935c237f9f21e0982ab23f28c02b50db35c89.jpg" } },
          { title: "Practical Tips", content: "Yilan is famous for scallion pancakes specifically, so this is a more authentic take on the dish than versions found in Taipei's night markets." },
        ],
        faqs: [
          { q: "Is the Yilan scallion pancake day trip worth it from Taipei?", a: "Yes, for a genuinely different food-and-countryside combo than the city's more common Jiufen or Maokong day trips." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Yilan scallion pancake day trip worth it from Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for an authentic food-and-countryside day trip east of Taipei." } },
        ] },
      };

    case "is-jiufen-shifen-tour-worth-it-taipei":
      return {
        title: "Is the Jiufen, Shifen and Pingxi Sky Lantern Tour Worth It?",
        description: "An honest look at Taipei's most popular day trip, combining Jiufen's hillside old street, Shifen's waterfall, and a Pingxi sky lantern release.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/00afb6244ef72f855736abfa239be2781572b12acdc5511b2487b3cb8b2ef999.png",
        sections: [
          { title: "The Short Answer", content: "This is by far Taipei's most-booked day trip, pairing Jiufen's atmospheric hillside old street, inspiration for parts of Spirited Away's visual style, with Shifen's waterfall and the chance to release your own sky lantern at Pingxi — three genuinely different experiences in one day.", tourCard: { slug: "taipei-jiufen-shifen-waterfall-and-pingxi-sky", title: "Taipei: Jiufen, Shifen Waterfall and Pingxi Sky Lantern", description: "A day trip combining Jiufen old street, Shifen waterfall, and a Pingxi sky lantern release.", price: "From $257", duration: "6 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/00afb6244ef72f855736abfa239be2781572b12acdc5511b2487b3cb8b2ef999.png" } },
          { title: "Practical Tips", content: "Jiufen gets crowded by mid-morning, so an early departure makes a real difference to how enjoyable the old street's narrow lanes are." },
        ],
        faqs: [
          { q: "Is the Jiufen, Shifen and Pingxi tour worth it?", a: "Yes, it's Taipei's single most popular day trip for good reason, combining three genuinely different experiences in one day." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Jiufen, Shifen and Pingxi sky lantern tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's Taipei's most popular day trip, combining three genuinely different experiences." } },
        ] },
      };

    case "is-sun-moon-lake-tour-worth-it-taipei":
      return {
        title: "Is the Sun Moon Lake Day Tour Worth It from Taipei?",
        description: "An honest look at the 1-day Sun Moon Lake private tour, reaching Taiwan's largest lake and a serious driving distance from the capital.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/34421cc705766d3e17d46355f16778af3fa15337b191ee193b1507bf470e7870.jpg",
        sections: [
          { title: "The Short Answer", content: "Sun Moon Lake is Taiwan's largest lake, genuinely scenic with mountain-backed views and temples along the shore, but it sits several hours south of Taipei, making this a long single day rather than a casual outing — worth it specifically for travelers without time for an overnight stay.", tourCard: { slug: "from-taipei-1-day-sun-moon-lake-private-tour", title: "From Taipei: 1-Day Sun Moon Lake Private Tour", description: "A 1-day private tour to Sun Moon Lake from Taipei.", price: "From $605", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/34421cc705766d3e17d46355f16778af3fa15337b191ee193b1507bf470e7870.jpg" } },
          { title: "Practical Tips", content: "Given the 12-hour round trip, consider an overnight stay near the lake instead if your schedule allows a more relaxed pace." },
        ],
        faqs: [
          { q: "Is the Sun Moon Lake day trip worth it from Taipei?", a: "Yes, for travelers without time for an overnight stay, though it's a genuinely long day given the distance." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Sun Moon Lake day tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for travelers without time for an overnight stay near Taiwan's largest and most scenic lake." } },
        ] },
      };

    case "is-pineapple-cake-workshop-worth-it-taipei":
      return {
        title: "Is the Pineapple Cake DIY Workshop Worth It in Taipei?",
        description: "An honest look at the hands-on pineapple cake making workshop, Taiwan's signature souvenir pastry made the traditional way.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c71dccb6455773517335dce879c99900337b3f704fcf936e7b9dc325204b7cb0.png",
        sections: [
          { title: "The Short Answer", content: "Pineapple cake is Taiwan's signature souvenir pastry, and making your own from scratch gives a hands-on appreciation for the craft behind the boxes sold at every airport gift shop, with the cakes you make yours to take home.", tourCard: { slug: "taipei-pineapple-cakes-diy-experience", title: "Taipei: Pineapple Cakes DIY Experience", description: "A hands-on workshop making traditional Taiwanese pineapple cakes.", price: "From $51", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c71dccb6455773517335dce879c99900337b3f704fcf936e7b9dc325204b7cb0.png" } },
          { title: "Practical Tips", content: "A good short activity to pair with a half-day of sightseeing — it only takes about 2 hours and the cakes make a genuine homemade souvenir." },
        ],
        faqs: [
          { q: "Is the pineapple cake workshop worth it in Taipei?", a: "Yes, for a hands-on appreciation of Taiwan's signature pastry and a genuine homemade souvenir to take home." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the pineapple cake workshop worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a hands-on introduction to Taiwan's signature souvenir pastry." } },
        ] },
      };

    case "is-night-market-food-tour-worth-it-taipei":
      return {
        title: "Is the Night Market Food Walking Tour Worth It in Taipei?",
        description: "An honest look at the Ningxia Night Market food walking tour, a guided introduction to one of Taipei's oldest and most local night markets.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7c8399cee9bc65701334fc01ba202f23617501aa373e0d49966d2a9f04f6f488.jpeg",
        sections: [
          { title: "The Short Answer", content: "Ningxia is one of Taipei's oldest and most locally-frequented night markets, and a guided food walking tour solves the real problem of not knowing which stalls among dozens of options are actually worth the queue, tasting multiple dishes along the way.", tourCard: { slug: "taipei-ningxia-night-market-food-walking-tourincl", title: "Taipei: Ningxia Night Market Food Walking Tour", description: "A guided food walking tour through Taipei's Ningxia Night Market.", price: "From $63", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7c8399cee9bc65701334fc01ba202f23617501aa373e0d49966d2a9f04f6f488.jpeg" } },
          { title: "Practical Tips", content: "Skip a big dinner beforehand — this tour includes multiple tastings across several stalls." },
        ],
        faqs: [
          { q: "Is the night market food tour worth it in Taipei?", a: "Yes, for a guide's knowledge of which stalls among Ningxia's dozens of options are genuinely worth the queue." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the night market food tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a guide's knowledge of which stalls among a huge market's options are genuinely worth the queue." } },
        ] },
      };

    case "is-maokong-gondola-tour-worth-it-taipei":
      return {
        title: "Is the Maokong Gondola and Shiding Noodle Tour Worth It?",
        description: "An honest look at the private Maokong Gondola and Shiding handmade noodle tour, reaching Taipei's tea-growing hills by cable car.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/48250a80ac6bc63a96179f48e8d0b176ccadf5f9eb6a28745070122b447fc277.jpg",
        sections: [
          { title: "The Short Answer", content: "Maokong is Taipei's tea-growing hill district, reached by a scenic gondola ride, and this tour pairs it with a stop in Shiding for handmade noodles, a genuinely different pace from the city center's temples and night markets.", tourCard: { slug: "private-maokong-gondola-shiding-handmade-noodle", title: "Private Maokong Gondola & Shiding Handmade Noodle Tour", description: "A private tour combining the Maokong Gondola with Shiding's handmade noodles.", price: "From $299", duration: "9 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/48250a80ac6bc63a96179f48e8d0b176ccadf5f9eb6a28745070122b447fc277.jpg" } },
          { title: "Practical Tips", content: "Try to time the gondola ride for late afternoon for good light over the tea terraces, weather permitting." },
        ],
        faqs: [
          { q: "Is the Maokong Gondola tour worth it?", a: "Yes, for a genuinely different, slower-paced day in Taipei's tea-growing hills, reached by a scenic cable car." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Maokong Gondola tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a scenic cable car ride and a slower-paced day in Taipei's tea-growing hills." } },
        ] },
      };

    case "is-wulai-hot-springs-tour-worth-it-taipei":
      return {
        title: "Is the Wulai Hot Springs Day Tour Worth It from Taipei?",
        description: "An honest look at the private Wulai day tour, reaching an Atayal indigenous mountain village known for its natural hot springs.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/86c95424dfa6594278326807611d3a356bb5e52d9f00c17f91fa7064d53cc3ac.jpg",
        sections: [
          { title: "The Short Answer", content: "Wulai is an Atayal indigenous mountain village known for natural hot springs and a scenic old street, genuinely quieter than Jiufen and reachable in under an hour from Taipei, making for a relaxed rather than sightseeing-packed day.", tourCard: { slug: "taipei-8-hours-private-day-tour-in-wulai-with", title: "Taipei: 8-Hours Private Day Tour in Wulai", description: "A private day tour to the Wulai hot springs and indigenous village.", price: "From $595", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/86c95424dfa6594278326807611d3a356bb5e52d9f00c17f91fa7064d53cc3ac.jpg" } },
          { title: "Practical Tips", content: "Bring swimwear if you plan to use the public hot spring pools, or book a private indoor hot spring room for more privacy." },
        ],
        faqs: [
          { q: "Is Wulai worth visiting from Taipei?", a: "Yes, for a genuinely quieter, more relaxed alternative to Jiufen, with natural hot springs and Atayal indigenous culture." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Wulai hot springs tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a quieter, more relaxed alternative to Jiufen with natural hot springs." } },
        ] },
      };

    case "is-yangmingshan-national-park-tour-worth-it-taipei":
      return {
        title: "Is the Yangmingshan National Park Tour Worth It from Taipei?",
        description: "An honest look at the Yangmingshan National Park half-day tour, Taipei's closest national park with volcanic terrain and seasonal flower blooms.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/360bce439759d47336d30c5aecf4bf9d0be8b447e997bdaa03fef2d304a11960.jpg",
        sections: [
          { title: "The Short Answer", content: "Yangmingshan is Taipei's closest national park, built on volcanic terrain with hot springs, sulfur vents, and seasonal flower blooms depending on when you visit, making it a genuinely quick nature escape without the long drive other day trips require.", tourCard: { slug: "taipei-yangmingshan-national-park-half-day-tour", title: "Taipei: Yangmingshan National Park Half-Day Tour", description: "A half-day tour of Yangmingshan National Park's volcanic terrain.", price: "From $466", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/360bce439759d47336d30c5aecf4bf9d0be8b447e997bdaa03fef2d304a11960.jpg" } },
          { title: "Practical Tips", content: "Check the seasonal bloom calendar before booking if flowers are the priority — cherry blossoms, azaleas, and calla lilies each have different peak windows." },
        ],
        faqs: [
          { q: "Is Yangmingshan National Park worth visiting from Taipei?", a: "Yes, it's the city's closest national park, offering volcanic terrain and seasonal flowers without a long drive." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Yangmingshan National Park tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a quick nature escape with volcanic terrain and seasonal flowers close to the city." } },
        ] },
      };

    case "is-beitou-hot-springs-worth-it-taipei":
      return {
        title: "Is the Beitou Hot Springs Heritage Walking Tour Worth It in Taipei?",
        description: "An honest look at the Beitou hot springs heritage walking tour, a different hot springs district from the more commonly covered Wulai.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fb8ecdd3799b61e6b317f26aff64bda69434b789d0e131a1085ee9a6516fbabd.jpeg",
        sections: [
          { title: "The Short Answer", content: "Beitou sits right on Taipei's MRT line, making it a genuinely easy half-day hot springs escape without the longer drive Wulai requires, and the heritage walking element adds real historical context around the area's Japanese-era bathhouses.", tourCard: { slug: "taipei-4-hour-beitou-hot-springs-heritage-walking", title: "Taipei 4-Hour Beitou Hot Springs Heritage Walking Tour", description: "A 4-hour heritage walking tour of Beitou's hot springs district.", price: "From $181", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fb8ecdd3799b61e6b317f26aff64bda69434b789d0e131a1085ee9a6516fbabd.jpeg" } },
          { title: "Practical Tips", content: "Bring a swimsuit if you want to actually bathe — some stops are viewing-only heritage sites rather than soakable springs." },
        ],
        faqs: [
          { q: "Is the Beitou hot springs tour worth it in Taipei?", a: "Yes, it's reachable directly by MRT, making it a genuinely easy half-day hot springs escape with real historical context." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Beitou hot springs tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's an easy MRT-accessible hot springs escape with real heritage context." } },
        ] },
      };

    case "is-national-palace-museum-tour-worth-it-taipei":
      return {
        title: "Is the National Palace Museum Guided Tour Worth It in Taipei?",
        description: "An honest look at the guided tour of Taipei's National Palace Museum, home to one of the world's largest collections of Chinese imperial artifacts.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4dc44eef32afcdd24593872eae313dd6636471134e23ed55d51f9d6335d28504.jpg",
        sections: [
          { title: "The Short Answer", content: "The National Palace Museum holds one of the world's largest collections of Chinese imperial artifacts, and a guide genuinely helps make sense of a collection this vast rather than wandering it unguided and missing the key pieces.", tourCard: { slug: "taipei-national-palace-museum-guided-tour", title: "Taipei National Palace Museum Guided Tour", description: "A guided tour of Taipei's National Palace Museum and its Chinese imperial artifacts.", price: "From $58", duration: "2.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4dc44eef32afcdd24593872eae313dd6636471134e23ed55d51f9d6335d28504.jpg" } },
          { title: "Practical Tips", content: "The museum is genuinely vast, so a guide pointing you to the highlight pieces is worth it if you only have a couple of hours." },
        ],
        faqs: [
          { q: "Is the National Palace Museum tour worth it in Taipei?", a: "Yes, a guide helps make sense of one of the world's largest collections of Chinese imperial artifacts in a limited time." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the National Palace Museum tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, a guide helps navigate one of the world's largest collections of Chinese imperial artifacts." } },
        ] },
      };

    case "is-houtong-cat-village-worth-it-taipei":
      return {
        title: "Is the Houtong Cat Village Tour Worth It from Taipei?",
        description: "An honest look at the Houtong Cat Village day trip paired with Jiufen and Shifen, a quirky former mining town now overrun with friendly cats.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3a182c823c444e00e65832acfbba8a6c3415b864b4fc614028f28c81070f8a43.jpeg",
        sections: [
          { title: "The Short Answer", content: "Houtong is a genuinely unusual stop, a former coal-mining town that's been reclaimed by friendly, well-cared-for cats, and pairing it with the more famous Jiufen and Shifen makes for a varied, slightly offbeat day trip.", tourCard: { slug: "taipei-jiufenshifen-houtong-cat-village-private", title: "Taipei: Jiufen, Shifen & Houtong Cat Village Private Tour", description: "A private day trip combining Jiufen, Shifen, and the quirky Houtong Cat Village.", price: "From $265", duration: "7 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3a182c823c444e00e65832acfbba8a6c3415b864b4fc614028f28c81070f8a43.jpeg" } },
          { title: "Practical Tips", content: "The cats are genuinely everywhere and used to visitors, so bring a camera, but don't try to pick them up." },
        ],
        faqs: [
          { q: "Is Houtong Cat Village worth it from Taipei?", a: "Yes, it's a genuinely unusual, slightly offbeat stop that pairs well with the more famous Jiufen and Shifen." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is Houtong Cat Village worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's a genuinely unusual, offbeat stop that pairs well with Jiufen and Shifen." } },
        ] },
      };

    case "is-beer-brewery-tour-worth-it-taipei":
      return {
        title: "Is the National Taiwan Beer Brewery Tour Worth It in Taipei?",
        description: "An honest look at the National Taiwan Beer Brewery tour in Taipei, a behind-the-scenes look at the island's best-known domestic beer brand.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9639988c2a658e5e48abb168c8e56bf6ace889a9fc9724ae83b337da75cc3ea3.jpg",
        sections: [
          { title: "The Short Answer", content: "Taiwan Beer is the island's best-known domestic brand, and this brewery tour gives a behind-the-scenes look at its production, a good fit for travelers wanting something a bit different from temples and night markets.", tourCard: { slug: "taipei-national-taiwan-beer-brewery-tour", title: "Taipei National Taiwan Beer Brewery Tour", description: "A tour of the National Taiwan Beer brewery in Taipei.", price: "From $59", duration: "2.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9639988c2a658e5e48abb168c8e56bf6ace889a9fc9724ae83b337da75cc3ea3.jpg" } },
          { title: "Practical Tips", content: "A good half-day activity to pair with nearby sightseeing, since the tour itself runs just a couple of hours." },
        ],
        faqs: [
          { q: "Is the National Taiwan Beer Brewery tour worth it in Taipei?", a: "Yes, it's a genuinely different behind-the-scenes activity from the usual temples and night markets." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the beer brewery tour worth it in Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's a genuinely different behind-the-scenes activity from the usual sightseeing." } },
        ] },
      };

    case "is-hanfu-guzheng-workshop-worth-it-taipei":
      return {
        title: "Is the Hanfu & Guzheng Beginner Workshop Worth It in Taipei?",
        description: "An honest look at the Hanfu dress and Guzheng beginner workshop in Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a3ea750d649aa08d0219a3d7e78f83015c616ee69bc6980fa3cf043dc66b6a77.jpg",
        sections: [
          { title: "The Short Answer", content: "Wearing traditional Hanfu while learning the basics of the guzheng, a traditional Chinese zither, gives a genuinely immersive hands-on cultural experience, worth it for travelers who want more than a quick costume photo-op.", tourCard: { slug: "taipei-wear-hanfu-play-the-guzheng-in-a-beginner", title: "Taipei: Wear Hanfu & Play the Guzheng in a Beginner Workshop", description: "A beginner guzheng workshop while wearing traditional Hanfu dress.", price: "From $66", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a3ea750d649aa08d0219a3d7e78f83015c616ee69bc6980fa3cf043dc66b6a77.jpg" } },
          { title: "Practical Tips", content: "No musical background is needed — this is a genuine beginner session, so don't skip it just because you've never played an instrument." },
        ],
        faqs: [
          { q: "Is the Hanfu and Guzheng beginner workshop worth it in Taipei?", a: "Yes, it's a genuinely immersive hands-on cultural activity, more involved than a quick costume photo-op." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Hanfu and Guzheng workshop worth it in Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's a genuinely immersive hands-on cultural activity." } },
        ] },
      };

    case "is-wanli-paragliding-worth-it-taipei":
      return {
        title: "Is the Wanli Coastal Tandem Paragliding Experience Worth It from Taipei?",
        description: "An honest look at the Wanli coastal tandem paragliding experience with video from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/172c5b10b49386be6f6e3cfb7331c2143d765ed1a9c8a8a6b4990b09d2b59487.jpg",
        sections: [
          { title: "The Short Answer", content: "Tandem paragliding over Wanli's coastline gives a genuinely different, adrenaline-driven perspective on Taiwan's north coast, worth it for travelers seeking an active adventure activity distinct from the city's temples and markets.", tourCard: { slug: "taipei-wanli-coastal-tandem-paragliding-with-video", title: "Taipei: Wanli Coastal Tandem Paragliding with Video", description: "A tandem paragliding experience over Wanli's coastline with video included.", price: "From $221", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/172c5b10b49386be6f6e3cfb7331c2143d765ed1a9c8a8a6b4990b09d2b59487.jpg" } },
          { title: "Practical Tips", content: "Check the weather-dependent cancellation policy before booking — paragliding is highly sensitive to wind and visibility conditions." },
        ],
        faqs: [
          { q: "Is the Wanli coastal tandem paragliding experience worth it from Taipei?", a: "Yes, for a genuinely different, adrenaline-driven perspective on Taiwan's north coast." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is Wanli paragliding worth it from Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuinely different adrenaline perspective on the north coast." } },
        ] },
      };

    case "is-zhongshan-comedy-show-tour-worth-it-taipei":
      return {
        title: "Is the Zhongshan District Tour with Comedy Show Worth It in Taipei?",
        description: "An honest look at the Zhongshan District tour with a comedy show in Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/058549481daf7f6fc7dd6d3a268fa32ca3b0ca13d8c4eb659a8e34b69bcba7a4.png",
        sections: [
          { title: "The Short Answer", content: "Pairing a neighborhood walking tour with a live comedy show gives this a genuinely lighter, more entertainment-focused evening than the usual history-and-food tour format, worth it for travelers wanting to laugh as much as learn.", tourCard: { slug: "taipei-zhongshan-district-tour-with-comedy-show", title: "Taipei: Zhongshan District Tour with Comedy Show", description: "A guided Zhongshan District walking tour paired with a live comedy show.", price: "From $63", duration: "2.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/058549481daf7f6fc7dd6d3a268fa32ca3b0ca13d8c4eb659a8e34b69bcba7a4.png" } },
          { title: "Practical Tips", content: "Check the comedy show's language before booking — confirm it's performed in English if that matters to you." },
        ],
        faqs: [
          { q: "Is the Zhongshan District tour with comedy show worth it in Taipei?", a: "Yes, it's a genuinely lighter, entertainment-focused evening, distinct from the usual history-and-food tour format." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Zhongshan District tour with comedy show worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's a genuinely lighter, entertainment-focused evening activity." } },
        ] },
      };

    case "is-dihua-street-photoshoot-worth-it-taipei":
      return {
        title: "Is the Dihua Street Private Photoshoot Worth It in Taipei?",
        description: "An honest look at the Dihua Street private photoshoot with a Taipei photographer.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7a6d702900dcf4751a866c83f51798f067a005ca7627ea06b41d50e5742f3803.jpg",
        sections: [
          { title: "The Short Answer", content: "Dihua Street's historic shophouse architecture makes a genuinely distinctive photo backdrop, and a professional photographer gets you better shots than a phone selfie, worth it for travelers who want quality portrait photos from their trip.", tourCard: { slug: "dihua-street-private-photoshoot-with-taipei", title: "Dihua Street: Private Photoshoot with Taipei Photographer", description: "A private portrait photoshoot on Dihua Street with a local photographer.", price: "From $103", duration: "30 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7a6d702900dcf4751a866c83f51798f067a005ca7627ea06b41d50e5742f3803.jpg" } },
          { title: "Practical Tips", content: "Check the delivery timeline for your edited photos before booking, since it varies by photographer." },
        ],
        faqs: [
          { q: "Is the Dihua Street private photoshoot worth it in Taipei?", a: "Yes, for travelers wanting quality portrait photos against a genuinely distinctive historic backdrop." },
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "Is the Dihua Street photoshoot worth it in Taipei?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for quality portrait photos against a distinctive historic shophouse backdrop." } },
        ] },
      };

    case "is-tea-ceremony-qipao-workshop-worth-it-taipei":
      return {
        title: "Is the Taiwanese Tea Ceremony Workshop with Qipao Worth It in Taipei?",
        description: "An honest look at the Taiwanese tea ceremony workshop and tea tasting with qipao in Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7a6d702900dcf4751a866c83f51798f067a005ca7627ea06b41d50e5742f3803.jpg",
        sections: [
          { title: "The Short Answer", content: "Pairing a genuine Taiwanese tea ceremony with qipao dress-up gives both the cultural depth of the brewing ritual and a photogenic souvenir, worth it specifically for travelers wanting a calm, visually distinctive activity rather than just sampling tea at a shop.", tourCard: { slug: "taiwanese-tea-ceremony-workshop-tea-tasting-with", title: "Taiwanese Tea Ceremony Workshop & Tea Tasting with Qipao", description: "A Taiwanese tea ceremony workshop and tasting with qipao dress-up.", price: "From $72", duration: "2.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7a6d702900dcf4751a866c83f51798f067a005ca7627ea06b41d50e5742f3803.jpg" } },
          { title: "Practical Tips", content: "Book earlier in your trip if the photos matter to you, since you'll want time to actually use and share them afterward." },
        ],
        faqs: [
          { q: "Is the tea ceremony workshop with qipao worth it in Taipei?", a: "Yes, for both the cultural depth of a real tea ceremony and a genuinely photogenic qipao souvenir." },
        ],
      };

    case "is-morning-city-cycling-tour-worth-it-taipei":
      return {
        title: "Is the 4-Hour Morning City Cycling Tour with Breakfast Worth It in Taipei?",
        description: "An honest look at the 4-hour morning city cycling tour with breakfast in Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7a6d702900dcf4751a866c83f51798f067a005ca7627ea06b41d50e5742f3803.jpg",
        sections: [
          { title: "The Short Answer", content: "Covering Taipei by bike in the cool morning hours lets you reach more neighborhoods than walking, with a real local breakfast stop built in, worth it specifically for travelers wanting an active, efficient way to see the city before the midday heat sets in.", tourCard: { slug: "taipei-4-hour-morning-city-cycling-tour-with", title: "Taipei: 4-Hour Morning City Cycling Tour with Breakfast", description: "A morning cycling tour of Taipei with a local breakfast included.", price: "From $108", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7a6d702900dcf4751a866c83f51798f067a005ca7627ea06b41d50e5742f3803.jpg" } },
          { title: "Practical Tips", content: "Wear comfortable, breathable clothing, and bring sunscreen even for the early morning slot." },
        ],
        faqs: [
          { q: "Is the morning cycling tour worth it in Taipei?", a: "Yes, for travelers wanting an active, efficient way to cover more of the city in the cool morning hours, with a real breakfast stop included." },
        ],
      };

    case "is-dadaocheng-cooking-class-worth-it-taipei":
      return {
        title: "Is the Cooking Class & Market Tour in Historic Dadaocheng Worth It?",
        description: "An honest look at the cooking class and market tour in historic Dadaocheng, Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg",
        sections: [
          { title: "The Short Answer", content: "Shopping for ingredients in Dadaocheng's historic market before cooking with them gives genuine context a standalone cooking class skips entirely, worth it specifically for travelers who want to understand Taiwanese ingredients, not just the finished dishes.", tourCard: { slug: "taipei-cooking-class-market-tour-in-historic", title: "Taipei: Cooking Class & Market Tour in Historic Dadaocheng", description: "A cooking class paired with a market tour in historic Dadaocheng.", price: "From $117", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg" } },
          { title: "Practical Tips", content: "Come with an appetite — you'll eat everything you cook as your meal at the end of the class." },
        ],
        faqs: [
          { q: "Is the Dadaocheng cooking class worth it in Taipei?", a: "Yes, for travelers who want real context on Taiwanese ingredients from the market, not just a standalone kitchen class." },
        ],
      };

    case "is-thousand-island-lake-pinglin-tea-tour-worth-it-taipei":
      return {
        title: "Is the Thousand Island Lake and Pinglin Tea Plantation Tour Worth It?",
        description: "An honest look at the Thousand Island Lake and Pinglin tea plantation day tour from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg",
        sections: [
          { title: "The Short Answer", content: "Pairing Thousand Island Lake's scenic boat views with a visit to Pinglin's tea-growing region covers both a natural landscape and a genuine agricultural trade rarely seen by visitors, worth it for travelers wanting a quieter day trip outside Taipei's more crowded routes.", tourCard: { slug: "from-taipei-thousand-island-lake-and-pinglin-tea", title: "From Taipei: Thousand Island Lake and Pinglin Tea Plantation", description: "A day tour combining Thousand Island Lake and the Pinglin tea plantation region.", price: "From $66", duration: "5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d1e1691519237b4ea9ec23e517b15ec654856d59ce80f87675df46559414d26b.jpg" } },
          { title: "Practical Tips", content: "Bring a light jacket, since the lake and tea plantation areas sit at higher elevation and can be cooler than Taipei." },
        ],
        faqs: [
          { q: "Is the Thousand Island Lake and Pinglin tea tour worth it from Taipei?", a: "Yes, for a quieter day trip combining real scenery and a genuine tea-growing region rarely covered by other Taipei tours." },
        ],
      };

    case "is-daxi-old-street-tea-factory-worth-it-taipei":
      return {
        title: "Is the Daxi Old Street and Tea Factory Day Tour Worth It?",
        description: "An honest look at the Daxi Old Street and tea factory, Xiaowulai day tour from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ce367a81727553868d431175b0e503f18507c6331f8cae6bb37338bc0292ef25.jpg",
        sections: [
          { title: "The Short Answer", content: "Daxi's wood-carving old street and a working tea factory, paired with Xiaowulai's waterfall, give a genuinely varied day of craft, trade history and nature well outside Taipei's usual Jiufen/Shifen route, worth it for travelers wanting somewhere less crowded.", tourCard: { slug: "taipei-daxi-old-street-and-tea-factory-xiaowulai", title: "Taipei: Daxi Old Street and Tea Factory, Xiaowulai Day Tour", description: "A day tour covering Daxi Old Street, a working tea factory and Xiaowulai waterfall.", price: "From $933", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ce367a81727553868d431175b0e503f18507c6331f8cae6bb37338bc0292ef25.jpg" } },
          { title: "Practical Tips", content: "Wear shoes with grip if the itinerary includes the Xiaowulai waterfall trail, since the rocks near the falls can be slick." },
        ],
        faqs: [
          { q: "Is the Daxi Old Street and tea factory tour worth it from Taipei?", a: "Yes, for a genuinely varied day of craft and nature well outside the usual Jiufen/Shifen route." },
        ],
      };

    case "is-taichung-lukang-gaomei-wetlands-worth-it-taipei":
      return {
        title: "Is the Taichung, Lukang and Gaomei Wetlands Private Tour Worth It?",
        description: "An honest look at the Taichung, Lukang and Gaomei Wetlands private tour from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a38780f50e5f5d7cf0a778c5c839e68272c998b45dd053c9decd7a30aec1d0dd.png",
        sections: [
          { title: "The Short Answer", content: "Combining Lukang's historic old town, central Taiwan's Taichung, and Gaomei Wetlands' famous sunset coastline gives a genuinely different region of Taiwan than the north, worth it for travelers with a full day who want to see beyond the Taipei metro area.", tourCard: { slug: "taipei-taichung-lukang-gaomei-wetlands-private", title: "Taipei: Taichung, Lukang & Gaomei Wetlands Private Tour", description: "A private tour covering Taichung, Lukang's old town and Gaomei Wetlands.", price: "From $689", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a38780f50e5f5d7cf0a778c5c839e68272c998b45dd053c9decd7a30aec1d0dd.png" } },
          { title: "Practical Tips", content: "Time the Gaomei Wetlands stop for sunset if possible, since that's when the wooden boardwalk and tidal flats are most photogenic." },
        ],
        faqs: [
          { q: "Is the Taichung, Lukang and Gaomei Wetlands tour worth it from Taipei?", a: "Yes, for travelers with a full day who want to see central Taiwan beyond the Taipei metro area." },
        ],
      };

    case "is-tamsui-shell-temple-northernmost-worth-it-taipei":
      return {
        title: "Is the Tamsui, Shell Temple and Northernmost Taiwan Tour Worth It?",
        description: "An honest look at the Tamsui, Shell Temple and northernmost Taiwan tour from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/395965f00b4ea9600b17ee1880f4813d90c2ed2fef9680f92ec0d942df879217.jpg",
        sections: [
          { title: "The Short Answer", content: "Going beyond Tamsui's riverside promenade to the unusual Shell Temple and Taiwan's actual northernmost point at Fuguei Cape gives a more complete coastal day than the standard Beitou/Tamsui combo, worth it for travelers who want the full northern coast rather than just the popular stretch.", tourCard: { slug: "from-taipei-tamsui-shell-temple-northernmost", title: "From Taipei: Tamsui, Shell Temple & Northernmost Taiwan Tour", description: "A tour covering Tamsui, the Shell Temple and Taiwan's northernmost point.", price: "From $469", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/395965f00b4ea9600b17ee1880f4813d90c2ed2fef9680f92ec0d942df879217.jpg" } },
          { title: "Practical Tips", content: "Bring a windbreaker — the cape at Taiwan's northernmost point is notably exposed and windier than central Taipei." },
        ],
        faqs: [
          { q: "Is the Tamsui, Shell Temple and northernmost Taiwan tour worth it?", a: "Yes, for a more complete northern coast day than the standard Beitou/Tamsui combo, including Taiwan's actual northernmost point." },
        ],
      };

    case "is-coast-cycling-railbike-ginger-spa-worth-it-taipei":
      return {
        title: "Is the Coast Cycling, Railbike and Ginger Spa Day Trip Worth It?",
        description: "An honest look at the coast cycling, railbike and ginger spa day trip from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8bfd7ae62129e89a771474e169ceb180b5b9fc2b2f71b54fed8f1da357642056.jpeg",
        sections: [
          { title: "The Short Answer", content: "Pairing coastal cycling with a railbike ride and a ginger-infused hot spring soak gives a genuinely active, varied day that's distinct from Taipei's usual temple-and-market circuit, worth it for travelers wanting a mix of movement and relaxation outside the city.", tourCard: { slug: "day-trip-from-taipei-coast-cycling-railbike", title: "Day Trip from Taipei: Coast Cycling, Railbike & Ginger Spa", description: "A day trip combining coastal cycling, a railbike ride and a ginger hot spring soak.", price: "From $520", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8bfd7ae62129e89a771474e169ceb180b5b9fc2b2f71b54fed8f1da357642056.jpeg" } },
          { title: "Practical Tips", content: "Bring a swimsuit and towel for the ginger spa stop, and comfortable shoes for the cycling and railbike segments." },
        ],
        faqs: [
          { q: "Is the coast cycling, railbike and ginger spa day trip worth it from Taipei?", a: "Yes, for a genuinely active, varied day mixing movement and relaxation outside the usual temple-and-market circuit." },
        ],
      };

    case "is-yilan-atv-adventure-worth-it-taipei":
      return {
        title: "Is the Yilan Adventure: ATV, Culture, Scallions and Whisky Worth It?",
        description: "An honest look at the Yilan day trip from Taipei combining ATV riding, local culture, scallion farming, and a whisky distillery.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/79afeaf6f0c38dd1e19b617ea70085c4dfad922f0c91f32ed5f65d13c035906f.jpeg",
        sections: [
          { title: "The Short Answer", content: "Combining ATV riding with a scallion farm visit and a whisky distillery tour gives a genuinely eclectic mix of adventure, agriculture, and tasting in one Yilan day trip, worth it for travelers wanting variety beyond Taipei's usual temple and night market circuit.", tourCard: { slug: "yilan-adventure-atv-culture-scallions-whisky", title: "Yilan Adventure: ATV, Culture, Scallions & Whisky", description: "A Yilan day trip combining ATV riding, local culture, scallion farming, and whisky tasting.", price: "From $978", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/79afeaf6f0c38dd1e19b617ea70085c4dfad922f0c91f32ed5f65d13c035906f.jpeg" } },
          { title: "Practical Tips", content: "Pace your whisky tasting if you're driving back the same day — plan transport accordingly." },
        ],
        faqs: [
          { q: "Is the Yilan ATV, culture, scallions and whisky adventure worth it?", a: "Yes, for travelers wanting a genuinely eclectic mix of adventure, agriculture, and tasting in one day trip from Taipei." },
        ],
      };

    case "is-wedding-photoshoot-worth-it-taipei":
      return {
        title: "Is the Taipei Wedding Photoshoot with a Professional Photographer Worth It?",
        description: "An honest look at Taipei's wedding photoshoot experience with a professional photographer at scenic city locations.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fa767506e1c24d7f03bd930faf1b43f1e2e841926561c07dd3422154a030c007.jpeg",
        sections: [
          { title: "The Short Answer", content: "A dedicated wedding photoshoot with a professional photographer at Taipei's most photogenic spots gives genuinely polished results that a casual phone photo session can't match, worth it specifically for couples wanting real keepsake-quality images.", tourCard: { slug: "taipei-wedding-photoshoot-with-professional", title: "Taipei: Wedding Photoshoot with Professional Photographer", description: "A professional wedding photoshoot experience at scenic Taipei locations.", price: "From $2054", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/fa767506e1c24d7f03bd930faf1b43f1e2e841926561c07dd3422154a030c007.jpeg" } },
          { title: "Practical Tips", content: "Discuss hair, makeup, and outfit logistics with the operator beforehand, since this is a genuinely premium, detail-heavy experience." },
        ],
        faqs: [
          { q: "Is the Taipei wedding photoshoot with a professional photographer worth it?", a: "Yes, specifically for couples wanting genuinely polished, keepsake-quality images that a casual photo session can't match." },
        ],
      };

    case "is-taipingshan-national-forest-worth-it-taipei":
      return {
        title: "Is the Taipingshan National Forest Day Tour Worth It from Taipei?",
        description: "An honest look at the Taipingshan National Forest private day tour, a high-altitude forest escape outside Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dc7d79992d10b33c8dd044a913dcef52b71469203d3d07bffa6d78dbc064992e.png",
        sections: [
          { title: "The Short Answer", content: "Taipingshan's high-altitude cypress forest and cooler climate give a genuinely different landscape than Taipei's city heat or the more crowded Yehliu/Jiufen circuit, worth it for travelers wanting real forest scenery and quiet trails.", tourCard: { slug: "from-taipei-taipingshan-national-forest-private", title: "From Taipei: Taipingshan National Forest Private Day Tour", description: "A private day tour of Taipingshan National Forest from Taipei.", price: "From $367", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/dc7d79992d10b33c8dd044a913dcef52b71469203d3d07bffa6d78dbc064992e.png" } },
          { title: "Practical Tips", content: "Pack layers — Taipingshan's elevation genuinely makes it significantly cooler than Taipei, even in summer." },
        ],
        faqs: [
          { q: "Is the Taipingshan National Forest tour worth it from Taipei?", a: "Yes, for travelers wanting genuine high-altitude forest scenery and quiet trails, a real change from the city's heat and crowded coastal circuit." },
        ],
      };

    case "is-sandiaoling-makang-worth-it-taipei":
      return {
        title: "Is the Sandiaoling and Makang Private Day Trip Worth It from Taipei?",
        description: "An honest look at the Sandiaoling and Makang private guided day trip, featuring waterfall trails outside the main tourist circuit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a84130e6713e1fa9fa42eec9eb6ede11298ee455b513446f86bde6f2f0ef1a6e.jpg",
        sections: [
          { title: "The Short Answer", content: "Sandiaoling's waterfall trail system is genuinely less visited than Jiufen or Shifen, giving quieter hiking with real scenic payoff, worth it for travelers who've already covered the standard northeast coast highlights.", tourCard: { slug: "from-taipei-sandiaoling-makang-private-guided-day", title: "From Taipei: Sandiaoling & Makang Private Guided Day Trip", description: "A private guided day trip to Sandiaoling and Makang from Taipei.", price: "From $406", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a84130e6713e1fa9fa42eec9eb6ede11298ee455b513446f86bde6f2f0ef1a6e.jpg" } },
          { title: "Practical Tips", content: "Wear proper hiking shoes — the waterfall trails genuinely involve uneven, sometimes slippery terrain." },
        ],
        faqs: [
          { q: "Is the Sandiaoling and Makang day trip worth it from Taipei?", a: "Yes, for travelers who've already seen Jiufen and Shifen and want genuinely quieter waterfall hiking with real scenic payoff." },
        ],
      };

    case "is-meditation-tea-coastal-cycling-worth-it-taipei":
      return {
        title: "Is the Private Meditation, Tea and Coastal Cycling Tour Worth It in Taipei?",
        description: "An honest look at Taipei's private meditation, tea, and coastal cycling tour, a wellness-focused day combining mindfulness and activity.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8ff2702716c223f930ac54a4f9b20d7c21d84e9bdd88970320b0befb2e8c8790.jpg",
        sections: [
          { title: "The Short Answer", content: "Combining guided meditation, a proper tea session, and coastal cycling gives a genuinely well-rounded wellness day, worth it for travelers wanting mindfulness and gentle activity together rather than a purely sightseeing-focused itinerary.", tourCard: { slug: "taipei-private-meditation-tea-coastal-cycling-tour", title: "Taipei: Private Meditation, Tea & Coastal Cycling Tour", description: "A private wellness tour combining meditation, tea, and coastal cycling in Taipei.", price: "From $437", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8ff2702716c223f930ac54a4f9b20d7c21d84e9bdd88970320b0befb2e8c8790.jpg" } },
          { title: "Practical Tips", content: "Come with an open mind for the meditation portion — genuine mindfulness practice rewards a receptive attitude over skepticism." },
        ],
        faqs: [
          { q: "Is the meditation, tea and coastal cycling tour worth it in Taipei?", a: "Yes, for travelers wanting a genuinely well-rounded wellness day combining mindfulness and gentle activity." },
        ],
      };

    case "is-hsinchu-hakka-leicha-tour-worth-it-taipei":
      return {
        title: "Is the Taipei Private Tour of Hsinchu Hakka Culture & Lei Cha Worth It?",
        description: "An honest look at the private Hsinchu Hakka culture tour with a traditional Lei Cha pounded tea experience from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, if you want a genuinely different cultural angle than Taipei's usual sights — Hsinchu's Hakka heritage is distinct from mainstream Taiwanese culture, and Lei Cha (pounded tea) is a hands-on tradition you make yourself rather than just observe.", tourCard: { slug: "from-taipei-private-tour-of-hsinchu-hakka-culture", title: "From Taipei: Private Tour of Hsinchu Hakka Culture & Lei Cha", description: "A private tour of Hsinchu's Hakka culture with a traditional Lei Cha pounded tea experience.", price: "From $469", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
          { title: "Practical Tips", content: "Come hungry — Lei Cha is traditionally eaten as a full meal, with the pounded tea mixture poured over rice and side dishes." },
        ],
        faqs: [
          { q: "Is the Hsinchu Hakka culture and Lei Cha tour worth it from Taipei?", a: "Yes, for travelers wanting a genuinely distinct cultural experience and a hands-on traditional tea-making activity." },
        ],
      };

    case "is-plane-view-buffet-massage-shore-excursion-worth-it-taipei":
      return {
        title: "Is the Taipei Shore Excursion with Plane View, 5-Star Buffet & Massage Worth It?",
        description: "An honest look at Taipei's shore excursion combining a plane-spotting viewpoint, a 5-star buffet, and a massage.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          { title: "The Short Answer", content: "Worth it specifically for cruise passengers wanting a varied, low-effort day — this shore excursion bundles a plane-spotting viewpoint, a proper 5-star buffet meal, and a massage into one booking, a genuinely relaxed alternative to a packed sightseeing itinerary.", tourCard: { slug: "shore-excursion-taipei-plane-view-5-stars-buffet", title: "Shore excursion Taipei, plane view, 5-stars buffet & Massage", description: "A Taipei shore excursion combining a plane-spotting viewpoint, a 5-star buffet, and a massage.", price: "From $437", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
          { title: "Practical Tips", content: "Confirm your cruise ship's return time with the operator in advance, since shore excursions need enough buffer to get back before departure." },
        ],
        faqs: [
          { q: "Is the plane view, buffet and massage shore excursion worth it in Taipei?", a: "Yes, for cruise passengers wanting a varied, relaxed day combining a viewpoint, a quality meal, and a massage in one booking." },
        ],
      };

    case "is-yilan-dolphins-waves-worth-it-taipei":
      return {
        title: "Is the Taipei to Yilan Dolphins, Waves, and Whispering Trees Tour Worth It?",
        description: "An honest look at the Taipei to Yilan tour featuring dolphin watching, coastal waves, and forest scenery.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, if you want nature and wildlife beyond Taipei's usual temple and night-market circuit — this tour heads to Yilan for dolphin watching along the coast plus forest scenery, a genuinely different pace and setting from the city.", tourCard: { slug: "from-taipei-to-yilandolphins-waves-and-whispering", title: "From Taipei to Yilan:Dolphins, Waves, and Whispering Trees", description: "A day tour from Taipei to Yilan featuring dolphin watching, coastal waves, and forest scenery.", price: "From $779", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
          { title: "Practical Tips", content: "Dolphin sightings aren't guaranteed on any wildlife tour — ask the operator about recent sighting rates before booking if this is your main draw." },
        ],
        faqs: [
          { q: "Is the Yilan dolphins and waves tour worth it from Taipei?", a: "Yes, for travelers wanting genuine nature and wildlife scenery distinct from Taipei's city-focused sightseeing." },
        ],
      };

    case "is-miaoli-deep-travel-worth-it-taipei":
      return {
        title: "Is the Deep Travel in Miaoli Tour Worth It from Taipei or Taichung?",
        description: "An honest look at the deep travel tour of Miaoli, departing from either Taipei or Taichung.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          { title: "The Short Answer", content: "Worth it for travelers who've already covered Taipei's main highlights and want somewhere genuinely less touristed — Miaoli is well off the standard circuit, and this tour is framed specifically as deep, immersive travel rather than a quick highlights stop.", tourCard: { slug: "departing-from-taipei-or-taichung-deep-travel-in", title: "Departing from Taipei or Taichung: Deep travel in Miaoli", description: "A deep travel tour of Miaoli, departing from either Taipei or Taichung.", price: "From $455", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
          { title: "Practical Tips", content: "Confirm the departure point (Taipei or Taichung) works with your itinerary, since the two cities are a meaningful distance apart." },
        ],
        faqs: [
          { q: "Is the deep travel tour in Miaoli worth it?", a: "Yes, for travelers who've already seen Taipei's main sights and want a genuinely less-touristed region of Taiwan." },
        ],
      };

    case "is-yilan-spirits-tastings-worth-it-taipei":
      return {
        title: "Is the Taipei to Yilan Spirits Tour with Tastings Worth It?",
        description: "An honest look at the Yilan spirits tour from Taipei, featuring local tastings.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, for travelers interested in Taiwanese craft spirits specifically — Yilan is known for its whisky and local distilleries, and this tour gives hands-on tastings beyond what you'd get at a standard Taipei bar or shop.", tourCard: { slug: "from-taipei-yilan-spirits-tour-with-tastings", title: "From Taipei: Yilan Spirits Tour with Tastings", description: "A spirits tour of Yilan from Taipei featuring local distillery tastings.", price: "From $277", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
          { title: "Practical Tips", content: "Designate transport in advance or confirm the tour includes a driver, since tastings mean you shouldn't be behind the wheel." },
        ],
        faqs: [
          { q: "Is the Yilan spirits tour worth it from Taipei?", a: "Yes, for travelers with genuine interest in Taiwanese craft spirits and distillery tastings." },
        ],
      };

    case "is-sun-moon-lake-sup-worth-it-taipei":
      return {
        title: "Is the Sun Moon Lake SUP Tour from Taipei Worth It?",
        description: "An honest look at the stand-up paddleboarding tour on Sun Moon Lake from Taipei, with round-trip bus tickets.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, if you want to actually get on the water rather than just view Sun Moon Lake from the shore — stand-up paddleboarding gives a genuinely active, close-up way to experience the lake's scenery, with round-trip bus transport handled.", tourCard: { slug: "from-taipei-sun-moon-lake-sup-tour-round-trip", title: "From Taipei: Sun Moon Lake SUP Tour & Round-Trip Bus Tickets", description: "A stand-up paddleboarding tour on Sun Moon Lake from Taipei, with round-trip bus tickets.", price: "From $143", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
          { title: "Practical Tips", content: "No prior paddleboarding experience is typically required, but confirm with the operator if balance is a concern." },
        ],
        faqs: [
          { q: "Is the Sun Moon Lake SUP tour worth it from Taipei?", a: "Yes, for travelers wanting an active, close-up way to experience the lake rather than just viewing it from shore." },
        ],
      };

    case "is-landmark-photoshoot-48hr-worth-it-taipei":
      return {
        title: "Is the Taipei Private Iconic Landmark Photoshoot (48-Hour Delivery) Worth It?",
        description: "An honest look at Taipei's private photoshoot at iconic landmarks, with photos delivered within 48 hours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, if you want professional-quality photos at Taipei's landmarks delivered quickly — a dedicated photographer and fast 48-hour turnaround means you'll have polished images before you even leave the city.", tourCard: { slug: "taipei-private-iconic-landmark-photoshoot-48-hour", title: "Taipei: Private Iconic Landmark Photoshoot, 48-Hour Delivery", description: "A private photoshoot at Taipei's iconic landmarks with photos delivered within 48 hours.", price: "From $85", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
          { title: "Practical Tips", content: "Pick your preferred landmarks in advance so the photographer can plan an efficient route within your session time." },
        ],
        faqs: [
          { q: "Is the Taipei landmark photoshoot with 48-hour delivery worth it?", a: "Yes, for travelers wanting professional photos at the city's landmarks, delivered quickly before they leave." },
        ],
      };

    case "is-pinglin-maokong-gondola-worth-it-taipei":
      return {
        title: "Is the Pinglin Tea Culture and Maokong Gondola Tour Worth It from Taipei?",
        description: "An honest look at the Pinglin tea culture tour combined with a ride on the Maokong Gondola.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, if you want to pair genuine tea culture with a scenic ride — Pinglin is a historic tea-growing region, and finishing with the Maokong Gondola gives sweeping views over Taipei's tea plantations that you can't get from the ground.", tourCard: { slug: "from-taipei-pinglin-tea-culture-and-maokong", title: "From Taipei: Pinglin Tea Culture and Maokong Gondola Tour", description: "A tour of Pinglin's tea culture combined with a ride on the Maokong Gondola from Taipei.", price: "From $106", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
          { title: "Practical Tips", content: "Visit on a clear day if possible — the Maokong Gondola's views are the highlight, and they're far better without cloud cover." },
        ],
        faqs: [
          { q: "Is the Pinglin tea culture and Maokong Gondola tour worth it from Taipei?", a: "Yes, for travelers wanting genuine tea culture paired with sweeping gondola views over the plantations." },
        ],
      };

    case "is-water-activities-night-market-worth-it-taipei":
      return {
        title: "Is the Water Activities Day Tour with Night Market Worth It from Taipei?",
        description: "An honest look at the full-day water activities tour paired with a night market visit from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fa70d91a337ef3a1faf91aafcb09edcabe00dd213c585ba504e35a9209016ff.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, for families or groups wanting an active day outside the city — SUP, kayaking, water bikes, and an inflatable castle give kids and adults alike genuine hands-on fun, before winding down with a night market stop on the way back.", tourCard: { slug: "from-taipei-water-activities-day-tour-with-night", title: "From Taipei: Water Activities Day Tour with Night Market", description: "A full-day water activities tour with SUP, kayaking, and more, paired with a night market visit from Taipei.", price: "From $520", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5fa70d91a337ef3a1faf91aafcb09edcabe00dd213c585ba504e35a9209016ff.jpg" } },
          { title: "Practical Tips", content: "Bring a swimsuit and a change of clothes — you'll want to be dry and comfortable for the night market portion of the day." },
        ],
        faqs: [
          { q: "Is the water activities and night market tour worth it from Taipei?", a: "Yes, for families and groups wanting an active outdoor day followed by a relaxed night market visit." },
        ],
      };

    case "is-taipeieye-culture-opera-day-tour-worth-it-taipei":
      return {
        title: "Is the Culture & Opera Day Tour at TaipeiEYE Worth It?",
        description: "An honest look at the 9-hour culture and opera day tour combining Dihua Street sightseeing with a TaipeiEYE performance.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/31957f3e83edc1b15905c9385530c9b92cb7f9e775b655a4f5b8be88eb939607.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, if you want genuine Taiwanese performing arts alongside sightseeing — Dihua Street gives a dose of old-Taipei trading-house heritage, and the TaipeiEYE show adds traditional opera, puppetry, or acrobatics most visitors never see.", tourCard: { slug: "taiwan-taipei-9-hour-culture-opera-day-tour-at", title: "Taiwan Taipei: 9-Hour Culture & Opera Day Tour at TaipeiEYE", description: "A 9-hour culture and opera day tour combining Dihua Street sightseeing with a TaipeiEYE performance.", price: "From $519", duration: "9 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/31957f3e83edc1b15905c9385530c9b92cb7f9e775b655a4f5b8be88eb939607.jpg" } },
          { title: "Practical Tips", content: "The performance program at TaipeiEYE rotates, so ask in advance what style of show (opera, puppetry, or acrobatics) is scheduled for your date." },
        ],
        faqs: [
          { q: "Is the TaipeiEYE culture and opera day tour worth it?", a: "Yes, for travelers wanting a genuine taste of traditional Taiwanese performing arts alongside historic city sightseeing." },
        ],
      };

    case "is-yongkang-raohe-night-market-tour-worth-it-taipei":
      return {
        title: "Is the Yongkang Street to Raohe Night Market & City Icons Tour Worth It in Taipei?",
        description: "An honest look at the half-day walking tour from Yongkang Street to Raohe Night Market with city icon stops.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6f200f5b305769150ab3e7a57cc2592dd3bce6777a545bea00156c8a1356c01d.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, if you want a genuine local-food-to-night-market arc rather than one or the other — starting at Yongkang Street's food stalls and the Bopiliao Historical Block before ending at Raohe Night Market covers both a quieter afternoon and the lively evening market scene.", tourCard: { slug: "taipei-yongkang-street-to-raohe-night-market-city", title: "Taipei: Yongkang Street to Raohe Night Market & City Icons", description: "A half-day walking tour from Yongkang Street to Raohe Night Market with city icon stops in Taipei.", price: "From $409", duration: "6 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6f200f5b305769150ab3e7a57cc2592dd3bce6777a545bea00156c8a1356c01d.jpg" } },
          { title: "Practical Tips", content: "Go hungry on both ends — Yongkang Street's food stalls and Raohe's night market snacks are both worth saving appetite for." },
        ],
        faqs: [
          { q: "Is the Yongkang Street to Raohe Night Market tour worth it in Taipei?", a: "Yes, for travelers wanting both a quieter food-street afternoon and a lively night market evening in one tour." },
        ],
      };

    case "is-taichung-gardens-harbor-wetlands-worth-it-taipei":
      return {
        title: "Is the Taichung Day Trip to Gardens, Harbor & Wetlands Worth It from Taipei?",
        description: "An honest look at the full-day Taichung day trip visiting a flower market, fishing harbor, and wetland preserve from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/81d517ccbd7e20896fa2099c74db2cc96e6cd2c77704d436105cc66b1daac65d.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, if you want a genuinely different landscape from Taipei's usual day-trip circuit — Zhongshe Flower Market, Wuqi Fishing Harbor, and the Gaomei Wetland Preservation Area give a mix of color, coastal life, and ecology that's distinct from the Jiufen/Shifen route.", tourCard: { slug: "from-taipei-taichung-day-trip-to-gardens-harbor", title: "From Taipei: Taichung Day Trip to Gardens, Harbor & Wetlands", description: "A full-day Taichung day trip visiting a flower market, fishing harbor, and wetland preserve from Taipei.", price: "From $440", duration: "12 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/81d517ccbd7e20896fa2099c74db2cc96e6cd2c77704d436105cc66b1daac65d.jpg" } },
          { title: "Practical Tips", content: "This is a long day with real travel time to and from Taichung, so it suits travelers who want a full change of scenery rather than a quick half-day outing." },
        ],
        faqs: [
          { q: "Is the Taichung gardens, harbor and wetlands day trip worth it from Taipei?", a: "Yes, for travelers wanting a genuinely different landscape from Taipei's usual Jiufen/Shifen day-trip circuit." },
        ],
      };

    case "is-taichung-highlights-cultural-private-tour-worth-it-taipei":
      return {
        title: "Is the Taichung Highlights & Cultural Private Tour Worth It from Taipei?",
        description: "An honest look at the full-day private cultural tour of Taichung visiting the Lin Family Garden, Second Market, and the original Chun Shui Tang teahouse from Taipei.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          { title: "The Short Answer", content: "Yes, for travelers with specific interest in Taiwanese heritage and food culture — the Wufeng Lin Family Garden's historic architecture, Taichung's bustling Second Market, and the original Chun Shui Tang (credited with inventing bubble tea) together give a genuinely different cultural angle than Taipei's own sightseeing.", tourCard: { slug: "from-taipei-taichung-highlights-cultural-private", title: "From Taipei: Private Classic Taichung Highlights & Cultural Tour", description: "A full-day private cultural tour of Taichung visiting the Lin Family Garden, Second Market, and the original Chun Shui Tang teahouse from Taipei.", price: "From $440", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
          { title: "Practical Tips", content: "Try the original bubble tea at Chun Shui Tang's founding location — it's a genuine piece of food history, not just a tea stop." },
        ],
        faqs: [
          { q: "Is the Taichung Highlights and Cultural Private Tour worth it from Taipei?", a: "Yes, for travelers with specific interest in Taiwanese heritage architecture and the origins of bubble tea." },
        ],
      };

    default:
      return null;
  }
}
