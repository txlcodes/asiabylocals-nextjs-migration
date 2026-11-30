// Krabi authority pages (2026-08). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getThailandInfoContent() -> getCityInfoContent().
import type { CityInfoData } from './cityInfoContent';

const IMG = {
    tigerCave: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364390/asiabylocals/tours/krabi-602-krabi-tiger-cave-temple-emerald-pool-and-hot-springs-tour/hq_tour_img_1.jpg",
    fourIsland: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364587/asiabylocals/tours/krabi-620-krabi-classic-4-island-tour-with-snorkeling-hotel-pickup/hq_tour_img_1.jpg",
    hongIsland: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364536/asiabylocals/tours/krabi-615-krabi-hong-islands-speedboat-tour-with-lunch-snorkeling/hq_tour_img_1.jpg",
    kayak: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364493/asiabylocals/tours/krabi-611-krabi-ao-thalane-mangrove-kayaking-tour-with-pickup/hq_tour_img_1.jpg",
    emerald: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364651/asiabylocals/tours/krabi-625-krabi-emerald-pool-and-hot-spring-waterfall-with-atv-riding/hq_tour_img_1.jpg",
    phiPhi: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364413/asiabylocals/tours/krabi-604-from-krabi-phi-phi-early-bird-4-islands-by-speedboat/hq_tour_img_1.jpg",
    cooking: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364546/asiabylocals/tours/krabi-616-krabi-traditional-thai-cooking-class-with-local-chef/hq_tour_img_1.jpg",
    crystalLake: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364450/asiabylocals/tours/krabi-607-krabi-klong-root-crystal-lake-kayaking-tour/hq_tour_img_1.jpg",
};

const CARD = {
    fourIsland: { slug: "phra-nang-cave-beach-boat-tour", title: "Krabi Classic 4-Island Tour with Snorkelling", description: "Phra Nang Cave Beach, Chicken Island, Tup and Poda — the signature Krabi day, with hotel pickup and snorkelling stops.", price: "From $36", duration: "8 hours", image: IMG.fourIsland },
    fourIslandLongtail: { slug: "chicken-island-guided-tour", title: "4 Islands & Krabi's Separated Sea by Longtail Boat", description: "The Talay Waek sandbar at low tide, by traditional longtail — the slower, more atmospheric version of the classic circuit.", price: "From $21", duration: "7 hours", image: IMG.fourIsland },
    hong: { slug: "hong-island-boat-tour", title: "Hong Islands Speedboat Tour with Lunch & Snorkelling", description: "The enclosed emerald lagoon and Hong Island's beach — quieter than the 4-island circuit and arguably prettier.", price: "From $33", duration: "8 hours", image: IMG.hongIsland },
    tigerCave: { slug: "tiger-cave-temple-spiritual-tour", title: "Tiger Cave Temple, Emerald Pool & Hot Springs", description: "The 1,260-step climb to the summit Buddha, then the jungle pools — Krabi's whole inland day in one trip.", price: "From $43", duration: "8 hours", image: IMG.tigerCave },
    phiPhi: { slug: "maya-bay-adventure-boat-tour", title: "Phi Phi Early Bird & 4 Islands by Speedboat", description: "Reach Maya Bay ahead of the Phuket fleet, then the Krabi islands on the way home.", price: "From $88", duration: "9 hours", image: IMG.phiPhi },
    kayak: { slug: "ao-thalane-guided-tour", title: "Ao Thalane Mangrove Kayaking Tour", description: "Paddle the tidal channels between limestone karsts — the quietest, most local half-day in Krabi.", price: "From $27", duration: "4 hours", image: IMG.kayak },
    emerald: { slug: "hot-spring-waterfall-guided-tour", title: "Emerald Pool & Hot Spring Waterfall with ATV", description: "Krabi's inland jungle: the mineral-blue Emerald Pool and the tiered hot-spring waterfall.", price: "From $74", duration: "7 hours", image: IMG.emerald },
    cooking: { slug: "ao-nang-cooking-food-tour", title: "Traditional Thai Cooking Class with a Local Chef", description: "Market tour then southern Thai dishes cooked from scratch — the best rainy-afternoon insurance in Krabi.", price: "From $48", duration: "4 hours", image: IMG.cooking },
    crystalLake: { slug: "crystal-lake-mini-tour", title: "Klong Root Crystal Lake Kayaking Tour", description: "A spring-fed lake so clear the kayaks look like they're floating on air — and almost no tourists.", price: "From $29", duration: "2.5 hours", image: IMG.crystalLake },
    sunrise: { slug: "poda-island-sunrise-tour", title: "Phi Phi Beat-the-Crowds with Poda Breakfast at Sunrise", description: "Leave before dawn, eat breakfast on Poda Island, and hit Maya Bay before the day fleet arrives.", price: "From $96", duration: "11 hours", image: IMG.phiPhi },
};

