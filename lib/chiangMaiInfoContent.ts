// Chiang Mai authority pages (2026-08). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getThailandInfoContent() -> getCityInfoContent().
import type { CityInfoData } from './cityInfoContent';

const IMG = {
    doiSuthep: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784800909/tours/chiang-mai/tours/chiang-mai_1784800908655_0.jpg",
    inthanon: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1785081714/asiabylocals/tours/chiang-mai-doi-inthanon-eco-tour/hq_tour_img_1.jpg",
    watPhraSingh: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784887368/tours/chiang-mai-3-hour-old-city-and-temples-guided-walking-tour/img_1.jpg",
    elephants: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784887315/tours/chiang-mai-elephant-sanctuary-feeding-program-half-day-tour/img_1.jpg",
    streetFood: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1783328915/tours/chiang-mai/tours/chiang-mai_1783328914608_0.jpg",
    lannaDance: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1785081737/asiabylocals/tours/chiang-mai-khan-toke-dinner-dance-show/hq_tour_img_1.jpg",
    cookingClass: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784887326/tours/chiang-mai-cooking-class-market-thai-herbs-garden-tour/img_1.jpg",
    whiteTemple: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784887304/tours/chiang-maichiang-rai-white-blue-red-temple-karen-tribe/img_1.jpg",
};

const CARD = {
    doiSuthep: { slug: "huai-kaeo-waterfall-guided-tour", title: "Doi Suthep & Wat Pha Lat by Local Red Truck", description: "The mountain temple plus the forest monastery most visitors never find — in a songthaew with a local guide.", price: "From $19", duration: "4 hours", image: IMG.doiSuthep },
    oldCity: { slug: "wat-chedi-luang-walking-tour", title: "3-Hour Old City & Temples Guided Walking Tour", description: "Wat Chedi Luang, Wat Phra Singh and the Lanna history behind the walls — on foot, at a human pace.", price: "From $15", duration: "3 hours", image: IMG.watPhraSingh },
    elephants: { slug: "pon-elephant-sanctuary-half-day-tour", title: "Elephant Sanctuary Feeding Program — Half Day", description: "A no-riding, no-bathing feeding program: prepare food, watch a real herd, and leave them alone the rest of the day.", price: "From $30", duration: "5.5 hours", image: IMG.elephants },
    cooking: { slug: "local-market-chiang-mai-food-tour", title: "Cooking Class, Market & Thai Herbs Garden Tour", description: "Start in the wet market learning galangal from ginger, finish having cooked a northern Thai meal from scratch.", price: "From $35", duration: "3.5 hours", image: IMG.cookingClass },
    nightFood: { slug: "wat-lok-moli-food-tour", title: "Chiang Mai After Dark: Golden-lit Temples & Lanna Food Trail", description: "Northern dishes you can't order without Thai, eaten between temples lit up after closing time.", price: "From $45", duration: "4 hours", image: IMG.streetFood },
    khantoke: { slug: "traditional-khan-toke-restaurant-chiang-mai-experience", title: "Khan Toke Traditional Dinner & Lanna Dance Show", description: "The northern banquet served on a low pedestal tray, with classical Lanna dance — the old Chiang Mai evening.", price: "From $24", duration: "105 minutes", image: IMG.lannaDance },
    inthanon: { slug: "doi-inthanon-national-park-full-day-tour", title: "Doi Inthanon National Park Full-Day Eco Tour", description: "Thailand's highest peak, the twin royal pagodas, cloud forest and waterfalls — 9 hours from the old city.", price: "From $45", duration: "9 hours", image: IMG.inthanon },
    whiteTemple: { slug: "wat-rong-khun-white-temple-spiritual-tour", title: "Chiang Rai White, Blue & Red Temple & Karen Tribe", description: "The three surreal contemporary temples of Chiang Rai in one long, worthwhile day trip.", price: "From $40", duration: "12 hours", image: IMG.whiteTemple },
};

