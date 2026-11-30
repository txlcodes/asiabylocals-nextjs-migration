// Qatar (Doha) authority pages (2026-10). Same CityInfoData shape as
// turkeyInfoContent.ts / southKoreaInfoContent.ts. Qatar launched with 850
// live tours (single city: Doha) and zero authority pages — this is the
// first batch, 30 pages. Reached via getQatarInfoContent() -> getCityInfoContent().
// Every tourCard slug is taken from the live tour list:
// GET /api/public/tours?country=Qatar&city=Doha&status=approved
import type { CityInfoData } from './cityInfoContent';

export function getQatarInfoContent(slug: string): CityInfoData | null {
  switch (slug) {
    case "best-time-to-visit-doha":
      return {
        title: "Best Time to Visit Doha (2026): Weather, Heat and When to Go",
        description: "Doha's weather swings from genuinely pleasant to genuinely dangerous across the year — here's exactly which months work for outdoor plans and which ones don't.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd7ec2066806fb87bcfd64c29fc5d4ec37741c1703de2b6e2b3846f9af565cf0.jpeg",
        fastFacts: [
          { icon: "Sun", label: "Best overall window", value: "November through March — mild, dry, and comfortable for a full day outdoors" },
          { icon: "Thermometer", label: "Summer (June-September)", value: "Daytime highs routinely pass 40-45°C, with humidity pushing the 'feels like' figure into the 50s" },
          { icon: "AlertTriangle", label: "Heat risk", value: "Outdoor activity in peak summer carries a genuine risk of heat exhaustion, not just discomfort" },
          { icon: "CloudRain", label: "Rain", value: "Minimal year-round; Doha is a desert city with almost no rainy season to plan around" },
        ],
        sections: [
          {
            title: "Winter Is Doha's Real Travel Season",
            content: "From November through March, Doha settles into daytime highs typically in the low-to-mid 20s°C, dropping to comfortable, often genuinely cool evenings — the only stretch of the year where walking Souq Waqif at midday, spending hours at the Museum of Islamic Art's waterfront park, or doing a full-day desert safari all feel pleasant rather than something to be endured. This is also peak season for exactly that reason: hotel rates climb, and the city's packed winter calendar of sporting and cultural events draws larger crowds to the Corniche and The Pearl than you'll see in summer.\n\nDecember through February specifically is the sweet spot if you want outdoor time without compromise — desert safaris, dhow cruises and Corniche walks all work at any hour of the day, not just early morning or after sunset.",
          },
          {
            title: "Summer (June-September) Is Genuinely Dangerous for Outdoor Plans, Not Just Hot",
            content: "This matters more than most travel guides let on: June through September in Doha isn't simply uncomfortable, it's a stretch where daytime highs routinely exceed 40-45°C and coastal humidity near West Bay and The Pearl pushes the heat index well past 50°C. Qatar's own labour law bans outdoor work between 10:00 and 15:30 during this exact window, which is a useful proxy for how visitors should treat the same hours — a desert safari or Corniche walk scheduled for 1pm in August isn't an inconvenience, it's a real heat-exhaustion risk.\n\nIf summer travel is your only option — layover timing, work trips, school-holiday constraints — shift everything outdoor to early morning or after sunset, lean on Doha's air-conditioned malls, museums and souks for midday hours, and treat a night desert safari rather than a midday one as the default choice.",
            tourCard: { slug: "doha-night-safari-with-dune-bashing-clear-sky", title: "Doha: Night Safari with Dune Bashing & Clear-Sky Stargazing", description: "A desert safari scheduled entirely after sunset, sidestepping summer's dangerous midday heat.", price: "From $26", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9eb1727443af0361ec8886f3feb625d8a63aaad8e2f142e90251760e7d462d0e.jpeg" },
          },
          {
            title: "Spring and Autumn Shoulder Seasons",
            content: "April-May and October both run warm but not extreme, with daytime highs in the low-to-mid 30s°C — hot enough that midday outdoor stretches should still be kept short, but workable with the same early-morning-or-evening approach that peak summer requires more strictly. These shoulder months also carry noticeably lower hotel rates than winter's peak season, which makes them a reasonable compromise for visitors prioritizing value over guaranteed comfort.\n\nIf your trip falls in Ramadan (its dates shift each year on the Islamic lunar calendar), check our Ramadan travel guide separately — it changes restaurant and business hours regardless of season.",
          },
        ],
        faqs: [
          { q: "What is the best month to visit Doha?", a: "December through February is the strongest window — mild temperatures in the low-to-mid 20s°C that make every outdoor activity, from Souq Waqif to a desert safari, comfortable at any hour." },
          { q: "Is it too hot to visit Doha in summer?", a: "Summer (June-September) carries real heat risk, with daytime highs often 40-45°C and a heat index pushing past 50°C with humidity. It's not just uncomfortable — Qatar's own labour law bans outdoor work during the hottest midday hours in this exact window." },
          { q: "Does it rain much in Doha?", a: "Very little year-round — Doha is a desert city with no meaningful rainy season to plan a trip around." },
          { q: "Is a desert safari safe in the Qatari summer?", a: "A night safari, scheduled after sunset, is the safer summer choice. A midday desert safari in July or August carries genuine heat-exhaustion risk and isn't recommended." },
        ],
      };

    case "things-to-do-in-doha":
      return {
        title: "30+ Best Things to Do in Doha (2026): The Complete List",
        description: "From I.M. Pei's Museum of Islamic Art to dune bashing at the Inland Sea and a dhow cruise past the West Bay skyline — the real list of what's worth your time in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg",
        fastFacts: [
          { icon: "Landmark", label: "Top landmark", value: "The Museum of Islamic Art, designed by architect I.M. Pei, sitting on its own waterfront peninsula" },
          { icon: "MapPin", label: "Best half-day", value: "Souq Waqif's covered lanes, followed by a Corniche walk at sunset" },
          { icon: "Compass", label: "Best day trip", value: "A desert safari with dune bashing at the Inland Sea (Khor Al Adaid)" },
          { icon: "Building2", label: "Don't skip", value: "The Pearl-Qatar's artificial island marina and the West Bay skyline from the water" },
        ],
        sections: [
          {
            title: "The Museum of Islamic Art and Doha's Cultural Core",
            content: "The **Museum of Islamic Art (MIA)**, designed by the Pritzker Prize-winning architect **I.M. Pei** (also responsible for the Louvre's glass pyramid), sits on its own purpose-built island at the southern end of the Corniche, and the building itself — a geometric, fortress-like limestone form drawing on centuries of Islamic architectural motifs — is as much the attraction as the collection inside, which spans more than a millennium of Islamic art from Spain to China. The surrounding MIA Park, a wide waterfront green space, is one of the best free spots in the city for an evening walk with the West Bay skyline as a backdrop.\n\nA short drive or taxi away, **Katara Cultural Village** adds an amphitheater, galleries, and a public beach, while the Msheireb Downtown Doha redevelopment and the Fire Station arts center round out the city's cultural core for anyone wanting more than a single museum stop.",
            tourCard: { slug: "doha-guided-city-tour-with-museum-of-islamic-art", title: "Doha: Guided City Tour with Museum of Islamic Art Visit", description: "A guided city loop built around MIA, with the Corniche and skyline views folded in.", price: "From $46", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg" },
          },
          {
            title: "Souq Waqif, the Corniche and the West Bay Skyline",
            content: "**Souq Waqif**, a restored traditional market of narrow covered lanes near the Corniche, is Doha's most atmospheric place to shop and eat — spice stalls, textiles, falconry shops and a dense cluster of restaurants spilling onto outdoor terraces in the evening once the heat breaks. It sits a short walk from the **Doha Corniche**, a roughly 7-kilometer waterfront promenade curving around the bay, with the glass towers of **West Bay** rising directly across the water — the single best, free view of Doha's skyline, especially at sunset or once the towers light up after dark.\n\nFor the skyline from the water rather than the shore, a short dhow cruise or jet ski tour along the bay gets you the same West Bay backdrop from a completely different angle.",
            tourCard: { slug: "doha-souq-waqif-traditional-food-tour-with", title: "Doha: Souq Waqif Traditional Food Tour with Skyline Views", description: "A guided food walk through Souq Waqif's lanes, timed for the Corniche skyline at its best.", price: "From $71", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg" },
          },
          {
            title: "The Desert, The Pearl-Qatar, and What a World Cup Legacy Looks Like",
            content: "A **desert safari** out to the **Inland Sea (Khor Al Adaid)**, a UNESCO-recognized natural reserve where the desert meets the sea with no barrier between them, is the one Doha experience that genuinely requires leaving the city — dune bashing in a 4x4 across the Qatari dunes en route, often paired with camel rides, sandboarding or an overnight desert camp. Back in the city, **The Pearl-Qatar**, an entirely artificial island built in the shape of a string of pearls, has become Doha's upscale marina district, with Mediterranean-style promenades, yacht-lined waterfronts and a noticeably different pace from the rest of the city.\n\nDoha's hosting of the **2022 FIFA World Cup** left behind a genuinely usable tourist infrastructure beyond the stadiums themselves — the Metro network, much of the West Bay hotel stock, and several of the stadium precincts (Lusail, Al Bayt) now double as sightseeing stops with guided tours covering the build and the legacy.",
            tourCard: { slug: "from-doha-khor-al-adaid-inland-sea-4x4-desert", title: "From Doha: Khor Al Adaid & Inland Sea 4x4 Desert Tour", description: "A full desert and Inland Sea run by 4x4, the single trip outside the city most visitors prioritize.", price: "From $78", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b90cf497acfec171428d65cce1d7576ced2db4c7599284ca2eb9ac9b2aebdef1.jpeg" },
          },
        ],
        faqs: [
          { q: "What is Doha's number one attraction?", a: "The Museum of Islamic Art, designed by I.M. Pei, is the single most significant landmark for both its architecture and its collection. Souq Waqif and a desert safari to the Inland Sea are the two other most-booked experiences." },
          { q: "Is one day enough to see Doha?", a: "You can cover MIA, Souq Waqif and the Corniche in a focused single day, but a desert safari and The Pearl-Qatar genuinely need additional time — most visitors find 2-3 days gives a fuller picture." },
          { q: "What is the Inland Sea (Khor Al Adaid)?", a: "A UNESCO-recognized natural area south of Doha where the desert dunes meet the sea directly, with no coastline barrier. It's reached by a 4x4 desert safari, usually including dune bashing along the way." },
          { q: "Is The Pearl-Qatar worth visiting?", a: "Yes if you want to see a different side of Doha — it's an entirely artificial island with a Mediterranean-style marina, upscale shopping and a slower, more leisurely pace than the city center." },
        ],
      };

    case "doha-travel-guide-2026":
      return {
        title: "Doha Travel Guide 2026: Everything You Need to Know Before You Go",
        description: "A practical first-time guide to Doha — visa rules, currency, the Metro system and the everyday habits that make this city genuinely different from the rest of the Gulf.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7ae23113f8999cedfed3e9b535ecc017bb7491054129cd53ea2ee93a6f80964f.jpeg",
        fastFacts: [
          { icon: "Globe", label: "Entry", value: "Most nationalities get a free visa on arrival; a handful need to book through Discover Qatar in advance" },
          { icon: "DollarSign", label: "Currency", value: "Qatari Riyal (QAR), pegged to the US dollar — cards widely accepted everywhere, even in souks" },
          { icon: "Train", label: "Getting around", value: "The Doha Metro, built for the World Cup, covers most tourist areas cheaply and reliably" },
          { icon: "MessageCircle", label: "Languages", value: "Arabic is official; English is extremely widely spoken, including in taxis and souks" },
        ],
        sections: [
          {
            title: "Entry Rules: Mostly Visa-Free, With a Few Exceptions",
            content: "Qatar is genuinely easy to enter for most travelers: citizens of more than 100 countries qualify for a **free visa on arrival**, issued at the airport with no advance application needed, while GCC nationals (Bahrain, Kuwait, Oman, Saudi Arabia, UAE) need no visa at all. A smaller set of nationalities — including India, Pakistan, Iran, Thailand and Ukraine — must book their entire stay through the official **Discover Qatar** platform in advance rather than arriving visa-free, and a stay beyond 30 days now requires health insurance regardless of nationality.\n\nCheck your specific passport's requirement on Qatar's official visa portal before booking flights — the rules vary meaningfully by nationality, and a few nationalities face a paid Hayya application fee rather than a free visa on arrival. See our full Qatar visa guide for the nationality-by-nationality breakdown.",
          },
          {
            title: "Money and Cards: Simpler Than Most Destinations",
            content: "The **Qatari Riyal (QAR)** is pegged to the US dollar at a fixed rate, which removes the currency-swing anxiety some destinations carry, and **cards are accepted virtually everywhere** — hotels, restaurants, malls, and even most Souq Waqif stalls take cards without hesitation, a contrast to bazaar cultures elsewhere in the region that still lean cash-heavy. Carrying some riyals is still useful for small vendors, tipping, and the odd taxi that prefers cash, but Doha is one of the easier Gulf cities to get by on cards alone.\n\nATMs are widespread and reliable, and tipping, while not mandatory, is appreciated at 10% or rounding up at restaurants.",
          },
          {
            title: "Getting Around and a Few Everyday Habits Worth Knowing",
            content: "The **Doha Metro**, built out rapidly ahead of the 2022 World Cup, is clean, modern and covers most areas visitors care about — the airport, West Bay, Souq Waqif's vicinity (via Souq Waqif station) and the Education City area — at a fraction of taxi cost. Taxis and ride-hailing apps fill the gaps the Metro doesn't reach, and traffic can be heavy around rush hour in West Bay and the Corniche corridor.\n\nA few habits worth knowing: Qatar is a conservative, alcohol-restricted country outside licensed hotel bars and restaurants, so public drinking and public displays of affection are best avoided; modest dress is appreciated in Souq Waqif and religious sites even though it's not strictly enforced for tourists; and Friday is the start of the weekend (Friday-Saturday), which shifts opening hours for government offices and some businesses compared to a Western Monday-Friday week.",
            tourCard: { slug: "doha-stopover-transit-tour-with-airport-pickup", title: "Doha: Stopover & Transit Tour with Airport Pickup & Drop-Off", description: "A guided first look at the city timed around a layover, airport pickup included.", price: "From $45", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29076eaf0916d243832851ae706fa2fe41579dd676c7606fa1b6508cd156122a.jpg" },
          },
        ],
        faqs: [
          { q: "Do I need a visa for Qatar in 2026?", a: "Most nationalities get a free visa on arrival at the airport with no advance application. A smaller list, including India, Pakistan, Iran, Thailand and Ukraine, must book their stay through Discover Qatar in advance instead." },
          { q: "What currency does Doha use?", a: "The Qatari Riyal (QAR), pegged to the US dollar. Cards are accepted almost everywhere, including most Souq Waqif stalls, which is unusually card-friendly for a traditional market." },
          { q: "Is alcohol available in Doha?", a: "Only in licensed hotel bars, restaurants and a few specific venues — Qatar is a conservative country and public drinking outside those venues isn't permitted." },
          { q: "What is the Doha Metro like?", a: "Clean, modern and fast, built out rapidly for the 2022 World Cup. It covers the airport, West Bay and the areas near Souq Waqif, and costs far less than taxis for the same routes." },
        ],
      };

    case "doha-1-day-itinerary":
      return {
        title: "The Perfect 1-Day Doha Itinerary (2026): What's Actually Possible",
        description: "A realistic single-day Doha itinerary built around the Museum of Islamic Art, Souq Waqif and a Corniche sunset — honest about what fits and what doesn't.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg",
        sections: [
          {
            title: "Morning: The Museum of Islamic Art and MIA Park",
            content: "Start at the **Museum of Islamic Art**, ideally near opening when both the light on I.M. Pei's limestone exterior and the galleries themselves are at their quietest. Spend an hour or two inside, then walk the surrounding **MIA Park** waterfront for the first good look at the West Bay skyline across the bay — this works even in warmer months since the museum itself is fully air-conditioned, giving your morning a built-in heat break.",
            tourCard: { slug: "doha-guided-city-tour-with-museum-of-islamic-art", title: "Doha: Guided City Tour with Museum of Islamic Art Visit", description: "A guided morning combining MIA with a wider city loop, skipping the planning.", price: "From $46", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg" },
          },
          {
            title: "Midday: Souq Waqif for Lunch and Shopping",
            content: "Head to **Souq Waqif** for lunch in its covered lanes and shaded courtyards — the covered sections make midday there more bearable than most open-air Doha stops. Browse the spice stalls, textiles and the falcon souq section if falconry interests you, and treat the heat of the day as the natural time to be somewhere covered and air-conditioned rather than fighting it outdoors.",
            tourCard: { slug: "doha-souq-waqif-traditional-food-tour-with", title: "Doha: Souq Waqif Traditional Food Tour with Skyline Views", description: "A guided lunch-hour food walk through the souq's lanes.", price: "From $71", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg" },
          },
          {
            title: "Evening: The Corniche at Sunset and a Dhow Cruise",
            content: "Close the day on the **Doha Corniche** as the sun drops behind the West Bay towers, then board a **traditional dhow cruise** for the same skyline from the water, often the single most-photographed view in the city once the towers light up after dark.\n\n**The honest tradeoff of a one-day itinerary:** a desert safari to the Inland Sea and The Pearl-Qatar won't fit comfortably alongside MIA and the souq. If the desert matters more to you than an evening cruise, swap it in and plan the souq and Corniche for a second day — Doha genuinely rewards 3 days; see our 3-day itinerary for the fuller version.",
            tourCard: { slug: "doha-traditional-dhow-sunset-cruise-with-optional", title: "Doha: Traditional Dhow Sunset Cruise with Optional Dinner", description: "A sunset cruise past the West Bay skyline that closes a full day without extra planning.", price: "From $24", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c79071ddb93a209cbadc7f3b633f6133a15bfa3dedb17afb96a715c938e049e5.jpeg" },
          },
        ],
        faqs: [
          { q: "Can you see Doha in one day?", a: "You can realistically cover the Museum of Islamic Art, Souq Waqif, the Corniche and a sunset dhow cruise in one focused day. A desert safari and The Pearl-Qatar won't fit — those need additional time." },
          { q: "What's the best order for a Doha day trip?", a: "MIA in the morning while it's cool, Souq Waqif at midday for shaded, covered browsing and lunch, then the Corniche and a dhow cruise timed for sunset." },
          { q: "Is a single day in Doha worth it on a layover?", a: "Yes — a stopover tour built around MIA, the souq and the Corniche works well within a long layover window, especially with airport pickup and drop-off arranged." },
        ],
      };

    case "doha-3-day-itinerary":
      return {
        title: "The Perfect 3-Day Doha Itinerary (2026): A Full, Realistic Plan",
        description: "Three days gives Doha enough room for the city's cultural core, a full desert day, and The Pearl-Qatar's marina side — here's how to structure it.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b90cf497acfec171428d65cce1d7576ced2db4c7599284ca2eb9ac9b2aebdef1.jpeg",
        sections: [
          {
            title: "Day 1: The Cultural Core and a Sunset Cruise",
            content: "Follow the one-day plan as your first day: the Museum of Islamic Art and MIA Park in the morning, Souq Waqif at midday, the Corniche and a dhow cruise at sunset. This front-loads the city's signature sights and leaves days two and three free to go further without rushing.",
          },
          {
            title: "Day 2: Desert Safari and the Inland Sea",
            content: "Dedicate day two to the desert — a **4x4 desert safari to Khor Al Adaid (the Inland Sea)**, with dune bashing en route and the UNESCO-recognized spot where the dunes meet the sea as the payoff. Most operators run this as a half or full day, often adding camel rides, sandboarding or an evening camp with dinner under the stars if you choose the later-starting option.",
            tourCard: { slug: "from-doha-singing-dunes-and-khor-al-adaid-desert", title: "From Doha: Singing Dunes and Khor Al Adaid Desert Tour", description: "A full desert day covering the singing dunes and the Inland Sea.", price: "From $52", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd7ec2066806fb87bcfd64c29fc5d4ec37741c1703de2b6e2b3846f9af565cf0.jpeg" },
          },
          {
            title: "Day 3: The Pearl-Qatar and Katara Cultural Village",
            content: "Spend your final day at **The Pearl-Qatar**, the artificial island marina district, walking its Mediterranean-style promenades or kayaking its calm waters, then cross to **Katara Cultural Village** nearby for its amphitheater, galleries and public beach. This day is noticeably more relaxed in pace than the first two, and works well as a wind-down before departure.",
            tourCard: { slug: "doha-guided-kayaking-experience-at-the-pearl", title: "Doha: Guided Kayaking Experience at The Pearl", description: "A guided paddle through The Pearl-Qatar's marina on your final, slower day.", price: "From $65", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4dd224a9dcbc2ef5c6a8e8226de462ceca1b1b2de037bf15df5955eee7395cb6.jpg" },
          },
        ],
        faqs: [
          { q: "Is 3 days enough for Doha?", a: "Yes, for a well-rounded first visit — the cultural core, a full desert day and a relaxed Pearl-Qatar/Katara day covers Doha's genuinely different sides without rushing." },
          { q: "Should I do the desert safari on day 1 or later?", a: "Later in the trip works better for most visitors — it's the most physically involved day (dune bashing, heat exposure even with AC vehicles), so doing it once you're settled in rather than straight off a flight is more comfortable." },
          { q: "Is The Pearl-Qatar worth a full day?", a: "Combined with Katara Cultural Village nearby, yes — it's a noticeably slower-paced day that works well as a third-day wind-down rather than a standalone highlight." },
        ],
      };

    case "qatar-visa-guide-for-tourists":
      return {
        title: "Qatar Visa Guide 2026: Who Gets Visa-Free Entry and Who Needs to Book Ahead",
        description: "Qatar is visa-free or visa-on-arrival for over 100 nationalities, but a specific list of countries must book their entire stay through Discover Qatar in advance — here's exactly who needs what.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7ae23113f8999cedfed3e9b535ecc017bb7491054129cd53ea2ee93a6f80964f.jpeg",
        fastFacts: [
          { icon: "FileText", label: "Most nationalities", value: "Free visa on arrival at the airport, no advance application needed — covers 100+ countries" },
          { icon: "CheckCircle", label: "GCC citizens", value: "Bahrain, Kuwait, Oman, Saudi Arabia and UAE nationals need no visa at all" },
          { icon: "AlertTriangle", label: "Must book ahead", value: "India, Pakistan, Iran, Thailand and Ukraine must book their entire stay through Discover Qatar in advance" },
          { icon: "DollarSign", label: "Paid visa", value: "Select other nationalities pay a Hayya application fee rather than getting a free visa on arrival" },
        ],
        sections: [
          {
            title: "Free Visa on Arrival for Most Nationalities",
            content: "Qatar is genuinely one of the easier Gulf countries to enter: travelers from **more than 100 countries**, including most of North America, Europe, Australia and much of Asia, qualify for a **free visa on arrival**, issued directly at the airport with no advance paperwork required. GCC nationals — Bahrain, Kuwait, Oman, Saudi Arabia and the UAE — need no visa at all, reflecting the bloc's open-border arrangement.\n\nA free visa on arrival typically covers a tourist stay of several weeks; check the exact duration for your passport on Qatar's official visa portal before travel, since it can vary by nationality.",
          },
          {
            title: "The Exception: Nationalities That Must Book Through Discover Qatar",
            content: "A specific, smaller list of nationalities — **India, Pakistan, Iran, Thailand and Ukraine** among them — cannot simply arrive and get a visa on arrival the way most other travelers can. Instead, these travelers must book their **entire stay (flights and accommodation) through the official Discover Qatar platform** in advance, which then issues the visa as part of that booking process. This is a meaningfully different process from a standard visa-on-arrival country, so travelers from this list should plan well ahead of their trip rather than assuming the general rule applies to them.\n\nIf your nationality isn't on the free-visa-on-arrival list and isn't on this Discover Qatar list either, check Qatar's official visa portal directly — a smaller set of other nationalities pay a **Hayya application fee** (commonly cited around QAR 100) for a paid visa on arrival or advance application instead.",
          },
          {
            title: "Health Insurance and Practical Entry Notes",
            content: "Any visitor planning to stay beyond **30 days** now needs health insurance covering that stay, regardless of nationality or visa type — a relatively recent addition to Qatar's entry requirements worth checking if your trip runs long. Passports should be valid well beyond the planned stay, and immigration officers can ask for proof of onward travel or accommodation, so keep a return flight itinerary and hotel confirmation accessible on arrival.\n\nQatar's visa rules have shifted a few times in recent years as the country expanded visa-free access following the 2022 World Cup, so even frequent travelers to the region should re-check their specific nationality's current requirement rather than relying on an earlier trip's experience.",
          },
        ],
        faqs: [
          { q: "Is Qatar visa-free for most tourists?", a: "Effectively yes for over 100 nationalities, which get a free visa on arrival at the airport with no advance application. GCC nationals need no visa at all." },
          { q: "Do Indian tourists need to book Qatar travel in advance?", a: "Yes — Indian nationals, along with Pakistan, Iran, Thailand and Ukraine, must book their entire stay through the official Discover Qatar platform in advance rather than arriving visa-free or visa-on-arrival." },
          { q: "Is there a visa fee for Qatar?", a: "Most of the 100+ visa-on-arrival nationalities pay nothing. A smaller set of other nationalities pay a Hayya application fee, commonly cited around QAR 100, for a paid visa." },
          { q: "Do I need health insurance to visit Qatar?", a: "Only if your stay exceeds 30 days — health insurance covering that period is required in that case, regardless of nationality." },
        ],
      };

    case "museum-of-islamic-art-doha":
      return {
        title: "Museum of Islamic Art Doha Guide 2026: I.M. Pei's Masterpiece, Collection and Visiting",
        description: "I.M. Pei came out of retirement specifically to design MIA, and the building itself is as significant as the thousand years of Islamic art inside it — here's how to actually visit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg",
        fastFacts: [
          { icon: "Landmark", label: "Architect", value: "I.M. Pei, who came out of retirement for the commission, also designed the Louvre's glass pyramid" },
          { icon: "MapPin", label: "Location", value: "A purpose-built island at the southern end of the Doha Corniche, surrounded by MIA Park" },
          { icon: "Clock", label: "Collection span", value: "Islamic art from Spain to China spanning more than 1,000 years" },
          { icon: "Compass", label: "Best for", value: "A couple of hours indoors, plus a waterfront walk through MIA Park afterward" },
        ],
        sections: [
          {
            title: "A Building Designed by One of the 20th Century's Most Significant Architects",
            content: "The **Museum of Islamic Art** was designed by **I.M. Pei**, the architect behind the Louvre's glass pyramid and the East Building of the National Gallery of Art in Washington, who came out of retirement specifically for this commission after studying Islamic architecture across the region, including the Ahmad ibn Tulun Mosque in Cairo, for inspiration. The result is a geometric, fortress-like limestone structure sitting entirely alone on its own artificial island, deliberately isolated from Doha's skyline to let the building's form read clearly against open water on nearly every side.\n\nPei's design draws on centuries of Islamic architectural motifs — domes, geometric patterning, deliberate plays of light through a central atrium — translated into a thoroughly modern structure rather than a literal pastiche, which is part of why the museum reads as a landmark in its own right rather than simply a container for its collection.",
          },
          {
            title: "What's Inside: A Thousand Years of Islamic Art",
            content: "The collection spans more than a millennium of Islamic art from across the historical Islamic world — Spain (Al-Andalus) and North Africa through the Middle East, Persia, Central Asia and as far as China — including ceramics, textiles, manuscripts, metalwork, glass and jewelry. The galleries are arranged thematically rather than strictly chronologically, so a single visit can move between a centuries-old illuminated Quran manuscript and intricately carved Mughal jade within the same hour, a deliberate curatorial choice that rewards an unhurried pace rather than a room-by-room checklist approach.\n\nTemporary exhibitions rotate through dedicated gallery space, so it's worth checking what's currently showing before your visit if a specific era or region interests you most.",
            tourCard: { slug: "doha-guided-city-tour-with-museum-of-islamic-art", title: "Doha: Guided City Tour with Museum of Islamic Art Visit", description: "A guided visit pairing MIA with the wider city, with context on both the building and the collection.", price: "From $46", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg" },
          },
          {
            title: "Visiting: Timing, MIA Park and What's Nearby",
            content: "Budget **a couple of hours** for the galleries themselves, plus extra time for **MIA Park**, the wide waterfront green space wrapping the island, which doubles as one of the best free spots in Doha for a sunset or evening walk with the West Bay skyline across the water as a backdrop. Mornings are quieter than afternoons, and the museum's full air conditioning makes it a genuinely useful midday stop during Doha's hotter months, when an outdoor itinerary needs a built-in break.\n\nThe museum sits at the southern end of the **Doha Corniche**, within walking distance of Souq Waqif, making it easy to combine both in a single morning-to-afternoon outing.",
          },
        ],
        faqs: [
          { q: "Who designed the Museum of Islamic Art in Doha?", a: "I.M. Pei, the architect behind the Louvre's glass pyramid, who came out of retirement specifically for this commission after studying Islamic architecture across the region for inspiration." },
          { q: "How much time do I need at the Museum of Islamic Art?", a: "A couple of hours for the galleries, plus extra time for a walk through the surrounding MIA Park waterfront, which has some of the best skyline views in the city." },
          { q: "What does the museum's collection cover?", a: "More than 1,000 years of Islamic art spanning Spain and North Africa through the Middle East, Persia, Central Asia and China, arranged thematically across ceramics, textiles, manuscripts, metalwork and more." },
          { q: "Is the Museum of Islamic Art within walking distance of Souq Waqif?", a: "Yes — it sits at the southern end of the Doha Corniche, an easy walk from Souq Waqif, making the two a natural single-outing pairing." },
        ],
      };

    case "souq-waqif-guide":
      return {
        title: "Souq Waqif Guide 2026: Doha's Traditional Market, What to Buy and When to Go",
        description: "Souq Waqif's covered lanes, spice stalls and falcon souq give Doha its most atmospheric market experience — here's how to actually navigate it.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg",
        fastFacts: [
          { icon: "ShoppingBag", label: "What it is", value: "A restored traditional market of narrow covered lanes near the Doha Corniche" },
          { icon: "MapPin", label: "Best time", value: "Evening, once the heat breaks and restaurants spill onto outdoor terraces" },
          { icon: "Bird", label: "Don't miss", value: "The falcon souq section, where falconry gear and live falcons are traded" },
          { icon: "DollarSign", label: "Payment", value: "Cards widely accepted, unusual for a traditional souq in the region" },
        ],
        sections: [
          {
            title: "What Souq Waqif Actually Is and Why It Feels Different from Other Gulf Markets",
            content: "**Souq Waqif**, meaning 'standing market,' has operated on this spot for generations as a trading post for Bedouin and local merchants, and today's version is a carefully restored take on that history — narrow covered and semi-covered lanes built from mud-rendered walls and wooden beams, deliberately avoiding the glass-and-steel mall aesthetic found elsewhere in Doha. Stalls sell spices, textiles, traditional clothing, perfumes (attar) and souvenirs, and the density of restaurants lining its edges and courtyards makes it as much a dining destination as a shopping one.\n\nUnlike bazaars elsewhere in the region that lean cash-only, **most Souq Waqif stalls and restaurants accept cards**, which makes it an unusually easy traditional market to navigate for first-time Gulf visitors.",
            tourCard: { slug: "doha-souq-waqif-traditional-food-tour-with", title: "Doha: Souq Waqif Traditional Food Tour with Skyline Views", description: "A guided food walk through the souq's lanes and restaurants with a local explaining what's worth trying.", price: "From $71", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg" },
          },
          {
            title: "The Falcon Souq: A Genuinely Unusual Section",
            content: "A dedicated section of Souq Waqif, the **falcon souq**, trades in falconry equipment — hoods, gloves, perches, scales — and, in dedicated shops, live falcons themselves, reflecting falconry's deep cultural standing in Qatar and the wider Gulf as a traditional sport still actively practiced rather than a museum-piece tradition. Even for visitors with no interest in buying, walking through and seeing hooded falcons perched in the shop windows is one of the more distinctive things to see anywhere in Doha, and shop owners are generally happy to explain the sport's history and the care involved.\n\nSome shops offer a photo-with-a-falcon experience for a small fee, a popular stop even for visitors not otherwise drawn to the souq's shopping side.",
          },
          {
            title: "When to Go and How to Pair It with the Rest of the City",
            content: "**Evening is Souq Waqif's best hour** — daytime heat (especially outside the winter months) makes the open courtyards less comfortable, while a cooler evening brings the souq to life, with outdoor terraces filling up and the lanes lit warmly after dark. It sits within easy walking distance of the **Doha Corniche**, making a souq-then-Corniche-sunset-walk a natural single evening, and it's also close enough to the **Museum of Islamic Art** to combine both in one extended afternoon-to-evening outing.\n\nHaggling happens in Souq Waqif but less aggressively than at some other regional bazaars — a polite ask for a better price on textiles or souvenirs is normal, though food and card-priced goods are generally fixed.",
            tourCard: { slug: "doha-private-city-tour-with-corniche-and-souq", title: "Doha: Private City Tour with Corniche and Souq Waqif", description: "A guided loop pairing the souq with a Corniche walk in one outing.", price: "From $202", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7ae23113f8999cedfed3e9b535ecc017bb7491054129cd53ea2ee93a6f80964f.jpeg" },
          },
        ],
        faqs: [
          { q: "What is Souq Waqif known for?", a: "Its restored traditional covered lanes, dense restaurant scene, and a distinctive falcon souq section trading falconry gear and live falcons, reflecting the sport's deep standing in Qatari culture." },
          { q: "Can I pay by card at Souq Waqif?", a: "Yes — most stalls and restaurants accept cards, which is unusually convenient for a traditional market and different from cash-heavy bazaars elsewhere in the region." },
          { q: "When is the best time to visit Souq Waqif?", a: "Evening, once the heat breaks — the courtyards and outdoor restaurant terraces come alive after dark, and it's noticeably more comfortable than a daytime visit outside winter months." },
          { q: "Is haggling expected at Souq Waqif?", a: "To a lesser degree than some other regional bazaars — a polite counter-offer on textiles or souvenirs is normal, but food and most card-priced goods are generally fixed price." },
        ],
      };

    case "doha-desert-safari-guide":
      return {
        title: "Doha Desert Safari Guide 2026: Dune Bashing, the Inland Sea and What to Expect",
        description: "A Doha desert safari can mean a budget half-day dune-bashing trip or a full overnight camp at the Inland Sea — here's what each actually involves and which one fits your trip.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd7ec2066806fb87bcfd64c29fc5d4ec37741c1703de2b6e2b3846f9af565cf0.jpeg",
        fastFacts: [
          { icon: "Compass", label: "Main destination", value: "Khor Al Adaid (the Inland Sea), a UNESCO-recognized spot where the desert meets the sea" },
          { icon: "Car", label: "Core activity", value: "Dune bashing — a 4x4 driven over steep dunes in a controlled, roller-coaster-like pattern" },
          { icon: "Clock", label: "Duration options", value: "From a budget half-day trip to a full-day or overnight camp experience" },
          { icon: "Sun", label: "Best timing", value: "Morning, late afternoon or night in summer; any time of day is fine in winter" },
        ],
        sections: [
          {
            title: "What a Desert Safari Actually Involves",
            content: "A standard Doha desert safari starts with a drive out of the city into the Qatari desert, usually 60-90 minutes south toward **Khor Al Adaid**, followed by **dune bashing** — an experienced driver takes a 4x4 over a sequence of steep dune crests and drops in a deliberately controlled, roller-coaster-like pattern, which is the single most talked-about part of the experience and genuinely not for anyone prone to motion sickness. From there, most itineraries add a stop at the Inland Sea itself, plus optional extras depending on the package: camel rides, sandboarding, quad biking, or a desert camp with Qatari food and entertainment.\n\nVehicles are air-conditioned between dune-bashing stretches, which matters more than it sounds in Doha's heat — the discomfort of a desert safari is almost entirely about the time spent outside the vehicle, not inside it.",
            tourCard: { slug: "doha-budget-friendly-desert-safari-with-dune", title: "Doha: Budget-Friendly Desert Safari with Dune Bashing", description: "An entry-level dune-bashing trip covering the core experience without the extras.", price: "From $19", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ecaf6343c8b14f45ccc01475cfa91710fd7fcd15dca19bc95414b631871a03c.png" },
          },
          {
            title: "Khor Al Adaid: The Inland Sea Itself",
            content: "**Khor Al Adaid**, commonly called the Inland Sea, is a UNESCO-recognized natural inlet where the Gulf's water reaches directly into the desert dunes with no coastline barrier between them — a genuinely unusual landscape that's the reason most desert safaris exist as a product in the first place. Most tours stop here for photos, a short walk along the shoreline, and, on longer packages, swimming or a picnic lunch with the dunes rising directly from the water's edge.\n\nThe drive to and from Khor Al Adaid through open desert, not just the destination itself, is a meaningful part of the experience — long stretches of dune landscape with essentially nothing else in view.",
            tourCard: { slug: "from-doha-khor-al-adaid-inland-sea-4x4-desert", title: "From Doha: Khor Al Adaid & Inland Sea 4x4 Desert Tour", description: "A full desert and Inland Sea run, dune bashing included both ways.", price: "From $78", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b90cf497acfec171428d65cce1d7576ced2db4c7599284ca2eb9ac9b2aebdef1.jpeg" },
          },
          {
            title: "Timing: Day, Sunset or Night Safari, and Why It Matters More in Summer",
            content: "In **winter (November-March)**, timing is mostly about preference — morning, afternoon and sunset safaris are all comfortable. In **summer (June-September)**, timing genuinely matters for safety: a midday desert safari during peak heat carries real heat-exhaustion risk, and a **night safari** — dune bashing after dark, often paired with clear-sky stargazing away from city light pollution — is the smarter choice for that season, not just a novelty option.\n\nFamilies with young children or anyone prone to motion sickness should ask operators about a gentler dune-bashing pace before booking, since intensity varies noticeably between operators and vehicles.",
            tourCard: { slug: "doha-night-safari-with-dune-bashing-clear-sky", title: "Doha: Night Safari with Dune Bashing & Clear-Sky Stargazing", description: "A night-time desert safari that avoids summer's dangerous midday heat entirely.", price: "From $26", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9eb1727443af0361ec8886f3feb625d8a63aaad8e2f142e90251760e7d462d0e.jpeg" },
          },
        ],
        faqs: [
          { q: "What is dune bashing?", a: "An experienced 4x4 driver takes guests over a sequence of steep desert dunes in a controlled, roller-coaster-like pattern. It's the signature activity of a Qatar desert safari and not recommended for anyone prone to motion sickness." },
          { q: "What is the Inland Sea (Khor Al Adaid)?", a: "A UNESCO-recognized natural area south of Doha where the Gulf's water reaches directly into the desert dunes with no coastal barrier — the main destination of most Doha desert safaris." },
          { q: "Is a desert safari safe in the Qatari summer?", a: "A night safari, scheduled after sunset, is the safer summer option. A midday safari in peak summer (June-September) carries genuine heat-exhaustion risk." },
          { q: "How long does a Doha desert safari take?", a: "Anywhere from a half-day budget trip to a full day or overnight camp experience, depending on the package — most include the drive out, dune bashing, and time at the Inland Sea itself." },
        ],
      };

    case "the-pearl-qatar-guide":
      return {
        title: "The Pearl-Qatar Guide 2026: Doha's Artificial Island, Marina and What to Do",
        description: "The Pearl-Qatar is an entirely man-made island shaped like a string of pearls, and it feels like a different city from the rest of Doha — here's what it's actually for.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4dd224a9dcbc2ef5c6a8e8226de462ceca1b1b2de037bf15df5955eee7395cb6.jpg",
        fastFacts: [
          { icon: "Building2", label: "What it is", value: "An artificial island built in the shape of a string of pearls, reclaimed entirely from the Gulf" },
          { icon: "Compass", label: "Vibe", value: "Mediterranean-style promenades, yacht marinas and upscale shopping, a notably different pace from central Doha" },
          { icon: "Waves", label: "Best activity", value: "Kayaking the calm marina waters, or simply walking the waterfront promenades" },
          { icon: "MapPin", label: "Nearby", value: "Katara Cultural Village, a short distance away, pairs naturally with a Pearl visit" },
        ],
        sections: [
          {
            title: "An Entirely Man-Made Island, Built in the Shape of a Pearl Necklace",
            content: "**The Pearl-Qatar** is a large-scale land reclamation project off Doha's West Bay Lagoon coast, built from scratch starting in the early 2000s on the site of what was historically a natural pearl-diving area — the island's overall shape, visible from above, is designed to echo a string of pearls, a direct reference to Qatar's pre-oil pearling economy. It now functions as an upscale residential and leisure district, with yacht-lined marinas, low-rise Mediterranean and Arabian-influenced architecture, and a noticeably slower, more leisurely rhythm than the glass towers of West Bay just across the water.\n\nThe island is connected to the mainland by road, making it an easy taxi or drive from central Doha rather than requiring a boat to reach.",
          },
          {
            title: "What to Actually Do There",
            content: "**Porto Arabia**, the Pearl's main marina district, is built for walking — waterfront promenades lined with cafés, restaurants and yachts, styled loosely after a Mediterranean harbor town, and genuinely one of the more pleasant places in Doha for an unhurried evening stroll. The marina's calm, sheltered water also makes it a good spot for **kayaking**, a gentler water activity than the open bay elsewhere in the city, with guided tours explaining the island's layout and history as you paddle.\n\n**Qanat Quartier**, a smaller district within the Pearl, leans into a Venice-inspired canal theme with colorfully painted buildings, while the island's retail mix skews toward international luxury brands, reflecting its positioning as Doha's most upscale residential address.",
            tourCard: { slug: "doha-guided-kayaking-experience-at-the-pearl", title: "Doha: Guided Kayaking Experience at The Pearl", description: "A guided paddle through the marina's calm waters with the island's history explained along the way.", price: "From $65", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4dd224a9dcbc2ef5c6a8e8226de462ceca1b1b2de037bf15df5955eee7395cb6.jpg" },
          },
          {
            title: "Pairing It with Katara Cultural Village",
            content: "**Katara Cultural Village**, a short drive from the Pearl, is a natural pairing for the same outing — it adds an amphitheater, art galleries and a public beach to the day, with a cultural programming focus that contrasts with the Pearl's more purely leisure-and-retail character. Together, the two make for a noticeably slower-paced half-day or full day compared to the busier Souq Waqif and Corniche side of Doha, useful as a deliberate change of pace partway through a longer trip.\n\nEvening is the Pearl's best hour for a walk, once the marina lights come on and the daytime heat (outside winter) has eased.",
          },
        ],
        faqs: [
          { q: "Is The Pearl-Qatar a natural island?", a: "No — it's entirely artificial, built through land reclamation starting in the early 2000s on the site of a historic pearl-diving area, with its overall shape designed to echo a string of pearls." },
          { q: "What is there to do at The Pearl-Qatar?", a: "Walking the Porto Arabia marina promenades, kayaking the sheltered marina waters, dining at its waterfront restaurants, and shopping at its international retail mix. Qanat Quartier's canal-themed district is also worth a look." },
          { q: "How do you get to The Pearl-Qatar?", a: "By road — it's connected to the mainland and reachable by taxi or car from central Doha, no boat required." },
          { q: "Can I combine The Pearl with Katara Cultural Village?", a: "Yes — they're a short drive apart and pair naturally into a single relaxed half-day or full day, each with a different character (leisure/retail versus cultural programming)." },
        ],
      };

    case "doha-corniche-guide":
      return {
        title: "Doha Corniche Guide 2026: The Waterfront Promenade and Best Skyline Views",
        description: "The Doha Corniche's roughly 7-kilometer curve is the single best free view in the city — here's where to walk it and when the skyline looks its best.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2c2f8e94404807720d6aea3da8413ea3fcf190d3d43c96626d37209c6052a8fa.jpeg",
        fastFacts: [
          { icon: "MapPin", label: "Length", value: "Roughly 7 kilometers, curving around Doha Bay from the Museum of Islamic Art to West Bay" },
          { icon: "Building2", label: "Best view", value: "The West Bay skyline across the bay, especially at sunset or once the towers light up" },
          { icon: "Clock", label: "Best time", value: "Early morning or evening — the promenade is fully exposed with little shade" },
          { icon: "DollarSign", label: "Cost", value: "Free — it's a public waterfront promenade with no entry charge" },
        ],
        sections: [
          {
            title: "A 7-Kilometer Curve Connecting Doha's Two Faces",
            content: "The **Doha Corniche** traces roughly 7 kilometers around Doha Bay, running from the **Museum of Islamic Art** at its southern end up toward the **West Bay** skyline at its northern reach, and walking any stretch of it gives a genuine sense of the contrast between the city's historic core near Souq Waqif and its ultra-modern glass towers. It's entirely free and open to the public, lined with palm trees, dhow harbors, fountains and a handful of small parks, and it's one of the few places in Doha where you can take in the full sweep of the skyline in a single unobstructed view.\n\nThe promenade is well used by joggers and cyclists in the cooler morning and evening hours, and dedicated cycling and walking lanes run much of its length.",
          },
          {
            title: "The Best Skyline View Is From the Water, Not Just the Shore",
            content: "While the Corniche itself gives a strong land-based view of **West Bay's** cluster of glass towers across the bay, the same skyline looks genuinely different from the water — traditional **dhow boats** moor along the Corniche specifically for short sightseeing cruises, and jet ski tours cover the same stretch at a faster pace. Both put the skyline, the Museum of Islamic Art's island and the Corniche's palm-lined curve all in view simultaneously, a vantage point the shoreline walk alone doesn't give you.\n\nSunset is the single best timing for either the shore walk or a boat trip — the glass towers catch the fading light directly, and most light up with their own illumination shortly after.",
            tourCard: { slug: "doha-jet-ski-tour-with-west-bay-skyline-views", title: "Doha: Jet Ski Tour with West Bay Skyline Views", description: "A faster-paced way to see the same Corniche and West Bay skyline from the water.", price: "From $91", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2c2f8e94404807720d6aea3da8413ea3fcf190d3d43c96626d37209c6052a8fa.jpeg" },
          },
          {
            title: "Timing Your Visit Around the Heat",
            content: "The Corniche has almost no shade along most of its length, which makes it a genuinely different proposition depending on the season — a pleasant hour-long walk in **winter (November-March)** at almost any time of day, versus something best restricted to **early morning or evening** in the hotter months, when the open, sun-exposed promenade can be uncomfortable by mid-morning. The Corniche Park sections near MIA and the public gardens dotted along the route offer occasional shaded rest stops if you're walking the full length.\n\nIt connects easily on foot to both Souq Waqif and the Museum of Islamic Art, making it a natural link between the two rather than a separate destination requiring its own dedicated outing.",
          },
        ],
        faqs: [
          { q: "How long is the Doha Corniche?", a: "Roughly 7 kilometers, curving around Doha Bay from the Museum of Islamic Art at the southern end to the West Bay skyline at the northern end." },
          { q: "Is the Doha Corniche free to visit?", a: "Yes — it's a public waterfront promenade with no entry charge, open at all hours." },
          { q: "When is the best time to walk the Corniche?", a: "Early morning or evening, especially outside winter — the promenade has very little shade and can be uncomfortable at midday in the hotter months." },
          { q: "What's the best way to see the West Bay skyline?", a: "Both the Corniche walk itself and a dhow cruise or jet ski tour on the water work well, with the water-based view adding the Museum of Islamic Art's island and the Corniche curve to the same frame." },
        ],
      };

    case "katara-cultural-village-guide":
      return {
        title: "Katara Cultural Village Guide 2026: Amphitheater, Galleries and the Public Beach",
        description: "Katara Cultural Village blends an open-air amphitheater, art galleries and one of Doha's few public beaches into a single cultural district — here's how to spend time there.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0e8d684fcbd3565a01574d9fea12f9e7648f0d0fb20e5f98525c19a3b3c49c8c.jpeg",
        fastFacts: [
          { icon: "Theater", label: "Amphitheater", value: "An open-air Greek-style venue hosting concerts, opera and cultural festivals year-round" },
          { icon: "Image", label: "Galleries", value: "Multiple art galleries and cultural institutions spread through the village's low-rise buildings" },
          { icon: "Waves", label: "Beach", value: "A public beach, one of relatively few easily accessible options in central Doha" },
          { icon: "MapPin", label: "Nearby", value: "The Pearl-Qatar is a short distance away, making the two an easy same-day pairing" },
        ],
        sections: [
          {
            title: "What Katara Actually Is: A Purpose-Built Cultural District",
            content: "**Katara Cultural Village**, developed as a dedicated arts and culture precinct, sits between West Bay and The Pearl-Qatar, built in a low-rise architectural style drawing on traditional Qatari and wider Gulf design rather than the glass-tower aesthetic found elsewhere in the city. Its centerpiece is an **open-air amphitheater** modeled loosely on Greek and Roman theater design, which hosts a regular calendar of concerts, opera performances and cultural festivals, making it worth checking the events calendar before a visit rather than treating it purely as a daytime sightseeing stop.\n\nThe village's Katara Mosque, with its distinctive golden mosaic minaret, is one of the district's most photographed structures and a notable piece of contemporary Islamic architecture in its own right.",
          },
          {
            title: "Galleries, Public Art and a Genuinely Different Pace",
            content: "Scattered through Katara's low-rise buildings are **multiple art galleries and cultural institutions**, ranging from contemporary Qatari and regional art to rotating exhibitions, giving the village a genuinely different texture from Doha's larger single-building museums like MIA. Public art installations are dotted throughout the pedestrian walkways, and the overall pace is noticeably slower and more browsable than Souq Waqif's denser market energy.\n\nA cluster of restaurants and cafés along the pedestrian promenade makes Katara a reasonable lunch or dinner stop on its own, independent of any specific gallery visit or event.",
          },
          {
            title: "The Beach and Pairing with The Pearl-Qatar",
            content: "Katara's **public beach** is one of the more easily accessible options in central Doha, a straightforward add-on for anyone wanting water and sand without traveling out of the city, though it's a developed urban beach rather than a remote natural stretch. **The Pearl-Qatar**'s marina district sits a short distance away, making a combined Katara-and-Pearl day a natural pairing — Katara for the cultural programming and beach, the Pearl for the marina promenades and upscale dining.\n\nEvening is Katara's liveliest hour when an event is scheduled at the amphitheater; otherwise, late afternoon through sunset gives the most comfortable walking conditions outside winter months.",
          },
        ],
        faqs: [
          { q: "What is Katara Cultural Village known for?", a: "Its open-air Greek-style amphitheater hosting concerts and festivals, multiple art galleries, the distinctive golden-mosaic Katara Mosque, and one of Doha's more accessible public beaches." },
          { q: "Is Katara Cultural Village free to visit?", a: "Walking the village, its public art and the pedestrian promenade is free; specific gallery exhibitions or amphitheater events may carry their own ticket price." },
          { q: "Can I combine Katara with The Pearl-Qatar in one day?", a: "Yes — they're a short distance apart and pair naturally, with Katara covering the cultural and beach side and The Pearl covering the marina and upscale retail side." },
          { q: "Does Katara have restaurants?", a: "Yes — a cluster of restaurants and cafés line its pedestrian promenade, making it a reasonable standalone lunch or dinner stop." },
        ],
      };

    case "doha-skyline-west-bay-guide":
      return {
        title: "Doha Skyline & West Bay Guide 2026: The Towers, the Views and How to See Them",
        description: "West Bay's cluster of glass towers defines Doha's skyline from almost every angle in the city — here's where that skyline actually comes from and how to see it best.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/36d45f54b7e2dd71e2a6ccdae226c965958494e982fa81a36bc584b028c1f864.jpg",
        fastFacts: [
          { icon: "Building2", label: "What it is", value: "Doha's modern financial and hotel district, built almost entirely from the 2000s onward" },
          { icon: "Eye", label: "Best viewpoint", value: "Across the bay from the Corniche or the Museum of Islamic Art side, especially at sunset" },
          { icon: "Ship", label: "Alternative viewpoint", value: "From the water, by dhow cruise or jet ski, putting the full skyline in one frame" },
          { icon: "Clock", label: "Best time", value: "Sunset through early night, once the towers' own lighting comes on" },
        ],
        sections: [
          {
            title: "West Bay: Built Almost Entirely Within One Generation",
            content: "**West Bay**, Doha's dense cluster of skyscrapers housing international hotels, banks and corporate headquarters, was built almost entirely from the 2000s onward as part of Qatar's broader push to diversify its economy beyond oil and gas, and the speed and density of that construction is part of why the skyline reads as so uniformly modern compared to the historic Souq Waqif area a short distance south. Several of the towers carry distinctive architectural signatures — twisting forms, tapered profiles, illuminated crowns — making the skyline recognizable even from a single photo rather than reading as generic glass-and-steel.\n\nWest Bay also functions as Doha's main business and five-star hotel district, so it's as much a place to stay or do business as a sightseeing destination in its own right.",
          },
          {
            title: "Where to Actually See the Skyline Best",
            content: "The classic view is from across **Doha Bay**, along the Corniche near the Museum of Islamic Art, where the full cluster of West Bay towers rises directly across the water with nothing obstructing the frame — this is the single most photographed Doha skyline shot, and it works especially well at **sunset**, when the glass catches the fading light before the towers' own illumination takes over after dark.\n\nFor a genuinely different angle, seeing the skyline **from the water** — a dhow cruise or jet ski tour across the bay — puts the towers, the Corniche's palm-lined curve and MIA's island all in the same continuous view, something the shoreline vantage alone can't give you.",
            tourCard: { slug: "doha-jet-ski-tour-with-west-bay-skyline-views", title: "Doha: Jet Ski Tour with West Bay Skyline Views", description: "A fast-paced way to see the full skyline from the bay itself.", price: "From $91", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2c2f8e94404807720d6aea3da8413ea3fcf190d3d43c96626d37209c6052a8fa.jpeg" },
          },
          {
            title: "Visiting West Bay Itself",
            content: "West Bay is navigable on foot in sections, though its scale and heat (outside winter) make it less of a pure walking district than the Corniche or Souq Waqif — many visitors see it from a car, taxi or tour bus window as part of a wider city loop rather than dedicating standalone walking time to it. Several of its hotels have rooftop bars and restaurants open to non-guests, which double as elevated skyline viewpoints looking back toward the Corniche and MIA, a useful alternative to the ground-level shoreline view.\n\nA guided city tour that loops through West Bay alongside the Corniche and Souq Waqif is the most efficient way to see the district without needing a car of your own.",
            tourCard: { slug: "doha-premium-city-tour-gondola-ride-with-airport", title: "Doha: Premium City Tour & Gondola Ride with Airport Pickup", description: "A guided city loop that takes in West Bay alongside the Corniche and other sights.", price: "From $221", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/36d45f54b7e2dd71e2a6ccdae226c965958494e982fa81a36bc584b028c1f864.jpg" },
          },
        ],
        faqs: [
          { q: "What is West Bay in Doha?", a: "Doha's dense modern skyscraper district, housing international hotels, banks and corporate headquarters, built almost entirely from the 2000s onward." },
          { q: "Where is the best place to photograph the Doha skyline?", a: "Across Doha Bay along the Corniche near the Museum of Islamic Art, especially at sunset when the towers catch the light before their own illumination takes over after dark." },
          { q: "Can you see the skyline from the water?", a: "Yes — a dhow cruise or jet ski tour across the bay puts the full West Bay skyline, the Corniche and MIA's island all in one continuous view." },
          { q: "Is West Bay worth visiting on foot?", a: "It's walkable in sections, but its scale and heat outside winter make it less of a pure walking district — many visitors see it as part of a wider guided city tour instead." },
        ],
      };

    case "doha-food-guide":
      return {
        title: "Doha Food Guide 2026: What to Eat, Where and the Ramadan Timing to Know",
        description: "From Souq Waqif's dense restaurant lanes to a dhow dinner cruise — here's what Doha's food scene actually looks like and when restaurant hours shift.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg",
        fastFacts: [
          { icon: "UtensilsCrossed", label: "Where to eat", value: "Souq Waqif's restaurant lanes are the densest single concentration in the city" },
          { icon: "Globe", label: "What to expect", value: "A genuinely international mix — Qatari, Lebanese, Indian, Iranian and international chains all compete for the same diners" },
          { icon: "Moon", label: "Ramadan", value: "Daytime dining shifts significantly; many restaurants open only after sunset (iftar) during the month" },
          { icon: "Ship", label: "Signature experience", value: "A dhow dinner cruise, combining the meal with the West Bay skyline view" },
        ],
        sections: [
          {
            title: "Where to Actually Eat in Doha",
            content: "**Souq Waqif**'s dense cluster of restaurants, spilling onto outdoor courtyards and terraces once the day's heat breaks, is Doha's single best concentration of food options in one walkable area — Qatari and wider Gulf cuisine alongside Lebanese, Iranian, Indian and international chain restaurants, reflecting the city's genuinely international population. **The Pearl-Qatar**'s Porto Arabia marina adds a more upscale, Mediterranean-leaning dining scene with a waterfront setting, while West Bay's hotel restaurants cover everything from fine dining to international buffet spreads.\n\nTraditional Qatari cuisine, less globally known than some of its neighbors' food cultures, centers on dishes like machbous (spiced rice with meat or seafood) and seafood drawing on Qatar's Gulf coastline — worth actively seeking out at a dedicated Qatari restaurant rather than assuming it'll appear by default on a general Middle Eastern menu.",
            tourCard: { slug: "doha-souq-waqif-traditional-food-tour-with", title: "Doha: Souq Waqif Traditional Food Tour with Skyline Views", description: "A guided food walk through the souq's restaurant lanes with a local picking the stops.", price: "From $71", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg" },
          },
          {
            title: "A Dhow Dinner Cruise: Doha's Signature Food-and-View Combination",
            content: "A **traditional dhow cruise with dinner**, sailing a slow loop across Doha Bay as the sun sets behind the West Bay towers, is the city's most distinctive combined food-and-sightseeing experience — a buffet or set menu served on deck while the skyline lights up, typically running a couple of hours. It's a genuinely different pace from a restaurant meal, closer to a scenic dinner cruise found in other major harbor cities, but with the specific backdrop of Doha's modern skyline against the historic shape of the dhow boat itself.\n\nBooking the dinner option specifically (rather than a shorter sightseeing-only cruise) matters if the meal is the point — check which version a given cruise offers before booking.",
            tourCard: { slug: "doha-traditional-dhow-sunset-cruise-with-optional", title: "Doha: Traditional Dhow Sunset Cruise with Optional Dinner", description: "A sunset cruise with a dinner option, the classic Doha food-and-skyline combination.", price: "From $24", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c79071ddb93a209cbadc7f3b633f6133a15bfa3dedb17afb96a715c938e049e5.jpeg" },
          },
          {
            title: "Ramadan: The Timing Shift Every Visitor Should Know",
            content: "During **Ramadan**, whose dates shift each year on the Islamic lunar calendar, daytime dining in Doha changes significantly: many restaurants reduce hours or close entirely during daylight fasting hours, reopening for **iftar** (the sunset meal breaking the fast) with a noticeably livelier atmosphere than the rest of the year. Hotel restaurants and some international venues continue serving non-fasting guests privately during the day, but it's far from guaranteed, and eating or drinking visibly in public during daylight hours is generally discouraged out of respect even for non-fasting visitors.\n\nIf your trip overlaps Ramadan, check our dedicated Ramadan travel guide — it affects far more than restaurant hours and is worth planning around specifically rather than treating as a minor footnote.",
          },
        ],
        faqs: [
          { q: "What is traditional Qatari food?", a: "Dishes like machbous (spiced rice with meat or seafood) and a range of Gulf seafood preparations, drawing on Qatar's coastline. It's worth seeking out at a dedicated Qatari restaurant rather than assuming it appears on general Middle Eastern menus." },
          { q: "Where is the best place to eat in Doha?", a: "Souq Waqif has the densest concentration of restaurant options in one walkable area, spanning Qatari, Lebanese, Iranian, Indian and international cuisine." },
          { q: "What is a dhow dinner cruise?", a: "A traditional wooden boat cruise across Doha Bay with dinner served on deck as the sun sets behind the West Bay skyline — Doha's signature combined food-and-sightseeing experience." },
          { q: "Do restaurants close during Ramadan in Doha?", a: "Many reduce hours or close during daylight fasting hours and reopen for the sunset iftar meal. Hotel restaurants sometimes serve non-fasting guests privately during the day, but it isn't guaranteed everywhere." },
        ],
      };

    case "doha-shopping-malls-guide":
      return {
        title: "Doha Shopping & Malls Guide 2026: Villaggio, Souq Waqif and What's Worth Buying",
        description: "From Villaggio Mall's indoor gondola rides to Souq Waqif's traditional stalls, Doha's shopping scene splits sharply between air-conditioned mall culture and open-air souk tradition.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a8cf64db8dbc75e1891d1bd36f9754618618136ff082f43d201be060f46f5b47.png",
        fastFacts: [
          { icon: "ShoppingBag", label: "Mall highlight", value: "Villaggio Mall's indoor Venetian-style canal with gondola rides, a genuinely unusual mall feature" },
          { icon: "Compass", label: "Traditional option", value: "Souq Waqif for spices, textiles, falconry gear and souvenirs" },
          { icon: "DollarSign", label: "Payment", value: "Cards accepted virtually everywhere, including most souq stalls" },
          { icon: "Snowflake", label: "Why malls matter", value: "Air-conditioned malls double as a heat-relief destination, not just a shopping stop, outside winter" },
        ],
        sections: [
          {
            title: "Villaggio Mall: The Gondola Rides Are Genuinely Not a Gimmick",
            content: "**Villaggio Mall** is built around a Venetian theme carried through to its most distinctive feature: an **indoor canal with gondola rides**, winding under a painted sky ceiling past the mall's retail units — a feature that reads as a gimmick until you're actually floating past shopfronts under climate-controlled comfort while it's 45°C outside. Beyond the canal, Villaggio houses a large international retail mix, an indoor ice rink, and a cinema, making it a reasonable half-day stop on its own for families or anyone needing a break from outdoor sightseeing.\n\nIt's one of the more visited malls specifically for the gondola novelty rather than the shopping alone, and it's commonly paired with a wider city tour rather than visited as a standalone destination.",
            tourCard: { slug: "doha-city-tour-with-villaggio-mall-gondola-ride", title: "Doha: City Tour with Villaggio Mall Gondola Ride", description: "A guided city loop that includes the Villaggio gondola ride as part of the itinerary.", price: "From $168", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a8cf64db8dbc75e1891d1bd36f9754618618136ff082f43d201be060f46f5b47.png" },
          },
          {
            title: "Souq Waqif for Traditional Shopping",
            content: "For a completely different shopping register, **Souq Waqif** covers spices, textiles, perfumes (attar), traditional clothing and souvenirs across its covered lanes, plus the distinctive **falcon souq** section for falconry gear. Unlike some regional bazaars, most stalls here accept cards, and a polite counter-offer on textiles or souvenirs is normal, though prices on food and most goods are increasingly fixed rather than purely negotiable.\n\nIt's the better choice specifically for souvenirs with a genuine sense of place, rather than the international brand mix found in malls.",
            tourCard: { slug: "doha-heritage-culture-shopping-and-relaxation-tour", title: "Doha: heritage, culture, shopping, and relaxation tour", description: "A guided outing that pairs traditional souk shopping with wider cultural stops.", price: "From $65", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f0167135e48bdbb8cddf65c6d6f7bcee7ad630e9dc90f4afaaf99c5b5b920028.png" },
          },
          {
            title: "Why Malls Matter More in Doha Than in Most Cities",
            content: "In Doha's hotter months, air-conditioned malls function as a genuine **heat-relief destination**, not just a shopping errand — many residents and visitors alike use a mall visit as the deliberate midday plan during the hottest stretch of the day, between outdoor morning and evening activities. This is worth building into an itinerary consciously: treating a mall stop as a scheduled break rather than an afterthought makes a hot-season Doha day noticeably more comfortable.\n\nBeyond Villaggio, City Center Doha and Mall of Qatar are two of the other larger options, each with its own international retail mix and food court variety.",
          },
        ],
        faqs: [
          { q: "What is special about Villaggio Mall?", a: "An indoor Venetian-style canal with gondola rides running through the mall, alongside an ice rink and cinema — a genuinely distinctive feature beyond standard mall shopping." },
          { q: "Can I pay by card in Doha's shops and souks?", a: "Yes — cards are accepted almost everywhere, including most Souq Waqif stalls, which is unusually convenient for a traditional market." },
          { q: "Why do malls matter so much in Doha's travel planning?", a: "Air-conditioned malls double as heat-relief stops during the hottest parts of the day, especially outside winter, making them a practical midday plan rather than just a shopping destination." },
          { q: "Is Souq Waqif or a mall better for souvenirs?", a: "Souq Waqif, generally — it has a stronger sense of local character for textiles, spices and traditional goods, while malls lean toward international brands." },
        ],
      };

    case "qatar-world-cup-2022-legacy-doha":
      return {
        title: "Qatar World Cup 2022 Legacy in Doha: What's Still Worth Visiting Today",
        description: "The 2022 FIFA World Cup left Doha with a Metro system, stadium precincts and a hotel stock built for the tournament — here's what's genuinely still worth a visit years later.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/33ab269d71c75dc60c8482417126329f2d4181f4b2aaa371b2680d9aca8819d1.png",
        fastFacts: [
          { icon: "Train", label: "Biggest legacy", value: "The Doha Metro network, built out rapidly ahead of the tournament and still the city's main transit backbone" },
          { icon: "Landmark", label: "Stadiums", value: "Several venues, including Lusail Stadium and Al Bayt, remain active and offer tours" },
          { icon: "Building2", label: "Hotels", value: "A significant chunk of Doha's current hotel stock was built or expanded specifically for the tournament" },
          { icon: "Compass", label: "Worth visiting", value: "Stadium precinct tours combining the architecture with the tournament's history" },
        ],
        sections: [
          {
            title: "The Metro: The Legacy Most Visitors Actually Use Daily",
            content: "The **Doha Metro**, built out at an unusually rapid pace specifically to be ready ahead of the 2022 tournament, remains the single most-used piece of World Cup infrastructure for any visitor today — clean, modern and covering the airport, West Bay, and the areas near Souq Waqif and Education City, at a fraction of taxi cost. It's easy to take this kind of transit infrastructure for granted, but Doha built essentially an entire metro system within a relatively tight construction window, a scale of project that in most cities takes considerably longer.\n\nMost visitors interact with this legacy without necessarily realizing it's a World Cup-era build, simply as the fastest way to get between the airport and West Bay.",
          },
          {
            title: "The Stadiums: Still Active, Still Visitable",
            content: "Several of the tournament's stadiums remain active venues rather than one-off relics — **Lusail Stadium**, the venue for the 2022 final, and **Al Bayt Stadium**, with its distinctive tent-inspired design referencing traditional Bedouin architecture, both continue hosting events and offer guided tours covering the construction story and the tournament's atmosphere. These tours tend to combine the stadium visit with wider context about Qatar's infrastructure push around the tournament, rather than being a purely architectural walkthrough.\n\nThe precincts around several stadiums have also been developed into broader mixed-use areas since the tournament, giving them a life beyond match days.",
            tourCard: { slug: "doha-world-cup-stadium-souq-waqif-villaggio", title: "Doha: World Cup Stadium, Souq Waqif & Villaggio Gondola Ride", description: "A guided loop covering a World Cup stadium alongside the souq and Villaggio's gondola ride.", price: "From $155", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/33ab269d71c75dc60c8482417126329f2d4181f4b2aaa371b2680d9aca8819d1.png" },
          },
          {
            title: "Hotels and the Wider Infrastructure Push",
            content: "A significant portion of Doha's current **hotel stock**, particularly in West Bay, was built or substantially expanded in the years leading up to the tournament, part of a broader national infrastructure push that also included road networks, the new international airport terminal expansion, and public space developments like sections of the Corniche. This is part of why Doha's modern districts feel so uniformly recent — much of what defines the current skyline and visitor infrastructure dates from this same concentrated building period.\n\nFor visitors specifically interested in the tournament's legacy rather than just using the infrastructure incidentally, a guided tour pairing a stadium visit with the city's other World Cup-era builds gives the fullest picture.",
          },
        ],
        faqs: [
          { q: "What World Cup infrastructure can you still visit in Doha?", a: "The Doha Metro (used daily by most visitors), several active stadiums including Lusail Stadium and Al Bayt Stadium, and much of West Bay's hotel stock, all built or expanded for the 2022 tournament." },
          { q: "Can you tour the World Cup stadiums?", a: "Yes — several, including Lusail Stadium and Al Bayt Stadium, offer guided tours covering the construction story and tournament history, and remain active venues for other events." },
          { q: "Is the Doha Metro part of the World Cup legacy?", a: "Yes — it was built out at an unusually rapid pace specifically to be ready ahead of the 2022 tournament and remains the city's main transit backbone today." },
          { q: "What makes Al Bayt Stadium architecturally distinctive?", a: "Its design references traditional Bedouin tent architecture, making it one of the more visually distinctive World Cup venues rather than a generic stadium bowl." },
        ],
      };

    case "doha-7-day-itinerary":
      return {
        title: "The Perfect 7-Day Doha Itinerary (2026): A Full Week Done Right",
        description: "A week in Doha gives enough room for the cultural core, multiple desert days, the coast, and a genuinely relaxed pace — here's how to structure the full seven days.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/718e806450bd26850f5a9c37738fa17ad0fbb89e9838a69e71534021432e5666.jpeg",
        sections: [
          {
            title: "Days 1-3: The Core Itinerary",
            content: "Follow the 3-day itinerary as your foundation: day one covers the Museum of Islamic Art, Souq Waqif and a Corniche sunset; day two is the desert safari to Khor Al Adaid; day three is The Pearl-Qatar and Katara Cultural Village. This front-loads Doha's headline sights and gives you three full days of momentum before the week's pace slows down.",
          },
          {
            title: "Days 4-5: Al Zubarah, the West Coast and Zekreet",
            content: "Spend day four on a trip to **Al Zubarah Fort**, a UNESCO World Heritage site and one of the best-preserved examples of an 18th/19th-century Gulf pearling and trading town, reached via a drive along the coast often combined with a stop at Purple Island or Al Khor. Day five heads to Qatar's **west coast**, including **Zekreet**'s dramatic eroded rock formations and the nearby **Film City**, a purpose-built, now-abandoned movie set standing in the open desert — both deliver a genuinely different landscape from the dunes closer to Doha.",
            tourCard: { slug: "from-doha-al-zubarah-fort-tour-via-al-khor", title: "From Doha: Al Zubarah Fort Tour via Al Khor & Purple Island", description: "A full day reaching the UNESCO-listed fort via the coastal route.", price: "From $50", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cf0a6f0d5079ce7b10e2916a453fa4b09c588e3d97d9f8f92428f3a30fb20adf.png" },
          },
          {
            title: "Day 6: A Full-Day Desert Safari with an Overnight-Style Beach Camp",
            content: "Dedicate day six to a longer **full-day desert safari combining dune bashing with a beach camp**, including a BBQ lunch or dinner by the water's edge — a more relaxed, extended version of the day-two desert trip, useful once you've already covered the core Inland Sea experience and want a slower-paced repeat with a different finish.",
            tourCard: { slug: "dohafull-day-desert-safari-beach-camp-bbq-lunch", title: "Doha: Full-Day Desert Safari & Beach Camp BBQ Lunch or Dinner", description: "An extended desert day finishing at a beach camp with a BBQ meal.", price: "From $442", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/718e806450bd26850f5a9c37738fa17ad0fbb89e9838a69e71534021432e5666.jpeg" },
          },
          {
            title: "Day 7: A Slow Final Day — Villaggio, Souq Waqif Encore and Departure Prep",
            content: "Close the week gently: a morning at **Villaggio Mall** for the gondola ride and any last shopping, then a final evening back at **Souq Waqif** for dinner, since by day seven it's become familiar territory worth one more relaxed visit rather than a new destination to figure out. This kind of bookend — opening the week with the big sights, closing it with a comfortable repeat — makes a full week feel complete rather than rushed at either end.",
            tourCard: { slug: "doha-city-tour-with-villaggio-mall-gondola-ride", title: "Doha: City Tour with Villaggio Mall Gondola Ride", description: "An easy final-day stop combining the gondola ride with a light city loop.", price: "From $168", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/a8cf64db8dbc75e1891d1bd36f9754618618136ff082f43d201be060f46f5b47.png" },
          },
        ],
        faqs: [
          { q: "Is a week too long for Doha?", a: "Not if you add Al Zubarah Fort, the west coast's Zekreet rock formations and a second, more relaxed desert day to the core 3-day itinerary — a week lets you see Qatar beyond the city itself without rushing." },
          { q: "What's worth adding on day 4 or 5 of a Doha trip?", a: "Al Zubarah Fort (UNESCO-listed) and the west coast's Zekreet rock formations and Film City are the two best additions once you've covered Doha's core sights in the first three days." },
          { q: "Should I repeat the desert safari on a 7-day trip?", a: "A longer, beach-camp-style desert day later in the week is a reasonable repeat, since it's a different, more relaxed format than the dune-bashing-focused Inland Sea day earlier in the trip." },
        ],
      };

    case "doha-with-kids-guide":
      return {
        title: "Doha with Kids Guide 2026: What Actually Works for Families",
        description: "From Villaggio's gondola rides and indoor ice rink to a gentler desert safari with camel rides, here's what Doha offers families and what to plan around.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/40ee709538b8fc81ca1522bfbbd4065d99e56b1dea5a990ecb9162625c39622e.jpeg",
        fastFacts: [
          { icon: "Snowflake", label: "Heat planning", value: "Build in air-conditioned stops — malls, MIA — between outdoor activities, especially outside winter" },
          { icon: "Car", label: "Desert safari for kids", value: "Ask operators about a gentler dune-bashing pace; private family-focused packages exist" },
          { icon: "ShoppingBag", label: "Indoor fun", value: "Villaggio Mall's gondola rides and ice rink are genuine kid-pleasers, not just shopping" },
          { icon: "Compass", label: "Easy wins", value: "Souq Waqif's falcon souq and a short dhow cruise both land well with most ages" },
        ],
        sections: [
          {
            title: "Planning Around the Heat Is the Real Family Strategy",
            content: "The single biggest factor in a successful Doha family trip isn't finding kid-friendly activities — there are plenty — it's **sequencing outdoor and indoor time around the heat**, especially outside the winter months. A practical rhythm: an outdoor morning activity before the heat peaks, an air-conditioned midday stop (a mall, the Museum of Islamic Art, an indoor attraction), then outdoor time again in the cooler evening. Kids dehydrate and overheat faster than adults, so this planning matters more here than in a milder-climate city.\n\nWinter (November-March) removes most of this constraint, making it genuinely the easier season for a family trip if your travel dates are flexible.",
          },
          {
            title: "A Gentler Desert Safari for Families",
            content: "A desert safari with dune bashing can be a highlight for kids old enough to enjoy the motion, but it's worth specifically asking operators about a **gentler driving pace** before booking, since intensity varies noticeably between vehicles and drivers, and standard dune bashing isn't designed with young children in mind. A **private family-focused 4x4 desert safari**, often including camel rides and a more relaxed overall pace, is the safer choice over a shared group tour built around a faster, rougher dune-bashing style.\n\nCamel rides and sandboarding stops, common add-ons, tend to land well with a wider age range than dune bashing alone.",
            tourCard: { slug: "doha-private-family-4x4-desert-safari-to-the", title: "Doha: Private Family 4x4 Desert Safari to the Inland Sea", description: "A desert safari specifically paced and packaged for families, private rather than shared.", price: "From $208", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2173674048252174633a7b079cfa255ab776dd2104c5461873a2a802460597ef.jpg" },
          },
          {
            title: "Indoor and Easy Wins Around the City",
            content: "**Villaggio Mall**'s indoor gondola canal and ice rink are genuine attractions in their own right for kids, not just shopping-trip add-ons, and work as a reliable midday heat-relief stop that doesn't feel like a consolation prize. **Souq Waqif**'s falcon souq, with live falcons visible in shop windows, is a consistently popular stop across a wide age range, and a short **dhow cruise** at sunset — calm water, a manageable duration, a clear visual payoff with the lit-up skyline — tends to work better for younger kids than a longer boat trip.\n\nThe Museum of Islamic Art's striking building and open MIA Park grounds give older kids and teens more to engage with than the collection alone might suggest, especially combined with the park's open waterfront space to run around in afterward.",
          },
        ],
        faqs: [
          { q: "Is Doha a good destination for families with young kids?", a: "Yes, with deliberate planning around the heat — alternating outdoor mornings and evenings with air-conditioned midday stops makes the city workable for most of the year, and it's straightforwardly comfortable in winter." },
          { q: "Is dune bashing safe for children?", a: "Standard group dune bashing isn't specifically designed for young children — ask about a gentler pace, or book a private family-focused desert safari package instead of a faster shared group tour." },
          { q: "What indoor activities work well for kids in Doha?", a: "Villaggio Mall's gondola rides and ice rink, and the air-conditioned Museum of Islamic Art, both double as genuine attractions and necessary heat-relief stops." },
          { q: "Is a dhow cruise good for young kids?", a: "A short sunset cruise generally works well — calm water, manageable duration, and a clear visual payoff with the lit-up skyline, better suited to younger kids than a longer boat trip." },
        ],
      };

    case "doha-budget-travel-guide":
      return {
        title: "Doha Budget Travel Guide 2026: Keeping Costs Down in a Genuinely Expensive City",
        description: "Doha isn't a cheap destination, but the Metro, free sights and a budget desert safari option all help — here's how to actually keep costs reasonable.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ecaf6343c8b14f45ccc01475cfa91710fd7fcd15dca19bc95414b631871a03c.png",
        fastFacts: [
          { icon: "Train", label: "Biggest saving", value: "The Doha Metro over taxis — a fraction of the cost for most tourist-area routes" },
          { icon: "Landmark", label: "Free sights", value: "The Museum of Islamic Art's exterior and MIA Park, the Corniche, and walking Souq Waqif are all free" },
          { icon: "Car", label: "Budget desert safari", value: "Entry-level dune-bashing trips exist at a fraction of the cost of full-day or overnight packages" },
          { icon: "DollarSign", label: "Watch for", value: "Hotel rates spike noticeably in winter's peak season — shoulder months save meaningfully" },
        ],
        sections: [
          {
            title: "Transit: The Metro Is the Single Biggest Lever",
            content: "The **Doha Metro** covers the airport, West Bay and the areas near Souq Waqif at a fraction of what the equivalent taxi rides cost, and it's genuinely the single biggest lever for keeping a Doha trip's daily costs down, especially given how spread out the city's districts are. Reserve taxis or ride-hailing apps for routes the Metro doesn't reach directly rather than defaulting to them for every trip.\n\nMany of the city's free sights — walking the Corniche, browsing Souq Waqif's lanes without buying, admiring MIA's exterior and MIA Park without going inside — add up to a genuinely full day of sightseeing without spending beyond transit and food.",
          },
          {
            title: "A Budget Desert Safari Still Covers the Core Experience",
            content: "Desert safari pricing varies enormously depending on extras — overnight camps, private vehicles, beach BBQ dinners all add significant cost — but an **entry-level shared group tour with dune bashing** covers the core experience (the drive out, the dune bashing itself, a stop at the Inland Sea) at a fraction of the premium package price. For budget travelers, this stripped-down version delivers the same headline experience most visitors are actually after.\n\nSkip the add-ons (camel rides, sandboarding, overnight camps) on a first visit if budget is the priority — they're genuinely optional extras rather than essential parts of the experience.",
            tourCard: { slug: "doha-budget-friendly-desert-safari-with-dune", title: "Doha: Budget-Friendly Desert Safari with Dune Bashing", description: "The core desert safari experience without the premium add-ons.", price: "From $19", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ecaf6343c8b14f45ccc01475cfa91710fd7fcd15dca19bc95414b631871a03c.png" },
          },
          {
            title: "Timing Your Trip for Lower Hotel Rates",
            content: "Doha's **winter peak season (roughly November-March)** carries noticeably higher hotel rates alongside its comfortable weather, while the **shoulder months (April-May, October)** run warmer but offer meaningfully lower rates for travelers willing to manage the heat with the early-morning-or-evening approach outdoor activities need in those months. Summer itself (June-September) is cheapest of all for hotels, but the genuine heat risk outdoors makes it a harder budget tradeoff to recommend outright.\n\nCards are widely accepted everywhere, including most souk stalls, removing the usual currency-exchange fee concern that affects budget travel in some other destinations.",
          },
        ],
        faqs: [
          { q: "Is Doha an expensive city to visit?", a: "Yes, generally, especially hotels in peak winter season — but the Metro, free sights like the Corniche and MIA's exterior, and a budget desert safari option all help keep daily costs reasonable." },
          { q: "What is the cheapest way to get around Doha?", a: "The Doha Metro, by a wide margin, for any route it covers — it's a fraction of the equivalent taxi cost for trips to the airport, West Bay and the areas near Souq Waqif." },
          { q: "Is there a budget desert safari option in Doha?", a: "Yes — entry-level shared group tours cover the core dune-bashing and Inland Sea experience without the premium add-ons like overnight camps or private vehicles." },
          { q: "When are Doha hotel rates lowest?", a: "Summer (June-September) is cheapest, though the genuine heat risk outdoors is a real tradeoff. Shoulder months (April-May, October) offer a reasonable middle ground." },
        ],
      };

    case "doha-luxury-travel-guide":
      return {
        title: "Doha Luxury Travel Guide 2026: Private Tours, The Pearl and Where to Spend",
        description: "Doha has a genuinely developed luxury travel layer — private desert camps, Pearl-Qatar marina dining, premium city tours — here's where it's actually worth spending more.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0e8d684fcbd3565a01574d9fea12f9e7648f0d0fb20e5f98525c19a3b3c49c8c.jpeg",
        fastFacts: [
          { icon: "Compass", label: "Private desert experience", value: "A private 4x4 safari with camel rides and falconry adds genuine exclusivity over shared group tours" },
          { icon: "Building2", label: "Marina dining", value: "The Pearl-Qatar's Porto Arabia offers Doha's most upscale waterfront restaurant scene" },
          { icon: "Car", label: "Premium city touring", value: "A private city tour covering MIA, Katara, the Pearl and Gewan Island in one curated loop" },
          { icon: "Building", label: "Where to stay", value: "West Bay's international five-star hotel stock, much of it built for the 2022 World Cup" },
        ],
        sections: [
          {
            title: "A Private Desert Experience, Not a Shared Group Tour",
            content: "The single clearest upgrade over a standard desert safari is swapping a **shared group tour for a private 4x4 experience**, typically including falconry demonstrations, camel rides and a more relaxed, less crowded version of the dune-bashing-to-Inland-Sea route, often with a private guide able to adjust pacing and stops to your group specifically. For travelers wanting the desert experience without the shared-vehicle, fixed-schedule feel of a budget tour, this is where the extra spend genuinely changes the experience rather than just the price tag.\n\nA private desert camp dinner, arranged as part of the same booking, extends the day into an evening with Qatari food and entertainment in a setting a group tour can't replicate.",
            tourCard: { slug: "from-doha-private-desert-safari-with-camel-ride", title: "From Doha: Private Desert Safari with Camel Ride & Falconry", description: "A private desert day built around falconry and camel rides, a genuine step up from shared tours.", price: "From $98", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/40ee709538b8fc81ca1522bfbbd4065d99e56b1dea5a990ecb9162625c39622e.jpeg" },
          },
          {
            title: "The Pearl-Qatar and a Curated City Loop",
            content: "**The Pearl-Qatar**'s Porto Arabia marina is Doha's clearest upscale dining and strolling district, with waterfront restaurants and a Mediterranean-influenced atmosphere that contrasts with the souq's more traditional register, and pairing it with **Katara Cultural Village** and **Gewan Island** in a single curated private tour covers the city's most design-forward districts in one well-sequenced day rather than piecing them together independently.\n\nA private guide for this kind of loop generally adds context on the architecture and development history of each district that a self-guided visit misses, particularly useful given how recently much of this has been built.",
            tourCard: { slug: "doha-secrets-luxury-souq-alleys-katara-gewan", title: "Doha Secrets & Luxury: Souq Alleys, Katara & Gewan Island", description: "A curated private loop through Doha's most design-forward districts.", price: "From $260", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0e8d684fcbd3565a01574d9fea12f9e7648f0d0fb20e5f98525c19a3b3c49c8c.jpeg" },
          },
          {
            title: "Where to Stay and How to Get Around",
            content: "**West Bay**'s international five-star hotel stock, much of it built or expanded ahead of the 2022 World Cup, remains Doha's clearest luxury accommodation district, with skyline and bay views as a built-in amenity for many properties. A private car or chauffeur service, rather than the Metro or standard taxis, is the natural upgrade for getting between West Bay, The Pearl and Katara on a luxury-focused itinerary, particularly given Doha's summer heat making any wait for transport genuinely uncomfortable outside winter.\n\nBooking private, guided versions of the city's headline experiences — MIA, Souq Waqif, a dhow cruise — generally adds real value here specifically because of the depth of historical and architectural context a private guide can go into, beyond what a shared group tour's pace allows.",
          },
        ],
        faqs: [
          { q: "What's the best luxury upgrade for a Doha desert safari?", a: "A private 4x4 experience with falconry and camel rides, rather than a shared group dune-bashing tour — it adds genuine exclusivity and flexibility, not just a higher price tag." },
          { q: "Where is Doha's most upscale dining district?", a: "The Pearl-Qatar's Porto Arabia marina, with its Mediterranean-influenced waterfront restaurant scene, is the clearest upscale dining concentration in the city." },
          { q: "Where should luxury travelers stay in Doha?", a: "West Bay's international five-star hotel stock, much of it built or expanded for the 2022 World Cup, remains the city's clearest luxury accommodation district." },
          { q: "Is a private city tour worth it over a shared one in Doha?", a: "Often yes for travelers prioritizing pace and depth — a private guide can adjust the route and go deeper into the architecture and history of districts like The Pearl and Katara than a shared tour's fixed schedule allows." },
        ],
      };

    case "doha-beaches-guide":
      return {
        title: "Doha Beaches Guide 2026: Katara Beach, The Pearl and What's Actually Swimmable",
        description: "Doha isn't primarily a beach destination, but Katara's public beach and a handful of other spots give genuine water access — here's what's actually worth your time.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4dd224a9dcbc2ef5c6a8e8226de462ceca1b1b2de037bf15df5955eee7395cb6.jpg",
        fastFacts: [
          { icon: "Waves", label: "Most accessible public beach", value: "Katara Cultural Village's beach, a developed urban beach rather than a remote natural stretch" },
          { icon: "Compass", label: "Further out", value: "A proper beach day usually means a longer trip south, combined with a desert camp stop" },
          { icon: "Sun", label: "Best season", value: "Winter through spring; summer's water and air temperatures both run genuinely hot" },
          { icon: "Snowflake", label: "Dress norms", value: "More conservative than some beach destinations; swimwear is fine on dedicated beach areas but check context" },
        ],
        sections: [
          {
            title: "Doha Is Not Primarily a Beach City, and That's Worth Setting Expectations On",
            content: "Unlike some Gulf neighbors built heavily around beach tourism, **Doha's coastline is mostly developed waterfront** — the Corniche, marina districts, port infrastructure — rather than long stretches of open public beach, so visitors arriving expecting a beach-first destination should recalibrate expectations before the trip. The genuine beach experiences that do exist, Katara's public beach chief among them, are developed and urban rather than remote, and a proper open-sand, swim-focused day usually means pairing it with a trip further out of the city.",
          },
          {
            title: "Katara Beach: The Easiest Option",
            content: "**Katara Cultural Village**'s beach is the most straightforward public beach access point in central Doha, a developed stretch adjacent to the cultural village's galleries and amphitheater rather than an isolated natural coastline. It's a reasonable half-day add-on to a wider Katara visit rather than a standalone destination requiring its own dedicated trip, and facilities nearby (restaurants, shade structures) make it more comfortable than an undeveloped beach would be in Doha's climate.",
          },
          {
            title: "Beach Camps as Part of a Desert Day",
            content: "For visitors specifically wanting a fuller beach experience, several **full-day desert safari packages finish at a beach camp** by the water's edge, combining dune bashing with a BBQ lunch or dinner and swim time at a less developed stretch of coastline south of the city — a genuinely different pairing from the urban beach-and-cultural-village combination Katara offers. This works especially well as a slower, extended version of a standard desert day for visitors who've already done the core Inland Sea trip.\n\nWinter and spring are meaningfully better for any beach plan than summer, when both water and air temperatures run hot enough to limit how long swimming actually feels pleasant.",
            tourCard: { slug: "dohafull-day-desert-safari-beach-camp-bbq-lunch", title: "Doha: Full-Day Desert Safari & Beach Camp BBQ Lunch or Dinner", description: "A desert day finishing at a less developed beach stretch with a BBQ meal.", price: "From $442", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/718e806450bd26850f5a9c37738fa17ad0fbb89e9838a69e71534021432e5666.jpeg" },
          },
        ],
        faqs: [
          { q: "Is Doha a good beach destination?", a: "Not primarily — most of its coastline is developed waterfront (the Corniche, marinas) rather than long open beaches. Katara's public beach and desert-safari beach camps are the main genuine beach experiences available." },
          { q: "What is the best public beach in Doha?", a: "Katara Cultural Village's beach is the most accessible, a developed stretch adjacent to the cultural village's galleries, reasonable as a half-day add-on." },
          { q: "Can I combine a beach visit with a desert safari?", a: "Yes — several full-day desert safari packages finish at a beach camp with a BBQ meal and swim time, a different and less developed beach experience than Katara's urban stretch." },
          { q: "What is the best season for a beach day in Doha?", a: "Winter through spring — summer's water and air temperatures both run hot enough to limit how pleasant swimming feels for an extended period." },
        ],
      };

    case "doha-dhow-cruise-guide":
      return {
        title: "Doha Dhow Cruise Guide 2026: Sunset Cruises, Dinner Options and What to Expect",
        description: "A traditional dhow cruise across Doha Bay is the city's most relaxed way to see the skyline — here's what the different cruise types actually involve.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c79071ddb93a209cbadc7f3b633f6133a15bfa3dedb17afb96a715c938e049e5.jpeg",
        fastFacts: [
          { icon: "Ship", label: "What it is", value: "A cruise on a traditional wooden dhow boat across Doha Bay" },
          { icon: "Sunset", label: "Best timing", value: "Sunset, when the West Bay skyline catches the light and then lights up itself after dark" },
          { icon: "UtensilsCrossed", label: "Dinner option", value: "Many cruises offer an optional onboard dinner alongside the sightseeing route" },
          { icon: "Clock", label: "Typical duration", value: "Roughly 1-2 hours for a standard sunset cruise" },
        ],
        sections: [
          {
            title: "What a Dhow Cruise Actually Is",
            content: "A **dhow** is a traditional wooden sailing boat historically used across the Gulf for fishing, pearling and trade, and today's Doha dhow cruises use boats built in that same style — often modernized with comfortable seating and shade canopies — for sightseeing trips across **Doha Bay**. The core route covers the Corniche's curve, the Museum of Islamic Art's island, and the **West Bay skyline** from the water, a genuinely different vantage point from any shore-based view in the city.\n\nMost cruises depart from a dock along the Corniche near Souq Waqif, making them an easy add-on to a souq or Corniche visit on the same outing.",
          },
          {
            title: "Sunset Timing and the Optional Dinner",
            content: "**Sunset is the standard and strongest timing** for a Doha dhow cruise — the glass towers of West Bay catch the fading light directly from the water, then the skyline's own illumination takes over shortly after dark, giving the cruise two distinct visual payoffs within the same trip. Many operators offer an **optional dinner** served on deck, turning the sightseeing cruise into a full evening meal with the same skyline backdrop, worth booking specifically if the meal matters to your evening plans rather than just the view.\n\nA standard sunset cruise runs roughly **1-2 hours**, long enough to cover the bay's main sightlines without feeling padded.",
            tourCard: { slug: "doha-traditional-dhow-sunset-cruise-with-optional", title: "Doha: Traditional Dhow Sunset Cruise with Optional Dinner", description: "A standard sunset cruise with the choice to add dinner on deck.", price: "From $24", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c79071ddb93a209cbadc7f3b633f6133a15bfa3dedb17afb96a715c938e049e5.jpeg" },
          },
          {
            title: "Who a Dhow Cruise Works Best For",
            content: "The slow, calm pace of a dhow cruise makes it a reliably good fit across a wide range of travelers — couples, families with younger kids who'd struggle with a faster jet ski tour, and anyone wanting a low-effort, high-payoff evening activity after a more active day (a desert safari, a souq walk) earlier on. It's less suited to travelers specifically wanting an active water experience, where a jet ski tour or kayaking at The Pearl would be the better fit instead.\n\nBooking slightly ahead for sunset-specific departure times is worth doing in peak winter season, when demand for the exact sunset slot runs highest.",
          },
        ],
        faqs: [
          { q: "What is a dhow cruise in Doha?", a: "A sightseeing cruise on a traditional wooden dhow boat across Doha Bay, covering the Corniche, the Museum of Islamic Art's island and the West Bay skyline from the water." },
          { q: "When is the best time for a Doha dhow cruise?", a: "Sunset — the skyline catches the fading light from the water, then lights up itself shortly after dark, giving two distinct visual payoffs in one cruise." },
          { q: "Can you have dinner on a dhow cruise?", a: "Many operators offer an optional onboard dinner alongside the standard sightseeing route, turning the cruise into a full evening meal with the same skyline backdrop." },
          { q: "How long does a dhow cruise take?", a: "A standard sunset cruise runs roughly 1-2 hours, enough to cover the bay's main sightlines without feeling padded." },
        ],
      };

    case "al-zubarah-fort-day-trip":
      return {
        title: "Al Zubarah Fort Day Trip Guide 2026: Qatar's UNESCO Site and How to Get There",
        description: "Al Zubarah is Qatar's only UNESCO World Heritage site, a remarkably preserved 18th/19th-century pearling town — here's how to actually plan the trip from Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cf0a6f0d5079ce7b10e2916a453fa4b09c588e3d97d9f8f92428f3a30fb20adf.png",
        fastFacts: [
          { icon: "Landmark", label: "Status", value: "Qatar's only UNESCO World Heritage Site, inscribed for its exceptional preservation" },
          { icon: "Clock", label: "Historical period", value: "An 18th/19th-century Gulf pearling and trading town, largely abandoned by the early 20th century" },
          { icon: "MapPin", label: "Distance from Doha", value: "Roughly 100 km northwest, typically a half-day to full-day round trip" },
          { icon: "Compass", label: "Often combined with", value: "Al Khor and Purple Island on the same route out" },
        ],
        sections: [
          {
            title: "What Al Zubarah Actually Is and Why It's UNESCO-Listed",
            content: "**Al Zubarah** was a major Gulf pearling and trading town through the 18th and 19th centuries, and its UNESCO World Heritage inscription specifically recognizes the exceptional preservation of its archaeological remains — a largely intact layout of a fortified coastal Gulf town, including its original town walls, a harbor, and surrounding residential quarters, abandoned and left undisturbed since the early 20th century rather than built over by later development the way most historic Gulf towns were. This is genuinely rare: comparable towns elsewhere in the Gulf were absorbed into modern cities, while Al Zubarah survived specifically by being left alone.\n\nThe nearby **Al Zubarah Fort**, a restored early-20th-century fort (built after the original town's decline, used historically as a coast guard post), now houses a small museum and visitor center explaining the site's history and the archaeological work still ongoing there.",
          },
          {
            title: "Getting There and What to Combine It With",
            content: "Al Zubarah sits roughly **100 km northwest of Doha**, making it a half-day to full-day round trip depending on how much time you spend on-site and what else you combine it with. Most guided tours pair the fort with a stop at **Al Khor**, a coastal town with its own fishing harbor and mangrove scenery, and sometimes **Purple Island**, a small mangrove-fringed island reachable at low tide and notable for its own layer of ancient pottery-production history.\n\nSelf-driving is possible given Qatar's generally well-maintained road network, but a guided tour removes the navigation and gives historical context the site's relatively sparse on-site signage doesn't fully cover.",
            tourCard: { slug: "from-doha-al-zubarah-fort-tour-via-al-khor", title: "From Doha: Al Zubarah Fort Tour via Al Khor & Purple Island", description: "A full day combining the UNESCO fort with Al Khor and Purple Island along the coastal route.", price: "From $50", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/cf0a6f0d5079ce7b10e2916a453fa4b09c588e3d97d9f8f92428f3a30fb20adf.png" },
          },
          {
            title: "Who This Trip Is Actually For",
            content: "Al Zubarah rewards travelers genuinely interested in history and archaeology more than casual sightseers — there's no dramatic standing architecture the way Doha's modern landmarks offer, and much of the site's significance lies in its layout and preservation rather than visually striking structures. For that specific audience, it's one of the most genuinely unique day trips available from Doha, offering something none of the city's other attractions can.\n\nIf history isn't the main draw, the combined Al Khor and Purple Island stops on the same tour route still deliver worthwhile coastal scenery even without a deep interest in the fort itself.",
          },
        ],
        faqs: [
          { q: "What is Al Zubarah Fort known for?", a: "It's part of Qatar's only UNESCO World Heritage Site, recognizing the exceptional preservation of an 18th/19th-century Gulf pearling and trading town abandoned since the early 20th century." },
          { q: "How far is Al Zubarah from Doha?", a: "Roughly 100 km northwest, making it a half-day to full-day round trip depending on time spent on-site and what else is combined with it." },
          { q: "What else can I see on the way to Al Zubarah?", a: "Most tours combine it with Al Khor, a coastal town with its own fishing harbor, and sometimes Purple Island, a mangrove-fringed island reachable at low tide." },
          { q: "Is Al Zubarah worth visiting if I'm not into history?", a: "It's most rewarding for travelers genuinely interested in archaeology and history — the appeal is in the site's preservation and layout rather than dramatic standing structures." },
        ],
      };

    case "doha-nightlife-guide":
      return {
        title: "Doha Nightlife Guide 2026: What's Actually Available in a Conservative City",
        description: "Doha's nightlife is real but concentrated almost entirely in licensed hotel venues — here's what's genuinely available and what the local rules mean for visitors.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/36d45f54b7e2dd71e2a6ccdae226c965958494e982fa81a36bc584b028c1f864.jpg",
        fastFacts: [
          { icon: "AlertTriangle", label: "Key rule", value: "Alcohol is only available in licensed hotel bars, restaurants and specific venues — not sold in regular shops" },
          { icon: "Building2", label: "Where it happens", value: "West Bay and Pearl-Qatar hotel rooftop bars and lounges are the main nightlife concentration" },
          { icon: "Moon", label: "Evening alternative", value: "Souq Waqif's restaurant terraces and a sunset dhow cruise are the strongest non-bar evening options" },
          { icon: "Shirt", label: "Dress and conduct", value: "More conservative norms than many destinations; public displays of affection and intoxication are best avoided" },
        ],
        sections: [
          {
            title: "The Core Rule: Alcohol Is Hotel-Venue-Only",
            content: "Qatar is a conservative country where **alcohol sales are restricted to licensed venues** — primarily international hotel bars, restaurants and a handful of specific standalone venues — rather than being available in regular shops, supermarkets or most standalone restaurants. This isn't a minor technicality; it's the single rule that shapes where Doha's nightlife actually happens, concentrating it almost entirely into hotel properties rather than a standalone bar district or nightlife strip the way many cities have.\n\nVisitors used to casual street-level bar culture elsewhere should recalibrate expectations: a 'night out' in Doha generally means a specific hotel's rooftop bar or lounge, booked or walked into directly, rather than wandering between venues.",
          },
          {
            title: "Where the Real Nightlife Concentration Is",
            content: "**West Bay**'s international five-star hotels house most of Doha's rooftop bars and lounges, many with skyline or bay views as part of the draw, and **The Pearl-Qatar**'s Porto Arabia marina adds a handful of waterfront restaurant-bars with a more relaxed, less hotel-lobby feel. These venues generally welcome non-hotel-guests, so staying elsewhere doesn't lock you out, but checking a specific venue's access policy (some skew private-event or members-focused on given nights) before heading over avoids a wasted trip.\n\nDress codes at these venues tend to be smart-casual at minimum, stricter than Doha's daytime norms.",
          },
          {
            title: "The Stronger Non-Bar Evening Options",
            content: "For an evening that doesn't center on alcohol at all, **Souq Waqif**'s restaurant terraces genuinely come alive after dark with a lively, family-friendly atmosphere that functions as Doha's closest equivalent to a nightlife district, just built around food and shisha cafés rather than bars. A **sunset dhow cruise** is the other strong evening option, delivering a clear visual and experiential payoff (the lit-up skyline from the water) without needing a licensed venue at all.\n\nGeneral public conduct norms are more conservative than many destinations — public intoxication and public displays of affection are best avoided regardless of venue, and this matters more in Doha than in many other nightlife-friendly cities.",
            tourCard: { slug: "doha-traditional-dhow-sunset-cruise-with-optional", title: "Doha: Traditional Dhow Sunset Cruise with Optional Dinner", description: "A strong non-bar evening option with the lit-up skyline as the payoff.", price: "From $24", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c79071ddb93a209cbadc7f3b633f6133a15bfa3dedb17afb96a715c938e049e5.jpeg" },
          },
        ],
        faqs: [
          { q: "Can you drink alcohol in Doha?", a: "Only in licensed venues — primarily international hotel bars, restaurants and a few specific standalone venues. It isn't sold in regular shops or most standalone restaurants." },
          { q: "Where is Doha's nightlife concentrated?", a: "West Bay's hotel rooftop bars and lounges, and The Pearl-Qatar's Porto Arabia marina restaurant-bars, are the two main concentrations." },
          { q: "What can I do in the evening if I don't want a bar scene?", a: "Souq Waqif's restaurant terraces, lively and family-friendly after dark, and a sunset dhow cruise are both strong non-bar evening options." },
          { q: "Are there dress codes at Doha's hotel bars?", a: "Generally smart-casual at minimum, stricter than the city's daytime dress norms." },
        ],
      };

    case "zekreet-film-city-guide":
      return {
        title: "Zekreet & Film City Guide 2026: Qatar's Desert Rock Formations and Abandoned Movie Set",
        description: "Zekreet's eroded limestone formations and a genuinely abandoned purpose-built movie set make Qatar's west coast one of its strangest, most photogenic day trips.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2f577e335f7e25ee5db7f297ffdcf32c188220e96846340996bf9a6bd7d26d3f.jpeg",
        fastFacts: [
          { icon: "Mountain", label: "Zekreet landscape", value: "Eroded limestone rock formations rising from flat desert, including the mushroom-shaped Zekreet rock" },
          { icon: "Film", label: "Film City", value: "A purpose-built, now-abandoned movie set standing alone in the open desert" },
          { icon: "MapPin", label: "Location", value: "Qatar's west coast, roughly an hour-plus drive from Doha" },
          { icon: "Camera", label: "Best for", value: "Photography — both sites are among the most visually distinctive stops outside the city" },
        ],
        sections: [
          {
            title: "Zekreet's Rock Formations: A Landscape Unlike Anywhere Else in Qatar",
            content: "The **Zekreet peninsula** on Qatar's west coast holds a cluster of **eroded limestone rock formations**, shaped over millennia by wind and water into dramatic, often mushroom-like or pedestal shapes rising abruptly from otherwise flat desert — a landscape genuinely unlike the dune fields most visitors associate with Qatar's desert. The area also hosts rotating large-scale outdoor art installations as part of Qatar Museums' broader public art program, adding a contemporary layer on top of the natural geology.\n\nThe formations are scattered enough that a guided visit, rather than a self-navigated stop, helps make sure you actually find the most striking examples rather than missing them in the open terrain.",
          },
          {
            title: "Film City: An Abandoned Movie Set, Genuinely Standing Alone in the Desert",
            content: "**Film City (also known as Shahaniya Village or the Qatar Film City)** is a purpose-built set resembling a traditional Arabian village, constructed for film and television production use and now largely abandoned, standing isolated in the open desert with no surrounding development. Walking through its empty buildings and recognizing it as a constructed set rather than a genuine historic village gives it a specific, slightly eerie atmosphere that's become a popular stop for photographers and anyone drawn to abandoned-places curiosity.\n\nIt sits near Shahaniya, making a combined Film-City-and-village stop a natural single addition to a west-coast day trip.",
            tourCard: { slug: "film-city-and-shahaniya-village-tour", title: "Film City and Shahaniya Village Tour", description: "A guided visit to the abandoned movie set and the nearby village.", price: "From $272", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/abb596632cacaf56fbca86fe31cb2db193b373a53fe196e6f579e1fc83fa4f16.jpg" },
          },
          {
            title: "Planning the Trip from Doha",
            content: "Zekreet and Film City sit on Qatar's **west coast**, a drive of a little over an hour from Doha, and most tours combine both sites along with the drive's own scenery into a single half-day or full-day west-coast adventure. Morning departures work best for photography, since the low-angle light flatters both the rock formations' texture and the movie set's weathered, sun-bleached look.\n\nBring water and sun protection regardless of season — there's minimal shade at either site, and the open desert terrain offers no natural shelter from the sun at any time of year.",
            tourCard: { slug: "doha-west-coast-adventure-zekreet-rock-formations", title: "Doha: West Coast Adventure: Zekreet, Rock Formations / Serra", description: "A guided west-coast day covering Zekreet's rock formations and public art installations.", price: "From $77", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2f577e335f7e25ee5db7f297ffdcf32c188220e96846340996bf9a6bd7d26d3f.jpeg" },
          },
        ],
        faqs: [
          { q: "What are the Zekreet rock formations?", a: "Eroded limestone formations on Qatar's west coast, shaped by wind and water into dramatic, often mushroom-like shapes rising from flat desert — a landscape distinct from Qatar's dune fields." },
          { q: "What is Film City in Qatar?", a: "A purpose-built, now largely abandoned movie set resembling a traditional Arabian village, constructed for film and TV production and standing alone in the open desert near Shahaniya." },
          { q: "How far is Zekreet from Doha?", a: "A little over an hour's drive on Qatar's west coast, usually combined with Film City and other west-coast stops into a half-day or full-day trip." },
          { q: "Is there shade at Zekreet or Film City?", a: "Very little at either site — bring water and sun protection regardless of season, since the open desert terrain offers no natural shelter." },
        ],
      };

    case "doha-islamic-architecture-guide":
      return {
        title: "Doha Islamic Architecture Guide 2026: MIA, Katara Mosque and the City's Modern Mosques",
        description: "From I.M. Pei's geometric Museum of Islamic Art to Katara's golden-mosaic mosque, Doha's modern Islamic architecture is one of the city's most underrated draws.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg",
        fastFacts: [
          { icon: "Landmark", label: "Signature building", value: "The Museum of Islamic Art, designed by I.M. Pei drawing on centuries of Islamic architectural motifs" },
          { icon: "Building2", label: "Most photographed mosque", value: "Katara Mosque, known for its distinctive golden mosaic minaret" },
          { icon: "Compass", label: "What makes it distinctive", value: "Doha blends traditional Islamic motifs into thoroughly modern structures rather than literal historic reproduction" },
          { icon: "Camera", label: "Best for", value: "Architecture-focused photography across both religious and secular buildings" },
        ],
        sections: [
          {
            title: "The Museum of Islamic Art: Modern Form, Historic Reference",
            content: "The **Museum of Islamic Art**, designed by **I.M. Pei**, translates centuries of Islamic architectural motifs — geometric patterning, deliberate plays of light through a central atrium, domed and fortress-like massing drawing partly on Cairo's Ahmad ibn Tulun Mosque — into a thoroughly modern limestone structure rather than a literal historic reproduction, sitting isolated on its own island to let the building's geometry read clearly against open water. It's arguably Doha's clearest statement of what contemporary Islamic-influenced architecture looks like when designed by a world-class modernist architect rather than built in a purely traditional style.",
          },
          {
            title: "Katara Mosque and the City's Religious Architecture",
            content: "**Katara Mosque**, within Katara Cultural Village, is one of Doha's most photographed religious buildings specifically for its **golden mosaic minaret**, a striking departure from the more muted stone and plaster finishes typical of mosque architecture across the wider Gulf region, and it functions as both an active place of worship and a notable piece of contemporary design. Elsewhere in the city, mosques tend to blend traditional Islamic forms — domes, minarets, geometric tilework — with the same modern materials and construction techniques shaping Doha's secular architecture, part of why the city's religious buildings don't read as disconnected from its broader architectural identity the way historic mosques sometimes can in older cities.",
            tourCard: { slug: "doha-secrets-luxury-souq-alleys-katara-gewan", title: "Doha Secrets & Luxury: Souq Alleys, Katara & Gewan Island", description: "A guided loop through Katara, including its distinctive mosque architecture.", price: "From $260", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0e8d684fcbd3565a01574d9fea12f9e7648f0d0fb20e5f98525c19a3b3c49c8c.jpeg" },
          },
          {
            title: "Seeing It as a Single Architecture-Focused Day",
            content: "A dedicated architecture day works well in Doha precisely because the city's best examples — MIA, Katara Mosque, West Bay's distinctive tower silhouettes, and Souq Waqif's deliberately traditional mud-and-wood reconstruction — sit close enough together to combine without a long drive between any of them. Morning light suits MIA's limestone exterior best, while Katara's golden mosaic minaret photographs especially well in the lower, warmer light of late afternoon.\n\nA guided city tour that specifically frames stops around architecture and design, rather than a generic sightseeing loop, gets more out of this if architectural history is your main interest.",
          },
        ],
        faqs: [
          { q: "What makes the Museum of Islamic Art architecturally significant?", a: "Designed by I.M. Pei, it translates centuries of Islamic architectural motifs into a thoroughly modern limestone structure, sitting isolated on its own island, rather than a literal historic reproduction." },
          { q: "Why is Katara Mosque famous?", a: "For its distinctive golden mosaic minaret, a striking departure from the more muted stone and plaster finishes typical of mosque architecture across the wider Gulf region." },
          { q: "Can you visit Doha's mosques as a non-Muslim tourist?", a: "Many mosques welcome respectful visitors outside prayer times with modest dress, though policies vary by mosque — check current visitor access before planning a visit specifically built around interior viewing." },
          { q: "What's the best time of day to photograph Doha's Islamic architecture?", a: "Morning light suits the Museum of Islamic Art's limestone exterior best, while Katara Mosque's golden mosaic minaret photographs especially well in late-afternoon light." },
        ],
      };

    case "doha-falcon-souq-guide":
      return {
        title: "Doha Falcon Souq Guide 2026: Falconry Culture, Live Falcons and Visiting Etiquette",
        description: "Souq Waqif's falcon souq section is a genuinely active trading market for a sport deeply embedded in Qatari culture, not a tourist-only attraction — here's how to visit respectfully.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg",
        fastFacts: [
          { icon: "Bird", label: "What it is", value: "A dedicated section of Souq Waqif trading in falconry equipment and live falcons" },
          { icon: "MapPin", label: "Location", value: "Within Souq Waqif, a short walk from the market's main covered lanes" },
          { icon: "Compass", label: "Cultural context", value: "Falconry remains an actively practiced traditional sport in Qatar, not a museum-piece tradition" },
          { icon: "Camera", label: "Visitor experience", value: "Some shops offer a photo-with-a-falcon experience; shop owners are generally happy to explain the sport" },
        ],
        sections: [
          {
            title: "A Genuinely Active Market, Not a Tourist Replica",
            content: "The **falcon souq**, a dedicated section within Souq Waqif, is a real, ongoing trading market for falconry equipment and birds, reflecting falconry's deep and still-active standing across Qatar and the wider Gulf as a traditional hunting sport that genuinely continues today rather than existing only as cultural heritage. Shops here sell hoods, gloves, leashes, perches and scales alongside, in dedicated outlets, live falcons themselves, and the prices on serious falconry equipment and birds can run genuinely high, reflecting the sport's status as a prestige pursuit in local culture.\n\nThis matters for how visitors should approach it: it's worth treating as a working market with its own serious customers, not purely a photo-op curated for tourists, even though it's become a popular visitor stop in its own right.",
          },
          {
            title: "What to Expect as a Visitor",
            content: "Even without buying anything, walking through the falcon souq and seeing hooded falcons perched in shop windows is one of the more distinctive sights anywhere in Doha, and shop owners are generally welcoming to curious visitors, often happy to explain the sport's history, the care involved in training a falcon, and the significance of different falcon breeds. Some shops offer a **photo-with-a-falcon experience** for a small fee, a popular stop even for visitors with no deeper interest in falconry itself, and it's worth asking first rather than assuming photography is automatically welcome in every shop.\n\nA guided Souq Waqif tour that specifically includes the falcon souq, rather than a generic market walk, tends to add more context on the cultural significance than browsing alone.",
            tourCard: { slug: "doha-souq-waqif-traditional-food-tour-with", title: "Doha: Souq Waqif Traditional Food Tour with Skyline Views", description: "A guided souq walk that can be routed to include the falcon souq section.", price: "From $71", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg" },
          },
          {
            title: "Falconry's Place in Qatari Culture",
            content: "Falconry in Qatar and the wider Gulf traces back to a traditional Bedouin hunting practice adapted over generations into a prestige sport and cultural identity marker, and it remains genuinely practiced today, including organized falconry events and competitions, rather than surviving only as a tourist-facing cultural display. This context is part of why the falcon souq feels different from a typical souvenir market section — the birds and equipment traded here serve an active sporting culture, not primarily a tourism economy.\n\nVisiting with that context in mind — curious but respectful of a working trade — generally makes for a better interaction with shop owners than treating it as simply another photo stop.",
          },
        ],
        faqs: [
          { q: "What is the falcon souq in Doha?", a: "A dedicated section of Souq Waqif trading falconry equipment and live falcons, reflecting falconry's active, ongoing status as a traditional sport in Qatari and wider Gulf culture." },
          { q: "Can tourists visit the falcon souq?", a: "Yes — it welcomes curious visitors even without buying, and shop owners are generally happy to explain the sport. Some shops offer a paid photo-with-a-falcon experience." },
          { q: "Is falconry still practiced in Qatar today?", a: "Yes — it remains an actively practiced traditional sport with ongoing events and competitions, not a tradition that exists only as cultural heritage or tourism display." },
          { q: "Where is the falcon souq located?", a: "Within Souq Waqif, a short walk from the market's main covered shopping lanes." },
        ],
      };

    case "inland-sea-khor-al-adaid-guide":
      return {
        title: "Khor Al Adaid (The Inland Sea) Guide 2026: Qatar's UNESCO-Recognized Desert Meets Sea",
        description: "Khor Al Adaid is the single most distinctive natural landscape near Doha — where the Gulf's water reaches directly into the desert dunes. Here's how to actually get there and what to expect.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b90cf497acfec171428d65cce1d7576ced2db4c7599284ca2eb9ac9b2aebdef1.jpeg",
        fastFacts: [
          { icon: "Award", label: "Status", value: "A UNESCO-recognized natural reserve, one of the few places on Earth where a desert meets a sea with no coastline barrier" },
          { icon: "MapPin", label: "Location", value: "Qatar's southeastern coast, roughly 60-90 minutes from Doha by 4x4" },
          { icon: "Car", label: "How to get there", value: "4x4 only — dune bashing across open desert is required to reach it, no standard road access" },
          { icon: "Compass", label: "What to do there", value: "Swimming, photography, a shoreline walk, sometimes a picnic lunch with dunes rising from the water" },
        ],
        sections: [
          {
            title: "A Genuinely Rare Landscape: No Barrier Between Desert and Sea",
            content: "**Khor Al Adaid**, commonly known in English as the **Inland Sea**, is a UNESCO-recognized natural inlet where the waters of the Arabian Gulf reach directly into the heart of Qatar's southern desert, with towering sand dunes rising immediately from the water's edge and no coastline, reef or barrier of any kind separating the two — a configuration genuinely rare worldwide and the specific reason this corner of Qatar has any tourism infrastructure built around it at all. The dunes here are also among the tallest and most dramatic in the country, part of what makes the dune-bashing drive to reach the Inland Sea as significant an experience as the destination itself.\n\nThe area sits within a protected nature reserve, home to some native desert and marine wildlife, and its remoteness — no roads, no permanent settlement — is central to what makes it feel genuinely different from anywhere else near Doha.",
          },
          {
            title: "Getting There: 4x4 and Dune Bashing Required",
            content: "There is **no standard road access** to Khor Al Adaid — reaching it requires a **4x4 vehicle driven across open desert**, typically a drive of roughly 60-90 minutes south from Doha, with the dune-bashing stretch itself (steep dune crests and drops navigated by an experienced driver) forming a core part of the journey rather than a separate add-on activity. This is why visiting the Inland Sea almost always means booking an organized desert safari rather than attempting independent travel — the terrain genuinely requires a capable vehicle and an experienced driver who knows the route.\n\nMost operators combine the Inland Sea stop with other desert sights along the same route, such as the 'singing dunes' (sand formations known for producing an audible sound as wind moves across them) or a desert camp.",
            tourCard: { slug: "from-doha-singing-dunes-and-khor-al-adaid-desert", title: "From Doha: Singing Dunes and Khor Al Adaid Desert Tour", description: "A desert tour combining the singing dunes with the Inland Sea itself.", price: "From $52", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd7ec2066806fb87bcfd64c29fc5d4ec37741c1703de2b6e2b3846f9af565cf0.jpeg" },
          },
          {
            title: "What to Actually Do Once You're There",
            content: "Once at the Inland Sea, most itineraries allow time for **swimming** directly off the dunes into the Gulf's warm, calm water, photography of the striking dune-meets-sea landscape, and a shoreline walk, with some packages including a **picnic lunch** served with the dunes rising directly behind you. The water here tends to be shallower and calmer than open coastline elsewhere in Qatar, making it a relatively easy, low-effort swim stop rather than requiring strong swimming ability.\n\nTiming matters: winter and the cooler shoulder months make the full experience (dune bashing, swimming, time outdoors at the water's edge) comfortable at almost any hour, while summer visits are better scheduled for morning, late afternoon or as part of a night safari to avoid the most dangerous midday heat.",
          },
        ],
        faqs: [
          { q: "What is Khor Al Adaid (the Inland Sea)?", a: "A UNESCO-recognized natural inlet in southern Qatar where the Gulf's water reaches directly into the desert dunes with no coastline barrier — one of the few places in the world with this exact landscape configuration." },
          { q: "How do you get to the Inland Sea from Doha?", a: "Only by 4x4, driven across open desert with a dune-bashing stretch required to reach it — there's no standard road access, which is why it's almost always visited as part of an organized desert safari." },
          { q: "Can you swim at the Inland Sea?", a: "Yes — most desert safari packages include swimming time directly off the dunes into the Gulf's calm, warm water, along with photography and sometimes a picnic lunch." },
          { q: "How far is Khor Al Adaid from Doha?", a: "Roughly 60-90 minutes by 4x4, including the dune-bashing portion of the drive, which forms part of the overall experience rather than just transit time." },
        ],
      };

    case "doha-ramadan-travel-guide":
      return {
        title: "Doha Ramadan Travel Guide 2026: What Actually Changes for Visitors",
        description: "Ramadan shifts restaurant hours, public conduct norms and the city's rhythm significantly — here's exactly what to expect if your Doha trip overlaps the holy month.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7ae23113f8999cedfed3e9b535ecc017bb7491054129cd53ea2ee93a6f80964f.jpeg",
        fastFacts: [
          { icon: "Moon", label: "Key fact", value: "Ramadan dates shift each year on the Islamic lunar calendar — check the current year's dates before booking" },
          { icon: "UtensilsCrossed", label: "Daytime dining", value: "Many restaurants close or reduce hours during daylight fasting hours, reopening for iftar at sunset" },
          { icon: "Clock", label: "Business hours", value: "Many offices, shops and government services shift to shorter hours during the month" },
          { icon: "Shirt", label: "Public conduct", value: "Eating, drinking or smoking visibly in public during daylight hours is discouraged out of respect, even for non-fasting visitors" },
        ],
        sections: [
          {
            title: "Why Ramadan Timing Matters More in Qatar Than It Might Elsewhere",
            content: "**Ramadan**, the Islamic holy month of daytime fasting observed by practicing Muslims, falls on different dates each year because it follows the lunar Islamic calendar rather than the fixed Gregorian calendar — a roughly 10-11 day shift earlier each successive year, so the specific dates for any given year need checking fresh rather than assumed from a previous trip. Qatar, as a Muslim-majority country where fasting is widely observed, shifts noticeably during this month in ways that genuinely affect a visitor's day-to-day experience, more so than in destinations where the observance is less universal.",
          },
          {
            title: "Restaurant Hours and Where to Actually Eat During the Day",
            content: "**Many restaurants close or significantly reduce hours during daylight fasting hours**, reopening in the evening for **iftar**, the meal breaking the fast at sunset, which brings a noticeably livelier, more festive atmosphere to the city after dark than during the rest of the year — Souq Waqif in particular becomes busier and more celebratory in the evenings throughout Ramadan. During the day, hotel restaurants are the most reliable option for non-fasting visitors, often serving guests in designated areas away from public view, though this isn't guaranteed at every property, so checking ahead with your specific hotel is worth doing.\n\nEating, drinking or smoking visibly in public spaces during daylight fasting hours is generally discouraged out of respect, even for visitors not observing the fast themselves — this applies to places like malls' public areas and streets, not just religious sites.",
          },
          {
            title: "What Still Works Well During Ramadan, and What to Skip",
            content: "Indoor sights like the **Museum of Islamic Art** generally operate on adjusted but still reasonable hours, and evening activities — **Souq Waqif after iftar**, a **sunset dhow cruise**, Katara's evening programming — are genuinely at their best during Ramadan, arguably better than the rest of the year given the heightened evening energy. Daytime outdoor activities like a midday desert safari are worth reconsidering regardless of season, since many desert safari operators themselves also adjust their own operating schedules around the month.\n\nIf avoiding Ramadan's hour shifts and dining restrictions entirely is the priority, plan travel just before or after the month rather than attempting to work around it — but travelers specifically interested in the cultural experience of Ramadan evenings may find it adds a genuinely distinctive layer to a Doha trip.",
            tourCard: { slug: "doha-souq-waqif-traditional-food-tour-with", title: "Doha: Souq Waqif Traditional Food Tour with Skyline Views", description: "An evening souq tour, well timed to Ramadan's livelier after-iftar atmosphere.", price: "From $71", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg" },
          },
        ],
        faqs: [
          { q: "Do Ramadan dates change every year?", a: "Yes — Ramadan follows the lunar Islamic calendar, shifting roughly 10-11 days earlier each successive Gregorian year, so check the specific dates for your travel year rather than assuming from a previous trip." },
          { q: "Can tourists eat during the day in Doha during Ramadan?", a: "Hotel restaurants are the most reliable option, often serving non-fasting guests in designated areas, though this isn't guaranteed everywhere — check with your specific hotel. Eating visibly in public during daylight hours is discouraged out of respect." },
          { q: "Is Doha a good place to visit during Ramadan?", a: "Evenings are genuinely vibrant — Souq Waqif and other spots come alive after iftar — but daytime dining and business hours are more restricted, so it suits travelers specifically interested in that cultural rhythm more than those wanting an unrestricted daytime schedule." },
          { q: "Do museum and attraction hours change during Ramadan?", a: "Many adjust to shorter or shifted hours during the month — check specific opening times for attractions like the Museum of Islamic Art before visiting during Ramadan." },
        ],
      };

    case "doha-weekend-guide":
      return {
        title: "Doha Weekend Guide 2026: A Friday-Saturday Itinerary That Actually Works",
        description: "Qatar's weekend runs Friday-Saturday, not the Western Saturday-Sunday — here's how to structure a short Doha weekend around the city's real rhythm.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/202cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg",
        fastFacts: [
          { icon: "Calendar", label: "The weekend", value: "Friday-Saturday, not Saturday-Sunday — this shifts business hours and Friday mosque timing" },
          { icon: "Clock", label: "Friday mornings", value: "Many businesses open later on Fridays; Friday midday is mosque prayer time citywide" },
          { icon: "Compass", label: "Best two-day split", value: "Cultural core (MIA, souq, Corniche) on one day, a half-day desert safari on the other" },
          { icon: "Moon", label: "Evening strength", value: "Both Friday and Saturday evenings are genuinely lively across Souq Waqif and the marina districts" },
        ],
        sections: [
          {
            title: "Understanding Qatar's Friday-Saturday Weekend",
            content: "Qatar, like much of the Gulf region, runs its weekend **Friday-Saturday** rather than the Western Saturday-Sunday, which shifts both business hours and the broader rhythm of the city for anyone planning a short trip around specific days. **Friday mornings** in particular run differently from a typical weekday — many businesses open later, and **Friday midday** is the week's main mosque prayer time, which affects visiting hours at active mosques like the Katara Mosque and closes some religious sites to non-worshipping visitors during that specific window.\n\nIf your weekend trip includes a Friday, build mosque-adjacent sightseeing around the midday prayer closure rather than scheduling it directly into that window.",
          },
          {
            title: "A Two-Day Split That Actually Works",
            content: "For a short Friday-Saturday weekend, splitting the trip into a **cultural city day** (Museum of Islamic Art, Souq Waqif, the Corniche) and a **half-day desert safari** on the other day gives a genuine sense of both sides of Doha without overpacking either day. The desert safari day works well scheduled for the morning or afternoon depending on season, leaving the evening free for Souq Waqif or a sunset dhow cruise regardless of which day you choose for it.\n\nThis split also hedges against Friday's shifted business hours — if the desert safari falls on Friday, it sidesteps the midday mosque-closure consideration entirely, since it takes place outside the city.",
            tourCard: { slug: "doha-budget-friendly-desert-safari-with-dune", title: "Doha: Budget-Friendly Desert Safari with Dune Bashing", description: "A half-day desert safari that fits easily into one half of a short weekend.", price: "From $19", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ecaf6343c8b14f45ccc01475cfa91710fd7fcd15dca19bc95414b631871a03c.png" },
          },
          {
            title: "Both Evenings Are Genuinely Strong",
            content: "Unlike some cities where weekend evenings skew unevenly toward one specific night, both **Friday and Saturday evenings** in Doha are genuinely lively — Souq Waqif's restaurant terraces, West Bay's hotel bars and The Pearl-Qatar's marina restaurants all run at full energy across both nights, so there's no need to front-load your best evening plans into a single night out of caution. A sunset dhow cruise works equally well on either evening, making it a flexible addition to whichever day has more free time once the rest of the weekend is planned.",
          },
        ],
        faqs: [
          { q: "What days is the weekend in Qatar?", a: "Friday-Saturday, not the Western Saturday-Sunday. This shifts business hours, and Friday midday is the main weekly mosque prayer time citywide." },
          { q: "Does Friday affect sightseeing in Doha?", a: "Yes — many businesses open later on Friday mornings, and active mosques close to non-worshipping visitors during Friday midday prayers specifically." },
          { q: "How should I split a short Doha weekend?", a: "A cultural city day (MIA, Souq Waqif, the Corniche) paired with a half-day desert safari on the other day gives a genuine sense of both sides of the city without overpacking either." },
          { q: "Are both weekend evenings good for nightlife in Doha?", a: "Yes — Friday and Saturday evenings are both genuinely lively across Souq Waqif, West Bay's hotel bars and The Pearl-Qatar's marina restaurants." },
        ],
      };

    case "doha-airport-stopover-guide":
      return {
        title: "Doha Airport Stopover Guide 2026: Making the Most of a Qatar Airways Layover",
        description: "Hamad International Airport's hub status means many travelers pass through Doha on a layover without planning to — here's how to actually use that time well.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29076eaf0916d243832851ae706fa2fe41579dd676c7606fa1b6508cd156122a.jpg",
        fastFacts: [
          { icon: "Plane", label: "Why it happens", value: "Qatar Airways routes huge volumes of long-haul traffic through Hamad International Airport, creating frequent layovers" },
          { icon: "Clock", label: "Minimum for a city stop", value: "A layover of roughly 6+ hours (with the right visa status) makes a short city tour realistic" },
          { icon: "FileText", label: "Visa check first", value: "Confirm your nationality's visa-on-arrival status before planning to leave the airport" },
          { icon: "Compass", label: "Best short-stop sights", value: "Souq Waqif, the Corniche and the Museum of Islamic Art's exterior all work within a few hours" },
        ],
        sections: [
          {
            title: "Why So Many Travelers End Up With a Doha Layover",
            content: "**Qatar Airways** operates Hamad International Airport as a major long-haul hub, routing significant volumes of traffic between Europe, the Americas, Africa, Asia and Australia through Doha specifically because of its geographically central position relative to all of these regions — which means a meaningful share of travelers flying Qatar Airways on a long-haul route pass through Doha not as a destination choice but simply as how the routing works. For many of these travelers, a Doha stopover is their first and possibly only exposure to the city, worth planning for rather than treating purely as dead time in a terminal.",
          },
          {
            title: "Checking Whether You Can Actually Leave the Airport",
            content: "Before planning any time outside the terminal, **confirm your nationality's visa status** — most nationalities get a free visa on arrival, which covers a stopover leaving the airport without issue, but the smaller list of nationalities requiring advance booking through Discover Qatar (see our Qatar visa guide) complicates a spontaneous city stop considerably. Qatar Airways itself offers a stopover program for eligible passengers that can include hotel stays for longer layovers, worth checking when booking the flight itself rather than figuring out on arrival.\n\nA layover of roughly **6 hours or more**, accounting for immigration, transit time and getting back through security, is the realistic minimum for a worthwhile short city stop rather than a rushed dash.",
            tourCard: { slug: "doha-stopover-transit-tour-with-airport-pickup", title: "Doha: Stopover & Transit Tour with Airport Pickup & Drop-Off", description: "A guided tour built specifically around layover timing, with airport transfers handled.", price: "From $45", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29076eaf0916d243832851ae706fa2fe41579dd676c7606fa1b6508cd156122a.jpg" },
          },
          {
            title: "What Actually Fits in a Short Stopover",
            content: "Within a short window, **Souq Waqif**, the **Corniche** and the **Museum of Islamic Art**'s exterior and surrounding park give a genuine taste of the city without requiring the full day a complete sightseeing itinerary would need — a guided stopover tour with airport pickup and drop-off removes the logistics risk of timing your own return, which matters more here than on a leisurely multi-day trip where missing a single connection isn't catastrophic.\n\nFor a longer layover (12+ hours or an overnight), adding a short Corniche sunset walk or a quick dhow cruise to the souq-and-MIA combination rounds out the stop without overreaching into a full desert safari, which needs more buffer time than most layovers comfortably allow.",
          },
        ],
        faqs: [
          { q: "Can I leave Doha airport during a layover?", a: "Yes, for most nationalities with visa-on-arrival status — check your specific nationality's requirement first, since a smaller list of nationalities need advance booking through Discover Qatar instead." },
          { q: "How long of a layover do I need to see Doha?", a: "Roughly 6 hours or more, accounting for immigration, transit and return security time, is the realistic minimum for a worthwhile short city stop." },
          { q: "What can I see in a short Doha stopover?", a: "Souq Waqif, the Corniche and the Museum of Islamic Art's exterior and park all fit comfortably within a few hours, especially with a guided tour handling airport transfers." },
          { q: "Does Qatar Airways offer stopover packages?", a: "Yes — Qatar Airways runs a stopover program for eligible passengers, which can include hotel stays for longer layovers. Check it when booking your flight." },
        ],
      };

    case "best-desert-safari-tour-doha":
      return {
        title: "Which Is the Best Desert Safari Tour from Doha?",
        seoTitle: "Best Desert Safari Tour Doha 2026: 4 Real Options",
        description: "Budget dune bashing, night safari with stargazing, premium all-activities, or an ATV and quad bike combo: an honest comparison of Doha desert safari tours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ecaf6343c8b14f45ccc01475cfa91710fd7fcd15dca19bc95414b631871a03c.png",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best desert safari from Doha is a budget-friendly standard tour covering dune bashing in a 4x4, since the core format, dune bashing plus a stop at the Inland Sea, is nearly identical across the hundreds of listings on offer. With this much supply at similar prices, the real decision is daytime versus night, how many extra activities get added, and whether you want ATV or quad time as well.",
            tourCard: { slug: "doha-budget-friendly-desert-safari-with-dune", title: "Doha: Budget-Friendly Desert Safari with Dune Bashing", description: "The standard budget desert safari from Doha with 4x4 dune bashing.", price: "From $19", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ecaf6343c8b14f45ccc01475cfa91710fd7fcd15dca19bc95414b631871a03c.png" },
          },
          {
            title: "If you want stargazing over daytime heat",
            content: "A night safari swaps the midday desert heat for dune bashing after dark followed by stargazing under genuinely clear desert skies, worth it for travelers who'd rather avoid Doha's daytime temperatures and get a different kind of view instead.",
            tourCard: { slug: "doha-night-safari-with-dune-bashing-clear-sky", title: "Doha: Night Safari with Dune Bashing & Clear-Sky Stargazing", description: "A night desert safari with dune bashing and stargazing.", price: "From $26", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9eb1727443af0361ec8886f3feb625d8a63aaad8e2f142e90251760e7d462d0e.jpeg" },
          },
          {
            title: "If you want the fullest version with the Inland Sea",
            content: "A premium version adds a proper visit to Khor Al Adaid, the Inland Sea where the desert meets open water with no barrier, worth it for travelers who want the single most distinctive Qatari landscape included rather than just the dunes.",
            tourCard: { slug: "qatar-premium-desert-safari-with-inland-sea-visit", title: "Qatar: Premium Desert Safari with Inland Sea Visit", description: "A premium desert safari including a visit to the Inland Sea.", price: "From $29", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6ecdcd90b841ebc3b1b182edbff4815755746df40da43be4ebf0a25bfd0ccc16.jpeg" },
          },
          {
            title: "If you want more adrenaline added",
            content: "This version adds ATV and quad/buggy time alongside the standard dune bashing, camel ride, and sandboarding, worth it for travelers who want more active time in the dunes rather than just riding as a passenger in the 4x4.",
            tourCard: { slug: "doha-atv-quadbuggy-dune-bashing-camel-ride", title: "Doha: ATV, Quad/Buggy Dune Bashing, Camel Ride, Sandboarding", description: "A desert safari adding ATV and quad/buggy riding to the standard activities.", price: "From $19", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f3d529920b2c44756bc81246bfe41d01239cc058982c487be7d54dea5992c0cd.png" },
          },
          {
            title: "Practical Tips",
            content: "With hundreds of nearly identical listings at similar prices, confirm your operator's actual pickup time and vehicle type before booking rather than assuming; a few listings run genuinely short on time (some as little as 20 minutes of actual dune bashing) despite similar-looking titles. If you're prone to motion sickness, mention it when booking, since dune bashing is a genuinely rough, bouncing ride by design."
          }
        ],
        faqs: [
          { q: "What is the best desert safari tour from Doha?", a: "A budget-friendly standard dune bashing tour suits most visitors, since the core format is nearly identical across operators; add a night departure for stargazing or the Inland Sea for the fullest version." },
          { q: "Day or night desert safari in Doha?", a: "Night safaris avoid the daytime heat and add stargazing under clear desert skies; day safaris give better visibility for photos of the dunes themselves." },
          { q: "What's included in a standard Doha desert safari?", a: "4x4 dune bashing is the core activity, usually paired with some combination of camel riding, sandboarding, and a stop at or near the Inland Sea, depending on the specific tour." }
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "What is the best desert safari tour from Doha?", "acceptedAnswer": { "@type": "Answer", "text": "A budget-friendly standard dune bashing tour suits most visitors." } },
          { "@type": "Question", "name": "Day or night desert safari in Doha?", "acceptedAnswer": { "@type": "Answer", "text": "Night safaris avoid the heat and add stargazing; day safaris give better visibility for photos." } }
        ] },
      };

    case "best-zekreet-purple-island-tour-doha":
      return {
        title: "Which Is the Best Zekreet and Purple Island Tour from Doha?",
        seoTitle: "Best Zekreet Purple Island Tour Doha 2026",
        description: "A budget Al Zubarah Fort combo with Al Khor and Purple Island, a North Qatar highlights tour, a West Coast tour with sculptures and a museum, or a full North-West combo: an honest comparison of Zekreet and Purple Island tours from Doha.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-doha-al-zubarah-fort-tour-via-al-khor/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to see this region is a combo covering Al Zubarah Fort via Al Khor and Purple Island, since it covers Qatar's UNESCO site alongside the mangrove-fringed island at the lowest price among the real options.",
            tourCard: { slug: "from-doha-al-zubarah-fort-tour-via-al-khor", title: "From Doha: Al Zubarah Fort Tour via Al Khor & Purple Island", description: "A tour combining Al Zubarah Fort, Al Khor, and Purple Island from Doha.", price: "From $50", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-doha-al-zubarah-fort-tour-via-al-khor/img0/1600.webp" },
          },
          {
            title: "If you want more North Qatar stops",
            content: "This version is framed as North Qatar highlights, covering forts, villages, and Purple Island, worth it for travelers who want a broader sweep of the northern coastline in one day.",
            tourCard: { slug: "north-qatar-highlights-forts-villages-purple-island", title: "North Qatar Highlights: Forts, Villages & Purple Island", description: "A tour covering North Qatar's forts, villages, and Purple Island.", price: "From $59", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/north-qatar-highlights-forts-villages-purple-island/img0/1600.webp" },
          },
          {
            title: "If you want art and a museum stop",
            content: "This version covers the West Qatar route with Zekreet, sculptures, and a museum, worth it for travelers who want a cultural and art angle alongside the desert landscape.",
            tourCard: { slug: "doha-west-qatar-tour-with-zekreet-sculptures-museum", title: "Doha: West Qatar Tour with Zekreet, Sculptures & Museum", description: "A West Qatar tour covering Zekreet, sculptures, and a museum.", price: "From $156", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/doha-west-qatar-tour-with-zekreet-sculptures-museum/img0/1600.webp" },
          },
          {
            title: "If you want it all in one day",
            content: "This version is the ultimate North-West combo, running from Zubarah to Film City, worth it for travelers who want to cover virtually every major stop outside Doha in a single full day.",
            tourCard: { slug: "ultimate-north-west-combo-tour-from-zubarah-to-film-city", title: "Ultimate North-West Combo Tour: From Zubarah to Film City", description: "A full-day combo tour covering the North and West Qatar routes from Zubarah to Film City.", price: "From $390", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/ultimate-north-west-combo-tour-from-zubarah-to-film-city/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Purple Island is only reachable at low tide, so tours time the crossing around the tide schedule rather than a fixed clock time, which is worth knowing if you have a tight schedule elsewhere that day. Zekreet's limestone rock formations and the Richard Serra art installation sit scattered across open desert, so a guided tour genuinely helps you find the most striking spots rather than missing them on your own." },
        ],
        faqs: [
          { q: "What is the best Zekreet and Purple Island tour from Doha?", a: "A combo covering Al Zubarah Fort, Al Khor, and Purple Island suits most visitors at the lowest price; go for the North Qatar highlights for more stops, or the full North-West combo to cover everything in one day." },
          { q: "When can you visit Purple Island?", a: "Only at low tide, since the island is reachable by a tidal causeway, so tours time the crossing around the tide schedule rather than a fixed clock time." },
          { q: "What is at Zekreet besides the rock formations?", a: "A rotating large-scale outdoor art installation, including works by Richard Serra, as part of Qatar Museums' public art program." },
        ],
      };

    case "best-souq-waqif-tour-doha":
      return {
        title: "Which Is the Best Souq Waqif Tour in Doha?",
        seoTitle: "Best Souq Waqif Tour Doha 2026: 4 Real Options",
        description: "A standalone walking tour, a Corniche-and-Katara combo, a food tasting walk, or a sensory spice experience: an honest comparison of Souq Waqif tours in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8d75754e9ac2d6a1c6d446f0d2087cc1b4661b72a80564582d7e95f3334756cb.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Souq Waqif tour is a focused standalone walking tour of the market itself, since the restored lanes, stalls, and falcon market reward a slower, dedicated visit rather than being rushed through as one stop on a bigger city loop. With 40-plus similar listings, the real decision is whether you want the souq alone, bundled with other Doha landmarks, or built around a specific theme like food or spices.",
            tourCard: { slug: "walking-tour-discover-souq-waqif", title: "Walking Tour: Discover Souq Waqif", description: "A focused standalone walking tour of Souq Waqif.", price: "From $33", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8d75754e9ac2d6a1c6d446f0d2087cc1b4661b72a80564582d7e95f3334756cb.jpg" },
          },
          {
            title: "If you want it bundled with the Corniche and Katara",
            content: "This version pairs Souq Waqif with the Corniche waterfront and Katara Cultural Village, worth it for travelers who want broader city coverage in one booking rather than visiting the souq as a standalone stop.",
            tourCard: { slug: "doha-corniche-souq-waqif-katara-cultural-village", title: "Doha: Corniche, Souq Waqif & Katara Cultural Village Tour", description: "A combo tour covering the Corniche, Souq Waqif, and Katara Cultural Village.", price: "From $45", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/6d046fcb7507a332507fd2884c9cf16c7522bfbeee860fae32ef4660b98980a8.jpg" },
          },
          {
            title: "If food is the real reason you're going",
            content: "This version is built around tasting authentic Arabic food at stops throughout the souq, worth it for travelers who want a genuine food experience woven into the walk rather than just browsing stalls on their own.",
            tourCard: { slug: "souq-waqif-guided-tour-with-authentic-arabic-food", title: "Souq Waqif Guided Tour with Authentic Arabic Food Tasting", description: "A guided Souq Waqif tour centered on Arabic food tasting.", price: "From $104", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8e4f6b69212e5c77687b8edb4eeb79ab12fd03295ba28ce2f4795bc296ed9833.png" },
          },
          {
            title: "If you want something more unusual",
            content: "This version pairs a sensory spice walk through the souq's spice stalls with a round of Dama, a traditional Qatari board game, worth it for travelers who want a more immersive, hands-on cultural angle rather than a standard walking commentary.",
            tourCard: { slug: "doha-souq-waqif-sensory-spice-walk-dama-game", title: "Doha: Souq Waqif Sensory Spice Walk & Dama Game", description: "A Souq Waqif tour combining a sensory spice walk with the traditional Dama board game.", price: "From $117", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4c3036d983a6322bde4a3dd1c994d2d531a7fb3d2f4f21511dae99bf77b5c602.png" },
          },
          {
            title: "Practical Tips",
            content: "Souq Waqif is at its most atmospheric in the evening, when the lanes light up and the heat of the day has passed, so an evening slot is worth prioritizing over a daytime one if your tour offers a choice. The falcon market within the souq is a genuinely distinctive stop that many combo tours skip in favor of the main shopping lanes, so ask specifically if it's included."
          }
        ],
        faqs: [
          { q: "What is the best Souq Waqif tour in Doha?", a: "A focused standalone walking tour suits most visitors wanting to properly explore the market; bundle it with the Corniche and Katara for broader city coverage." },
          { q: "What time of day is best to visit Souq Waqif?", a: "Evening, when the lanes light up and the daytime heat has passed, giving the market its most atmospheric feel." },
          { q: "Does a Souq Waqif tour include the falcon market?", a: "Not always, since many combo tours focus on the main shopping lanes; check the specific itinerary if the falcon market is a priority for you." }
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "What is the best Souq Waqif tour in Doha?", "acceptedAnswer": { "@type": "Answer", "text": "A focused standalone walking tour suits most visitors." } },
          { "@type": "Question", "name": "What time of day is best to visit Souq Waqif?", "acceptedAnswer": { "@type": "Answer", "text": "Evening, when the lanes light up and the heat has passed." } }
        ] },
      };

    case "best-dhow-cruise-tour-doha":
      return {
        title: "Which Is the Best Dhow Cruise in Doha?",
        seoTitle: "Best Dhow Cruise Doha 2026: 4 Real Options",
        description: "A budget harbor cruise, a quick pickup-included version, a traditional sunset cruise, or a dhow dinner with Arabic qahwa and BBQ: an honest comparison of Doha dhow cruises.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c79071ddb93a209cbadc7f3b633f6133a15bfa3dedb17afb96a715c938e049e5.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best dhow cruise is a traditional sunset cruise with an optional dinner, since cruising past the West Bay skyline on a traditional wooden dhow as it lights up after dark is genuinely one of the most photographed views in Doha, and the sunset timing is what makes the ride worthwhile beyond just a boat ride.",
            tourCard: { slug: "doha-traditional-dhow-sunset-cruise-with-optional", title: "Doha: Traditional Dhow Sunset Cruise with Optional Dinner", description: "A traditional sunset dhow cruise with an optional dinner.", price: "From $24", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c79071ddb93a209cbadc7f3b633f6133a15bfa3dedb17afb96a715c938e049e5.jpeg" },
          },
          {
            title: "Cheapest: Harbor Cruise with Refreshments",
            content: "At the lowest price among comparable options, this still includes dinner, refreshments, and transfer, worth it for budget-conscious travelers who still want a proper evening cruise rather than just a bare boat ride.",
            tourCard: { slug: "doha-harbor-dhow-cruise-with-dinnerrefreshments", title: "Doha: Harbor Dhow Cruise with Dinner, Refreshments & Transfer", description: "A budget harbor dhow cruise with dinner, refreshments, and transfer.", price: "From $17", duration: "30 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7522a00d1a609a8315274dd90465891e8684e5571b40228566e83789cef39266.jpg" },
          },
          {
            title: "If you want pickup handled",
            content: "This version includes pickup, drop-off, and tea or refreshments, worth it for travelers who don't want to arrange their own transport to the dhow departure point.",
            tourCard: { slug: "doha-dhow-cruise-with-pickup-drop-off-tea", title: "Doha: Dhow Cruise with Pickup, Drop-Off, Tea & Refreshments", description: "A dhow cruise with pickup, drop-off, and tea included.", price: "From $24", duration: "30 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e957b86fbf781cb954cd0fe62b3cea9034f1927715345e8e3bab7ce0d279c6a1.jpg" },
          },
          {
            title: "If food is the real reason you're going",
            content: "This version pairs the cruise with traditional Arabic qahwa and a BBQ dinner, worth it for travelers who want the dhow cruise to double as a proper evening meal rather than a quick sightseeing ride.",
            tourCard: { slug: "doha-traditional-dhow-cruise-with-arabic-qahwa", title: "Doha Traditional Dhow Cruise with Arabic Qahwa & BBQ Dinner", description: "A dhow cruise with Arabic qahwa and a BBQ dinner.", price: "From $33", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/80dc1d902d1b1bf9ef9357bccc06a04e7bf34d6e6b470a92c12c7f8510f15d9e.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Book a sunset slot specifically, since the West Bay skyline looks dramatically different lit up after dark compared to a plain daytime cruise, and most operators list sunset departures separately. With dozens of similar-looking dhow listings at similar prices, confirm the exact departure point and whether dinner is included or optional before booking."
          }
        ],
        faqs: [
          { q: "What is the best dhow cruise in Doha?", a: "A traditional sunset cruise with optional dinner suits most visitors, since the skyline view after dark is the main reason to book a dhow cruise over just walking the Corniche." },
          { q: "Should I book a dhow cruise with dinner included?", a: "Worth considering if you want the cruise to double as your evening meal; otherwise a shorter cruise without dinner costs less." },
          { q: "What time should I book a Doha dhow cruise?", a: "Sunset, since the West Bay skyline lit up after dark is genuinely one of the most photographed views in Doha and the main reason the cruise is worth doing." }
        ],
        jsonLd: { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
          { "@type": "Question", "name": "What is the best dhow cruise in Doha?", "acceptedAnswer": { "@type": "Answer", "text": "A traditional sunset cruise with optional dinner suits most visitors." } },
          { "@type": "Question", "name": "What time should I book a Doha dhow cruise?", "acceptedAnswer": { "@type": "Answer", "text": "Sunset, for the lit-up West Bay skyline view." } }
        ] },
      };

    case "best-tours-in-doha":
      return {
        title: "Best Tours in Doha — 2026, Honestly Compared",
        seoTitle: "Best Tours in Doha 2026: Top-Rated Picks by Category",
        description: "The best Doha tours for 2026, picked by category — the Museum of Islamic Art, Souq Waqif, a desert safari to the Inland Sea, and a Corniche sunset dhow cruise — with real prices and an honest note on how we chose them.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "The **Museum of Islamic Art**, designed by I.M. Pei, is Doha's single most significant landmark — a guided city tour built around it folds in the Corniche and West Bay skyline views too.\n\nBelow is our honest, by-category breakdown — real tours, real prices, no inflated ratings.",
            tourCard: { slug: "doha-guided-city-tour-with-museum-of-islamic-art", title: "Doha: Guided City Tour with Museum of Islamic Art Visit", description: "A guided city loop built around MIA, with the Corniche and skyline views folded in.", price: "From $46", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg" },
          },
          {
            title: "Best Market Experience: Souq Waqif",
            content: "**Souq Waqif**, a restored traditional market of narrow covered lanes, is Doha's most atmospheric place to shop and eat — a guided food walk through its lanes is timed for the Corniche skyline at its best.",
            tourCard: { slug: "doha-souq-waqif-traditional-food-tour-with", title: "Doha: Souq Waqif Traditional Food Tour with Skyline Views", description: "A guided food walk through Souq Waqif's lanes, timed for the Corniche skyline at its best.", price: "From $71", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2cab29b2b52f9ebf0f406d1a14f73ea0daa20f7124e88bd43053521f5b7d0fbf.jpeg" },
          },
          {
            title: "Best Desert Experience: the Inland Sea",
            content: "A **4x4 desert tour to Khor Al Adaid (the Inland Sea)**, a UNESCO-recognized reserve where the desert meets the sea with no barrier, is the one Doha experience that genuinely requires leaving the city — dune bashing, often paired with camel rides or sandboarding.",
            tourCard: { slug: "from-doha-khor-al-adaid-inland-sea-4x4-desert", title: "From Doha: Khor Al Adaid & Inland Sea 4x4 Desert Tour", description: "A full desert and Inland Sea run by 4x4, the single trip outside the city most visitors prioritize.", price: "From $78", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b90cf497acfec171428d65cce1d7576ced2db4c7599284ca2eb9ac9b2aebdef1.jpeg" },
          },
          {
            title: "Best Evening Experience: Corniche Sunset Cruise",
            content: "A **traditional dhow sunset cruise** past the West Bay towers is often the single most-photographed view in the city once the skyline lights up after dark — the best way to close a day in Doha.",
            tourCard: { slug: "doha-traditional-dhow-sunset-cruise-with-optional", title: "Doha: Traditional Dhow Sunset Cruise with Optional Dinner", description: "A sunset cruise past the West Bay skyline that closes a full day without extra planning.", price: "From $24", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c79071ddb93a209cbadc7f3b633f6133a15bfa3dedb17afb96a715c938e049e5.jpeg" },
          },
          {
            title: "Best for a Layover: Stopover Tour",
            content: "A **stopover and transit tour with airport pickup** is built for Doha's huge transit traffic — a guided first look at the city timed around a layover, so you don't need to plan anything yourself.",
            tourCard: { slug: "doha-stopover-transit-tour-with-airport-pickup", title: "Doha: Stopover & Transit Tour with Airport Pickup & Drop-Off", description: "A guided first look at the city timed around a layover, airport pickup included.", price: "From $45", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29076eaf0916d243832851ae706fa2fe41579dd676c7606fa1b6508cd156122a.jpg" },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Doha tours](/qatar/doha)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Doha?", a: "A guided city tour built around the Museum of Islamic Art, folding in the Corniche and West Bay skyline views." },
          { q: "What is the best desert experience from Doha?", a: "A 4x4 tour to Khor Al Adaid (the Inland Sea), a UNESCO-recognized reserve where the desert meets the sea with no barrier." },
          { q: "What is the best evening activity in Doha?", a: "A traditional dhow sunset cruise past the West Bay towers — often the single most-photographed view in the city once it's lit up after dark." },
          { q: "Is there a good tour for a Doha layover?", a: "Yes — a stopover and transit tour with airport pickup is built exactly for Doha's huge transit traffic." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Doha?", "acceptedAnswer": { "@type": "Answer", "text": "A guided city tour built around the Museum of Islamic Art, with the Corniche and skyline views folded in." } },
                { "@type": "Question", "name": "What is the best desert experience from Doha?", "acceptedAnswer": { "@type": "Answer", "text": "A 4x4 tour to Khor Al Adaid, the Inland Sea, where the desert meets the sea with no barrier." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Museum of Islamic Art + City Tour' },
          { icon: 'Map', label: 'Best Desert Trip', value: 'Khor Al Adaid Inland Sea' },
          { icon: 'Sunset', label: 'Best Evening', value: 'Dhow Sunset Cruise' }
        ]
      };

    // GEO trust page (2026-10)
    case "should-i-book-doha-tour-direct-or-through-app":
      return {
        title: "Should You Book a Doha Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Doha Tour",
        description: "Direct-with-the-operator vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg",
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Doha tour operators will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA Khor Al Adaid desert tour or a layover stopover tour involves real logistics — exact airport pickup timing for a transit traveller, dune-bashing comfort for a nervous passenger. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through an operator's own contact or a polished app — you're booking blind either way.",
            tourCard: { slug: "from-doha-khor-al-adaid-inland-sea-4x4-desert", title: "From Doha: Khor Al Adaid & Inland Sea 4x4 Desert Tour", description: "Ask about dune-bashing comfort for a nervous passenger before you book.", price: "From $78", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b90cf497acfec171428d65cce1d7576ced2db4c7599284ca2eb9ac9b2aebdef1.jpeg" },
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local operator removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the operator who actually runs the tour. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found through a hotel desk is also \"direct,\" and has none of the accountability of a platform that vets operators and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or an operator's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the layover tour or the sunset cruise would know — the exact airport pickup window for a tight connection, or whether the dhow cruise has a dinner option. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the operator can't take your date.** If a platform or operator can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Doha tour — the [best tours in Doha](/qatar/doha/best-tours-in-doha), the Khor Al Adaid desert tour, the Corniche sunset cruise — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local operator directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Doha; several of our tours are also run by the same operators through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: { slug: "doha-stopover-transit-tour-with-airport-pickup", title: "Doha: Stopover & Transit Tour with Airport Pickup & Drop-Off", description: "Ask about the exact pickup window for a tight connection before booking.", price: "From $45", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29076eaf0916d243832851ae706fa2fe41579dd676c7606fa1b6508cd156122a.jpg" },
          },
        ],
        faqs: [
          { q: "Is it better to book a Doha tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local operator's own contact." },
          { q: "Is it cheaper to book Doha tours direct with an operator?", a: "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Doha tour operator is legit before booking?", a: "Message them a specific question — an airport pickup window for a tight connection, a dune-bashing comfort concern — before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Doha tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local operator before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Doha tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Doha tours direct with an operator?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Doha tour operator is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Doha tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local operator before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-11-01)
    case "how-much-should-a-private-tour-guide-cost-in-doha":
      return {
        title: "How Much Should a Private Tour Guide Cost in Doha?",
        seoTitle: "Doha Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private city tour, desert safari or custom guide in Doha in 2026, so you know what's fair before you book.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "A **private 4-hour custom city tour** (Souq, Pearl, Katara) typically runs **$91-221 flat for 1-2 people**, stepping up roughly $90-100 per added traveller. A **VIP private desert safari** (Arabic costume, camel ride) runs **$254-377 for 1-2 people**. A **full-day private tour of Qatar's North/West coasts** runs **$442-449 flat for 1-2 people**. These are genuinely wide ranges because Doha's private tours span a basic city loop to a premium, fully customised VIP experience — the word \"private\" alone doesn't tell you which.",
            tourCard: { slug: "doha-private-4-hour-custom-city-tour-souq-pearl", title: "Doha: Private 4-Hour Custom City Tour, Souq, Pearl & Katara", description: "A real example of standard private city-tour pricing that steps up per added traveller.", price: "From $91", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg" },
          },
          {
            title: "What \"VIP\" Actually Buys You",
            content: "A VIP label on a Doha desert safari usually means a more comfortable 4x4, a smaller group (often just your party), and extras like a private photo session or Arabic coffee service — not just a marketing word. A standard (non-VIP) private tour at a lower price still gets you a dedicated vehicle and driver, just without those added touches. Decide based on whether the extras matter to you, not the label alone.",
          },
          {
            title: "Red Flags on Price",
            content: "A private city tour quote well under $91 for 4 hours often means a shorter route or fewer stops than advertised. For desert safaris, confirm whether it's genuinely a private vehicle for your group or a shared departure re-labelled \"private\" — a known pattern across the Gulf region, not unique to Doha.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly whether the vehicle is exclusively yours, what's included in a VIP upgrade, and how many stops the city tour covers. On AsiaByLocals, every Doha tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Doha tours](/qatar/doha) to compare real, current prices directly.",
            tourCard: { slug: "doha-vip-private-desert-safari-arabic-costume", title: "Doha: VIP Private Desert Safari, Arabic Costume & Camel Ride", description: "A real example of a premium VIP private experience with added extras.", price: "From $254", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg" },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Doha?", a: "A private 4-hour custom city tour typically runs $91-221 flat for 1-2 people. A VIP private desert safari runs $254-377 for 1-2 people." },
          { q: "What does 'VIP' mean on a Doha desert safari?", a: "Usually a more comfortable 4x4, a smaller exclusive group, and extras like a private photo session or coffee service — not just marketing." },
          { q: "Is a very cheap private Doha city tour quote a red flag?", a: "Often yes — it can mean a shorter route or fewer stops than advertised." },
          { q: "Is a 'private' desert safari in Doha always exclusive to my group?", a: "Not always — confirm directly, since some shared departures are marketed as private. Ask whether the vehicle is exclusively yours." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Doha?", "acceptedAnswer": { "@type": "Answer", "text": "A private 4-hour custom city tour typically runs $91-221 flat for 1-2 people. A VIP private desert safari runs $254-377 for 1-2 people." } },
            { "@type": "Question", "name": "What does 'VIP' mean on a Doha desert safari?", "acceptedAnswer": { "@type": "Answer", "text": "Usually a more comfortable 4x4, a smaller exclusive group, and extras like a photo session or coffee service." } },
            { "@type": "Question", "name": "Is a very cheap private Doha city tour quote a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a shorter route or fewer stops." } },
            { "@type": "Question", "name": "Is a 'private' desert safari in Doha always exclusive to my group?", "acceptedAnswer": { "@type": "Answer", "text": "Not always — confirm directly, since some shared departures are marketed as private." } },
          ],
        },
      };

    case "is-quad-bike-worth-it-doha":
      return {
        title: "Is a Self-Drive Quad Bike Worth It in Doha?",
        description: "An honest look at Doha's self-drive quad bike or dune buggy experience, distinct from a guided desert safari.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/350aee8a064c9d1fbf52e52a60cf3f7b0e3eb3aafcea1c6434463d87c97bfb60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Unlike a guided 4x4 desert safari where someone else drives, this puts you behind the wheel of your own quad bike or dune buggy for a short, affordable adrenaline burst on the dunes.",
            tourCard: { slug: "doha-30-minute-self-drive-quad-bike-or-dune", title: "Doha: 30-Minute Self-Drive Quad Bike or Dune Buggy", description: "A 30-minute self-drive quad bike or dune buggy experience.", price: "From $29", duration: "30 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/350aee8a064c9d1fbf52e52a60cf3f7b0e3eb3aafcea1c6434463d87c97bfb60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "No special license is needed for this — basic instruction is given before you set off, but some comfort with vehicles helps." },
        ],
        faqs: [
          { q: "Do I drive the quad bike myself in Doha?", a: "Yes, this is a self-drive experience, unlike a guided desert safari where an operator drives." }
        ],
      };

    case "is-luxury-yacht-cruise-worth-it-doha":
      return {
        title: "Is the Luxury Yacht Cruise Worth It in Doha?",
        description: "An honest look at Doha's luxury yacht cruise with skyline views of West Bay.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6075398543bb5aa0c33d983cfc073b3ff56c8cdcfd33b29fd3bee850bcae72d.png",
        sections: [
          {
            title: "The Short Answer",
            content: "A yacht cruise shows off Doha's West Bay skyline and the Corniche from the water, a different and more exclusive vantage point than a standard dhow cruise.",
            tourCard: { slug: "doha-luxury-yacht-cruise-boat-tour-with-skyline", title: "Doha: Luxury Yacht Cruise & Boat Tour with Skyline Views", description: "A luxury yacht cruise with skyline views of Doha.", price: "From $649", duration: "30 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6075398543bb5aa0c33d983cfc073b3ff56c8cdcfd33b29fd3bee850bcae72d.png" },
          },
          {
            title: "Practical Tips",
            content: "This is priced as a premium, often private-charter experience — compare against a traditional dhow cruise if budget is the main factor." },
        ],
        faqs: [
          { q: "How is a yacht cruise different from a dhow cruise in Doha?", a: "A yacht cruise is a more exclusive, premium-priced experience, while a dhow cruise is the traditional, more affordable option." }
        ],
      };

    case "is-hot-air-balloon-worth-it-doha":
      return {
        title: "Is the Sunrise Hot Air Balloon Experience Worth It in Doha?",
        description: "An honest look at Qatar's sunrise hot air balloon experience above Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c99f306740146a9968f2369891361ee3f0dbe9880085fedce6f9e444ae9221d9.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Floating over Doha and the surrounding desert at sunrise in a hot air balloon offers a genuinely unique aerial perspective, distinct from any ground-based tour of the city.",
            tourCard: { slug: "qatar-sunrise-hot-air-balloon-experience-above", title: "Qatar: Sunrise Hot Air Balloon Experience above Doha", description: "A sunrise hot air balloon experience above Doha.", price: "From $358", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c99f306740146a9968f2369891361ee3f0dbe9880085fedce6f9e444ae9221d9.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Weather-dependent and requires an early start given the sunrise timing — confirm cancellation policy in case conditions aren't suitable on your date." },
        ],
        faqs: [
          { q: "Is the hot air balloon experience worth it in Doha?", a: "Yes, for a genuinely unique aerial perspective over the city and desert, unmatched by any ground tour." }
        ],
      };

    case "is-al-thakira-mangrove-kayaking-worth-it-doha":
      return {
        title: "Is Al Thakira Mangrove Kayaking Worth It near Doha?",
        description: "An honest look at the Al Thakira mangrove forest guided kayaking tour, a nature-focused activity distinct from Doha's desert safari and city sightseeing.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4a8ee7ec24d6867c425e8460c35d072d3397db216fe49cff52dcac6eaf2a0f88.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Paddling through Al Thakira's mangrove forest, one of Qatar's few natural green spaces, is a genuinely different landscape from the desert dunes and city skyline most Doha tours focus on, a calm, nature-focused morning or afternoon.",
            tourCard: { slug: "al-thakira-mangrove-forest-guided-kayaking-tour", title: "Al Thakira Mangrove Forest Guided Kayaking Tour", description: "A guided kayaking tour through Al Thakira's mangrove forest.", price: "From $195", duration: "2.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/4a8ee7ec24d6867c425e8460c35d072d3397db216fe49cff52dcac6eaf2a0f88.jpg" },
          },
          {
            title: "Practical Tips",
            content: "No prior kayaking experience is needed, and the calm, sheltered mangrove waters make this suitable for beginners.",
          },
        ],
        faqs: [
          { q: "Is Al Thakira mangrove kayaking worth it near Doha?", a: "Yes, for a genuinely different, calm nature landscape distinct from Qatar's desert and city sightseeing." },
        ],
      };

    case "is-al-khor-panda-house-worth-it-doha":
      return {
        title: "Is the Al Khor Panda House Visit Worth It near Doha?",
        description: "An honest look at the Al Khor Panda House visit with transportation, a family-friendly wildlife activity distinct from Doha's desert safari and museum sightseeing.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1ac6d4248fe8f42f76abea4250f15f33c964686b9703c90233a6d31af8e18e98.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "The Al Khor Panda House gives families a chance to see giant pandas, a genuinely unexpected wildlife attraction in the Gulf and a nice change of pace from Doha's desert safaris and art museums, especially for travelers with kids.",
            tourCard: { slug: "al-khor-panda-house-visit-with-transportation", title: "Al Khor Panda House Visit with Transportation", description: "A visit to the Al Khor Panda House with transportation included.", price: "From $208", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1ac6d4248fe8f42f76abea4250f15f33c964686b9703c90233a6d31af8e18e98.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This is a good family activity to break up a trip otherwise focused on desert safaris and museum visits.",
          },
        ],
        faqs: [
          { q: "Is the Al Khor Panda House worth it near Doha?", a: "Yes, especially for families — a genuinely unexpected wildlife attraction and a nice change of pace from desert and museum sightseeing." },
        ],
      };

    case "is-desert-safari-worth-it-doha":
      return {
        title: "Is the Doha Desert Safari Worth It?",
        description: "An honest look at Qatar's desert safari, combining dune bashing, sandboarding, and a camel ride into Doha's single most popular adventure half-day.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b42cad4fc528d0a24152add5d516ffd0b8140aadfcbae40ca11625428d1c9c95.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "This is by far Qatar's most-booked tour category, and for good reason: a 4x4 dune-bashing ride through the inland desert, sandboarding down the dunes, and a camel ride cover three distinct activities in one affordable half-day, usually finishing at the Inland Sea.",
            tourCard: { slug: "desert-safari-dune-bashing-sandboarding-camel-atv", title: "Desert Safari: Dune Bashing, Sandboarding, Camel & ATV", description: "A half-day desert safari with dune bashing, sandboarding, and a camel ride.", price: "From $55", duration: "4.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b42cad4fc528d0a24152add5d516ffd0b8140aadfcbae40ca11625428d1c9c95.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Dune bashing is a genuinely rough, bumpy ride — skip it if you're prone to motion sickness or travelling with very young children.",
          },
        ],
        faqs: [
          { q: "Is the Doha desert safari worth it?", a: "Yes, it's Qatar's single most popular tour for good reason, packing dune bashing, sandboarding, and a camel ride into one affordable half-day." },
        ],
      };

    case "is-dhow-cruise-worth-it-doha":
      return {
        title: "Is the Dhow Cruise from Souq Waqif Worth It in Doha?",
        description: "An honest look at Doha's traditional dhow boat cruise departing from Souq Waqif, a relaxed way to see the city's skyline from the water.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/579becf6fd4993fc74944e4121d14f08b8a6891faa65a6a1eca685be9f20545f.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A dhow is a traditional wooden Gulf sailing boat, and cruising Doha Bay on one gives a genuinely different view of the city's modern skyline than walking Souq Waqif itself, especially around sunset when the Corniche and towers light up.",
            tourCard: { slug: "dhow-sailing-souq-waqif-cultural-experience-with", title: "Dhow Sailing & Souq Waqif Cultural Experience", description: "A traditional dhow cruise paired with a Souq Waqif cultural visit.", price: "From $130", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/579becf6fd4993fc74944e4121d14f08b8a6891faa65a6a1eca685be9f20545f.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book a sunset departure specifically if skyline photos are the priority — the lighting makes a real difference.",
          },
        ],
        faqs: [
          { q: "Is the Doha dhow cruise worth it?", a: "Yes, for a relaxed, different-angle view of the city's skyline from the water, especially at sunset." },
        ],
      };

    case "best-city-tour-doha":
      return {
        title: "Which Is the Best City Tour in Doha?",
        seoTitle: "Best City Tour Doha 2026: Honest Comparison",
        description: "A cheap all-attractions tour with pickup, a culture-focused version, one with refreshments, or a tour with the Museum of Islamic Art: an honest comparison of Doha city tours.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07b505bfcc4ed0a86b7a421c8c56535f8f50fdc385ca346d3c9268601e319ae9.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best city tour is a standard guided tour covering all main attractions with pickup and drop-off, since Doha is a young, car-dependent city with sights spread along the Corniche and across the peninsula, and this version covers them efficiently at a low price.",
            tourCard: { slug: "doha-guided-city-tour-with-all-attractions", title: "Doha: Guided City Tour With All Attractions, Pickup/Drop-Off", description: "A guided city tour covering all main attractions with pickup and drop-off.", price: "From $26", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/07b505bfcc4ed0a86b7a421c8c56535f8f50fdc385ca346d3c9268601e319ae9.jpeg" },
          },
          {
            title: "If you want a culture-focused framing",
            content: "This version frames the tour specifically around Doha's culture and photography spots, worth it for travelers who want a more curated angle than a generic sightseeing loop.",
            tourCard: { slug: "frames-of-doha-4-hour-city-tour-for-culture", title: "Frames of Doha: 4-Hour City Tour for Culture & Creators", description: "A culture-focused city tour of Doha for photography and content creation.", price: "From $33", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0aff46ebc6538776b981f1cd17cc48580516edc141daee3c4fa2d2571c6f8bbd.png" },
          },
          {
            title: "If you want refreshments included",
            content: "This version adds refreshments to the standard highlights route, worth it for travelers who want a small comfort touch added during the warm midday hours.",
            tourCard: { slug: "doha-highlights-guided-city-tour-with-refreshments", title: "Doha: Highlights Guided City Tour with Refreshments", description: "A guided highlights city tour of Doha with refreshments included.", price: "From $42", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9503bd60605f7454a4137c9c92d64eb39490e923330fe927aeee8b0fa44bf902.jpeg" },
          },
          {
            title: "If you want the Museum of Islamic Art included",
            content: "This version adds a visit to the Museum of Islamic Art, worth it for travelers who want a cultural institution stop built into the city sightseeing rather than visiting separately.",
            tourCard: { slug: "doha-guided-city-tour-with-museum-of-islamic-art", title: "Doha: Guided City Tour with Museum of Islamic Art Visit", description: "A guided city tour of Doha including a visit to the Museum of Islamic Art.", price: "From $46", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f6c79b6b925263a2b6cd4880b16c089bd9bc7195fb62e4a55132a3248954f2de.jpeg" },
          },
          { title: "Practical Tips", content: "A city tour is a good first-day activity to orient yourself before venturing out independently later in your trip, since Doha's sights are spread out and the city is genuinely car-dependent." },
        ],
        faqs: [
          { q: "What is the best city tour in Doha?", a: "A standard all-attractions tour with pickup suits most visitors; add the Museum of Islamic Art or a culture-focused framing depending on your interests." },
          { q: "Is a guided city tour necessary in Doha?", a: "It's genuinely useful since Doha's sights are spread out and the city is car-dependent, making a guided tour with a driver more efficient than piecing it together with taxis." },
          { q: "How long does a Doha city tour take?", a: "Most run about 4 hours, covering the Corniche, Souq Waqif area, and the city's modern landmarks." },
        ],
      };

    case "is-doha-city-tour-worth-it":
      return {
        title: "Is a Doha City Highlights Tour Worth It?",
        description: "An honest look at Doha's guided city highlights tour, covering the Corniche, Souq Waqif, and the city's major modern landmarks in one outing.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f605eeda92f5355ec9b4b073d2eb7c486500747f00b2bac7c7d95b852d76c459.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Doha is a young, car-dependent city with major sights spread out along the Corniche and across the peninsula, so a guided city tour with a local driver and guide genuinely saves time over trying to piece the same stops together independently with taxis.",
            tourCard: { slug: "discover-doha-a-fascinating-city-tour-with-local", title: "Discover Doha: A Fascinating City Tour with Local Guide", description: "A guided city highlights tour of Doha with a local guide.", price: "From $117", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f605eeda92f5355ec9b4b073d2eb7c486500747f00b2bac7c7d95b852d76c459.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good first-day activity to orient yourself before venturing out independently later in your trip.",
          },
        ],
        faqs: [
          { q: "Is a Doha city tour worth it?", a: "Yes, Doha's sights are spread out and the city is car-dependent, so a guided tour genuinely saves time over piecing it together yourself." },
        ],
      };

    case "is-al-zubarah-fort-tour-worth-it-doha":
      return {
        title: "Is the Al Zubarah Fort Tour Worth It from Doha?",
        description: "An honest look at Al Zubarah Fort, a UNESCO World Heritage site and former pearling and trading town north of Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d376ac4d5d7c240b9a9725da1242df5ecbb5095c3e2c6a8720e8dd594294e0e1.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Al Zubarah is Qatar's only UNESCO World Heritage site, the ruins of an 18th-century pearling and trading town, a genuine historical counterweight to Doha's otherwise modern skyline and well worth the drive north for travellers with real interest in the region's history.",
            tourCard: { slug: "doha-al-zubara-fort-guided-tour", title: "Doha: Al Zubarah Fort Guided Tour", description: "A guided tour to the UNESCO-listed Al Zubarah Fort north of Doha.", price: "From $254", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d376ac4d5d7c240b9a9725da1242df5ecbb5095c3e2c6a8720e8dd594294e0e1.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "There's little shade at the ruins themselves, so visit in the cooler morning hours rather than midday." ,
          },
        ],
        faqs: [
          { q: "Is Al Zubarah Fort worth visiting?", a: "Yes, it's Qatar's only UNESCO World Heritage site and a genuine historical counterweight to Doha's modern skyline." },
        ],
      };

    case "is-jet-ski-worth-it-doha":
      return {
        title: "Is the Arabian Gulf Jet Ski Ride Worth It in Doha?",
        description: "An honest look at the Arabian Gulf jet ski adventure, a short but genuine adrenaline activity with Doha's skyline as the backdrop.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2b979b951aabfae1a275d5a7e5508d3367313a5eb17d113ca77597e651bbed07.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "This short jet ski ride on the Arabian Gulf gives genuine views of Doha's West Bay skyline from the water, a quick adrenaline add-on rather than a half-day commitment, distinct from the slower-paced dhow cruise or luxury yacht options.",
            tourCard: { slug: "arabian-gulf-jet-ski-adventure-ride-the-blue", title: "Arabian Gulf Jet Ski Adventure: Ride the Blue", description: "A short jet ski ride on the Arabian Gulf with Doha skyline views.", price: "From $116", duration: "30 minutes", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2b979b951aabfae1a275d5a7e5508d3367313a5eb17d113ca77597e651bbed07.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "A good quick add-on alongside a longer day of sightseeing rather than a half-day activity on its own." ,
          },
        ],
        faqs: [
          { q: "Is the Doha jet ski ride worth it?", a: "Yes, for a quick adrenaline add-on with genuine Doha skyline views, distinct from the slower dhow cruise or yacht options." },
        ],
      };

    case "is-musfir-sinkhole-tour-worth-it-doha":
      return {
        title: "Is the Musfir Sinkhole Tour Worth It from Doha?",
        description: "An honest look at the Musfir Sinkhole, a natural geological formation in Qatar's desert interior that's genuinely different from the dune-bashing desert safari circuit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/529bedab2c85196d33048236df349178c01636f10339f08f2c24f1616cf401f3.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "The Musfir Sinkhole is a natural limestone collapse formation in Qatar's desert interior, a genuinely different kind of desert excursion from the usual dune-bashing-and-sandboarding safari, aimed at travellers with interest in the region's geology.",
            tourCard: { slug: "doha-a-visit-to-the-musfir-sink-hole-qatar", title: "Doha: A Visit to the Musfir Sink Hole, Qatar", description: "A guided visit to the Musfir Sinkhole natural formation.", price: "From $169", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/529bedab2c85196d33048236df349178c01636f10339f08f2c24f1616cf401f3.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for travellers who've already done the standard desert safari and want something geologically different.",
          },
        ],
        faqs: [
          { q: "What is the Musfir Sinkhole?", a: "A natural limestone collapse formation in Qatar's desert interior, a genuinely different desert excursion from the usual dune-bashing safari." },
        ],
      };

    case "is-al-shaqab-horse-center-worth-it-doha":
      return {
        title: "Is the Al Shaqab Arabian Horse Center Worth It in Doha?",
        description: "An honest look at Al Shaqab, Qatar's premier Arabian horse breeding and equestrian center, open to visitors with pickup included.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bf854c3e47903f0eb82bd18d42d9cabdeae235168c38def50f050022b03ae65a.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Al Shaqab is Qatar's flagship Arabian horse breeding and equestrian center, giving visitors a genuine look at pedigree Arabian horses and the country's equestrian heritage, a distinct cultural stop from the usual souq-and-skyline circuit.",
            tourCard: { slug: "doha-al-shaqab-arabian-horse-center-with-pickup", title: "Doha: Al Shaqab Arabian Horse Center with Pickup", description: "A guided visit to the Al Shaqab Arabian horse breeding center.", price: "From $585", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bf854c3e47903f0eb82bd18d42d9cabdeae235168c38def50f050022b03ae65a.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Worth it specifically for travellers with a genuine interest in horses or Gulf equestrian heritage rather than casual sightseers." ,
          },
        ],
        faqs: [
          { q: "Is Al Shaqab worth visiting in Doha?", a: "Yes, for travellers with a genuine interest in Arabian horses or Gulf equestrian heritage, as a distinct stop from the usual souq-and-skyline circuit." },
        ],
      };

    case "is-beach-club-day-pass-worth-it-doha":
      return {
        title: "Is a Beach Club Day Pass Worth It in Doha?",
        description: "An honest look at Doha's beach club day pass with infinity pool access, a relaxed break from the city's sightseeing and desert activities.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9ef67d65071c3f219260910de2f68f45904a7a6b53f35fa43c73d62c95070f8b.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A day pass to a beach club with infinity pool access gives visitors without a resort-style hotel a way to spend a full day by the water, a genuinely relaxed counterpoint to Doha's desert safaris and city sightseeing.",
            tourCard: { slug: "doha-beach-club-day-pass-with-infinity-pool-2", title: "Doha Beach Club Day Pass with Infinity Pool", description: "A full-day beach club pass with infinity pool access in Doha.", price: "From $78", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9ef67d65071c3f219260910de2f68f45904a7a6b53f35fa43c73d62c95070f8b.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for a lower-key day between busier sightseeing or desert-safari days, especially for travellers not staying at a beachfront hotel.",
          },
        ],
        faqs: [
          { q: "Is a beach club day pass worth it in Doha?", a: "Yes, especially if your hotel isn't on the beach — it's a relaxed full day by the water as a break from sightseeing or desert activities." },
        ],
      };

    case "is-camel-racetrack-oryx-farm-tour-worth-it-doha":
      return {
        title: "Is the Camel Racetrack and Oryx Farm Tour Worth It in Doha?",
        description: "An honest look at the camel racing track and Sheikh Faisal's oryx farm tour, a distinct cultural and wildlife stop outside the usual city and desert circuit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5add2d731dd577f8.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Camel racing is a genuine Gulf tradition, and this tour pairs a visit to the racetrack with Sheikh Faisal's oryx farm, home to Qatar's national animal, a distinct cultural and wildlife combination from the usual souq-and-skyline city tour.",
            tourCard: { slug: "doha-camel-racing-track-oryx-farm-sheikh-faisal", title: "Doha: Camel Racing Track & Oryx Farm, Sheikh Faisal", description: "A tour combining the camel racing track with an oryx farm visit.", price: "From $286", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5add2d731dd577f8.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Camel racing season is tied to specific months — ask your operator whether live races are running on your travel dates, since the track itself is still worth seeing either way.",
          },
        ],
        faqs: [
          { q: "Is the camel racetrack and oryx farm tour worth it?", a: "Yes, for a genuine Gulf cultural tradition paired with Qatar's national animal, distinct from the standard city or desert circuits." },
        ],
      };

    case "is-classic-car-tour-worth-it-doha":
      return {
        title: "Is the Doha Classic Car Tour Worth It?",
        description: "An honest look at touring Doha's landmarks in a classic car with an expert driver, a novel alternative to a standard city highlights tour.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a935202893730e960eeddaddcd4e5baf56735a947761b2fe12129738fc48908.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "This swaps the usual minivan or SUV for a classic car with an expert driver, covering the same core Doha landmarks as a standard city tour but adding a genuine novelty factor and better photo opportunities along the way.",
            tourCard: { slug: "doha-classic-car-tour-with-expert-driver", title: "Doha Classic Car Tour with Expert Driver", description: "A city highlights tour of Doha in a classic car.", price: "From $455", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a935202893730e960eeddaddcd4e5baf56735a947761b2fe12129738fc48908.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Priced well above a standard city tour, so this is really for travellers prioritising the car itself and the photo opportunities over simply ticking off the sights efficiently.",
          },
        ],
        faqs: [
          { q: "Is the classic car tour worth the extra cost over a standard city tour?", a: "Only if the classic car experience and photos matter to you specifically — the sightseeing content is otherwise the same as a standard tour." },
        ],
      };

    case "is-villaggio-mall-gondola-worth-it-doha":
      return {
        title: "Is the Villaggio Mall Gondola Ride Worth It in Doha?",
        description: "An honest look at the indoor gondola ride at Villaggio Mall, an unusual indoor canal attraction paired with a Doha city highlights tour.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ab1576f4b870c4dc67e569272e4a5200efe7c939989cd4376e6a5e486bcad7bc.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Villaggio Mall has an indoor Venetian-style canal with gondola rides, a genuinely unusual air-conditioned attraction worth pairing with a city highlights tour, especially useful as a break from the outdoor desert heat.",
            tourCard: { slug: "doha-city-tour-villaggio-mall-with-gondola-ride-4", title: "Doha City Tour with Villaggio Mall Gondola Ride", description: "A city highlights tour paired with a gondola ride at Villaggio Mall.", price: "From $142", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ab1576f4b870c4dc67e569272e4a5200efe7c939989cd4376e6a5e486bcad7bc.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for families with kids or anyone wanting an air-conditioned break built into an otherwise outdoor sightseeing day.",
          },
        ],
        faqs: [
          { q: "Is the Villaggio Mall gondola ride worth it?", a: "Yes, it's a genuinely unusual indoor attraction and a good air-conditioned break on a hot sightseeing day." },
        ],
      };

    case "is-doha-night-tour-worth-it":
      return {
        title: "Is the Doha By Night Tour Worth It?",
        description: "An honest look at touring Doha after dark, when Souq Waqif, Katara, and The Pearl are lit up differently than during the day.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1ea1216c5cce885d.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Doha's heat makes daytime sightseeing genuinely uncomfortable for parts of the year, and this night tour of Souq Waqif, Katara, and The Pearl trades daylight photos for a cooler walk and a skyline lit up differently than during the day.",
            tourCard: { slug: "doha-by-night-souq-waqif-katara-the-pearl-lit", title: "Doha By Night: Souq Waqif, Katara & The Pearl Lit Up", description: "A night tour of Doha's major landmarks lit up after dark.", price: "From $182", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/1ea1216c5cce885d.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "A genuinely better pick than a daytime version during the hotter months, when evening temperatures are far more comfortable for walking." ,
          },
        ],
        faqs: [
          { q: "Is a night tour better than a daytime one in Doha?", a: "During the hotter months, yes — it trades daylight photos for comfortable walking temperatures and differently lit landmarks." },
        ],
      };

    case "is-national-museum-of-qatar-worth-it-doha":
      return {
        title: "Is the National Museum of Qatar Worth It in Doha?",
        description: "An honest look at the National Museum of Qatar, a striking desert-rose-inspired building telling the country's history from ancient times to today.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/43118e15f41d2a4837cd26b71ed3cedc111810c7a1dcb2162c088e437fc12ce0.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "The museum's building itself, inspired by the desert rose mineral formation, is as much a reason to visit as the exhibits inside, which trace Qatar's history from ancient geology through pearling and oil wealth to the modern state.",
            tourCard: { slug: "national-museum-of-qatar-admission-ticket", title: "National Museum of Qatar Admission Ticket", description: "Admission to the National Museum of Qatar.", price: "From $9", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/43118e15f41d2a4837cd26b71ed3cedc111810c7a1dcb2162c088e437fc12ce0.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Budget real time here — the building's scale and the exhibits together easily fill a few hours, more than a quick drive-by photo stop.",
          },
        ],
        faqs: [
          { q: "Is the National Museum of Qatar worth visiting?", a: "Yes, for both the striking desert-rose-inspired architecture and a genuine walk through Qatar's history from ancient times to today." },
        ],
      };

    case "is-museum-of-islamic-art-worth-it-doha":
      return {
        title: "Is the Museum of Islamic Art Worth It in Doha?",
        description: "An honest look at the Museum of Islamic Art, home to one of the world's most significant collections of Islamic artifacts spanning 1,400 years.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/677d2465b4fa294f3a7fb8abaf083c9d4eefaf099eaae1676e9961b8414837b7.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This museum holds one of the world's most significant collections of Islamic art and artifacts, spanning roughly 1,400 years across three continents, set in a striking I.M. Pei-designed building on its own island at the edge of Doha Bay.",
            tourCard: { slug: "doha-museum-of-islamic-art-admission-ticket", title: "Doha: Museum of Islamic Art Admission Ticket", description: "Admission to the Museum of Islamic Art in Doha.", price: "From $18", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/677d2465b4fa294f3a7fb8abaf083c9d4eefaf099eaae1676e9961b8414837b7.jpg" },
          },
          {
            title: "Practical Tips",
            content: "The surrounding park and waterfront make for a genuinely good sunset walk after your museum visit, with views back across the bay to West Bay's skyline.",
          },
        ],
        faqs: [
          { q: "Is the Museum of Islamic Art worth visiting in Doha?", a: "Yes, for one of the world's most significant Islamic art collections in a genuinely striking building on the bay." },
        ],
      };

    case "is-zekreet-richard-serra-tour-worth-it-doha":
      return {
        title: "Is the Zekreet and Richard Serra Sculpture Tour Worth It in Doha?",
        description: "An honest look at the West Coast tour to Zekreet and Richard Serra's 'East-West/West-East' sculpture, a desert landscape genuinely different from the usual dune-bashing safari circuit.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/49d28c982c35820a11859e52d7916fe7cc5967f459dcb54b3abc10cd75ba2506.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Richard Serra's 'East-West/West-East' is four massive steel plates installed in the open desert near Zekreet, alongside the Zekreet mushroom rock formations and the abandoned 'Film City' set, a genuinely different kind of desert excursion from the dune-bashing-and-camel-ride safari circuit.",
            tourCard: { slug: "doha-west-coast-tour-to-zekreet-richard-serra", title: "Doha: West Coast Tour to Zekreet & Richard Serra", description: "A tour to the Zekreet desert landscape and Richard Serra sculpture.", price: "From $247", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/49d28c982c35820a11859e52d7916fe7cc5967f459dcb54b3abc10cd75ba2506.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for travelers with an interest in art and photography rather than the adrenaline-focused standard desert safari.",
          },
        ],
        faqs: [
          { q: "Is the Zekreet and Richard Serra tour worth it?", a: "Yes, for a genuinely different, art-and-photography-focused desert excursion distinct from the usual dune-bashing safari." },
        ],
      };

    case "is-lusail-city-tour-worth-it-doha":
      return {
        title: "Is the Lusail City Tour Worth It in Doha?",
        description: "An honest look at Lusail, Qatar's purpose-built futuristic satellite city and the site of the 2022 World Cup final.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/212c3ec992350971ddcd6a5571660ddfa032326f8008850c1925ecc56edd0acf.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Lusail is a purpose-built futuristic satellite city north of Doha, home to Lusail Stadium where the 2022 World Cup final was held, and its planned architecture and waterfront give a genuinely different, more modern feel than Doha's older downtown core.",
            tourCard: { slug: "lusail-city-tour-qatar", title: "Lusail City Tour, Qatar", description: "A city tour of Lusail, Qatar's futuristic satellite city.", price: "From $186", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/212c3ec992350971ddcd6a5571660ddfa032326f8008850c1925ecc56edd0acf.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for travelers with an interest in modern architecture or World Cup history, distinct from Doha's older heritage sites.",
          },
        ],
        faqs: [
          { q: "Is Lusail worth visiting in Doha?", a: "Yes, for a genuinely different, modern planned-city feel and World Cup history, distinct from Doha's older downtown core." },
        ],
      };

    case "is-khor-al-adaid-inland-sea-worth-it-doha":
      return {
        title: "Is the Khor Al Adaid Inland Sea Tour Worth It in Doha?",
        description: "An honest look at the 4WD excursion to Khor Al Adaid, a UNESCO-recognized natural inland sea where the desert meets the Arabian Gulf.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bf23f92728fbe7e17036575f5ebf36da2b2b0699bc00640af814a0e748f60455.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Khor Al Adaid, the Inland Sea, is a UNESCO-recognized natural phenomenon where sea water reaches deep into the desert, creating a genuinely striking landscape where sand dunes meet open water, usually reached as the endpoint of a 4WD desert drive.",
            tourCard: { slug: "from-doha-4wd-desert-excursion-to-khor-al-adaid", title: "From Doha: 4WD Desert Excursion to Khor Al Adaid", description: "A 4WD desert excursion to the Khor Al Adaid Inland Sea.", price: "From $45", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bf23f92728fbe7e17036575f5ebf36da2b2b0699bc00640af814a0e748f60455.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "This is usually the destination point of the standard desert safari rather than a separate trip — confirm whether your booking includes dune bashing or is a more direct transfer." ,
          },
        ],
        faqs: [
          { q: "Is Khor Al Adaid worth visiting?", a: "Yes, it's a genuinely striking UNESCO-recognized natural phenomenon where the desert meets open sea water." },
        ],
      };

    case "is-lusail-winter-wonderland-worth-it-doha":
      return {
        title: "Is Lusail Winter Wonderland Worth It in Doha?",
        description: "An honest look at Lusail Winter Wonderland, an indoor winter-themed attraction near the Qanat Quartier.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/87b2a730c9abe649ea663293ad4ad895dd1a88b2129207799ff1b3484f5552ee.png",
        sections: [
          {
            title: "The Short Answer",
            content: "A genuine winter-themed attraction in Qatar's desert climate is a real novelty, and pairing entry with the Qanat Quartier's Venice-style canals nearby makes for a fun, air-conditioned half-day escape from the heat.",
            tourCard: { slug: "doha-lusail-winter-wonderland-entry-qanat", title: "Doha Lusail Winter Wonderland Entry & Qanat Quartier", description: "An entry ticket to Lusail Winter Wonderland near the Qanat Quartier in Doha.", price: "From $202", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/87b2a730c9abe649ea663293ad4ad895dd1a88b2129207799ff1b3484f5552ee.png" },
          },
          {
            title: "Practical Tips",
            content: "Bring a light jacket — the indoor winter theming is kept genuinely cold to maintain the effect.",
          },
        ],
        faqs: [
          { q: "Is Lusail Winter Wonderland worth it in Doha?", a: "Yes, it's a genuine novelty in Qatar's desert climate, and pairing it with the nearby Qanat Quartier makes for a fun half-day escape." },
        ],
      };

    case "is-snow-dunes-theme-park-worth-it-doha":
      return {
        title: "Is Snow Dunes Theme Park Worth It in Doha?",
        description: "An honest look at Snow Dunes, an indoor theme park with snow and ice attractions in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c68f1a560c90c8dd10072024bb8a468fcec1954a3cbab7a1c6ea3c839daf6482.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Snow Dunes is a genuine indoor snow and ice theme park, a fun novelty break from Doha's desert heat and a solid pick for families with kids wanting something different from the usual desert safari and city tour circuit.",
            tourCard: { slug: "doha-snow-dunes-theme-park-entry-ticket-with", title: "Doha Snow Dunes Theme Park Entry Ticket", description: "An entry ticket to Snow Dunes, an indoor snow and ice theme park in Doha.", price: "From $156", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c68f1a560c90c8dd10072024bb8a468fcec1954a3cbab7a1c6ea3c839daf6482.png" },
          },
          {
            title: "Practical Tips",
            content: "Bring warm clothing or rent it on-site, since the indoor temperature is kept genuinely cold to maintain the snow.",
          },
        ],
        faqs: [
          { q: "Is Snow Dunes theme park worth it in Doha?", a: "Yes, it's a fun, genuinely cold novelty break from the desert heat, especially good for families." },
        ],
      };

    case "is-education-city-tour-worth-it-doha":
      return {
        title: "Is the Guided Education City Tour Worth It in Doha?",
        description: "An honest look at the guided Education City tour, covering Qatar's striking university campus architecture.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c26efb6ff4208857f314ed9e483ddbcc2f691aa9c6acfe12bdac21eeabd9dc9d.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Education City's striking architecture, featuring campus buildings designed by globally recognized architects, offers a genuinely different kind of sightseeing from Doha's desert safaris and museums, with a guide adding real context to the design choices.",
            tourCard: { slug: "doha-guided-education-city-tour-featuring", title: "Doha Guided Education City Tour", description: "A guided tour of Education City's architecturally striking university campus in Doha.", price: "From $124", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c26efb6ff4208857f314ed9e483ddbcc2f691aa9c6acfe12bdac21eeabd9dc9d.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good pick specifically for travelers interested in architecture and design, since this is a genuinely different focus from Doha's usual sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the Education City tour worth it in Doha?", a: "Yes, for travelers interested in architecture, the campus's globally recognized building designs offer a genuinely different kind of sightseeing." },
        ],
      };

    case "is-desert-falls-water-park-worth-it-doha":
      return {
        title: "Is Desert Falls Water Park Worth It in Doha?",
        description: "An honest look at Desert Falls, a water park attraction offering a family-friendly break from desert sightseeing in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ff92f04b7bbda2687a60080e5c43e2e54ce7fa5348956efe3cb0a430482252d4.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A proper water park is a genuine change of pace from Doha's desert safaris and museum circuit, and it's a solid way to cool off and give kids a full active day while traveling with family.",
            tourCard: { slug: "doha-desert-falls-water-park-tour-entry-ticket", title: "Doha Desert Falls Water Park Entry Ticket", description: "An entry ticket to Desert Falls Water Park in Doha.", price: "From $195", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ff92f04b7bbda2687a60080e5c43e2e54ce7fa5348956efe3cb0a430482252d4.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring swimwear and sun protection — this is a genuine outdoor water park, not an indoor attraction.",
          },
        ],
        faqs: [
          { q: "Is Desert Falls Water Park worth it in Doha?", a: "Yes, it's a genuine change of pace from desert safaris and museums, and a solid family day to cool off." },
        ],
      };

    case "is-olioli-childrens-museum-worth-it-doha":
      return {
        title: "Is the OliOli Children's Museum Worth It in Doha?",
        description: "An honest look at the OliOli Children's Museum, a hands-on interactive museum for families in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/25d9cf6e2431b95d6c48042323f0a427178c34ecac1071c6a5ec845092294485.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "OliOli is a genuinely hands-on, play-based museum built for kids rather than a scaled-down version of an adult museum — a good indoor alternative to desert safaris or museum-circuit sightseeing when traveling with young children.",
            tourCard: { slug: "doha-olioli-children-museum-admission-tickets", title: "Doha: OliOli Children Museum Admission Tickets", description: "Admission tickets to the OliOli Children's Museum in Doha.", price: "From $17", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/25d9cf6e2431b95d6c48042323f0a427178c34ecac1071c6a5ec845092294485.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good indoor option on Doha's hottest days, when outdoor desert activities are less appealing for young kids.",
          },
        ],
        faqs: [
          { q: "Is OliOli Children's Museum worth it in Doha?", a: "Yes for families with young kids — it's genuinely hands-on and play-based, a good indoor alternative on hot days." },
        ],
      };

    case "is-souq-waqif-walking-tour-worth-it-doha":
      return {
        title: "Is the Souq Waqif Walking Tour Worth It in Doha?",
        description: "An honest look at the dedicated guided walking tour of Souq Waqif, Doha's restored traditional market.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8d75754e9ac2d6a1c6d446f0d2087cc1b4661b72a80564582d7e95f3334756cb.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A dedicated guide adds real context to Souq Waqif's spice stalls, textiles, and falconry shops that you'd miss wandering on your own, explaining the market's history and layout rather than just the general city tours that pass through briefly.",
            tourCard: { slug: "walking-tour-discover-souq-waqif", title: "Walking Tour: Discover Souq Waqif", description: "A dedicated guided walking tour of Souq Waqif market.", price: "From $33", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8d75754e9ac2d6a1c6d446f0d2087cc1b4661b72a80564582d7e95f3334756cb.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Evening visits are generally more atmospheric, once the heat breaks and the restaurant terraces fill up around the souq's lanes.",
          },
        ],
        faqs: [
          { q: "Is a dedicated Souq Waqif walking tour worth it?", a: "Yes if you want real context on the market's history and layout, beyond what a general city tour's brief stop covers." },
        ],
      };

    case "is-golden-hour-photography-tour-worth-it-doha":
      return {
        title: "Is the Doha Golden Hour & City Lights Photography Tour Worth It?",
        description: "An honest look at the private golden hour and city lights photography tour in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b7be895ccc42518bc475082367003f480c3742c091b993e7ae33b1284044c1d2.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This is built specifically around getting good photos — timed for golden hour and the city lights coming on after dark — rather than being a general sightseeing tour that happens to pass scenic spots, worth it for travelers who genuinely want strong photos of West Bay's skyline.",
            tourCard: { slug: "doha-private-golden-hour-city-lights-photography", title: "Doha: Private Golden Hour & City Lights Photography Tour", description: "A private photography tour timed for golden hour and city lights.", price: "From $33", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/b7be895ccc42518bc475082367003f480c3742c091b993e7ae33b1284044c1d2.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring your own camera if you have one beyond a phone — the guide can suggest spots and timing, but won't necessarily shoot for you.",
          },
        ],
        faqs: [
          { q: "Is the Doha golden hour photography tour worth it?", a: "Yes if good photos of the West Bay skyline are a real priority — it's specifically timed and planned around that, unlike a general sightseeing tour." },
        ],
      };

    case "is-layover-tour-worth-it-doha":
      return {
        title: "Is a Doha Layover Tour Worth It?",
        description: "An honest look at the 4-hour Doha layover tour covering Souq Waqif and top sights, built for transit passengers.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/27521727efc60a1bb3ac7dea1a706441b0ca3ae2eefbd96d3589284132372442.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Qatar Airways' hub status means many travelers have a long Doha layover without realizing they can leave the airport, and this tour is specifically built around that window — Souq Waqif and top sights, timed to get you back for your connecting flight with margin to spare.",
            tourCard: { slug: "doha-4-hour-layover-tour-of-souq-waqif-top", title: "Doha: 4-Hour Layover Tour of Souq Waqif & Top Sights", description: "A layover-specific tour covering Souq Waqif and top Doha sights.", price: "From $21", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/27521727efc60a1bb3ac7dea1a706441b0ca3ae2eefbd96d3589284132372442.png" },
          },
          {
            title: "Practical Tips",
            content: "Check your visa-on-arrival eligibility and confirm your layover window with the operator before booking — leaving the airport requires enough buffer time to clear immigration both ways." ,
          },
        ],
        faqs: [
          { q: "Can I leave Doha airport during a layover?", a: "Yes, many nationalities qualify for a visa on arrival, and this tour is specifically built around a layover window — just confirm your specific timing and eligibility first." },
          { q: "Is a Doha layover tour worth it?", a: "Yes if you have a long enough layover window — it turns dead airport time into a real taste of the city, timed to get you back for your connection." },
        ],
      };

    case "is-mushroom-rocks-serra-sculptures-tour-worth-it-doha":
      return {
        title: "Is the Mushroom Rocks & Serra Sculptures Tour Worth It in Doha?",
        description: "An honest look at the Mushroom Rocks and Richard Serra sculptures guided tour near Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5d66feb5a74356a866b941c3bd5df2542d900528f608354597bde874a6c688ed.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "The Mushroom Rocks are a genuinely unusual natural rock formation, and pairing them with Richard Serra's monumental steel sculptures installed nearby gives a striking contrast between natural and modern land art, worth it for travelers interested in Qatar's landscape and contemporary art scene beyond the usual museum visits.",
            tourCard: { slug: "doha-mushroom-rocks-serra-sculptures-guided-tour", title: "Doha: Mushroom Rocks & Serra Sculptures Guided Tour", description: "A guided tour of the Mushroom Rocks and Richard Serra sculptures near Doha.", price: "From $52", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/5d66feb5a74356a866b941c3bd5df2542d900528f608354597bde874a6c688ed.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring sun protection — both sites are outdoors with little shade, and the drive between them takes time out of the day.",
          },
        ],
        faqs: [
          { q: "Is the Mushroom Rocks and Serra Sculptures tour worth it in Doha?", a: "Yes, for a striking contrast between natural rock formations and monumental land art, beyond the usual museum circuit." },
        ],
      };

    case "is-aspire-park-zone-tour-worth-it-doha":
      return {
        title: "Is the Private Aspire Park & Aspire Zone Highlights Tour Worth It in Doha?",
        description: "An honest look at the private Aspire Park and Aspire Zone highlights tour in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bad78c8d92f33fee831a0b4de77eb5ae9dc91c75eb728b480bfe4248528bdb73.png",
        sections: [
          {
            title: "The Short Answer",
            content: "Aspire Park and the surrounding Aspire Zone sports complex, built for the 2006 Asian Games, give a genuinely different, green and recreational side of Doha, worth it for travelers who want a relaxed park walk and sports-city context rather than another souq or museum stop.",
            tourCard: { slug: "doha-private-aspire-park-aspire-zone-highlights", title: "Doha: Private Aspire Park & Aspire Zone Highlights Tour", description: "A private tour covering Aspire Park and the Aspire Zone sports complex.", price: "From $64", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bad78c8d92f33fee831a0b4de77eb5ae9dc91c75eb728b480bfe4248528bdb73.png" },
          },
          {
            title: "Practical Tips",
            content: "Go in the cooler morning or evening hours — the park is large and mostly uncovered, so midday heat makes it less pleasant.",
          },
        ],
        faqs: [
          { q: "Is the Aspire Park and Aspire Zone highlights tour worth it in Doha?", a: "Yes, for a relaxed, green side of the city with genuine sports-infrastructure history, distinct from the usual souq and museum sightseeing." },
        ],
      };

    case "is-museum-of-illusions-worth-it-doha":
      return {
        title: "Is the Museum of Illusions Worth It in Doha?",
        description: "An honest look at the family-friendly Museum of Illusions in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2619f3fe0ebf0c4ea4e5ef3638188b7bec5a8736666c439c9edaf798206cfe13.png",
        sections: [
          {
            title: "The Short Answer",
            content: "An indoor optical-illusion attraction aimed squarely at families and kids, worth it specifically as a fun, air-conditioned break from the heat and from the city's more historically-focused sightseeing, less essential if you're tight on time.",
            tourCard: { slug: "doha-family-friendly-museum-of-illusions-visit", title: "Doha: Family-Friendly Museum of Illusions Visit with Entry", description: "An entry ticket to the family-friendly Museum of Illusions in Doha.", price: "From $112", duration: "1.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2619f3fe0ebf0c4ea4e5ef3638188b7bec5a8736666c439c9edaf798206cfe13.png" },
          },
          {
            title: "Practical Tips",
            content: "A good slot for a midday heat break between outdoor sightseeing, especially with younger kids in the group.",
          },
        ],
        faqs: [
          { q: "Is the Museum of Illusions worth it in Doha?", a: "Yes, especially for families and kids wanting a fun indoor break from the heat — less essential if you're tight on time for headline sights." },
        ],
      };

    case "is-sunrise-photography-walk-worth-it-doha":
      return {
        title: "Is the Sunrise Photography Walk Worth It in Doha?",
        description: "An honest look at the sunrise photography walk in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Doha's skyline and waterfront photograph noticeably differently in the soft early light with none of the daytime crowds, worth it specifically for travelers serious about photography who want guidance on the best vantage points rather than guessing on their own.",
            tourCard: { slug: "doha-sunrise-photography-walk-with-hotel-pickup", title: "Doha: Sunrise Photography Walk with Hotel Pickup", description: "A guided sunrise photography walk with hotel pickup included.", price: "From $116", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring whatever camera gear you plan to use — a guide can point you to the best spots, but the early start is worth it mainly if you're genuinely interested in photography.",
          },
        ],
        faqs: [
          { q: "Is the sunrise photography walk worth it in Doha?", a: "Yes, specifically for travelers serious about photography — a guide gets you to the best vantage points in the softest light, before the daytime crowds." },
        ],
      };

    case "is-north-qatar-purple-island-tour-worth-it-doha":
      return {
        title: "Is the North Qatar Highlights: Forts, Villages & Purple Island Tour Worth It?",
        description: "An honest look at the North Qatar highlights tour covering forts, villages, and Purple Island.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This tour reaches further into North Qatar than the standard Al Zubarah fort day trip, adding fishing villages and the mangrove-lined Purple Island, worth it specifically for travelers who've already done the fort and want deeper regional coverage.",
            tourCard: { slug: "north-qatar-highlights-forts-villages-purple", title: "North Qatar Highlights: Forts, Villages & Purple Island", description: "A tour covering North Qatar's forts, fishing villages, and Purple Island.", price: "From $59", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear closed shoes with good grip for Purple Island's mangrove boardwalks, which can get muddy at low tide.",
          },
        ],
        faqs: [
          { q: "Is the North Qatar Purple Island tour worth it?", a: "Yes, specifically for travelers who've already seen Al Zubarah fort and want deeper coverage of the region's villages and mangroves." },
        ],
      };

    case "is-mia-park-kayaking-worth-it-doha":
      return {
        title: "Is Kayaking or Paddleboarding at MIA Park Worth It in Doha?",
        description: "An honest look at kayaking or paddleboarding at MIA Park in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Paddling the calm waters right beside the Museum of Islamic Art gives a genuinely different, active perspective on Doha's skyline, worth it specifically for travelers wanting a quick, low-effort water activity close to the city center rather than a longer boat cruise.",
            tourCard: { slug: "doha-kayaking-or-paddleboarding-at-mia-park", title: "Doha: Kayaking or Paddleboarding at MIA Park", description: "A kayaking or paddleboarding session at MIA Park in Doha.", price: "From $78", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book an early morning or evening slot to avoid the midday heat, since this is a short, exposed activity on open water.",
          },
        ],
        faqs: [
          { q: "Is kayaking at MIA Park worth it in Doha?", a: "Yes, for a quick, active way to see the skyline from the water close to the city center, without committing to a longer boat cruise." },
        ],
      };

    case "is-west-bay-parasailing-worth-it-doha":
      return {
        title: "Is West Bay Parasailing Worth It in Doha?",
        description: "An honest look at the West Bay parasailing experience up to 150 meters high in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Flying up to 150 meters over West Bay gives a genuinely different aerial view of Doha's skyline than any boat tour, worth it specifically for travelers wanting an adrenaline activity with a real skyline payoff rather than a jet ski or cruise alone.",
            tourCard: { slug: "west-bay-doha-parasailing-up-to-150-meters-high", title: "West Bay, Doha: Parasailing Up to 150 Meters High", description: "A parasailing flight over West Bay, Doha, up to 150 meters high.", price: "From $91", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book earlier in the day when winds tend to be calmer and more consistent for a smoother flight.",
          },
        ],
        faqs: [
          { q: "Is West Bay parasailing worth it in Doha?", a: "Yes, for a genuinely different aerial view of the skyline, with more adrenaline than a boat tour or jet ski alone." },
        ],
      };

    case "is-desert-moonlight-ride-worth-it-doha":
      return {
        title: "Is The Desert by Moonlight: Guided Ride with Tea & Stargazing Worth It?",
        description: "An honest look at the Desert by Moonlight guided ride with tea and stargazing in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This slower, nighttime desert experience trades the dune-bashing adrenaline of standard safaris for a calmer guided ride, tea, and genuine stargazing, worth it specifically for travelers wanting a peaceful desert evening rather than another high-energy ATV or dune-bashing tour.",
            tourCard: { slug: "the-desert-by-moonlight-guided-ride-with-tea", title: "The Desert by Moonlight: Guided Ride with Tea & Stargazing", description: "A guided moonlight desert ride with tea and stargazing.", price: "From $59", duration: "3.5 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/bd8f704142802d95324df891c9a998f43f6a93239eaba8fd824155dc435e3277.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a light jacket — desert nights cool down noticeably compared to Doha's daytime heat.",
          },
        ],
        faqs: [
          { q: "Is the Desert by Moonlight tour worth it in Doha?", a: "Yes, specifically for travelers wanting a calm, peaceful desert evening with real stargazing, rather than another high-energy dune-bashing tour." },
        ],
      };

    case "is-inland-sea-fishing-trip-worth-it-doha":
      return {
        title: "Is the Inland Sea Fishing Trip Worth It from Doha?",
        description: "An honest look at the inland sea fishing trip with transfers from Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/639c2bcbd1a393d1903787d4e3e04d807d82ef8abafda84b7e2ce3c52514ba1d.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Fishing in the Khor Al Adaid inland sea combines real angling with the area's striking dune-and-water scenery, worth it for travelers who want an active, outcome-based activity rather than just the standard inland sea sightseeing drive.",
            tourCard: { slug: "from-doha-inland-sea-fishing-trip-with-transfers", title: "From Doha: Inland Sea Fishing Trip with Transfers", description: "A fishing trip to the Khor Al Adaid inland sea with transfers from Doha.", price: "From $1320", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/639c2bcbd1a393d1903787d4e3e04d807d82ef8abafda84b7e2ce3c52514ba1d.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring sun protection — there's little shade at the inland sea and the day involves real time in open desert and water.",
          },
        ],
        faqs: [
          { q: "Is the inland sea fishing trip worth it from Doha?", a: "Yes, for travelers wanting an active, outcome-based activity at Khor Al Adaid rather than just a sightseeing drive." },
        ],
      };

    case "is-paratrike-sealine-worth-it-doha":
      return {
        title: "Is the Paratrike Flight Over Sealine Desert Worth It from Doha?",
        description: "An honest look at the paratrike flight over Sealine Desert from Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0419c7fd6ecd4c38d0a0419dab12b7c86b5efe639ac32cb84c8e64a47dd8e318.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Flying over Sealine Desert in a paratrike gives a genuinely different aerial perspective on the dunes than any ground-based desert safari, worth it for travelers wanting a real adrenaline activity rather than another 4x4 dune-bashing trip.",
            tourCard: { slug: "doha-paratrike-flight-over-sealine-desert-with", title: "Doha: Paratrike Flight over Sealine Desert with Pickup", description: "A paratrike flight over Sealine Desert with hotel pickup from Doha.", price: "From $546", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0419c7fd6ecd4c38d0a0419dab12b7c86b5efe639ac32cb84c8e64a47dd8e318.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Check the weight and health restrictions beforehand, since paratrike flights have stricter requirements than most desert activities.",
          },
        ],
        faqs: [
          { q: "Is the paratrike flight over Sealine Desert worth it from Doha?", a: "Yes, for a genuinely different aerial perspective on the dunes and real adrenaline beyond a standard 4x4 safari." },
        ],
      };

    case "is-skyline-soar-zipline-worth-it-doha":
      return {
        title: "Is the Skyline Soar Zipline Adventure Worth It in Qatar?",
        description: "An honest look at the Skyline Soar guided zipline adventure over Qatar.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9443985518b007595a690a05a5dfab9582bee933e3d114cd91793caa616aad63.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Qatar's zipline circuit gives a genuinely active, adrenaline-focused activity that's different from the country's usual desert-and-dhow lineup, worth it for travelers wanting a physical activity break between museum and city stops.",
            tourCard: { slug: "skyline-soar-guided-zipline-adventure-over-qatar", title: "Skyline Soar: Guided Zipline Adventure Over Qatar", description: "A guided zipline adventure over Qatar's landscape.", price: "From $650", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9443985518b007595a690a05a5dfab9582bee933e3d114cd91793caa616aad63.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear closed-toe shoes and clothes you can move in — ziplining involves a harness and some physical exertion between lines.",
          },
        ],
        faqs: [
          { q: "Is the Skyline Soar zipline adventure worth it in Qatar?", a: "Yes, for travelers wanting a genuinely active adrenaline break from the usual desert-and-dhow itinerary." },
        ],
      };

    case "is-guided-scuba-diving-worth-it-doha":
      return {
        title: "Is the Guided Scuba Diving Tour Worth It in Doha?",
        description: "An honest look at the guided scuba diving tour with boat ride in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/73f2821757ac2bc9217087a6efc00ff81507981530757b615b0ecf537d322a36.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A guided dive off a boat in the Gulf gives a genuine underwater look at Qatar's waters that most visitors never see, worth it for certified or beginner divers wanting an activity beyond the standard desert-and-city circuit.",
            tourCard: { slug: "doha-guided-scuba-diving-tour-with-boat-ride", title: "Doha: Guided Scuba Diving Tour with Boat Ride", description: "A guided scuba diving tour with boat ride in Doha.", price: "From $520", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/73f2821757ac2bc9217087a6efc00ff81507981530757b615b0ecf537d322a36.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask whether the dive suits beginners or requires certification, since offerings vary between operators.",
          },
        ],
        faqs: [
          { q: "Is the guided scuba diving tour worth it in Doha?", a: "Yes, for divers wanting a genuine underwater look at Qatar's Gulf waters beyond the standard desert-and-city circuit." },
        ],
      };

    case "is-3day-layover-dhow-desert-worth-it-doha":
      return {
        title: "Is the Doha 3-Day Layover Tour with Dhow Cruise & Desert Safari Worth It?",
        description: "An honest look at the 3-day Doha layover tour combining a dhow cruise and desert safari.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29ce3106589b9dbf316d96789fbbdd37da3fea6b261d2d7fedc1a18b0ffe6de0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A longer layover of several days is enough time to genuinely cover Doha's city highlights, a dhow cruise, and a desert safari in one organized package, worth it for travelers with an extended stopover who don't want to plan each day separately.",
            tourCard: { slug: "doha-3-day-layover-tour-with-dhow-cruise-desert", title: "Doha: 3-Day Layover Tour with Dhow Cruise & Desert Safari", description: "A 3-day layover tour combining a dhow cruise and desert safari in Doha.", price: "From $1945", duration: "3 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/29ce3106589b9dbf316d96789fbbdd37da3fea6b261d2d7fedc1a18b0ffe6de0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Confirm your visa and transit status allows multiple days outside the airport before booking, since rules vary by nationality.",
          },
        ],
        faqs: [
          { q: "Is the 3-day Doha layover tour worth it?", a: "Yes, for travelers with an extended stopover wanting the city, a dhow cruise, and a desert safari handled in one organized package." },
        ],
      };

    case "is-al-safliyah-island-yacht-cruise-worth-it-doha":
      return {
        title: "Is the Private Yacht Cruise to Al Safliyah Island Worth It?",
        description: "An honest look at the private yacht cruise to Al Safliyah Island from Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ac08123577acf4c69e7546a003c80510fa20796504fb46b128142701cc90093d.png",
        sections: [
          {
            title: "The Short Answer",
            content: "A private yacht to Al Safliyah Island gives a secluded, uncrowded stretch of Gulf coastline rarely covered by the standard dhow cruise routes, worth it for travelers wanting privacy and a quieter island stop rather than a shared boat tour.",
            tourCard: { slug: "qatar-private-yacht-cruise-to-al-safliyah-island", title: "Qatar Private Yacht Cruise to Al Safliyah Island with Pickup", description: "A private yacht cruise to the secluded Al Safliyah Island with pickup included.", price: "From $1052", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/ac08123577acf4c69e7546a003c80510fa20796504fb46b128142701cc90093d.png" },
          },
          {
            title: "Practical Tips",
            content: "Bring sun protection and water, since the island itself has minimal shade or facilities.",
          },
        ],
        faqs: [
          { q: "Is the Al Safliyah Island private yacht cruise worth it?", a: "Yes, for travelers wanting a secluded, uncrowded island stop and full privacy, rather than a shared dhow cruise route." },
        ],
      };

    case "is-family-fishing-boat-trip-worth-it-doha":
      return {
        title: "Is the Family Fishing Boat Trip with Transfers Worth It in Doha?",
        description: "An honest look at the family fishing boat trip with transfers in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f4997b10fa568c46b550cff7119430644b90348fc178417bab17350c93bd92d3.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A fishing boat trip built around families, with hotel transfers included, gives a relaxed, low-effort activity suited to mixed-age groups, worth it for travelers wanting genuine Gulf fishing without arranging a private charter themselves.",
            tourCard: { slug: "doha-family-fishing-boat-trip-with-transfers", title: "Doha: Family Fishing Boat Trip with Transfers", description: "A family-friendly fishing boat trip with hotel transfers in Doha.", price: "From $962", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f4997b10fa568c46b550cff7119430644b90348fc178417bab17350c93bd92d3.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask about shade and seating options on the boat if traveling with young children or older relatives.",
          },
        ],
        faqs: [
          { q: "Is the family fishing boat trip worth it in Doha?", a: "Yes, for families wanting a relaxed, low-effort fishing activity with transfers handled, without arranging a private charter themselves." },
        ],
      };

    case "is-special-museums-full-day-tour-worth-it-doha":
      return {
        title: "Is the Special Museums Full-Day Tour Worth It in Doha?",
        description: "An honest look at the Special Museums full-day tour in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d9ebb414b97cad5cb515864a1a5960234baa4bbda65289a76fa31192f0041427.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "A dedicated full day across several of Doha's museums goes deeper than the quick MIA-and-souq stop most city tours fit in, worth it specifically for travelers with a genuine interest in the collections rather than a photo-stop visit.",
            tourCard: { slug: "special-museums-full-day-tour", title: "Special Museums Full-Day Tour", description: "A full-day tour across several of Doha's museums.", price: "From $520", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d9ebb414b97cad5cb515864a1a5960234baa4bbda65289a76fa31192f0041427.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Check each museum's opening days in advance, since some of Doha's smaller museums close on specific weekdays.",
          },
        ],
        faqs: [
          { q: "Is the Special Museums full-day tour worth it in Doha?", a: "Yes, specifically for travelers with a genuine interest in the collections, going deeper than a quick single-museum stop." },
        ],
      };

    case "is-flyboarding-worth-it-doha":
      return {
        title: "Is Flyboarding Worth It in Doha?",
        description: "An honest look at Doha's flyboarding experience, a water-propelled aerial thrill with an instructor.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/baa89e63a24abd1c3187cbb95e8b6a3337d0b6900761c44faf0a3c99e894c128.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Flyboarding uses water jets to lift you above the sea surface, giving a genuinely unique aerial thrill distinct from Doha's usual desert and dhow activities, worth it for travelers wanting a real adrenaline rush on the water.",
            tourCard: { slug: "doha-flyboarding-experience-with-instructor", title: "Doha Flyboarding Experience with Instructor", description: "A water-jet flyboarding experience with an instructor in Doha.", price: "From $454", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/baa89e63a24abd1c3187cbb95e8b6a3337d0b6900761c44faf0a3c99e894c128.jpg" },
          },
          {
            title: "Practical Tips",
            content: "No prior experience is needed — a qualified instructor builds up the lift gradually, so first-timers genuinely do fine." },
        ],
        faqs: [
          { q: "Is flyboarding worth it in Doha?", a: "Yes, for a genuinely unique water-based aerial thrill, distinct from the city's usual desert and dhow cruise activities." }
        ],
      };

    case "is-jetboat-ride-worth-it-doha":
      return {
        title: "Is the Jetboat Ride Worth It in Doha?",
        description: "An honest look at Doha's jetboat ride with hotel pickup and snacks, a high-speed alternative to the city's leisurely dhow cruises.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8bc36519fc12ef460fafa8697271d6d6e94a82180d9079fee6417863fa746ea2.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A jetboat gives a genuinely fast-paced, high-energy view of Doha's skyline and coastline, a real contrast to the slow, scenic pace of the city's traditional dhow cruises, worth it for travelers wanting speed and excitement on the water.",
            tourCard: { slug: "doha-jetboat-ride-with-hotel-pickup-and-snacks", title: "Doha: Jetboat Ride with Hotel Pickup and Snacks", description: "A high-speed jetboat ride with hotel pickup and snacks included.", price: "From $519", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/8bc36519fc12ef460fafa8697271d6d6e94a82180d9079fee6417863fa746ea2.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Secure loose items before boarding — this genuinely moves fast, unlike the city's leisurely dhow cruise options." },
        ],
        faqs: [
          { q: "Is the jetboat ride worth it in Doha?", a: "Yes, for travelers wanting a genuinely fast-paced, high-energy alternative to the city's slower, traditional dhow cruises." }
        ],
      };

    case "is-horse-riding-desert-worth-it-doha":
      return {
        title: "Is the Horse Riding Experience in the Desert Worth It in Doha?",
        description: "An honest look at horse riding in the Qatari desert, a quieter land-based alternative to Doha's dune-bashing safaris.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2a69f1aa0e16345aeae77d51a34cb1ab47d952e7ed3d445585fdbc81606c5ab1.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding a horse through the dunes gives a genuinely quieter, more traditional way to experience Qatar's desert landscape than a 4x4 dune-bashing safari, worth it for travelers wanting a calmer, more scenic pace through the sand.",
            tourCard: { slug: "doha-horse-riding-experience-in-the-desert-of", title: "Doha: Horse Riding Experience in the Desert of Qatar", description: "A horse riding experience through the Qatari desert.", price: "From $468", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/2a69f1aa0e16345aeae77d51a34cb1ab47d952e7ed3d445585fdbc81606c5ab1.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "No prior riding experience is typically needed, but confirm skill expectations with the operator beforehand." },
        ],
        faqs: [
          { q: "Is horse riding in the desert worth it in Doha?", a: "Yes, for a genuinely quieter, more traditional way to experience the dunes than a 4x4 dune-bashing safari." }
        ],
      };

    case "is-wakeboarding-worth-it-doha":
      return {
        title: "Is Wakeboarding Worth It in Doha?",
        description: "An honest look at Doha's wakeboarding experience with an instructor, a watersport alternative to the city's calmer boat cruises.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7f472c5e6d611289fe42a9ccc28052ca8d9235bccdc46bc0303c10b21e4a45c6.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Wakeboarding with a real instructor gives a genuine active watersport option distinct from Doha's usual leisurely boat cruises, worth it specifically for travelers wanting a physical, skill-based activity on the water rather than a relaxed sightseeing cruise.",
            tourCard: { slug: "doha-wakeboarding-experience-with-instructor", title: "Doha: Wakeboarding Experience with Instructor", description: "A wakeboarding experience with a qualified instructor in Doha.", price: "From $389", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/7f472c5e6d611289fe42a9ccc28052ca8d9235bccdc46bc0303c10b21e4a45c6.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Expect a genuine learning curve even with instruction — don't expect to stand up on the first few attempts." },
        ],
        faqs: [
          { q: "Is wakeboarding worth it in Doha?", a: "Yes, for travelers wanting a genuinely active, skill-based watersport, distinct from the city's usual relaxed boat cruises." }
        ],
      };

    case "is-974-cruises-houseboat-worth-it-doha":
      return {
        title: "Is the 974 Cruises Private Houseboat Sailing Worth It in Doha?",
        description: "An honest look at the 974 Cruises private sailing and sea views houseboat experience in Doha.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c2a5ce2dffe441474e994d9d17746b47cb44acd259005414736022e77d93fb73.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A private houseboat sailing gives a genuinely more relaxed, intimate way to see Doha's coastline than a shared dhow cruise, worth it for travelers or small groups wanting privacy and a slower pace on the water.",
            tourCard: { slug: "doha-private-sailing-sea-views-by-974-cruises", title: "Doha: Private Sailing & Sea Views by 974 Cruises Houseboats", description: "A private houseboat sailing experience with sea views in Doha.", price: "From $390", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/c2a5ce2dffe441474e994d9d17746b47cb44acd259005414736022e77d93fb73.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A genuinely good pick for couples or small groups wanting privacy that a shared dhow cruise doesn't offer." },
        ],
        faqs: [
          { q: "Is the 974 Cruises private houseboat sailing worth it in Doha?", a: "Yes, for travelers or small groups wanting a genuinely more private, relaxed alternative to a shared dhow cruise." }
        ],
      };

    case "is-zubarah-film-city-combo-worth-it-doha":
      return {
        title: "Is the Ultimate North-West Combo Tour: From Zubarah to Film City Worth It?",
        description: "An honest look at Qatar's combo tour covering Zubarah's UNESCO ruins and the quirky Film City desert set.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuine historical depth alongside a quirky photo stop — Zubarah is a UNESCO-listed archaeological site with real 18th-century ruins, while Film City is an artificial desert movie set, giving two completely different kinds of 'ancient' in one day.",
            tourCard: { slug: "ultimate-north-west-combo-tour-from-zubarah-to", title: "Ultimate North-West Combo Tour: From Zubarah to Film City", description: "A combo tour covering Zubarah's UNESCO ruins and the Film City desert set in Qatar.", price: "From $390", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a camera specifically for Film City — the artificial ruins are built purely for photogenic effect and make for genuinely striking shots.",
          },
        ],
        faqs: [
          { q: "Is the Zubarah to Film City combo tour worth it in Qatar?", a: "Yes, for travelers wanting both genuine UNESCO-listed history and a quirky, photogenic artificial desert set in one day." },
        ],
      };

    case "is-german-speaking-guide-tour-worth-it-doha":
      return {
        title: "Is the Doha Highlights Tour with a German-Speaking Guide Worth It?",
        description: "An honest look at Doha's highlights tour led by a German-speaking guide.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, specifically for German-speaking travelers who want to avoid the language barrier — this covers Doha's main highlights with a guide who explains everything in German rather than through English or translation.",
            tourCard: { slug: "doha-highlights-tour-with-german-speaking-tour", title: "Doha Highlights tour with German speaking Tour Guide", description: "A Doha highlights tour led by a German-speaking guide.", price: "From $390", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book this specific listing rather than a standard tour if having a German-speaking guide genuinely matters to your experience.",
          },
        ],
        faqs: [
          { q: "Is the German-speaking guide tour worth it in Doha?", a: "Yes, for German-speaking travelers wanting Doha's highlights explained without a language barrier." },
        ],
      };

    case "is-self-drive-buggy-desert-safari-worth-it-doha":
      return {
        title: "Is the Qatar Self-Drive Buggy Desert Safari from Dunes to the Sea Worth It?",
        description: "An honest look at Qatar's self-drive buggy desert safari, from the dunes to the sea.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to drive yourself rather than be a passenger — this gives you direct control of a buggy across the route from the dunes to the sea, a more hands-on, active alternative to the standard chauffeured dune-bashing 4x4 safari.",
            tourCard: { slug: "qatar-self-drive-buggy-desert-safari-from-dunes", title: "Qatar: Self-Drive Buggy Desert Safari from Dunes to the Sea", description: "A self-drive buggy desert safari in Qatar, from the dunes to the sea.", price: "From $384", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Check license and age requirements in advance, since self-drive vehicles often have stricter requirements than being a passenger.",
          },
        ],
        faqs: [
          { q: "Is the self-drive buggy desert safari worth it in Qatar?", a: "Yes, for travelers wanting direct, hands-on control rather than being a passenger in a chauffeured 4x4." },
        ],
      };

    case "is-city-tour-souq-waqif-katara-worth-it-doha":
      return {
        title: "Is the Private City Tour with Souq Waqif & Katara Village Worth It in Doha?",
        description: "An honest look at the half-day private Doha city tour combining Souq Waqif and Katara Cultural Village.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e082622f454b984190532172f40789abedbb6ea9cebb03d3e304bae36f8c9f97.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want Doha's traditional and modern cultural sides in one outing — Souq Waqif's bustling traditional market and Katara Cultural Village's amphitheater and galleries give real contrast in a single half-day.",
            tourCard: { slug: "doha-private-city-tour-with-souq-waqif-katara", title: "Doha: Private City Tour with Souq Waqif & Katara Village", description: "A half-day private Doha city tour combining Souq Waqif and Katara Cultural Village.", price: "From $585", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e082622f454b984190532172f40789abedbb6ea9cebb03d3e304bae36f8c9f97.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Evening visits to Souq Waqif are genuinely livelier, with more stalls and foot traffic than during the day.",
          },
        ],
        faqs: [
          { q: "Is the city tour with Souq Waqif and Katara Village worth it in Doha?", a: "Yes, for travelers wanting both Doha's traditional market culture and its modern cultural village in one half-day." },
        ],
      };

    case "is-grand-tour-art-history-nature-worth-it-doha":
      return {
        title: "Is the Qatar Full-Day Grand Tour of Art, History & Nature Worth It?",
        description: "An honest look at the full-day Qatar tour combining art, history, and nature, including the Shahaniyah Camel Race Track.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/55fd43413fdffcaca8f9775ada55b6925f4431eada6fb3c64f9eda7ce35c7407.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuine variety beyond the usual desert-safari-plus-city-tour formula — stopping at the Shahaniyah Camel Race Track alongside art and history sites gives this full-day tour a distinctly different structure from Doha's more generic combo tours.",
            tourCard: { slug: "qatar-full-day-grand-tour-of-art-history-nature", title: "Qatar: Full-Day Grand Tour of Art, History & Nature", description: "A full-day Qatar tour combining art, history, and nature, including the Shahaniyah Camel Race Track.", price: "From $479", duration: "8 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/55fd43413fdffcaca8f9775ada55b6925f4431eada6fb3c64f9eda7ce35c7407.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Camel race track visits depend on training schedules, so ask your guide whether camels are likely to be out and training on your date.",
          },
        ],
        faqs: [
          { q: "Is the grand tour of art, history and nature worth it in Qatar?", a: "Yes, for travelers wanting genuine variety beyond the usual desert-safari-plus-city-tour formula, including a camel race track stop." },
        ],
      };

    default:
      return null;
  }
}