export function getKrabiInfoContent(slug: string): CityInfoData | null {
    switch (slug) {

        case "best-time-to-visit-krabi":
            return {
                title: "Best Time to Visit Krabi: Month-by-Month Weather & Sea Guide (2026)",
                description: "November–March is Krabi's dry season with calm seas and every island tour running. Month-by-month weather, monsoon truths, rock-climbing season and honest pricing.",
                heroImage: IMG.hongIsland,
                sections: [
                    {
                        title: "The Short Answer: November to March",
                        icon: "Star",
                        content: "Krabi sits on the **Andaman coast**, which means its year is governed by the same southwest monsoon that shapes [Phuket's seasons](/thailand/phuket/best-time-to-visit-phuket) — and the difference between the two halves of the year is bigger here than most visitors expect, because almost everything worth doing in Krabi happens on or beside the water.\n\n**Dry season (November–March)** is when Krabi is at its best and it isn't close. The sea flattens, visibility for snorkelling climbs, and every island trip — the [4 Islands](/thailand/krabi/krabi-4-islands-tour-guide), Hong Islands, Phi Phi — runs daily and reliably. Days sit at 28–33°C with low humidity, the limestone karsts stand against blue rather than grey, and the longtail boats to [Railay](/thailand/krabi/railay-beach-krabi) run without drama.\n\n**Green season (May–October)** brings rain, wind and rough Andaman seas. Some island departures are cancelled at short notice, longtail crossings to Railay get bumpy or stop, and the west-facing beaches can fly red flags. In exchange: hotel rates fall 40–60%, the karst scenery turns spectacularly green, waterfalls run hard, and you can have Ao Nang in something close to peace.\n\n**The sweet spot** is **late November to February**. December–January is peak everything; **November** and **March** are the value edges of the good season — dry enough to be safe, cheap enough to notice.\n\nOne genuinely useful quirk: **Krabi's inland attractions are weather-proof**. The [Tiger Cave Temple](/thailand/krabi/tiger-cave-temple-krabi), Emerald Pool, hot springs and mangrove kayaking all work in the wet, which makes a rainy Krabi trip salvageable in a way a rainy island-only trip isn't.",
                        tourCard: CARD.hong,
                    },
                    {
                        title: "Month by Month on the Andaman",
                        icon: "Clock",
                        content: "**November** — The turn, and the connoisseur's month. Rain drops away, the sea settles, the landscape is still monsoon-green rather than dry-season brown, and peak pricing hasn't arrived. Loy Krathong floats on the Ao Nang beachfront.\n\n**December** — Perfect conditions and the year's biggest crowds. Christmas–New Year sees rates double or worse, and the 4 Islands circuit is genuinely busy. Book 6+ weeks ahead.\n\n**January** — Arguably the best all-round month: dry, calm, excellent underwater visibility, and crowds easing after the first week.\n\n**February** — Dry-season reliability at its most consistent, lowest rainfall of the year. Prime rock-climbing conditions on Railay's walls.\n\n**March** — Still excellent and heating up; sea temperature peaks around 30°C. Prices soften late in the month. The last safe month for locked-in island plans.\n\n**April** — Hottest month (34–36°C) and the transition. Seas usually stay workable until late April, and **Songkran (April 13–15)** is a genuinely fun, low-key affair in Ao Nang and Krabi Town compared to the city chaos.\n\n**May–June** — The monsoon establishes. Rain in bursts, building swell, first cancellations. Prices drop sharply and the value is real if you stay flexible.\n\n**July–August** — Mid-monsoon. Daily rain, choppy crossings, some tours consolidated or cancelled. European summer keeps Ao Nang moderately busy regardless.\n\n**September–October** — The wettest, quietest, cheapest weeks. Many longtail operators pause, some Railay resorts close for maintenance, and a beach-first trip is a gamble. Inland Krabi, though, is at its most beautiful — waterfalls at full volume, jungle at maximum green."
                    },
                    {
                        title: "What Changes With the Sea: Boats, Railay and Safety",
                        icon: "AlertTriangle",
                        content: "This is the part that separates Krabi planning from a generic beach holiday: **your access to most of Krabi depends on small boats.**\n\n**Railay is boat-only.** The limestone headlands cut it off from the road network entirely, so the only way in is a longtail from Ao Nang or Krabi Town's Ao Nam Mao pier. In dry season that's a routine 15-minute hop. In green season, rough water can delay or suspend crossings, and longtails wait to fill up — so a day trip can become an unplanned overnight. If you're staying on Railay during the monsoon, build slack around your flight day.\n\n**Island tours consolidate.** In green season, operators merge departures and cancel when the sea is bad. Two rules: book island days **early in your trip** so you have spare days to rebook, and prefer the **sheltered options** when the forecast is poor — the [Ao Thalane mangroves](/thailand/krabi/ao-thalane-guided-tour) and [Klong Root crystal lake](/thailand/krabi/crystal-lake-mini-tour) sit in protected water and run when the open sea doesn't.\n\n**Red flags mean stay out.** Ao Nang and the west-facing beaches get monsoon surf and rip currents from roughly May to October. Same rule as everywhere on this coast: a rip looks *smoother* than the water beside it, and if you're caught, swim parallel to shore rather than against it.\n\n**Rock climbing** — Railay is one of the world's great sport-climbing destinations, and the season follows the same curve: **November to March** is prime, with dry rock and grippy limestone. Green-season climbing happens but wet rock and afternoon storms limit it.",
                        tourCard: CARD.kayak,
                    },
                    {
                        title: "Prices, Crowds and Booking Windows",
                        icon: "Wallet",
                        content: "Krabi is meaningfully cheaper than Phuket for equivalent quality — one of the main reasons to choose it — but the seasonal swing is just as steep.\n\n**Peak (20 Dec – 10 Jan)**: rates 2–3× the annual average, minimum-stay requirements at Railay and Klong Muang resorts, compulsory gala dinners at some properties. Book 2–3 months out.\n\n**High (November, mid-Jan – March)**: 30–50% above low season with good availability. Where most travellers should aim.\n\n**Shoulder (April, October)**: softening prices, decent-to-variable conditions, noticeably fewer people.\n\n**Low (May – September)**: 40–60% discounts. Beachfront resorts at guesthouse prices, and last-minute booking works fine.\n\n**What things cost**: guesthouse double ฿700–1,400; good 3–4 star with pool ฿1,800–3,500; Railay/Klong Muang resorts ฿4,000–12,000. A 4-Islands longtail day runs from about $21, speedboat versions $33–50, Phi Phi days $50–96. Local food ฿60–120 a dish; Ao Nang's beach-road restaurants charge double that for less.\n\n**Booking tours**: 2–4 days ahead in dry season is fine; over Christmas–New Year, book a week or more out. In green season, book with a spare day in reserve and expect at least one reshuffle.\n\nStill weighing Krabi against its neighbour? Our honest [Krabi vs Phuket comparison](/thailand/krabi/krabi-vs-phuket-which-to-visit) breaks down who each suits — and the [3-day itinerary](/thailand/krabi/krabi-3-day-itinerary) shows what a good trip actually looks like."
                    }
                ],
                faqs: [
                    { q: "What is the best month to visit Krabi?", a: "**January** is the best all-round month — dry, calm seas, excellent underwater visibility and crowds easing after the first week. **November** is the value pick: the rain has stopped and the landscape is still green, but peak pricing hasn't arrived. The broader dry season runs November–March." },
                    { q: "Is Krabi bad in the rainy season?", a: "It's a real trade-off. May–October brings rain, rough Andaman seas, cancelled island departures and occasional red flags on west-facing beaches. But hotels drop 40–60%, the scenery is at its greenest, and **Krabi's inland attractions — Tiger Cave Temple, Emerald Pool, hot springs, mangrove kayaking — all work in the wet.**" },
                    { q: "Can you still get to Railay in the monsoon?", a: "Usually, but not guaranteed. **Railay is boat-only** — limestone headlands cut it off from the road network — so rough water can delay or suspend the longtail crossings from Ao Nang. In dry season it's a routine 15-minute hop; in green season, build slack around your flight day if you're staying there." },
                    { q: "When is the best time for rock climbing in Krabi?", a: "**November to March**, when the limestone is dry and grippy. Railay is one of the world's great sport-climbing destinations, and the season follows the same curve as everything else here — green-season climbing happens, but wet rock and afternoon storms limit it badly." },
                    { q: "When is Krabi cheapest?", a: "**May to September** — hotel rates fall 40–60%, beachfront resorts go for guesthouse prices, and last-minute booking works. September and October are the absolute floor, but they're also the months when a beach-first trip is most likely to be disrupted." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "What is the best month to visit Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "January is the best all-round month — dry, calm seas, excellent visibility and easing crowds. November is the value pick. The dry season runs November–March." } },
                                { "@type": "Question", "name": "Is Krabi bad in the rainy season?", "acceptedAnswer": { "@type": "Answer", "text": "A trade-off. May–October brings rough Andaman seas and cancelled island departures, but hotels drop 40–60% and Krabi's inland attractions — Tiger Cave Temple, Emerald Pool, hot springs, mangrove kayaking — all work in the wet." } },
                                { "@type": "Question", "name": "Can you still get to Railay in the monsoon?", "acceptedAnswer": { "@type": "Answer", "text": "Usually, but not guaranteed. Railay is boat-only, so rough water can delay or suspend longtail crossings from Ao Nang. Build slack around your flight day." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'Best Months', value: 'November – March' },
                    { icon: 'AlertTriangle', label: 'Rough Seas', value: 'May – October' },
                    { icon: 'CheckCircle2', label: 'Weather-Proof', value: 'Inland: temple, pools, mangroves' }
                ]
            };

        case "railay-beach-krabi":
            return {
                title: "Railay Beach Krabi: The Complete 2026 Guide (Boat Access, Beaches & Climbing)",
                description: "Railay is a peninsula reachable only by longtail boat. The four beaches compared, the Phra Nang cave shrine, rock climbing, how to get there and whether to stay or day-trip.",
                heroImage: IMG.fourIsland,
                sections: [
                    {
                        title: "A Peninsula That Behaves Like an Island",
                        icon: "Info",
                        content: "**Railay is not an island** — and almost everyone assumes it is, because it acts like one. It's a peninsula attached to the Krabi mainland, but the attachment runs through **sheer limestone headlands** that no road has ever crossed. The result is one of the strangest and best pieces of geography in Thailand: a place ten minutes from a busy resort strip that can only be reached by boat.\n\nWhat that isolation buys you is the whole point. **No cars.** No motorbike traffic, no horns, no through-road. Just sand paths between the beaches, resorts tucked under 200-metre limestone walls, and the sound of longtail engines arriving and leaving.\n\nIt also produced Railay's second identity. Those same walls — overhanging, pocketed, absurdly featured limestone — made this one of the **world's great sport-climbing destinations** from the 1980s onward, and the climbing community that settled here gave Railay a character that's part beach resort, part climbers' village. On any morning you'll see ropes hanging off the cliffs directly behind the sunbathers.\n\nThe practical consequence for planning: Railay is a **commitment**, not a stop. Getting there means a longtail crossing, your luggage goes in a boat, and if the sea turns you may not leave on schedule. Understanding that in advance is the difference between loving it and being stranded by it.",
                        tourCard: CARD.fourIsland,
                    },
                    {
                        title: "The Four Beaches, Honestly Compared",
                        icon: "Map",
                        content: "Railay is really four separate beaches on one small peninsula, and they are not remotely equal.\n\n**Phra Nang Cave Beach** — The famous one, and deservedly. A short crescent of soft sand hemmed by a vast limestone overhang, with clear swimmable water and offshore karsts. It is genuinely one of the most beautiful beaches in Thailand. At its eastern end sits **Tham Phra Nang Nok**, the \"Princess Cave\" — a shrine to a sea goddess where local fishermen have long left **carved wooden phalluses** as offerings for a safe return and good catches. It surprises visitors; it's a serious folk-religious site, so photograph it respectfully rather than posing with the offerings. No accommodation here, so it empties in the evening.\n\n**Railay West** — The main resort beach: wide, west-facing, excellent sunsets, and where the longtails from Ao Nang land. Good swimming, the nicest resorts, the highest prices.\n\n**Railay East** — The mangrove side, and **not a swimming beach** — at low tide it's mudflat. It's the budget accommodation, bars and climbing-shop strip, plus the pier for boats from Krabi Town. Cheaper to stay, five minutes' walk to Railay West.\n\n**Tonsai Bay** — Around the headland, historically the climbers' and backpackers' enclave: rougher, cheaper, more hammocks and less polish, though it has gentrified in recent years. Reachable by boat, or on foot from Railay West at low tide via a rocky scramble.\n\n**The walk that's worth it**: the steep, muddy, rope-assisted climb from between Railay East and Phra Nang up to the **viewpoint** and the **hidden lagoon**. It's genuinely strenuous and slippery — proper shoes, not flip-flops — and the view over both bays is the best in Krabi."
                    },
                    {
                        title: "Getting There, and Whether to Stay",
                        icon: "Ticket",
                        content: "**From Ao Nang** — The standard route. Longtails leave from the Ao Nang beachfront ticket office, roughly **฿100–150 per person** each way, about 15 minutes. They depart **when full** (usually 8 passengers), so at quiet times you either wait or pay to charter. Last boats typically run until around sunset; after dark you're chartering at a premium.\n\n**From Krabi Town** — Longtails from **Ao Nam Mao pier** to Railay East, roughly ฿150, about 15 minutes.\n\n**From the airport** — Taxi to Ao Nang (about 40 min) then the boat. Allow real buffer; there is no road, and there is no fixing a missed boat.\n\n**Practicalities that catch people out**: you'll usually **wade a few steps through shin-deep water** to board and disembark, so wheeled suitcases and Railay are a poor match — soft bags travel far better. Boats stop when the sea is rough. There are ATMs on Railay but they charge heavily; bring cash.\n\n**Stay or day-trip?**\n\n**Day-trip if** you want the beaches without the logistics. Most [4-Islands tours](/thailand/krabi/krabi-4-islands-tour-guide) include Phra Nang Cave Beach anyway, which is the efficient way to see the best of it. Independent day trips work well too: boat over at 9, viewpoint climb, Phra Nang, back by 5.\n\n**Stay if** you want Railay at its best — which is **early morning and after 5 PM**, when the day-trip boats have gone and the peninsula belongs to the people sleeping there. That's the real argument for a night or two, and it's a strong one.\n\n**Don't stay if** you have an early flight the next morning, are travelling with heavy luggage or limited mobility, or are visiting in the depths of green season."
                    },
                    {
                        title: "Climbing, Costs and Etiquette",
                        icon: "CheckCircle2",
                        content: "**Rock climbing** — Railay has hundreds of bolted routes across grades, from beginner slabs to serious overhangs, on limestone that climbers travel across the world for. Half-day beginner courses run roughly **฿1,000–1,500**, full days ฿1,800–2,500, including gear and instruction. No experience needed for the intro courses, and they're one of the best-value activities in Krabi. Peak conditions are **November–March**; check operators' safety credentials and gear age rather than booking purely on price. **Deep-water soloing** — climbing unroped above the sea and dropping in — is also offered, and is exactly as committing as it sounds.\n\n**What Railay costs**: it's pricier than mainland Krabi because everything arrives by boat. Budget rooms on Railay East ฿800–1,500; Railay West resorts ฿3,500–12,000. A beer runs ฿90–120, a meal ฿150–350. Bring cash.\n\n**Etiquette and care**:\n- The **Phra Nang shrine** is an active place of worship. Look, don't pose with or touch the offerings.\n- **Monkeys** are everywhere and are practised thieves — keep bags closed, don't feed them, and don't get between a mother and an infant.\n- **The viewpoint trail** claims ankles every season. It's steep red clay with fixed ropes; it's genuinely dangerous when wet, and there's no shame in turning back.\n- Take your rubbish off the peninsula; waste management on a boat-access headland is a real problem.\n\nRailay slots naturally into day two of our [3-day Krabi itinerary](/thailand/krabi/krabi-3-day-itinerary), and if you're deciding where to base yourself, the [where to stay in Krabi guide](/thailand/krabi/where-to-stay-in-krabi) weighs Railay against Ao Nang and the quieter northern beaches.",
                        tourCard: CARD.fourIslandLongtail,
                    }
                ],
                faqs: [
                    { q: "Is Railay Beach an island?", a: "No — it's a **peninsula** attached to the Krabi mainland, but sheer limestone headlands block any road, so it's only reachable by boat. That's what gives it its no-cars, no-traffic character." },
                    { q: "How do you get to Railay Beach?", a: "By **longtail boat**: from the Ao Nang beachfront (฿100–150 per person, ~15 minutes) or from Ao Nam Mao pier near Krabi Town (~฿150). Boats leave **when full**, usually 8 passengers. Expect to wade shin-deep to board — soft bags beat wheeled suitcases." },
                    { q: "Which Railay beach is the best?", a: "**Phra Nang Cave Beach** — soft sand under a huge limestone overhang, clear swimmable water and the Princess Cave shrine. **Railay West** is the main resort beach with the best sunsets. **Railay East** is the budget/mangrove side and isn't a swimming beach. **Tonsai** is the climbers' bay." },
                    { q: "What is the cave with the wooden phalluses at Railay?", a: "**Tham Phra Nang Nok (Princess Cave)** at the end of Phra Nang Beach — a shrine to a sea goddess where fishermen have long left carved wooden phalluses as offerings for safe passage and good catches. It's an active folk-religious site; photograph it respectfully and don't handle the offerings." },
                    { q: "Should I stay on Railay or day-trip?", a: "**Day-trip** if you want the beaches without boat logistics — most 4-Islands tours include Phra Nang anyway. **Stay** if you want Railay at its best: early morning and after 5 PM, once the day boats leave and the peninsula empties. Avoid staying if you have an early flight or heavy luggage." },
                    { q: "Is Railay good for rock climbing beginners?", a: "Excellent. Half-day beginner courses run **฿1,000–1,500** including gear and instruction, with hundreds of bolted routes across all grades on world-class limestone. Peak season is November–March when the rock is dry. Check operators' safety credentials rather than booking on price alone." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "Is Railay Beach an island?", "acceptedAnswer": { "@type": "Answer", "text": "No — it's a peninsula attached to the Krabi mainland, but sheer limestone headlands block any road, so it's only reachable by boat." } },
                                { "@type": "Question", "name": "How do you get to Railay Beach?", "acceptedAnswer": { "@type": "Answer", "text": "By longtail boat from the Ao Nang beachfront (฿100–150, ~15 minutes) or Ao Nam Mao pier near Krabi Town. Boats leave when full, usually 8 passengers." } },
                                { "@type": "Question", "name": "Which Railay beach is the best?", "acceptedAnswer": { "@type": "Answer", "text": "Phra Nang Cave Beach — soft sand under a limestone overhang with clear water and the Princess Cave shrine. Railay West is the main resort beach; Railay East isn't a swimming beach." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Map', label: 'Access', value: 'Longtail boat only, ~15 min' },
                    { icon: 'Ticket', label: 'Boat Fare', value: '฿100–150 each way' },
                    { icon: 'Star', label: 'Best Beach', value: 'Phra Nang Cave Beach' }
                ]
            };

        case "krabi-4-islands-tour-guide":
            return {
                title: "Krabi 4 Islands Tour 2026: What You Actually Get (Longtail vs Speedboat)",
                description: "Poda, Chicken, Tup and Phra Nang Cave Beach — plus the Talay Waek sandbar that only appears at low tide. Longtail vs speedboat, real costs, park fees and how to dodge the crowds.",
                heroImage: IMG.fourIsland,
                sections: [
                    {
                        title: "The Four Islands, and the Fifth Thing Nobody Mentions",
                        icon: "Star",
                        content: "The **4 Islands tour** is Krabi's signature day out — as central to Krabi as the Phi Phi trip is to Phuket, and for most visitors it's the reason they came. The circuit covers:\n\n**Phra Nang Cave Beach** — On the [Railay peninsula](/thailand/krabi/railay-beach-krabi): soft sand under a vast limestone overhang, clear water, and the Princess Cave shrine with its wooden offerings. Frequently rated among Thailand's most beautiful beaches.\n\n**Chicken Island (Koh Kai)** — A limestone stack whose profile genuinely does look like a chicken's head and neck from the right angle. The snorkelling around it is the best of the day: decent coral and reliable fish.\n\n**Tup Island (Koh Tup)** and **Mor Island** — Small, low, sandy.\n\n**Poda Island** — The most spacious and relaxed stop: a broad white beach, casuarina shade, and a signature limestone tower offshore. Usually the lunch stop.\n\n**And the part that makes the tour**: at **low tide**, a sandbar surfaces and physically connects Tup, Mor and Chicken Islands, so you can **walk between islands across the seabed** with water on both sides. Thais call it **Talay Waek — \"the separated sea\"** — and it's the most photographed natural sight in Krabi.\n\nThis is the single most important planning fact on this page: **Talay Waek only exists at low tide.** A tour timed against the tide gives you four pleasant beaches. A tour timed with it gives you the thing you actually saw in the photos. Ask the operator directly what the tide is doing on your date — good ones will tell you without being pushed.",
                        tourCard: CARD.fourIsland,
                    },
                    {
                        title: "Longtail vs Speedboat: A Real Difference",
                        icon: "Info",
                        content: "This choice shapes the whole day, and it isn't just about money.\n\n**Longtail boat** — The traditional wooden boats with the long propeller shaft. Slower, open to the air, and the more atmospheric experience by a wide margin. You sit low to the water, the karsts pass at a human pace, and the boat can nose into shallow places speedboats can't. Downsides: **loud** (that engine is unmuffled), slower between stops so you cover less, and genuinely uncomfortable in choppy water. Group sizes are small. From about **$21** for a shared day — the [4 Islands and Separated Sea longtail tour](/thailand/krabi/chicken-island-guided-tour) is the classic version.\n\n**Speedboat** — Fast, covers the circuit with time to spare, handles swell far better, and usually carries more people with a proper crew, lunch and gear. Less romantic, more efficient. Typically **$33–50**, like the [classic 4-island tour with snorkelling and hotel pickup](/thailand/krabi/phra-nang-cave-beach-boat-tour).\n\n**Private charter** — A longtail for your group runs roughly ฿2,500–4,000 for the day depending on season and negotiation; you set the order and timing, which is the only way to truly beat the crowds.\n\n**Our honest steer**: if the sea is calm and you want the *experience*, take the longtail — it's the way Krabi has always done this. If you're prone to seasickness, travelling with kids, visiting in shoulder season, or want maximum stops, take the speedboat.\n\n**A note on \"private\" upsells**: some operators sell \"private\" tours that simply mean a smaller shared boat. Confirm whether it's genuinely exclusive to your group before paying the premium."
                    },
                    {
                        title: "Costs, Park Fees and What's Really Included",
                        icon: "Wallet",
                        content: "**The headline price is rarely the final price**, and the gap is almost always the national park fee.\n\nThe islands sit inside a **marine national park**, and foreign visitors pay an entrance fee of roughly **฿200–400** depending on the specific park zone your route enters. Some tours bundle it into the ticket price; many collect it in cash at the pier or on the boat. **Ask which before booking** — a ฿700 tour plus ฿400 in fees is a different proposition from a ฿900 all-in tour.\n\n**Typical all-in day cost per person**:\n- Shared longtail: **$21–35** + park fee\n- Shared speedboat: **$33–50**, more often fee-inclusive\n- Private longtail charter: ฿2,500–4,000 per boat + fees\n\n**Usually included**: boat, snorkel mask and fins, lunch (often a beach buffet or box), drinking water, life jackets, hotel pickup in Ao Nang.\n\n**Usually not**: park fees, towels, alcohol, GoPro rental, and tips.\n\n**Bring**: cash for fees and drinks, **reef-safe mineral sunscreen** (chemical sunscreens are banned in Thailand's marine parks and crews increasingly check), a dry bag, a hat, and motion-sickness tablets taken 30 minutes *before* boarding if you're prone.\n\n**Leave behind**: drones (prohibited in the national park without a permit, with a serious fine), single-use plastic where you can, and any expectation that your phone survives an unprotected boat day."
                    },
                    {
                        title: "Beating the Crowds, and When to Skip It",
                        icon: "Clock",
                        content: "The 4 Islands circuit is popular enough that timing matters more than operator choice.\n\n**The crowd pattern**: the bulk of shared boats leave Ao Nang **9:00–10:00 AM** and hit Phra Nang and Poda together late morning. The islands are busiest **11 AM – 2 PM**.\n\n**How to dodge it**:\n- Book a **sunrise or early-bird departure** — the [Phi Phi early-bird with Poda breakfast at sunrise](/thailand/krabi/poda-island-sunrise-tour) is built around exactly this logic, reaching the beaches before the fleet.\n- Take an **afternoon/sunset departure** instead: same islands, softer light, thinner crowds, and Chicken Island at sunset is genuinely lovely.\n- Charter privately and run the circuit **backwards** — start at Poda while everyone else starts at Phra Nang.\n- Go **midweek**, and avoid Thai public holidays entirely.\n\n**Consider the alternatives** — the 4 Islands is not automatically the best boat day in Krabi:\n- **[Hong Islands](/thailand/krabi/hong-island-boat-tour)** — an enclosed emerald lagoon and a superb beach, quieter than the 4-island circuit and, for many people, prettier.\n- **[Phi Phi and Maya Bay](/thailand/krabi/maya-bay-adventure-boat-tour)** — bigger, more famous, a longer day; note Maya Bay's [strict rules](/thailand/phuket/maya-bay-phuket) (no swimming in the bay, timed entry).\n- **[Ao Thalane mangrove kayaking](/thailand/krabi/ao-thalane-guided-tour)** — the antidote: quiet, sheltered, no engine noise, and it runs when the open sea doesn't.\n\n**Skip the 4 Islands entirely if** the forecast is bad (the day is miserable in rain and chop), or if you've already done Phi Phi and want variety rather than more beach-hopping. Otherwise, do it once — with the tide in your favour — and understand why it's the trip everyone books.",
                        tourCard: CARD.hong,
                    }
                ],
                faqs: [
                    { q: "What are the 4 islands in the Krabi tour?", a: "**Phra Nang Cave Beach** (on the Railay peninsula), **Chicken Island (Koh Kai)**, **Tup Island (Koh Tup)** with neighbouring Mor Island, and **Poda Island**. At low tide a sandbar surfaces connecting Tup, Mor and Chicken — the **Talay Waek** or \"separated sea\", the tour's signature sight." },
                    { q: "What is Talay Waek and when can you see it?", a: "**Talay Waek — \"the separated sea\"** — is a sandbar that surfaces at **low tide**, physically connecting Tup, Mor and Chicken Islands so you can walk between them with sea on both sides. It only exists at low tide, so ask your operator what the tide is doing on your date before booking." },
                    { q: "Longtail or speedboat for the Krabi 4 Islands tour?", a: "**Longtail** is slower, louder and far more atmospheric — the traditional way, from about $21. **Speedboat** is faster, handles swell much better and fits more stops, typically $33–50. Choose the longtail if the sea is calm and you want the experience; the speedboat if you get seasick, have kids, or want efficiency." },
                    { q: "Is there a national park fee for the Krabi 4 Islands?", a: "Yes — the islands sit in a marine national park and foreign visitors pay roughly **฿200–400** depending on the zone. Some tours include it; many collect cash at the pier. **Always confirm before booking**, since it materially changes the real price." },
                    { q: "How do you avoid crowds on the 4 Islands tour?", a: "Most shared boats leave 9–10 AM and the islands peak 11 AM–2 PM. Take a **sunrise/early-bird departure**, an **afternoon or sunset trip**, or charter privately and run the circuit **backwards**. Midweek beats weekends, and Thai public holidays are worst." },
                    { q: "Is the 4 Islands tour better than Hong Islands?", a: "Not automatically. **Hong Islands** has an enclosed emerald lagoon and an excellent beach, and is generally quieter — many visitors find it prettier. The 4 Islands wins on variety and the Talay Waek sandbar. If you have two boat days, do both; if one, pick by whether you want the sandbar or the lagoon." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "What are the 4 islands in the Krabi tour?", "acceptedAnswer": { "@type": "Answer", "text": "Phra Nang Cave Beach, Chicken Island (Koh Kai), Tup Island (Koh Tup) with Mor Island, and Poda Island. At low tide a sandbar connects Tup, Mor and Chicken — the Talay Waek or separated sea." } },
                                { "@type": "Question", "name": "What is Talay Waek and when can you see it?", "acceptedAnswer": { "@type": "Answer", "text": "A sandbar that surfaces at low tide connecting Tup, Mor and Chicken Islands so you can walk between them with sea on both sides. It only exists at low tide — check the tide for your date." } },
                                { "@type": "Question", "name": "Is there a national park fee for the Krabi 4 Islands?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — roughly ฿200–400 for foreign visitors depending on the park zone. Some tours include it, many collect cash at the pier. Confirm before booking." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'The Signature Sight', value: 'Talay Waek sandbar (low tide only)' },
                    { icon: 'Wallet', label: 'Cost', value: '$21 longtail / $33–50 speedboat' },
                    { icon: 'AlertTriangle', label: 'Extra', value: 'Park fee ฿200–400 — ask if included' }
                ]
            };

        case "tiger-cave-temple-krabi":
            return {
                title: "Tiger Cave Temple Krabi (Wat Tham Sua): The 1,260-Step Climb, Honestly",
                description: "1,260 steps up a 309-metre limestone tower to a summit Buddha and a 360° view. How hard it really is, when to climb, the monkeys, dress code and what's at the top.",
                heroImage: IMG.tigerCave,
                sections: [
                    {
                        title: "What You're Actually Signing Up For",
                        icon: "AlertTriangle",
                        content: "**Wat Tham Sua — the Tiger Cave Temple** — sits northeast of Krabi Town, and the reason people come is a staircase: **1,260 steps** climbing a **309-metre limestone tower** to a golden Buddha and one of the great views in southern Thailand.\n\nLet's be honest about the climb, because a lot of guides aren't. This is **not a scenic stroll with steps**. The staircase is steep, irregular, and several sections have risers far higher than a normal stair — some close to knee height. There's minimal shade for long stretches. In Krabi's heat and humidity, most reasonably fit people take **45 minutes to an hour**; fast climbers do it in 25–30 minutes; plenty of people turn back partway, and that's a perfectly sensible decision rather than a failure.\n\n(You may see **1,237 steps** quoted — that was the older count before repairs and additions brought it to **1,260**. Both numbers appear on signage and in guidebooks.)\n\n**Who should think twice**: anyone with knee or heart problems, vertigo (some sections are exposed with only a handrail between you and a drop), or small children who'll need carrying. There is **no alternative route** to the summit — no cable car, no road. It's the stairs or nothing.\n\n**What you get for it**: a **360-degree panorama** over Krabi's karst landscape — limestone towers scattered across green plain, the coast and islands in the distance — plus a large golden Buddha, a gilded pagoda and a set of Buddha footprints at the summit. On a clear morning it's genuinely one of the best views in Thailand, and the sense of having earned it is a large part of the experience.",
                        tourCard: CARD.tigerCave,
                    },
                    {
                        title: "The Temple Below, and the Name",
                        icon: "History",
                        content: "Most visitors fixate on the staircase and miss that **the temple complex at the base is the actual monastery**, and it's worth an hour in its own right.\n\nWat Tham Sua is a working **forest monastery** and meditation centre, founded around a natural cave where a monk meditated in the 1970s. The name comes from that cave: **tiger paw prints** were reportedly found in it, and stalagmite formations inside are said to resemble tiger claws. Tigers no longer live here, but the name stuck and the cave shrine remains.\n\nBehind the main buildings, a **circular walking path** loops through the base of the limestone massif — a genuinely lovely forest walk past monks' *kutis* (meditation huts) tucked into the rock, banyan trees with enormous buttress roots, and small shrines. It's shaded, flat, and almost empty compared to the staircase. If the 1,260 steps are beyond you or your group, **this loop is the reason to come anyway** — it's the part that actually feels like a monastery.\n\nYou'll also encounter, in various shrine areas, the meditation-on-death imagery that Thai forest monasteries use — skeletal and anatomical displays intended as contemplations on impermanence. It's not staged for tourists; it's a genuine teaching tradition, and reacting to it as a curiosity rather than a practice is the wrong note.\n\n**Entry to the temple is free** (donations welcomed). It's an active religious site, not an attraction with a ticket."
                    },
                    {
                        title: "Practical: Timing, Dress Code, Monkeys and Getting There",
                        icon: "Clock",
                        content: "**When to climb — this is the whole game.** Go at **7:00–8:00 AM**. The temple opens early, the air is as cool as it gets, the light over the karsts is beautiful, and you'll share the stairs with a handful of people instead of a queue. By 11 AM the staircase is brutally hot and the summit platform is crowded. **Late afternoon (4 PM onward)** is the second-best window and gives you sunset from the top — but bring a torch for the descent, because it gets dark fast and the steps are unforgiving in poor light.\n\n**What to bring**: at least **1.5 litres of water per person** (there are vendors at the base, far fewer options up top), a small towel, sunscreen and a hat. Wear **proper shoes with grip** — flip-flops are a genuinely bad idea on worn, uneven stone.\n\n**Dress code**: it's a temple. **Shoulders and knees covered** for men and women, including on the climb. Yes, you'll be hot; yes, it's still required. Sarongs are available at the base if needed.\n\n**The monkeys are a real issue.** Macaques patrol the lower staircase and they are bold, experienced thieves. Keep water bottles out of sight (they associate them with reward), zip your bags, don't carry visible food, and **don't feed them under any circumstance** — feeding is what made them aggressive. Don't make eye contact or bare teeth in a smile; both read as threats.\n\n**Getting there**: about **9 km northeast of Krabi Town**, roughly 30 minutes from Ao Nang. Songthaew or Grab from Krabi Town runs ฿150–300; from Ao Nang expect ฿400–600 return with waiting time. Most visitors do it as part of an inland day — the [Tiger Cave, Emerald Pool and hot springs tour](/thailand/krabi/tiger-cave-temple-spiritual-tour) is the standard combination and handles the transport, which is the fiddly part.\n\n**Pairing it well**: the temple is inland and **weather-proof**, which makes it the right call on a day when the sea is too rough for [island tours](/thailand/krabi/krabi-4-islands-tour-guide). Combine with the [Emerald Pool and hot spring waterfall](/thailand/krabi/hot-spring-waterfall-guided-tour) for a full inland day — jungle pools after a 1,260-step climb are close to perfect.",
                        tourCard: CARD.emerald,
                    }
                ],
                faqs: [
                    { q: "How many steps are there at Tiger Cave Temple?", a: "**1,260 steps** to the summit — you'll also see **1,237** quoted, which was the count before repairs and additions. They climb a 309-metre limestone tower, and several sections have risers close to knee height." },
                    { q: "How hard is the Tiger Cave Temple climb?", a: "Genuinely hard. Steep, irregular steps with minimal shade in tropical heat — **45–60 minutes** for most reasonably fit people, 25–30 for fast climbers. Many turn back partway. Think twice if you have knee or heart problems or vertigo; there's no cable car or road, so it's the stairs or nothing." },
                    { q: "What is the best time to climb Tiger Cave Temple?", a: "**7:00–8:00 AM** — coolest air, best light over the karsts, and far fewer people. By 11 AM it's brutally hot and the summit is crowded. **After 4 PM** is the second-best window and gives you sunset, but bring a torch for the descent." },
                    { q: "Is there an entrance fee for Tiger Cave Temple?", a: "**No — entry is free**, with donations welcomed. It's an active forest monastery rather than a ticketed attraction. Dress code applies: shoulders and knees covered, including while climbing." },
                    { q: "Why is it called the Tiger Cave Temple?", a: "From the cave the monastery grew around: **tiger paw prints** were reportedly found inside, and stalagmite formations there are said to resemble tiger claws. No tigers remain, but the cave shrine does — and the base complex is a working meditation monastery worth exploring in its own right." },
                    { q: "Are the monkeys at Tiger Cave Temple a problem?", a: "Yes, take them seriously. Macaques patrol the lower stairs and are practised thieves — keep water bottles out of sight, zip your bags, carry no visible food, and never feed them. Avoid eye contact and don't bare your teeth in a smile; both read as threats." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "How many steps are there at Tiger Cave Temple?", "acceptedAnswer": { "@type": "Answer", "text": "1,260 steps to the summit (1,237 in older counts), climbing a 309-metre limestone tower. Several sections have risers close to knee height." } },
                                { "@type": "Question", "name": "How hard is the Tiger Cave Temple climb?", "acceptedAnswer": { "@type": "Answer", "text": "Genuinely hard — 45–60 minutes for most reasonably fit people in tropical heat with minimal shade. There is no cable car or road; it's the stairs or nothing." } },
                                { "@type": "Question", "name": "What is the best time to climb Tiger Cave Temple?", "acceptedAnswer": { "@type": "Answer", "text": "7:00–8:00 AM for cool air, good light and few people. After 4 PM is second best and gives sunset, but bring a torch for the descent." } },
                                { "@type": "Question", "name": "Is there an entrance fee for Tiger Cave Temple?", "acceptedAnswer": { "@type": "Answer", "text": "No — entry is free with donations welcomed. Dress code applies: shoulders and knees covered, including while climbing." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'AlertTriangle', label: 'The Climb', value: '1,260 steps · 45–60 min' },
                    { icon: 'Ticket', label: 'Entry', value: 'Free (donations welcome)' },
                    { icon: 'Clock', label: 'Best Time', value: '7–8 AM (or after 4 PM)' }
                ]
            };

        case "where-to-stay-in-krabi":
            return {
                title: "Where to Stay in Krabi 2026: Ao Nang vs Railay vs Krabi Town Compared",
                description: "Ao Nang, Railay, Klong Muang, Tubkaek, Krabi Town or Koh Lanta — an honest area-by-area guide to where to base yourself in Krabi and who each suits.",
                heroImage: IMG.hongIsland,
                sections: [
                    {
                        title: "Krabi Is a Province, Not a Town",
                        icon: "Map",
                        content: "The single most common Krabi booking mistake is treating it like one place. **Krabi is a province**, and the options inside it are genuinely different holidays — from a boat-access car-free peninsula to a working Thai town with no beach at all.\n\nAnd unlike most beach destinations, the key variable isn't just atmosphere or price. It's **how you get to the water**. Krabi's coastline is broken up by limestone headlands, so where you sleep determines which boats you can catch, how long your transfers are, and whether the beach outside your hotel is actually swimmable.\n\nThe realistic shortlist, from busiest to quietest:\n\n- **Ao Nang** — the hub: restaurants, boats, nightlife, most hotels\n- **Railay** — boat-only peninsula, no cars, dramatic and committing\n- **Klong Muang & Tubkaek** — quiet northern resort beaches\n- **Krabi Town** — real Thai town, no beach, cheapest\n- **Koh Lanta** — a separate island, 2 hours away, for slower trips\n\n**Our default recommendation for first-timers is Ao Nang** — it's where the boats leave from, and in a destination built around day trips that matters more than the quality of the sand outside your door. But the case for each is genuinely different, so read on before booking.",
                        tourCard: CARD.fourIsland,
                    },
                    {
                        title: "Ao Nang and Railay: The Two Main Choices",
                        icon: "Star",
                        content: "**Ao Nang — the practical hub.** Krabi's main resort strip: a beachfront road of restaurants, bars, dive shops, massage places and tour desks, backed by hotels at every price. Crucially, **this is where the longtails and speedboats leave from** — the [4 Islands](/thailand/krabi/krabi-4-islands-tour-guide), Hong Islands, Phi Phi and the Railay shuttle all launch from here or nearby.\n\n*Stay here if*: it's your first Krabi trip, you're doing several boat days, or you want choice of food and easy logistics.\n*Honest downsides*: **Ao Nang beach itself is mediocre** — narrow, busy, with longtails moored along it and unremarkable water. Nobody's favourite beach; everybody's favourite base. The strip is also touristy in a way some travellers find grating.\n\n**Railay — the dramatic one.** The boat-only peninsula: no cars, no roads in, limestone walls straight out of the sea, and Phra Nang Cave Beach. Read the [full Railay guide](/thailand/krabi/railay-beach-krabi) before committing, because the logistics are real.\n\n*Stay here if*: scenery is your priority, you're climbing, or you want Railay at its best — early morning and after 5 PM, once the day-trip boats leave.\n*Honest downsides*: everything arrives by boat, so prices run higher; you'll wade to board with your luggage; rough seas can strand you; and there's no ATM worth using. **Don't stay here the night before an early flight.**\n\n**Splitting the difference**: a lot of experienced visitors do **Ao Nang for the boat days, then one or two nights on Railay** at the end. It's the best of both, and the transfer is fifteen minutes."
                    },
                    {
                        title: "The Quiet Options: Klong Muang, Tubkaek, Krabi Town and Koh Lanta",
                        icon: "CheckCircle2",
                        content: "**Klong Muang & Tubkaek** — Twenty to thirty minutes north of Ao Nang, and where Krabi keeps its calm resort coast. Wide, quiet beaches, upscale and mid-range resorts with proper grounds and pools, sunset views toward the karst islands, and essentially no nightlife or street scene.\n\n*Stay here if*: you want a resort holiday, you're travelling with family, or you're a couple who'd rather read than bar-hop. Tubkaek in particular has some of Krabi's best sunset views.\n*Downsides*: you'll need transport for everything — expect ฿300–500 each way to Ao Nang — and dining outside your resort is limited.\n\n**Krabi Town** — The provincial capital, 30 minutes inland from Ao Nang. **No beach at all**, and that's the point: this is a working Thai river town with night markets, genuinely good cheap food, a Walking Street on weekends, and prices that make Ao Nang look silly.\n\n*Stay here if*: you're on a budget, you want local atmosphere over resort life, or you're passing through between destinations. It's also the transport hub for buses and the pier at Ao Nam Mao.\n*Downsides*: no beach, and every boat day starts with a transfer.\n\n**Koh Lanta** — Technically Krabi province, practically a separate trip: about two hours away including a ferry. Long, quiet, west-facing beaches, a much slower pace, and a loyal repeat crowd.\n\n*Stay here if*: you have a week and want to stop moving. *Don't* try to combine it with Ao Nang-based day trips — pick one or the other.",
                        tourCard: CARD.kayak,
                    },
                    {
                        title: "Quick Picks, Prices and Transport Reality",
                        icon: "Wallet",
                        content: "**Choose by traveller type:**\n\n- **First-timers, several boat days** → **Ao Nang**\n- **Scenery, climbing, romance** → **Railay** (1–2 nights, or split with Ao Nang)\n- **Families and resort holidays** → **Klong Muang** or **Tubkaek**\n- **Budget and local atmosphere** → **Krabi Town**\n- **Slow week, no day trips** → **Koh Lanta**\n- **Early flight the next morning** → Ao Nang or Krabi Town, never Railay\n\n**What accommodation costs** (per night, 2026): guesthouse double ฿700–1,400; solid 3–4 star with pool ฿1,800–3,500; Railay West and Tubkaek resorts ฿4,000–12,000. In **green season (May–October)** knock 40–60% off all of it.\n\n**Transport reality — budget for this properly**:\n- Krabi Airport → Ao Nang: ~40 min, ฿600–800 by taxi, ฿150 by shared minibus\n- Ao Nang ↔ Krabi Town: 30 min, songthaew ฿60–80, Grab/taxi ฿400–500\n- Ao Nang ↔ Railay: longtail ฿100–150 per person, ~15 min, leaves when full\n- Ao Nang ↔ Klong Muang: ฿300–500 each way\n- Scooter rental: ฿200–300/day — genuinely useful here given the distances, but the coastal road has fast traffic and most travel insurance is void without a motorcycle licence.\n\n**Booking windows**: for the 20 Dec – 10 Jan peak, book 2–3 months ahead, especially for Railay and the northern resorts (many enforce minimum stays). November through March, 3–4 weeks is comfortable. Green season, walk-in rates are often the best you'll find.\n\nOnce you've picked a base, the [3-day itinerary](/thailand/krabi/krabi-3-day-itinerary) shows how to sequence the days — and if you're still choosing between provinces, see [Krabi vs Phuket](/thailand/krabi/krabi-vs-phuket-which-to-visit)."
                    }
                ],
                faqs: [
                    { q: "Where is the best place to stay in Krabi?", a: "**Ao Nang** for most first-timers — it's where the boats leave from, and in a destination built on day trips that beats having nicer sand outside your door. Choose **Railay** for scenery and climbing, **Klong Muang or Tubkaek** for quiet resort holidays, and **Krabi Town** for budget and local atmosphere." },
                    { q: "Is Ao Nang beach any good?", a: "Honestly, it's mediocre — narrow, busy, with longtails moored along it and unremarkable water. It's nobody's favourite beach but everybody's favourite base, because every island tour departs from there. The good beaches (Railay, Phra Nang, Poda, Hong) are all a boat ride away." },
                    { q: "Should I stay in Railay or Ao Nang?", a: "**Ao Nang** for logistics and choice; **Railay** for drama and quiet. A very common solution is both: Ao Nang for the boat days, then one or two nights on Railay at the end. Don't stay on Railay the night before an early flight — it's boat-access only and rough seas can strand you." },
                    { q: "Is it worth staying in Krabi Town?", a: "Yes, if you want local atmosphere and low prices — it's a working Thai river town with night markets, excellent cheap food and a weekend Walking Street. But there's **no beach at all**, and every boat day starts with a 30-minute transfer to Ao Nang." },
                    { q: "How much are hotels in Krabi?", a: "Guesthouse doubles ฿700–1,400; good 3–4 star with pool ฿1,800–3,500; Railay West and Tubkaek resorts ฿4,000–12,000 per night. Green season (May–October) knocks 40–60% off everything. Krabi is meaningfully cheaper than Phuket for equivalent quality." },
                    { q: "Can I stay on Koh Lanta and do Krabi day trips?", a: "Not really — Koh Lanta is about two hours away including a ferry, so it functions as a separate trip rather than a base. Pick either an Ao Nang-based, day-trip-heavy itinerary, or a slow Koh Lanta week. Trying to do both means spending your holiday in transit." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "Where is the best place to stay in Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "Ao Nang for most first-timers — it's where the boats leave from. Railay for scenery and climbing, Klong Muang or Tubkaek for quiet resorts, Krabi Town for budget and local atmosphere." } },
                                { "@type": "Question", "name": "Is Ao Nang beach any good?", "acceptedAnswer": { "@type": "Answer", "text": "Mediocre — narrow, busy, with longtails moored along it. It's nobody's favourite beach but everybody's favourite base, because every island tour departs from there." } },
                                { "@type": "Question", "name": "Should I stay in Railay or Ao Nang?", "acceptedAnswer": { "@type": "Answer", "text": "Ao Nang for logistics and choice; Railay for drama and quiet. Many do both — Ao Nang for boat days, then a night or two on Railay. Never stay on Railay before an early flight." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'Best Base', value: 'Ao Nang (boats leave here)' },
                    { icon: 'Map', label: 'Most Dramatic', value: 'Railay (boat-only)' },
                    { icon: 'Wallet', label: 'Cheapest', value: 'Krabi Town (no beach)' }
                ]
            };

        case "krabi-3-day-itinerary":
            return {
                title: "The Perfect 3-Day Krabi Itinerary (2026): Islands, Railay & the Jungle Interior",
                description: "A field-tested 3-day Krabi plan: the 4 Islands circuit, Railay and Phra Nang, then Tiger Cave Temple and the jungle pools — with timings, costs and bad-weather swaps.",
                heroImage: IMG.fourIsland,
                sections: [
                    {
                        title: "How to Structure Three Days",
                        icon: "Map",
                        content: "Krabi rewards a simple structure: **two water days and one land day.** The islands are why you came, but the inland karst country — jungle pools, hot springs, a 1,260-step temple climb — is what makes Krabi different from every other Thai beach destination, and skipping it is the most common mistake.\n\nThree rules shape this plan:\n\n**1. Book boat days early in the trip.** Weather cancels departures, especially outside the November–March window. Front-load the sea and keep the land day as your flexible buffer — it works in any weather.\n\n**2. Chase the tide, not the clock.** The [4 Islands circuit](/thailand/krabi/krabi-4-islands-tour-guide) is transformed by **low tide**, when the Talay Waek sandbar surfaces and you can walk between three islands. Ask your operator what the tide does on your date and book accordingly.\n\n**3. Start early, always.** Boats leave 9–10 AM en masse; the temple stairs are brutal after 10; the islands peak 11–2. Every good Krabi day starts before the crowd.\n\n**Where to base**: **Ao Nang**, for this itinerary — it's where the boats leave from. See [where to stay in Krabi](/thailand/krabi/where-to-stay-in-krabi) for the alternatives.\n\n**Getting here**: Krabi International Airport takes direct flights from Bangkok (~80 min) and several regional hubs. Airport to Ao Nang is ~40 minutes (฿600–800 taxi, ฿150 shared minibus). Ferries connect to Phi Phi, Koh Lanta and Phuket."
                    },
                    {
                        title: "Day 1: The 4 Islands and the Separated Sea",
                        icon: "Star",
                        content: "**8:00 AM — Hotel pickup in Ao Nang.** Do this on day one: if the sea turns later in your trip, you'll have banked the signature day.\n\n**9:00 AM — Phra Nang Cave Beach.** The limestone overhang, the clear water and the Princess Cave shrine with its wooden offerings. Arriving early here is the difference between a beautiful beach and a busy one.\n\n**10:30 AM — Chicken Island & the snorkelling.** The limestone stack that really does look like a chicken's head, with the best coral and fish of the day around it.\n\n**Midday — Tup, Mor and the Talay Waek sandbar.** If the tide is right, this is the day's centrepiece: a sandbar surfaces and connects three islands so you can walk across the seabed with sea on either side.\n\n**1:00 PM — Poda Island lunch.** The broadest, most relaxed beach of the four, with casuarina shade and a signature limestone tower offshore.\n\n**4:00 PM — Back to Ao Nang.**\n\n**Choosing your boat**: the [longtail version](/thailand/krabi/chicken-island-guided-tour) (from $21) is slower, louder and far more atmospheric; the [speedboat with snorkelling and hotel pickup](/thailand/krabi/phra-nang-cave-beach-boat-tour) (from $36) handles chop better and fits more in. Budget an extra **฿200–400 national park fee** unless it's explicitly included.\n\n**Evening** — Ao Nang's beach road for dinner, or the far better-value local places one street back. Krabi Town's night market is worth the ฿60 songthaew if you have energy.",
                        tourCard: CARD.fourIsland,
                    },
                    {
                        title: "Day 2: Railay, or the Second Island Day",
                        icon: "CheckCircle2",
                        content: "Two good options here depending on what you want from the trip.\n\n**Option A — Railay under your own steam.** Catch a longtail from Ao Nang beachfront (฿100–150, ~15 min, leaves when full) around 9 AM. Do the **viewpoint and hidden lagoon** climb first while you're fresh — it's a steep, rope-assisted scramble up red clay, genuinely strenuous, and the panorama over both bays is the best in Krabi. Then swim at **Phra Nang Cave Beach**, eat on **Railay West**, and stay for sunset before the last boats. Or book a **half-day beginner rock-climbing course** (฿1,000–1,500) — Railay is world-class limestone and the intro courses are excellent value. Full detail in the [Railay guide](/thailand/krabi/railay-beach-krabi).\n\n**Option B — A second, better boat day.** If day one left you wanting more water, the [Hong Islands](/thailand/krabi/hong-island-boat-tour) (from $33) are quieter than the 4-island circuit and, for many visitors, prettier — an enclosed emerald lagoon you enter through a gap in the cliffs, plus an excellent beach. Alternatively push out to [Phi Phi and Maya Bay](/thailand/krabi/maya-bay-adventure-boat-tour) (from $88) — a longer, bigger day; note Maya Bay's [strict rules](/thailand/phuket/maya-bay-phuket): timed entry and no swimming in the bay.\n\n**Option C — the quiet one.** [Ao Thalane mangrove kayaking](/thailand/krabi/ao-thalane-guided-tour) (from $27) paddles tidal channels between karst walls with no engine noise at all. It's the antidote to two speedboat days, it's sheltered enough to run when the open sea doesn't, and it's the day people unexpectedly rate highest.\n\n**Evening** — if you're staying over on Railay, this is the night to do it: the peninsula empties after 5 PM and becomes a completely different place.",
                        tourCard: CARD.hong,
                    },
                    {
                        title: "Day 3: The Inland Day — Temple Stairs and Jungle Pools",
                        icon: "History",
                        content: "This is the day most itineraries skip and most visitors remember.\n\n**7:00 AM — [Tiger Cave Temple](/thailand/krabi/tiger-cave-temple-krabi).** Go at opening. **1,260 steps** up a 309-metre limestone tower to a summit Buddha and a 360° view over the karst plain. It takes most people 45–60 minutes up, it is genuinely hard, and doing it in the 7 AM cool rather than the 11 AM furnace is the difference between memorable and miserable. Free entry; shoulders and knees covered; watch the monkeys, who will take your water bottle.\n\n**10:30 AM — The Emerald Pool (Sa Morakot).** In the Khao Phra Bang Khram forest, a mineral spring pool of an almost unreal blue-green, reached by a short boardwalk through jungle. Swimmable and beautiful. The nearby **Blue Pool** is a deeper, more vivid spring that you look at rather than swim in.\n\n**1:00 PM — The Hot Spring Waterfall.** Thermal water running over smooth limestone into a series of natural stone tubs at around 35–40°C — you sit in them like a staircase of baths, with cool jungle stream below. After 1,260 steps, this is exactly right.\n\nThe [Tiger Cave, Emerald Pool and hot springs tour](/thailand/krabi/tiger-cave-temple-spiritual-tour) (from $43) chains all three with transport, which is the fiddly part — they're spread across the interior and awkward without a driver.\n\n**Alternative day 3s**: a [Thai cooking class](/thailand/krabi/ao-nang-cooking-food-tour) (from $48), the extraordinary [Klong Root crystal lake](/thailand/krabi/crystal-lake-mini-tour) (from $29) where spring water is clear enough that kayaks appear to float on air, or an [ethical elephant visit](/thailand/krabi/krabi-elephant-shelter-entry-ticket) — apply the same no-riding standards set out in our [elephant sanctuary guide](/thailand/phuket/phuket-elephant-sanctuary-guide).\n\n**Costs for three days** (per person, excluding hotel): two boat/activity days $55–130, inland day $43, food $12–25/day, local transport ฿400–800. **Realistic total: $150–260.**\n\n**Bad-weather swap**: if the sea shuts down, move the inland day forward — the temple, pools and springs work in rain, and mangrove kayaking is sheltered. That flexibility is Krabi's quiet advantage over island-only destinations.",
                        tourCard: CARD.tigerCave,
                    }
                ],
                faqs: [
                    { q: "Is 3 days enough for Krabi?", a: "Yes — three days covers the 4 Islands circuit, Railay or a second island day, and the inland karst country (Tiger Cave Temple, Emerald Pool, hot springs). That's the essential Krabi. A fourth day lets you add Phi Phi or Koh Lanta without rushing." },
                    { q: "What's the best order for a Krabi itinerary?", a: "**Boat days first**, land day last. Weather cancels departures, so front-load the sea and keep the inland day — which works in any weather — as your buffer. Within day one, chase **low tide** for the Talay Waek sandbar on the 4 Islands tour." },
                    { q: "How much does 3 days in Krabi cost?", a: "Roughly **$150–260 per person** excluding hotel: two boat/activity days at $55–130, the inland day around $43, food $12–25/day, and ฿400–800 in local transport. Budget an extra ฿200–400 for marine national park fees on island days." },
                    { q: "What should I do in Krabi if the weather is bad?", a: "Move inland — and this is Krabi's real advantage over island-only destinations. **Tiger Cave Temple, the Emerald Pool, the Blue Pool and the hot spring waterfall all work in rain**, and Ao Thalane mangrove kayaking is sheltered enough to run when the open sea doesn't. A cooking class covers the worst days." },
                    { q: "Should I do the 4 Islands or Hong Islands from Krabi?", a: "**4 Islands** for variety and the Talay Waek sandbar; **Hong Islands** for a quieter day and an enclosed emerald lagoon that many visitors find prettier. With two boat days, do both — they're genuinely different. With one, pick by whether you want the sandbar or the lagoon." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "Is 3 days enough for Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — the 4 Islands circuit, Railay or a second island day, and the inland karst country (Tiger Cave Temple, Emerald Pool, hot springs)." } },
                                { "@type": "Question", "name": "What's the best order for a Krabi itinerary?", "acceptedAnswer": { "@type": "Answer", "text": "Boat days first, land day last — weather cancels departures, so front-load the sea and keep the weather-proof inland day as your buffer. Chase low tide for the Talay Waek sandbar." } },
                                { "@type": "Question", "name": "How much does 3 days in Krabi cost?", "acceptedAnswer": { "@type": "Answer", "text": "Roughly $150–260 per person excluding hotel, plus ฿200–400 marine national park fees on island days." } },
                                { "@type": "Question", "name": "What should I do in Krabi if the weather is bad?", "acceptedAnswer": { "@type": "Answer", "text": "Move inland — Tiger Cave Temple, the Emerald Pool and the hot spring waterfall all work in rain, and Ao Thalane mangrove kayaking is sheltered." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Clock', label: 'Structure', value: '2 water days + 1 inland day' },
                    { icon: 'Wallet', label: 'Budget', value: '$150–260 per person' },
                    { icon: 'Star', label: 'Key Trick', value: 'Book boat days first' }
                ]
            };

        case "krabi-vs-phuket-which-to-visit":
            return {
                title: "Krabi vs Phuket 2026: Which Should You Actually Choose?",
                description: "Same sea, very different holidays. Beaches, nightlife, cost, families, transport and island access compared honestly — plus who each one genuinely suits.",
                heroImage: IMG.hongIsland,
                sections: [
                    {
                        title: "The Short Answer",
                        icon: "Star",
                        content: "Krabi and Phuket sit on the same Andaman coast, share the same [dry season](/thailand/krabi/best-time-to-visit-krabi), and reach many of the same islands. They are still not interchangeable, and the choice usually comes down to one question: **do you want a holiday that happens on land, or one that happens on the water?**\n\n**Choose Phuket if** you want infrastructure — an international airport with direct long-haul flights, hundreds of restaurants, real nightlife, big resorts, malls, hospitals, and enough variety that a two-week stay never repeats itself. Phuket is a fully developed island that happens to have beaches.\n\n**Choose Krabi if** you want landscape — limestone karsts rising out of green water, boat-access beaches, rock climbing, jungle pools and a slower pace. Krabi is a coastline that happens to have hotels.\n\n**The blunt version**: Phuket has better *facilities*; **Krabi has better *scenery***, and it isn't close. Phra Nang, Railay and the Hong lagoon are more dramatic than anything on Phuket's own coast — though Phuket compensates with easier access to Phang Nga Bay and the Similans.\n\n**And the answer a lot of people should hear**: they're **two hours apart by road or ferry**. On a trip of ten days or more, do both — Phuket for arrival, nightlife and the big island days; Krabi for the karsts and the quiet. That's a better holiday than picking a side.",
                        tourCard: CARD.hong,
                    },
                    {
                        title: "Beaches, Islands and Scenery",
                        icon: "Map",
                        content: "**Beaches on the mainland/island itself** — This surprises people: **neither destination's home beaches are the best part**. Phuket's Patong is busy and its water unremarkable; [Kata and Karon](/thailand/phuket/phuket-beaches-guide) are better, and the quiet north (Surin, Bang Tao) better again. Krabi's Ao Nang beach is frankly mediocre. But Krabi has an ace Phuket can't match: **[Railay and Phra Nang](/thailand/krabi/railay-beach-krabi)**, a 15-minute boat ride away, where limestone walls drop straight into clear water. On pure beach drama, Krabi wins.\n\n**Island day trips** — Roughly a draw, with different strengths:\n- Both reach **Phi Phi and Maya Bay** (Krabi is slightly closer).\n- **Krabi** owns the [4 Islands circuit](/thailand/krabi/krabi-4-islands-tour-guide) with its Talay Waek sandbar, and the Hong Islands lagoon.\n- **Phuket** owns easier access to [Phang Nga Bay and James Bond Island](/thailand/phuket/phang-nga-bay), the Racha islands, and the **Similan Islands** — world-class diving, open mid-October to mid-May, effectively a Phuket trip.\n\n**Scenery beyond the water** — Not close. Krabi's interior is limestone towers, jungle, the [Emerald Pool and hot springs](/thailand/krabi/tiger-cave-temple-krabi). Phuket's interior is roads, housing and a big Buddha on a hill. Phuket does have the genuinely lovely [Sino-Portuguese Old Town](/thailand/phuket/phuket-old-town), which Krabi has no answer to.\n\n**Rock climbing** — No contest: **Railay** is world-class limestone with hundreds of bolted routes. Phuket barely competes."
                    },
                    {
                        title: "Nightlife, Food, Families and Cost",
                        icon: "Wallet",
                        content: "**Nightlife** — **Phuket, decisively.** Patong's Bangla Road, beach clubs, cabaret, superclubs and a scene that runs until dawn. Krabi's nightlife is Ao Nang's beach-road bars and a reggae bar or two — pleasant, low-key, over by midnight. If a night out matters, Phuket. If you find that scene off-putting, Krabi is a feature not a compromise.\n\n**Food** — **Phuket**, and by more than people expect. It's a **UNESCO City of Gastronomy** with a distinct Hokkien-Thai cuisine, serious Old Town restaurants and outstanding street food — see the [Phuket food guide](/thailand/phuket/phuket-food-guide). Krabi eats well but conventionally; Ao Nang's beach road is tourist-priced, and the best local food is in Krabi Town's night market.\n\n**Families** — **Krabi edges it** for younger children: calmer, more compact, shorter transfers, less nightlife to navigate, and boat days that feel like adventures. **Phuket wins for teenagers** and for families who want waterparks, big resort pools and variety. Phuket also has far better hospitals, which matters with kids.\n\n**Cost** — **Krabi is cheaper**, meaningfully. Equivalent hotels run 20–40% less, food is cheaper outside the Ao Nang strip, and tours are similar-to-slightly-cheaper. Phuket's peak season (Dec–Jan) is expensive in a way Krabi's simply isn't. Compare our [where to stay in Krabi](/thailand/krabi/where-to-stay-in-krabi) and [Phuket beaches guide](/thailand/phuket/phuket-beaches-guide) for real numbers.\n\n**Getting there** — **Phuket, clearly.** Phuket International takes direct long-haul and dense regional traffic. Krabi International is smaller: mostly Bangkok and regional flights, so many visitors connect via Bangkok or fly into Phuket and transfer two hours by road or ferry."
                    },
                    {
                        title: "The Verdict, by Traveller",
                        icon: "CheckCircle2",
                        content: "**Choose Phuket if you are:**\n- A first-time visitor to Thailand's south wanting easy logistics and variety\n- Travelling long-haul and wanting direct flights\n- Here for nightlife, food, shopping or spa-and-resort living\n- A diver aiming at the Similans (mid-Oct to mid-May)\n- Travelling with teenagers, or anyone who'll be bored in a quiet place\n- On a short trip where transfer time is precious\n\n**Choose Krabi if you are:**\n- Here for landscape above all — karsts, lagoons, boat-access beaches\n- A climber, kayaker or hiker\n- Travelling with young children who benefit from a calmer, more compact base\n- Watching your budget\n- Actively trying to avoid a party scene\n- Someone who'd rather do fewer things slowly\n\n**Do both if** you have 10+ days. The standard and still-correct route: fly into **Phuket**, spend 3–4 days on the west coast and the big island trips, transfer to **Krabi** (2 hours by road, or ferry via Phi Phi to break the journey), and finish with the karsts and Railay. Fly home from Krabi or hop back.\n\n**One planning note that applies to both**: they share the same monsoon. **November–March** is the window for either; **May–October** brings rough Andaman seas, cancelled boats and 40–60% discounts. Krabi has the edge in bad weather thanks to its weather-proof inland attractions — the [3-day itinerary](/thailand/krabi/krabi-3-day-itinerary) is built to be reshuffled around the forecast.",
                        tourCard: CARD.tigerCave,
                    }
                ],
                faqs: [
                    { q: "Is Krabi or Phuket better?", a: "Different, not better. **Phuket** wins on infrastructure — direct international flights, restaurants, nightlife, hospitals, variety. **Krabi** wins on scenery — limestone karsts, Railay, boat-access beaches, jungle pools — and it's cheaper. Phuket is an island with beaches; Krabi is a coastline with hotels." },
                    { q: "Which is cheaper, Krabi or Phuket?", a: "**Krabi**, meaningfully — equivalent hotels run 20–40% less, and food is cheaper away from the Ao Nang strip. Tours cost about the same. Phuket's December–January peak is expensive in a way Krabi's simply isn't." },
                    { q: "Which is better for families, Krabi or Phuket?", a: "**Krabi** for younger children — calmer, more compact, shorter transfers, less nightlife to navigate. **Phuket** for teenagers and families wanting waterparks, big resorts and variety. Phuket also has considerably better hospitals, which matters when travelling with kids." },
                    { q: "Can you visit both Krabi and Phuket in one trip?", a: "Yes, and you should if you have **10+ days** — they're about two hours apart by road or ferry. The standard route is fly into Phuket, do the west coast and big island trips, transfer to Krabi (optionally via Phi Phi to break the journey), and finish with the karsts and Railay." },
                    { q: "Which has better beaches, Krabi or Phuket?", a: "**Krabi**, thanks to Railay and Phra Nang Cave Beach — limestone walls dropping into clear water, 15 minutes by boat. Neither destination's *home* beach is great: Ao Nang is mediocre and Patong is busy with unremarkable water. Phuket's Kata, Karon and the quiet north are solid, but they don't match Railay for drama." },
                    { q: "Which is better for diving, Krabi or Phuket?", a: "**Phuket**, mainly because of access to the **Similan Islands** — world-class diving, open mid-October to mid-May — plus Racha Yai for beginners and the King Cruiser wreck. Krabi has decent local reef diving and easy Phi Phi access, but Phuket is the serious diver's base." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "Is Krabi or Phuket better?", "acceptedAnswer": { "@type": "Answer", "text": "Different, not better. Phuket wins on infrastructure — direct flights, restaurants, nightlife, variety. Krabi wins on scenery — karsts, Railay, boat-access beaches — and is cheaper." } },
                                { "@type": "Question", "name": "Which is cheaper, Krabi or Phuket?", "acceptedAnswer": { "@type": "Answer", "text": "Krabi, meaningfully — equivalent hotels run 20–40% less and food is cheaper away from the Ao Nang strip." } },
                                { "@type": "Question", "name": "Which is better for families, Krabi or Phuket?", "acceptedAnswer": { "@type": "Answer", "text": "Krabi for younger children — calmer, compact, shorter transfers. Phuket for teenagers and families wanting waterparks and variety, plus better hospitals." } },
                                { "@type": "Question", "name": "Can you visit both Krabi and Phuket in one trip?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, if you have 10+ days — they're about two hours apart by road or ferry. Fly into Phuket, then transfer to Krabi, optionally via Phi Phi." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'Scenery', value: 'Krabi wins' },
                    { icon: 'CheckCircle2', label: 'Facilities & Nightlife', value: 'Phuket wins' },
                    { icon: 'Map', label: 'Apart', value: '~2 hours — do both if 10+ days' }
                ]
            };

        case "best-tours-in-krabi":
            return {
                title: "Best Tours in Krabi — 2026, Honestly Compared",
                seoTitle: "Best Tours in Krabi 2026: Top-Rated Picks by Category",
                description: "The best Krabi tours for 2026 — the classic 4-island circuit, Hong Island, Tiger Cave Temple and mangrove kayaking — with real prices and an honest note on how we chose them.",
                heroImage: IMG.fourIsland,
                sections: [
                    {
                        title: "The Short Answer",
                        content: "Krabi's signature day is the **classic 4-island tour** — Phra Nang Cave Beach, Chicken Island, Tup and Poda — and it's the right first-day choice for almost every visitor. If you want the same limestone-karst scenery with noticeably fewer tour boats, Hong Island is the upgrade below.\n\nBelow is our honest, by-category breakdown — real tours, real prices, no inflated claims.",
                        tourCard: CARD.fourIsland
                    },
                    {
                        title: "Best Island Tour for Fewer Crowds",
                        content: "**Hong Island**'s enclosed emerald lagoon and beach see noticeably fewer boats than the classic 4-island circuit, and many visitors who've done both call it the prettier of the two. The trade-off is a slightly longer speedboat ride to get there.",
                        tourCard: CARD.hong
                    },
                    {
                        title: "Best Inland Day Trip",
                        content: "Away from the water, **Tiger Cave Temple** combines a 1,260-step climb to a summit Buddha with jungle pools at the Emerald Pool and hot springs — Krabi's entire inland day in one trip, for travellers who want a break from island-hopping.",
                        tourCard: CARD.tigerCave
                    },
                    {
                        title: "Best for Avoiding Crowds Entirely",
                        content: "**Ao Thalane**'s mangrove-lined tidal channels between limestone karsts are Krabi's quietest, most local half-day — paddled by kayak, with none of the speedboat traffic that the island tours bring.",
                        tourCard: CARD.kayak
                    },
                    {
                        title: "Best Day Trip to Phi Phi from Krabi",
                        content: "Krabi sits close enough to Phi Phi to beat the Phuket fleet there — the **early-bird 4-island speedboat route** reaches Maya Bay before the bulk of day-trippers arrive, then takes in the Krabi islands on the way home.",
                        tourCard: CARD.phiPhi
                    },
                    {
                        title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
                        content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against GetYourGuide, Viator or Klook: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Krabi tours](/thailand/krabi)."
                    }
                ],
                faqs: [
                    { q: "What is the best tour in Krabi?", a: "The classic 4-island tour — Phra Nang Cave Beach, Chicken Island, Tup and Poda — is Krabi's signature day and the right first choice for most visitors." },
                    { q: "Hong Island or the 4-island tour: which is better?", a: "The 4-island tour is the classic, more popular route. Hong Island's enclosed lagoon sees fewer boats and many repeat visitors consider it prettier — it suits a second day more than a first." },
                    { q: "What is the best inland tour in Krabi?", a: "Tiger Cave Temple combined with the Emerald Pool and hot springs — a 1,260-step climb to a summit Buddha followed by jungle pools, Krabi's complete inland day." },
                    { q: "Can I visit Phi Phi from Krabi?", a: "Yes — an early-bird speedboat tour reaches Maya Bay ahead of the Phuket-based fleet, then visits the Krabi islands on the way back." },
                    { q: "What is the quietest tour in Krabi?", a: "Mangrove kayaking at Ao Thalane, paddling tidal channels between limestone karsts with none of the speedboat traffic the island tours bring." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "FAQPage",
                            "mainEntity": [
                                { "@type": "Question", "name": "What is the best tour in Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "The classic 4-island tour — Phra Nang Cave Beach, Chicken Island, Tup and Poda — is Krabi's signature day." } },
                                { "@type": "Question", "name": "Hong Island or the 4-island tour: which is better?", "acceptedAnswer": { "@type": "Answer", "text": "The 4-island tour is the classic route; Hong Island sees fewer boats and suits a second day." } },
                                { "@type": "Question", "name": "Can I visit Phi Phi from Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — an early-bird speedboat tour reaches Maya Bay ahead of the Phuket-based fleet." } }
                            ]
                        }
                    ]
                },
                fastFacts: [
                    { icon: 'Star', label: 'Top Pick', value: 'Classic 4-Island Tour' },
                    { icon: 'Waves', label: 'Fewer Crowds', value: 'Hong Island' },
                    { icon: 'Mountain', label: 'Best Inland', value: 'Tiger Cave Temple' }
                ]
            };

        // GEO trust page (2026-10)
        case "should-i-book-krabi-tour-direct-or-through-app":
            return {
                title: "Should You Book a Krabi Tour Direct or Through an App?",
                seoTitle: "Direct vs. App: How to Actually Book a Krabi Tour",
                description: "Direct-with-the-operator vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Krabi.",
                heroImage: IMG.fourIsland,
                sections: [
                    {
                        title: "The Real Question Isn't \"Direct or App\"",
                        content: "Plenty of Krabi boat operators will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA 4-island tour or an early-bird Phi Phi run involves real logistics — exact pickup time from your hotel, whether the route changes in rough seas. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through an operator's own contact or a polished app — you're booking blind either way.",
                        tourCard: CARD.fourIsland
                    },
                    {
                        title: "What \"Direct\" Actually Protects You From",
                        content: "Booking direct with a verified local operator removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the operator who actually runs the boat. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number handed to you by a beachfront tour stall is also \"direct,\" and has none of the accountability of a platform that vets operators and keeps a payment record you can point to if something goes wrong.",
                    },
                    {
                        title: "What to Actually Check Before You Book",
                        content: "Whichever route you take — a well-known booking platform, a smaller local site, or an operator's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the Hong Island trip or the mangrove kayak would know — whether the route changes in rough seas, or how the pace suits a non-swimmer. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the operator can't take your date.** If a platform or operator can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
                    },
                    {
                        title: "How This Works With AsiaByLocals",
                        content: "On AsiaByLocals, every Krabi tour — the [best tours in Krabi](/thailand/krabi/best-tours-in-krabi), the 4-island tour, the Phi Phi early-bird trip — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local operator directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Krabi; several of our tours are also run by the same operators through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
                        tourCard: CARD.hong
                    }
                ],
                faqs: [
                    { q: "Is it better to book a Krabi tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local operator's own contact." },
                    { q: "Is it cheaper to book Krabi island tours direct with an operator?", a: "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
                    { q: "How do I know if a Krabi boat operator is legit before booking?", a: "Message them a specific question — the pickup timing, how the route changes in rough seas — before you pay. A fast, specific answer from someone who clearly knows the trip is the best signal." },
                    { q: "Can I ask AsiaByLocals a question before booking a Krabi tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local operator before you book." }
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        { "@type": "Question", "name": "Is it better to book a Krabi tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
                        { "@type": "Question", "name": "Is it cheaper to book Krabi island tours direct with an operator?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price." } },
                        { "@type": "Question", "name": "How do I know if a Krabi boat operator is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the trip is the best signal." } },
                        { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Krabi tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local operator before you book." } }
                    ]
                }
            };

        // GEO single-topic page (2026-10/31)
        case "how-much-should-a-private-tour-guide-cost-in-krabi":
            return {
                title: "How Much Should a Private Tour Guide Cost in Krabi?",
                seoTitle: "Krabi Private Guide Prices 2026 — What's Reasonable",
                description: "Real price ranges for a private boat or guide in Krabi in 2026, by trip length and type, so you know what's fair before you book.",
                heroImage: IMG.hongIsland,
                sections: [
                    {
                        title: "The Short Answer",
                        content: "Krabi's \"private\" pricing is almost always about the **boat**, not a walking guide. A private longtail charter to Hong Island or the 4-island circuit for a small group typically runs **$210-215 total** for a half or full day — a flat rate for the boat and boatman, not a per-head fare. A private full-day speedboat charter to Phi Phi runs considerably more, **$500+ for the boat**, versus roughly $115-130 per person on the same route's shared group departure. A private inland trip (Khao Sok's Cheow Lan Lake, cave and kayak) runs around **$211 for the group** for a half day.",
                        tourCard: { slug: "krabi-private-longtail-charter-hong-island", title: "Private Luxury Longtail Charter to Krabi's Best Islands", description: "A real example of flat boat-charter pricing, not a per-person fare.", price: "From $212", duration: "8 hours", rating: "4.8", reviews: "8", image: IMG.hongIsland },
                    },
                    {
                        title: "Why the Pricing Style Varies",
                        content: "Chartering the whole boat (a private trip) means one flat total covers the boat and crew whether 1 person or a small group is aboard, up to the boat's own capacity. A **shared group boat** is priced per seat and is far cheaper per person, but runs on the operator's fixed schedule and stops. The two are genuinely different products — compare the exact option (private charter vs. shared seat), not a headline number.",
                    },
                    {
                        title: "Red Flags on Price",
                        content: "A \"private\" boat quote that's close to the shared group per-person rate usually isn't actually a private charter — ask directly whether other travellers will be aboard. For inland trips, a price well under the ranges above often means fewer stops or a shorter route than advertised, not a genuine bargain.",
                    },
                    {
                        title: "How to Get a Fair Price",
                        content: "Ask the operator directly whether the quote is a full charter or a shared seat, and what the boat's maximum capacity is for your group size. On AsiaByLocals, every Krabi tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Krabi tours](/thailand/krabi) to compare real, current prices directly.",
                        tourCard: { slug: "khao-sok-private-boat-cheow-lan-lake-cave-and-kayak-in-krabi", title: "Khao Sok: Private Boat, Cheow Lan Lake, Cave and Kayak", description: "A real example of flat group pricing for a private inland boat trip.", price: "From $211", duration: "4 hours", rating: "4.8", reviews: "8", image: IMG.kayak },
                    },
                ],
                faqs: [
                    { q: "How much does a private boat charter cost in Krabi?", a: "A private longtail charter to Hong Island or the 4-island circuit typically runs $210-215 total for the boat. A private full-day speedboat charter to Phi Phi runs $500+ for the boat." },
                    { q: "Is a private boat cheaper than a shared group tour in Krabi?", a: "Per person, no — a shared group boat to Phi Phi runs roughly $115-130 per person, far less than chartering the whole boat privately. Private pricing buys control, not a discount." },
                    { q: "How do I know if a Krabi boat quote is really private?", a: "Ask directly whether other travellers will be aboard. A \"private\" quote close to the shared group per-person rate usually isn't an actual charter." },
                    { q: "What's usually included in a Krabi private boat price?", a: "Typically the boat, crew and fuel. Snorkelling gear, lunch and national park fees are sometimes separate — ask for the full breakdown before comparing prices." },
                ],
                jsonLd: {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": [
                        { "@type": "Question", "name": "How much does a private boat charter cost in Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "A private longtail charter to Hong Island or the 4-island circuit typically runs $210-215 total for the boat." } },
                        { "@type": "Question", "name": "Is a private boat cheaper than a shared group tour in Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "Per person, no — a shared group boat to Phi Phi runs roughly $115-130 per person." } },
                        { "@type": "Question", "name": "How do I know if a Krabi boat quote is really private?", "acceptedAnswer": { "@type": "Answer", "text": "Ask directly whether other travellers will be aboard." } },
                        { "@type": "Question", "name": "What's usually included in a Krabi private boat price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the boat, crew and fuel; gear, lunch and park fees are sometimes separate." } },
                    ],
                },
            };

        case "best-phi-phi-islands-tour-krabi":
            return {
                title: "Which Is the Best Phi Phi Islands Day Trip from Krabi?",
                seoTitle: "Best Phi Phi Islands Tour from Krabi 2026",
                description: "Compare real Phi Phi Islands day trips from Krabi, including Maya Bay — the beach made famous by the film The Beach.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/family-friendly-phi-phi-with-maya-bay-and-bamboo/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "The Phi Phi Islands, including the famous Maya Bay, are a genuine day trip from Krabi by speedboat — a different and more iconic destination than Krabi's own 4 Islands circuit.", tourCard: { slug: "family-friendly-phi-phi-with-maya-bay-and-bamboo", title: "Family-Friendly Phi Phi with Maya Bay and Bamboo", description: "A family-friendly day trip to Phi Phi Islands including Maya Bay and Bamboo Island.", price: "From $109", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/family-friendly-phi-phi-with-maya-bay-and-bamboo/img0/1600.webp" } },
                    { title: "Alternative: Full-Day Speedboat Route with Lunch", content: "A similarly priced full-day speedboat route with lunch included, worth comparing on exact stops and timing.", tourCard: { slug: "a-full-day-on-phi-phi-s-speedboat-route-lunch", title: "A Full Day on Phi Phi's Speedboat Route + Lunch", description: "A full-day Phi Phi Islands speedboat tour with lunch.", price: "From $109", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/a-full-day-on-phi-phi-s-speedboat-route-lunch/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Maya Bay has visitor-number restrictions and set opening hours to protect the reef, so stops there are typically timed rather than open-ended." }
                ],
                faqs: [
                    { q: "Can Phi Phi Islands be visited as a day trip from Krabi?", a: "Yes, by speedboat, and it's a different destination from Krabi's own 4 Islands tour." },
                    { q: "Is Maya Bay open to visitors?", a: "Yes, with visitor-number restrictions and set hours to protect the reef." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Can Phi Phi Islands be visited from Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, by speedboat day trip." } }
                ] },
            };

        case "is-emerald-pool-hot-springs-tour-worth-it-krabi":
            return {
                title: "Is the Emerald Pool & Hot Springs Tour Worth It in Krabi?",
                seoTitle: "Krabi Emerald Pool Hot Springs Tour 2026 | Honest Review",
                description: "An honest look at Krabi's Emerald Pool and hot springs waterfall day trip, a jungle-based alternative to the island-hopping circuit.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/emerald-pool-and-hot-springs-waterfall-half-day-trip-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "The Emerald Pool, a striking turquoise natural pool inside Khao Pra-Bang Khram forest, paired with natural hot springs, is a genuinely different landscape from Krabi's beaches and islands — worth it for a jungle-and-water change of pace.", tourCard: { slug: "emerald-pool-and-hot-springs-waterfall-half-day-trip-in-krabi", title: "Emerald Pool and Hot Springs Waterfall Half-Day Trip in Krabi", description: "A half-day trip to the Emerald Pool and hot springs.", price: "From $60", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/emerald-pool-and-hot-springs-waterfall-half-day-trip-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a swimsuit for both the Emerald Pool and the hot springs — this is one of the few Krabi day trips that doesn't involve a boat." }
                ],
                faqs: [
                    { q: "Is the Emerald Pool worth visiting in Krabi?", a: "Yes, for a genuinely different jungle-and-water landscape from Krabi's usual island and beach day trips." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Emerald Pool worth visiting?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a jungle-and-water landscape different from Krabi's islands and beaches." } }
                ] },
            };

        case "is-ethical-elephant-sanctuary-worth-it-krabi":
            return {
                title: "Is the Ethical Elephant Sanctuary Experience Worth It in Krabi?",
                seoTitle: "Krabi Elephant Sanctuary 2026 | Honest Review",
                description: "An honest look at Krabi's ethical elephant sanctuary experience, which emphasizes observation and feeding over elephant riding.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ethical-elephant-sanctuary-experience-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This sanctuary format prioritizes elephant welfare, with feeding and observation activities rather than riding, which has become the standard responsible way to interact with elephants in Thailand.", tourCard: { slug: "ethical-elephant-sanctuary-experience-in-krabi", title: "Ethical Elephant Sanctuary Experience in Krabi", description: "An ethical elephant sanctuary experience focused on feeding and observation.", price: "From $272", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ethical-elephant-sanctuary-experience-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "If elephant welfare matters to you, confirm the sanctuary doesn't offer riding and genuinely operates on a no-riding, observation-based model." }
                ],
                faqs: [
                    { q: "Is the Krabi elephant sanctuary ethical?", a: "This format emphasizes feeding and observation over riding, the standard responsible approach in Thailand today." },
                    { q: "Can I ride the elephants at this sanctuary?", a: "No, ethical sanctuaries like this one focus on feeding and observation rather than riding." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Krabi elephant sanctuary ethical?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it emphasizes feeding and observation over riding." } }
                ] },
            };

        case "is-zipline-adventure-worth-it-krabi":
            return {
                title: "Is the Zipline Adventure Worth It in Krabi?",
                seoTitle: "Krabi Zipline Adventure 2026 | Honest Review",
                description: "An honest look at Krabi's canopy zipline courses above Ao Nang, short adventure add-ons rather than all-day excursions.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/10-line-zipline-adventure-with-80m-double-and-high-zip-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Krabi's zipline courses run through canopy platforms on the hills behind Ao Nang, with coastline views and no climbing experience needed. This 10-line version with an 80-metre double zip takes about half an hour, making it an easy add-on before or after a beach day rather than a full excursion.", tourCard: { slug: "10-line-zipline-adventure-with-80m-double-and-high-zip-in-krabi", title: "10-Line Zipline Adventure with 80m Double and High Zip in Krabi", description: "A fast-paced ten-line canopy zipline course above Ao Nang.", price: "From $45", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/10-line-zipline-adventure-with-80m-double-and-high-zip-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Half an hour on the lines is short enough to slot in either side of a longer island or boat trip the same day." }
                ],
                faqs: [
                    { q: "Is the Krabi zipline worth it?", a: "Yes, as a quick half-hour adventure add-on with coastline views above Ao Nang, not a full-day activity." },
                    { q: "Do I need experience to try the Krabi zipline?", a: "No, guides clip you in at every platform and no prior experience or climbing strength is needed." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Krabi zipline worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, as a quick half-hour canopy adventure above Ao Nang." } }
                ] },
            };

        case "is-freediving-course-worth-it-krabi":
            return {
                title: "Is the Freediving Course Worth It in Krabi?",
                seoTitle: "Krabi Freediving Course 2026 | Honest Review",
                description: "An honest look at Krabi's AIDA Discover Freediving course, a structured introduction to breath-hold diving rather than a casual snorkel stop.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/1-or-2-day-aida-discover-freediving-course-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This AIDA Discover course covers theory, mobility and breath-hold sessions in confined water, a genuine introduction to freediving technique rather than a quick try-dive. Worth it if you want to actually learn the sport, not just float with a mask on.", tourCard: { slug: "1-or-2-day-aida-discover-freediving-course-in-krabi", title: "1- or 2-Day AIDA Discover Freediving Course in Krabi", description: "A structured AIDA Discover Freediving course with theory and breath-hold training.", price: "From $303", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/1-or-2-day-aida-discover-freediving-course-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "The 1-day format covers the core skills; the 2-day version adds more supervised practice if you want to build confidence before trying it in open water." }
                ],
                faqs: [
                    { q: "Is the Krabi freediving course worth it?", a: "Yes, if you want a real introduction to freediving technique with proper theory and breath-hold training, not just a casual snorkel." },
                    { q: "Do I need swimming experience for the Krabi freediving course?", a: "Being a comfortable swimmer helps, but the course starts from theory and basic confined-water breath-hold sessions." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Krabi freediving course worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a structured introduction to freediving technique." } }
                ] },
            };

        case "is-4-islands-tour-worth-it-krabi":
            return {
                title: "Is the 4 Islands Tour Worth It in Krabi?",
                seoTitle: "Krabi 4 Islands Tour 2026 | Honest Review",
                description: "An honest look at Krabi's 4 Islands day trip, the area's single most popular boat tour covering Phra Nang Cave Beach, Chicken Island, and more.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/4-islands-day-trip-by-longtail-boat-or-speedboat/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "This is Krabi's single most popular boat tour, covering four distinct stops including Phra Nang Cave Beach and the distinctively shaped Chicken Island, giving genuine variety of beaches and snorkeling spots in one affordable day.", tourCard: { slug: "4-islands-day-trip-by-longtail-boat-or-speedboat", title: "4 Islands Day Trip by Longtail Boat or Speedboat", description: "A day trip to four islands near Krabi by longtail boat or speedboat.", price: "From $29", duration: "6.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/4-islands-day-trip-by-longtail-boat-or-speedboat/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A speedboat covers more ground faster than a traditional longtail boat, worth the small extra cost if you want more time actually in the water rather than traveling between stops." }
                ],
                faqs: [
                    { q: "Is the 4 Islands tour worth it in Krabi?", a: "Yes, it's the area's single most popular boat tour for good reason, giving genuine variety of beaches and snorkeling in one affordable day." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the 4 Islands tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for genuine variety of beaches and snorkeling spots in one affordable day, Krabi's most popular boat tour." } }
                ] },
            };

        case "is-7-islands-sunset-plankton-tour-worth-it-krabi":
            return {
                title: "Is the 7 Islands Sunset and Plankton Tour Worth It in Krabi?",
                seoTitle: "Krabi 7 Islands Sunset Plankton Tour 2026 | Honest Review",
                description: "An honest look at the 7 Islands sunset tour with bioluminescent plankton swimming, a genuinely different evening activity from Krabi's daytime island-hopping.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/7-islands-sunset-and-plankton-swim-with-bbq-dinner-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Bioluminescent plankton make the water glow when disturbed at night, and swimming in it after a sunset cruise past seven islands with a BBQ dinner is a genuinely different experience from a standard daytime island-hopping tour.", tourCard: { slug: "7-islands-sunset-and-plankton-swim-with-bbq-dinner-in-krabi", title: "7 Islands Sunset and Plankton Swim with BBQ Dinner", description: "A sunset tour of seven islands with bioluminescent plankton swimming and BBQ dinner.", price: "From $56", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/7-islands-sunset-and-plankton-swim-with-bbq-dinner-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Plankton glow is most visible on darker nights with less moonlight — ask your operator if the tour date falls near a full moon, which can dim the effect." }
                ],
                faqs: [
                    { q: "Is the 7 Islands sunset plankton tour worth it?", a: "Yes, for a genuinely different nighttime experience swimming in glowing bioluminescent water, distinct from standard daytime island-hopping." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the 7 Islands sunset and plankton tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuinely different nighttime swimming experience in glowing bioluminescent plankton." } }
                ] },
            };

        case "is-phi-phi-islands-tour-worth-it-krabi":
            return {
                title: "Is the Phi Phi Islands Tour Worth It from Krabi?",
                seoTitle: "Phi Phi Islands Tour from Krabi 2026 | Honest Review",
                description: "An honest look at the 2-day Phi Phi Islands tour, reaching Thailand's most famous island group beyond a rushed day trip.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-phi-phi-islands-tour-with-hotel-and-transfer/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "The Phi Phi Islands, including the famous Maya Bay, are Thailand's most recognizable island group, and staying overnight rather than rushing through on a single day gives genuine time to see the islands without the midday crowds of day-tripping boats.", tourCard: { slug: "2-day-phi-phi-islands-tour-with-hotel-and-transfer", title: "2-Day Phi Phi Islands Tour with Hotel and Transfer", description: "A 2-day tour to the Phi Phi Islands with hotel stay and transfers.", price: "From $202", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-phi-phi-islands-tour-with-hotel-and-transfer/img0/1600.webp" } },
                    { title: "Practical Tips", content: "An overnight stay means you can see Maya Bay in the early morning or evening, avoiding the peak midday crowds that day-trip boats bring in." }
                ],
                faqs: [
                    { q: "Is the Phi Phi Islands tour worth it from Krabi?", a: "Yes, an overnight stay lets you see Maya Bay and the islands without the midday crowds that day-trip boats bring." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Phi Phi Islands tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, an overnight stay avoids the midday crowds that day-trip boats bring to this famous island group." } }
                ] },
            };

        case "is-khao-sok-cheow-lan-lake-tour-worth-it-krabi":
            return {
                title: "Is the Khao Sok and Cheow Lan Lake Tour Worth It from Krabi?",
                seoTitle: "Khao Sok Cheow Lan Lake Tour 2026 | Honest Review",
                description: "An honest look at the 2-day Khao Sok jungle safari with an overnight stay, a genuine rainforest and lake experience distinct from Krabi's beach and island circuit.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-khao-sok-jungle-safari-with-overnight-stay-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Khao Sok National Park and Cheow Lan Lake offer dramatic limestone cliffs rising from the water and genuine rainforest wildlife-spotting, a completely different ecosystem from Krabi's beaches and islands, usually including an overnight stay in a floating raft house.", tourCard: { slug: "2-day-khao-sok-jungle-safari-with-overnight-stay-in-krabi", title: "2-Day Khao Sok Jungle Safari with Overnight Stay", description: "A 2-day jungle safari in Khao Sok National Park with an overnight stay.", price: "From $671", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-khao-sok-jungle-safari-with-overnight-stay-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "The floating raft house overnight stay is a genuine highlight — ask about the specific accommodation style before booking if that's a priority." }
                ],
                faqs: [
                    { q: "Is Khao Sok worth visiting from Krabi?", a: "Yes, for a completely different rainforest and lake ecosystem from Krabi's beaches, with dramatic limestone cliffs and genuine wildlife-spotting." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Khao Sok and Cheow Lan Lake tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a completely different rainforest and lake ecosystem distinct from Krabi's beach and island circuit." } }
                ] },
            };

        case "is-hong-island-lagoon-tour-worth-it-krabi":
            return {
                title: "Is the Hong Island Lagoon Tour Worth It in Krabi?",
                seoTitle: "Hong Island Lagoon Tour 2026 | Honest Review",
                description: "An honest look at the Hong Island lagoon speedboat tour, reaching a hidden lagoon surrounded by dramatic limestone cliffs.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/a-swift-marine-journey-to-the-secrets-of-hong-lagoon-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Hong Island's hidden lagoon sits enclosed by dramatic limestone cliffs, reachable by boat through a narrow channel at the right tide, giving a genuinely secluded feel distinct from the busier main beaches of the 4 Islands tour.", tourCard: { slug: "a-swift-marine-journey-to-the-secrets-of-hong-lagoon-in-krabi", title: "A Swift Marine Journey to the Secrets of Hong Lagoon", description: "A speedboat tour to the hidden Hong Island lagoon.", price: "From $54", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/a-swift-marine-journey-to-the-secrets-of-hong-lagoon-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Access to the lagoon depends on the tide — your operator will time the visit accordingly, so don't be surprised if the itinerary shifts slightly." }
                ],
                faqs: [
                    { q: "Is the Hong Island lagoon tour worth it?", a: "Yes, for a genuinely secluded lagoon enclosed by limestone cliffs, distinct from the busier main beaches of standard island tours." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Hong Island lagoon tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuinely secluded lagoon experience enclosed by dramatic limestone cliffs." } }
                ] },
            };

        case "is-railay-rock-climbing-worth-it-krabi":
            return {
                title: "Is Railay Rock Climbing Worth It in Krabi?",
                description: "An honest look at the Railay rock climbing, bat cave, and viewpoint abseil tour, on some of Krabi's most famous limestone cliffs.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/railay-rock-climbing-bat-cave-and-viewpoint-abseil/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Railay's limestone cliffs are genuinely world-famous among climbers, and this guided half-day session with a bat cave stop and viewpoint abseil is a solid way to try the sport even with zero prior climbing experience.", tourCard: { slug: "railay-rock-climbing-bat-cave-and-viewpoint-abseil", title: "Railay Rock Climbing, Bat Cave & Viewpoint Abseil", description: "A guided rock climbing session on Railay's limestone cliffs with a bat cave stop and viewpoint abseil.", price: "From $68", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/railay-rock-climbing-bat-cave-and-viewpoint-abseil/img0/1600.webp" } },
                    { title: "Practical Tips", content: "No prior climbing experience is needed — guides set routes for beginners, so this works even for a first-time try." }
                ],
                faqs: [
                    { q: "Is Railay rock climbing worth it in Krabi?", a: "Yes, Railay's cliffs are genuinely world-famous among climbers, and guides can set beginner-friendly routes for first-timers." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is Railay rock climbing worth it in Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, Railay's cliffs are world-famous among climbers and beginner-friendly routes are available." } }
                ] },
            };

        case "is-thai-cooking-class-worth-it-krabi":
            return {
                title: "Is a Traditional Thai Cooking Class Worth It in Krabi?",
                description: "An honest look at the traditional Thai cooking class in Krabi, a hands-on half-day lesson in local dishes.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/traditional-thai-cooking-class-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A hands-on 3.5-hour cooking class is a solid non-beach day in Krabi, teaching a handful of Thai dishes you can actually recreate at home, and it pairs well as a change of pace between island-hopping days.", tourCard: { slug: "traditional-thai-cooking-class-in-krabi", title: "Traditional Thai Cooking Class in Krabi", description: "A hands-on traditional Thai cooking class in Krabi.", price: "From $77", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/traditional-thai-cooking-class-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "A good rainy-day activity or a change of pace between island-hopping trips." }
                ],
                faqs: [
                    { q: "Is the Thai cooking class worth it in Krabi?", a: "Yes, it's a solid non-beach day that teaches dishes you can actually recreate at home." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Thai cooking class worth it in Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it's a solid non-beach activity teaching dishes you can recreate at home." } }
                ] },
            };

        case "is-muay-thai-fight-worth-it-krabi":
            return {
                title: "Is the Muay Thai Live Fight Experience Worth It in Krabi?",
                description: "An honest look at watching a live Muay Thai fight in Krabi, with transfer included.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/muay-thai-live-fight-experience-with-transfer-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Watching a genuine live Muay Thai match ringside gives a different kind of cultural experience than training a class yourself, and with transfer included there's no need to arrange your own way to the stadium.", tourCard: { slug: "muay-thai-live-fight-experience-with-transfer-in-krabi", title: "Muay Thai Live Fight Experience with Transfer", description: "A ticket to watch a live Muay Thai fight in Krabi, with round-trip transfer.", price: "From $82", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/muay-thai-live-fight-experience-with-transfer-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Check fight nights in advance, since matches run on a fixed weekly schedule rather than every night." }
                ],
                faqs: [
                    { q: "Is the Muay Thai live fight experience worth it in Krabi?", a: "Yes, watching a genuine live match ringside is a distinct cultural experience from taking a training class yourself." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Muay Thai live fight worth it in Krabi?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, for a genuine cultural experience watching a live match ringside." } }
                ] },
            };

        case "is-ko-lanta-emerald-cave-tour-worth-it-krabi":
            return {
                title: "Is the Ko Lanta Emerald Cave & 4 Islands Tour Worth It from Krabi?",
                description: "An honest look at the Ko Lanta Emerald Cave and 4 Islands longtail boat tour, a swim-through sea cave distinct from Krabi's other island-hopping routes.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ko-lanta-emerald-cave-and-4-islands-tour-by-longtail-boat-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "The Emerald Cave near Ko Lanta is a swim-through sea cave opening onto a hidden hidden-beach lagoon, a genuinely different feature from the standard Hong or 4 Islands routes departing closer to Krabi town.", tourCard: { slug: "ko-lanta-emerald-cave-and-4-islands-tour-by-longtail-boat-krabi", title: "Ko Lanta Emerald Cave & 4 Islands Tour", description: "A longtail boat tour to Ko Lanta's Emerald Cave and 4 nearby islands.", price: "From $47", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ko-lanta-emerald-cave-and-4-islands-tour-by-longtail-boat-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "You'll need to swim or wade through a dark section of the cave to reach the hidden lagoon, so come prepared to get wet." }
                ],
                faqs: [
                    { q: "Is the Ko Lanta Emerald Cave tour worth it from Krabi?", a: "Yes, the swim-through sea cave and hidden lagoon are genuinely different from the standard Hong or 4 Islands routes." }
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "Is the Ko Lanta Emerald Cave tour worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the swim-through cave and hidden lagoon are genuinely different from standard island-hopping routes." } }
                ] },
            };

        case "is-blue-dragon-cabaret-worth-it-krabi":
            return {
                title: "Is the Blue Dragon Cabaret Worth It in Krabi?",
                description: "An honest look at the Blue Dragon Cabaret show in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/blue-dragon-cabaret-ticket-dazzling-night-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A lively, Thailand-style cabaret show with costumes, music and dance, worth it as a fun evening activity distinct from Krabi's usual beach bars and boat days — the same genre of show found at Phuket's Patong but on a smaller, local scale here.", tourCard: { slug: "blue-dragon-cabaret-ticket-dazzling-night-in-krabi", title: "Blue Dragon Cabaret Ticket Dazzling Night in Krabi", description: "A ticket to the Blue Dragon Cabaret show in Krabi.", price: "From $33", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/blue-dragon-cabaret-ticket-dazzling-night-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Book a table close to the stage if you want the full experience — seating further back can feel distant for a show this visual." }
                ],
                faqs: [
                    { q: "Is the Blue Dragon Cabaret worth it in Krabi?", a: "Yes, as a fun, lively evening activity, a genuine change of pace from the beach bars and boat days that dominate most Krabi itineraries." }
                ],
            };

        case "is-private-muay-thai-training-session-worth-it-krabi":
            return {
                title: "Is the Private 1-on-1 Muay Thai Training Session Worth It in Krabi?",
                description: "An honest look at the private 1-on-1 Muay Thai training session in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-1-on-1-muay-thai-session-at-e-n-muaythai-gym-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Distinct from watching a live fight, this is a hands-on private training session with a working gym's own trainer, worth it for travelers who want to actually learn Muay Thai technique rather than just spectate.", tourCard: { slug: "private-1-on-1-muay-thai-session-at-e-n-muaythai-gym-in-krabi", title: "Private 1-on-1 Muay Thai Session at E.N. Muaythai Gym in Krabi", description: "A private one-on-one Muay Thai training session with a gym trainer.", price: "From $31", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/private-1-on-1-muay-thai-session-at-e-n-muaythai-gym-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Wear light athletic clothing and expect a genuinely physical hour — this is real training, not a staged photo-op session." }
                ],
                faqs: [
                    { q: "Is the private 1-on-1 Muay Thai training session worth it in Krabi?", a: "Yes, for travelers who want to actually learn technique hands-on, distinct from just watching a live fight." }
                ],
            };

        case "is-krabi-local-food-night-market-worth-it-krabi":
            return {
                title: "Is the Krabi Local Food and Night Market Experience Worth It?",
                description: "An honest look at the Krabi local food and night market experience.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/krabi-local-food-and-night-market-experience-by-local-operator/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A guided walk through a local night market with a guide pointing out what's actually worth eating, worth it for travelers who want more than Ao Nang's tourist-priced beach road but don't want to navigate an unfamiliar market alone.", tourCard: { slug: "krabi-local-food-and-night-market-experience-by-local-operator", title: "Krabi Local Food and Night Market Experience", description: "A guided food experience through a local night market in Krabi.", price: "From $43", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/krabi-local-food-and-night-market-experience-by-local-operator/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Go hungry and pace yourself — a good night market walk means sampling from several stalls rather than one big sit-down meal." }
                ],
                faqs: [
                    { q: "Is the Krabi local food and night market experience worth it?", a: "Yes, a guide takes the guesswork out of an unfamiliar market and steers you past the tourist-priced beach road eats." }
                ],
            };

        case "is-jurassic-trails-atv-kayaking-worth-it-krabi":
            return {
                title: "Is the Jurassic Trails ATV Ride and Kayaking Tour Worth It in Krabi?",
                description: "An honest look at the Jurassic Trails ATV ride and kayaking tour in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Combining an ATV ride through jungle trails with a kayaking stop gives a genuinely active, varied half-day, worth it for travelers who want more adrenaline than a standard mangrove paddle without committing to a full-day activity.", tourCard: { slug: "jurassic-trails-atv-ride-and-kayaking-tour-in-krabi", title: "Jurassic Trails ATV Ride and Kayaking Tour in Krabi", description: "A combined ATV ride and kayaking tour through Krabi's jungle trails.", price: "From $35", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a change of clothes — you'll get muddy on the ATV portion and wet on the kayak, often in the same outing." }
                ],
                faqs: [
                    { q: "Is the Jurassic Trails ATV ride and kayaking tour worth it in Krabi?", a: "Yes, for a genuinely active, varied half-day with more adrenaline than a standard mangrove paddle alone." }
                ],
            };

        case "is-ao-nang-bar-crawl-worth-it-krabi":
            return {
                title: "Is the Ao Nang Bar Crawl Worth It in Krabi?",
                description: "An honest look at the Ao Nang bar crawl covering five venues with free shots and a club finish.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Hitting five venues in one guided night with a club finish takes the planning out of a night out, worth it specifically for solo travelers or small groups wanting to meet people and hit Ao Nang's nightlife spots without researching them individually.", tourCard: { slug: "ao-nang-venues-guided-tour", title: "Ao Nang Bar Crawl: Five Venues, Free Shots and a Club Finish", description: "A guided bar crawl through five Ao Nang venues ending at a club.", price: "From $27", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Pace your drinking across five venues and a club finish — it's a long night, and the free shots at each stop add up." }
                ],
                faqs: [
                    { q: "Is the Ao Nang bar crawl worth it in Krabi?", a: "Yes, specifically for solo travelers or small groups wanting an easy, social night out without planning their own bar route." }
                ],
            };

        case "is-deer-farm-experience-worth-it-krabi":
            return {
                title: "Is the Deer Farm Experience with Feeding, Dining and Sunset Worth It?",
                description: "An honest look at the deer farm experience with feeding, dining, and sunset near Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Feeding deer at a dedicated farm followed by dinner and sunset views gives a genuinely different, calmer wildlife activity than Krabi's usual elephant sanctuaries and boat tours, worth it specifically for families or travelers wanting a relaxed, low-key evening.", tourCard: { slug: "deer-farm-experience-with-feeding-dining-and-sunset-trang-in-krabi", title: "Deer Farm Experience with Feeding, Dining and Sunset – Trang", description: "A deer farm feeding experience with dining and sunset views.", price: "From $50", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Confirm the exact pickup location and distance beforehand, since this experience is based out toward Trang, not directly in central Krabi." }
                ],
                faqs: [
                    { q: "Is the deer farm experience worth it near Krabi?", a: "Yes, specifically for families or travelers wanting a calm, low-key wildlife evening, a genuine change of pace from elephant sanctuaries and boat tours." }
                ],
            };

        case "is-stand-up-paddle-board-rental-worth-it-krabi":
            return {
                title: "Is Stand Up Paddle Board Rental at Ao Nang Beach Worth It?",
                description: "An honest look at the stand up paddle board rental at Ao Nang Beach in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Renting your own paddle board gives genuine freedom to explore Ao Nang's waters at your own pace, worth it specifically for confident, independent travelers who'd rather set their own route than join a guided kayak or boat tour.", tourCard: { slug: "stand-up-paddle-board-rental-ao-nang-beach", title: "Stand Up Paddle Board Rental Ao Nang Beach", description: "A stand up paddle board rental at Ao Nang Beach.", price: "From $67", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Check conditions before heading out on your own — Ao Nang's waters can get choppier in the afternoon, so mornings are generally calmer for paddling." }
                ],
                faqs: [
                    { q: "Is the stand up paddle board rental worth it at Ao Nang Beach?", a: "Yes, specifically for confident, independent travelers wanting to explore the water at their own pace rather than joining a guided tour." }
                ],
            };

        case "is-krabi-sunrise-market-river-heritage-tour-worth-it-krabi":
            return {
                title: "Is the Krabi Sunrise Market and River Heritage Tour Worth It?",
                description: "An honest look at the Krabi sunrise market and river heritage tour.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Visiting Krabi's morning market and riverside heritage sites gives a genuinely local, non-beach side of the town, worth it specifically for travelers wanting to see how residents actually shop and live rather than another island-hopping day.", tourCard: { slug: "krabi-sunrise-market-and-river-heritage-tour-by-local-operator", title: "Krabi Sunrise Market and River Heritage Tour", description: "A guided tour of Krabi's sunrise market and riverside heritage sites.", price: "From $74", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/jurassic-trails-atv-ride-and-kayaking-tour-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Set an early alarm — the market's genuine local atmosphere is at its best before the day heats up." }
                ],
                faqs: [
                    { q: "Is the Krabi sunrise market and river heritage tour worth it?", a: "Yes, for travelers wanting a genuinely local, non-beach side of Krabi Town, distinct from another island-hopping day." }
                ],
            };

        case "is-khao-ngon-nak-trekking-worth-it-krabi":
            return {
                title: "Is the Khao Ngon Nak Trekking Experience Worth It in Krabi?",
                description: "An honest look at the Khao Ngon Nak trekking experience in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/khao-ngon-nak-trekking-experience-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Khao Ngon Nak's ridge trail, known locally as the Dragon Crest trek, gives a genuinely rewarding jungle hike with sweeping views over Krabi's karst coastline, worth it for travelers wanting a free or low-cost active alternative to the boat-based island days.", tourCard: { slug: "khao-ngon-nak-trekking-experience-in-krabi", title: "Khao Ngon Nak Trekking Experience in Krabi", description: "A guided trekking experience up Khao Ngon Nak's Dragon Crest ridge trail.", price: "From $256", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/khao-ngon-nak-trekking-experience-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Start early morning, since the trail has little shade and gets genuinely hot and humid by midday." }
                ],
                faqs: [
                    { q: "Is the Khao Ngon Nak trek worth it in Krabi?", a: "Yes, for travelers wanting a genuinely rewarding jungle hike with coastal karst views, as an active alternative to the boat-based island days." }
                ],
            };

        case "is-khao-khanab-nam-caves-worth-it-krabi":
            return {
                title: "Is the Khao Khanab Nam Caves Tour Worth It in Krabi?",
                description: "An honest look at the Khao Khanab Nam Caves tour with romantic boat ride in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/khao-khanab-nam-caves-tour-with-romantic-boat-ride-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Khao Khanab Nam's twin limestone peaks and riverside caves give a quick, scenic stop reachable right from Krabi Town, and the boat ride itself is a genuinely relaxed way to see the karst formations up close, worth it for travelers with limited time wanting an easy add-on.", tourCard: { slug: "khao-khanab-nam-caves-tour-with-romantic-boat-ride-in-krabi", title: "Khao Khanab Nam Caves Tour with Romantic Boat Ride in Krabi", description: "A boat tour to Khao Khanab Nam's limestone caves in Krabi.", price: "From $194", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/khao-khanab-nam-caves-tour-with-romantic-boat-ride-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Time it for late afternoon, when the light on the limestone cliffs and river is at its most photogenic." }
                ],
                faqs: [
                    { q: "Is the Khao Khanab Nam Caves tour worth it in Krabi?", a: "Yes, for travelers with limited time wanting an easy, scenic boat trip right from Krabi Town." }
                ],
            };

        case "is-daeng-island-sunset-plankton-worth-it-krabi":
            return {
                title: "Is the Daeng Island Sunset and Bioluminescent Plankton Tour Worth It?",
                description: "An honest look at the Daeng Island sunset and bioluminescent plankton tour in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/daeng-island-sunset-and-bioluminescent-plankton-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Daeng Island's quieter sunset and the genuine glow of bioluminescent plankton after dark give a two-stage evening most standard island tours don't cover, worth it for travelers wanting both a sunset view and a real nighttime natural phenomenon in one trip.", tourCard: { slug: "daeng-island-sunset-and-bioluminescent-plankton-in-krabi", title: "Daeng Island Sunset and Bioluminescent Plankton in Krabi", description: "A sunset and bioluminescent plankton tour at Daeng Island in Krabi.", price: "From $241", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/daeng-island-sunset-and-bioluminescent-plankton-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Check the moon phase before booking — bioluminescence is far more visible on darker, moonless nights." }
                ],
                faqs: [
                    { q: "Is the Daeng Island sunset and plankton tour worth it in Krabi?", a: "Yes, for travelers wanting both a sunset view and a genuine bioluminescent plankton experience in one evening trip." }
                ],
            };

        case "best-pub-crawl-tour-ao-nang":
            return {
                title: "Which Is the Best Pub Crawl in Ao Nang?",
                seoTitle: "Best Pub Crawl Ao Nang Krabi 2026",
                description: "A standard nightlife pub crawl, a budget version, a five-venue bar crawl with free shots, or a nomad-focused crawl: an honest comparison of Ao Nang pub crawls.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/krabi-pub-crawl-the-best-nightlife-tour-in-ao-nang-by-local-operator/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best pub crawl covers Ao Nang's nightlife across several venues in one night, since it's a straightforward way to see the strip's main bars without planning your own route.",
                        tourCard: { slug: "krabi-pub-crawl-the-best-nightlife-tour-in-ao-nang-by-local-operator", title: "Krabi Pub Crawl - The Best Nightlife Tour in Ao Nang!", description: "A standard nightlife pub crawl through Ao Nang's main bars.", price: "From $19", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/krabi-pub-crawl-the-best-nightlife-tour-in-ao-nang-by-local-operator/img0/1600.webp" }
                    },
                    {
                        title: "If you want free shots at five venues",
                        content: "This version hits five specific venues with free shots included, finishing at a club, worth it for travelers who want a structured route and some drinks covered in the price.",
                        tourCard: { slug: "ao-nang-venues-guided-tour", title: "Ao Nang Bar Crawl: Five Venues, Free Shots and a Club Finish", description: "A guided bar crawl through five venues with free shots and a club finish.", price: "From $27", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364556/asiabylocals/tours/krabi-617-krabi-pub-crawl-join-nomads-for-the-best-night-in-ao-nang/hq_tour_img_1.jpg" }
                    },
                    {
                        title: "If you want a social, nomad-focused crawl",
                        content: "This version is framed around meeting other travelers, worth it if you're solo or want a more social group atmosphere for the night out.",
                        tourCard: { slug: "krabi-pub-crawl-join-nomads-for-the-best-night-in-ao-nang-by-local-operator", title: "Krabi Pub Crawl - Join Nomads For The Best Night in Ao Nang!", description: "A social, traveler-focused pub crawl through Ao Nang.", price: "From $35", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/krabi-pub-crawl-join-nomads-for-the-best-night-in-ao-nang-by-local-operator/img0/1600.webp" }
                    },
                    {
                        title: "Practical Tips",
                        content: "Most pub crawls start in the early evening and run for a few hours across several stops, so pace your drinking given the number of venues involved. Bring a form of ID, since some venues check at the door."
                    }
                ],
                faqs: [
                    { q: "What is the best pub crawl in Ao Nang?", a: "A standard nightlife tour suits most visitors; add free shots and a club finish, or go for a social, traveler-focused version depending on your preference." },
                    { q: "Is a pub crawl in Ao Nang good for solo travelers?", a: "Yes, several versions are specifically framed around meeting other travelers in a group setting." },
                    { q: "How many bars are included in an Ao Nang pub crawl?", a: "Most cover 4-5 venues across the night, often finishing at a club." },
                ],
            };

        case "best-kayaking-tour-krabi":
            return {
                title: "Which Is the Best Kayaking Tour in Krabi?",
                seoTitle: "Best Kayaking Tour Krabi 2026: Honest Comparison",
                description: "A cheap sunset Klong Root paddle, an Ao Thalane limestone-canyon tour, an early-morning version, or a half-day mangrove escape: an honest comparison of Krabi kayaking tours.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sunset-kayaking-through-klong-root-in-krabi/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best kayaking tour is sunset kayaking through Klong Root, since the water there is genuinely clear enough that kayaks appear to float on air, and the sunset timing gives the best light for photos at a low price.",
                        tourCard: { slug: "sunset-kayaking-through-klong-root-in-krabi", title: "Sunset Kayaking through Klong Root in Krabi", description: "A sunset kayaking tour through Klong Root's clear water.", price: "From $27", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sunset-kayaking-through-klong-root-in-krabi/img0/1600.webp" }
                    },
                    {
                        title: "If you want limestone canyons and mangroves",
                        content: "This version paddles through Ao Thalane's limestone canyons and monkey coves, worth it for travelers who want dramatic karst scenery rather than the clear-water focus of Klong Root.",
                        tourCard: { slug: "ao-thalane-guided-tour", title: "Ao Thalane Kayaking: Limestone Canyons and Monkey Coves", description: "A guided kayaking tour through Ao Thalane's limestone canyons.", price: "From $27", duration: "4 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364493/asiabylocals/tours/krabi-611-krabi-ao-thalane-mangrove-kayaking-tour-with-pickup/hq_tour_img_1.jpg" }
                    },
                    {
                        title: "If you want it early morning",
                        content: "This version departs at dawn, worth it for travelers who want calmer water and cooler temperatures, plus a better chance at wildlife sightings before the heat sets in.",
                        tourCard: { slug: "khlong-rud-early-morning-kayaking-tour-in-krabi", title: "Khlong Rud Early Morning Kayaking Tour in Krabi", description: "An early-morning kayaking tour through Khlong Rud.", price: "From $28", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/khlong-rud-early-morning-kayaking-tour-in-krabi/img0/1600.webp" }
                    },
                    {
                        title: "If you want a longer mangrove escape",
                        content: "This half-day version spends more time in the Ao Thalane mangroves, worth it for travelers who want a slower, more immersive paddle rather than a quick 2-3 hour outing.",
                        tourCard: { slug: "ao-thalane-bay-half-day-tour", title: "Paddle the Ao Thalane Mangroves: Half-Day Kayak Escape", description: "A half-day kayaking escape through the Ao Thalane mangroves.", price: "From $40", duration: "4.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364481/asiabylocals/tours/krabi-610-krabi-kayak-adventure-through-ao-thalane-mangrove-forest/hq_tour_img_1.png" }
                    },
                    {
                        title: "Practical Tips",
                        content: "Bring a dry bag for your phone or camera regardless of which tour you book, since kayaking involves real water exposure. Klong Root and Ao Thalane are inland, sheltered spots, so they run even when the sea is too rough for island-hopping boats."
                    }
                ],
                faqs: [
                    { q: "What is the best kayaking tour in Krabi?", a: "A sunset Klong Root paddle suits most visitors for clear water and good light; Ao Thalane suits those wanting dramatic limestone canyon scenery instead." },
                    { q: "Does kayaking run in Krabi during rainy season?", a: "Yes, Klong Root and Ao Thalane are sheltered inland spots that run even when sea conditions are too rough for island-hopping boats." },
                    { q: "What makes Klong Root's water so clear?", a: "It's a spring-fed waterway, clear enough that kayaks appear to float on air above the riverbed." }
                ],
            };

        case "best-railay-beach-tour-krabi":
            return {
                title: "Which Is the Best Railay Beach Tour in Krabi?",
                seoTitle: "Best Railay Beach Tour Krabi 2026",
                description: "A budget sunset plankton cruise, a 4-islands buffet combo, a rock climbing and bat cave adventure, or a 3-mountain sunrise trek: an honest comparison of Railay Beach tours in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/railay-phra-nang-and-diamond-cave-sunset-plankton-tour/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best Railay Beach tour pairs Phra Nang and Diamond Cave with a sunset bioluminescent plankton swim, since it covers the area's famous beaches and glowing-water phenomenon at the lowest price among the real options.",
                        tourCard: { slug: "railay-phra-nang-and-diamond-cave-sunset-plankton-tour", title: "Railay Phra Nang and Diamond Cave Sunset Plankton Tour", description: "A sunset tour of Railay's Phra Nang beach, Diamond Cave, and bioluminescent plankton.", price: "From $31", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/railay-phra-nang-and-diamond-cave-sunset-plankton-tour/img0/1600.webp" },
                    },
                    {
                        title: "If you want more islands added",
                        content: "This version combines Railay Bay with a 4-islands tour and buffet lunch, worth it for travelers who want to see beyond just Railay in the same outing.",
                        tourCard: { slug: "railay-bay-and-4-islands-tour-with-buffet-lunch", title: "Railay Bay and 4 Islands Tour with Buffet Lunch", description: "A tour combining Railay Bay with a 4-islands trip and buffet lunch.", price: "From $37", duration: "5.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/railay-bay-and-4-islands-tour-with-buffet-lunch/img0/1600.webp" },
                    },
                    {
                        title: "If climbing is the real draw",
                        content: "This version is a guided rock climbing adventure with a bat cave visit and a viewpoint abseil, worth it for travelers who came to Railay specifically for its famous limestone cliffs rather than just the beaches.",
                        tourCard: { slug: "railay-rock-climbing-bat-cave-and-viewpoint-abseil", title: "Railay Rock Climbing, Bat Cave and Viewpoint Abseil", description: "A guided rock climbing adventure in Railay with a bat cave visit and viewpoint abseil.", price: "From $68", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/railay-rock-climbing-bat-cave-and-viewpoint-abseil/img0/1600.webp" },
                    },
                    {
                        title: "If you want a genuine hiking challenge",
                        content: "This version is a 3-mountain trek with sunrise views, worth it for travelers who want a real physical challenge and panoramic views over Railay's limestone karst landscape rather than a boat-based day.",
                        tourCard: { slug: "railay-island-3-mountain-trek-with-sunrise-views-krabi", title: "Railay Island: 3-Mountain Trek with Sunrise Views", description: "A 3-mountain sunrise trek on Railay Island.", price: "From $136", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/railay-island-3-mountain-trek-with-sunrise-views-krabi/img0/1600.webp" },
                    },
                    {
                        title: "Practical Tips",
                        content: "Railay has no road access and is reached only by longtail boat from Ao Nang or Krabi town, so build the boat crossing into your schedule regardless of which tour you book. Railay is world-famous among climbers for its limestone cliffs, so if climbing interests you even casually, this is one of the best places in the world to try it for the first time."
                    }
                ],
                faqs: [
                    { q: "What is the best Railay Beach tour in Krabi?", a: "A sunset Phra Nang and plankton tour suits most visitors at the lowest price; add a 4-islands combo for more scenery, or go for rock climbing or the 3-mountain trek for an active challenge." },
                    { q: "How do you get to Railay Beach?", a: "Only by longtail boat from Ao Nang or Krabi town, since there's no road access to the peninsula." },
                    { q: "Is Railay good for rock climbing?", a: "Yes, it's world-famous among climbers for its limestone cliffs, making it one of the best places globally to try climbing for the first time." },
                ],
            };

        case "best-emerald-pool-tiger-cave-tour-krabi":
            return {
                title: "Which Is the Best Emerald Pool and Tiger Cave Tour in Krabi?",
                seoTitle: "Best Emerald Pool Tiger Cave Tour Krabi 2026",
                description: "A standard Emerald Pool, hot spring and temple tour, a version adding Tiger Cave, a shorter half-day option, or a full combo with the Blue Pool: an honest comparison of Krabi's inland jungle tours.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/discover-krabi-emerald-pool-hot-spring-and-temple-tour-by-local-operator/img0/1600.webp",
                sections: [
                    {
                        title: "The Short Answer",
                        content: "For most travelers the best inland Krabi tour is the standard Emerald Pool, hot spring and temple day, since it covers the mineral-blue swimming pool, the natural hot spring tubs, and a temple stop, Krabi's three best non-island attractions, at a mid-range price.",
                        tourCard: { slug: "discover-krabi-emerald-pool-hot-spring-and-temple-tour-by-local-operator", title: "Discover Krabi: Emerald Pool, Hot Spring and Temple Tour", description: "A standard tour combining the Emerald Pool, a hot spring, and a temple.", price: "From $45", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/discover-krabi-emerald-pool-hot-spring-and-temple-tour-by-local-operator/img0/1600.webp" }
                    },
                    {
                        title: "If you want Tiger Cave Temple added",
                        content: "This version adds the 1,260-step climb to Tiger Cave Temple's summit Buddha and 360-degree view, worth it for travelers willing to do the genuinely hard climb for the payoff at the top.",
                        tourCard: { slug: "tiger-cave-temple-spiritual-tour", title: "Emerald Pool, Hot Springs and Tiger Cave Temple Day Out", description: "A tour combining the Emerald Pool, hot springs, and Tiger Cave Temple.", price: "From $51", duration: "9 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364390/asiabylocals/tours/krabi-602-krabi-tiger-cave-temple-emerald-pool-and-hot-springs-tour/hq_tour_img_1.jpg" }
                    },
                    {
                        title: "Cheapest: Half-Day Version",
                        content: "A shorter half-day trip covering just the Emerald Pool and hot spring waterfall, good for travelers who want the swimming stops without the full-day commitment or the Tiger Cave climb.",
                        tourCard: { slug: "emerald-pool-and-hot-springs-waterfall-half-day-trip-in-krabi", title: "Emerald Pool and Hot Springs Waterfall Half-Day Trip", description: "A half-day trip to the Emerald Pool and hot spring waterfall.", price: "From $60", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/emerald-pool-and-hot-springs-waterfall-half-day-trip-in-krabi/img0/1600.webp" }
                    },
                    {
                        title: "If you want the full combo",
                        content: "This version adds the deeper Blue Pool alongside the Emerald Pool, hot springs, and Tiger Cave, worth it for travelers who want to see all of Krabi's inland highlights in a single long day.",
                        tourCard: { slug: "emerald-and-blue-pool-hot-springs-and-tiger-cave-krabi", title: "Emerald and Blue Pool, Hot Springs and Tiger Cave", description: "A full combo tour covering the Emerald Pool, Blue Pool, hot springs, and Tiger Cave.", price: "From $72", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/emerald-and-blue-pool-hot-springs-and-tiger-cave-krabi/img0/1600.webp" }
                    },
                    {
                        title: "Practical Tips",
                        content: "If you're doing Tiger Cave Temple, go at opening (around 7am) and climb in the cool before the heat sets in; the 1,260 steps take most people 45-60 minutes and are genuinely hard. Watch the monkeys at the summit, who will take your water bottle given the chance."
                    }
                ],
                faqs: [
                    { q: "What is the best Emerald Pool and Tiger Cave tour in Krabi?", a: "A standard Emerald Pool, hot spring and temple tour suits most visitors; add Tiger Cave if you're up for the 1,260-step climb, or go half-day for a shorter trip." },
                    { q: "Is the Tiger Cave Temple climb difficult?", a: "Yes, genuinely hard; 1,260 steps take most people 45-60 minutes, and going early beats the worst heat." },
                    { q: "Can I swim in the Emerald Pool?", a: "Yes, it's swimmable; the nearby Blue Pool is deeper and meant for viewing rather than swimming." }
                ],
            };

        case "is-crystal-kayaking-cave-forest-cafe-worth-it-krabi":
            return {
                title: "Is the Crystal Kayaking, Cave and Forest Cafe Day Worth It in Krabi?",
                description: "An honest look at the full-day crystal kayaking, cave and forest cafe tour in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/full-day-crystal-kayaking-cave-and-into-the-forest-cafe-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Kayaking on crystal-clear water, exploring a limestone cave and finishing at a jungle-set forest cafe gives a genuinely varied full day combining water, underground and relaxation elements, worth it for travelers wanting more variety than a single-activity tour.", tourCard: { slug: "full-day-crystal-kayaking-cave-and-into-the-forest-cafe-in-krabi", title: "Full-Day Crystal Kayaking, Cave and Into the forest Cafe in Krabi", description: "A full day combining crystal kayaking, a cave visit and a forest cafe stop in Krabi.", price: "From $428", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-crystal-kayaking-cave-and-into-the-forest-cafe-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a dry bag for your phone or camera, since the kayaking and cave sections both involve real water exposure." }
                ],
                faqs: [
                    { q: "Is the crystal kayaking, cave and forest cafe day worth it in Krabi?", a: "Yes, for travelers wanting a genuinely varied day combining water, underground and relaxation elements in one trip." }
                ],
            };

        case "is-surin-islands-snorkeling-worth-it-krabi":
            return {
                title: "Is the Surin Islands Snorkeling Tour Worth It from Krabi?",
                description: "An honest look at the Surin Islands snorkeling tour with meals from Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/surin-islands-snorkeling-tour-w-meals-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "The Surin Islands offer genuinely pristine reef snorkeling further north than Krabi's usual island-hopping routes, worth it for travelers willing to commit a full 12-hour day for noticeably clearer water and healthier coral.",
                    tourCard: { slug: "surin-islands-snorkeling-tour-w-meals-in-krabi", title: "Surin Islands Snorkeling Tour w/ Meals in Krabi", description: "A full-day snorkeling tour to the Surin Islands with meals included.", price: "From $466", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/surin-islands-snorkeling-tour-w-meals-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "This is a genuinely long 12-hour day given the distance, so prepare for substantial boat travel time." }
                ],
                faqs: [
                    { q: "Is the Surin Islands snorkeling tour worth it from Krabi?", a: "Yes, for travelers willing to commit a full day for noticeably clearer water and healthier coral than the closer island routes." }
                ],
            };

        case "is-hong-islands-sunset-bbq-vintage-boat-worth-it-krabi":
            return {
                title: "Is the Hong Islands Sunset BBQ by Luxury Vintage Boat Worth It?",
                description: "An honest look at the Hong Islands sunset BBQ tour by luxury vintage boat in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hong-islands-sunset-bbq-by-luxury-vintage-boat-join/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "A sunset BBQ aboard a luxury vintage-style boat gives a genuinely more atmospheric evening at Hong Islands than the standard daytime lagoon tour, worth it for travelers wanting a relaxed, scenic finish to the day.",
                    tourCard: { slug: "hong-islands-sunset-bbq-by-luxury-vintage-boat-join", title: "Hong Islands Sunset BBQ By Luxury Vintage Boat (JOIN)", description: "A sunset BBQ tour to Hong Islands aboard a luxury vintage boat.", price: "From $450", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hong-islands-sunset-bbq-by-luxury-vintage-boat-join/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Book the sunset timing specifically if the evening atmosphere matters to you, since this differs meaningfully from a standard daytime Hong Island visit." }
                ],
                faqs: [
                    { q: "Is the Hong Islands sunset BBQ by luxury vintage boat worth it?", a: "Yes, for travelers wanting a genuinely more atmospheric evening experience than the standard daytime lagoon tour." }
                ],
            };

        case "is-nong-thale-hidden-mountain-hike-worth-it-krabi":
            return {
                title: "Is the Nong Thale Hidden Mountain Nature Trail Hike Worth It?",
                description: "An honest look at the Nong Thale Hidden Mountain nature trail hike in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nong-thale-hidden-mountain-nature-trail-hike-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Nong Thale's lesser-known mountain trail gives genuine jungle hiking away from Krabi's beach and island crowds, worth it for travelers wanting real nature immersion rather than another boat trip.",
                    tourCard: { slug: "nong-thale-hidden-mountain-nature-trail-hike-in-krabi", title: "Nong Thale Hidden Mountain Nature Trail Hike in Krabi", description: "A guided hike along the hidden Nong Thale mountain nature trail.", price: "From $466", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nong-thale-hidden-mountain-nature-trail-hike-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Wear sturdy hiking shoes, since this trail involves genuine jungle terrain rather than a paved walkway." }
                ],
                faqs: [
                    { q: "Is the Nong Thale Hidden Mountain hike worth it in Krabi?", a: "Yes, for travelers wanting genuine jungle hiking away from Krabi's usual beach and island crowds." }
                ],
            };

        case "is-wareerak-hot-spring-spa-worth-it-krabi":
            return {
                title: "Is the Wareerak Hot Spring and Spa Worth It from Ao Nang?",
                description: "An honest look at the Wareerak Hot Spring and Spa with transfer from Ao Nang.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/wareerak-hot-spring-and-spa-with-transfer-from-ao-nang/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Wareerak's natural hot springs paired with a proper spa setting give a genuinely relaxed half-day distinct from Krabi's usual adventure-activity circuit, worth it for travelers wanting a dedicated wellness break.",
                    tourCard: { slug: "wareerak-hot-spring-and-spa-with-transfer-from-ao-nang", title: "Wareerak Hot Spring and Spa with Transfer from Ao Nang", description: "A half-day visit to Wareerak Hot Spring and Spa with transfer from Ao Nang.", price: "From $241", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/wareerak-hot-spring-and-spa-with-transfer-from-ao-nang/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Bring a swimsuit and towel, since the hot spring portion involves actual soaking rather than just a spa treatment." }
                ],
                faqs: [
                    { q: "Is the Wareerak Hot Spring and Spa worth it from Ao Nang?", a: "Yes, for travelers wanting a genuinely relaxed wellness break distinct from Krabi's usual adventure-activity circuit." }
                ],
            };

        case "is-thai-boxing-class-fight-dinner-worth-it-krabi":
            return {
                title: "Is the Krabi Beginner Boxing Class and Thai Boxing Fight with Dinner Worth It?",
                description: "An honest look at Krabi's beginner Muay Thai boxing class paired with a live Thai boxing fight and dinner.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want to both try Muay Thai yourself and watch the real thing — this pairs a beginner-friendly boxing class with a genuine live Thai boxing fight and dinner, giving a hands-on and spectator experience in one evening.",
                    tourCard: { slug: "beginner-boxing-class-and-thai-boxing-fight-with-dinner-in-krabi", title: "Beginner Boxing Class and Thai Boxing Fight with Dinner in Krabi", description: "A beginner Muay Thai class combined with a live Thai boxing fight and dinner in Krabi.", price: "From $250", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "No prior Muay Thai experience is needed for the class — wear comfortable athletic clothing you don't mind sweating in." }
                ],
                faqs: [
                    { q: "Is the Thai boxing class and fight with dinner worth it in Krabi?", a: "Yes, for travelers wanting both a hands-on Muay Thai lesson and a genuine live fight in one evening." }
                ],
            };

        case "is-fabric-art-workshop-village-tour-worth-it-krabi":
            return {
                title: "Is the Krabi City and Village Tour with Fabric Art Workshop Worth It?",
                description: "An honest look at Krabi's city and village tour that includes a traditional fabric art workshop.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a genuine craft experience alongside local sightseeing — this tour pairs a village visit with a hands-on traditional fabric art workshop, giving you a wearable or displayable souvenir rather than just photos.",
                    tourCard: { slug: "city-and-village-tour-with-fabric-art-workshop-in-krabi", title: "City and Village Tour with Fabric Art Workshop in Krabi", description: "A city and village tour in Krabi including a traditional fabric art workshop.", price: "From $163", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Ask whether your finished fabric piece is included in the price or sold separately, since this can vary by operator." }
                ],
                faqs: [
                    { q: "Is the fabric art workshop and village tour worth it in Krabi?", a: "Yes, for travelers wanting a genuine hands-on craft souvenir alongside local village sightseeing." }
                ],
            };

        case "is-german-guide-4-islands-tour-worth-it-krabi":
            return {
                title: "Is the Krabi 4 Islands Tour with a German-Speaking Guide Worth It?",
                description: "An honest look at Krabi's 4 Islands tour led by a German-speaking guide.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, specifically for German-speaking travelers who want to avoid the language barrier — this covers the same 4 Islands highlights as a standard tour, but with a guide who explains everything in German throughout the day.",
                    tourCard: { slug: "krabi-4-islands-tour-with-german-guide", title: "Krabi 4 Islands Tour with German Guide", description: "A 4 Islands tour in Krabi led by a German-speaking guide.", price: "From $194", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "Book this specific listing rather than a standard tour if having a German-speaking guide genuinely matters to your experience." }
                ],
                faqs: [
                    { q: "Is the German-speaking 4 Islands tour worth it in Krabi?", a: "Yes, for German-speaking travelers who want the 4 Islands highlights explained without a language barrier." }
                ],
            };

        case "is-dirt-bike-off-road-adventure-worth-it-krabi":
            return {
                title: "Is the Krabi Half-Day Dirt Bike Off-Road Nature Trail Adventure Worth It?",
                description: "An honest look at Krabi's half-day dirt bike off-road nature trail adventure.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, for riders who want genuine off-road terrain rather than a gentle ATV ride — this half-day dirt bike adventure covers nature trails with real elevation and obstacles, a more demanding alternative to Krabi's usual ATV tours.",
                    tourCard: { slug: "half-day-dirt-bike-off-road-nature-trail-adventure-in-krabi", title: "Half-Day Dirt Bike Off-Road Nature Trail Adventure in Krabi", description: "A half-day dirt bike off-road adventure through nature trails in Krabi.", price: "From $311", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Confirm with the operator what riding experience is required — dirt bikes demand more skill than a standard ATV." }
                ],
                faqs: [
                    { q: "Is the dirt bike off-road adventure worth it in Krabi?", a: "Yes, for riders wanting genuinely demanding off-road terrain, a step up from Krabi's standard ATV tours." }
                ],
            };

        case "is-bannateen-batik-dessert-worth-it-krabi":
            return {
                title: "Is the Ban Nateen Village Tour with Batik and Dessert Class Worth It?",
                description: "An honest look at the Ban Nateen village tour in Krabi, with hands-on batik and dessert-making classes.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want two distinct hands-on crafts in a genuine village setting — this combines a batik fabric-dyeing lesson with a traditional dessert-making class, giving both a visual and edible souvenir from the same visit.",
                    tourCard: { slug: "ban-nateen-village-tour-with-batik-and-dessert-class-in-krabi", title: "Ban Nateen Village Tour with Batik and Dessert Class in Krabi", description: "A village tour in Krabi with hands-on batik and dessert-making classes.", price: "From $116", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "Wear clothes you don't mind getting a little dye on during the batik portion of the day." }
                ],
                faqs: [
                    { q: "Is the Ban Nateen batik and dessert class worth it in Krabi?", a: "Yes, for travelers wanting two distinct hands-on crafts, both a visual and edible souvenir, in a genuine village setting." }
                ],
            };

        case "is-kohklang-culture-cycling-worth-it-krabi":
            return {
                title: "Is the Half-Day Koh Klang Culture Cycling Tour Worth It?",
                description: "An honest look at the half-day Koh Klang culture cycling tour from Krabi, with transfer included.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, for a genuinely local, slower-paced way to see rural Krabi — Koh Klang is a Muslim fishing village largely untouched by tourism, and cycling through it gives real insight into daily life beyond the beach and island circuit.",
                    tourCard: { slug: "half-day-koh-klang-culture-cycling-tour-with-transfer-in-krabi", title: "Half-Day Koh Klang Culture Cycling Tour with Transfer in Krabi", description: "A half-day cycling tour through Koh Klang village in Krabi, with transfer included.", price: "From $97", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Dress modestly out of respect, since Koh Klang is a traditional Muslim fishing community." }
                ],
                faqs: [
                    { q: "Is the Koh Klang culture cycling tour worth it in Krabi?", a: "Yes, for travelers wanting genuine rural village life, largely untouched by tourism, beyond Krabi's standard beach and island circuit." }
                ],
            };

        case "is-beach-horse-ride-worth-it-krabi":
            return {
                title: "Is the Krabi Province City Tour with Beach Horse Ride Worth It?",
                description: "An honest look at Krabi's city tour that includes a 1-hour beach horse ride.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a genuinely relaxed beach activity added to standard city sightseeing — this pairs a Krabi city tour with a full hour of horseback riding along the beach, a distinct pace from the province's usual ATV or kayak adventures.",
                    tourCard: { slug: "krabi-province-city-tour-with-1-hour-beach-horse-ride-by-local-operator", title: "Krabi Province: City Tour with 1-Hour Beach Horse Ride by Local Operator", description: "A Krabi province city tour that includes a 1-hour beach horse ride.", price: "From $126", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" } },
                    { title: "Practical Tips", content: "Mention your riding experience level in advance so the operator can match you with a suitable horse and pace." }
                ],
                faqs: [
                    { q: "Is the beach horse ride worth it in Krabi?", a: "Yes, for travelers wanting a genuinely relaxed beach activity, a different pace from Krabi's usual ATV or kayak adventures." }
                ],
            };

        case "is-jurassic-jungle-kayaking-klongroot-worth-it-krabi":
            return {
                title: "Is the Half Day Jurassic Jungle Kayaking Tour at Klong Root Worth It?",
                description: "An honest look at the half-day Jurassic-themed jungle kayaking tour at Klong Root in Krabi.",
                heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
                sections: [
                    { title: "The Short Answer", content: "Yes, for travelers wanting genuinely dramatic limestone and jungle scenery while kayaking — Klong Root's towering cliffs and dense jungle give a prehistoric, 'Jurassic' feel that's a real step up from a standard mangrove paddle.",
                    tourCard: { slug: "half-day-jurassic-jungle-kayaking-tour-at-klong-root-in-krabi", title: "Half Day Jurassic Jungle Kayaking Tour at Klong Root in Krabi", description: "A half-day Jurassic-themed jungle kayaking tour at Klong Root in Krabi.", price: "From $120", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" } },
                    { title: "Practical Tips", content: "Bring a waterproof case for your phone or camera — the dramatic scenery here is genuinely worth capturing." }
                ],
                faqs: [
                    { q: "Is the Jurassic Jungle kayaking tour at Klong Root worth it in Krabi?", a: "Yes, for travelers wanting genuinely dramatic limestone and jungle scenery, a step up from a standard mangrove kayak paddle." }
                ],
            };

        case "is-free-diving-5-point-island-worth-it-krabi":
            return {
                title: "Is the Private Free Diving 5-Point Island Experience Worth It in Krabi?",
                description: "An honest look at the full-day private free diving experience across 5 points around Krabi's islands.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-free-diving-5-point-island-experience-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, for travelers specifically interested in free diving technique rather than scuba — covering 5 distinct dive points in one day with a professional local guide gives genuine variety in depth and marine scenery around Krabi's islands.",
                    tourCard: { slug: "private-free-diving-5-point-island-experience-in-krabi", title: "Private Free Diving 5-Point Island Experience in Krabi", description: "A full-day private free diving experience across 5 points around Krabi's islands.", price: "From $505", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-free-diving-5-point-island-experience-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "This is aimed at travelers genuinely interested in free diving technique, not casual snorkelers — ask about the skill level expected before booking." }
                ],
                faqs: [
                    { q: "Is the free diving 5-point island experience worth it in Krabi?", a: "Yes, for travelers specifically interested in free diving technique across multiple island dive points in one day." }
                ],
            };

        case "is-game-fishing-french-spanish-guide-worth-it-krabi":
            return {
                title: "Is Game Fishing by French and Spanish Guide Worth It in Krabi?",
                description: "An honest look at the full-day game fishing trip in Krabi with a French- and Spanish-speaking guide.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/game-fishing-by-french-and-spanish-guide-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, specifically for French- or Spanish-speaking travelers who want to fish without a language barrier — this full-day trip removes the usual communication gap with the guide, letting you focus on the fishing itself.",
                    tourCard: { slug: "game-fishing-by-french-and-spanish-guide-in-krabi", title: "Game Fishing by French and Spanish Guide in Krabi", description: "A full-day game fishing trip in Krabi with a French- and Spanish-speaking guide.", price: "From $272", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/game-fishing-by-french-and-spanish-guide-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Confirm which species are in season before booking, since Krabi's game fishing results vary significantly by month." }
                ],
                faqs: [
                    { q: "Is the game fishing trip with a French and Spanish guide worth it in Krabi?", a: "Yes, for French- and Spanish-speaking travelers wanting to fish without a language barrier." }
                ],
            };

        case "is-atv-kayak-sunset-khao-thong-hill-worth-it-krabi":
            return {
                title: "Is the ATV and Kayak Tour with Sunset at Khao Thong Hill Worth It in Krabi?",
                description: "An honest look at the short ATV ride through mountains and forests paired with a kayak and sunset at Khao Thong Hill in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/atv-and-kayak-tour-with-sunset-at-khao-thong-hill-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want two distinct activities packed into a short window — the ATV ride through mountains and forests is a genuine adrenaline segment, and finishing with kayaking and sunset at Khao Thong Hill gives a scenic, relaxed close to the day.",
                    tourCard: { slug: "atv-and-kayak-tour-with-sunset-at-khao-thong-hill-in-krabi", title: "ATV and Kayak Tour with Sunset at Khao Thong Hill in Krabi", description: "A short ATV ride through mountains and forests paired with kayaking and sunset at Khao Thong Hill in Krabi.", price: "From $349", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/atv-and-kayak-tour-with-sunset-at-khao-thong-hill-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Book a slot timed to actual sunset, since the kayak-and-view portion is the highlight and depends on good light." }
                ],
                faqs: [
                    { q: "Is the ATV and kayak tour with sunset at Khao Thong Hill worth it in Krabi?", a: "Yes, for travelers wanting both an adrenaline ATV segment and a scenic, relaxed sunset close to the day." }
                ],
            };

        case "is-fishing-full-day-worth-it-krabi":
            return {
                title: "Is the Full-Day Fishing Trip Worth It in Krabi?",
                description: "An honest look at the full-day speedboat fishing trip around Ko Poda and Ao Nang in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/fishing-at-krabi-full-day-by-local-operator/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a genuine fishing day rather than a scenic island-hopping boat ride — a full day by speedboat around Ko Poda and Ao Nang gives real time for casting in productive Andaman Sea waters.",
                    tourCard: { slug: "fishing-at-krabi-full-day-by-local-operator", title: "Fishing at Krabi: Full day by Local Operator", description: "A full-day speedboat fishing trip around Ko Poda and Ao Nang in Krabi.", price: "From $506", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/fishing-at-krabi-full-day-by-local-operator/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Catches vary by season, so ask the operator what's typically running before booking if a specific species matters to you." }
                ],
                faqs: [
                    { q: "Is the full-day fishing trip worth it in Krabi?", a: "Yes, for travelers wanting a genuine fishing day with real casting time around Ko Poda and Ao Nang." }
                ],
            };

        case "is-khlong-nam-sai-sunrise-kayaking-worth-it-krabi":
            return {
                title: "Is the Sunrise Breakfast and Kayaking Tour at Khlong Nam Sai Worth It in Krabi?",
                description: "An honest look at the sunrise breakfast and kayaking experience at Khlong Nam Sai in Krabi.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sunrise-breakfast-and-kayaking-at-khlong-nam-sai-in-krabi/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want a genuinely peaceful start to your day — kayaking through Khlong Nam Sai's calm waterways at sunrise, followed by breakfast, gives a quiet, scenic alternative to Krabi's busier midday boat tours.",
                    tourCard: { slug: "sunrise-breakfast-and-kayaking-at-khlong-nam-sai-in-krabi", title: "Sunrise Breakfast and Kayaking at Khlong Nam Sai in Krabi", description: "A sunrise breakfast and kayaking experience at Khlong Nam Sai in Krabi.", price: "From $272", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sunrise-breakfast-and-kayaking-at-khlong-nam-sai-in-krabi/img0/1600.webp" } },
                    { title: "Practical Tips", content: "The early start is genuinely worth it here — sunrise light and calmer water make for a more peaceful paddle than later in the day." }
                ],
                faqs: [
                    { q: "Is the Khlong Nam Sai sunrise breakfast and kayaking tour worth it in Krabi?", a: "Yes, for travelers wanting a quiet, scenic start to the day away from Krabi's busier midday boat tours." }
                ],
            };

        case "is-quiet-krabi-mangroves-jungle-waterfall-worth-it-krabi":
            return {
                title: "Is the Quiet Krabi: Mangroves, Jungle and Waterfall Experience Worth It?",
                description: "An honest look at the half-day quiet Krabi experience covering mangroves, jungle, and a waterfall.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/quiet-krabi-mangroves-jungle-and-waterfall-experience-by-local-operator/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "Yes, if you want Krabi's nature away from the crowded island-hopping boats — this half-day is built specifically around quieter mangrove kayaking, jungle, and a waterfall stop, a genuinely calmer pace than the region's busier tours.",
                    tourCard: { slug: "quiet-krabi-mangroves-jungle-and-waterfall-experience-by-local-operator", title: "Quiet Krabi: Mangroves, Jungle and Waterfall Experience", description: "A half-day quiet Krabi experience covering mangroves, jungle, and a waterfall.", price: "From $225", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/quiet-krabi-mangroves-jungle-and-waterfall-experience-by-local-operator/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Kayaking equipment and life jackets are included, so this suits travelers at any paddling experience level." }
                ],
                faqs: [
                    { q: "Is the Quiet Krabi mangroves, jungle, and waterfall experience worth it?", a: "Yes, for travelers wanting a calmer, quieter side of Krabi's nature away from busier island-hopping tours." }
                ],
            };

        case "best-4-islands-tour-krabi":
            return {
                title: "Which Is the Best 4 Islands Tour from Krabi?",
                seoTitle: "Best 4 Islands Tour from Krabi 2026: 4 Real Options",
                description: "Longtail boat or speedboat, sunset or standard, budget or multilingual guide: an honest comparison of Krabi's 4 Islands tour options and which to actually book.",
                heroImage: "https://images.asiabylocals.com/asiabylocals/tours/4-islands-day-trip-by-longtail-boat-or-speedboat/img0/1600.webp",
                sections: [
                    { title: "The Short Answer", content: "For most travelers the best 4 Islands tour from Krabi is the standard longtail-or-speedboat day trip, covering Phra Nang Cave Beach, Chicken Island, Tup Island, and Poda Island with snorkeling and lunch included. It's the cheapest, most widely run version, and the islands themselves are the same ones every operator visits — the differences between tours are really about boat type, timing, and extras.", tourCard: { slug: "4-islands-day-trip-by-longtail-boat-or-speedboat", title: "4 Islands Day Trip by Longtail Boat or Speedboat", description: "The standard 4 Islands day trip from Krabi with snorkeling and lunch.", price: "From $29", duration: "6.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/4-islands-day-trip-by-longtail-boat-or-speedboat/img0/1600.webp" } },
                    { title: "If you want a faster boat and shorter day", content: "A premium speedboat trims real time off the crossings between islands, useful if you'd rather spend the saved hours on the beach than in transit, or want to fit the tour into a shorter day.", tourCard: { slug: "4-islands-one-day-premium-speedboat-tour-lunch", title: "4 Islands One-Day Premium Speedboat Tour with Lunch", description: "A faster speedboat version of the 4 Islands tour with lunch included.", price: "From $35", duration: "5.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/4-islands-one-day-premium-speedboat-tour-lunch/img0/1600.webp" } },
                    { title: "If you want sunset and bioluminescent plankton", content: "This version runs later, adding a sunset stop and a chance to see glowing plankton in the water after dark, a genuinely different experience from the standard daytime trip, at the cost of a much longer day.", tourCard: { slug: "4-islands-sunset-plankton-by-longtail-boat-tour", title: "4 Islands Sunset + Plankton by Longtail Boat Tour", description: "A 4 Islands tour extended into the evening for sunset and bioluminescent plankton.", price: "From $39", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/4-islands-sunset-plankton-by-longtail-boat-tour/img0/1600.webp" } },
                    { title: "If you need a Spanish- or French-speaking guide", content: "Same islands and same format, but with a guide who speaks Spanish or French rather than only English, worth it if language is genuinely your deciding factor over price or boat type.", tourCard: { slug: "4-islands-with-a-spanish-or-french-speaking-guide", title: "4 Islands with a Spanish- or French-Speaking Guide", description: "The 4 Islands tour with a Spanish- or French-speaking guide.", price: "From $33", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/4-islands-with-a-spanish-or-french-speaking-guide/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Longtail boats are cheaper and more atmospheric but slower and bumpier in rough seas; speedboats cost a little more but cut crossing times significantly. Either way, book a morning departure in high season, since afternoon slots get crowded at Poda and Tup Island as other operators' boats arrive." }
                ],
                faqs: [
                    { q: "What islands does the 4 Islands tour from Krabi actually visit?", a: "Phra Nang Cave Beach, Chicken Island, Tup Island, and Poda Island, in some order depending on the operator and tide. All versions of the tour cover the same four stops." },
                    { q: "Longtail boat or speedboat for the 4 Islands tour?", a: "Longtail is cheaper and more traditional but slower and rougher in choppy water. Speedboat costs a bit more but saves real time on the crossings, useful if you want more beach time or a shorter day." },
                    { q: "Is the sunset and plankton version worth the extra hours?", a: "Yes, if seeing bioluminescent plankton after dark genuinely interests you, but it roughly doubles the length of the day compared to the standard daytime trip." },
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "What islands does the 4 Islands tour from Krabi visit?", "acceptedAnswer": { "@type": "Answer", "text": "Phra Nang Cave Beach, Chicken Island, Tup Island, and Poda Island." } },
                    { "@type": "Question", "name": "Longtail boat or speedboat for the 4 Islands tour?", "acceptedAnswer": { "@type": "Answer", "text": "Longtail is cheaper and traditional; speedboat is faster and better in rough seas." } }
                ] },
            };

        case "best-hong-island-tour-krabi":
            return {
                title: "Which Is the Best Hong Island Tour from Krabi?",
                seoTitle: "Best Hong Island Tour from Krabi 2026: 4 Real Options",
                description: "Budget speedboat, premium island-hopping, small luxury group, or sunset with bioluminescent plankton: an honest comparison of Hong Island tours from Krabi.",
                heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364536/asiabylocals/tours/krabi-615-krabi-hong-islands-speedboat-tour-with-lunch-snorkeling/hq_tour_img_1.jpg",
                sections: [
                    { title: "The Short Answer", content: "For most travelers the best Hong Island tour from Krabi is the standard speedboat trip covering snorkeling, the lagoon, and a beach lunch. Hong Island's lagoon and white-sand beach are the main draw no matter which operator you book, so the real decision is about boat type, group size, and timing rather than the destination itself.", tourCard: { slug: "hong-island-boat-tour", title: "Hong Islands by Speedboat: Snorkelling, Lagoon and Beach Lunch", description: "A standard speedboat day trip to Hong Island with snorkeling and a beach lunch.", price: "From $33", duration: "8 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1786364536/asiabylocals/tours/krabi-615-krabi-hong-islands-speedboat-tour-with-lunch-snorkeling/hq_tour_img_1.jpg" } },
                    { title: "If you want more islands added on", content: "A premium island-hopping version extends the standard Hong Island trip to cover additional nearby islands in the same day, worth it if you want to maximize the number of stops rather than linger at just Hong Island itself.", tourCard: { slug: "premium-hong-islands-island-hopping-tour-with-lunch-krabi", title: "Premium Hong Islands Island-Hopping Tour with Lunch", description: "An extended island-hopping version of the Hong Island tour covering additional stops.", price: "From $50", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/premium-hong-islands-island-hopping-tour-with-lunch-krabi/img0/1600.webp" } },
                    { title: "If you want a small group on a luxury longtail", content: "A small-group luxury longtail boat trades the usual crowded speedboat deck for a more comfortable, less rushed day with far fewer people aboard, worth it for travelers who'd rather pay more and share the boat with fewer strangers.", tourCard: { slug: "koh-hong-small-group-tour-by-luxury-longtail-boat-in-krabi", title: "Koh Hong Small Group Tour by Luxury Longtail Boat", description: "A small-group Hong Island tour on a luxury longtail boat.", price: "From $66", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/koh-hong-small-group-tour-by-luxury-longtail-boat-in-krabi/img0/1600.webp" } },
                    { title: "If you want sunset and bioluminescent plankton", content: "This version runs into the evening, adding a sunset stop and the chance to see glowing plankton in the water after dark, a genuinely different experience from the standard daytime lagoon-and-beach trip.", tourCard: { slug: "hong-island-sunset-serenity-bioluminescent-dreams", title: "Hong Island – Sunset Serenity, Bioluminescent Dreams", description: "A Hong Island tour extended into the evening for sunset and bioluminescent plankton.", price: "From $62", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hong-island-sunset-serenity-bioluminescent-dreams/img0/1600.webp" } },
                    { title: "Practical Tips", content: "Hong Island's lagoon gets genuinely crowded by mid-morning once the day-trip boats from Ao Nang and Krabi Town arrive, so an early departure or a small-group tour both help you see it before the rush. The 360° viewpoint hike on some tours is a short but steep scramble, wear proper shoes rather than flip-flops." }
                ],
                faqs: [
                    { q: "What makes Hong Island different from the 4 Islands tour?", a: "Hong Island is its own separate destination with a distinctive enclosed lagoon and a 360° viewpoint hike, not one of the four islands in Krabi's standard 4 Islands circuit, though both are popular day trips from the same departure points." },
                    { q: "Speedboat or longtail boat for Hong Island?", a: "Speedboat is the standard, cost-effective choice and what most tours use. A small-group luxury longtail costs more but gives a calmer, less crowded day with fewer people aboard." },
                    { q: "Is the sunset and plankton version worth it?", a: "Yes, if seeing bioluminescent plankton after dark genuinely interests you, though it means a longer day than the standard daytime lagoon trip." },
                ],
                jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
                    { "@type": "Question", "name": "What makes Hong Island different from Krabi's 4 Islands tour?", "acceptedAnswer": { "@type": "Answer", "text": "Hong Island is a separate destination with its own enclosed lagoon and viewpoint hike, not part of the standard 4 Islands circuit." } },
                    { "@type": "Question", "name": "Speedboat or longtail boat for Hong Island?", "acceptedAnswer": { "@type": "Answer", "text": "Speedboat is standard and cost-effective; a small-group luxury longtail is calmer and less crowded." } }
                ] },
            };

        default:
            return null;
    }
}
