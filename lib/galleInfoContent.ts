// Galle authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getGalleInfoContent() -> getCityInfoContent().
//
// Every tourCard slug is taken from the live tour list for this city.
import type { CityInfoData } from './cityInfoContent';

export function getGalleInfoContent(slug: string): CityInfoData | null {
  switch (slug) {
    case "galle-fort-guide":
      return {
        title: "Galle Fort: What to See, When to Walk the Ramparts and How Long It Takes",
        seoTitle: "Galle Fort Guide, Sri Lanka",
        description: "A 1663 Dutch walled town that people still live in: the ramparts, the lighthouse, the streets worth walking, and the two hours it actually needs.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
        fastFacts: [
          { icon: "ticket", label: "Entry", value: "Free — it is a living town, not a site" },
          { icon: "clock", label: "Time needed", value: "2-3 hours to walk it properly" },
          { icon: "clock", label: "Best time", value: "Late afternoon — the ramparts face west" },
          { icon: "info", label: "Built", value: "Portuguese 1588, rebuilt by the Dutch from 1649" },
          { icon: "landmark", label: "UNESCO listed", value: "Since 1988" },
          { icon: "map", label: "From Colombo", value: "125 km, about 2 hours on the E01 expressway" },
        ],
        sections: [
          {
            title: "Galle Fort: What to See, When to Walk the Ramparts and How Long It Takes",
            icon: "landmark",
            content: "Galle Fort is a walled town of about 52 hectares on a promontory on Sri Lanka's south coast, and the thing that makes it unusual is not the walls but the fact that people never left. It is not a preserved ruin or a museum site. It is a functioning neighbourhood with houses, schools, mosques, a working court, and roughly four hundred families living inside the ramparts.\n\nThe Portuguese built the first fortifications in 1588. The Dutch took Galle in 1640 and rebuilt it properly from 1649, and what stands today is essentially their work: bastions with Dutch names, a grid of streets, a drainage system that used the tide to flush the sewers, and warehouses built to hold cinnamon.\n\nThe British took it in 1796 and largely left it alone, which is why the Dutch layout survives so completely. UNESCO listed it in 1988 as the best-preserved example of a European fortified city in South and Southeast Asia.\n\nThe 2004 tsunami hit the coast around Galle hard and killed thousands in the town outside. Inside the ramparts, the Dutch walls held and the fort was largely undamaged — a four-hundred-year-old piece of engineering doing exactly what it was built for.\n\nThere is no ticket. You walk in.",
            tourCard: {
              slug: "galle-countryside-cycling-tour-through-villages-paddy-fields",
              title: "Galle Countryside Cycling Tour through Villages, Paddy Fields and Plantations",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 84.5",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
            },
          },
          {
            title: "The ramparts, and when to walk them",
            icon: "sunset",
            content: "The rampart walk is the thing to do, and the timing matters more than the route. The walls run roughly two kilometres around the promontory, they are walkable almost the whole way, and the western section faces the sea.\n\nGo late in the afternoon. The ramparts catch the sea breeze, the light is on the walls rather than behind them, and the sunset from the western bastions is the best in southern Sri Lanka. This is also when the town comes out — local families, cricket on the grass by the lighthouse, boys jumping off the walls into the sea at Flag Rock.\n\nStart at the main gate and go clockwise: Sun Bastion, Star Bastion and Moon Bastion on the landward side, then Aeolus, Clippenberg and Neptune along the sea, then Triton, Flag Rock and the lighthouse on the southern point.\n\nAn hour at a slow pace. There is no railing on much of it and the drop is real, so watch children.\n\nThe cliff jumpers at Flag Rock will jump for a tip. It is genuinely dangerous — the water is shallow and rocky in places — and paying for it is your call.",
            tourCard: {
              slug: "galle-countryside-cycling-tour-through-villages-paddy-fields",
              title: "Galle Countryside Cycling Tour through Villages, Paddy Fields and Plantations",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 84.5",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
            },
          },
          {
            title: "Inside the walls",
            icon: "map",
            content: "The streets are a grid and the whole town is walkable in an afternoon, but the pleasure is in wandering rather than ticking off.\n\nThe lighthouse at the southern point, built in 1939, is the most photographed thing in Sri Lanka after the Nine Arch Bridge. You cannot go up it.\n\nThe Dutch Reformed Church, from 1755, has a floor paved with gravestones moved from an older cemetery — you walk on seventeenth-century Dutch names. The Meeran Mosque next to the lighthouse is a striking white building that looks Portuguese-baroque and is entirely a mosque; Galle has had a Muslim community since Arab traders used the port centuries before the Europeans arrived.\n\nThe Maritime Archaeology Museum in a Dutch warehouse is small and good on the wrecks off this coast. The National Museum in the old Dutch commander's house is modest.\n\nPedlar Street, Church Street and Leyn Baan Street have the boutiques, galleries and cafés — Galle Fort is now expensive by Sri Lankan standards and knows it. The residential lanes behind them are where the town is still a town.",
            tourCard: {
              slug: "hikkaduwa-reef-scuba-diving-session",
              title: "Hikkaduwa Reef Scuba Diving Session",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 127.78",
              duration: "3 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg",
            },
          },
          {
            title: "How long, and what it costs",
            icon: "clock",
            content: "Two to three hours covers the fort properly: an hour on the ramparts, an hour in the streets, and time for a coffee. People who allow half a day are rarely sorry; people who allow forty minutes see a wall and a lighthouse.\n\nThere is no entrance fee to the fort itself. The museums charge small amounts. Guides offer their services at the main gate and a good one is worth it — the Dutch history and the details of the drainage, the bastions and the church floor are not signed.\n\nStaying inside the walls is a genuinely different experience from visiting, and it is the reason to give Galle a night rather than an afternoon. The town empties of day-trippers around five, and the couple of hours after that, with the light going and the streets quiet, is when the fort is at its best. Accommodation inside is boutique and priced accordingly; there are cheaper options immediately outside.\n\nAs a day trip from Colombo it is two hours each way on the expressway, which makes it comfortably doable and usually paired with the Madu River mangroves or a turtle hatchery on the way back.",
            tourCard: {
              slug: "galle-countryside-cycling-tour-through-villages-paddy-fields",
              title: "Galle Countryside Cycling Tour through Villages, Paddy Fields and Plantations",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 84.5",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
            },
          },
          {
            title: "Beyond the walls",
            icon: "waves",
            content: "Most visitors see the fort and leave, which misses the point of this coast.\n\nThe countryside directly behind Galle is paddy, cinnamon smallholdings and rubber, threaded with lanes that carry almost no traffic. A morning cycling through it is the best half-day available here and shows you a working landscape rather than a preserved one.\n\nUnawatuna, five kilometres east, is the nearest swimming beach and is developed. Jungle Beach beyond it is smaller and quieter. Hikkaduwa, twenty kilometres north, has the reef and the dive schools — coral in poor condition compared to thirty years ago, but a genuine reef nonetheless, with turtles reliably present.\n\nMirissa, forty minutes east, is where the [whale](/sri-lanka/galle/mirissa-whale-watching-guide) boats go out between November and April. Blue whales pass close to shore here and the trips leave at 6.30am.\n\nThe stilt fishermen on this stretch now pose for money rather than fish. Worth photographing, not worth believing.",
            tourCard: {
              slug: "mirissa-whale-dolphin-watching-boat-trip-breakfast",
              title: "Mirissa Whale and Dolphin Watching Boat Trip with Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 28.85",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369139/asiabylocals/tours/mirissa-whale-dolphin-watching-cruise-with-geeth-s-crew/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "Is there an entrance fee for Galle Fort?", a: "No. It is a living town of about four hundred families, not a heritage site with a gate. You walk in. The small museums inside charge modestly." },
          { q: "How long do you need at Galle Fort?", a: "Two to three hours: an hour on the ramparts, an hour in the streets and time for a coffee. A night inside the walls is better still — the day-trippers leave around five and the following two hours are when the fort is at its best." },
          { q: "What is the best time of day to visit Galle Fort?", a: "Late afternoon. The ramparts face west, so they catch the breeze and the light, the sunset from the western bastions is the best on the south coast, and that is when local families come out onto the walls." },
          { q: "Who built Galle Fort?", a: "The Portuguese fortified it in 1588; the Dutch took Galle in 1640 and rebuilt it properly from 1649, and what stands today is essentially their work. The British took it in 1796 and largely left it alone, which is why the Dutch layout survives so completely." },
          { q: "Did the 2004 tsunami damage Galle Fort?", a: "The coast around Galle was hit hard and thousands died in the town outside the walls. Inside, the Dutch ramparts held and the fort was largely undamaged — a four-hundred-year-old piece of engineering doing what it was built for." },
          { q: "Can you climb the Galle lighthouse?", a: "No, it is not open to visitors. Built in 1939 at the southern point of the fort, it is the most photographed structure in Sri Lanka after the Nine Arch Bridge, and photographing it is what people do." },
          { q: "Can you do Galle as a day trip from Colombo?", a: "Yes — 125 km and about two hours each way on the E01 expressway, which is the easiest major day trip out of the capital. Most trips pair it with the Madu River mangroves or a turtle hatchery on the way back." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is there an entrance fee for Galle Fort?", acceptedAnswer: { "@type": "Answer", text: "No. It is a living town of about four hundred families, not a heritage site with a gate. You walk in. The small museums inside charge modestly." } },
            { "@type": "Question", name: "How long do you need at Galle Fort?", acceptedAnswer: { "@type": "Answer", text: "Two to three hours: an hour on the ramparts, an hour in the streets and time for a coffee. A night inside the walls is better still — the day-trippers leave around five and the following two hours are when the fort is at its best." } },
            { "@type": "Question", name: "What is the best time of day to visit Galle Fort?", acceptedAnswer: { "@type": "Answer", text: "Late afternoon. The ramparts face west, so they catch the breeze and the light, the sunset from the western bastions is the best on the south coast, and that is when local families come out onto the walls." } },
            { "@type": "Question", name: "Who built Galle Fort?", acceptedAnswer: { "@type": "Answer", text: "The Portuguese fortified it in 1588; the Dutch took Galle in 1640 and rebuilt it properly from 1649, and what stands today is essentially their work. The British took it in 1796 and largely left it alone, which is why the Dutch layout survives so completely." } },
            { "@type": "Question", name: "Did the 2004 tsunami damage Galle Fort?", acceptedAnswer: { "@type": "Answer", text: "The coast around Galle was hit hard and thousands died in the town outside the walls. Inside, the Dutch ramparts held and the fort was largely undamaged — a four-hundred-year-old piece of engineering doing what it was built for." } },
            { "@type": "Question", name: "Can you climb the Galle lighthouse?", acceptedAnswer: { "@type": "Answer", text: "No, it is not open to visitors. Built in 1939 at the southern point of the fort, it is the most photographed structure in Sri Lanka after the Nine Arch Bridge, and photographing it is what people do." } },
            { "@type": "Question", name: "Can you do Galle as a day trip from Colombo?", acceptedAnswer: { "@type": "Answer", text: "Yes — 125 km and about two hours each way on the E01 expressway, which is the easiest major day trip out of the capital. Most trips pair it with the Madu River mangroves or a turtle hatchery on the way back." } },
          ],
        },
      };

    case "mirissa-whale-watching-guide":
      return {
        title: "Whale Watching at Mirissa: Season, Boats and Honest Odds",
        seoTitle: "Mirissa Whale Watching Guide",
        description: "Blue whales pass within a few kilometres of Mirissa from November to April. When to go, what a responsible operator looks like, and what the trip is really like.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369139/asiabylocals/tours/mirissa-whale-dolphin-watching-cruise-with-geeth-s-crew/img0.jpg",
        fastFacts: [
          { icon: "calendar-days", label: "Season", value: "Roughly November to April" },
          { icon: "clock", label: "Departure", value: "6.00-6.30am; back by about 11am" },
          { icon: "info", label: "Main species", value: "Blue whales and sperm whales; spinner dolphins in numbers" },
          { icon: "info", label: "Sighting rate in season", value: "High but never guaranteed" },
          { icon: "waves", label: "Sea state", value: "Real swell — take a tablet an hour before boarding" },
          { icon: "info", label: "Legal minimum distance", value: "Boats should stay 100 m from a whale" },
        ],
        sections: [
          {
            title: "Whale Watching at Mirissa: Season, Boats and Honest Odds",
            icon: "waves",
            content: "The continental shelf comes unusually close to shore off Sri Lanka's southern tip, which puts deep water within a few kilometres of Mirissa. Blue whales — the largest animal that has ever lived — pass along that edge on migration, and a resident population appears to stay in the area. Sperm whales, Bryde's whales and enormous pods of spinner dolphins use the same water.\n\nThat proximity is why Mirissa works. In most of the world, seeing a blue whale means a long offshore trip and low odds. Here the boats are often in position within an hour of leaving harbour.\n\nThe season is roughly November to April, when the southwest monsoon is not churning this coast. Outside those months the sea is rough, most operators stop running, and the ones that do not are taking small boats into water they should not be in.\n\nSighting rates in season are high — most operators report success on the large majority of trips — but nothing is guaranteed, and a boat that promises a whale is promising something it cannot control. Some operators offer a free repeat trip instead, which is the honest version of the same reassurance.",
            tourCard: {
              slug: "mirissa-whale-dolphin-watching-boat-trip-breakfast",
              title: "Mirissa Whale and Dolphin Watching Boat Trip with Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 28.85",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369139/asiabylocals/tours/mirissa-whale-dolphin-watching-cruise-with-geeth-s-crew/img0.jpg",
            },
          },
          {
            title: "What the trip is actually like",
            icon: "clock",
            content: "Boats leave Mirissa harbour between 6 and 6.30 in the morning and are typically back between 10 and 11. You are collected from your hotel earlier than that.\n\nThe first hour is the run out to the shelf edge. Then the boat slows and everybody scans, which can go on for a while — the reality of a whale trip is a lot of open water, and the sighting, when it comes, is a blow on the horizon before it is anything else. A blue whale surfaces to breathe several times over a few minutes and then dives, and the fluke coming up as it goes down is the shot everybody wants.\n\nDolphins are more reliable and more immediate: spinner pods here number in the hundreds and will ride the bow.\n\nBreakfast and water are usually included. Life jackets should be.\n\nThe swell off this coast is real and the boats are not large. Seasickness is common enough that operators carry bags as standard. Take a tablet an hour before boarding rather than when you start feeling it, sit outside and low, and look at the horizon.",
            tourCard: {
              slug: "mirissa-whale-dolphin-watching-boat-trip-breakfast",
              title: "Mirissa Whale and Dolphin Watching Boat Trip with Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 28.85",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369139/asiabylocals/tours/mirissa-whale-dolphin-watching-cruise-with-geeth-s-crew/img0.jpg",
            },
          },
          {
            title: "Choosing an operator, and the crowding problem",
            icon: "info",
            content: "This is the part that deserves care. Mirissa's whale watching grew fast and the regulation has not entirely kept up. On a busy morning in season, twenty or more boats can converge on the same animal.\n\nSri Lankan guidelines require boats to stay at least 100 metres from a whale, to approach from the side rather than head-on, and not to cut across an animal's path. Plenty of operators observe this. Some do not, and there have been documented incidents of boats crowding and even striking whales off this coast.\n\nWhat to look for: a smaller boat with a limited passenger count rather than a packed one; a stated commitment to the distance rules; a naturalist on board rather than only a skipper; and an operator who talks about a free second trip rather than a guarantee.\n\nWhat to do on board: if your boat is racing others or pushing close, say so. Paying passengers asking a skipper to back off works more often than people expect.\n\nAvoid the boats that leave latest and are cheapest. They are usually the most crowded and the most aggressive, because they are behind.",
            tourCard: {
              slug: "mirissa-whale-dolphin-watching-boat-trip-breakfast",
              title: "Mirissa Whale and Dolphin Watching Boat Trip with Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 28.85",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369139/asiabylocals/tours/mirissa-whale-dolphin-watching-cruise-with-geeth-s-crew/img0.jpg",
            },
          },
          {
            title: "Season by season, and the alternative",
            icon: "calendar-days",
            content: "November and December are the start, with numbers building. January to March is the reliable core of the season, with the calmest sea and the best odds. April is the tail end and still good.\n\nFrom May to September the southwest monsoon makes this coast rough and most operators stop. This is the correct time to be on the east coast instead: Trincomalee runs blue whale trips from roughly May to September, in the season that is the mirror of Mirissa's, and it is far less crowded.\n\nIf you are on the south coast outside the season and want to be on the water, the reef at Hikkaduwa and the dive sites along this coast are the alternative, though the sea is rough there too in the monsoon.\n\nOne planning note: Mirissa is a forty-minute drive east of Galle and about two and a half hours from Colombo airport on the expressway. Since the boats leave at six, staying in Mirissa or Weligama the night before is effectively required — day-tripping from Galle means leaving at five.",
            tourCard: {
              slug: "hikkaduwa-reef-scuba-diving-session",
              title: "Hikkaduwa Reef Scuba Diving Session",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 127.78",
              duration: "3 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "When is whale watching season in Mirissa?", a: "Roughly November to April, when the southwest monsoon is not churning the south coast. January to March is the reliable core, with the calmest sea. From May to September most operators stop running and Trincomalee on the east coast takes over." },
          { q: "What time do the whale boats leave Mirissa?", a: "Between 6 and 6.30am, back between 10 and 11. Hotel pickup is earlier. Since the boats go at dawn, staying in Mirissa or Weligama the night before is effectively required." },
          { q: "Are whale sightings guaranteed at Mirissa?", a: "No, and an operator promising one is promising something they cannot control. Sighting rates in season are high, and the honest operators offer a free repeat trip rather than a guarantee." },
          { q: "How do I choose an ethical whale watching operator?", a: "Look for a smaller boat with limited passengers, a stated commitment to the 100-metre distance rule, a naturalist on board rather than only a skipper, and a free second trip rather than a guarantee. Avoid the cheapest, latest-departing boats — they are the most crowded and the most aggressive." },
          { q: "Is the sea rough at Mirissa?", a: "The swell is real and the boats are not large. Seasickness is common enough that operators carry bags as standard. Take a tablet an hour before boarding rather than when symptoms start, sit outside and low, and watch the horizon." },
          { q: "What will I see besides whales?", a: "Spinner dolphins in pods that can number in the hundreds, and they will ride the bow — more reliable and more immediate than the whales. Sperm whales and Bryde's whales also use this water alongside the blue whales." },
          { q: "Why are blue whales so close to shore at Mirissa?", a: "The continental shelf comes unusually close to Sri Lanka's southern tip, putting deep water within a few kilometres of the coast. Elsewhere in the world seeing a blue whale means a long offshore trip; here boats are often in position within an hour of leaving harbour." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "When is whale watching season in Mirissa?", acceptedAnswer: { "@type": "Answer", text: "Roughly November to April, when the southwest monsoon is not churning the south coast. January to March is the reliable core, with the calmest sea. From May to September most operators stop running and Trincomalee on the east coast takes over." } },
            { "@type": "Question", name: "What time do the whale boats leave Mirissa?", acceptedAnswer: { "@type": "Answer", text: "Between 6 and 6.30am, back between 10 and 11. Hotel pickup is earlier. Since the boats go at dawn, staying in Mirissa or Weligama the night before is effectively required." } },
            { "@type": "Question", name: "Are whale sightings guaranteed at Mirissa?", acceptedAnswer: { "@type": "Answer", text: "No, and an operator promising one is promising something they cannot control. Sighting rates in season are high, and the honest operators offer a free repeat trip rather than a guarantee." } },
            { "@type": "Question", name: "How do I choose an ethical whale watching operator?", acceptedAnswer: { "@type": "Answer", text: "Look for a smaller boat with limited passengers, a stated commitment to the 100-metre distance rule, a naturalist on board rather than only a skipper, and a free second trip rather than a guarantee. Avoid the cheapest, latest-departing boats — they are the most crowded and the most aggressive." } },
            { "@type": "Question", name: "Is the sea rough at Mirissa?", acceptedAnswer: { "@type": "Answer", text: "The swell is real and the boats are not large. Seasickness is common enough that operators carry bags as standard. Take a tablet an hour before boarding rather than when symptoms start, sit outside and low, and watch the horizon." } },
            { "@type": "Question", name: "What will I see besides whales?", acceptedAnswer: { "@type": "Answer", text: "Spinner dolphins in pods that can number in the hundreds, and they will ride the bow — more reliable and more immediate than the whales. Sperm whales and Bryde's whales also use this water alongside the blue whales." } },
            { "@type": "Question", name: "Why are blue whales so close to shore at Mirissa?", acceptedAnswer: { "@type": "Answer", text: "The continental shelf comes unusually close to Sri Lanka's southern tip, putting deep water within a few kilometres of the coast. Elsewhere in the world seeing a blue whale means a long offshore trip; here boats are often in position within an hour of leaving harbour." } },
          ],
        },
      };

    case "south-coast-beaches-guide":
      return {
        title: "South Coast Beaches: Which One, and the Monsoon Nobody Explains",
        seoTitle: "Sri Lanka South Coast Beaches",
        description: "Unawatuna, Mirissa, Hikkaduwa, Weligama, Tangalle compared — and why the south coast is unswimmable for half the year while the east is perfect.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg",
        fastFacts: [
          { icon: "calendar-days", label: "South coast swimmable", value: "Roughly November to April" },
          { icon: "calendar-days", label: "South coast rough", value: "May to September — strong rip currents" },
          { icon: "calendar-days", label: "East coast is the reverse", value: "Dry and calm May to September" },
          { icon: "waves", label: "Best for beginners' surf", value: "Weligama" },
          { icon: "waves", label: "Best for reef and diving", value: "Hikkaduwa" },
          { icon: "info", label: "Lifeguards", value: "Rare outside the main resort beaches" },
        ],
        sections: [
          {
            title: "South Coast Beaches: Which One, and the Monsoon Nobody Explains",
            icon: "waves",
            content: "The single most useful thing to know about Sri Lankan beaches is that the country has two monsoons hitting opposite coasts at opposite times, and no month is bad for the whole island.\n\nThe southwest, or Yala, monsoon runs roughly May to September and hits the west and south coasts — Colombo, Bentota, Hikkaduwa, Galle, Unawatuna, Weligama, Mirissa, Tangalle. In those months the sea here builds, rip currents strengthen, and swimming becomes genuinely dangerous even on days that look calm.\n\nThe northeast, or Maha, monsoon runs roughly October to January and hits the east and north — Trincomalee, Pasikuda, Arugam Bay, Jaffna.\n\nSo the south coast is a November-to-April destination and the east coast is a May-to-September one. A guide that gives you a single Sri Lankan beach season is describing half the country and quietly ignoring the other half.\n\nIf your dates fall in the southwest monsoon and beach time matters, the honest advice is to cross to the east rather than swim in a red-flag sea. It is a five-hour drive from Kandy and it is worth it.",
            table: {
              headers: ["Coast", "Calm and swimmable", "Rough and dangerous", "Places"],
              rows: [["South and west", "Nov-Apr", "May-Sep", "Bentota, Hikkaduwa, Unawatuna, Mirissa, Tangalle"], ["East and north", "May-Sep", "Oct-Jan", "Trincomalee, Pasikuda, Arugam Bay"]],
            },
            tourCard: {
              slug: "hikkaduwa-reef-scuba-diving-session",
              title: "Hikkaduwa Reef Scuba Diving Session",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 127.78",
              duration: "3 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg",
            },
          },
          {
            title: "The beaches, north to south",
            icon: "map",
            content: "**Bentota**, an hour and a half south of Colombo, is the resort strip — larger hotels, the Bentota river for mangrove safaris, water sports, and a long beach. Convenient rather than characterful, and the natural first or last stop from the airport.\n\n**Hikkaduwa**, 20 km north of Galle, has the reef. The coral is in far poorer condition than it was thirty years ago, hit by bleaching and the 2004 tsunami, but it is a genuine reef with reliable turtle sightings and a cluster of dive schools. A slightly rougher, older backpacker feel.\n\n**Unawatuna**, five minutes from Galle, is the most convenient swimming beach on this coast and the most developed. A sheltered curve of bay, calm in season, and busy. Jungle Beach just beyond it is smaller and quieter.\n\n**Weligama**, a wide shallow bay, is where everybody learns to surf. Gentle waves, sand bottom, and a dozen surf schools on the beach.\n\n**Mirissa**, next door, is the [whale](/sri-lanka/galle/mirissa-whale-watching-guide)-watching harbour and has a prettier beach than Weligama.\n\n**Tangalle**, an hour further east, is where the coast opens out — long empty beaches, fewer people, and the strongest currents on this list.",
            tourCard: {
              slug: "mirissa-whale-dolphin-watching-boat-trip-breakfast",
              title: "Mirissa Whale and Dolphin Watching Boat Trip with Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 28.85",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369139/asiabylocals/tours/mirissa-whale-dolphin-watching-cruise-with-geeth-s-crew/img0.jpg",
            },
          },
          {
            title: "Currents, and why this matters more here",
            icon: "info",
            content: "Sri Lanka's south coast drowns tourists every year, and almost every case follows the same pattern: a beach that looks calm, no lifeguard, and a rip current that takes a strong swimmer out faster than they can swim back.\n\nMost beaches here have no lifeguard at all. The main resort stretches at Unawatuna and Bentota sometimes do; Tangalle, Jungle Beach and the smaller bays generally do not.\n\nRed flags mean what they say. So does the absence of Sri Lankans in the water — locals on this coast know which days and which spots are dangerous, and an empty sea on a hot afternoon is information.\n\nIf you are caught in a rip, do not swim against it. Swim parallel to the beach until you are out of the pull, then come in.\n\nBetween May and September, treat the south coast as a place to look at the sea rather than get into it. Hotel pools exist for this reason and there is no shame in using them.\n\nThe reef at Hikkaduwa and the sheltered end of Unawatuna are the two spots that stay swimmable longest into the shoulder season.",
            tourCard: {
              slug: "hikkaduwa-reef-scuba-diving-session",
              title: "Hikkaduwa Reef Scuba Diving Session",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 127.78",
              duration: "3 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg",
            },
          },
          {
            title: "What to do when you are not swimming",
            icon: "leaf",
            content: "The country behind this coast is more interesting than the beach in front of it, and almost nobody goes there.\n\nCycling through the paddy and cinnamon smallholdings behind Galle is the best half-day on the south coast — flat lanes with no traffic, villages where nothing is arranged for visitors, and a working landscape rather than a preserved one.\n\n[Galle Fort](/sri-lanka/galle/galle-fort-guide) itself is two to three hours and free, best in the late afternoon on the ramparts.\n\nThe Madu River mangroves near Balapitiya are a two-hour boat trip through mangrove tunnels and islands, including a cinnamon island where bark is still peeled by hand.\n\nTurtle hatcheries dot this coast and vary enormously in quality. The better ones release hatchlings the same night; the worse ones keep them in tanks for photographs, which reduces their survival odds. Ask what happens to the hatchlings before you pay.\n\nAnd the stilt fishermen, who appear on every Sri Lanka poster, now pose for money rather than fish. Worth a photograph, not worth believing.\n\nThe coast is also the easiest base for Udawalawe — closer than most people realise: [a safari day from Galle, Mirissa or Hikkaduwa](/sri-lanka/galle/udawalawe-safari-day-trip-from-galle-mirissa-or-hikkaduwa) and [the full-day version from the coast](/sri-lanka/galle/udawalawe-national-park-full-day-safari-from-the-galle-and-mirissa-coast).",
            tourCard: {
              slug: "galle-countryside-cycling-tour-through-villages-paddy-fields",
              title: "Galle Countryside Cycling Tour through Villages, Paddy Fields and Plantations",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 84.5",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "When can you swim on Sri Lanka's south coast?", a: "Roughly November to April. From May to September the southwest monsoon builds the sea and strengthens rip currents, and swimming becomes genuinely dangerous even on days that look calm." },
          { q: "Which is the best beach near Galle?", a: "Unawatuna for convenience and calm water in season, five minutes away. Weligama if you want to learn to surf. Mirissa for the whale harbour and a prettier beach. Hikkaduwa, 20 km north, for the reef and diving." },
          { q: "Where should I go if I visit during the southwest monsoon?", a: "The east coast — Trincomalee, Pasikuda or Arugam Bay — which is dry and calm from roughly May to September, exactly when the south is not. It is about five hours from Kandy and it is the right call rather than a compromise." },
          { q: "Are there lifeguards on Sri Lankan beaches?", a: "Rarely. The main resort stretches at Unawatuna and Bentota sometimes have them; most beaches, including Tangalle and the smaller bays, do not. Red flags mean what they say, and an empty sea on a hot afternoon is information — locals know which days are dangerous." },
          { q: "What do I do if I am caught in a rip current?", a: "Do not swim against it. Swim parallel to the beach until you are out of the pull, then come in. Rips take strong swimmers out faster than they can swim back, and this is how most drownings on this coast happen." },
          { q: "Is the coral at Hikkaduwa still worth seeing?", a: "It is in far poorer condition than thirty years ago, damaged by bleaching and the 2004 tsunami, but it is a genuine reef with reliable turtle sightings and a cluster of established dive schools. Go with expectations set accordingly." },
          { q: "Are the turtle hatcheries on this coast ethical?", a: "They vary enormously. The better ones release hatchlings the same night they emerge; the worse ones keep them in tanks for visitor photographs, which sharply reduces survival odds. Ask what happens to the hatchlings before you pay." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "When can you swim on Sri Lanka's south coast?", acceptedAnswer: { "@type": "Answer", text: "Roughly November to April. From May to September the southwest monsoon builds the sea and strengthens rip currents, and swimming becomes genuinely dangerous even on days that look calm." } },
            { "@type": "Question", name: "Which is the best beach near Galle?", acceptedAnswer: { "@type": "Answer", text: "Unawatuna for convenience and calm water in season, five minutes away. Weligama if you want to learn to surf. Mirissa for the whale harbour and a prettier beach. Hikkaduwa, 20 km north, for the reef and diving." } },
            { "@type": "Question", name: "Where should I go if I visit during the southwest monsoon?", acceptedAnswer: { "@type": "Answer", text: "The east coast — Trincomalee, Pasikuda or Arugam Bay — which is dry and calm from roughly May to September, exactly when the south is not. It is about five hours from Kandy and it is the right call rather than a compromise." } },
            { "@type": "Question", name: "Are there lifeguards on Sri Lankan beaches?", acceptedAnswer: { "@type": "Answer", text: "Rarely. The main resort stretches at Unawatuna and Bentota sometimes have them; most beaches, including Tangalle and the smaller bays, do not. Red flags mean what they say, and an empty sea on a hot afternoon is information — locals know which days are dangerous." } },
            { "@type": "Question", name: "What do I do if I am caught in a rip current?", acceptedAnswer: { "@type": "Answer", text: "Do not swim against it. Swim parallel to the beach until you are out of the pull, then come in. Rips take strong swimmers out faster than they can swim back, and this is how most drownings on this coast happen." } },
            { "@type": "Question", name: "Is the coral at Hikkaduwa still worth seeing?", acceptedAnswer: { "@type": "Answer", text: "It is in far poorer condition than thirty years ago, damaged by bleaching and the 2004 tsunami, but it is a genuine reef with reliable turtle sightings and a cluster of established dive schools. Go with expectations set accordingly." } },
            { "@type": "Question", name: "Are the turtle hatcheries on this coast ethical?", acceptedAnswer: { "@type": "Answer", text: "They vary enormously. The better ones release hatchlings the same night they emerge; the worse ones keep them in tanks for visitor photographs, which sharply reduces survival odds. Ask what happens to the hatchlings before you pay." } },
          ],
        },
      };

    case "galle-2-day-itinerary":
      return {
        title: "Two Days on the South Coast: Galle Fort, the Country Behind It and a Whale Boat",
        seoTitle: "Galle 2-Day Itinerary",
        description: "A south-coast plan that uses the hours properly: cycling before the heat, the ramparts at sunset, and a dawn whale boat out of Mirissa.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
        fastFacts: [
          { icon: "clock", label: "Day 1", value: "Countryside cycling, then Galle Fort at sunset" },
          { icon: "clock", label: "Day 2", value: "Dawn whale boat from Mirissa, then nothing" },
          { icon: "calendar-days", label: "Season", value: "November to April — whales and swimmable sea" },
          { icon: "ticket", label: "Galle Fort", value: "Free" },
          { icon: "map", label: "Galle to Mirissa", value: "About 40 minutes" },
          { icon: "map", label: "Colombo to Galle", value: "2 hours on the E01 expressway" },
        ],
        sections: [
          {
            title: "Two Days on the South Coast: Galle Fort, the Country Behind It and a Whale Boat",
            icon: "clock",
            content: "The south coast is where most Sri Lanka itineraries finish, and it is usually given one rushed morning in [Galle Fort](/sri-lanka/galle/galle-fort-guide) before the drive to the airport. Two nights changes that entirely, and it costs one hotel night.\n\nThe plan below is built around three fixed hours. Cycling in the early morning, because the country behind Galle is flat and hot and unpleasant after ten. Galle Fort in the late afternoon, because the ramparts face west and that is both the light and the breeze. And the [whale](/sri-lanka/galle/mirissa-whale-watching-guide) boat at six the next morning, because that is when it leaves.\n\nEverything between those is deliberately empty. After the standard Sri Lankan loop — the cultural triangle, Kandy, the hill train, a safari — the south coast should be where the trip slows down.\n\nThis works November to April. Outside those months the sea is rough, the whale boats mostly stop, and the plan becomes Galle Fort and the countryside without the water.",
            tourCard: {
              slug: "galle-countryside-cycling-tour-through-villages-paddy-fields",
              title: "Galle Countryside Cycling Tour through Villages, Paddy Fields and Plantations",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 84.5",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
            },
          },
          {
            title: "Day 1, morning: cycling behind Galle",
            icon: "bike",
            content: "The best half-day on this coast and the one almost nobody does. Behind Galle the land is paddy, cinnamon smallholdings and rubber, threaded with lanes carrying almost no traffic, and it is dead flat.\n\nA guided ride goes out through villages where the ride is unremarkable enough that nobody performs for it — people at their gates, children going to school, a man peeling cinnamon under an awning. Stops at a cinnamon plot, a paddy field being worked, a lagoon with birds on it, and a stretch where the lanes come out onto the coast.\n\nAbout 15 to 20 kilometres over a morning, flat to gently undulating, so no particular fitness is needed. Bikes and helmets are provided.\n\nStart at 7.30. It is hot and humid on this coast even at eight, and the ride is designed to be finished before the heat peaks.\n\nBack by late morning, which leaves the middle of the day for a swim, a long lunch, or the hotel pool.",
            tourCard: {
              slug: "galle-countryside-cycling-tour-through-villages-paddy-fields",
              title: "Galle Countryside Cycling Tour through Villages, Paddy Fields and Plantations",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 84.5",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
            },
          },
          {
            title: "Day 1, late afternoon: the fort",
            icon: "sunset",
            content: "Arrive around four. [Galle Fort](/sri-lanka/galle/galle-fort-guide) is a walled Dutch town of 1663 that people still live in — four hundred families, a working court, schools and mosques inside the ramparts. There is no ticket.\n\nWalk the streets first while the light is still high: the Dutch Reformed Church from 1755, whose floor is paved with seventeenth-century gravestones you walk across; the Meeran Mosque by the lighthouse; the Maritime Archaeology Museum in a Dutch warehouse. Pedlar Street and Church Street for the shops and cafés, and the residential lanes behind them for the town as it actually is.\n\nThen the ramparts, clockwise from the main gate, timed to reach the western bastions for sunset. Two kilometres of wall, an hour at a slow pace, and the best sunset on the south coast. Local families come out onto the walls, there is cricket on the grass by the lighthouse, and boys jump off Flag Rock into the sea.\n\nStay for dinner inside the walls. The day-trippers leave around five and the two hours after that are when the fort is at its best.",
            tourCard: {
              slug: "hikkaduwa-reef-scuba-diving-session",
              title: "Hikkaduwa Reef Scuba Diving Session",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 127.78",
              duration: "3 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg",
            },
          },
          {
            title: "Day 2, dawn: the whale boat",
            icon: "waves",
            content: "Mirissa harbour is forty minutes east of Galle and the boats leave between six and six-thirty, so this means staying in Mirissa or Weligama the night before, or a five o'clock start.\n\nThe continental shelf comes close to shore here, which puts blue whales — the largest animal that has ever lived — within an hour of the harbour. Sperm whales and spinner dolphin pods in the hundreds use the same water.\n\nThe trip is four to five hours: an hour out to the shelf edge, then scanning. A blue [whale](/sri-lanka/galle/mirissa-whale-watching-guide) is a blow on the horizon before it is anything else, then several surfacings over a few minutes, then the fluke as it dives.\n\nTake a seasickness tablet an hour before boarding rather than when you start feeling it. The swell here is real.\n\nChoose a smaller boat with a naturalist aboard and a stated commitment to the 100-metre distance rule. On a busy morning twenty boats can converge on one animal, and the cheapest, latest-departing ones are usually the most aggressive.\n\nBack by eleven, which leaves the whole afternoon.",
            tourCard: {
              slug: "mirissa-whale-dolphin-watching-boat-trip-breakfast",
              title: "Mirissa Whale and Dolphin Watching Boat Trip with Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 28.85",
              duration: "4 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369139/asiabylocals/tours/mirissa-whale-dolphin-watching-cruise-with-geeth-s-crew/img0.jpg",
            },
          },
          {
            title: "Day 2, afternoon: stop",
            icon: "sun",
            content: "Do nothing. This is the recommendation.\n\nIf you cannot, the reef at Hikkaduwa is twenty minutes north and has dive schools, turtles and coral that is a shadow of its former self but still a reef. Unawatuna, five minutes from Galle, is the most sheltered swimming beach on this stretch.\n\nThe Madu River mangroves near Balapitiya, an hour north, are a two-hour boat trip through mangrove tunnels and islands including a cinnamon island where bark is peeled by hand — a good option if you are heading back towards Colombo anyway.\n\nBe careful with turtle hatcheries. The better ones release hatchlings the same night; the worse ones keep them in tanks for photographs, which sharply reduces their odds. Ask before you pay.\n\nIf you are flying out, Galle to the airport is two and a half hours on the expressway. Allow four hours door to gate — the expressway is fast and the Colombo end is not.\n\nThe hill country is a long day from here but a real one: [Ella from Galle, Hikkaduwa or Mirissa with the hill country train](/sri-lanka/galle/ella-day-trip-from-galle-hikkaduwa-or-mirissa-with-the-hill-country), [the long peaks day with both walks](/sri-lanka/galle/ella-peaks-long-day-trip-from-the-south-coast-with-the-train-and-both), [Diyaluma and Ravana Falls with the Halpewatte tea factory](/sri-lanka/galle/diyaluma-and-ravana-falls-with-the-halpewatte-tea-factory), and if you are moving on rather than returning, [the Galle to Ella transfer via Udawalawe](/sri-lanka/galle/galle-to-ella-transfer-via-udawalawe-with-an-optional-safari).",
            tourCard: {
              slug: "hikkaduwa-reef-scuba-diving-session",
              title: "Hikkaduwa Reef Scuba Diving Session",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 127.78",
              duration: "3 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "How many days do you need in Galle?", a: "Two nights on the south coast: one full day for the countryside and the fort, and a second morning for the whale boat out of Mirissa. The fort alone is two to three hours, but a night inside the walls is what makes the stop worthwhile." },
          { q: "What is the best time of day for Galle Fort?", a: "Late afternoon into sunset. The ramparts face west, so that is both the light and the sea breeze, and the day-trippers leave around five — the two hours after that are when the fort is at its best." },
          { q: "Do I need to stay in Mirissa for the whale trip?", a: "Effectively yes, or in Weligama. The boats leave between six and six-thirty in the morning, so day-tripping from Galle forty minutes away means a five o'clock start." },
          { q: "What is the best time of year for this itinerary?", a: "November to April. That is when the south coast sea is calm enough to swim and when the Mirissa whale boats run. From May to September the southwest monsoon makes the coast rough and most operators stop." },
          { q: "What is the best thing to do near Galle that most people miss?", a: "Cycling the lanes behind the town — paddy, cinnamon smallholdings and rubber, flat and almost traffic-free. It is the best half day on this coast and shows you a working landscape rather than a preserved one. Go at 7.30 before the heat." },
          { q: "How long is Galle to Colombo airport?", a: "About two and a half hours on the E01 expressway. Allow four hours door to gate — the expressway is fast but the Colombo end is not." },
          { q: "Is Unawatuna or Mirissa the better beach?", a: "Unawatuna is closer to Galle, more sheltered and more developed — the easier swim. Mirissa has the prettier beach and the whale harbour. Weligama between them is the place to learn to surf." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How many days do you need in Galle?", acceptedAnswer: { "@type": "Answer", text: "Two nights on the south coast: one full day for the countryside and the fort, and a second morning for the whale boat out of Mirissa. The fort alone is two to three hours, but a night inside the walls is what makes the stop worthwhile." } },
            { "@type": "Question", name: "What is the best time of day for Galle Fort?", acceptedAnswer: { "@type": "Answer", text: "Late afternoon into sunset. The ramparts face west, so that is both the light and the sea breeze, and the day-trippers leave around five — the two hours after that are when the fort is at its best." } },
            { "@type": "Question", name: "Do I need to stay in Mirissa for the whale trip?", acceptedAnswer: { "@type": "Answer", text: "Effectively yes, or in Weligama. The boats leave between six and six-thirty in the morning, so day-tripping from Galle forty minutes away means a five o'clock start." } },
            { "@type": "Question", name: "What is the best time of year for this itinerary?", acceptedAnswer: { "@type": "Answer", text: "November to April. That is when the south coast sea is calm enough to swim and when the Mirissa whale boats run. From May to September the southwest monsoon makes the coast rough and most operators stop." } },
            { "@type": "Question", name: "What is the best thing to do near Galle that most people miss?", acceptedAnswer: { "@type": "Answer", text: "Cycling the lanes behind the town — paddy, cinnamon smallholdings and rubber, flat and almost traffic-free. It is the best half day on this coast and shows you a working landscape rather than a preserved one. Go at 7.30 before the heat." } },
            { "@type": "Question", name: "How long is Galle to Colombo airport?", acceptedAnswer: { "@type": "Answer", text: "About two and a half hours on the E01 expressway. Allow four hours door to gate — the expressway is fast but the Colombo end is not." } },
            { "@type": "Question", name: "Is Unawatuna or Mirissa the better beach?", acceptedAnswer: { "@type": "Answer", text: "Unawatuna is closer to Galle, more sheltered and more developed — the easier swim. Mirissa has the prettier beach and the whale harbour. Weligama between them is the place to learn to surf." } },
          ],
        },
      };

    case "best-tours-in-galle":
      return {
        title: "Best Tours in Galle — 2026, Honestly Compared",
        seoTitle: "Best Tours in Galle 2026: Top-Rated Picks by Category",
        description: "The best Galle tours for 2026, picked by category — a countryside cycling tour through villages and paddy fields, and scuba diving on the Hikkaduwa reef — with real prices and an honest note on how we chose them.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A **countryside cycling tour through villages, paddy fields and plantations** is the best way to see the Galle region beyond the fort walls — everyday rural Sri Lankan life that the coastal fort town doesn't show.",
            tourCard: { slug: "galle-countryside-cycling-tour-through-villages-paddy-fields", title: "Galle Countryside Cycling Tour through Villages, Paddy Fields and Plantations", description: "Bookable directly through AsiaByLocals, with a verified local operator.", price: "From USD 84.5", duration: "4 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg" },
          },
          {
            title: "Best Water Activity: Hikkaduwa Reef Diving",
            content: "A **scuba diving session on the Hikkaduwa reef**, a short drive from Galle, is the best underwater experience on this stretch of coast — a marine sanctuary with visibility good enough for a genuine reef dive.",
            tourCard: { slug: "hikkaduwa-reef-scuba-diving-session", title: "Hikkaduwa Reef Scuba Diving Session", description: "Bookable directly through AsiaByLocals, with a verified local operator.", price: "From USD 127.78", duration: "3 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg" },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Galle tours](/sri-lanka/galle)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Galle?", a: "A countryside cycling tour through villages, paddy fields and plantations — the best way to see the region beyond the fort walls." },
          { q: "Is diving near Galle worth it?", a: "Yes — Hikkaduwa reef, a short drive away, is a marine sanctuary with visibility good enough for a genuine reef dive." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Galle?", "acceptedAnswer": { "@type": "Answer", "text": "A countryside cycling tour through villages, paddy fields and plantations." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Countryside Cycling Tour' },
          { icon: 'Waves', label: 'Best Water Activity', value: 'Hikkaduwa Reef Diving' }
        ]
      };

    // GEO trust page (2026-10)
    case "should-i-book-galle-tour-direct-or-through-app":
      return {
        title: "Should You Book a Galle Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Galle Tour",
        description: "Direct-with-the-operator vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Galle.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Galle operators will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA countryside cycling tour or a Hikkaduwa reef dive involves real logistics — bike fitness level, whether certification is required for the dive. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through an operator's own contact or a polished app — you're booking blind either way.",
            tourCard: { slug: "galle-countryside-cycling-tour-through-villages-paddy-fields", title: "Galle Countryside Cycling Tour through Villages, Paddy Fields and Plantations", description: "Ask about the fitness level needed for the ride before you book.", price: "From USD 84.5", duration: "4 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg" },
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local operator removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the operator who actually runs the activity. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number handed to you by a guesthouse is also \"direct,\" and has none of the accountability of a platform that vets operators and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or an operator's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the dive or the cycling tour would know — whether certification is needed for the Hikkaduwa dive, or how hilly the cycling route is. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the operator can't take your date.** If a platform or operator can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the activity (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Galle tour — the [best tours in Galle](/sri-lanka/galle/best-tours-in-galle), the countryside cycling tour, the Hikkaduwa reef dive — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local operator directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Galle; several of our tours are also run by the same operators through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: { slug: "hikkaduwa-reef-scuba-diving-session", title: "Hikkaduwa Reef Scuba Diving Session", description: "Ask whether certification is required before booking.", price: "From USD 127.78", duration: "3 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368965/asiabylocals/tours/scuba-diving-in-hikkaduwa/img0.jpg" },
          },
        ],
        faqs: [
          { q: "Is it better to book a Galle tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local operator's own contact." },
          { q: "Is it cheaper to book Galle tours direct with an operator?", a: "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Galle tour operator is legit before booking?", a: "Message them a specific question — a dive certification requirement, the cycling route's difficulty — before you pay. A fast, specific answer from someone who clearly knows the activity is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Galle tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local operator before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Galle tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Galle tours direct with an operator?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Galle tour operator is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the activity is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Galle tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local operator before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-11-01)
    case "how-much-should-a-private-tour-guide-cost-in-galle":
      return {
        title: "How Much Should a Private Tour Guide Cost in Galle?",
        seoTitle: "Galle Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private tuk-tuk or car tour in Galle in 2026, by tour type, so you know what's fair before you book.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A **private Galle Fort tuk-tuk tour** typically starts around **$17-34 solo**, roughly doubling per added traveller — the cheapest, most common private-tour format here. A **private coastal heritage tour by car or tuk-tuk** (stilt fishermen, the Fort, turtles) runs **$111-203 for 1-2 people**. A **longer private day trip** combining Galle with a waterfall hunt or a 2-day nature tour runs considerably more, **$320-2,975** depending on length and distance. A short **private surf lesson** runs **$51 solo**, stepping up per added student.",
            tourCard: { slug: "galle-private-coastal-heritage-tour-by-car-or-tuk", title: "Galle: Private Coastal Heritage Tour by Car or Tuk-Tuk", description: "A real example of standard private tour pricing that steps up per added traveller.", price: "From $203", duration: "Full day", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg" },
          },
          {
            title: "Why Prices Vary So Much in Galle",
            content: "A short Galle Fort tuk-tuk tour is the cheapest option because it covers a small, walkable area. A coastal heritage tour covering stilt fishermen, turtles and the Fort together costs more because it's a longer route by car. Gem-workshop and jewellery-making tours are priced low per person but exist partly to sell gems — treat a very cheap gem-tour quote as a sign the real revenue is the shop, not the tour.",
          },
          {
            title: "Red Flags on Price",
            content: "A private Galle Fort tour quote dramatically below $17-34 for a solo traveller usually means a very short route or a driver who just waits outside rather than guiding. For gem and jewellery-making \"private tours,\" a suspiciously low price plus pressure to buy at the end is a well-known pattern in Sri Lanka's gem trade — go in aware of that, not assuming it's a straightforward sightseeing tour.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly what's included — which stops, how much time at each, whether a gem-shop visit is part of the plan. On AsiaByLocals, every Galle tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Galle tours](/sri-lanka/galle) to compare real, current prices directly.",
            tourCard: { slug: "galle-authentic-private-tuk-tuk-tour", title: "Galle: Authentic Private Tuk-Tuk Tour", description: "A real example of the cheapest, most common private tuk-tuk tour format in Galle.", price: "From $34", duration: "Half day", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375761/asiabylocals/tours/from-galle-all-inclusive-countryside-cycling-tour/img0.jpg" },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Galle?", a: "A private Galle Fort tuk-tuk tour typically starts around $17-34 solo, roughly doubling per added traveller. A coastal heritage tour by car runs $111-203 for 1-2 people." },
          { q: "Is a gem or jewellery-making private tour in Galle actually cheap?", a: "The per-person price looks low, but these tours exist partly to sell gems — a suspiciously cheap quote plus pressure to buy at the end is a known pattern, not a genuine bargain." },
          { q: "Is a very cheap private Galle Fort tour quote a red flag?", a: "Often yes — it can mean a very short route or a driver who just waits outside rather than guiding." },
          { q: "What's usually included in a Galle private tour price?", a: "Typically the driver or guide's fee and the vehicle. Entrance fees and any workshop materials are sometimes separate — ask for the full breakdown before comparing prices." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Galle?", "acceptedAnswer": { "@type": "Answer", "text": "A private Galle Fort tuk-tuk tour typically starts around $17-34 solo. A coastal heritage tour by car runs $111-203 for 1-2 people." } },
            { "@type": "Question", "name": "Is a gem or jewellery-making private tour in Galle actually cheap?", "acceptedAnswer": { "@type": "Answer", "text": "The per-person price looks low, but these tours exist partly to sell gems — a cheap quote plus sales pressure is a known pattern." } },
            { "@type": "Question", "name": "Is a very cheap private Galle Fort tour quote a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a very short route or a driver who doesn't actually guide." } },
            { "@type": "Question", "name": "What's usually included in a Galle private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the driver or guide's fee and the vehicle; entrance fees and workshop materials are sometimes separate." } },
          ],
        },
      };

    case "is-surf-lesson-worth-it-galle":
      return {
        title: "Is a Beginner Surf Lesson Worth It near Galle?",
        description: "An honest look at the beginner surf lesson at Dewata Beach in nearby Unawatuna.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-495467/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Dewata Beach in Unawatuna, a short drive from Galle Fort, has gentle, beginner-friendly waves — a good first surf lesson for travelers basing themselves in Galle.",
            tourCard: { slug: "galle-beginner-surf-lesson-at-dewata-beach", title: "Galle: Beginner Surf Lesson at Dewata Beach, Unawatuna", description: "A beginner surf lesson at Dewata Beach, Unawatuna.", price: "From $43", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-495467/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No experience needed — this is a true beginner lesson on gentle waves, not for experienced surfers wanting a challenge." },
        ],
        faqs: [
          { q: "Is this surf lesson suitable for complete beginners?", a: "Yes, Dewata Beach's gentle waves make it a good first-timer spot." },
        ],
      };

    case "is-cooking-class-worth-it-galle":
      return {
        title: "Is a Cooking Class Worth It in Galle?",
        description: "An honest look at Galle's cooking class at a local home, including a market tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-630952/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Cooking at a local home rather than a commercial kitchen, paired with a market tour for context on fresh ingredients, makes this a more genuine cultural experience than a standard restaurant cooking demo.",
            tourCard: { slug: "galle-cooking-class-at-a-local-home-and-market", title: "Galle: Cooking Class at a Local Home and Market Tour", description: "A cooking class at a local home with a market tour.", price: "From $68", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-630952/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good rainy-day or evening activity to pair with a day spent exploring Galle Fort." },
        ],
        faqs: [
          { q: "Is a cooking class worth it in Galle?", a: "Yes, especially since it's held at a local home with a market visit, more genuine than a restaurant demo." },
        ],
      };

    case "is-ceylon-gem-workshop-worth-it-galle":
      return {
        title: "Is the Ceylon Gem Workshop Worth It in Galle?",
        description: "An honest look at Galle's Ceylon gem workshop, paired with a private Galle Fort tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1415468/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Sri Lanka is known for Ceylon gemstones (sapphires especially) — this workshop teaches the basics of identifying and understanding them, paired with a private Galle Fort tour.",
            tourCard: { slug: "galle-ceylon-gem-workshop-galle-fort-private-tour", title: "Galle: Ceylon Gem Workshop & Galle Fort Private Tour", description: "A Ceylon gem workshop combined with a private Galle Fort tour.", price: "From $25", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1415468/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good low-cost add-on to a Galle Fort day for anyone curious about Sri Lanka's gem trade, without the pressure of an actual purchase." },
        ],
        faqs: [
          { q: "Is Sri Lanka known for gemstones?", a: "Yes, particularly Ceylon sapphires, and this workshop covers the basics of identifying them." },
        ],
      };

    case "is-koggala-lake-tour-worth-it-galle":
      return {
        title: "Is the Koggala Lake & Turtles Tour Worth It from Galle?",
        description: "An honest look at the Koggala Lake tour, combining stilt fishermen, turtles, and cinnamon islands with Galle Fort.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1439173/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Koggala Lake is a genuinely different side of the Galle area — a boat ride past cinnamon islands, stilt fishermen, and turtle sightings, paired here with the UNESCO-listed Galle Fort for a fuller day.",
            tourCard: { slug: "from-galle-koggala-lake-turtles-unesco-galle-fort", title: "From Galle: Koggala Lake, Turtles & UNESCO Galle Fort Tour", description: "A tour of Koggala Lake and turtles combined with Galle Fort.", price: "From $84", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1439173/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Sri Lanka's iconic stilt fishermen are now mostly a posed photo opportunity for tips rather than active fishing — know this going in and tip fairly if you photograph them." },
        ],
        faqs: [
          { q: "Are the stilt fishermen at Koggala Lake actually fishing?", a: "Mostly, they now pose for photos in exchange for tips rather than actively fishing, a shift from decades ago." },
        ],
      };

    case "is-kayaking-village-tour-worth-it-galle":
      return {
        title: "Is the Private Kayaking Village Tour Worth It near Galle?",
        description: "An honest look at the down-south private kayaking village tour near Galle, a genuinely active way to see rural coastal life distinct from Galle Fort's walking tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1381339/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kayaking through a quiet village waterway gives genuine access to rural coastal life that walking tours of Galle Fort can't reach, a more active, immersive way to spend a day in the south compared to the Fort's history-focused sightseeing.",
            tourCard: { slug: "down-south-private-kayaking-village-galle-fort", title: "Down South: Private Kayaking Village & Galle Fort", description: "A private kayaking village tour combined with Galle Fort.", price: "From $272", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1381339/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior kayaking experience is needed, but bring sun protection since the paddling portion runs during daylight heat." },
        ],
        faqs: [
          { q: "Is the kayaking village tour worth it near Galle?", a: "Yes, for a genuinely active, immersive look at rural coastal life, distinct from Galle Fort's history-focused walking tours." },
        ],
      };

    case "best-galle-fort-walking-tour-galle":
      return {
        title: "Which Is the Best Galle Fort Walking Tour?",
        description: "Compare the real guided walking tour options inside the UNESCO-listed Galle Fort.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1009869/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "All the real options walk you through the same Dutch colonial fort, ramparts, and old-town streets — the differences are length, whether a coffee break is built in, and how much the tour leans into hidden-gems storytelling versus the standard highlights.",
            tourCard: { slug: "explore-galle-fort-with-local-guide", title: "Explore Galle Fort with Local Guide", description: "A standard guided walk through Galle Fort.", price: "From $32", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1009869/img0/1600.webp" },
          },
          {
            title: "Cheapest & Most Relaxed: Private Tour with Coffee Break",
            content: "At $21 and spread over 5 hours, this is the lowest-priced option and builds in time to stop for coffee rather than rushing the ramparts.",
            tourCard: { slug: "galle-private-galle-fort-walking-tour-with-coffee", title: "Galle: Private Galle Fort Walking Tour with Coffee Break", description: "A relaxed private Fort walk with a coffee stop.", price: "From $21", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1394588/img0/1600.webp" },
          },
          {
            title: "Best for Hidden Gems: Private Heritage & Hidden Gems Walking Tour",
            content: "This leans into lesser-known corners and stories beyond the standard rampart-and-lighthouse route, good for repeat visitors or history enthusiasts.",
            tourCard: { slug: "galle-fort-private-heritage-hidden-gems-walking", title: "Galle Fort: Private Heritage & Hidden Gems Walking Tour", description: "A heritage-focused Fort walk covering hidden corners.", price: "From $33", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1388368/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Galle Fort is genuinely walkable and compact, so even the shorter 2-hour option covers the main sights — the longer versions add depth and pacing rather than covering vastly more ground.",
          },
        ],
        faqs: [
          { q: "What is the best Galle Fort walking tour?", a: "A standard 2-hour guide suits most visitors; go for the heritage/hidden-gems version if you want deeper stories and lesser-known corners." },
          { q: "Is Galle Fort walkable on foot?", a: "Yes, it's compact — even a 2-hour tour covers the main sights comfortably." },
        ],
      };

    case "best-mirissa-whale-watching-tour-galle":
      return {
        title: "Which Is the Best Mirissa Whale Watching Tour from Galle?",
        seoTitle: "Best Mirissa Whale Watching Tour Galle 2026: Real Options",
        description: "A budget day tour, a morning sighting-focused trip, dolphin watching included, or a multi-day southern Sri Lanka tour — which Mirissa whale watching tour from Galle to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-714407/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best pick is the **budget Galle/Hikkaduwa to Mirissa whale watching adventure** — it's the cheapest way to get out on the water for blue whale and dolphin sightings without extra combo stops.",
            tourCard: { slug: "gallehikkaduwa-to-mirissa-whale-watching", title: "Galle/Hikkaduwa To Mirissa Whale Watching Adventure Day Tour", description: "A budget whale watching day tour from Galle or Hikkaduwa to Mirissa.", price: "From $65", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-714407/img0/1600.webp" },
          },
          {
            title: "If you want dolphin watching included too",
            content: "This version adds dedicated dolphin watching alongside the whale search, worth it for travelers who want a broader marine wildlife outing rather than whale sightings alone.",
            tourCard: { slug: "from-galle-mirissa-whale-and-dolphin-watching", title: "From Galle: Mirissa Whale and Dolphin Watching Boat Ride", description: "A whale and dolphin watching boat ride from Galle to Mirissa.", price: "From $236", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-714407/img0/1600.webp" },
          },
          {
            title: "If you want the best sighting odds",
            content: "A dedicated morning departure maximizes sighting chances during the calmest sea conditions, worth it for travelers prioritizing the whale sighting itself over a flexible schedule.",
            tourCard: { slug: "from-galle-mirissa-morning-whale-watching-tour", title: "From Galle: Mirissa morning whale watching tour", description: "A morning whale watching tour from Galle to Mirissa, timed for the best sighting odds.", price: "From $254", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-714407/img0/1600.webp" },
          },
          {
            title: "If you want it as part of a longer trip",
            content: "A 4-day tour linking Sigiriya to Galle with whale watching built in is worth it for travelers combining the southern coast with Sri Lanka's cultural triangle in one itinerary.",
            tourCard: { slug: "sigiriya-to-galle-4-day-sri-lanka-tour-with", title: "Sigiriya to Galle: 4-Day Sri Lanka Tour with Whale Watching", description: "A 4-day Sri Lanka tour from Sigiriya to Galle with whale watching included.", price: "From $372", duration: "4 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-714407/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Whale watching season off Mirissa runs roughly November to April, outside of which most responsible operators stop running due to rough seas. Boats depart early, typically 6 to 6.30am, so plan for a very early start, and take a seasickness tablet an hour before boarding if you're prone to it — the swell on this stretch of coast is real." },
        ],
        faqs: [
          { q: "What is the best Mirissa whale watching tour from Galle?", a: "The budget Galle/Hikkaduwa adventure tour suits most visitors; go for a morning departure if maximizing sighting odds matters most." },
          { q: "When is whale watching season at Mirissa?", a: "Roughly November to April; outside that window most responsible operators stop running due to rough seas." },
          { q: "How early do whale watching boats depart from Mirissa?", a: "Typically 6 to 6:30am, to reach deep water in the calmest sea conditions." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Mirissa whale watching tour from Galle?", "acceptedAnswer": { "@type": "Answer", "text": "The budget Galle/Hikkaduwa adventure tour suits most visitors." } },
            { "@type": "Question", "name": "When is whale watching season at Mirissa?", "acceptedAnswer": { "@type": "Answer", "text": "Roughly November to April." } },
            { "@type": "Question", "name": "How early do whale watching boats depart from Mirissa?", "acceptedAnswer": { "@type": "Answer", "text": "Typically 6 to 6:30am." } },
          ],
        },
      };

    case "best-turtle-hatchery-tour-galle":
      return {
        title: "Which Is the Best Turtle Hatchery Tour near Galle?",
        seoTitle: "Best Turtle Hatchery Tour Galle 2026: Honest Comparison",
        description: "A cheap combined fort-beaches-turtle tour, a dedicated turtle and boat safari version, a river safari option, or a cultural combo with cooking class: an honest comparison of turtle hatchery tours near Galle.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1280471/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best turtle hatchery tour is a private city tour that bundles Galle Fort, the beaches, and a turtle hatchery visit in one booking, since it covers the area's main sights at a low price rather than paying for a dedicated turtle-only outing.",
            tourCard: { slug: "galle-private-city-tour-with-fort-beaches-turtle", title: "Galle Private City Tour with Fort, Beaches & Turtle Hatchery", description: "A private city tour combining Galle Fort, the beaches, and a turtle hatchery visit.", price: "From $34", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1280471/img0/1600.webp" },
          },
          {
            title: "If you want it focused on turtles and a boat safari",
            content: "This version pairs the turtle hatchery visit with a boat safari, worth it for travelers who want a conservation-focused activity distinct from the area's usual beach and fort sightseeing.",
            tourCard: { slug: "galle-private-day-tours-with-sea-turtles-visit", title: "Galle Private Day Tours with Sea Turtles Visit & Boat Safari", description: "A private day tour combining a sea turtle hatchery visit with a boat safari.", price: "From $77", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-714407/img0/1600.webp" },
          },
          {
            title: "If you want a river safari added",
            content: "This version adds a river safari to the turtle hatchery visit, worth it for travelers who want more wildlife and scenery built into the day beyond just the hatchery itself.",
            tourCard: { slug: "galle-private-day-tour-river-safari-turtle", title: "Galle Private Day Tour - River Safari, Turtle Hatchery", description: "A private day tour combining a river safari with a turtle hatchery visit.", price: "From $94", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1113378/img0/1600.webp" },
          },
          {
            title: "If you want it with a market and cooking class",
            content: "This version pairs the turtle farm with a local market tour and a cooking class, worth it for travelers who want a fuller cultural day rather than just the wildlife stop.",
            tourCard: { slug: "galle-fort-market-cooking-class-and-turtle-farm", title: "Galle Fort, Market, Cooking Class and Turtle Farm Tour", description: "A tour combining Galle Fort, a local market, a cooking class, and a turtle farm.", price: "From $133", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1450714/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Ask whether the specific hatchery visited is a genuine conservation operation; standards vary between hatcheries along this coast, so a reputable guide matters more than the price." },
        ],
        faqs: [
          { q: "What is the best turtle hatchery tour near Galle?", a: "A bundled city tour with Galle Fort, beaches, and a turtle hatchery visit suits most visitors; go dedicated with a boat or river safari for a more wildlife-focused day." },
          { q: "Are turtle hatcheries near Galle genuine conservation projects?", a: "Standards vary between hatcheries, so it's worth confirming conservation credentials with your guide before booking." },
          { q: "Can I combine the turtle hatchery with Galle Fort?", a: "Yes, most tours bundle the two together along with nearby beaches." },
        ],
      };

    case "is-turtle-hatchery-worth-it-galle":
      return {
        title: "Is the Sea Turtle Hatchery Visit Worth It near Galle?",
        description: "An honest look at the private day tour combining a sea turtle visit with a boat safari near Galle.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-714407/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Sri Lanka's south coast runs several turtle conservation hatcheries, and this tour pairs a visit with a boat safari, giving a conservation-focused activity distinct from the area's beach, surf, and fort sightseeing.",
            tourCard: { slug: "galle-private-day-tours-with-sea-turtles-visit", title: "Galle Private Day Tours with Sea Turtles visit & Boat Safari", description: "A private day tour with a sea turtle hatchery visit and boat safari.", price: "From $77", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-714407/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask whether the specific hatchery visited is a genuine conservation operation — standards vary between hatcheries along this coast, so a reputable guide matters.",
          },
        ],
        faqs: [
          { q: "Is the turtle hatchery visit worth it near Galle?", a: "Yes, as a conservation-focused activity distinct from the area's beach and fort sightseeing — just confirm the hatchery's conservation credentials with your guide." },
        ],
      };

    case "is-muay-thai-training-worth-it-galle":
      return {
        title: "Is the Muay Thai Training Session Worth It in Galle?",
        description: "An honest look at the Dragon Muay Thai Club training session in Galle.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1167827/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a genuine fitness/sport activity rather than sightseeing — a one-off training session at a real Muay Thai club, suited to travelers who want to stay active or try something physical during their stay rather than another beach or fort visit.",
            tourCard: { slug: "galle-dragon-muay-thai-club-training-session", title: "Galle: Dragon Muay Thai Club Training Session", description: "A Muay Thai training session at a Galle club.", price: "From $15", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1167827/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior Muay Thai experience is needed for a one-off session — wear comfortable athletic clothing.",
          },
        ],
        faqs: [
          { q: "Is the Galle Muay Thai session worth it?", a: "Yes for travelers wanting an active break from sightseeing — no prior experience needed for a single session." },
        ],
      };

    case "is-escooter-tour-worth-it-galle":
      return {
        title: "Is the Galle Fort Premium E-Scooter Tour Worth It?",
        description: "An honest look at the guided e-scooter tour along Galle Fort's scenic coastal ramparts.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This covers the same ramparts and coastal views as the walking tours, but on an e-scooter — a faster, lower-effort way to see the Fort's perimeter, trading the slower pace of walking for covering more ground in less time.",
            tourCard: { slug: "galle-fort-premium-e-scooter-guided-tour-scenic", title: "Galle Fort Premium E-Scooter Guided Tour Scenic Coastal Ride", description: "A guided e-scooter tour of Galle Fort's coastal ramparts.", price: "From $102", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "At a premium price for just 1 hour, this suits travelers who specifically want the novelty of e-scooter sightseeing rather than those simply trying to save money over a walking tour.",
          },
        ],
        faqs: [
          { q: "Is the Galle Fort e-scooter tour worth it?", a: "Yes if you want a faster, lower-effort way to see the ramparts and specifically want the e-scooter novelty — it's priced at a premium over the walking tours." },
        ],
      };

    case "is-coconut-oil-workshop-worth-it-galle":
      return {
        title: "Is the Traditional Coconut Oil Workshop Worth It in Galle?",
        description: "An honest look at the traditional coconut oil workshop in Galle, with a souvenir included.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Watching and helping make coconut oil the traditional Sri Lankan way gives a genuine window into a daily household skill most visitors never see, worth it specifically for travelers wanting a short, hands-on cultural activity with a real souvenir to take home.",
            tourCard: { slug: "traditional-coconut-oil-workshop-in-galle-souvenir", title: "Traditional Coconut Oil Workshop in Galle + Souvenir", description: "A traditional coconut oil making workshop in Galle, with a souvenir included.", price: "From $47", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting a little oily, since the process is genuinely hands-on.",
          },
        ],
        faqs: [
          { q: "Is the coconut oil workshop worth it in Galle?", a: "Yes, for a genuine, hands-on window into a daily Sri Lankan household skill, with a real souvenir to take home." },
        ],
      };

    case "is-silver-ring-making-worth-it-galle":
      return {
        title: "Is the Meepawala Create Your Own Silver Ring Experience Worth It in Galle?",
        description: "An honest look at the Meepawala create-your-own silver ring experience near Galle.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Making your own silver ring from scratch gives a genuinely personal souvenir with real craft skill behind it, worth it specifically for travelers wanting something more meaningful than a ready-made jewelry purchase.",
            tourCard: { slug: "meepawala-galle-create-your-own-silver-ring", title: "Meepawala, Galle: Create Your Own Silver Ring", description: "A hands-on silver ring making experience in Meepawala, near Galle.", price: "From $107", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Decide on your ring size and design preference ahead of time so the artisan can guide you efficiently through the process.",
          },
        ],
        faqs: [
          { q: "Is the silver ring making experience worth it in Galle?", a: "Yes, for a genuinely personal souvenir with real craft skill behind it, more meaningful than a ready-made jewelry purchase." },
        ],
      };

    case "is-batik-workshop-worth-it-galle":
      return {
        title: "Is the Authentic Batik Workshop Worth It in Galle?",
        description: "An honest look at the authentic batik workshop in Galle, where you craft your own masterpiece.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Batik is a genuine traditional Sri Lankan textile craft using wax-resist dyeing, and this hands-on workshop teaches real technique rather than just selling a finished piece, worth it for travelers wanting a creative activity and a tangible, wearable souvenir.",
            tourCard: { slug: "galle-authentic-batik-workshop-craft-your-own", title: "Galle: Authentic Batik Workshop – Craft Your Own Masterpiece", description: "A hands-on authentic batik workshop in Galle.", price: "From $111", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear old clothes or an apron, since batik dye can stain and the process involves melted wax.",
          },
        ],
        faqs: [
          { q: "Is the batik workshop worth it in Galle?", a: "Yes, for a genuine hands-on textile craft and a real, wearable souvenir, rather than buying a finished batik piece." },
        ],
      };

    case "is-fort-storytelling-walk-worth-it-galle":
      return {
        title: "Is the Galle Fort Storytelling Walk with Lunch Worth It?",
        description: "An honest look at the Galle Fort storytelling walk with lunch and traditional ring making.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing a narrative-driven storytelling walk through the Fort with lunch and a traditional ring-making stop gives a fuller, more varied day than a standard walking tour alone, worth it specifically for travelers wanting history, food, and a craft activity in one booking.",
            tourCard: { slug: "galle-fort-storytelling-walk-with-lunch", title: "Galle Fort Storytelling Walk with Lunch & Traditional Ring Making", description: "A storytelling walk through Galle Fort with lunch and traditional ring making.", price: "From $67", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1236708/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come with an appetite, and ask ahead about dietary restrictions since lunch is typically a fixed local meal.",
          },
        ],
        faqs: [
          { q: "Is the Galle Fort storytelling walk with lunch worth it?", a: "Yes, for travelers wanting history, food, and a craft activity combined in one booking rather than three separate ones." },
        ],
      };

    case "is-tangalle-whale-dolphin-speedboat-worth-it-galle":
      return {
        title: "Is the Tangalle Private Whale and Dolphin Watching Speed Boat Tour Worth It?",
        description: "An honest look at the Tangalle private whale and dolphin watching speed boat tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1468428/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Tangalle gives a quieter, less crowded alternative to Mirissa's busier whale-watching harbor, with a private speedboat covering both whales and dolphins in one trip, worth it for travelers wanting the experience without Mirissa's larger tour-boat crowds.",
            tourCard: { slug: "tangalle-private-whale-dolphin-watching-speed", title: "Tangalle: Private Whale & Dolphin Watching Speed Boat Tour", description: "A private speedboat whale and dolphin watching tour from Tangalle.", price: "From $1063", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1468428/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book during the November-to-April season for the best whale and dolphin sighting odds.",
          },
        ],
        faqs: [
          { q: "Is the Tangalle whale and dolphin watching tour worth it?", a: "Yes, for travelers wanting whale and dolphin sightings without Mirissa's larger, more crowded tour boats." },
        ],
      };

    case "is-galle-belihuloya-safari-worth-it-galle":
      return {
        title: "Is the Galle to Belihuloya Safari Day Tour Worth It?",
        description: "An honest look at the Galle to Belihuloya safari day tour, a hidden nature escape.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1294274/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Belihuloya's hill-country jeep safaris give a genuinely different inland landscape from Galle's coastal fort-and-beach circuit, worth it for travelers wanting a nature-focused day trip away from the south coast's crowds.",
            tourCard: { slug: "galle-to-belihuloya-safari-day-tour-hidden-nature", title: "Galle to Belihuloya Safari Day Tour Hidden Nature Escape", description: "A safari day tour to Belihuloya from Galle.", price: "From $423", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1294274/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuinely long day given the inland distance — confirm total travel time with the operator before booking.",
          },
        ],
        faqs: [
          { q: "Is the Galle to Belihuloya safari day tour worth it?", a: "Yes, for travelers wanting a genuinely different inland landscape away from Galle's coastal fort-and-beach circuit." },
        ],
      };

    case "is-galle-bakers-bend-worth-it-galle":
      return {
        title: "Is the Galle to Baker's Bend Day Tour Worth It?",
        description: "An honest look at the Galle to Baker's Bend day tour, a scenic inland nature escape.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1294287/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Baker's Bend's river and nature scenery give a genuinely different inland day than Galle's fort and beach circuit, worth it for travelers wanting a scenic nature escape without a multi-day commitment to the hill country.",
            tourCard: { slug: "galle-to-bakers-bend-day-tour-scenic-inland", title: "Galle to Baker's Bend Day Tour Scenic Inland Nature Escape", description: "A scenic inland nature day tour to Baker's Bend from Galle.", price: "From $423", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1294287/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm what water or adventure activities are included at Baker's Bend before booking, since the itinerary can vary by operator.",
          },
        ],
        faqs: [
          { q: "Is the Galle to Baker's Bend day tour worth it?", a: "Yes, for travelers wanting a genuine scenic nature escape inland, without committing multiple days to the hill country." },
        ],
      };

    case "is-cinnamon-moonstone-tea-factory-fort-worth-it-galle":
      return {
        title: "Is the Cinnamon, Moonstone, Tea Factory and Fort Day Tour Worth It?",
        description: "An honest look at the Galle cinnamon, moonstone, tea factory and fort day tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1186984/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining cinnamon and moonstone craft stops with a tea factory visit and Galle Fort gives a genuinely varied day covering agriculture, gems and heritage, worth it for travelers wanting more substance than a fort-only visit.",
            tourCard: { slug: "galle-cinnamon-moonstone-tea-factory-fort-day-tour", title: "Galle: Cinnamon, Moonstone, Tea Factory & Fort Day Tour", description: "A day tour combining cinnamon, moonstone, a tea factory and Galle Fort.", price: "From $423", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1186984/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring cash if you're interested in buying moonstone jewelry directly at the gem stop.",
          },
        ],
        faqs: [
          { q: "Is the cinnamon, moonstone, tea factory and fort day tour worth it?", a: "Yes, for travelers wanting a genuinely varied day covering agriculture, gems and heritage, beyond a fort-only visit." },
        ],
      };

    case "is-romantic-7day-couple-escape-worth-it-galle":
      return {
        title: "Is the Romantic Sri Lanka 7-Day Private Couple Escape Worth It?",
        description: "An honest look at the 7-day romantic private couple escape through Sri Lanka from Galle.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1223888/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A private 7-day itinerary built specifically around couples, rather than a generic sightseeing route, means romantic stops, private transport, and pacing designed for two, worth it for travelers who want the planning handled around a relationship-focused trip.",
            tourCard: { slug: "romantic-sri-lanka-7-day-private-couple-escape", title: "Romantic Sri Lanka: 7-Day Private Couple Escape", description: "A 7-day private romantic couple escape through Sri Lanka.", price: "From $2366", duration: "7 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1223888/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Communicate any specific romantic touches you'd like in advance, since private tours can often accommodate special requests not listed in the standard package.",
          },
        ],
        faqs: [
          { q: "Is the 7-day romantic couple escape worth it?", a: "Yes, for couples wanting a trip genuinely designed around them, with romantic stops and pacing rather than a generic sightseeing route." },
        ],
      };

    case "is-12day-honeymoon-escape-worth-it-galle":
      return {
        title: "Is the 12 Dreamy Days Romantic Sri Lanka Honeymoon Escape Worth It?",
        description: "An honest look at the 12-day romantic Sri Lanka honeymoon escape.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-859075/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Twelve days gives genuine time to cover Sri Lanka's beaches, hill country, and cultural sites at an unhurried honeymoon pace, worth it for couples who want the full island experience without rushing between stops.",
            tourCard: { slug: "12-dreamy-days-romantic-sri-lanka-honeymoon-escape", title: "12 Dreamy Days – Romantic Sri Lanka Honeymoon Escape", description: "A 12-day romantic honeymoon escape covering Sri Lanka's beaches, hill country, and culture.", price: "From $2957", duration: "12 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-859075/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Request a mix of beach-relaxation days and sightseeing days when booking, so the pace doesn't feel too packed for a honeymoon.",
          },
        ],
        faqs: [
          { q: "Is the 12-day honeymoon escape worth it?", a: "Yes, for couples wanting genuine time to cover the island at an unhurried pace, without rushing between beaches, hill country, and culture." },
        ],
      };

    case "is-negombo-hiniduma-waterfall-cultural-worth-it-galle":
      return {
        title: "Is the Negombo to Hiniduma Church & Waterfall Cultural Day Tour Worth It?",
        description: "An honest look at the Negombo to Hiniduma church, waterfall and cultural day tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1284899/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hiniduma's church and nearby waterfall offer a genuinely quiet, lesser-known day trip option from Negombo, away from the busier southern coast itineraries most travelers follow.",
            tourCard: { slug: "negombo-to-hiniduma-church-waterfall-cultural-day", title: "Negombo To Hiniduma Church & Waterfall + Cultural Day Tour", description: "A day tour from Negombo to Hiniduma's church, waterfall, and cultural sites.", price: "From $491", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1284899/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly for the church visit, and wear footwear suited to the waterfall's wet, uneven terrain.",
          },
        ],
        faqs: [
          { q: "Is the Negombo to Hiniduma church and waterfall tour worth it?", a: "Yes, for travelers wanting a genuinely quiet, lesser-known day trip away from the busier southern coast itineraries." },
        ],
      };

    case "is-moonstone-mine-tour-worth-it-galle":
      return {
        title: "Is the Moonstone Mine Tour Worth It in Galle?",
        description: "An honest look at the moonstone mine tour with museum visit in Galle, a look at Sri Lanka's gem mining industry.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1199232/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Sri Lanka is genuinely one of the world's notable moonstone sources, and this tour gives real insight into the mining process alongside a museum visit, worth it for travelers curious about gemstones beyond just shopping for finished jewelry.",
            tourCard: { slug: "moonstone-mine-tour-with-museum-visit-in-galle", title: "Moonstone Mine Tour with Museum Visit in Galle", description: "A tour of a moonstone mine with a museum visit in Galle.", price: "From $153", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1199232/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear shoes you don't mind getting dusty, since the mine visit genuinely involves walking through an active working site." },
        ],
        faqs: [
          { q: "Is the moonstone mine tour worth it in Galle?", a: "Yes, for travelers curious about Sri Lanka's genuine gem mining industry, going beyond simply shopping for finished jewelry." }
        ],
      };

    case "is-galle-fort-street-food-walk-worth-it-galle":
      return {
        title: "Is the Galle Fort Street Food Walk Worth It?",
        description: "An honest look at the Galle Fort street food walk, a culinary alternative to the fort's usual heritage sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-789978/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This gives genuine access to Galle Fort's everyday food scene tucked between its colonial buildings, worth it for travelers wanting real local flavor rather than just walking the fort's ramparts and photographing the architecture.",
            tourCard: { slug: "galle-fort-street-food-walk", title: "Galle Fort Street Food Walk", description: "A guided street food walk through Galle Fort.", price: "From $153", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-789978/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come hungry and pace yourself across multiple stops — a genuine food walk covers more ground than a single meal." },
        ],
        faqs: [
          { q: "Is the Galle Fort street food walk worth it?", a: "Yes, for travelers wanting genuine local flavor tucked between the fort's colonial buildings, beyond just the usual photo stops." }
        ],
      };

    case "is-vespa-tour-galle-fort-worth-it-galle":
      return {
        title: "Is the Vespa Tour of Galle Fort Worth It?",
        description: "An honest look at the Vespa tour of Galle Fort with an optional photoshoot, a stylish alternative to walking the fort's streets.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1277643/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Touring the fort's cobbled streets by vintage-style Vespa gives a genuinely photogenic, stylish alternative to walking, and the optional photoshoot makes this worth it specifically for travelers wanting memorable images alongside the sightseeing.",
            tourCard: { slug: "galle-vespa-tour-of-galle-fort-with-optional", title: "Galle: Vespa Tour of Galle Fort with Optional Photoshoot", description: "A Vespa tour of Galle Fort with an optional photoshoot.", price: "From $151", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1277643/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Add the photoshoot option specifically if photos are a priority — the Vespa and fort backdrop genuinely photograph well together." },
        ],
        faqs: [
          { q: "Is the Vespa tour of Galle Fort worth it?", a: "Yes, for a genuinely photogenic, stylish way to see the fort, especially worth it with the optional photoshoot add-on." }
        ],
      };

    case "is-lagoon-canoeing-worth-it-galle":
      return {
        title: "Is the Lagoon Canoeing Tour Worth It in Galle?",
        description: "An honest look at the Galle lagoon canoeing tour with hotel pickup, a quiet paddling activity away from the fort's crowds.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1186103/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Paddling the lagoon by canoe gives a genuinely peaceful, slow-paced activity distinct from Galle Fort's busier heritage sightseeing, worth it for travelers wanting a quiet nature break with real wildlife-spotting potential along the water.",
            tourCard: { slug: "galle-lagoon-canoeing-tour-with-hotel-pickup", title: "Galle: Lagoon Canoeing Tour with Hotel Pickup", description: "A lagoon canoeing tour with hotel pickup in Galle.", price: "From $128", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1186103/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go in the early morning for genuinely calmer water and better wildlife-spotting chances along the lagoon." },
        ],
        faqs: [
          { q: "Is the lagoon canoeing tour worth it in Galle?", a: "Yes, for a genuinely peaceful nature break distinct from the fort's busier heritage sightseeing, with real wildlife-spotting potential." }
        ],
      };

    case "is-gem-making-workshop-worth-it-galle":
      return {
        title: "Is the Gem Making Workshop Worth It in Galle?",
        description: "An honest look at Galle's gem making workshop with certificate, a hands-on introduction to Sri Lanka's gem-cutting craft.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1081521/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning real gem-cutting technique rather than just shopping for finished stones gives genuine insight into Sri Lanka's gem industry, and the included certificate makes this a worthwhile memento for travelers with a real interest in the craft.",
            tourCard: { slug: "galle-gem-making-workshop-with-certificate", title: "Galle: Gem Making Workshop with Certificate", description: "A hands-on gem making workshop with a completion certificate in Galle.", price: "From $111", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1081521/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior experience is needed — instructors genuinely guide beginners through the full cutting process step by step." },
        ],
        faqs: [
          { q: "Is the gem making workshop worth it in Galle?", a: "Yes, for travelers wanting genuine hands-on insight into Sri Lanka's gem-cutting craft, with a certificate as a worthwhile memento." }
        ],
      };

    case "is-fort-walk-400-years-stories-worth-it-galle":
      return {
        title: "Is the Galle Fort Walk Through 400 Years of Stories Worth It?",
        description: "An honest look at the guided storytelling walk through Galle Fort, which trades a standard sights checklist for the fort's layered Portuguese, Dutch, and British history.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-951966/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Galle Fort is easy to wander alone, but its 400 years of colonial layers are nearly invisible without context, so a storytelling-focused walk is worth it for travelers who want to understand what they're looking at rather than just photograph the ramparts.",
            tourCard: { slug: "galle-fort-walk-through-400-years-of-sparking", title: "Galle Fort: Walk Through 400 Years of Sparking Stories", description: "A guided storytelling walk through Galle Fort's 400 years of colonial history.", price: "From $60", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-951966/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go in the late afternoon when the ramparts are cooler and the light is best for the lighthouse and harbor views." },
        ],
        faqs: [
          { q: "Is the Galle Fort walk through 400 years of stories worth it?", a: "Yes, for travelers who want the fort's colonial history explained rather than just a self-guided wander." }
        ],
      };

    case "is-river-boat-farm-to-table-cooking-worth-it-galle":
      return {
        title: "Is the River Boat Tour with Farm-to-Table Cooking Class Worth It in Galle?",
        description: "An honest look at this river boat and cooking combo, which pairs a quiet boat ride with a hands-on farm-to-table meal rather than a standard restaurant cooking class.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1098685/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing the boat ride with sourcing and cooking the meal itself gives a more complete sense of how Sri Lankan home cooking actually works than a stand-alone cooking class, worth it for travelers who want the full farm-to-plate experience in one short outing.",
            tourCard: { slug: "galle-river-boat-tour-with-farm-to-table-cooking", title: "Galle: River Boat Tour with Farm-to-Table Cooking Class", description: "A river boat tour combined with a farm-to-table cooking class in Galle.", price: "From $81", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1098685/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come hungry — the meal you help cook is the main event, not a light tasting portion." },
        ],
        faqs: [
          { q: "Is the river boat tour with farm-to-table cooking class worth it in Galle?", a: "Yes, for travelers who want a complete farm-to-plate experience rather than a stand-alone cooking class." }
        ],
      };

    case "is-gems-batik-koggala-lake-tour-worth-it-galle":
      return {
        title: "Is the Gems, Batik, and Koggala Lake Guided Tour Worth It from Galle?",
        description: "An honest look at this half-day combo covering a gem showroom, a batik workshop, and a Koggala Lake visit from Galle.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1431234/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This combines three distinct crafts and sights, gems, batik, and the lake, into one half day, worth it for travelers who want a broad sampler of southern Sri Lanka's traditional crafts without booking three separate activities, though it moves quickly between stops.",
            tourCard: { slug: "from-galle-gems-batik-and-koggala-lake-guided-tour", title: "From Galle: Gems, Batik, and Koggala Lake Guided Tour", description: "A half-day guided tour covering gems, batik, and Koggala Lake from Galle.", price: "From $82", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1431234/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "There's no obligation to buy at the gem or batik stops, treat them as craft demonstrations rather than a shopping trip." },
        ],
        faqs: [
          { q: "Is the gems, batik, and Koggala Lake guided tour worth it from Galle?", a: "Yes, for travelers who want a broad sampler of southern Sri Lanka's crafts and sights in one half day." }
        ],
      };

    default:
      return null;
  }
}