export function getChiangMaiInfoContent(slug: string): CityInfoData | null {
    switch (slug) {

        case "chiang-mai-burning-season-guide":
            return {
                title: "Chiang Mai Burning Season 2026: The Honest Air Quality Guide",
                description: "Chiang Mai hit AQI 233 and ranked the world's most polluted city in March 2026. When burning season runs, what the numbers mean, who should not come, and what to do if you're already booked.",
                heroImage: IMG.inthanon,
                sections: [
                    {
                        title: "The Thing Most Chiang Mai Guides Won't Tell You",
                        icon: "AlertTriangle",
                        content: "Search for the best time to visit Chiang Mai and you will be told, repeatedly, that it is \"November to February, cool and dry.\" That is true. What most guides bury in a footnote — or leave out entirely, because it is bad for business — is what happens immediately afterwards.\n\nFrom roughly **mid-February through April**, northern Thailand enters what locals simply call **burning season** (*chuang wela phao*). Agricultural fields are cleared by fire, forest fires spread through the surrounding hills, and the smoke has nowhere to go. Chiang Mai sits in a **mountain basin** — the same geography that gives the city its beautiful ringed horizon acts as a lid, trapping particulates over the valley for weeks at a time.\n\nThe result is not a haze. It is one of the most severe seasonal air pollution events on Earth. **In March 2026, Chiang Mai ranked as the world's most polluted city on IQAir's live global rankings multiple times.** On March 30, 2026, it hit an **AQI of 233 with PM2.5 at 188 µg/m³** — roughly twelve times the World Health Organization's recommended 24-hour exposure limit. Hospitals in Chiang Mai and Chiang Rai reported rising numbers of patients with breathing problems.\n\nWe sell tours in Chiang Mai. It would be commercially convenient to gloss over this. But sending someone with asthma, a small child, or an elderly parent into a March smoke event without warning them is not a trade we're willing to make. Here is what you actually need to know.",
                    },
                    {
                        title: "When It Runs, and How Bad Each Month Gets",
                        icon: "Clock",
                        content: "Burning season is not a fixed calendar event — it depends on the harvest, the rains, and enforcement of burning bans, which vary year to year. But the pattern is consistent:\n\n**Late January** — Usually still clear. Occasional early haze in the last week.\n\n**February** — The turn. The first half is often fine; the second half deteriorates, sometimes sharply. Mid-February is the practical cut-off for a safe booking.\n\n**March — the worst month, without exception.** This is when AQI routinely passes 150 (Unhealthy) and spikes above 300 (Hazardous) on bad days. Mountain views disappear entirely; Doi Suthep can be invisible from the old city. Sunsets go an eerie orange, which photographs beautifully and means your lungs are working hard.\n\n**April** — Still bad through the first half, and April is also the hottest month (38°C+). Relief usually arrives with the pre-monsoon rains in the second half, and **Songkran (April 13–15)** often coincides with the first proper downpours that wash the air clean. Chiang Mai's Songkran is the best in Thailand — but you are gambling on the timing.\n\n**May onwards** — The monsoon arrives and the air is clean again. Green season is genuinely underrated here: the hills turn brilliant, waterfalls run hard, and prices fall.\n\n**Reading the numbers**: AQI under 50 is good; 51–100 moderate; **101–150 unhealthy for sensitive groups**; 151–200 unhealthy for everyone; 201–300 very unhealthy; 300+ hazardous. During March, 150–250 is a normal day, not an outlier.",
                    },
                    {
                        title: "Who Should Not Come in March — and What to Do Instead",
                        icon: "ShieldCheck",
                        content: "**Do not book Chiang Mai for late February through mid-April if** you or anyone travelling with you has **asthma, COPD, another chronic respiratory condition, or significant heart disease**; if you are travelling with an **infant or young child**; if you are **pregnant**; or if you are **elderly**. Fine particulate matter at these concentrations is not a comfort issue for these groups, it is a medical one.\n\n**Reconsider if** the entire point of your trip is mountain scenery — Doi Inthanon, Doi Suthep viewpoints, Mae Kampong, the rice terraces. In March you will drive to a viewpoint and photograph grey.\n\n**What to do instead — swap north for south.** The single best move is to invert your Thailand itinerary. Burning season is *exactly* when the Andaman coast is at its annual best: [Phuket's dry season](/thailand/phuket/best-time-to-visit-phuket) runs November–April with the calmest seas and clearest water of the year in February and March. Give Chiang Mai to your November–January window and the islands to February–April, and you get both destinations at their peak.\n\n**Or come to Chiang Mai in the green season instead.** May through October is wetter but the air is clean, the landscape is at its most spectacular, hotel rates drop substantially, and the city is quiet. For anyone whose priority is the *place* rather than guaranteed sunshine, green season Chiang Mai beats March Chiang Mai comfortably.\n\nIf your dates are locked and cannot move, the next section is for you.",
                    },
                    {
                        title: "If You're Already Booked: How to Handle It",
                        icon: "CheckCircle2",
                        content: "People do have good trips in March. It requires managing it deliberately rather than hoping.\n\n**Check the number every morning, not the sky.** Use IQAir or AirVisual for live PM2.5 at your location. The haze looks similar at AQI 90 and AQI 220; only the number tells you which day you're having. Plan your outdoor activity around the reading, and note that air quality is usually **best in the morning** and degrades through the afternoon.\n\n**Bring real masks, and bring them with you.** A surgical or cloth mask does nothing against PM2.5. You need **N95 / KN95 / FFP2** rated respirators. They're available in Chiang Mai but sell out during bad spells and get marked up. Bring a supply.\n\n**Book accommodation with air purifiers** — and confirm it explicitly rather than trusting the listing. Many Chiang Mai hotels and condos now advertise HEPA purifiers in rooms; some mean it, some have a single unit in the lobby. A room with a good purifier is a genuine refuge.\n\n**Restructure the itinerary indoors.** This is the season for the things Chiang Mai happens to be exceptional at anyway: [cooking classes](/thailand/chiang-mai/khao-soi-chiang-mai-food-guide), temple interiors, Lanna massage, the museums in the old city, café culture (Chiang Mai has one of Asia's best independent coffee scenes), and Muay Thai gyms. A [Khan Toke dinner and Lanna dance evening](/thailand/chiang-mai/traditional-khan-toke-restaurant-chiang-mai-experience) is a fine way to spend a smoky night.\n\n**Go higher.** Air quality often improves substantially with elevation. On moderate days, getting up to Doi Inthanon or the villages above the valley can put you above the worst of the inversion layer.\n\n**Adjust expectations, not just plans.** You will not get the postcard mountain photographs in March. You will still get the temples, the food, the crafts, and the people — which is most of why Chiang Mai is worth visiting in the first place.",
                        tourCard: CARD.cooking,
                    },
                    {
                        title: "Why It Happens — and Whether It's Getting Better",
                        icon: "History",
                        content: "Understanding the cause explains why this is hard to fix.\n\n**Agricultural burning** is the largest contributor. Farmers across northern Thailand, Myanmar and Laos clear crop residue — rice stubble, maize stalks, sugarcane — by burning, because it is fast and nearly free. Maize for animal feed has expanded enormously across the upland border regions, and the residue is burned at scale each dry season. The smoke does not respect borders: a significant share of what settles over Chiang Mai originates outside Thailand, which limits what Thai policy alone can achieve.\n\n**Forest fires** add to it, many started deliberately — to clear land, or to encourage the growth of prized wild mushrooms in burned ground.\n\n**The basin traps it.** Chiang Mai sits in a valley ringed by mountains. In the dry season, temperature inversions put a layer of warm air over the cool valley floor, capping it. Without wind or rain, the smoke simply accumulates day after day until the weather breaks.\n\n**Is it improving?** Thailand has introduced burning bans, fire-monitoring satellites, regional agreements and a Clean Air Act push, and there is real political attention on the issue in a way there wasn't a decade ago. But 2026's March readings — repeatedly the worst in the world — show the problem has not been solved. Treat any year's forecast with caution and check current data before you commit.\n\n**One last honest note.** Chiang Mai remains one of the most rewarding cities in Southeast Asia: 700 years of Lanna history, the best food in Thailand for many people's money, extraordinary crafts, and genuine warmth. Nine months a year the air is fine. Plan around the three months that aren't, and you'll understand why so many visitors end up moving here.",
                        tourCard: CARD.inthanon,
                    }
                ],
                faqs: [
                    { q: "When is burning season in Chiang Mai?", a: "Roughly **mid-February through April**, with **March consistently the worst month**. Exact timing shifts year to year with the harvest and rains. Air usually clears when the pre-monsoon rains arrive in mid-to-late April, often around Songkran." },
                    { q: "How bad does Chiang Mai's air quality actually get?", a: "Severe. **In March 2026 Chiang Mai repeatedly ranked as the most polluted city in the world**, hitting an AQI of 233 with PM2.5 at 188 µg/m³ on March 30 — about twelve times the WHO's recommended 24-hour limit. AQI readings of 150–250 are normal March days, not outliers." },
                    { q: "Should I cancel my Chiang Mai trip in March?", a: "If anyone in your party has **asthma, a chronic respiratory or heart condition, is pregnant, elderly, or is a young child — yes, change your dates or destination.** For healthy adults it's manageable with N95 masks, an air-purified room and an indoor-weighted itinerary, but you'll lose the mountain views entirely." },
                    { q: "What's the best alternative to Chiang Mai during burning season?", a: "Invert your Thailand itinerary and head south. **February and March are peak dry season on the Andaman coast** — the calmest seas and best underwater visibility of the year in Phuket and Krabi. Save Chiang Mai for November–January, when its air is clean and cool." },
                    { q: "Do masks help with Chiang Mai smoke?", a: "Only the right ones. Surgical and cloth masks do essentially nothing against PM2.5 particles — you need **N95, KN95 or FFP2** rated respirators. Bring them with you; local supplies sell out and prices rise during bad spells." },
                    { q: "Is Chiang Mai's air clean the rest of the year?", a: "Yes. From **May through January** air quality is generally good, and the green season (May–October) is genuinely underrated: clean air, brilliant green hills, hard-running waterfalls, lower prices and far fewer tourists. Only the mid-February to mid-April window is affected." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "When is burning season in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Roughly mid-February through April, with March consistently the worst month. Air usually clears when pre-monsoon rains arrive in mid-to-late April, often around Songkran." } },
                                { "@type": "Question", "name": "How bad does Chiang Mai's air quality actually get?", "acceptedAnswer": { "@type": "Answer", "text": "Severe. In March 2026 Chiang Mai repeatedly ranked as the most polluted city in the world, hitting an AQI of 233 with PM2.5 at 188 µg/m³ on March 30 — about twelve times the WHO recommended 24-hour limit." } },
                                { "@type": "Question", "name": "Should I cancel my Chiang Mai trip in March?", "acceptedAnswer": { "@type": "Answer", "text": "If anyone in your party has asthma, a chronic respiratory or heart condition, is pregnant, elderly, or is a young child, change your dates or destination. Healthy adults can manage it with N95 masks, an air-purified room and an indoor-weighted itinerary." } },
                                { "@type": "Question", "name": "Do masks help with Chiang Mai smoke?", "acceptedAnswer": { "@type": "Answer", "text": "Only N95, KN95 or FFP2 rated respirators. Surgical and cloth masks do essentially nothing against PM2.5. Bring them with you as local supplies sell out during bad spells." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'AlertTriangle', label: 'Worst Month', value: 'March (AQI 150–250+)' },
                    { icon: 'Clock', label: 'Season Runs', value: 'Mid-Feb → Mid-April' },
                    { icon: 'CheckCircle2', label: 'Clean Air', value: 'May → January' }
                ]
            };

        case "best-time-to-visit-chiang-mai":
            return {
                title: "Best Time to Visit Chiang Mai: Month-by-Month Guide (2026)",
                description: "November to January is Chiang Mai's window — cool, dry and clean-aired. A month-by-month guide including the burning season nobody warns you about, Yi Peng dates and green-season value.",
                heroImage: IMG.watPhraSingh,
                sections: [
                    {
                        title: "The Short Answer: November to January",
                        icon: "Star",
                        content: "Chiang Mai has a narrower ideal window than most of Thailand, and the reason is not rainfall — it's smoke.\n\n**November through January is the season.** Daytime temperatures sit at a genuinely pleasant 26–30°C, evenings drop to 14–18°C (bring a jacket — this surprises people who packed for tropical Thailand), humidity is low, rain is rare, and crucially **the air is clean**. The mountains are visible, the countryside is still green from the monsoon, and the city is at its best.\n\n**November is the standout month.** The rains have finished, the hills are still lush rather than dry-season brown, temperatures are perfect, and **Yi Peng and Loy Krathong** — the lantern festivals that are Chiang Mai's most famous event — fall on **24–26 November 2026**. If you can only come once, come then.\n\n**The window closes in February.** From mid-February to mid-April, northern Thailand's [burning season](/thailand/chiang-mai/chiang-mai-burning-season-guide) fills the valley with agricultural and forest-fire smoke. In March 2026 Chiang Mai was repeatedly the most polluted city in the world. This is the single most important fact in planning a Chiang Mai trip, and most guides mention it in passing if at all.\n\nSo the real planning rule for Chiang Mai is: **November–January is excellent, May–October is underrated, and mid-February to mid-April requires a deliberate decision.**",
                        tourCard: CARD.oldCity,
                    },
                    {
                        title: "Month by Month",
                        icon: "Clock",
                        content: "**November** — The best month. Cool, dry, green, clean air, and the lantern festivals. Book accommodation early for the Yi Peng dates; the old city fills up months ahead.\n\n**December** — Excellent weather and peak tourist season. Nights get genuinely cold (down to 12–14°C in the city, near freezing on Doi Inthanon's summit — Thais drive up specifically to experience frost). Christmas and New Year bring the year's highest prices.\n\n**January** — Cool, dry, clear. Crowds thin after the first week. Arguably the best value of the high season.\n\n**February** — A month of two halves. The first two weeks are usually fine. From mid-month the haze typically begins. Treat late February as a gamble.\n\n**March** — The worst month. Peak burning season, minimal visibility, AQI routinely 150–250. Avoid unless you have a specific reason and no respiratory vulnerability.\n\n**April** — Hot (up to 38–40°C) and smoky in the first half. **Songkran (13–15 April)** is Chiang Mai's biggest party and the best water festival in Thailand — the old city moat becomes an ammunition supply and the whole city fights for three days. The pre-monsoon rains usually clear the air around the same time, but the timing is a gamble.\n\n**May–June** — The monsoon begins. Afternoon storms, clean air, green hills, prices dropping. Genuinely pleasant.\n\n**July–August** — Proper green season. Rain comes in intense bursts, usually late afternoon, rarely all day. The countryside is at its most beautiful and the rice terraces are brilliant green.\n\n**September–October** — The wettest period and the quietest. Best hotel rates of the year, waterfalls at full volume, and almost no crowds. October is the transition month and can be superb.",
                    },
                    {
                        title: "Festivals Worth Planning Around",
                        icon: "Ticket",
                        content: "Chiang Mai's festival calendar is a genuine reason to pick specific dates.\n\n**Yi Peng & Loy Krathong — 24–26 November 2026.** Chiang Mai's signature event and one of the most photographed festivals on Earth. Yi Peng is the Lanna sky-lantern festival; Loy Krathong is the nationwide floating of candlelit baskets on the water. They coincide here, which is why Chiang Mai in late November is unlike anywhere else. It is also more complicated than Instagram suggests — [read our honest Yi Peng guide](/thailand/chiang-mai/yi-peng-lantern-festival-chiang-mai) before booking, particularly regarding which mass lantern releases are ticketed events versus free public ones.\n\n**Songkran — 13–15 April.** Thai New Year. Chiang Mai's is widely considered the best in the country: the moat provides an endless water supply, and the old city becomes a three-day, city-wide water fight. There are also quiet, genuinely moving traditional elements — Buddha images processed through the streets, water poured over the hands of elders. Book accommodation months ahead.\n\n**Flower Festival — first weekend of February.** Floats covered in chrysanthemums and Damask roses parade through the city. A last hurrah before the haze.\n\n**Inthakin (City Pillar) Festival — May/June.** A six-day Lanna ritual at Wat Chedi Luang honouring the city's founding pillar, largely unknown to tourists and one of the most authentic things you can witness in Chiang Mai.\n\n**Chiang Mai Sunday Walking Street** — not a festival, but weekly and unmissable. Ratchadamnoen Road closes to traffic every Sunday afternoon and evening for the best craft and street-food market in northern Thailand.",
                        tourCard: CARD.khantoke,
                    },
                    {
                        title: "Prices, Crowds and Booking Windows",
                        icon: "Wallet",
                        content: "Chiang Mai is significantly cheaper than Bangkok or the islands, and the seasonal swing is milder than Phuket's — but it exists.\n\n**Peak (mid-December to early January, plus Yi Peng and Songkran weeks)** — Hotel rates 50–100% above baseline, old-city guesthouses sold out weeks ahead, and boutique properties in Nimman booked months out. For Yi Peng and Songkran specifically, book accommodation **2–3 months ahead**.\n\n**High (November, mid-January to mid-February)** — Comfortably busy, good availability, moderate pricing. The sweet spot.\n\n**Low (March–April, and again June–October)** — Chiang Mai has an unusual double low season: one caused by smoke, one by rain. Rates fall 30–50%. The green-season low is a genuine bargain; the burning-season low is cheap for a reason.\n\n**What things cost**: a good guesthouse ฿600–1,200/night; a boutique hotel ฿2,000–4,000; khao soi from a local shop ฿50–60; a full day tour $15–45; a scooter ฿200–250/day; a Grab across town ฿60–100. A comfortable mid-range day runs **$25–35 per person** including a paid activity — noticeably less than Bangkok.\n\n**Booking tours**: 2–3 days ahead is usually sufficient outside peak weeks. Cooking classes and small-group experiences fill first. For Yi Peng week, ticketed lantern events sell out **months** in advance.\n\n**One practical note**: Chiang Mai's low season is when many small operators, cafés and restaurants take their own holidays, particularly in September. Check that specific places are open rather than assuming.",
                    },
                    {
                        title: "How Long to Stay — and What Each Length Buys",
                        icon: "Map",
                        content: "**Two days** — Enough for the old city temples, a cooking class and one evening market. You'll leave feeling you saw a nice town and missed the point.\n\n**Three days** — The practical minimum: old city and [Doi Suthep](/thailand/chiang-mai/doi-suthep-chiang-mai), an [elephant sanctuary](/thailand/chiang-mai/chiang-mai-elephant-sanctuary-guide) or [Doi Inthanon](/thailand/chiang-mai/doi-inthanon-national-park-full-day-tour) day, and proper time to eat. See our [3-day Chiang Mai itinerary](/thailand/chiang-mai/chiang-mai-3-day-itinerary).\n\n**Five days** — Now it opens up. Add a Chiang Rai day trip for the [White Temple](/thailand/chiang-mai/wat-rong-khun-white-temple-spiritual-tour), a day in the Mae Kampong hills, a Muay Thai session, and unhurried café and craft time in Nimman and Wua Lai.\n\n**A week or more** — Chiang Mai rewards slowness more than almost anywhere in Thailand, which is precisely why it became the world's most established digital-nomad city. Add Pai (a winding 3-hour drive north, 762 curves — take motion sickness tablets seriously), the Mae Hong Son loop, or extended trekking in the hill-tribe country.\n\n**Combining with the rest of Thailand**: the standard and still-correct route is **Bangkok → Chiang Mai → the islands**. Fly Bangkok–Chiang Mai (70 minutes, often under $40) or take the overnight sleeper train, which is a genuinely lovely experience in a second-class air-conditioned berth. From Chiang Mai, fly directly to [Phuket](/thailand/phuket/best-time-to-visit-phuket) or Krabi rather than backtracking through Bangkok.\n\nIf your Thailand trip falls in **February–April**, weight it heavily toward the south and give Chiang Mai a short, indoor-focused visit — or save it for the next trip.",
                        tourCard: CARD.whiteTemple,
                    }
                ],
                faqs: [
                    { q: "What is the best month to visit Chiang Mai?", a: "**November** — cool (26–30°C), dry, clean air, green countryside from the recent monsoon, and the Yi Peng and Loy Krathong lantern festivals (24–26 November 2026). December and January are nearly as good, with colder nights and higher prices." },
                    { q: "What months should I avoid in Chiang Mai?", a: "**Mid-February through mid-April**, because of [burning season](/thailand/chiang-mai/chiang-mai-burning-season-guide). March is the worst — in 2026 Chiang Mai was repeatedly ranked the most polluted city in the world. Mountain views vanish and air quality becomes a genuine health concern for sensitive groups." },
                    { q: "Is the rainy season a bad time to visit Chiang Mai?", a: "No — green season (May–October) is underrated. Rain typically arrives in intense late-afternoon bursts rather than lasting all day, the air is clean, the hills are spectacularly green, waterfalls run hard, and hotel rates drop 30–50%. September is wettest and quietest." },
                    { q: "When is the Chiang Mai lantern festival in 2026?", a: "**24–26 November 2026**, per the Tourism Authority of Thailand's official schedule. Yi Peng (sky lanterns) and Loy Krathong (floating water lanterns) coincide in Chiang Mai. Book accommodation 2–3 months ahead — the old city sells out." },
                    { q: "How cold does Chiang Mai get?", a: "Colder than most visitors expect. December and January nights drop to **12–18°C in the city**, and the summit of Doi Inthanon can approach freezing — Thais drive up specifically to see frost. Pack a jacket for evenings between November and February." },
                    { q: "How many days do you need in Chiang Mai?", a: "**Three days** is the practical minimum for the old city, Doi Suthep and one day trip. **Five days** lets you add Chiang Rai, the hill villages and proper café and craft time. Chiang Mai rewards a slow pace more than anywhere else in Thailand." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "What is the best month to visit Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "November — cool (26–30°C), dry, clean air, green countryside, and the Yi Peng and Loy Krathong lantern festivals (24–26 November 2026). December and January are nearly as good with colder nights and higher prices." } },
                                { "@type": "Question", "name": "What months should I avoid in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Mid-February through mid-April, because of burning season. March is worst — in 2026 Chiang Mai was repeatedly ranked the most polluted city in the world." } },
                                { "@type": "Question", "name": "When is the Chiang Mai lantern festival in 2026?", "acceptedAnswer": { "@type": "Answer", "text": "24–26 November 2026 per the Tourism Authority of Thailand's official schedule. Yi Peng (sky lanterns) and Loy Krathong (floating lanterns) coincide in Chiang Mai. Book accommodation 2–3 months ahead." } },
                                { "@type": "Question", "name": "How many days do you need in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Three days is the practical minimum for the old city, Doi Suthep and one day trip. Five days lets you add Chiang Rai, the hill villages and proper café and craft time." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'Best Months', value: 'November – January' },
                    { icon: 'AlertTriangle', label: 'Avoid', value: 'Mid-Feb – Mid-April (smoke)' },
                    { icon: 'Ticket', label: 'Yi Peng 2026', value: '24–26 November' }
                ]
            };

        case "yi-peng-lantern-festival-chiang-mai":
            return {
                title: "Yi Peng Lantern Festival Chiang Mai 2026: The Honest Guide (Dates, Tickets & What It's Really Like)",
                description: "Yi Peng and Loy Krathong fall 24–26 November 2026. Which mass lantern releases are ticketed, which are free, where the Instagram photos actually come from, and the rules and ethics nobody mentions.",
                heroImage: IMG.lannaDance,
                sections: [
                    {
                        title: "What Yi Peng Actually Is (and What It Isn't)",
                        icon: "Info",
                        content: "You have seen the photograph: thousands of glowing paper lanterns lifting into a black sky, faces upturned, everything gold. It is one of the most reproduced travel images in the world, and it is the reason a lot of people come to Chiang Mai in November.\n\nHere is what that photograph does not tell you.\n\n**Yi Peng** (*ยี่เป็ง*, \"second month\" in the Lanna calendar) is a **northern Thai — specifically Lanna — Buddhist festival**, distinct from Loy Krathong, the nationwide festival where Thais float candlelit banana-leaf baskets (*krathong*) on rivers and ponds. Yi Peng is the sky-lantern half: releasing a *khom loi* is an act of letting go — of misfortune, of bad karma — and of making merit. The two festivals fall on the same full moon and, in Chiang Mai, are celebrated together. That overlap is unique to the north and is why Chiang Mai is the destination for this.\n\n**In 2026 they fall on 24–26 November**, per the Tourism Authority of Thailand's official schedule for Chiang Mai.\n\n**The thing most visitors don't realise until they arrive**: the famous images of thousands of lanterns rising in perfect unison are almost always taken at **ticketed, organised mass-release events** held outside the city — not at a free public gathering in the old town. If you arrive expecting to wander into that scene for free, you will be disappointed. If you understand the landscape in advance, you can have an extraordinary few days either way.",
                    },
                    {
                        title: "Ticketed Mass Releases vs the Free City Festival",
                        icon: "Ticket",
                        content: "There are essentially two different experiences, and they suit different travellers.\n\n**The ticketed mass releases.** Organised events — held at venues outside Chiang Mai, typically on the nights around the main festival — where several thousand people release lanterns simultaneously on a countdown, usually preceded by Buddhist chanting, dance performances and a meal. These are the source of the iconic imagery.\n\n- *Cost*: from roughly **฿3,000 to over ฿12,000 per person**, depending on the event and seating tier.\n- *Booking*: they sell out **months** in advance. Some sell out by mid-year.\n- *Honest assessment*: they are genuinely spectacular and genuinely commercial. Some are organised with real religious framing; others are essentially photo-op productions. Read recent reviews of the specific event, not the festival generally.\n- *Caution*: multiple websites present themselves as \"official\" ticket sellers. Book through an established operator or the venue itself, and be sceptical of unfamiliar sites taking bank transfers.\n\n**The free city festival.** Chiang Mai itself does not go quiet during Yi Peng — far from it. Over the festival nights the old city fills with parades, decorated temples, krathong floating along the Ping River and the moat, food stalls, competitions and fireworks. Temples like **Wat Phan Tao** and **Wat Chedi Luang** are lit with hundreds of candles and lanterns and are, for many visitors, more moving than any ticketed event.\n\n- *Cost*: free.\n- *What you get*: atmosphere, authenticity, chaos, and a scattering of lanterns rather than a synchronised wall of them.\n- *Where*: Tha Phae Gate, the Nawarat and Iron bridges over the Ping, Ratchadamnoen Road, and the riverside.\n\n**Our honest recommendation**: if the photograph is the point, buy a ticket and book early. If the *festival* is the point, stay in the old city, float a krathong on the river with everyone else, and spend the evening at a candlelit temple. The second experience costs nothing and is the one people tend to describe years later.",
                        tourCard: CARD.khantoke,
                    },
                    {
                        title: "The Rules: Where You Can and Cannot Release a Lantern",
                        icon: "AlertTriangle",
                        content: "This is the part that catches people out, and it matters both legally and practically.\n\n**Lantern releases are restricted within Chiang Mai city limits.** Because Chiang Mai International Airport sits immediately beside the city, uncontrolled sky lanterns are an aviation hazard. Authorities designate **approved zones and specific time windows** for releases, and **airlines cancel or reroute dozens of flights** around the festival every year. Releasing a lantern outside a permitted area or window can carry serious penalties.\n\n**If you are flying in or out around 24–26 November, check your flight status obsessively.** Schedule changes are routine and announced late. Build a buffer day if you can.\n\n**The practical implications:**\n- Do not buy lanterns from a street vendor and release one wherever you happen to be standing. It's the fastest way to a fine.\n- Attend an organised release, or use a designated public zone at the designated time.\n- **Floating a krathong is unrestricted** and is the more traditional act anyway. You can buy one for ฿30–100 from stalls along the river.\n\n**Fire safety, honestly.** Sky lanterns are open flames attached to paper, released into the wind. Every year they land on roofs, in dry fields, and in trees. Locals cover vehicles and some businesses hire fire watches. It's a real risk, not a theoretical one.\n\n**The environmental side.** A released lantern comes down somewhere. The wire-and-bamboo frames end up in fields, waterways and rice paddies, where livestock can ingest them, and clean-up falls to farmers and volunteers. Many krathong are now made from bread or natural banana-leaf-and-flower construction specifically to reduce this — **choose a biodegradable krathong and refuse the styrofoam ones**, which are still sold despite bans. If you release a lantern, choose an organiser that commits to biodegradable materials and does an organised recovery afterwards. Some do; ask.",
                    },
                    {
                        title: "Practical Planning: Booking, Crowds and Where to Be",
                        icon: "Clock",
                        content: "**Book accommodation 2–3 months ahead, minimum.** Yi Peng is the single busiest week of Chiang Mai's year. Old-city guesthouses and riverside hotels go first, and prices roughly double. If you're deciding late, look at Nimman or the Chang Klan area and plan to walk or Grab in.\n\n**Where to base yourself**: inside or immediately around the **old city** puts you in walking distance of the temples, Tha Phae Gate and the parades — worth paying for during this week specifically. **Riverside** (Charoenrat / Wat Ket) is best for krathong floating and the bridge crowds.\n\n**The nightly rhythm** across the festival:\n- *Late afternoon*: temples begin lighting candles and lanterns; the best photography light at Wat Phan Tao is right at dusk.\n- *Evening*: parades along Ratchadamnoen, krathong stalls open along the river, food everywhere.\n- *Peak*: the main krathong floating and fireworks, usually around the bridges over the Ping.\n\n**Crowd management**: Tha Phae Gate and the Nawarat Bridge are extremely dense on the main night. Go early, accept you'll move slowly, and keep valuables secured. Traffic in the old city becomes effectively impassable — walk.\n\n**Photography**: bring a fast lens and expect to shoot at high ISO. Lanterns are dim and moving; a tripod is impractical in the crowd. The candlelit temple interiors, particularly **Wat Phan Tao's** teak hall, are the shots worth prioritising over the sky.\n\n**A word on the rest of your trip.** Late November is also simply the best time to be in Chiang Mai — clean air, cool weather, green hills. Don't build the entire trip around three nights of festival. Give yourself days for [Doi Suthep](/thailand/chiang-mai/doi-suthep-chiang-mai), the [food](/thailand/chiang-mai/khao-soi-chiang-mai-food-guide), and the [old city temples](/thailand/chiang-mai/chiang-mai-3-day-itinerary) — the festival is the peak, not the whole mountain.",
                        tourCard: CARD.oldCity,
                    },
                    {
                        title: "Etiquette and Meaning: How to Take Part Respectfully",
                        icon: "CheckCircle2",
                        content: "Yi Peng and Loy Krathong are living religious observances, not a light show staged for visitors. A small amount of care makes an enormous difference to how you're received.\n\n**Dress for temples.** Shoulders and knees covered at every temple, day or night, both sexes. During the festival you will be in and out of temple grounds constantly — dress accordingly from the start of the evening rather than carrying a scarf you keep forgetting.\n\n**Understand what you're doing.** Floating a krathong is an act of gratitude to Phra Mae Khongkha, the water goddess, and of releasing the year's ill fortune and grievances. Many Thais place a fingernail clipping or strand of hair in the krathong to symbolise letting go of a part of themselves. Some include a coin as an offering. Doing this thoughtfully, rather than treating the krathong as a prop, changes the experience.\n\n**Lantern releases are traditionally accompanied by a wish or prayer**, made while holding the lantern until the hot air fills it. Don't rush it. Don't let go early — a half-inflated lantern is a fire hazard.\n\n**Do not climb on temple structures or Buddha images** for a photograph, and never pose with your back to or above a Buddha image. This is the fastest way to genuinely offend, and it happens every year.\n\n**Monks**: women should not touch or hand objects directly to a monk. Pass items via a layman or place them down.\n\n**Buy from local stalls.** The krathong sellers along the river are usually local families and small vendors for whom this week matters financially. Buying from them rather than a hotel gift shop puts the money where it belongs.\n\n**Finally — put the phone down for one release.** The most common regret people report from Yi Peng is watching the entire thing through a screen. Take your photographs, then stop, and stand in it. That's the part that lasts.",
                    }
                ],
                faqs: [
                    { q: "When is Yi Peng 2026 in Chiang Mai?", a: "**24–26 November 2026**, per the Tourism Authority of Thailand's official Chiang Mai schedule. Yi Peng (sky lanterns) and Loy Krathong (floating water lanterns) coincide, which is unique to northern Thailand and why Chiang Mai is the destination for this festival." },
                    { q: "Is the Yi Peng lantern release free?", a: "The city festival — parades, candlelit temples, krathong floating on the Ping River — is **free**. But the famous mass releases of thousands of synchronised lanterns are **ticketed events held outside the city**, costing roughly ฿3,000–12,000+ per person and selling out months ahead. Those are the source of the iconic photographs." },
                    { q: "Can I release a lantern anywhere in Chiang Mai?", a: "**No.** Releases are restricted within city limits to approved zones and specific time windows, because Chiang Mai's airport sits beside the city and lanterns are an aviation hazard. Dozens of flights are cancelled or rerouted each year. Releasing outside a permitted area can carry serious penalties — floating a krathong, by contrast, is unrestricted." },
                    { q: "Will my flight be affected by the lantern festival?", a: "Possibly. Airlines routinely cancel, delay and reroute flights at Chiang Mai around the festival nights because of sky-lantern risk. If you're flying 24–26 November, monitor your flight status closely and build in a buffer day if your schedule allows." },
                    { q: "How far in advance should I book for Yi Peng?", a: "**Accommodation: 2–3 months minimum** — it's the busiest week of Chiang Mai's year and prices roughly double. **Ticketed lantern events: often 4–6 months**, as the popular ones sell out by mid-year. Be cautious of unfamiliar websites claiming to be official ticket sellers." },
                    { q: "Are sky lanterns bad for the environment?", a: "They have a real impact — frames land in fields and waterways where livestock can ingest the wire, and clean-up falls to farmers and volunteers. If you release one, choose an organiser using biodegradable materials that runs an organised recovery. For krathong, choose banana-leaf or bread versions and refuse styrofoam, which is still sold despite bans." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "When is Yi Peng 2026 in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "24–26 November 2026, per the Tourism Authority of Thailand's official Chiang Mai schedule. Yi Peng (sky lanterns) and Loy Krathong (floating lanterns) coincide, which is unique to northern Thailand." } },
                                { "@type": "Question", "name": "Is the Yi Peng lantern release free?", "acceptedAnswer": { "@type": "Answer", "text": "The city festival — parades, candlelit temples and krathong floating — is free. The famous mass synchronised lantern releases are ticketed events outside the city, roughly ฿3,000–12,000+ per person, selling out months ahead." } },
                                { "@type": "Question", "name": "Can I release a lantern anywhere in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "No. Releases are restricted to approved zones and time windows because Chiang Mai's airport sits beside the city and lanterns are an aviation hazard. Floating a krathong is unrestricted." } },
                                { "@type": "Question", "name": "Will my flight be affected by the lantern festival?", "acceptedAnswer": { "@type": "Answer", "text": "Possibly. Airlines routinely cancel, delay and reroute Chiang Mai flights around the festival nights. Monitor your flight status closely and build in a buffer day." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Ticket', label: 'Dates 2026', value: '24–26 November' },
                    { icon: 'Wallet', label: 'Mass Release', value: '฿3,000–12,000+ (ticketed)' },
                    { icon: 'AlertTriangle', label: 'Releases', value: 'Restricted zones & times only' }
                ]
            };

        case "doi-suthep-chiang-mai":
            return {
                title: "Wat Phra That Doi Suthep: Complete Visitor Guide 2026 (Legend, Steps & Timings)",
                description: "The white elephant legend, the 306-step naga staircase, ฿30 entry, when to go to avoid crowds, and the forest monastery on the way up that most visitors drive straight past.",
                heroImage: IMG.doiSuthep,
                sections: [
                    {
                        title: "The White Elephant That Chose the Spot",
                        icon: "History",
                        content: "**Wat Phra That Doi Suthep** sits at 1,073 metres on the mountain that dominates Chiang Mai's western skyline, and it is the most sacred site in northern Thailand. The story of how it got there is one of the better founding legends in Buddhism, and it is worth knowing before you go, because the whole layout of the temple makes more sense once you do.\n\nIn the late 14th century, a wandering monk named Sumanathera was said to have discovered a bone fragment — believed to be from the shoulder of the Buddha himself. The relic was brought to the Lanna king, and when it was examined it reportedly split in two. One piece was enshrined at a temple in the city. For the second, the king chose a method that left the decision to something other than politics: he **mounted the relic on the back of a sacred white elephant and released it into the jungle**, resolving to build wherever the animal stopped.\n\nThe elephant climbed. It made its way up the slopes of Doi Suthep, and near the summit it **circled three times, trumpeted three times, and lay down** — and died. That was taken as the answer, and construction began on that spot in 1383.\n\nWhat makes this more than a nice story is that it is still *operative*. Doi Suthep is a working pilgrimage site, not a monument. Thai Buddhists come here specifically to make merit; every year there is a mass overnight pilgrimage on foot up the mountain road. If you arrive treating it as a viewpoint with a temple attached, you'll miss what's actually happening around you.",
                        tourCard: CARD.doiSuthep,
                    },
                    {
                        title: "The Naga Staircase and What to Look For",
                        icon: "Map",
                        content: "**The 306 steps.** The traditional approach is a staircase of **306 steps** flanked by two enormous *naga* — the serpent deities of Hindu and Buddhist cosmology — whose scaled green-and-gold bodies run the entire length of the climb, their multi-headed hoods rearing at the bottom. It takes most people **15–20 minutes** at a steady pace, with landings to stop on.\n\nIt is not optional in any spiritual sense — the climb is part of the merit-making — but there is a **funicular/cable car** for around ฿30 each way if mobility, heat or the smoke season makes the stairs impractical. No one will judge you; plenty of Thai visitors take it too.\n\n**At the top**, remove your shoes before stepping onto the upper terrace, and note the dress code is enforced: shoulders and knees covered. Sarongs can be borrowed at the entrance.\n\n**What to actually look at:**\n\n- **The golden chedi.** The central stupa, plated in engraved gold sheet, houses the relic. It rises from a square terrace and is the reason everyone is here. Thais circumambulate it **three times clockwise**, carrying lotus buds, incense and a candle — join in if you'd like, keeping the chedi on your right.\n- **The emerald Buddha replica** and the many secondary images around the cloister, each with distinct mudras and periods.\n- **The murals** lining the inner terrace walls, telling the Buddha's life and the temple's founding — including the elephant.\n- **The white elephant shrine** commemorating the animal that chose the site.\n- **The viewing terrace**, which on a clear day gives you the whole Chiang Mai valley laid out below with the airport runway visible dead ahead. On a March burning-season day, it gives you grey — one more reason to check the [air quality guide](/thailand/chiang-mai/chiang-mai-burning-season-guide) before planning around views.\n- **The bells.** A long row of them along the terrace; ringing them as you pass is traditional and is meant to bring good fortune.",
                    },
                    {
                        title: "Practical Details: Fees, Hours and Getting There",
                        icon: "Ticket",
                        content: "**Entry fee**: **฿30 for foreign visitors** (Thai nationals free). If you drive up, expect a separate **vehicle/parking charge of around ฿50**. The cable car is roughly **฿30** each way. By any measure, this is one of the great value attractions in Thailand.\n\n**Opening hours**: roughly **6:00 AM to 8:00 PM** daily. The temple is open considerably earlier and later than most visitors realise, which is the key to a good visit.\n\n**Getting there** — Doi Suthep is about **15 km from the old city**, up a winding mountain road:\n\n- **Red songthaew (rot daeng)** — the shared red trucks that are Chiang Mai's public transport. From Chang Phuak Gate or the zoo area, expect around **฿100–200 per person** each way, usually departing when reasonably full. The standard, most local option.\n- **Grab / private car** — roughly ฿400–600 each way. Simplest if you're short on time or travelling as a group.\n- **Scooter** — the road is well surfaced but genuinely winding with real drop-offs, and it's a common place for inexperienced riders to come off. Only ride it if you're confident.\n- **Guided tour** — the practical advantage isn't the transport, it's that a guide explains what you're looking at and can add [Wat Pha Lat](/thailand/chiang-mai/huai-kaeo-waterfall-guided-tour) on the way up, which is the stop most independent visitors skip.\n\n**How long to allow**: 1.5–2 hours at the temple itself, 3–4 hours door to door from the old city, or a half day if combined with Wat Pha Lat and the viewpoints.",
                    },
                    {
                        title: "Timing It Right: Beating the Crowds",
                        icon: "Clock",
                        content: "Doi Suthep gets very busy, and the difference between a serene visit and a crowded one is entirely about when you arrive.\n\n**Best: 6:00–8:00 AM.** The temple opens at dawn and almost nobody comes. You get monks going about actual morning routines, mist in the valley below, cool air for the staircase, and the gold catching early light. This is a genuinely different experience from the mid-day version and costs nothing extra beyond an early alarm.\n\n**Also good: after 5:00 PM.** Tour groups have gone, the light turns warm on the chedi, and on clear evenings the valley lights come on below. The temple stays open to around 8:00 PM.\n\n**Avoid: 10:00 AM – 3:00 PM.** Every tour bus in Chiang Mai converges in this window. The terrace around the chedi becomes genuinely congested and the heat on the staircase is unpleasant.\n\n**Avoid entirely if possible: weekends and Thai public holidays**, when domestic pilgrimage traffic adds to tourist numbers.\n\n**Don't skip Wat Pha Lat.** Roughly halfway up the mountain, hidden in forest just off the road, is **Wat Pha Lat** — a small, moss-covered forest monastery beside a stream, with weathered stone carvings and almost no crowds. It was a resting point for pilgrims walking up to Doi Suthep. You can reach it via the **Monk's Trail**, a well-marked 45-minute jungle path from the base of the mountain, which is one of the best short walks in Chiang Mai. Many visitors who do both end up preferring Pha Lat. Combining them makes for a far better morning than Doi Suthep alone.\n\n**Beyond the temple**: further up the same road are **Bhubing Palace** (the royal winter residence, gardens open to visitors when the family is not in residence) and Hmong villages. Most half-day tours string these together.",
                        tourCard: CARD.doiSuthep,
                    },
                    {
                        title: "Etiquette, and Whether It's Worth It",
                        icon: "CheckCircle2",
                        content: "**Etiquette that matters here:**\n\n- **Shoulders and knees covered.** Enforced. Sarongs available to borrow at the entrance.\n- **Shoes off** before stepping onto the upper terrace and inside any building. Watch where locals leave theirs.\n- **Never point your feet at a Buddha image** — sit with legs tucked to the side if you sit down.\n- **Never turn your back to a Buddha image for a photo**, and never climb on any structure or statue.\n- **Women should not touch monks** or hand anything directly to them; pass via a layman or set it down.\n- **Lower your head** when passing in front of someone praying.\n- Photography is generally fine; be discreet with people at prayer.\n\n**Is it worth it?** Honestly — yes, with one condition. Doi Suthep is genuinely magnificent and genuinely sacred, and the golden chedi at close range is one of the most striking objects in Thailand. But it is also the single most visited attraction in Chiang Mai, and a mid-day visit in high season can feel like queueing on a terrace. Go at **6:30 AM or after 5:00 PM**, add **Wat Pha Lat**, and you'll understand why it's the north's most important temple. Go at noon in January and you may wonder what the fuss is about.\n\nOne more note on timing: during [burning season](/thailand/chiang-mai/chiang-mai-burning-season-guide) — mid-February to mid-April — the famous valley view frequently isn't there at all. The temple itself remains worth the trip; the panorama may not.\n\nDoi Suthep is the natural anchor for day one of our [3-day Chiang Mai itinerary](/thailand/chiang-mai/chiang-mai-3-day-itinerary).",
                    }
                ],
                faqs: [
                    { q: "How many steps are there at Doi Suthep?", a: "**306 steps**, flanked the whole way by two enormous naga (serpent) balustrades. The climb takes most people **15–20 minutes** at a steady pace. There's also a funicular/cable car for around ฿30 each way if the stairs aren't practical." },
                    { q: "How much does Doi Suthep cost to visit?", a: "**฿30 entry for foreign visitors** (free for Thai nationals), plus around **฿50** for vehicle parking if you drive, and roughly ฿30 each way for the cable car. Red songthaew transport from the old city runs about ฿100–200 per person each way." },
                    { q: "What is the legend of Doi Suthep?", a: "A monk discovered a relic believed to be a shoulder bone of the Buddha. To choose where to enshrine it, the Lanna king mounted the relic on a **sacred white elephant** and released it into the jungle. The elephant climbed Doi Suthep, circled three times, trumpeted three times and lay down — and the temple was built there in 1383." },
                    { q: "What is the best time of day to visit Doi Suthep?", a: "**6:00–8:00 AM.** The temple opens at dawn, tour buses haven't arrived, the air is cool for the staircase and mist sits in the valley below. After **5:00 PM** is the second-best window. Avoid 10 AM–3 PM, when every tour group in Chiang Mai converges." },
                    { q: "How do you get to Doi Suthep from Chiang Mai?", a: "It's about **15 km** up a winding mountain road. Take a **red songthaew** (฿100–200 per person each way) from Chang Phuak Gate or near the zoo, a Grab or private car (฿400–600 each way), or a guided tour. Scooters are possible but the road is genuinely winding — only ride if you're confident." },
                    { q: "Should I visit Wat Pha Lat too?", a: "Yes — it's the stop most visitors skip and many end up preferring. Wat Pha Lat is a small moss-covered forest monastery beside a stream, halfway up the mountain, with almost no crowds. Reach it by road or via the **Monk's Trail**, a 45-minute marked jungle path from the base." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "How many steps are there at Doi Suthep?", "acceptedAnswer": { "@type": "Answer", "text": "306 steps, flanked by two enormous naga serpent balustrades. The climb takes 15–20 minutes. A funicular/cable car is available for around ฿30 each way." } },
                                { "@type": "Question", "name": "How much does Doi Suthep cost to visit?", "acceptedAnswer": { "@type": "Answer", "text": "฿30 entry for foreign visitors (free for Thai nationals), around ฿50 for vehicle parking, and roughly ฿30 each way for the cable car." } },
                                { "@type": "Question", "name": "What is the legend of Doi Suthep?", "acceptedAnswer": { "@type": "Answer", "text": "A relic believed to be the Buddha's shoulder bone was mounted on a sacred white elephant released into the jungle. The elephant climbed Doi Suthep, circled three times, trumpeted three times and lay down — the temple was built there in 1383." } },
                                { "@type": "Question", "name": "What is the best time of day to visit Doi Suthep?", "acceptedAnswer": { "@type": "Answer", "text": "6:00–8:00 AM, when the temple opens at dawn and tour buses haven't arrived. After 5:00 PM is the second-best window. Avoid 10 AM–3 PM." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Ticket', label: 'Entry', value: '฿30 foreigners' },
                    { icon: 'Map', label: 'The Climb', value: '306 naga steps (15–20 min)' },
                    { icon: 'Clock', label: 'Best Time', value: '6–8 AM or after 5 PM' }
                ]
            };

        case "khao-soi-chiang-mai-food-guide":
            return {
                title: "Khao Soi & Northern Thai Food: The Chiang Mai Eating Guide (2026)",
                description: "Khao soi came to Chiang Mai with Yunnanese Muslim caravan traders. What to eat in northern Thailand beyond it — sai ua, nam prik noom, larb khua — where to find it, and how to order.",
                heroImage: IMG.streetFood,
                sections: [
                    {
                        title: "Northern Thai Food Is a Different Cuisine",
                        icon: "Info",
                        content: "If your idea of Thai food is pad thai, green curry and tom yum, Chiang Mai is going to reorganise it. **Lanna cuisine — the food of the north — is a genuinely distinct regional cooking**, and the differences aren't cosmetic.\n\nNorthern Thai food uses **very little coconut milk** and **almost no sugar**, which sets it immediately apart from the central-plains cooking most of the world knows as \"Thai.\" It leans instead on bitter herbs, fresh and dried chillies, fermented soybean (*tua nao*), pork in most of its forms, and **sticky rice rather than jasmine rice** — eaten with the hands, rolled into a ball and used to scoop.\n\nThe reason is geography and history. The Lanna kingdom, founded in 1296 with Chiang Mai as its capital, spent centuries oriented not toward Bangkok but toward **Burma, Yunnan and Laos**. It was under Burmese control for over 200 years. Caravan trade routes ran through the north long before Siamese central authority did. What Chiang Mai eats today is the residue of all of that — a border cuisine, not a provincial version of Bangkok's.\n\nThe practical consequence for a visitor: **the best food in Chiang Mai is not in the restaurants advertising \"authentic Thai food\" in English on the tourist strips.** It's in the market stalls, the single-dish specialist shops, and the places with no English menu at all. This guide is about getting into those.",
                    },
                    {
                        title: "Khao Soi: A Dish That Walked In From Yunnan",
                        icon: "Star",
                        content: "**Khao soi** is the north's signature dish and, since TasteAtlas named it the world's best soup in 2022, one of the most sought-out bowls in Asia. What's in the bowl is a rich, mildly spiced coconut curry broth over soft egg noodles, topped with a nest of the same noodles deep-fried crisp, served with chicken or beef — usually a whole chicken leg — and a side plate of **pickled mustard greens, sliced shallots, lime and roasted chilli paste**.\n\nIts history is more interesting than its recipe. Khao soi did not originate in Thailand. It arrived with the **Chin Haw — Yunnanese Chinese Muslim traders** (also called Hui) who ran caravan routes down through Burma and Laos into northern Thailand in the 19th century, when much of the region was under Burmese influence. **In 1877, King Rama V formally granted them permission to settle in Chiang Mai and Lampang**, and their food settled with them.\n\nAlong the way through Burma the dish absorbed strong Burmese characteristics — particularly from ***ohn no khao swè***, the Burmese coconut-milk noodle soup that is khao soi's clear relative. The name itself likely comes from a term meaning \"cut rice,\" referring to how the noodle sheets were originally cut by hand.\n\nThis is why khao soi tastes like nowhere else in Thailand: it is a Chinese Muslim dish that travelled through Burma and settled in a Lanna kitchen.\n\n**How to eat it properly**: squeeze in the lime, add the pickled greens (they cut the richness — they are not garnish), stir a little chilli paste in to taste, and break the crisp noodles into the broth as you go so they stay crunchy rather than turning to mush all at once. Expect to pay **฿50–70** at a local shop and up to ฿150 in a tourist-facing restaurant for a worse bowl.\n\n**Where**: the cluster of long-running khao soi shops around the **Ban Haw Mosque** in the Chang Khlan area is the historic heart of it — the Chin Haw community's own neighbourhood, which is exactly the point.",
                        tourCard: CARD.nightFood,
                    },
                    {
                        title: "Beyond Khao Soi: What Else to Order",
                        icon: "CheckCircle2",
                        content: "Ordering khao soi and stopping is the most common visitor mistake. The northern repertoire is deep:\n\n**Sai ua** — Northern Thai herb sausage, and possibly the single best thing in the region. Coarse pork packed with lemongrass, galangal, kaffir lime leaf, turmeric and chilli, then grilled over charcoal. Sold by weight at every market. Buy it hot.\n\n**Nam prik noom** — A smoky dip of roasted green chillies, garlic and shallots, pounded to a rough paste, eaten with sticky rice, steamed vegetables, crispy pork rind (*khaep mu*) and boiled eggs. The most northern thing on any table.\n\n**Nam prik ong** — The milder sibling: pork and tomato simmered into a red relish. Where to start if chilli heat is a problem.\n\n**Gaeng hang lay** — A rich, slow-cooked pork belly curry with ginger, tamarind and pickled garlic, and no coconut milk. **Directly Burmese in origin** — the name derives from Burmese. Deep, sour-sweet, unlike any curry further south.\n\n**Larb khua (larb muang)** — Northern larb is not the sharp lime-and-mint salad of Isaan. It's darker, drier and made with a complex roasted spice blend, often cooked rather than raw. Ask for it cooked (*khua*) unless you know what you're ordering — the raw blood version, *larb dip*, is traditional and not for casual experimentation.\n\n**Khanom jeen nam ngiao** — Fermented rice noodles in a tomato-and-pork-blood broth with dried flower buds, a Shan/Tai Yai dish and a favourite northern breakfast.\n\n**Sticky rice (khao niao)** — The staple. Served in a woven basket; take a small amount, roll it into a ball in your fingers, dent it, and use it to scoop. Never eat northern dips with a spoon if there's sticky rice on the table.\n\n**Khao kan jin** — Rice steamed in banana leaf with pork and blood, another Shan dish, and one you'll almost never see on an English menu.",
                    },
                    {
                        title: "Where to Eat: Markets, Shops and the Sunday Street",
                        icon: "Map",
                        content: "**The markets are the main event.**\n\n**Warorot Market (Kad Luang)** — The city's great old commercial market, on the river side of the old city. Ground floor for sai ua, nam prik, crispy pork and northern sweets; upstairs for textiles. Morning is best. This is where Chiang Mai actually shops.\n\n**Chang Phuak Gate night market** — A compact strip of stalls just north of the old city and one of the best evening eating spots, home to the famous stewed-pork-leg stall (*khao kha mu*) that draws a queue every night.\n\n**Sunday Walking Street (Tha Phae / Ratchadamnoen)** — Every Sunday from mid-afternoon, the main old-city road closes to traffic. It is the best craft market in the north, but the food is the reason to prioritise it: temple courtyards along the route open as improvised food halls with communal seating, which is the most enjoyable way to graze through northern dishes.\n\n**Saturday Walking Street (Wua Lai)** — The silversmiths' quarter, quieter and more local than Sunday's.\n\n**Somphet Market** — Small, central, good for fruit, curries and takeaway northern dishes.\n\n**Single-dish specialists.** The northern Thai eating pattern is to go to a shop that makes one thing well — khao soi, or khao kha mu, or nam ngiao — rather than a restaurant with a long menu. Look for a narrow shopfront with one dish written on the sign, a queue of locals, and a pot that's clearly been going all day. That's the model to follow.\n\n**A word on \"Michelin\" and viral shops**: Chiang Mai has several stalls with Bib Gourmand listings and a few made famous by television. They're usually genuinely good and now come with queues. The shop two doors down is often nearly as good with no wait.",
                        tourCard: CARD.cooking,
                    },
                    {
                        title: "Practicalities: Spice, Vegetarians, Budget and Classes",
                        icon: "Wallet",
                        content: "**Ordering and spice.** Northern food runs hot but less relentlessly than southern Thai. Useful phrases: *phet nit noi* (a little spicy), *mai phet* (not spicy), *mai sai phrik* (no chilli), *jay* (vegan/Buddhist vegetarian), *aroi* (delicious — worth saying, and always well received). Sticky rice cools chilli heat better than water.\n\n**Vegetarians and vegans.** Northern Thai cooking is pork-heavy and uses fermented fish and shrimp paste widely, so it's harder than Bangkok — but Chiang Mai has an unusually strong vegetarian and vegan restaurant scene, partly thanks to decades of long-stay foreign residents. Look for the **yellow *jay* flags with red Chinese characters** for strictly vegan food. Nam prik ong and nam prik noom can often be made without shrimp paste if you ask specifically.\n\n**Budget**: this is one of the cheapest good-eating cities in Asia. A market meal runs **฿40–70**; a khao soi ฿50–70; a full sit-down northern meal for two with several dishes ฿300–500; a nice restaurant in Nimman ฿400–800 per head. You have to try quite hard to spend a lot.\n\n**Food safety**: Chiang Mai's markets are well-run and turnover is high. Standard rules apply — busy stalls, food cooked or assembled fresh. The one category to think about is dishes containing **raw pork or raw blood** (*larb dip*, some nam ngiao preparations). These are traditional and locals eat them; if you're not confident, order the cooked versions.\n\n**Cooking classes are the best value activity in the city.** Chiang Mai is arguably the best place in Thailand to learn Thai cooking, and a good class starts in a wet market learning to distinguish galangal from ginger and grades of shrimp paste — the part that actually teaches you something. Most run 3–4 hours, cost $35–65, include a market tour and several dishes you cook and eat, and run rain or shine, which makes them ideal insurance during [burning season](/thailand/chiang-mai/chiang-mai-burning-season-guide) or the green-season rains.\n\nFor an evening version, a [night food trail through the old city](/thailand/chiang-mai/wat-lok-moli-food-tour) between lit-up temples covers the dishes you'd struggle to order alone.",
                    }
                ],
                faqs: [
                    { q: "What is khao soi and where did it come from?", a: "A northern Thai coconut curry noodle soup with soft egg noodles, crisp fried noodles on top, chicken or beef, pickled mustard greens and lime. It arrived with **Chin Haw (Yunnanese Chinese Muslim) caravan traders** via Burma and Laos in the 19th century — King Rama V granted them permission to settle in Chiang Mai in 1877 — and it absorbed Burmese influence, notably from *ohn no khao swè*, on the way." },
                    { q: "How much should khao soi cost in Chiang Mai?", a: "**฿50–70** at a local single-dish shop, which is where the best bowls are. Tourist-facing restaurants charge up to ฿150 for a worse version. The historic cluster of khao soi shops around the Ban Haw Mosque in Chang Khlan is the community the dish came from." },
                    { q: "What should I eat in Chiang Mai besides khao soi?", a: "**Sai ua** (grilled northern herb sausage), **nam prik noom** (roasted green chilli dip with sticky rice and crispy pork rind), **gaeng hang lay** (Burmese-origin pork belly curry), **larb khua** (northern roasted-spice larb) and **khanom jeen nam ngiao**. Northern food uses little coconut milk or sugar and is eaten with sticky rice." },
                    { q: "How is northern Thai food different from regular Thai food?", a: "It's a distinct regional cuisine shaped by Burma, Yunnan and Laos rather than Bangkok. It uses **very little coconut milk and almost no sugar**, leans on bitter herbs, fermented soybean and pork, and is eaten with **sticky rice by hand** rather than jasmine rice with a spoon." },
                    { q: "Where is the best food market in Chiang Mai?", a: "**Warorot Market (Kad Luang)** in the morning for sai ua, nam prik and northern sweets — it's where locals actually shop. For evenings, the **Chang Phuak Gate** stalls, and on Sundays the **Walking Street** on Ratchadamnoen, where temple courtyards become food halls with communal seating." },
                    { q: "Is it hard to be vegetarian in Chiang Mai?", a: "Harder than Bangkok, since northern cooking is pork-heavy and uses fermented fish and shrimp paste widely — but Chiang Mai has an unusually good vegetarian and vegan restaurant scene thanks to its long-stay foreign community. Look for **yellow *jay* flags with red Chinese characters** for strictly vegan food." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "What is khao soi and where did it come from?", "acceptedAnswer": { "@type": "Answer", "text": "A northern Thai coconut curry noodle soup with soft and crisp egg noodles, chicken or beef, pickled mustard greens and lime. It arrived with Chin Haw (Yunnanese Chinese Muslim) caravan traders via Burma and Laos in the 19th century, absorbing Burmese influence from ohn no khao swè." } },
                                { "@type": "Question", "name": "How much should khao soi cost in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "฿50–70 at a local single-dish shop. Tourist restaurants charge up to ฿150 for a worse version. The historic khao soi cluster is around the Ban Haw Mosque in Chang Khlan." } },
                                { "@type": "Question", "name": "How is northern Thai food different from regular Thai food?", "acceptedAnswer": { "@type": "Answer", "text": "It's a distinct regional cuisine shaped by Burma, Yunnan and Laos. It uses very little coconut milk and almost no sugar, leans on bitter herbs, fermented soybean and pork, and is eaten with sticky rice by hand." } },
                                { "@type": "Question", "name": "Where is the best food market in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Warorot Market (Kad Luang) in the morning for sai ua, nam prik and northern sweets. For evenings, the Chang Phuak Gate stalls, and on Sundays the Walking Street on Ratchadamnoen." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'Signature Dish', value: 'Khao Soi (฿50–70)' },
                    { icon: 'History', label: 'Origin', value: 'Yunnanese Muslim traders via Burma' },
                    { icon: 'Map', label: 'Best Market', value: 'Warorot (Kad Luang), mornings' }
                ]
            };

        case "chiang-mai-elephant-sanctuary-guide":
            return {
                title: "Chiang Mai Elephant Sanctuaries: How the Industry Actually Works (2026)",
                description: "Chiang Mai is the centre of Thailand's elephant tourism. The 1989 logging ban, the 2020 collapse, why dozens of camps share similar names, and how to read a sanctuary's economics before you book.",
                heroImage: IMG.elephants,
                sections: [
                    {
                        title: "Why Chiang Mai Is the Centre of All of This",
                        icon: "History",
                        content: "More captive elephants live in and around Chiang Mai than anywhere else in Thailand, and understanding why explains almost everything about the industry you're about to book into.\n\n**On 10 January 1989, Thailand banned commercial logging.** The decision followed catastrophic deforestation and a landslide disaster the previous year, and it was the right call environmentally. But it instantly made **thousands of working elephants — and their mahouts — unemployed**, most of them concentrated in the northern forests where the logging industry had operated.\n\nAn adult elephant eats **150–200 kg of vegetation a day** and needs a mahout who has often worked with that specific animal for decades. Overnight, an entire skilled workforce and their animals had no income and no legal work. Some ended up begging on city streets in Bangkok. Many moved into the only industry that could absorb them: tourism. The riding camps and shows that dominated the 1990s and 2000s were built directly out of that displacement.\n\nSo when people ask why Thailand doesn't simply release these elephants — the honest answer is that there is nowhere to release them to. Thailand's wild habitat cannot absorb several thousand more elephants, most were born in captivity and lack the learned behaviour to survive, and under Thai law captive elephants are **privately owned property**, registered like livestock. Their welfare depends on whether their owner can afford to keep them well.\n\nThis is a harder problem than \"ride or don't ride,\" and Chiang Mai is where you see it most clearly. Our [Phuket sanctuary guide](/thailand/phuket/phuket-elephant-sanctuary-guide) covers the practical checklist for spotting a bad venue anywhere in Thailand. This page is about the specific situation in the north — and how to read what's actually in front of you.",
                        tourCard: CARD.elephants,
                    },
                    {
                        title: "What 2020 Revealed",
                        icon: "AlertTriangle",
                        content: "The pandemic did something no campaign had managed: it exposed the industry's underlying economics in public.\n\nWhen international tourism stopped in early 2020, elephant camps across northern Thailand lost effectively all revenue overnight — while their feeding costs stayed exactly the same. Reports emerged of camps unable to feed their animals, of elephants being **walked hundreds of kilometres back to their mahouts' home villages** because there was no food where they were, and of owners under pressure to return animals to illegal logging over the Myanmar border, or to chain them for lack of anywhere to put them.\n\nDonation appeals kept many afloat. Some camps closed permanently. Some elephants changed hands.\n\nThe uncomfortable lesson, which welfare organisations themselves acknowledge, is that **tourist money is currently what feeds most of these animals**. A boycott of elephant tourism as a whole doesn't return elephants to the wild; it removes the income that keeps them fed, in a country where they are legally private property.\n\nWhich means the question worth asking isn't *whether* to visit, but **whether the specific venue you're booking spends its revenue on the elephants or extracts revenue from them**. Those look different, and the differences are visible if you know what to look at.\n\nOne genuinely positive shift since 2020: the collapse pushed a number of camps to convert from riding-and-show models to observation-based ones, partly because Western booking platforms increasingly refuse to list riding. That pressure works. It's worth being part of it.",
                    },
                    {
                        title: "The Naming Problem — and How to Cut Through It",
                        icon: "Info",
                        content: "Here is something specific to Chiang Mai that trips up a huge number of visitors.\n\nOne genuinely pioneering sanctuary in the Mae Taeng valley built an international reputation for no-riding, rescue-based elephant care. Its success created a naming gold rush. Today there are **dozens of camps around Chiang Mai using near-identical names** — variations on \"Elephant Nature,\" \"Elephant Jungle,\" \"Elephant Sanctuary,\" \"Elephant Retirement,\" \"Elephant Freedom,\" often with a number or a location appended — and they range from genuinely excellent to riding camps that changed their signage.\n\n**\"Sanctuary\" has no legal meaning in Thailand.** No certification body controls it. A venue can offer rides in the morning and call itself a sanctuary in its marketing, and nothing prevents that.\n\nSo the name tells you nothing. These do:\n\n**Ratio of elephants to daily visitors.** Ask directly: how many elephants, how many guests per day? If each elephant meets more than three or four groups daily, it's a throughput operation regardless of what activities are offered.\n\n**What happens the other twenty hours.** Ask what the elephants do when no tourists are present. A good answer involves forage in open areas. A vague answer usually means chains.\n\n**The herd composition.** Genuine rescue operations have odd, uncommercial herds — old animals, injured animals, blind ones, animals that don't interact well. A camp where every elephant is young, healthy and photogenic is a camp that **selected** for tourism, which raises the question of where the unphotogenic ones went, and whether the young ones were bred.\n\n**Whether they breed.** A sanctuary rescues; it does not manufacture more captive elephants. Ask.\n\n**Whether they'll talk about money.** Good operations will tell you what it costs to feed an elephant per month and how your ticket contributes. Evasion is informative.\n\n**Bullhooks.** Any metal hook in a mahout's hand or waistband means pain-based control. No exceptions.",
                    },
                    {
                        title: "What a Good Northern Visit Looks Like",
                        icon: "CheckCircle2",
                        content: "The current best-practice standard in Chiang Mai has moved considerably in the last five years, and it is quieter than what the industry sold a decade ago.\n\n**No riding.** Settled. An elephant's spine cannot carry a howdah without damage, and an elephant that accepts a rider has been broken to do so.\n\n**No shows.** No painting, no football, no hula hoops, no trunk massages. These are trained through dominance.\n\n**Increasingly, no bathing either.** This is the live debate in Chiang Mai right now. Mud baths and river washing feel benign and photograph beautifully, but a camp running eight or ten bathing groups a day is putting its elephants in the water repeatedly for the benefit of humans. Several of the better northern operations have **dropped bathing entirely** in the last few years and market themselves on that. It's a good signal.\n\n**What you do instead**: prepare food and feed the herd (the one contact activity that the elephants genuinely want), then **walk with them and watch**. Adult elephants spend around sixteen hours a day eating and have complex social lives — matriarchal bonds, calves being minded by aunts, individual friendships and dislikes. A guide who knows the herd as individuals and tells you their histories is the difference between a memorable morning and a photo stop.\n\n**Group sizes** of roughly 6–15, half-day or full-day duration, and mahouts using voice and food rather than hooks.\n\n**Realistic pricing**: a proper half-day visit around Chiang Mai runs about **฿1,000–2,500 ($30–70)** including transfer and a meal; full-day and multi-activity programmes run higher. A [half-day feeding program](/thailand/chiang-mai/pon-elephant-sanctuary-half-day-tour) sits at the accessible end of that range. Be sceptical of very cheap options — feeding an adult elephant costs several hundred dollars a month, and something has to give.\n\n**Manage expectations.** You will not have an elephant to yourself. It may ignore you and eat. That is what a good visit looks like — venues that guarantee constant interaction guarantee it by controlling the animal.",
                        tourCard: CARD.cooking,
                    },
                    {
                        title: "Practical Notes and the Wider Picture",
                        icon: "Map",
                        content: "**Location**: most camps are in the **Mae Taeng valley** (about 60–90 minutes north of Chiang Mai) or the Mae Wang area to the south-west. Factor 2–3 hours of round-trip driving into any half-day booking — the drive is genuinely beautiful, but people underestimate it.\n\n**Timing**: morning slots are cooler and the elephants are more active. Book for early in your trip so you have slack if the weather is bad — the valley roads get rough in heavy green-season rain.\n\n**What to wear**: clothes you'll ruin, closed shoes with grip for muddy ground, a change of clothes and a bag for them. Bring insect repellent, water and sunscreen.\n\n**With children**: most reputable camps set minimum ages (often 4–6) and require an adult at arm's length. Elephants are enormous and unpredictable even when relaxed; take the rules seriously.\n\n**During [burning season](/thailand/chiang-mai/chiang-mai-burning-season-guide)** (mid-February to mid-April), remember that a day out in the valley is a day breathing unfiltered air. Check the AQI before committing.\n\n**Volunteering**: several northern sanctuaries run week-long volunteer programmes. These are legitimate and useful — you'll cut sugarcane and shovel a great deal of dung — but research carefully: some \"volunteer\" programmes are day-tours with a longer price tag.\n\n**A final honest note.** There is no perfect option here. Every captive elephant in Thailand exists because of human decisions taken over decades, and no single booking undoes that. What a visitor can actually do is straightforward: **refuse riding and shows outright, ask the five questions above, pay a fair price rather than the cheapest, and tell the operator why you chose them.** Camps convert when the money moves. In Chiang Mai over the last few years, it visibly has.\n\nPlanning the rest of your time here? See the [3-day Chiang Mai itinerary](/thailand/chiang-mai/chiang-mai-3-day-itinerary) and the [best time to visit](/thailand/chiang-mai/best-time-to-visit-chiang-mai).",
                    }
                ],
                faqs: [
                    { q: "Why are there so many elephants in Chiang Mai?", a: "Thailand **banned commercial logging in January 1989**, instantly making thousands of working elephants and their mahouts unemployed — most of them in the northern forests around Chiang Mai. Tourism was the only industry that could absorb them, which is why the north became the centre of elephant tourism." },
                    { q: "Are Chiang Mai elephant sanctuaries ethical?", a: "Some genuinely are; many aren't. **\"Sanctuary\" has no legal meaning in Thailand** and no body certifies it, so the name tells you nothing. Judge by specifics: no riding, no shows, no bullhooks, no breeding, small groups, and a sensible elephants-to-visitors ratio." },
                    { q: "Why do so many Chiang Mai camps have similar names?", a: "One pioneering no-riding sanctuary in the Mae Taeng valley built a strong international reputation, and dozens of camps adopted near-identical naming — variations on \"Elephant Nature,\" \"Elephant Jungle,\" \"Elephant Sanctuary.\" Quality across them ranges from excellent to riding camps that simply changed their signage. **Verify the operation, not the name.**" },
                    { q: "Should I bathe with elephants in Chiang Mai?", a: "Increasingly the answer is no, and several of the better northern camps have **dropped bathing entirely**. It looks harmless, but a camp running eight or ten bathing groups a day is repeatedly putting elephants in water for human benefit. Feeding and observation are the current best-practice activities." },
                    { q: "How much does a Chiang Mai elephant sanctuary cost?", a: "About **฿1,000–2,500 ($30–70)** for a half-day including transfer and a meal; full-day programmes cost more. Treat very cheap options with suspicion — an adult elephant eats 150–200 kg a day and costs several hundred dollars a month to feed, so the money has to come from somewhere." },
                    { q: "Wouldn't it be better to boycott elephant tourism entirely?", a: "It's more complicated than that. Captive elephants in Thailand are **legally private property** and can't simply be released — there isn't the habitat, and most were captive-born. Tourist revenue is currently what feeds them; the 2020 tourism collapse left camps unable to buy food. The effective lever is choosing venues that spend on the elephants, and telling them that's why you booked." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "Why are there so many elephants in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Thailand banned commercial logging in January 1989, instantly making thousands of working elephants and mahouts unemployed, mostly in the northern forests around Chiang Mai. Tourism was the only industry that could absorb them." } },
                                { "@type": "Question", "name": "Are Chiang Mai elephant sanctuaries ethical?", "acceptedAnswer": { "@type": "Answer", "text": "Some genuinely are; many aren't. The word sanctuary has no legal meaning in Thailand. Judge by specifics: no riding, no shows, no bullhooks, no breeding, small groups and a sensible elephants-to-visitors ratio." } },
                                { "@type": "Question", "name": "Why do so many Chiang Mai camps have similar names?", "acceptedAnswer": { "@type": "Answer", "text": "One pioneering no-riding sanctuary built a strong reputation and dozens of camps adopted near-identical naming. Quality ranges from excellent to riding camps that changed their signage — verify the operation, not the name." } },
                                { "@type": "Question", "name": "How much does a Chiang Mai elephant sanctuary cost?", "acceptedAnswer": { "@type": "Answer", "text": "About ฿1,000–2,500 ($30–70) for a half-day including transfer and a meal. Treat very cheap options with suspicion — an adult elephant eats 150–200 kg a day." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'History', label: 'Root Cause', value: '1989 logging ban' },
                    { icon: 'AlertTriangle', label: 'Never Book', value: 'Riding, shows or bullhooks' },
                    { icon: 'Wallet', label: 'Honest Price', value: '฿1,000–2,500 half day' }
                ]
            };

        case "chiang-mai-3-day-itinerary":
            return {
                title: "The Perfect 3-Day Chiang Mai Itinerary (2026): Temples, Mountains & Markets",
                description: "A field-tested 3-day Chiang Mai itinerary — old city temples and Doi Suthep at dawn, an elephant sanctuary or Doi Inthanon, markets and northern food — with timings, costs and transport.",
                heroImage: IMG.watPhraSingh,
                sections: [
                    {
                        title: "How to Structure Three Days",
                        icon: "Map",
                        content: "Chiang Mai is not a city you tick off. It's the old capital of a 700-year-old kingdom with 300-odd temples inside and around a moated square kilometre, wrapped in mountains and hill-tribe country. Three days is enough to understand it; a week is enough to want to stay.\n\nThis plan works on three principles:\n\n**1. The old city is walkable — everything else isn't.** The moated square is about 1.5 km per side and best explored on foot. Doi Suthep, the elephant valleys and Doi Inthanon are all 45 minutes to 2 hours out. So: one day in, two days out.\n\n**2. Start early, rest at midday.** Chiang Mai's mornings are cool and beautiful, its early afternoons hot and flat. Temples at dawn, indoor or elevated activity at 1 PM, markets in the evening.\n\n**3. Anchor the evenings on food.** Northern Thai eating is a market activity, and the markets are evening things. Every night here should end at one.\n\n**Before you plan dates**: check the [best time to visit](/thailand/chiang-mai/best-time-to-visit-chiang-mai), and take the [burning season warning](/thailand/chiang-mai/chiang-mai-burning-season-guide) seriously — from mid-February to mid-April, every mountain view in this itinerary may simply not be there.\n\n**Where to stay**: inside or just outside the **old city** for first-timers (walkable, atmospheric, best value). **Nimmanhaemin** for cafés, design shops and a younger scene. **Riverside** for quiet and charm.",
                    },
                    {
                        title: "Day 1: Doi Suthep at Dawn, Then the Old City on Foot",
                        icon: "Clock",
                        content: "**6:30 AM — [Wat Phra That Doi Suthep](/thailand/chiang-mai/doi-suthep-chiang-mai).** Go at opening. This is the single highest-leverage decision in the whole itinerary: at 6:30 the temple is quiet, mist sits in the valley, monks are doing actual morning routines, and the staircase is cool. By 10 AM it's a coach park. Climb the **306 naga steps**, walk three times clockwise around the golden chedi, and take the valley view before the day hazes over. Entry ฿30.\n\n**8:30 AM — Wat Pha Lat on the way down.** The forest monastery halfway down the mountain, mossy and stream-side, that most visitors drive past. Almost nobody is there. If you're fit, walk the **Monk's Trail** down instead of driving.\n\n**11:00 AM — Old city temples on foot.** Back inside the moat. The essential three:\n- **Wat Chedi Luang** — the ruined 15th-century chedi, once 80+ metres tall until an earthquake took its top. Still the most imposing structure in the city. It housed the Emerald Buddha for 84 years.\n- **Wat Phra Singh** — the city's most revered temple and the best example of classic Lanna architecture, with the exquisite small Lai Kham chapel.\n- **Wat Phan Tao** — small, all teak, quietly the most beautiful building in the old city.\n\n**1:30 PM — Lunch and heat break.** Khao soi at a local shop (฿50–70), then coffee. Chiang Mai's independent coffee scene is genuinely world class.\n\n**4:00 PM — Monk chat.** Several old-city temples run open \"monk chat\" sessions where novices practise English and will answer questions about monastic life. It's free, unforced, and one of the most memorable hours available in Chiang Mai.\n\n**6:30 PM — Chang Phuak Gate night market** for the famous stewed pork leg, or the Night Bazaar if you want shopping with dinner.",
                        tourCard: CARD.oldCity,
                    },
                    {
                        title: "Day 2: Elephants or the Mountain",
                        icon: "Star",
                        content: "Day 2 is a full-day trip out of the city, and you're choosing between the north's two headline experiences. Both are excellent; pick by temperament.\n\n**Option A — An ethical elephant sanctuary.** Chiang Mai is the centre of elephant tourism in Thailand for reasons rooted in the 1989 logging ban, and a good half or full day in the Mae Taeng or Mae Wang valley — feeding a herd, walking with them, watching them be elephants — is unforgettable. It is also the booking most likely to go wrong, because \"sanctuary\" is an unregulated word here. **Read the [Chiang Mai elephant sanctuary guide](/thailand/chiang-mai/chiang-mai-elephant-sanctuary-guide) before you book anything** — no riding, no shows, and increasingly no bathing. Half-day programmes run about ฿1,000–2,500 including transfer and a meal, plus 2–3 hours of round-trip driving.\n\n**Option B — [Doi Inthanon National Park](/thailand/chiang-mai/doi-inthanon-national-park-full-day-tour).** Thailand's highest point (2,565 m), and far more interesting than \"a tall mountain\" suggests: cloud forest hung with moss and orchids, the twin royal pagodas built for the King and Queen with terraced gardens and enormous views, Wachirathan waterfall, hill-tribe villages and the Pa Bong Piang rice terraces. It's cold at the summit — genuinely cold, near freezing on winter mornings, which is why Thai tourists come. Around 9 hours door to door, from $45.\n\n**Option C, if you have a fourth day** — the [Chiang Rai temple trio](/thailand/chiang-mai/wat-rong-khun-white-temple-spiritual-tour): the White Temple (Wat Rong Khun), the Blue Temple and the Black House. Surreal contemporary religious architecture, about 12 hours round trip. Long day, genuinely worth it.\n\n**Evening**: whatever you did, you'll be back tired. A [Khan Toke dinner with Lanna dance](/thailand/chiang-mai/traditional-khan-toke-restaurant-chiang-mai-experience) — the northern banquet served on a low pedestal tray while classical dancers perform — is the low-effort, high-reward way to end day 2 (฿750ish, about 105 minutes).",
                        tourCard: CARD.inthanon,
                    },
                    {
                        title: "Day 3: Cook, Craft and the Walking Street",
                        icon: "CheckCircle2",
                        content: "**8:30 AM — A Thai cooking class.** If you do one \"activity\" in Chiang Mai, make it this. The good classes start in a **wet market**, where a guide walks you through galangal versus ginger, the three basils, grades of shrimp paste and the chillies that do the damage — which teaches you more about Thai food in forty minutes than a week of eating it does. Then you cook 4–5 dishes, pound a curry paste in a granite mortar, and eat everything. 3–4 hours, $35–65, and it runs rain, shine or smoke.\n\n**1:00 PM — The craft quarters.** Chiang Mai has been a crafts city for centuries and still is, if you go to the right streets:\n- **Wua Lai Road** — the silversmiths' quarter, south of the moat. Look for the silver-clad ubosot at Wat Sri Suphan.\n- **Baan Kang Wat** — a small artists' village west of the old city: ceramics studios, bookbinders, a good café, no hard sell.\n- **Warorot Market (Kad Luang)** — the real local market. Ground floor for sai ua sausage, nam prik and northern sweets; upstairs for textiles.\n\n**4:00 PM — A massage.** Chiang Mai is where many people learn Thai massage, and a competent hour costs ฿250–350. Several parlours are run by women's rehabilitation and vocational programmes and are both excellent and worth supporting.\n\n**6:00 PM — The Walking Street.** If it's **Sunday**, Ratchadamnoen Road closes to traffic for the best craft-and-food market in the north — and the temple courtyards along it become open-air food halls with communal seating, which is the single most enjoyable meal in Chiang Mai. If it's **Saturday**, Wua Lai does a quieter, more local version. Any other night, the **Night Bazaar** or a [night food trail between lit-up temples](/thailand/chiang-mai/wat-lok-moli-food-tour).\n\n**Late** — Chiang Mai isn't a nightlife city, and that's the appeal. A beer at a riverside bar or a jazz spot on Nimman is the correct ending.",
                        tourCard: CARD.cooking,
                    },
                    {
                        title: "Costs, Transport and What to Add With More Time",
                        icon: "Wallet",
                        content: "**What three days costs** (per person, excluding hotel and flights):\n- Two day-tours/activities: **$60–110**\n- Old city temples: ฿20–50 each, most free\n- Food: **$12–25/day** eating locally and well\n- Local transport: ฿300–600 total\n- **Realistic three-day total: $150–250 per person.** Chiang Mai is noticeably cheaper than Bangkok or the islands.\n\n**Getting around**:\n- **Red songthaews (rot daeng)** — shared red trucks, the local system. Flag one, say your destination; ฿30–50 in town, ฿100–200 up to Doi Suthep. If they say a high number, it's because they'll take you alone.\n- **Grab** — reliable and transparent, ฿60–120 across town.\n- **Scooter** — ฿200–250/day and the freedom option, but Chiang Mai traffic is real, helmet checks are routine, and most travel insurance is void without a motorcycle licence.\n- **On foot** — genuinely the best way to do the old city.\n\n**Getting here**: fly from Bangkok (70 minutes, often under $40) or take the **overnight sleeper train** — a second-class air-conditioned berth is one of the nicer travel experiences in Thailand and saves a hotel night.\n\n**With more days, add**: Pai (3 hours north through 762 curves — take the motion sickness warning seriously), the Mae Hong Son loop, Mae Kampong village in the hills, a Muay Thai session or stadium night, Sticky Waterfalls (limestone you can genuinely walk up), or simply more time in cafés, which is what most people who love Chiang Mai actually do.\n\n**Where next**: the standard route is Bangkok → Chiang Mai → the islands. Fly straight from Chiang Mai to [Phuket](/thailand/phuket/phuket-3-day-itinerary) or Krabi rather than backtracking through Bangkok — and note that Chiang Mai's worst months are the Andaman coast's best.",
                    }
                ],
                faqs: [
                    { q: "Is 3 days enough for Chiang Mai?", a: "Three days covers the old city temples, Doi Suthep, one major day trip (elephants or Doi Inthanon) and a cooking class — the essentials, without rushing. Chiang Mai rewards longer stays more than almost anywhere in Thailand, but three days is a genuine visit rather than a stopover." },
                    { q: "What's the best order to see Chiang Mai in 3 days?", a: "**Day 1**: Doi Suthep at 6:30 AM opening, Wat Pha Lat on the way down, then old city temples on foot. **Day 2**: a full-day trip — an ethical elephant sanctuary or Doi Inthanon National Park. **Day 3**: a morning cooking class, the craft quarters and Warorot Market, then the Walking Street or a night food trail." },
                    { q: "How much does 3 days in Chiang Mai cost?", a: "Roughly **$150–250 per person** excluding hotel and flights: two day-tours at $60–110, food at $12–25/day eating locally, and ฿300–600 in local transport. Chiang Mai is meaningfully cheaper than Bangkok or the southern islands." },
                    { q: "Should I do an elephant sanctuary or Doi Inthanon?", a: "**Elephants** if you want the experience most people remember — but read the sanctuary guide first, because \"sanctuary\" is an unregulated word in Thailand. **Doi Inthanon** if you want landscape: cloud forest, the twin royal pagodas, waterfalls and Thailand's highest point. Both are full days." },
                    { q: "Where should I stay in Chiang Mai?", a: "**Inside or just outside the old city** for first-timers — walkable to the main temples, markets and Sunday Walking Street, and the best value. **Nimmanhaemin** for cafés, design shops and a younger crowd. **Riverside** for quiet and charm." },
                    { q: "Do I need a scooter in Chiang Mai?", a: "No. The old city is best walked, red songthaews cover the rest for ฿30–50 a ride, and Grab works well. Scooters (฿200–250/day) give freedom for hill villages, but traffic is real, police checks are routine, and most travel insurance is void without a motorcycle licence." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "Is 3 days enough for Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Three days covers the old city temples, Doi Suthep, one major day trip (elephants or Doi Inthanon) and a cooking class without rushing." } },
                                { "@type": "Question", "name": "What's the best order to see Chiang Mai in 3 days?", "acceptedAnswer": { "@type": "Answer", "text": "Day 1: Doi Suthep at 6:30 AM opening, Wat Pha Lat, then old city temples on foot. Day 2: a full-day trip — elephant sanctuary or Doi Inthanon. Day 3: cooking class, craft quarters and Warorot Market, then the Walking Street." } },
                                { "@type": "Question", "name": "How much does 3 days in Chiang Mai cost?", "acceptedAnswer": { "@type": "Answer", "text": "Roughly $150–250 per person excluding hotel and flights: two day-tours at $60–110, food at $12–25/day, and ฿300–600 in local transport." } },
                                { "@type": "Question", "name": "Where should I stay in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Inside or just outside the old city for first-timers — walkable to temples and markets. Nimmanhaemin for cafés and a younger scene. Riverside for quiet." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Clock', label: 'Ideal Duration', value: '3 Days (5 is better)' },
                    { icon: 'Wallet', label: 'Budget', value: '$150–250 per person' },
                    { icon: 'Star', label: 'Do First', value: 'Doi Suthep at 6:30 AM' }
                ]
            };

        case "best-tours-in-chiang-mai":
            return {
                title: "Best Tours in Chiang Mai — 2026, Honestly Compared",
                seoTitle: "Best Tours in Chiang Mai 2026: Top-Rated Picks by Category",
                description: "The best Chiang Mai tours for 2026 — ethical elephant sanctuaries, cooking classes, Doi Suthep and Doi Inthanon day trips — with real prices and an honest note on how we chose them.",
                heroImage: IMG.elephants,
                sections: [
                    {
                        title: "The Short Answer",
                        content: "Chiang Mai rewards slowing down more than most Thai cities — the best experiences are a **no-riding elephant sanctuary**, a hands-on **cooking class**, and the mountain temple of **Doi Suthep**, ideally done early before the crowds and heat arrive. If you only have one tour slot, the elephant sanctuary is the one most visitors remember longest.\n\nBelow is our honest, by-category breakdown — real tours, real prices, no inflated ratings.",
                        tourCard: CARD.elephants
                    },
                    {
                        title: "Best Cooking Class",
                        content: "Chiang Mai's cooking classes are a cut above Bangkok's — this one starts in a **working wet market** learning to tell galangal from ginger and Thai basil from holy basil, then moves to a working kitchen to cook a full northern Thai meal from scratch. You leave with recipes that work at home, not a diluted tourist version.",
                        tourCard: CARD.cooking
                    },
                    {
                        title: "Best Temple Tour: Doi Suthep",
                        content: "**Doi Suthep**, the gold-spired mountain temple above the city, is Chiang Mai's single most important sight — but the best version of this tour adds **Wat Pha Lat**, a forest monastery on the old pilgrim trail that most visitors never find on their own. Go early: the mountain road gets crowded and hot by mid-morning.",
                        tourCard: CARD.doiSuthep
                    },
                    {
                        title: "Best Old City Walking Tour",
                        content: "Chiang Mai's old city, still ringed by a moat and brick wall, holds over thirty temples inside a one-square-kilometre grid. A **3-hour walking tour** at human pace covers Wat Chedi Luang and Wat Phra Singh with the Lanna-kingdom history that makes the ruins mean something, rather than rushing past them.",
                        tourCard: CARD.oldCity
                    },
                    {
                        title: "Best Day Trip: Doi Inthanon",
                        content: "**Doi Inthanon** is Thailand's highest peak, and the full-day version reaches the twin royal pagodas, cloud forest and waterfalls that the mountain is actually known for — a proper escape from the city heat, roughly 9 hours round trip from the old city.",
                        tourCard: CARD.inthanon
                    },
                    {
                        title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
                        content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against GetYourGuide, Viator or Klook: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Chiang Mai tours](/thailand/chiang-mai)."
                    }
                ],
                faqs: [
                    { q: "What is the best tour in Chiang Mai?", a: "A no-riding, no-bathing elephant sanctuary feeding program is the experience most visitors remember longest. Pair it with a cooking class and a Doi Suthep temple visit for a well-rounded first trip." },
                    { q: "What is the best elephant sanctuary tour?", a: "A half-day no-riding, no-bathing feeding program — you prepare food, observe a real herd, and leave them alone the rest of the day. This is the ethical standard to look for in Chiang Mai specifically." },
                    { q: "What is the best cooking class in Chiang Mai?", a: "One that starts in a working wet market before the kitchen — learning the ingredients first makes the cooking make sense, and you leave with recipes that work at home." },
                    { q: "Is Doi Suthep worth visiting?", a: "Yes — it's Chiang Mai's most important temple. Go early, ideally by 6:30-8 AM, before the mountain road gets crowded and hot. Adding Wat Pha Lat forest monastery turns the trip into a proper half-day rather than a quick stop." },
                    { q: "What is the best day trip from Chiang Mai?", a: "Doi Inthanon National Park, Thailand's highest peak — twin royal pagodas, cloud forest and waterfalls, about 9 hours round trip from the old city." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "What is the best tour in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "A no-riding, no-bathing elephant sanctuary feeding program is the experience most visitors remember longest." } },
                                { "@type": "Question", "name": "What is the best elephant sanctuary tour?", "acceptedAnswer": { "@type": "Answer", "text": "A half-day no-riding, no-bathing feeding program where you prepare food and observe a real herd." } },
                                { "@type": "Question", "name": "Is Doi Suthep worth visiting?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — it's Chiang Mai's most important temple. Go early, before the mountain road gets crowded." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'Top Pick', value: 'No-Riding Elephant Sanctuary' },
                    { icon: 'Utensils', label: 'Best Cooking Class', value: 'Market + Kitchen Combo' },
                    { icon: 'Mountain', label: 'Best Day Trip', value: 'Doi Inthanon' }
                ]
            };

        // GEO trust page (2026-10)
        case "should-i-book-chiang-mai-tour-direct-or-through-app":
            return {
                title: "Should You Book a Chiang Mai Tour Direct or Through an App?",
                seoTitle: "Direct vs. App: How to Actually Book a Chiang Mai Tour",
                description: "Direct-with-the-operator vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Chiang Mai.",
                heroImage: IMG.elephants,
                sections: [
                    {
                        title: "The Real Question Isn't \"Direct or App\"",
                        content: "Plenty of Chiang Mai operators will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nAn elephant sanctuary visit matters more than most tours here, because \"ethical\" claims vary wildly — some sanctuaries still ride and bathe elephants despite the marketing. If nobody will confirm the actual no-riding, no-bathing policy before you pay, it doesn't matter whether you found the booking through an operator's own contact or a polished app — you're booking blind either way.",
                        tourCard: CARD.elephants
                    },
                    {
                        title: "What \"Direct\" Actually Protects You From",
                        content: "Booking direct with a verified local operator removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the operator who actually runs the sanctuary or cooking class. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number handed to you by a guesthouse is also \"direct,\" and has none of the accountability of a platform that vets operators and keeps a payment record you can point to if something goes wrong.",
                    },
                    {
                        title: "What to Actually Check Before You Book",
                        content: "Whichever route you take — a well-known booking platform, a smaller local site, or an operator's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the sanctuary or the Doi Inthanon trip would know — the exact no-riding, no-bathing policy, or whether the mountain road is open in current weather. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the operator can't take your date.** If a platform or operator can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
                    },
                    {
                        title: "How This Works With AsiaByLocals",
                        content: "On AsiaByLocals, every Chiang Mai tour — the [best tours in Chiang Mai](/thailand/chiang-mai/best-tours-in-chiang-mai), the elephant sanctuary, the Doi Suthep temple visit — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local operator directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Chiang Mai; several of our tours are also run by the same operators through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
                        tourCard: CARD.doiSuthep
                    }
                ],
                faqs: [
                    { q: "Is it better to book a Chiang Mai tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local operator's own contact." },
                    { q: "Is it cheaper to book Chiang Mai tours direct with an operator?", a: "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
                    { q: "How do I know if a Chiang Mai elephant sanctuary is actually ethical before booking?", a: "Message them a specific question about the no-riding, no-bathing policy before you pay. A fast, specific answer from someone who clearly knows the sanctuary's actual practices is the best signal — a vague reply is a red flag." },
                    { q: "Can I ask AsiaByLocals a question before booking a Chiang Mai tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local operator before you book." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        { "@type": "Question", "name": "Is it better to book a Chiang Mai tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
                        { "@type": "Question", "name": "Is it cheaper to book Chiang Mai tours direct with an operator?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price." } },
                        { "@type": "Question", "name": "How do I know if a Chiang Mai elephant sanctuary is actually ethical before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question about the no-riding, no-bathing policy before you pay. A vague reply is a red flag." } },
                        { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Chiang Mai tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local operator before you book." } }
                    ]
                }
            };

        // GEO single-topic page (2026-10/31)
        case "how-much-should-a-private-tour-guide-cost-in-chiang-mai":
            return {
                title: "How Much Should a Private Tour Guide Cost in Chiang Mai?",
                seoTitle: "Chiang Mai Private Guide Prices 2026 — What's Reasonable",
                description: "Real price ranges for a private guide or driver in Chiang Mai in 2026, by tour length and type, so you know what's fair before you book.",
                heroImage: IMG.doiSuthep,
                sections: [
                    {
                        title: "The Short Answer",
                        content: "A **half-day (4-hour) private tour in Chiang Mai** — a hike on the Monk's Trail up to Doi Suthep is a real example — typically runs **$140 flat for 1-2 people**, rising to roughly $210-280 for a group of 3-4 sharing the same guide and vehicle. Longer private day trips (Doi Inthanon, Chiang Rai) run $350-390 for the group. Many Chiang Mai operators price **flat per group rather than per person**: a private waterfall-and-temple day trip can cost the same $194 whether 1 or 5 people join, which makes private tours an easy win once you have 3+ travellers.",
                        tourCard: { slug: "hike-on-monk-s-trail-and-doi-suthep-private-tour", title: "Hike on Monk's Trail and Doi Suthep Private Tour", description: "A real example of a half-day private tour and its actual tiered price.", price: "From $140", duration: "4 hours", rating: "4.8", reviews: "10", image: IMG.doiSuthep },
                    },
                    {
                        title: "Why the Pricing Style Varies",
                        content: "Some Chiang Mai private tours step up with group size (e.g. $140 for 1-2 people, $210 for 3, $280 for 4) because the operator's own costs — entrance tickets, a bigger vehicle — rise too. Others charge a genuinely flat rate regardless of group size, because the real cost is the guide's day and a fixed vehicle, not per-head consumption. Flat pricing is the better deal for 3+ travellers; stepped per-group pricing is usually cheaper for a solo traveller or couple.",
                    },
                    {
                        title: "Red Flags on Price",
                        content: "A private-tour quote well below these ranges for Doi Inthanon or Chiang Rai usually means a shorter itinerary than advertised, a shared songthaew marketed as \"private,\" or — specific to Chiang Mai — an elephant or animal-interaction stop that cuts costs by skipping genuine welfare standards. Always confirm the exact stops and any animal-interaction policy before comparing price alone.",
                    },
                    {
                        title: "How to Get a Fair Price",
                        content: "Ask the operator directly whether the quote is flat for the group or climbs per person, and what's included — entrance fees, a specific waterfall or village stop, lunch. On AsiaByLocals, every Chiang Mai tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Chiang Mai tours](/thailand/chiang-mai) to compare real, current prices directly.",
                        tourCard: { slug: "private-sticky-waterfall-and-secret-temple-and-karen-village-in-chiang-mai", title: "Private: Sticky Waterfall & Secret Temple & Karen Village", description: "A real example of flat per-group pricing — the same total whether 1 or 5 people join.", price: "From $194", duration: "5 hours", rating: "4.8", reviews: "10", image: IMG.doiSuthep },
                    },
                ],
                faqs: [
                    { q: "How much does a private tour guide cost in Chiang Mai?", a: "A half-day private tour typically runs $140 flat for 1-2 people, rising to $210-280 for a group of 3-4. Longer day trips to Doi Inthanon or Chiang Rai run $350-390 for the group." },
                    { q: "Is private tour pricing flat or per person in Chiang Mai?", a: "It varies by operator — some step the price up with group size, others charge a flat group rate regardless of how many join. Flat pricing is the better deal for 3+ travellers." },
                    { q: "Is a very cheap private tour quote in Chiang Mai a red flag?", a: "Often yes — it can mean a shorter itinerary, a shared vehicle marketed as private, or (specific to Chiang Mai) an animal-interaction stop that skips genuine welfare standards." },
                    { q: "What's usually included in a Chiang Mai private tour price?", a: "Typically the guide's fee and a private vehicle. Entrance fees, specific stops and meals are usually listed separately — ask for the full breakdown before comparing prices." },
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        { "@type": "Question", "name": "How much does a private tour guide cost in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "A half-day private tour typically runs $140 flat for 1-2 people, rising to $210-280 for a group of 3-4." } },
                        { "@type": "Question", "name": "Is private tour pricing flat or per person in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "It varies by operator — some step the price up with group size, others charge a flat group rate." } },
                        { "@type": "Question", "name": "Is a very cheap private tour quote in Chiang Mai a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a shorter itinerary or a shared vehicle marketed as private." } },
                        { "@type": "Question", "name": "What's usually included in a Chiang Mai private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the guide's fee and a private vehicle; entrance fees and meals are usually separate." } },
                    ],
                },
            };

        case "best-food-tour-chiang-mai":
            return {
                title: "Which Is the Best Food Tour in Chiang Mai?",
                seoTitle: "Best Food Tour Chiang Mai 2026: Real Options",
                description: "A budget night tuk-tuk tour, a walking market tour, a Lanna food trail with temples, or a street food tasting tour with a local guide — which Chiang Mai food tour to pick, with real prices.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-847720/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "For most visitors the best pick is the **night tuk-tuk tour covering street food and markets** — it's an affordable way to sample Chiang Mai's night market food scene with convenient tuk-tuk transport between stops.", tourCard: { slug: "night-tuk-tuk-tour-street-food-and-markets-in-chiang-mai", title: "Night Tuk Tuk Tour Street Food and Markets in Chiang Mai", description: "A night tuk-tuk tour covering street food and markets in Chiang Mai.", price: "From $27", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-847720/img0/1600.webp" } },
                    { title: "If you want a walking market tour instead", content: "This version covers local food and markets on foot rather than by tuk-tuk, worth it for travelers who want a slower pace and more browsing time at each stall.", tourCard: { slug: "local-food-and-markets-guided-walking-tour-in-chiang-mai", title: "Local Food and Markets Guided Walking Tour in Chiang Mai", description: "A guided walking tour of local food and markets in Chiang Mai.", price: "From $31", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-847720/img0/1600.webp" } },
                    { title: "If you want temples included", content: "This version pairs a Lanna food trail with golden-lit temples after dark, worth it for travelers who want culture and cuisine combined in one evening rather than a pure food crawl.", tourCard: { slug: "wat-lok-moli-food-tour", title: "Chiang Mai After Dark: Golden-lit Temples & Lanna Food Trail", description: "An evening tour combining golden-lit temples with a Lanna food trail.", price: "From $45", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-847720/img0/1600.webp" } },
                    { title: "If you want a dedicated street food tasting tour", content: "This version focuses purely on street food tastings with a local guide, worth it for travelers who want the food itself as the main event without markets or temples competing for time.", tourCard: { slug: "chiang-mai-street-food-tasting-tour-with-local", title: "Chiang Mai Street Food Tasting Tour with Local Guide", description: "A dedicated street food tasting tour in Chiang Mai with a local guide.", price: "From $77", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-847720/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Come hungry and pace yourself, since most food tours involve multiple tastings across several stops that add up to a full meal. Evening and night tours tend to have the liveliest market atmosphere, since many of Chiang Mai's best street food stalls only open after dark." }
                ],
                faqs: [
                    { q: "What is the best food tour in Chiang Mai?", a: "A night tuk-tuk tour covering street food and markets suits most visitors, with convenient transport between stops." },
                    { q: "Should I do a Chiang Mai food tour during the day or at night?", a: "Evening tours tend to have the liveliest market atmosphere, since many of the best street food stalls open after dark." },
                    { q: "Can I combine a food tour with temple sightseeing in Chiang Mai?", a: "Yes, some tours pair a food trail with golden-lit temples in the evening." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "What is the best food tour in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "A night tuk-tuk tour covering street food and markets suits most visitors." } },
                    { "@type": "Question", "name": "Should I do a Chiang Mai food tour during the day or at night?", "acceptedAnswer": { "@type": "Answer", "text": "Evening tours tend to have the liveliest market atmosphere." } }
                ] },
            };

        case "best-doi-inthanon-tour-chiang-mai":
            return {
                title: "Which Is the Best Doi Inthanon Day Tour from Chiang Mai?",
                seoTitle: "Best Doi Inthanon Tour 2026 | Thailand's Highest Peak",
                description: "Compare real day tours to Doi Inthanon, Thailand's highest peak, including its waterfalls and twin pagodas.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/doi-inthanon-national-park-day-tour-with-lunch/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Doi Inthanon, Thailand's highest peak at over 2,500 meters, is a genuinely different climate and landscape from Chiang Mai's valley heat — a full day covers the summit, waterfalls, and twin royal pagodas.", tourCard: { slug: "doi-inthanon-national-park-day-tour-with-lunch", title: "Doi Inthanon National Park Day Tour with Lunch", description: "A full-day tour of Doi Inthanon National Park with lunch.", price: "From $62", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/doi-inthanon-national-park-day-tour-with-lunch/img0/1600.webp" } },
                    { title: "Best for Waterfall Focus: Doi Inthanon and Wachirathan Waterfall", content: "This version puts extra emphasis on the Wachirathan Waterfall, one of the park's most impressive, alongside the standard summit visit.", tourCard: { slug: "doi-inthanon-and-wachirathan-waterfall-tour", title: "Doi Inthanon and Wachirathan Waterfall Tour", description: "A tour of Doi Inthanon focused on the Wachirathan Waterfall.", price: "From $122", duration: "9.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/doi-inthanon-and-wachirathan-waterfall-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a light jacket — the summit's elevation makes it noticeably cooler than Chiang Mai city, sometimes dramatically so." }
                ],
                faqs: [
                    { q: "What is Doi Inthanon?", a: "Thailand's highest peak, at over 2,500 meters, home to waterfalls and the King and Queen's twin pagodas." },
                    { q: "Is Doi Inthanon cold?", a: "Yes, its elevation makes it noticeably cooler than Chiang Mai city — bring a light jacket." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "What is Doi Inthanon?", "acceptedAnswer": { "@type": "Answer", "text": "Thailand's highest peak, home to waterfalls and twin royal pagodas." } }
                ] },
            };

        case "best-doi-suthep-tour-chiang-mai":
            return {
                title: "Which Is the Best Doi Suthep Temple Tour from Chiang Mai?",
                seoTitle: "Best Doi Suthep Tour Chiang Mai 2026: 4 Real Options",
                description: "A cheap red-truck ride, a version with a hidden jungle temple, a Hmong village combo, or a sunrise tour: an honest comparison of Doi Suthep tours from Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/3-hour-doi-suthep-temple-tour-with-red-car-ride/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "For most travelers the best Doi Suthep tour is the standard 3-hour visit by red truck, since it covers the golden hilltop temple at a low price, Doi Suthep is Chiang Mai's single most important temple, without adding extra stops you may not need.", tourCard: { slug: "3-hour-doi-suthep-temple-tour-with-red-car-ride", title: "3-Hour Doi Suthep Temple Tour with Red Car Ride", description: "A standard 3-hour visit to Doi Suthep temple by red truck.", price: "From $15", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/3-hour-doi-suthep-temple-tour-with-red-car-ride/img0/1600.webp" } },
                    { title: "If you want a hidden jungle temple added", content: "This version adds Wat Pha Lat, a quieter jungle temple on the mountain road, alongside a waterfall stop, worth it for travelers who want more than just the main temple.", tourCard: { slug: "chiang-mai-doi-suthep-wat-pha-lat-red-truck-tour", title: "Chiang Mai: Doi Suthep, Hidden Jungle Temple & Waterfall by Red Truck", description: "A tour combining Doi Suthep with the hidden Wat Pha Lat jungle temple and a waterfall.", price: "From $19", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/doi-suthep-temple-and-hmong-village-tour/img0/1600.webp" } },
                    { title: "If you want a Hmong village added", content: "This version pairs the temple with a visit to a local Hmong hill tribe village, worth it for travelers who want a look at the area's ethnic minority culture alongside the temple visit.", tourCard: { slug: "doi-suthep-temple-and-hmong-village-tour", title: "Doi Suthep Temple and Hmong Village Tour", description: "A tour combining Doi Suthep temple with a Hmong village visit.", price: "From $27", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/doi-suthep-temple-and-hmong-village-tour/img0/1600.webp" } },
                    { title: "If you want it at sunrise", content: "This version times the visit for sunrise, pairing Doi Suthep with Wat Umong and Pha Lat before the crowds arrive, worth it for travelers who want calmer temple grounds and better light.", tourCard: { slug: "doi-suthep-wat-umong-and-pha-lat-sunrise-tour", title: "Doi Suthep, Wat Umong, and Pha Lat Sunrise Tour", description: "A sunrise tour combining Doi Suthep, Wat Umong, and Pha Lat.", price: "From $36", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/doi-suthep-wat-umong-and-pha-lat-sunrise-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Dress modestly, shoulders and knees covered, since Doi Suthep is an active temple with strict entry rules. The climb to the main chedi involves a steep staircase of over 300 steps, though a funicular alternative exists for those who'd rather skip it." }
                ],
                faqs: [
                    { q: "What is the best Doi Suthep tour from Chiang Mai?", a: "A standard 3-hour red truck visit suits most people; add a Hmong village, a hidden jungle temple, or sunrise timing depending on your interests." },
                    { q: "Is there a dress code for Doi Suthep?", a: "Yes, shoulders and knees covered, since it's an active Buddhist temple." },
                    { q: "Do I have to climb stairs at Doi Suthep?", a: "The main chedi is reached by a staircase of over 300 steps, but a funicular is available for those who prefer not to climb." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "What is the best Doi Suthep tour from Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "A standard 3-hour red truck visit suits most people; add a Hmong village or sunrise timing for more." } },
                    { "@type": "Question", "name": "Is there a dress code for Doi Suthep?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, shoulders and knees covered, since it's an active Buddhist temple." } }
                ] },
            };

        case "best-sticky-waterfall-tour-chiang-mai":
            return {
                title: "Which Is the Best Sticky Waterfall Tour in Chiang Mai?",
                seoTitle: "Best Sticky Waterfall Tour Chiang Mai 2026: 4 Real Options",
                description: "A cheap half-day truck tour with a market stop, a full-day version with Dantewada, or a combo with elephants and a temple: an honest comparison of Chiang Mai's Sticky Waterfall (Bua Tong) tours.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sticky-waterfall-by-local-truck-with-market-stop-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "For most travelers the best Sticky Waterfall tour is a half-day truck trip with a local market stop, since it covers the main attraction, a limestone waterfall you can actually climb barefoot thanks to its unusually grippy mineral surface, at a low price without an overloaded itinerary.", tourCard: { slug: "sticky-waterfall-by-local-truck-with-market-stop-in-chiang-mai", title: "Sticky Waterfall by Local Truck with Market Stop in Chiang Mai", description: "A half-day truck tour to the Sticky Waterfall with a local market stop.", price: "From $23", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sticky-waterfall-by-local-truck-with-market-stop-in-chiang-mai/img0/1600.webp" } },
                    { title: "If you want a fuller day with Dantewada", content: "This full-day version pairs the waterfall with transport to Dantewada's ornate temple complex, worth it for travelers who want to extend the trip into a longer sightseeing day.", tourCard: { slug: "full-day-sticky-waterfall-and-dantewada-transport-in-chiang-mai", title: "Full Day Sticky Waterfall and Dantewada Transport in Chiang Mai", description: "A full-day tour combining the Sticky Waterfall with Dantewada temple transport.", price: "From $34", duration: "7.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-sticky-waterfall-and-dantewada-transport-in-chiang-mai/img0/1600.webp" } },
                    { title: "If you want elephants and a temple added", content: "This version combines the waterfall with an elephant visit, a local market, and a temple stop, worth it for travelers who want to turn the day into a broader sampler of Chiang Mai's countryside activities.", tourCard: { slug: "elephants-sticky-waterfalls-market-and-temple-in-chiang-mai", title: "Elephants, Sticky Waterfalls, Market and Temple in Chiang Mai", description: "A tour combining elephants, the Sticky Waterfall, a market, and a temple.", price: "From $72", duration: "8.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/elephants-sticky-waterfalls-market-and-temple-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "The waterfall's limestone surface is genuinely sticky thanks to calcium deposits, so walking and even climbing it barefoot is safe and part of the experience; bring a swimsuit and a towel. Mornings tend to be quieter before day-trip crowds build up." }
                ],
                faqs: [
                    { q: "What is the best Sticky Waterfall tour in Chiang Mai?", a: "A half-day truck tour with a market stop suits most visitors; go full-day for Dantewada, or add elephants and a temple for a broader day." },
                    { q: "Why is it called the Sticky Waterfall?", a: "Its limestone surface has a high mineral content that makes it unusually grippy, so visitors can walk and climb on the rocks barefoot without slipping." },
                    { q: "Do I need shoes at the Sticky Waterfall?", a: "No, the grippy limestone surface is safe to walk on barefoot, which is part of what makes it distinctive." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Why is it called the Sticky Waterfall?", "acceptedAnswer": { "@type": "Answer", "text": "Its limestone surface has a high mineral content that makes it unusually grippy, safe to climb barefoot." } }
                ] },
            };

        case "best-chiang-rai-day-trip-chiang-mai":
            return {
                title: "Which Is the Best Chiang Rai Day Trip from Chiang Mai?",
                seoTitle: "Best Chiang Rai Day Trip from Chiang Mai 2026",
                description: "A budget White, Blue and Red Temple tour with a Karen tribe stop, a highlights-in-one-day version, a Long Neck Village combo, or a full Golden Triangle day: an honest comparison of Chiang Rai day trips from Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/wat-rong-khun-white-temple-spiritual-tour/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "For most travelers the best Chiang Rai day trip covers the White, Blue and Red Temples with a Karen tribe stop, since this combo hits Chiang Rai's three most photographed temples at the lowest price among the real options.", tourCard: { slug: "wat-rong-khun-white-temple-spiritual-tour", title: "Chiang Mai: Chiang Rai White, Blue & Red Temple & Karen Tribe", description: "A day trip from Chiang Mai covering Chiang Rai's White, Blue, and Red Temples with a Karen tribe stop.", price: "From $40", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/wat-rong-khun-white-temple-spiritual-tour/img0/1600.webp" } },
                    { title: "If you want a broader overview", content: "This version is framed as a general highlights day rather than a temple-only circuit, worth it for travelers who want a wider taste of Chiang Rai beyond just the three main temples.", tourCard: { slug: "chiang-rai-highlights-in-one-day", title: "Chiang Rai Highlights in One Day", description: "A one-day tour covering Chiang Rai's general highlights from Chiang Mai.", price: "From $58", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/chiang-rai-highlights-in-one-day/img0/1600.webp" } },
                    { title: "If you want the Long Neck Village added", content: "This version pairs the temples with a visit to a Long Neck Village, worth it for travelers who want a hill tribe cultural stop alongside the temple sightseeing.", tourCard: { slug: "chiang-rai-temples-and-long-neck-village-tour", title: "Chiang Rai Temples and Long Neck Village Tour", description: "A day trip combining Chiang Rai's temples with a Long Neck Village visit.", price: "From $67", duration: "13 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/chiang-rai-temples-and-long-neck-village-tour/img0/1600.webp" } },
                    { title: "If you want the Golden Triangle too", content: "This version adds the Golden Triangle, where Thailand, Laos, and Myanmar meet, to the temple sightseeing, worth it for travelers who want to cover Chiang Rai's border-region landmark in the same long day.", tourCard: { slug: "chiang-rai-temples-and-golden-triangle-tour", title: "Chiang Rai Temples and Golden Triangle Tour", description: "A day trip combining Chiang Rai's temples with the Golden Triangle.", price: "From $97", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/chiang-rai-temples-and-golden-triangle-tour/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Chiang Rai is roughly 3 hours from Chiang Mai each way, so every version of this trip runs as a genuine full day on the road rather than a short half-day outing. Wat Rong Khun, the White Temple, is still an active, unfinished art project by its creator, so expect ongoing construction and new details on repeat visits." }
                ],
                faqs: [
                    { q: "What is the best Chiang Rai day trip from Chiang Mai?", a: "A White, Blue and Red Temple tour with a Karen tribe stop suits most visitors at the lowest price; add a Long Neck Village or the Golden Triangle for more cultural and historical depth." },
                    { q: "How far is Chiang Rai from Chiang Mai?", a: "Roughly 3 hours each way by road, making every Chiang Rai day trip a genuine full day." },
                    { q: "Is the White Temple in Chiang Rai finished?", a: "No, it's still an active, unfinished art project by its creator, so the details continue to change over time." }
                ],
            };

        case "best-elephant-sanctuary-chiang-mai":
            return {
                title: "Which Is the Best Elephant Sanctuary in Chiang Mai?",
                seoTitle: "Best Elephant Sanctuary Chiang Mai 2026: 4 Real Options",
                description: "Budget half-day feeding program, full nature-walk visit, combo day with cooking or rafting: an honest comparison of Chiang Mai's ethical elephant sanctuary options.",
                heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784887315/tours/chiang-mai-elephant-sanctuary-feeding-program-half-day-tour/img_1.jpg",
                sections: [
                    { title: "The Short Answer", content: "For most travelers the best elephant sanctuary in Chiang Mai is a half-day feeding program visit, the cheapest and most widely run format. Nearly every reputable sanctuary around Chiang Mai today runs on the same ethical, no-riding model, feeding and observing elephants rather than riding them, so the real choice between operators is about length of visit, price, and what else gets added to the day.", tourCard: { slug: "pon-elephant-sanctuary-half-day-tour", title: "Chiang Mai: Elephant Sanctuary Feeding Program Half-Day Tour", description: "A budget half-day ethical elephant sanctuary visit with a feeding program.", price: "From $30", duration: "5.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784887315/tours/chiang-mai-elephant-sanctuary-feeding-program-half-day-tour/img_1.jpg" } },
                    { title: "If you want a shorter visit with a nature walk", content: "This option trims the visit to three hours and adds a short nature walk around the sanctuary grounds, worth it for travelers with limited time who still want the feeding experience plus a bit of walking.", tourCard: { slug: "love-elephant-sanctuary-visit-and-nature-walk-in-chiang-mai", title: "Love Elephant Sanctuary Visit and Nature Walk", description: "A shorter elephant sanctuary visit with a nature walk included.", price: "From $43", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/love-elephant-sanctuary-visit-and-nature-walk-in-chiang-mai/img0/1600.webp" } },
                    { title: "If you want the sanctuary combined with cooking", content: "This full-day version pairs the elephant visit with bamboo rafting and a Pad Thai cooking class, worth it for travelers who want to turn the sanctuary into a complete day rather than a single half-day activity.", tourCard: { slug: "elephant-sanctuary-bamboo-raft-and-pad-thai-cooking-in-chiang-mai", title: "Elephant Sanctuary, Bamboo Raft and Pad Thai Cooking", description: "A full-day combo of an elephant sanctuary visit, bamboo rafting, and a Pad Thai cooking class.", price: "From $66", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/elephant-sanctuary-bamboo-raft-and-pad-thai-cooking-in-chiang-mai/img0/1600.webp" } },
                    { title: "If you want a full day with a specific named project", content: "Some sanctuaries, like the Elephant Dream Project, run a full eight-hour program rather than a half-day visit, worth it for travelers who want significantly more time with the elephants over a rushed few hours.", tourCard: { slug: "elephant-dream-project-sanctuary-full-day-in-chiang-mai", title: "Elephant Dream Project Sanctuary - Full Day", description: "A full-day visit to the Elephant Dream Project sanctuary.", price: "From $89", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/elephant-dream-project-sanctuary-full-day-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Confirm before booking that the sanctuary operates a no-riding, observation-and-feeding model; this has become the standard ethical approach around Chiang Mai, but it's still worth asking directly rather than assuming. Wear clothes you don't mind getting dirty or wet, feeding and bathing elephants is a genuinely hands-on, messy activity." }
                ],
                faqs: [
                    { q: "Are Chiang Mai elephant sanctuaries ethical?", a: "The reputable ones today operate on a no-riding, feeding-and-observation model. Confirm this directly with the specific sanctuary before booking rather than assuming every operator follows the same standard." },
                    { q: "How long should an elephant sanctuary visit be?", a: "A half day (around 5 hours) is standard and sufficient for feeding and observation. Full-day options add more time with the elephants or combine the visit with another activity like cooking or rafting." },
                    { q: "Can I ride the elephants at an ethical sanctuary?", a: "No, ethical sanctuaries around Chiang Mai focus on feeding and observation rather than riding, which has become the standard responsible approach in the region." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Are Chiang Mai elephant sanctuaries ethical?", "acceptedAnswer": { "@type": "Answer", "text": "The reputable ones operate on a no-riding, feeding-and-observation model." } },
                    { "@type": "Question", "name": "Can I ride the elephants at an ethical sanctuary?", "acceptedAnswer": { "@type": "Answer", "text": "No, ethical sanctuaries focus on feeding and observation rather than riding." } }
                ] },
            };

        case "is-white-water-rafting-worth-it-chiang-mai":
            return {
                title: "Is White Water Rafting Worth It in Chiang Mai?",
                seoTitle: "Chiang Mai White Water Rafting 2026 | Honest Review",
                description: "Compare Chiang Mai's white water rafting options — a standalone 10km rafting adventure versus a combo ATV, zipline, and waterfall day.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/10-kilometer-white-water-rafting-adventure-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Chiang Mai's rivers offer a genuine white water rafting experience, a different kind of adrenaline activity from the city's usual elephant and temple tours.", tourCard: { slug: "10-kilometer-white-water-rafting-adventure-in-chiang-mai", title: "10-Kilometer White Water Rafting Adventure in Chiang Mai", description: "A 10-kilometer white water rafting adventure.", price: "From $121", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/10-kilometer-white-water-rafting-adventure-in-chiang-mai/img0/1600.webp" } },
                    { title: "Best for Variety: ATV, Zipline & Sticky Waterfall Combo", content: "This combo day adds ATV riding and ziplining alongside a visit to Chiang Mai's famous 'sticky' waterfall, where the rock surface allows walking straight up the flowing water.", tourCard: { slug: "225cc-atv-zipline-and-sticky-waterfall-day-trip-in-chiang-mai", title: "225cc ATV, Zipline and Sticky Waterfall Day Trip in Chiang Mai", description: "A combo day of ATV riding, ziplining, and the sticky waterfall.", price: "From $175", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/225cc-atv-zipline-and-sticky-waterfall-day-trip-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Rafting intensity depends on the season — rivers run higher and more exciting during and just after the rainy season (roughly June through October)." }
                ],
                faqs: [
                    { q: "Is white water rafting worth it in Chiang Mai?", a: "Yes, for a genuine adrenaline activity distinct from the city's usual elephant and temple tours." },
                    { q: "When is the best time for white water rafting in Chiang Mai?", a: "During and just after the rainy season, roughly June through October, when rivers run higher." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is white water rafting worth it in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuine adrenaline activity distinct from the city's usual tours." } }
                ] },
            };

        case "is-muay-thai-training-worth-it-chiang-mai":
            return {
                title: "Is the Muay Thai Training Experience Worth It in Chiang Mai?",
                seoTitle: "Chiang Mai Muay Thai Training 2026 | Honest Review",
                description: "An honest look at Chiang Mai's authentic Muay Thai training experience, hands-on technique coaching rather than just a stadium ticket.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/authentic-muay-thai-training-experience-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This is a real training session, not a spectator ticket, where a Thai trainer runs you through pad work, kicks, and basic technique. Worth it if you want to actually try the sport rather than just watch a fight from the stands.", tourCard: { slug: "authentic-muay-thai-training-experience-in-chiang-mai", title: "Authentic Muay Thai Training Experience in Chiang Mai", description: "A hands-on Muay Thai training session with a Thai trainer.", price: "From $36", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/authentic-muay-thai-training-experience-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Wear light athletic clothing and bring a water bottle — sessions are physical even for complete beginners." }
                ],
                faqs: [
                    { q: "Is Muay Thai training worth it in Chiang Mai?", a: "Yes, for hands-on technique coaching from a Thai trainer rather than just watching a stadium match." },
                    { q: "Do I need experience for Muay Thai training in Chiang Mai?", a: "No, sessions are designed for complete beginners alongside those with some experience." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is Muay Thai training worth it in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for hands-on technique coaching from a Thai trainer." } }
                ] },
            };

        case "is-night-tuk-tuk-food-tour-worth-it-chiang-mai":
            return {
                title: "Is the Night Tuk-Tuk Food Tour Worth It in Chiang Mai?",
                seoTitle: "Chiang Mai Night Tuk-Tuk Food Tour 2026 | Honest Review",
                description: "An honest look at Chiang Mai's night tuk-tuk street food and market tour, a compact evening alternative to a sit-down dinner show.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/night-tuk-tuk-tour-street-food-and-markets-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Hopping between night markets and street food stalls by tuk-tuk packs several tastes and local-life moments into ninety minutes, a lighter and cheaper evening option than a seated Khantoke dinner show.", tourCard: { slug: "night-tuk-tuk-tour-street-food-and-markets-in-chiang-mai", title: "Night Tuk-Tuk Tour: Street Food and Markets in Chiang Mai", description: "An evening tuk-tuk tour of Chiang Mai's night markets and street food stalls.", price: "From $27", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/night-tuk-tuk-tour-street-food-and-markets-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Come hungry but not full — the format is several small tastes across stops rather than one large meal." }
                ],
                faqs: [
                    { q: "Is the night tuk-tuk food tour worth it in Chiang Mai?", a: "Yes, for a compact, affordable way to sample street food and markets by tuk-tuk in about ninety minutes." },
                    { q: "Is the night tuk-tuk tour the same as a Khantoke dinner?", a: "No, it's a lighter street-food market hop, while Khantoke is a seated traditional dinner with a cultural show." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the night tuk-tuk food tour worth it in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a compact evening of street food and markets by tuk-tuk." } }
                ] },
            };

        case "is-doi-suthep-temple-tour-worth-it-chiang-mai":
            return {
                title: "Is the Doi Suthep Temple Tour Worth It in Chiang Mai?",
                seoTitle: "Doi Suthep Temple Tour 2026 | Honest Review",
                description: "An honest look at the Doi Suthep temple tour by red car, Chiang Mai's most significant hilltop Buddhist temple with sweeping city views.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/3-hour-doi-suthep-temple-tour-with-red-car-ride/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Doi Suthep is Chiang Mai's single most significant temple, perched on a mountainside with sweeping views over the city, and this tour's red car (songthaew) ride up the winding mountain road is the standard, straightforward way most visitors reach it.", tourCard: { slug: "3-hour-doi-suthep-temple-tour-with-red-car-ride", title: "3-Hour Doi Suthep Temple Tour with Red Car Ride", description: "A 3-hour tour to Doi Suthep temple by red car (songthaew).", price: "From $15", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/3-hour-doi-suthep-temple-tour-with-red-car-ride/img0/1600.webp" } },
                    { title: "Practical Tips", content: "There are 300-plus steps up to the main temple (or a funicular as an alternative) — pace yourself if stairs are a concern." }
                ],
                faqs: [
                    { q: "Is Doi Suthep worth visiting in Chiang Mai?", a: "Yes, it's the city's single most significant temple, with genuinely sweeping views over Chiang Mai from its mountainside perch." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Doi Suthep temple tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's Chiang Mai's single most significant temple with sweeping city views." } }
                ] },
            };

        case "is-doi-inthanon-national-park-worth-it-chiang-mai":
            return {
                title: "Is the Doi Inthanon National Park Tour Worth It?",
                seoTitle: "Doi Inthanon National Park 2026 | Honest Review",
                description: "An honest look at the Doi Inthanon day trip, reaching the summit of Thailand's highest mountain and its waterfalls.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/a-day-above-the-clouds-at-doi-inthanon-pickup/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Doi Inthanon is Thailand's highest mountain, genuinely cooler at the summit than Chiang Mai's lowland heat, with waterfalls and twin pagodas along the way, a full day trip covering a very different landscape from the city itself.", tourCard: { slug: "a-day-above-the-clouds-at-doi-inthanon-pickup", title: "A Day Above the Clouds at Doi Inthanon", description: "A day trip to Thailand's highest peak, Doi Inthanon National Park.", price: "From $78", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/a-day-above-the-clouds-at-doi-inthanon-pickup/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a light jacket — the summit genuinely gets cold, a surprising contrast to Chiang Mai's lowland heat." }
                ],
                faqs: [
                    { q: "Is Doi Inthanon worth visiting from Chiang Mai?", a: "Yes, for Thailand's highest peak, genuinely cooler air, and waterfalls, a very different landscape from the city itself." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is Doi Inthanon worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for Thailand's highest peak with genuinely cooler air and waterfalls, a very different landscape from the city." } }
                ] },
            };

        case "is-elephant-jungle-sanctuary-worth-it-chiang-mai":
            return {
                title: "Is the Elephant Jungle Sanctuary Worth It in Chiang Mai?",
                seoTitle: "Elephant Jungle Sanctuary 2026 | Honest Review",
                description: "An honest look at the elephant jungle sanctuary and cooking class day, an ethical, no-riding elephant encounter paired with a Thai cooking class.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/chiang-mai-elephant-jungle-sanctuary-and-mama-noi-cooking-class-by-local-operator/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This sanctuary focuses on feeding, bathing, and observing elephants rather than riding them, reflecting the broader shift toward more ethical elephant tourism in Thailand, and pairs the visit with a hands-on Thai cooking class for a fuller day.", tourCard: { slug: "chiang-mai-elephant-jungle-sanctuary-and-mama-noi-cooking-class-by-local-operator", title: "Chiang Mai Elephant Jungle Sanctuary and Cooking Class", description: "A day combining an elephant jungle sanctuary visit with a Thai cooking class.", price: "From $113", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/chiang-mai-elephant-jungle-sanctuary-and-mama-noi-cooking-class-by-local-operator/img0/1600.webp" } },
                    { title: "Practical Tips", content: "If elephant welfare matters to you, confirm with the operator that the visit doesn't include riding, which has become widely discouraged." }
                ],
                faqs: [
                    { q: "Is the elephant jungle sanctuary ethical in Chiang Mai?", a: "This format focuses on feeding and bathing rather than riding, reflecting the shift toward more ethical elephant tourism." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the elephant jungle sanctuary worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for an ethical, no-riding elephant encounter paired with a hands-on Thai cooking class." } }
                ] },
            };

        case "is-atv-rafting-waterfall-combo-worth-it-chiang-mai":
            return {
                title: "Is the ATV and White Water Rafting Combo Worth It in Chiang Mai?",
                seoTitle: "Chiang Mai ATV Rafting Combo 2026 | Honest Review",
                description: "An honest look at the ATV and white water rafting adventure, bundling two of Chiang Mai's most popular adrenaline activities into one day.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/atv-and-whitewater-rafting-adventure-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Rather than booking ATV riding and white water rafting as separate activities, this combo bundles both into one day, a genuinely efficient way to try two of Chiang Mai's most popular adrenaline activities without arranging separate transport and timing.", tourCard: { slug: "atv-and-whitewater-rafting-adventure-in-chiang-mai", title: "ATV and Whitewater Rafting Adventure in Chiang Mai", description: "A combo adventure day with ATV riding and white water rafting.", price: "From $294", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/atv-and-whitewater-rafting-adventure-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Expect to get genuinely muddy and wet — bring a full change of clothes for after the day." }
                ],
                faqs: [
                    { q: "Is the ATV and rafting combo worth it in Chiang Mai?", a: "Yes, for efficiently combining two of the area's most popular adrenaline activities into one day without separate bookings." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the ATV and rafting combo worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for efficiently combining two popular adrenaline activities into a single day." } }
                ] },
            };

        case "is-chiang-rai-day-trip-worth-it-chiang-mai":
            return {
                title: "Is a Chiang Rai Day Trip Worth It from Chiang Mai?",
                description: "An honest look at the day trip to Chiang Rai's White, Blue, and Black Temples from Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/chiang-rai-white-blue-red-temples-and-options/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Chiang Rai's White, Blue, and sometimes Black Temples are strikingly different from anything in Chiang Mai, and at around 10 hours round trip the day trip is a reasonable way to see all three without an overnight stay.", tourCard: { slug: "chiang-rai-white-blue-red-temples-and-options", title: "Chiang Rai White, Blue & Red Temples Day Trip", description: "A day trip from Chiang Mai covering Chiang Rai's White, Blue, and Red Temples.", price: "From $85", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/chiang-rai-white-blue-red-temples-and-options/img0/1600.webp" } },
                    { title: "Practical Tips", content: "It's a long day with a lot of driving each way, so pick a tour that confirms all three temples are included rather than just one or two." }
                ],
                faqs: [
                    { q: "Is a Chiang Rai day trip worth it from Chiang Mai?", a: "Yes, it covers Chiang Rai's strikingly different temples in a single long day without needing to overnight there." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is a Chiang Rai day trip worth it from Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it covers Chiang Rai's unique temples in a single long day." } }
                ] },
            };

        case "is-khantoke-dinner-worth-it-chiang-mai":
            return {
                title: "Is a Khantoke Dinner with Cultural Show Worth It in Chiang Mai?",
                description: "An honest look at the traditional Khantoke dinner and northern Thai cultural show in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/khum-khantoke-northern-thai-cuisine-and-show-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A seated Khantoke dinner pairs northern Thai cuisine served on a traditional low table with a cultural dance show, giving you both a meal and a performance in one evening rather than arranging them separately.", tourCard: { slug: "khum-khantoke-northern-thai-cuisine-and-show-in-chiang-mai", title: "Khum Khantoke: Northern Thai Cuisine & Show", description: "A traditional Khantoke dinner with northern Thai cuisine and a cultural dance show.", price: "From $27", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/khum-khantoke-northern-thai-cuisine-and-show-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Arrive on time for the seated dinner service, since the cultural show runs on a set schedule around the meal." }
                ],
                faqs: [
                    { q: "Is a Khantoke dinner worth it in Chiang Mai?", a: "Yes, it's a convenient one-stop evening combining a traditional northern Thai meal with a cultural performance." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is a Khantoke dinner worth it in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it combines a traditional meal and cultural show in one evening." } }
                ] },
            };

        case "is-thai-cooking-class-worth-it-chiang-mai":
            return {
                title: "Is a Thai Cooking Class in an Organic Garden Worth It in Chiang Mai?",
                description: "An honest look at the Thai cooking class held in an organic garden with a local market visit in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/thai-cooking-class-in-organic-garden-and-visit-local-market-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Picking ingredients straight from an organic garden and visiting a local market before cooking gives this class real context beyond a standard kitchen-only lesson, distinct from the combo classes already paired with elephant sanctuary visits.", tourCard: { slug: "thai-cooking-class-in-organic-garden-and-visit-local-market-in-chiang-mai", title: "Thai Cooking Class in Organic Garden & Local Market", description: "A Thai cooking class held in an organic garden with a local market visit.", price: "From $58", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/thai-cooking-class-in-organic-garden-and-visit-local-market-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Mention any dietary restrictions ahead of time, since the market visit determines what ingredients get cooked that day." }
                ],
                faqs: [
                    { q: "Is the organic garden cooking class worth it in Chiang Mai?", a: "Yes, picking ingredients from the garden and market gives it more context than a typical kitchen-only cooking class." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the organic garden cooking class worth it in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the garden and market visit give it more depth than a typical cooking class." } }
                ] },
            };

        case "is-monk-chat-worth-it-chiang-mai":
            return {
                title: "Is the Monk Chat at Wat Chedi Luang Worth It in Chiang Mai?",
                description: "An honest look at the monk chat experience at Wat Chedi Luang, a casual conversation with a Buddhist monk about faith and daily life.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/chat-with-a-monk-at-wat-chedi-luang-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A casual, guided conversation with a Buddhist monk about faith, daily monastic life, and Thai culture gives genuine insight you won't get from just walking through a temple, and at 2 hours and a modest price it's an easy addition to a Chiang Mai temple day.", tourCard: { slug: "chat-with-a-monk-at-wat-chedi-luang-in-chiang-mai", title: "Chat with a Monk at Wat Chedi Luang", description: "A guided conversation with a Buddhist monk at Wat Chedi Luang in Chiang Mai.", price: "From $31", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/chat-with-a-monk-at-wat-chedi-luang-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Dress modestly with shoulders and knees covered, as is required at any active Buddhist temple in Thailand." }
                ],
                faqs: [
                    { q: "Is the monk chat worth it in Chiang Mai?", a: "Yes, it offers genuine insight into Buddhist monastic life that a typical temple walk-through doesn't provide." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the monk chat worth it in Chiang Mai?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it gives genuine insight into monastic life beyond a typical temple visit." } }
                ] },
            };

        case "is-muay-thai-match-worth-it-chiang-mai":
            return {
                title: "Is the Thapae Boxing Stadium Muay Thai Match Worth It in Chiang Mai?",
                description: "An honest look at watching a live Muay Thai match at Thapae Boxing Stadium in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/thapae-boxing-stadium-muay-thai-match-ticket-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Watching a live Muay Thai match ringside gives a genuine atmosphere a training class can't replicate — real fighters, a real crowd, and real stakes — a distinct spectator experience from taking a beginner Muay Thai class yourself.", tourCard: { slug: "thapae-boxing-stadium-muay-thai-match-ticket-in-chiang-mai", title: "Thapae Boxing Stadium Muay Thai Match Ticket in Chiang Mai", description: "A ticket to watch a live Muay Thai match at Thapae Boxing Stadium.", price: "From $33", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/thapae-boxing-stadium-muay-thai-match-ticket-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Arrive early for a good seat near the ring — the atmosphere builds as the night's matches progress." }
                ],
                faqs: [
                    { q: "Is the Thapae Boxing Stadium Muay Thai match worth it in Chiang Mai?", a: "Yes, for a genuine spectator atmosphere distinct from taking a training class yourself." }
                ],
            };

        case "is-sticky-waterfall-tour-worth-it-chiang-mai":
            return {
                title: "Is the Sticky Waterfall Tour Worth It from Chiang Mai?",
                description: "An honest look at the Sticky Waterfall (Bua Tong) tour by local truck with a market stop.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sticky-waterfall-by-local-truck-with-market-stop-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Bua Tong, nicknamed the Sticky Waterfall, has a genuinely unusual mineral surface that lets you climb up the falls without slipping, a distinctly different water activity from the city's rivers and rafting, and the market stop adds a local-life element to the trip.", tourCard: { slug: "sticky-waterfall-by-local-truck-with-market-stop-in-chiang-mai", title: "Sticky Waterfall by Local Truck with Market Stop in Chiang Mai", description: "A tour to the Sticky Waterfall by local truck with a market stop.", price: "From $23", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sticky-waterfall-by-local-truck-with-market-stop-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring water shoes with grip and a change of clothes — you'll genuinely be climbing the wet rock surface barefoot or in water shoes." }
                ],
                faqs: [
                    { q: "Is the Sticky Waterfall tour worth it from Chiang Mai?", a: "Yes, for a genuinely unusual climbable waterfall surface, a distinctly different water activity from the city's rafting trips." }
                ],
            };

        case "best-zipline-tour-chiang-mai":
            return {
                title: "Which Is the Best Zipline Tour in Chiang Mai?",
                seoTitle: "Best Zipline Tour Chiang Mai 2026: 4 Real Options",
                description: "A standard jungle zipline, a Sky Hawk version with optional ATV, a full-day Kingkong Smile adventure, or a jungle coaster combo: an honest comparison of Chiang Mai zipline tours.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/zipline-experience-in-chiang-mai-by-local-operator/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "For most travelers the best zipline tour is a standard jungle canopy experience, since it covers the core zipline circuit through the rainforest at a reasonable price without extra add-ons you may not need.", tourCard: { slug: "zipline-experience-in-chiang-mai-by-local-operator", title: "Zipline Experience in Chiang Mai by Local Operator", description: "A standard zipline experience through the jungle canopy.", price: "From $68", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/zipline-experience-in-chiang-mai-by-local-operator/img0/1600.webp" } },
                    { title: "If you want an ATV add-on", content: "This version offers an optional ATV ride alongside the zipline, worth it for travelers who want a fuller adventure-sports day rather than just the zipline portion alone.", tourCard: { slug: "sky-hawk-zipline-adventure-with-optional-atv-in-chiang-mai", title: "Sky Hawk Zipline Adventure With Optional ATV in Chiang Mai", description: "A zipline adventure with an optional ATV add-on.", price: "From $62", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sky-hawk-zipline-adventure-with-optional-atv-in-chiang-mai/img0/1600.webp" } },
                    { title: "If you want a full-day adventure with lunch", content: "This version runs as a full day at Doi Saket with lunch and transfers included, worth it for travelers who want the zipline built into a longer, more complete day trip.", tourCard: { slug: "kingkong-smile-zipline-doi-saket-adventure-tour", title: "Kingkong Smile Zipline Adventure with Lunch & Transfers", description: "A full-day zipline adventure at Doi Saket with lunch and transfers.", price: "From $68", duration: "6 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1785081717/asiabylocals/tours/chiang-mai-kingkong-smile-zipline-adventure/hq_tour_img_1.jpg" } },
                    { title: "If you want a jungle coaster added", content: "This version pairs the zipline with a jungle roller-coaster ride, worth it for travelers who want a different kind of adrenaline activity added to the canopy experience.", tourCard: { slug: "pongyang-jungle-coaster-and-zipline-adventure-in-chiang-mai", title: "Pongyang Jungle Coaster and Zipline Adventure", description: "A tour combining a jungle coaster ride with ziplining.", price: "From $101", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/pongyang-jungle-coaster-and-zipline-adventure-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Wear closed-toe shoes and clothes you don't mind getting dirty, since the harnesses and platforms involve real physical contact. Morning sessions tend to be cooler and less busy than afternoon slots." }
                ],
                faqs: [
                    { q: "What is the best zipline tour in Chiang Mai?", a: "A standard jungle canopy zipline suits most visitors; add ATV, a full-day format, or a jungle coaster depending on how much adventure you want packed into the day." },
                    { q: "Is ziplining in Chiang Mai safe for beginners?", a: "Yes, operators provide full safety briefings and harness checks; no prior experience is needed." },
                    { q: "How long does a Chiang Mai zipline tour take?", a: "Standard experiences run 2-3.5 hours; full-day versions with lunch and extra activities run 6 hours or more." }
                ],
            };

        case "is-sky-hawk-zipline-worth-it-chiang-mai":
            return {
                title: "Is the Sky Hawk Zipline Adventure Worth It in Chiang Mai?",
                description: "An honest look at the Sky Hawk zipline adventure with optional ATV in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sky-hawk-zipline-adventure-with-optional-atv-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Ziplining through Chiang Mai's jungle canopy gives genuine rainforest views from a height you won't get on the ground, and pairing it with an optional ATV add-on gives a fuller adventure-sports day for travelers wanting more than just the zipline alone.", tourCard: { slug: "sky-hawk-zipline-adventure-with-optional-atv-in-chiang-mai", title: "Sky Hawk Zipline Adventure With Optional ATV in Chiang Mai", description: "A zipline adventure through the jungle canopy with an optional ATV add-on.", price: "From $62", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sky-hawk-zipline-adventure-with-optional-atv-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Add the ATV option if you want a fuller adventure-sports day rather than just the zipline portion alone." }
                ],
                faqs: [
                    { q: "Is the Sky Hawk zipline worth it in Chiang Mai?", a: "Yes, for genuine jungle-canopy views, and the optional ATV add-on makes it a fuller adventure day." }
                ],
            };

        case "is-ladyboy-cabaret-worth-it-chiang-mai":
            return {
                title: "Is the Ladyboy Cabaret Dinner Show Worth It in Chiang Mai?",
                description: "An honest look at the Ladyboy Cabaret show with stories and dinner in Chiang Mai.",
                heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789706355/tours/chiang-mai/tours/chiang-mai_1789706355166_0.jpg",
                sections: [
                    { title: "The Short Answer", content: "This cabaret show bundles elaborate costumes, music, and personal stories into one evening with dinner, a genuinely different format from Chiang Mai's temple-focused daytime sightseeing and a lively alternative to a quiet dinner out.", tourCard: { slug: "chiang-mai-guided-tour", title: "Chiang Mai: Ladyboy Cabaret – Stories, Dinner and Sparkle", description: "A Ladyboy Cabaret dinner show with stories and performances.", price: "From $49", duration: "4 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789706355/tours/chiang-mai/tours/chiang-mai_1789706355166_0.jpg" } },
                    { title: "Practical Tips", content: "Book ahead for a good table, since dinner and show seating is often limited to a set number of guests per night." }
                ],
                faqs: [
                    { q: "Is the Ladyboy Cabaret dinner show worth it in Chiang Mai?", a: "Yes, as a genuinely lively evening alternative to the city's daytime temple sightseeing, bundling dinner and a show in one booking." }
                ],
            };

        case "is-crystal-bead-bracelet-workshop-worth-it-chiang-mai":
            return {
                title: "Is the Crystal Bead DIY Bracelet Workshop Worth It in Chiang Mai?",
                description: "An honest look at the crystal bead DIY bracelet workshop in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/crystal-bead-diy-bracelet-workshop-with-shuttle-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A relaxed, low-commitment craft workshop where you design and assemble your own crystal bead bracelet, worth it as a short, easy activity between temple visits rather than a major cultural experience.", tourCard: { slug: "crystal-bead-diy-bracelet-workshop-with-shuttle-in-chiang-mai", title: "Crystal Bead DIY Bracelet Workshop with Shuttle in Chiang Mai", description: "A hands-on crystal bead bracelet-making workshop with shuttle service.", price: "From $33", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/crystal-bead-diy-bracelet-workshop-with-shuttle-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Confirm the shuttle pickup location in advance, since it's included but timing can vary by hotel area." }
                ],
                faqs: [
                    { q: "Is the crystal bead DIY bracelet workshop worth it in Chiang Mai?", a: "Yes, as a relaxed, easy craft activity to slot between temple visits, though it's a short session rather than a major cultural experience." }
                ],
            };

        case "is-canal-tour-herb-garden-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Mai Canal Tour with Thai Herb Garden Worth It?",
                description: "An honest look at the Chiang Mai canal tour with local life and a Thai herb garden stop.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/chiang-mai-2-hr-canal-tour-local-life-and-thai-herb-garden-by-local-operator/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This tour moves along Chiang Mai's canals to show everyday local life away from the temple circuit, pairing it with a stop at a Thai herb garden, worth it for travelers who want a slower, more local-feeling morning than the standard sightseeing route.", tourCard: { slug: "chiang-mai-2-hr-canal-tour-local-life-and-thai-herb-garden-by-local-operator", title: "Chiang Mai 2-Hr Canal Tour: Local Life and Thai Herb Garden", description: "A guided canal tour covering local life and a Thai herb garden.", price: "From $25", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/chiang-mai-2-hr-canal-tour-local-life-and-thai-herb-garden-by-local-operator/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Ask about the herbs used in the garden stop — many have traditional medicinal uses worth learning about beyond just seeing them." }
                ],
                faqs: [
                    { q: "Is the Chiang Mai canal tour with Thai herb garden worth it?", a: "Yes, it's a slower, genuinely local-feeling morning, distinct from the city's standard temple-focused sightseeing route." }
                ],
            };

        case "is-pha-chor-grand-canyon-worth-it-chiang-mai":
            return {
                title: "Is the Pha Chor Nature Trail & Chiang Mai Grand Canyon Water Park Worth It?",
                description: "An honest look at the Pha Chor nature trail and Chiang Mai Grand Canyon water park tour.",
                heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784887324/tours/pha-chor-nature-trail-chiang-mai-grand-canyon-water-park/img_0.jpg",
                sections: [
                    { title: "The Short Answer", content: "Pha Chor's eroded sandstone canyon landscape is a genuinely striking, lesser-known natural feature, paired here with the Grand Canyon water park's cliff-jumping and swimming, worth it for travelers who want an active, scenic day away from the temple circuit.", tourCard: { slug: "pha-chor-nature-trail-mae-wang-national-park-guided-tour", title: "Pha Chor Nature Trail & Chiang Mai Grand Canyon Water Park", description: "A guided tour combining the Pha Chor nature trail and Grand Canyon water park.", price: "From $76", duration: "8 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1784887324/tours/pha-chor-nature-trail-chiang-mai-grand-canyon-water-park/img_0.jpg" } },
                    { title: "Practical Tips", content: "Bring swimwear and a change of clothes for the water park portion, and check current water levels and safety rules before any cliff jumping." }
                ],
                faqs: [
                    { q: "Is the Pha Chor nature trail and Grand Canyon water park tour worth it?", a: "Yes, for an active, scenic day combining a striking natural landscape with swimming, a genuine change of pace from Chiang Mai's temple circuit." }
                ],
            };

        case "is-michelin-gastronomic-tour-worth-it-chiang-mai":
            return {
                title: "Is the Michelin Guide Gastronomic Tour Worth It in Chiang Mai?",
                description: "An honest look at the Michelin Guide gastronomic tour in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/michelin-guide-gastronomic-tour-in-chiang-mai-by-local-operator/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This tour is built around Michelin-recognized stalls and restaurants specifically, worth it for travelers who want a curated, vetted food itinerary rather than hunting down Bib Gourmand spots themselves, though expect the queues and name-recognition pricing that comes with Michelin-listed places.", tourCard: { slug: "michelin-guide-gastronomic-tour-in-chiang-mai-by-local-operator", title: "MICHELIN GUIDE GASTRONOMIC TOUR IN CHIANG MAI", description: "A guided food tour built around Michelin Guide-recognized spots.", price: "From $70", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/michelin-guide-gastronomic-tour-in-chiang-mai-by-local-operator/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Go hungry and pace yourself — Michelin-recognized street stalls often have the longest queues in the city, so arriving with a guide saves real waiting time." }
                ],
                faqs: [
                    { q: "Is the Michelin Guide gastronomic tour worth it in Chiang Mai?", a: "Yes, for a curated, vetted food itinerary that saves the legwork of finding Bib Gourmand spots yourself." }
                ],
            };

        case "is-old-city-walking-tour-worth-it-chiang-mai":
            return {
                title: "Is the Old City Walking Tour with Temples and History Worth It?",
                description: "An honest look at the guided old city walking tour covering temples and history in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/my-1317039/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Chiang Mai's moated old city packs over 30 temples into roughly one square kilometer, and a guided walking tour explains the history behind what you'd otherwise just be photographing, worth it specifically for first-time visitors wanting context before exploring on their own.", tourCard: { slug: "old-city-walking-tour-with-temples-and-history-in-chiang-mai", title: "Old City Walking Tour with Temples and History in Chiang Mai", description: "A guided walking tour of Chiang Mai's old city temples and history.", price: "From $39", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/my-1317039/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Wear comfortable shoes and modest clothing covering shoulders and knees, since the route goes in and out of active temples." }
                ],
                faqs: [
                    { q: "Is the old city walking tour worth it in Chiang Mai?", a: "Yes, especially for first-time visitors who want historical context before exploring the old city's temples on their own." }
                ],
            };

        case "is-herbal-ball-workshop-worth-it-chiang-mai":
            return {
                title: "Is the Herbal Tea, Thai Inhaler and Massage Ball Workshop Worth It?",
                description: "An honest look at the herbal tea, Thai inhaler, and massage ball-making workshop in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/my-665527/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This hands-on workshop teaches traditional northern Thai herbal remedies — blending your own tea, inhaler, and compress ball — worth it specifically for travelers wanting a genuine craft skill and souvenir to take home rather than a passive demonstration.", tourCard: { slug: "herbal-tea-thai-inhaler-and-massage-ball-workshop-in-chiang-mai", title: "Herbal Tea, Thai Inhaler and Massage Ball Workshop in Chiang Mai", description: "A hands-on workshop making herbal tea, a Thai inhaler, and a massage ball.", price: "From $36", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/my-665527/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A good rainy-day or midday-heat activity, since it's entirely indoors and short." }
                ],
                faqs: [
                    { q: "Is the herbal workshop worth it in Chiang Mai?", a: "Yes, for a genuine hands-on craft and a real souvenir, rather than watching a passive demonstration." }
                ],
            };

        case "is-historic-old-city-bike-tour-worth-it-chiang-mai":
            return {
                title: "Is the Historic Old City Bike Tour Worth It in Chiang Mai?",
                description: "An honest look at the morning or night bike tour through Chiang Mai's historic old city.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/my-1201547/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Covering the old city by bike rather than on foot or by tuk-tuk lets you reach more temples and back streets within the same window, worth it specifically for travelers wanting a more active, flexible pace than a walking or motorized tour.", tourCard: { slug: "historic-old-city-bike-tour-morning-or-night-in-chiang-mai", title: "Historic Old City Bike Tour - Morning or Night in Chiang Mai", description: "A bike tour of Chiang Mai's historic old city, available morning or night.", price: "From $48", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/my-1201547/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Pick the night option if you want to avoid the midday heat and see the old city's temples lit up instead." }
                ],
                faqs: [
                    { q: "Is the old city bike tour worth it in Chiang Mai?", a: "Yes, for travelers wanting a more active, flexible way to cover more ground than a walking or tuk-tuk tour." }
                ],
            };

        case "is-local-food-markets-walking-tour-worth-it-chiang-mai":
            return {
                title: "Is the Local Food and Markets Guided Walking Tour Worth It?",
                description: "An honest look at the daytime local food and markets walking tour in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/my-723228/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This daytime walking tour through local markets covers a genuinely different angle than the city's popular night tuk-tuk food tour, worth it specifically for travelers who want to see how northern Thai ingredients are actually bought and prepared, not just eat the finished dishes after dark.", tourCard: { slug: "local-food-and-markets-guided-walking-tour-in-chiang-mai", title: "Local Food and Markets Guided Walking Tour in Chiang Mai", description: "A guided daytime walking tour through Chiang Mai's local food markets.", price: "From $31", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/my-723228/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Come with an appetite — most guides have you taste multiple items straight from the market stalls as you go." }
                ],
                faqs: [
                    { q: "Is the local food and markets walking tour worth it in Chiang Mai?", a: "Yes, especially if you want to see how northern Thai food is actually sourced and prepared, not just eat it at night." }
                ],
            };

        case "is-pai-sticky-waterfalls-tour-worth-it-chiang-mai":
            return {
                title: "Is the Pai 2-Day Tour with Sticky Waterfalls Worth It from Chiang Mai?",
                description: "An honest look at the Pai 2-day tour with Sticky Waterfalls from Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/pai-2-day-tour-with-sticky-waterfalls-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Pai's laid-back mountain-valley atmosphere and famous 762-curve drive give a genuinely different pace and scenery from Chiang Mai itself, and a 2-day format makes the long drive worthwhile, worth it for travelers wanting the classic northern Thailand road trip experience.", tourCard: { slug: "pai-2-day-tour-with-sticky-waterfalls-in-chiang-mai", title: "Pai 2-Day Tour with Sticky Waterfalls in Chiang Mai", description: "A 2-day tour to Pai with a Sticky Waterfalls stop from Chiang Mai.", price: "From $543", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/pai-2-day-tour-with-sticky-waterfalls-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Take motion sickness medication seriously before the drive — the road to Pai genuinely has 762 curves." }
                ],
                faqs: [
                    { q: "Is the Pai 2-day tour worth it from Chiang Mai?", a: "Yes, for travelers wanting the classic laid-back mountain-valley road trip experience that Chiang Mai itself doesn't offer." }
                ],
            };

        case "is-chiang-dao-caves-trek-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Dao Caves and Jungle Trek Worth It from Chiang Mai?",
                description: "An honest look at the Chiang Dao Caves and jungle trek with lunch from Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/chiang-dao-caves-and-jungle-trek-with-lunch-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Chiang Dao's limestone cave system paired with a jungle trek gives a genuinely different underground-and-forest day than Chiang Mai's usual waterfall and elephant circuit, worth it for travelers wanting cave exploration alongside their trekking.", tourCard: { slug: "chiang-dao-caves-and-jungle-trek-with-lunch-in-chiang-mai", title: "Chiang Dao Caves and Jungle Trek with Lunch in Chiang Mai", description: "A tour combining Chiang Dao Caves and a jungle trek with lunch.", price: "From $264", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/chiang-dao-caves-and-jungle-trek-with-lunch-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a flashlight or headlamp, since parts of the Chiang Dao cave system go beyond the lit main chambers." }
                ],
                faqs: [
                    { q: "Is the Chiang Dao Caves and jungle trek worth it from Chiang Mai?", a: "Yes, for travelers wanting genuine cave exploration alongside their trekking, distinct from the usual waterfall circuit." }
                ],
            };

        case "is-mae-kampong-village-trek-worth-it-chiang-mai":
            return {
                title: "Is the Mae Kampong Village Trek and Food Experience Worth It?",
                description: "An honest look at the Mae Kampong Village trek and local food experience from Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mae-kampong-village-trek-and-local-food-experience-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Mae Kampong's misty hillside village and genuine local food give a quieter, more community-focused experience than Chiang Mai's bigger trekking operations, worth it for travelers wanting a real village visit rather than a staged hill-tribe stop.", tourCard: { slug: "mae-kampong-village-trek-and-local-food-experience-in-chiang-mai", title: "Mae Kampong Village Trek and Local Food Experience in Chiang Mai", description: "A trek and local food experience in Mae Kampong Village.", price: "From $244", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/mae-kampong-village-trek-and-local-food-experience-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Try the local coffee — Mae Kampong is known regionally for its home-grown, home-roasted beans." }
                ],
                faqs: [
                    { q: "Is the Mae Kampong Village trek worth it from Chiang Mai?", a: "Yes, for travelers wanting a genuine, community-focused village visit rather than a staged hill-tribe stop." }
                ],
            };

        case "is-karen-village-homestay-trek-worth-it-chiang-mai":
            return {
                title: "Is the Karen Village Homestay and Trek Worth It from Chiang Mai?",
                description: "An honest look at the Karen Village homestay and trek, 3 days 2 nights, from Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/karen-village-homestay-and-trek-3-day-2-night-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Staying overnight in a Karen village rather than just passing through gives a genuinely deeper cultural experience than a day-trip trek, worth it for travelers with real time who want to understand hill-tribe life beyond a quick photo stop.", tourCard: { slug: "karen-village-homestay-and-trek-3-day-2-night-in-chiang-mai", title: "Karen Village Homestay and Trek 3-Day 2-Night in Chiang Mai", description: "A 3-day, 2-night homestay and trek in a Karen village from Chiang Mai.", price: "From $845", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/karen-village-homestay-and-trek-3-day-2-night-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Pack light but bring layers, since homestay accommodation is basic and mountain nights get cool." }
                ],
                faqs: [
                    { q: "Is the Karen Village homestay and trek worth it from Chiang Mai?", a: "Yes, for travelers with real time who want a genuinely deeper cultural experience than a quick day-trip trek." }
                ],
            };

        case "is-lamphun-lampang-temples-worth-it-chiang-mai":
            return {
                title: "Is the Lamphun and Lampang Temples Tour Worth It from Chiang Mai?",
                description: "An honest look at the Lamphun and Lampang temples tour from Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lamphun-and-lampang-temples-tour-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Lamphun and Lampang hold genuinely significant Lanna-era temples that sit well outside Chiang Mai's crowded old-city circuit, worth it for travelers wanting deeper temple history without the tourist density.",
                    tourCard: { slug: "lamphun-and-lampang-temples-tour-in-chiang-mai", title: "Lamphun and Lampang Temples Tour in Chiang Mai", description: "A tour of significant Lanna-era temples in Lamphun and Lampang.", price: "From $252", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/lamphun-and-lampang-temples-tour-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Dress modestly for temple visits, since both towns' temples remain active places of worship." }
                ],
                faqs: [
                    { q: "Is the Lamphun and Lampang temples tour worth it from Chiang Mai?", a: "Yes, for travelers wanting deeper Lanna-era temple history without the crowds of Chiang Mai's old-city circuit." }
                ],
            };

        case "is-lanna-culture-thai-dress-night-safari-worth-it-chiang-mai":
            return {
                title: "Is the Lanna Culture Experience with Thai Dress and Night Safari Worth It?",
                description: "An honest look at the Lanna culture experience with Thai dress and night safari in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lanna-culture-experience-with-thai-dress-and-night-safari-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Combining traditional Lanna dress and culture with a night safari gives a genuinely varied evening mixing local heritage and wildlife, worth it for travelers wanting both in one booking rather than two separate activities.",
                    tourCard: { slug: "lanna-culture-experience-with-thai-dress-and-night-safari-in-chiang-mai", title: "Lanna Culture Experience with Thai Dress and Night Safari in Chiang Mai", description: "An evening combining Lanna culture, traditional Thai dress, and a night safari.", price: "From $202", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/lanna-culture-experience-with-thai-dress-and-night-safari-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Ask about photo opportunities in the traditional dress, since this is often the highlight most travelers want to capture." }
                ],
                faqs: [
                    { q: "Is the Lanna culture experience with Thai dress and night safari worth it?", a: "Yes, for travelers wanting both local heritage and a wildlife safari combined into one varied evening booking." }
                ],
            };

        case "is-buffalo-rice-planting-worth-it-chiang-mai":
            return {
                title: "Is the Thai Buffalo and Rice Planting Experience Worth It in Chiang Mai?",
                description: "An honest look at the Thai buffalo and rice planting experience in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/thai-buffalo-and-rice-planting-experience-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Getting hands-on with rice planting and working alongside water buffalo gives a genuinely authentic taste of rural Thai farming life, worth it for travelers wanting real agricultural experience rather than a staged photo-op farm visit.",
                    tourCard: { slug: "thai-buffalo-and-rice-planting-experience-in-chiang-mai", title: "Thai Buffalo and Rice Planting Experience in Chiang Mai", description: "A hands-on rice planting and water buffalo experience in Chiang Mai.", price: "From $194", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/thai-buffalo-and-rice-planting-experience-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Wear clothes you don't mind getting muddy, since rice planting genuinely involves standing in wet paddy fields." }
                ],
                faqs: [
                    { q: "Is the Thai buffalo and rice planting experience worth it in Chiang Mai?", a: "Yes, for travelers wanting a genuinely authentic taste of rural farming life, rather than a staged photo-op farm visit." }
                ],
            };

        case "is-3day-meditation-yoga-retreat-worth-it-chiang-mai":
            return {
                title: "Is the 3-Day Meditation, Yoga and Cultural Retreat Worth It in Chiang Mai?",
                description: "An honest look at the 3-day meditation, yoga, and cultural retreat in Chiang Mai.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/3-day-meditation-yoga-and-cultural-retreat-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Three days gives genuine time to settle into meditation and yoga practice alongside cultural immersion, worth it for travelers wanting real wellness depth rather than a single rushed class.",
                    tourCard: { slug: "3-day-meditation-yoga-and-cultural-retreat-in-chiang-mai", title: "3 Day Meditation, Yoga and Cultural Retreat in Chiang Mai", description: "A 3-day retreat combining meditation, yoga, and cultural immersion in Chiang Mai.", price: "From $622", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/3-day-meditation-yoga-and-cultural-retreat-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Come with an open schedule and few other plans, since the retreat's value comes from committing to the full 3 days rather than squeezing it between sightseeing." }
                ],
                faqs: [
                    { q: "Is the 3-day meditation and yoga retreat worth it in Chiang Mai?", a: "Yes, for travelers wanting genuine wellness depth through real time committed to practice, rather than a single rushed class." }
                ],
            };

        case "is-sheep-cafe-tour-worth-it-chiang-mai":
            return {
                title: "Is the Sheep Cafe Full-Day Tour Worth It in Chiang Mai?",
                description: "An honest look at the private full-day tour with a sheep cafe stop in Chiang Mai, a quirky animal-cafe add-on to a day of sightseeing.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-full-day-tour-with-sheep-cafe-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A sheep cafe is a genuinely quirky, low-key stop to break up a day of temples and markets, worth it for travelers wanting a lighthearted, photogenic activity rather than another heavy cultural site, especially if traveling with kids.", tourCard: { slug: "private-full-day-tour-with-sheep-cafe-in-chiang-mai", title: "Private Full-Day Tour with Sheep Cafe in Chiang Mai", description: "A private full-day sightseeing tour including a stop at a sheep cafe.", price: "From $156", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/private-full-day-tour-with-sheep-cafe-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A genuinely good fit for families with young kids looking for a lighter, animal-focused break between heavier sightseeing stops." }
                ],
                faqs: [
                    { q: "Is the sheep cafe tour worth it in Chiang Mai?", a: "Yes, as a genuinely lighthearted, photogenic break from temples and markets, especially good for families with kids." }
                ],
            };

        case "is-thai-silk-weaving-workshop-worth-it-chiang-mai":
            return {
                title: "Is the Thai Silk Weaving Workshop Worth It in Chiang Mai?",
                description: "An honest look at the Thai silk weaving workshop with lunch in Chiang Mai, a hands-on introduction to traditional textile craft.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/thai-silk-weaving-workshop-with-lunch-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Silk weaving is a genuinely significant traditional Thai craft, and this hands-on workshop with lunch included gives real insight into a skill that takes locals years to master, worth it for travelers wanting a deeper textile-focused cultural activity.", tourCard: { slug: "thai-silk-weaving-workshop-with-lunch-in-chiang-mai", title: "Thai Silk Weaving Workshop with Lunch in Chiang Mai", description: "A hands-on Thai silk weaving workshop with lunch included.", price: "From $150", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/thai-silk-weaving-workshop-with-lunch-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Don't expect to master the craft in one session — the real value is genuine appreciation for the skill involved, not a finished masterpiece." }
                ],
                faqs: [
                    { q: "Is the Thai silk weaving workshop worth it in Chiang Mai?", a: "Yes, for a genuinely deeper, hands-on appreciation of a significant traditional Thai craft, with lunch included." }
                ],
            };

        case "is-horse-riding-wooden-temple-worth-it-chiang-mai":
            return {
                title: "Is the Horse Riding Lesson and Wooden Temple Tour Worth It in Chiang Mai?",
                description: "An honest look at the horse riding lesson and wooden temple tour in Chiang Mai, combining a riding lesson with a visit to a distinctive temple.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/horse-riding-lesson-and-wooden-temple-tour-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Pairing a genuine horse riding lesson with a visit to one of the region's distinctive wooden temples gives a combination of activity and culture that most Chiang Mai itineraries don't offer together, worth it for travelers wanting variety in a single outing.", tourCard: { slug: "horse-riding-lesson-and-wooden-temple-tour-in-chiang-mai", title: "Horse Riding Lesson and Wooden Temple Tour in Chiang Mai", description: "A horse riding lesson combined with a visit to a wooden temple in Chiang Mai.", price: "From $163", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/horse-riding-lesson-and-wooden-temple-tour-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "No prior riding experience is needed — this is a genuine lesson for beginners, not an assumed-skill trail ride." }
                ],
                faqs: [
                    { q: "Is the horse riding and wooden temple tour worth it in Chiang Mai?", a: "Yes, for travelers wanting genuine variety, combining a real beginner-friendly riding lesson with a distinctive temple visit in one outing." }
                ],
            };

        case "is-slow-boat-luang-prabang-worth-it-chiang-mai":
            return {
                title: "Is the Slow Boat to Luang Prabang Worth It from Chiang Mai?",
                description: "An honest look at the 2-day, 1-night slow boat journey from Chiang Mai to Luang Prabang, Laos.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-1-night-slow-boat-to-luang-prabang-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This classic slow boat journey down the Mekong gives a genuinely scenic, unhurried way to cross from Thailand into Laos, worth it specifically for travelers continuing their trip into Laos who want the journey itself to be part of the experience rather than just a flight.", tourCard: { slug: "2-day-1-night-slow-boat-to-luang-prabang-in-chiang-mai", title: "2-Day, 1-Night Slow Boat to Luang Prabang in Chiang Mai", description: "A 2-day, 1-night slow boat journey from Chiang Mai to Luang Prabang, Laos.", price: "From $136", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-1-night-slow-boat-to-luang-prabang-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a cushion and something to read — the boat is genuinely slow-paced by design, and comfort on board varies by operator." }
                ],
                faqs: [
                    { q: "Is the slow boat to Luang Prabang worth it from Chiang Mai?", a: "Yes, specifically for travelers continuing into Laos who want a genuinely scenic, unhurried river journey rather than a quick flight." }
                ],
            };

        case "is-diy-skincare-workshop-worth-it-chiang-mai":
            return {
                title: "Is the DIY Natural Skincare and Aromatherapy Workshop Worth It in Chiang Mai?",
                description: "An honest look at Chiang Mai's DIY natural skincare and aromatherapy workshop, a hands-on wellness craft activity.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/diy-natural-skincare-and-aromatherapy-workshop-in-chiang-mai/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Making your own natural skincare products with local herbs and essential oils gives a genuinely practical, take-home wellness activity, worth it for travelers wanting a calm, hands-on break from Chiang Mai's more physically demanding jungle and trekking tours.", tourCard: { slug: "diy-natural-skincare-and-aromatherapy-workshop-in-chiang-mai", title: "DIY Natural Skincare and Aromatherapy Workshop in Chiang Mai", description: "A hands-on workshop making natural skincare products with local herbs and essential oils.", price: "From $105", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/diy-natural-skincare-and-aromatherapy-workshop-in-chiang-mai/img0/1600.webp" } },
                    { title: "Practical Tips", content: "You'll leave with genuinely usable products, so this makes a more practical souvenir than typical trinkets." }
                ],
                faqs: [
                    { q: "Is the DIY natural skincare workshop worth it in Chiang Mai?", a: "Yes, for a genuinely calm, hands-on wellness activity with practical take-home products, a good break from the city's more physical adventure tours." }
                ],
            };

        case "is-paramotor-gokart-sticky-waterfall-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Mai Paramotor, Go-Kart and Sticky Waterfall Adventure Worth It?",
                description: "An honest look at Chiang Mai's combo adventure day covering paramotor flying, go-karting, and the Sticky Waterfall.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want genuine variety in one day — this combines a paramotor flight (powered paragliding) with go-karting and a stop at the famously grippy Sticky Waterfall, three distinct activity types most tours don't combine.",
                    tourCard: { slug: "chiang-mai-paramotor-go-kart-and-sticky-waterfall-adventure-by-local-operator", title: "Chiang Mai Paramotor, Go-Kart and Sticky Waterfall Adventure by Local Operator", description: "A combo adventure day in Chiang Mai covering paramotor flying, go-karting, and the Sticky Waterfall.", price: "From $366", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "The paramotor flight is weather-dependent, so have a flexible schedule in case conditions push the flight to a different time." }
                ],
                faqs: [
                    { q: "Is the paramotor, go-kart and Sticky Waterfall adventure worth it in Chiang Mai?", a: "Yes, for travelers wanting genuine variety across three distinct activities most tours don't combine." }
                ],
            };

        case "is-mountain-buggy-adventure-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Mai Mountain Buggy Adventure Tour Worth It?",
                description: "An honest look at Chiang Mai's mountain buggy adventure tour through rugged terrain.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want more power and stability than a standard ATV — mountain buggies handle rugged mountain terrain with a sturdier build, giving a genuinely different off-road feel than the city's more common ATV tours.",
                    tourCard: { slug: "mountain-buggy-adventure-tour-in-chiang-mai", title: "Mountain Buggy Adventure Tour in Chiang Mai", description: "A mountain buggy off-road adventure tour through rugged terrain in Chiang Mai.", price: "From $287", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Wear clothes you don't mind getting muddy — mountain buggy routes often hit wetter, rougher terrain than standard ATV trails." }
                ],
                faqs: [
                    { q: "Is the mountain buggy adventure tour worth it in Chiang Mai?", a: "Yes, for travelers wanting a sturdier, more powerful off-road vehicle than a standard ATV on rugged mountain terrain." }
                ],
            };

        case "is-lahu-village-waterfall-trek-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Mai Lahu Village and Waterfall Trek Worth It?",
                description: "An honest look at Chiang Mai's full-day tour combining a Lahu hill tribe village visit with a waterfall trek.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, for travelers wanting genuine hill tribe cultural exposure alongside nature — the Lahu are one of several distinct ethnic minority groups in northern Thailand, and pairing a village visit with a waterfall trek gives both cultural and scenic payoff.",
                    tourCard: { slug: "full-day-tour-of-lahu-village-and-waterfall-trek-in-chiang-mai", title: "Full-Day Tour of Lahu Village and Waterfall Trek in Chiang Mai", description: "A full-day tour combining a Lahu hill tribe village visit with a waterfall trek in Chiang Mai.", price: "From $225", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "Approach the village visit with genuine respect and curiosity — ask your guide how the tour supports the local community rather than treating it as a photo stop." }
                ],
                faqs: [
                    { q: "Is the Lahu village and waterfall trek worth it in Chiang Mai?", a: "Yes, for travelers wanting genuine hill tribe cultural exposure combined with a scenic waterfall trek." }
                ],
            };

        case "is-chiang-rai-golden-triangle-kayan-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Rai Temples, Golden Triangle and Kayan Tour Worth It?",
                description: "An honest look at the Chiang Rai day tour covering temples, the Golden Triangle, and a Kayan long-neck village.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want Chiang Rai's major themes in one day — this covers its famous temples, the historic Golden Triangle border region, and a Kayan long-neck village, three genuinely distinct stops that would otherwise mean separate trips.",
                    tourCard: { slug: "chiang-rai-temples-golden-triangle-and-kayan", title: "Chiang Rai Temples, Golden Triangle and Kayan", description: "A day tour covering Chiang Rai's temples, the Golden Triangle, and a Kayan long-neck village.", price: "From $225", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Chiang Rai is roughly 3 hours each way from Chiang Mai, so this makes for a genuinely long day — start early to make the most of it." }
                ],
                faqs: [
                    { q: "Is the Chiang Rai temples, Golden Triangle and Kayan tour worth it from Chiang Mai?", a: "Yes, for travelers wanting Chiang Rai's major cultural and historical themes covered in a single, if long, day trip." }
                ],
            };

        case "is-self-drive-scooter-backroad-tour-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Mai Full-Day Guided Backroad Self-Drive Scooter Tour Worth It?",
                description: "An honest look at Chiang Mai's guided self-drive scooter tour through countryside backroads.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want the freedom of riding yourself rather than being driven — this gives you your own scooter with a guide leading the route through countryside backroads, a more independent feel than a van or jeep tour.",
                    tourCard: { slug: "chiang-mai-full-day-guided-backroad-self-drive-scooter-tour-by-local-operator", title: "Chiang Mai Full-Day Guided Backroad Self-Drive Scooter Tour by Local Operator", description: "A full-day guided self-drive scooter tour through Chiang Mai's countryside backroads.", price: "From $152", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "You'll need a valid driving license and some scooter experience — this isn't suited to complete first-time riders given the backroad terrain." }
                ],
                faqs: [
                    { q: "Is the self-drive scooter backroad tour worth it in Chiang Mai?", a: "Yes, for confident riders wanting the independence of riding themselves through countryside backroads with a guide leading the way." }
                ],
            };

        case "is-silver-ring-workshop-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Mai Silver Ring Workshop with Shuttle and Dessert Worth It?",
                description: "An honest look at Chiang Mai's hands-on silver ring-making workshop, including shuttle and dessert.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a wearable souvenir you genuinely made yourself — this workshop teaches traditional silversmithing techniques to craft your own ring, with shuttle transport and dessert included.",
                    tourCard: { slug: "silver-ring-workshop-with-shuttle-and-dessert-in-chiang-mai", title: "Silver Ring Workshop with Shuttle and Dessert in Chiang Mai", description: "A hands-on silver ring-making workshop in Chiang Mai with shuttle and dessert.", price: "From $97", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "Expect genuine hands-on time with tools and metal — allow extra time if you want a more detailed design rather than a simple band." }
                ],
                faqs: [
                    { q: "Is the silver ring workshop worth it in Chiang Mai?", a: "Yes, for travelers wanting a genuinely wearable souvenir they crafted themselves using traditional silversmithing techniques." }
                ],
            };

        case "is-fabric-tie-dye-workshop-worth-it-chiang-mai":
            return {
                title: "Is the Chiang Mai Local Fabric Tie-Dye Workshop Worth It?",
                description: "An honest look at Chiang Mai's hands-on local fabric tie-dye workshop with hotel pickup.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, for a genuinely creative, low-key activity distinct from Chiang Mai's usual jungle and elephant tours — this workshop teaches traditional tie-dye techniques using local fabric, with hotel pickup included, and you take home what you make.",
                    tourCard: { slug: "local-fabric-tie-dye-workshop-with-hotel-pickup-in-chiang-mai", title: "Local Fabric Tie-Dye Workshop with Hotel Pickup in Chiang Mai", description: "A hands-on local fabric tie-dye workshop in Chiang Mai with hotel pickup.", price: "From $87", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Wear clothes you don't mind getting dye on, since this is a genuinely hands-on craft activity, not a clean demonstration." }
                ],
                faqs: [
                    { q: "Is the fabric tie-dye workshop worth it in Chiang Mai?", a: "Yes, for travelers wanting a creative, hands-on activity and a genuine handmade souvenir to take home." }
                ],
            };

        case "is-lamphun-local-train-worth-it-chiang-mai":
            return {
                title: "Is the Lamphun by Local Train: Temples and Local Food Tour Worth It?",
                description: "An honest look at the Lamphun day trip by local train, covering temples and local food in Chiang Mai.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a genuinely local way to travel rather than a tourist van — taking the actual local train to Lamphun, one of Thailand's oldest cities, gives real insight into everyday Thai rail travel alongside the temple and food stops.",
                    tourCard: { slug: "lamphun-by-local-train-temples-and-local-food-in-chiang-mai", title: "Lamphun by Local Train: Temples and Local Food in Chiang Mai", description: "A day trip to Lamphun by local train, covering temples and local food.", price: "From $120", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "Local trains run on a fixed, less frequent schedule than tourist vans, so confirm timing works with the rest of your day." }
                ],
                faqs: [
                    { q: "Is the Lamphun local train tour worth it from Chiang Mai?", a: "Yes, for travelers wanting a genuinely local rail experience alongside Lamphun's ancient temples and food." }
                ],
            };

        case "is-chiangdao-caving-kayaking-worth-it-chiang-mai":
            return {
                title: "Is the Full-Day Chiang Dao Caving and Jungle Kayaking Tour Worth It?",
                description: "An honest look at Chiang Mai's full-day Chiang Dao caving and jungle kayaking adventure.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want genuine underground exploration combined with river adventure — Chiang Dao's caves are among the most extensive in northern Thailand, and pairing them with jungle kayaking gives a full day of real physical activity beyond standard trekking.",
                    tourCard: { slug: "full-day-chiang-dao-caving-and-jungle-kayaking-in-chiang-mai", title: "Full-Day Chiang Dao Caving and Jungle Kayaking in Chiang Mai", description: "A full-day caving and jungle kayaking adventure at Chiang Dao from Chiang Mai.", price: "From $104", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Bring a headlamp or confirm one is provided — parts of Chiang Dao's cave system go genuinely deep with limited ambient light." }
                ],
                faqs: [
                    { q: "Is the Chiang Dao caving and jungle kayaking tour worth it in Chiang Mai?", a: "Yes, for travelers wanting genuine underground cave exploration combined with river kayaking in one active day." }
                ],
            };

        default:
            return null;
    }
}
