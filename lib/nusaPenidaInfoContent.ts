// Nusa Penida authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getNusaPenidaInfoContent() -> getCityInfoContent().
// Tour cards are added after the Bali import lands and the slugs exist.
import type { CityInfoData } from './cityInfoContent';

const IMG = '/bali-hero.webp';

export function getNusaPenidaInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    case "getting-to-nusa-penida":
      return {
        title: "Getting to Nusa Penida: Which Harbour, Which Boat, and Why the Crossing Is Not Always Smooth",
        seoTitle: "How to Get to Nusa Penida 2026",
        description: "Sanur versus Padang Bai versus Kusamba, what a fast-boat crossing is really like, the wet walk to the boat, and the return that fills up by mid-afternoon.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/fast-boat-transfer-between-sanur-and-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "ship", label: "Main route", value: "Sanur to Sampalan or Toya Pakeh, about 45 minutes by fast boat" },
          { icon: "map", label: "Other ports", value: "Padang Bai from the east; Kusamba is a shorter, rougher crossing" },
          { icon: "clock", label: "First boats", value: "Around 7 to 7:30am; day-trippers want the earliest" },
          { icon: "waves", label: "Sea state", value: "Choppy in the dry-season afternoons; rough in wet-season swells" },
          { icon: "footprints", label: "Boarding", value: "Often wading from the beach with bags overhead" },
        ],
        sections: [
          {
            title: "Getting to Nusa Penida: Which Harbour, Which Boat, and Why the Crossing Is Not Always Smooth",
            icon: "ship",
            content: "Nusa Penida is the big, dry, cliff-edged island south-east of Bali, separated from it by a strait that fast boats cross in about forty-five minutes. Getting there is easy. Getting there well means knowing which harbour to leave from, what the boat is like, and that the sea between the islands has moods.",
            tourCard: {
              slug: "fast-boat-transfer-between-sanur-and-nusa-penida",
              title: "Fast-Boat Transfer between Sanur and Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 11.50",
              duration: "30 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/fast-boat-transfer-between-sanur-and-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Sanur: the main route",
            icon: "map",
            content: "Most boats leave from Sanur on Bali's south-east coast, and Sanur has a proper harbour now rather than the old beach launch. Departures run from around seven in the morning through the afternoon, with the first boats full of day-trippers and the later ones of people staying over.\n\nSanur is forty-five minutes from Uluwatu or Seminyak in early traffic, about an hour from Canggu, and an hour or more from Ubud. For a day trip that is the number to build around: the 6am alarm is the price of the earliest boat, and the earliest boat is the difference between Kelingking with a hundred people and Kelingking with a thousand.",
            tourCard: {
              slug: "bali-sanur-snorkeling-day-trip-to-nusa-penida-3-sites-nusa-penida",
              title: "Bali Sanur: Snorkeling day trip to Nusa Penida 3 sites (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 153.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/bali-sanur-snorkeling-day-trip-to-nusa-penida-3-sites-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Padang Bai and Kusamba",
            icon: "map",
            content: "Padang Bai, on the east coast, is the sensible port if you are coming from Amed, Candidasa or Sidemen, and it also serves Lombok and the Gilis. Kusamba, near Klungkung, is the shortest crossing, used by locals and some tour operators; the boats are smaller and the sea is felt more.\n\nAll three land you on Penida's north coast at Toya Pakeh, Sampalan or Buyuk, within a few kilometres of each other.",
            tourCard: {
              slug: "kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida",
              title: "Kelingking Beach, Broken Beach and Sunset Dinner in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 44.00",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "What the crossing is like",
            icon: "waves",
            content: "The fast boats are enclosed and seat forty to a hundred people. In the dry-season mornings the strait is usually calm; by afternoon the wind picks up and the return is bouncier. In the wet season, and on any day with a big southern swell, the crossing can be genuinely rough, and boats are occasionally cancelled.\n\nBoarding at some harbours still means wading in from the beach with your bag held up, and the crew will take luggage from you. Wear shoes that can get wet, keep phones and passports in a dry bag, and if you are prone to seasickness sit at the back and take something before, not after.",
            tourCard: {
              slug: "private-car-hire-with-driver-in-nusa-penida",
              title: "Private Car Hire with Driver in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 63.00",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-car-hire-with-driver-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Booking the return",
            icon: "clock",
            content: "The return boats in the late afternoon fill with the day-trip crowd, and turning up at the harbour at four hoping for a seat is how people end up staying an unplanned night. Book the return when you book the outbound; the tours listed here for Penida do that, and include the mainland pickup so Sanur at 6:30 is not your problem.",
            tourCard: {
              slug: "nusa-penida-fast-boat-ticket",
              title: "Nusa Penida Fast Boat Ticket",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 17.00",
              duration: "Full day",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-fast-boat-ticket/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How long is the boat from Sanur to Nusa Penida?", a: "About forty-five minutes by fast boat. Boats run from around seven in the morning; the earliest ones are the day-trippers' boats." },
          { q: "Is the boat to Nusa Penida rough?", a: "Usually calm in dry-season mornings and choppier in the afternoons. In the wet season or on a big swell it can be rough and boats are occasionally cancelled." },
          { q: "Which harbour is best for Nusa Penida?", a: "Sanur for anyone based in the south or Ubud. Padang Bai if coming from east Bali. Kusamba is the shortest crossing but on smaller boats." },
          { q: "Do I need to book the return boat?", a: "Yes. Afternoon return boats fill with day-trippers. Book both directions together or use a tour that includes them." },
        ],
      };

    case "kelingking-beach-guide":
      return {
        title: "Kelingking Beach: The View Is Free, the Climb Down Is Not for Everyone",
        seoTitle: "Kelingking Beach Nusa Penida Guide 2026",
        description: "What you see from the top, what the descent to the sand actually involves, the swimming warning that is not an exaggeration, and when to arrive.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "camera", label: "The viewpoint", value: "The T-rex cliff; the famous photograph; a short walk from the car park" },
          { icon: "footprints", label: "The descent", value: "Steep, exposed, with bamboo handrails; 45 to 60 minutes down, longer up" },
          { icon: "alert", label: "Swimming", value: "Do not. The shore break and rip have taken lives here" },
          { icon: "clock", label: "Arrive", value: "Before 9am or after 3pm; the middle of the day is a queue" },
          { icon: "sun", label: "Shade and water", value: "None on the path; carry a litre per person" },
        ],
        sections: [
          {
            title: "Kelingking Beach: The View Is Free, the Climb Down Is Not for Everyone",
            icon: "camera",
            content: "Kelingking is the photograph of Nusa Penida: a headland shaped like a dinosaur's head and neck, with a white beach in the crook of it and blue water a couple of hundred metres below. The viewpoint is a few minutes from the car park along the cliff, and that view is genuinely as good as the pictures.\n\nThe beach at the bottom is a separate proposition, and the difference between the two is the thing to understand before you go.",
            tourCard: {
              slug: "kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida",
              title: "Kelingking Beach, Broken Beach and Sunset Dinner in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 44.00",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "The climb down",
            icon: "footprints",
            content: "The path to the sand runs down the spine of the headland: steep, loose, in places almost a scramble, with bamboo railings that are more suggestion than support and long stretches with a drop on one side. It takes most people forty-five minutes to an hour to go down and longer, in full sun, to come back up. There is no shade and no water on it.\n\nIt is doable for fit adults in proper shoes with a litre of water each. It is not for flip-flops, for small children, for anyone with knees that complain on stairs, or for the hour after lunch. Plenty of people start down, look at the second section, and sensibly turn round.",
            tourCard: {
              slug: "tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida",
              title: "Tembeling beach and forest, kelingking beach broken in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 75.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "The beach, and the sea",
            icon: "alert",
            content: "The sand is soft and white and the setting, enclosed by cliffs, is extraordinary. The sea is not for swimming. The beach faces the open Indian Ocean with no reef to break the swell, the shore break dumps hard, and there is a rip that pulls straight out. People have drowned here, most of them strong swimmers who went in to their waist. Paddle at the very edge if you must; do not go in.",
            tourCard: {
              slug: "kelingking-and-tembeling-beach-tour-in-nusa-penida",
              title: "Kelingking and Tembeling Beach Tour in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 99.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-and-tembeling-beach-tour-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "When to come",
            icon: "clock",
            content: "The viewpoint is on every day-trip route and by ten in the morning there is a queue for the photo spot and a car park full of vans. Before nine, or after three when the day-trippers head for the boat, it is calm and the light is better.\n\nStaying a night on the island is what makes the early hour possible without a 4am start on Bali. For a day trip, this is the stop to do first, before the others.",
            tourCard: {
              slug: "la-rossa-beach-club-food-and-drink-e-voucher-in-nusa-penida",
              title: "La Rossa Beach Club food and drink E-Voucher in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 19.50",
              duration: "Flexible",
              image: "https://images.asiabylocals.com/asiabylocals/tours/la-rossa-beach-club-food-and-drink-e-voucher-in-nusa-penida/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can you go down to Kelingking beach?", a: "Yes, by a steep, exposed path down the headland that takes about an hour down and longer up. It suits fit adults in proper shoes; many people wisely stop at the viewpoint." },
          { q: "Can you swim at Kelingking beach?", a: "No. The beach faces open ocean with a heavy shore break and a rip current, and there have been drownings. Look, paddle at the edge at most, do not swim." },
          { q: "What time should I visit Kelingking?", a: "Before nine in the morning or after three in the afternoon. In between, the viewpoint has a photo queue and the car park is full." },
          { q: "How long do you need at Kelingking?", a: "Thirty minutes for the viewpoint. Two to three hours if you go down to the beach and back." },
        ],
      };

    case "nusa-penida-west-vs-east":
      return {
        title: "Nusa Penida West or East: Two Different Days, and Why One Trip Cannot Do Both",
        seoTitle: "Nusa Penida West Tour vs East Tour 2026",
        description: "What is on each side of the island, how bad the roads are, and how to choose if you only have one day.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "compass", label: "West", value: "Kelingking, Broken Beach, Angel's Billabong, Crystal Bay" },
          { icon: "compass", label: "East", value: "Diamond Beach, Atuh, the Thousand Islands viewpoint, Tree House" },
          { icon: "car", label: "Roads", value: "Narrow, potholed, steep; 30 km can take 90 minutes" },
          { icon: "clock", label: "One day", value: "One side, properly; both sides means seeing everything from a car" },
          { icon: "waves", label: "Swimming", value: "Crystal Bay in the west; Diamond and Atuh are viewpoints more than swims" },
        ],
        sections: [
          {
            title: "Nusa Penida West or East: Two Different Days, and Why One Trip Cannot Do Both",
            icon: "compass",
            content: "Every Penida tour is sold as 'west' or 'east', and the split is not marketing. The island is bigger than it looks from Bali, the roads between the two sides are slow and rough, and the sights on each side are clustered. A west day and an east day are each a full day. A 'west and east' day exists and is a long time in a van looking at things through a window.",
            tourCard: {
              slug: "nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida",
              title: "Nusa Penida Journey to Atuh Diamond Beach and Tree House Tour (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 117.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "The west",
            icon: "map",
            content: "The west is the famous side. Kelingking's dinosaur cliff, then Broken Beach, a collapsed sea cave that has left a natural arch with the ocean flowing through it, and Angel's Billabong next door, a tidal rock pool that is safe to enter only at low tide in calm seas and lethal when swell comes over the lip. Crystal Bay finishes the day with an actual swimmable beach and sunset.\n\nIt is the day to do if you only have one, and it is the day everyone does, so start early.",
            tourCard: {
              slug: "kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida",
              title: "Kelingking Beach, Broken Beach and Sunset Dinner in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 44.00",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "The east",
            icon: "map",
            content: "The east is quieter and, for a lot of people, better. Diamond Beach is a white cove beneath limestone spires reached by a staircase carved into the cliff, with a swimming warning nearly as serious as Kelingking's. Atuh beach is the next cove along, with a warung on the sand. The Thousand Islands viewpoint looks over a string of rock islets from a cliff path, and the tree house nearby has become a photo stop in its own right.\n\nDrive times from the north-coast harbours are longer to the east, which is why the day-trip crowd mostly goes west.",
            tourCard: {
              slug: "3-day-diving-tour-at-nusa-penida-amed-and-tulamben",
              title: "3-Day Diving Tour at Nusa Penida, Amed, and Tulamben",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 533.50",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/3-day-diving-tour-at-nusa-penida-amed-and-tulamben/img0/1600.webp",
            },
          },
          {
            title: "The roads",
            icon: "car",
            content: "Penida's roads are the thing no brochure shows. Away from the north coast they are narrow, steeply cut into the hills, and broken up by potholes and washouts, and the vans that carry tours crawl through them. Thirty kilometres is an hour and a half. This is the reason a one-day tour covers one side, and it is the reason scooter rental here is more dangerous than on Bali: the surfaces catch out experienced riders every week.",
            tourCard: {
              slug: "tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida",
              title: "Tembeling beach and forest, kelingking beach broken in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 75.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Choosing",
            icon: "lightbulb",
            content: "One day, first visit: west. Two days, staying over: west then east, with the early morning at Kelingking on the second day if you can face the road again. Snorkelling with mantas is a third kind of day, by boat around the south-west coast, and combines with a shortened west tour rather than a full one.\n\nThe tours listed here for Nusa Penida are split the same way, with named drivers who know which road washed out last week.",
            tourCard: {
              slug: "3-days-nusa-penida-tour-west-east-and-nusa-lembongan-nusa-penida",
              title: "3 Days Nusa Penida Tour: West, East and Nusa Lembongan (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 227.00",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/3-days-nusa-penida-tour-west-east-and-nusa-lembongan-nusa-penida/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Nusa Penida west or east better?", a: "West for the famous sights, Kelingking and Broken Beach, and a swim at Crystal Bay. East for Diamond Beach and quieter viewpoints. First visit with one day: west." },
          { q: "Can you do Nusa Penida west and east in one day?", a: "It is sold, but it means most of the day in a van on rough roads and a few minutes at each stop. One side per day sees it properly." },
          { q: "Is Angel's Billabong safe to swim in?", a: "Only at low tide on a calm day, and only inside the pool. When swell comes over the lip it is extremely dangerous and people have been swept out." },
          { q: "How bad are the roads on Nusa Penida?", a: "Narrow, steep and broken outside the north coast. Thirty kilometres can take an hour and a half, which is why tours cover one side of the island per day." },
        ],
      };

    case "nusa-penida-manta-snorkelling-guide":
      return {
        title: "Snorkelling with Manta Rays at Nusa Penida: Where They Are, the Odds, and the Swell Problem",
        seoTitle: "Nusa Penida Manta Snorkelling Guide 2026",
        description: "The cleaning stations at Manta Point and Manta Bay, what a snorkelling trip visits, how often you actually see mantas, and the days the boats cannot go.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-and-gamat-bay-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "fish", label: "Where", value: "Manta Point and Manta Bay on the south-west coast; year round" },
          { icon: "ship", label: "Trips", value: "Half-day by boat, usually with Crystal Bay, Gamat Bay or Wall Point added" },
          { icon: "waves", label: "Conditions", value: "Manta Point takes open-ocean swell; trips are cancelled when it is big" },
          { icon: "thermometer", label: "Water", value: "Cool upwellings, sometimes low 20s°C; a rash vest or short wetsuit helps" },
          { icon: "alert", label: "Rules", value: "No touching, no chasing, no flash; stay off the cleaning station" },
        ],
        sections: [
          {
            title: "Snorkelling with Manta Rays at Nusa Penida: Where They Are, the Odds, and the Swell Problem",
            icon: "fish",
            content: "Reef manta rays live around Nusa Penida all year, and they come in to two spots on the island's south-west coast to be cleaned by small fish: Manta Point, under the cliffs at the southern tip, and Manta Bay, a little north. Because the cleaning stations are shallow, you can snorkel over them, which is rare, and it is the reason the boats go.",
            tourCard: {
              slug: "manta-point-and-gamat-bay-snorkeling-tour-in-nusa-penida",
              title: "Manta Point and Gamat Bay Snorkeling Tour in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 15.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-and-gamat-bay-snorkeling-tour-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "The odds",
            icon: "fish",
            content: "Most days there are mantas at one station or the other, and on a good morning several will circle a few metres below you for as long as you care to float. It is not guaranteed. They are wild animals, and there are days when the boats sit over the station for half an hour and nothing comes.\n\nThe better operators go to Manta Point first and early, when the water is clearest and the crowd of boats smallest, and switch to Manta Bay if the first is empty.",
            tourCard: {
              slug: "nusa-penida-private-snorkeling-manta-rays-and-land-tour",
              title: "Nusa Penida Private Snorkeling, Manta Rays and Land Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 141.50",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-private-snorkeling-manta-rays-and-land-tour/img0/1600.webp",
            },
          },
          {
            title: "The swell",
            icon: "waves",
            content: "Manta Point faces the open Indian Ocean and takes the same swell that makes the cliffs spectacular. On a big-swell day, common in the dry season and after storms in the wet, the boats cannot safely hold position and the trip goes to the more sheltered sites instead, or does not go. That is the operator's call on the morning and it is the right one; the stories of people thrown against the cliff here are true.\n\nThe water is also cold at times, fed by upwellings from deep water, and a rash vest or a thin wetsuit turns a shivering fifteen minutes into a comfortable forty.",
            tourCard: {
              slug: "nusa-penida-3-spot-manta-bay-snorkel-with-gopro",
              title: "Nusa Penida 3-Spot Manta Bay Snorkel with GoPro",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 38.50",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-3-spot-manta-bay-snorkel-with-gopro/img0/1600.webp",
            },
          },
          {
            title: "The rest of the trip",
            icon: "map",
            content: "A snorkelling half day usually adds Crystal Bay for its coral and the chance of a mola mola in season, Gamat Bay for fish and clear water, and a drift along Wall Point or the mangrove reefs of Lembongan. Trips leave from the harbours on the north coast of Penida or from Sanur on Bali with the crossing built in, and the tours listed here cover both.",
            tourCard: {
              slug: "manta-rays-snorkeling-trip-in-nusa-penida",
              title: "Manta Rays Snorkeling Trip in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 34.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/manta-rays-snorkeling-trip-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Behaving around mantas",
            icon: "alert",
            content: "Float still and let them come. Do not swim at them, do not dive down onto the cleaning station, do not touch, and turn the flash off. A manta that is harassed leaves the station, and the next boat sees nothing. Fins on, so you can hold position against current without flailing; the guides will tell you where the current runs.",
            tourCard: {
              slug: "nusa-penida-snorkeling-to-manta-point-and-manta-bay-nusa-penida",
              title: "Nusa Penida Snorkeling to Manta Point and Manta Bay (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.00",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-snorkeling-to-manta-point-and-manta-bay-nusa-penida/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can you see manta rays at Nusa Penida all year?", a: "Yes. Reef mantas are resident and use the cleaning stations at Manta Point and Manta Bay year round. Sightings are usual but never guaranteed." },
          { q: "Is the manta snorkelling safe?", a: "In calm conditions, yes, with a guide and a life jacket if you want one. On big-swell days Manta Point is dangerous and operators divert or cancel; trust that call." },
          { q: "How cold is the water at Manta Point?", a: "Often cooler than the rest of Bali because of deep-water upwellings, sometimes in the low twenties Celsius. A rash vest or short wetsuit is worth having." },
          { q: "What else is on a Nusa Penida snorkelling trip?", a: "Usually Crystal Bay, Gamat Bay and a drift at Wall Point or off Lembongan, in a half day by boat." },
        ],
      };

    case "best-time-to-visit-nusa-penida":
      return {
        title: "Best Time to Visit Nusa Penida: Sea Conditions Matter More Than Rain",
        seoTitle: "Best Time to Visit Nusa Penida 2026",
        description: "When the crossing is calm, when Angel's Billabong is safe, when the mola mola appear, and the dry island's surprisingly short wet season.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-nusa-penida-day-tour-with-jet-ski-and-sea-walker/img0/1600.webp",
        fastFacts: [
          { icon: "sun", label: "Dry season", value: "April to October; calm mornings, big afternoon swell on the south-west" },
          { icon: "umbrella", label: "Wet season", value: "December to February mainly; short on this dry island" },
          { icon: "fish", label: "Mola mola", value: "Roughly July to October at Crystal Bay and the deep sites" },
          { icon: "users", label: "Busiest", value: "July, August and the Christmas fortnight; weekends all year" },
          { icon: "moon", label: "Nyepi", value: "One day in March: no boats, no movement, whole island indoors" },
        ],
        sections: [
          {
            title: "Best Time to Visit Nusa Penida: Sea Conditions Matter More Than Rain",
            icon: "waves",
            content: "Penida is drier than Bali, with a wet season that is shorter and less soaking, so rain is rarely the thing that spoils a day here. The sea is. The crossing, the tidal pools, the manta sites and the beaches all depend on swell and tide, and those follow the seasons more reliably than the clouds do.",
            tourCard: {
              slug: "private-nusa-penida-day-tour-with-jet-ski-and-sea-walker",
              title: "Private Nusa Penida Day Tour with Jet Ski and Sea Walker",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 124.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-nusa-penida-day-tour-with-jet-ski-and-sea-walker/img0/1600.webp",
            },
          },
          {
            title: "Dry season, April to October",
            icon: "sun",
            content: "Mornings are calm and clear, which makes the early boat and the early Kelingking the right call. From mid-morning the trade wind builds and the south-west coast takes swell, so Angel's Billabong is often unsafe by lunch and Manta Point can be off for the afternoon. The mola mola, the huge sunfish, come up from deep water between roughly July and October and draw divers to Crystal Bay.\n\nJuly and August are the peak, and the viewpoints have queues.",
            tourCard: {
              slug: "nusa-penida-private-snorkeling-manta-rays-and-land-tour",
              title: "Nusa Penida Private Snorkeling, Manta Rays and Land Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 141.50",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-private-snorkeling-manta-rays-and-land-tour/img0/1600.webp",
            },
          },
          {
            title: "Wet season, November to March",
            icon: "umbrella",
            content: "Rain comes as storms, mostly December to February, and the island stays browner and dustier than Bali between them. The strait can be rougher in the wet-season swells and crossings are occasionally cancelled, so build a spare day into a trip if the boat matters. Outside Christmas it is the quiet time, and Kelingking without a queue is worth a shower.",
            tourCard: {
              slug: "private-car-hire-with-driver-in-nusa-penida",
              title: "Private Car Hire with Driver in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 63.00",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-car-hire-with-driver-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Nyepi",
            icon: "moon",
            content: "The Balinese day of silence in March applies to Penida as it does to Bali: no boats run, no one leaves their accommodation, no lights after dark, for twenty-four hours from six in the morning. The date moves each year. Do not plan a crossing on it, in either direction.",
            tourCard: {
              slug: "3-day-must-do-highlights-nature-and-culture-tour-in-nusa-penida",
              title: "3-Day Must-Do Highlights Nature and Culture Tour in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 401.00",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/3-day-must-do-highlights-nature-and-culture-tour-in-nusa-penida/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "When is the best time to visit Nusa Penida?", a: "May, June or September for calm dry-season mornings without the peak crowd. July to October if the mola mola sunfish are the goal." },
          { q: "Is Nusa Penida good in the rainy season?", a: "Better than Bali, because the island is dry and its wet season is short. The main risk is a rough or cancelled crossing on big-swell days." },
          { q: "When is Angel's Billabong safe?", a: "At low tide on a calm morning. In the dry season the afternoon swell often makes it unsafe by lunchtime; local guides make the call on the day." },
          { q: "Do boats run to Nusa Penida on Nyepi?", a: "No. Nothing moves on Nyepi, one day in March. Plan crossings on either side of it." },
        ],
      };

    case "nusa-penida-day-trip-or-overnight":
      return {
        title: "Nusa Penida: Day Trip or Stay the Night? The Honest Trade-off",
        seoTitle: "Nusa Penida Day Trip vs Overnight 2026",
        description: "What a day trip from Bali really costs in hours, what a night on the island buys you, and where to stay if you do.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/padi-open-water-package-with-2-night-stay-in-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Day trip", value: "10 to 12 hours door to door from the south coast; more from Ubud or Canggu" },
          { icon: "moon", label: "Overnight", value: "Kelingking at dawn, both sides of the island, a calmer boat" },
          { icon: "map", label: "Where to stay", value: "North coast near the harbours for convenience; the west for the cliffs" },
          { icon: "car", label: "On the island", value: "A driver for the day or a scooter for confident riders only" },
          { icon: "wallet", label: "Cost", value: "A night on Penida is usually cheaper than a night on Bali" },
        ],
        sections: [
          {
            title: "Nusa Penida: Day Trip or Stay the Night? The Honest Trade-off",
            icon: "lightbulb",
            content: "Nusa Penida can be done as a day trip from Bali, and most people do it that way: early pickup, the boat, a van around the west side, the boat back, home by dark. It works. It is also the most tiring day most visitors spend in Bali, and it sees the island's best places at their worst hour.",
            tourCard: {
              slug: "padi-open-water-package-with-2-night-stay-in-nusa-penida",
              title: "PADI Open Water Package with 2 Night Stay in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 755.50",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/padi-open-water-package-with-2-night-stay-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "What the day trip involves",
            icon: "clock",
            content: "From the south coast, a 6am pickup, Sanur by seven, on the island by eight, and a van to Kelingking, Broken Beach, Angel's Billabong and Crystal Bay with lunch somewhere in between. Back on a late-afternoon boat, in the hotel by six or seven. From Ubud or Canggu, add an hour each way.\n\nYou arrive at Kelingking with everyone else who took the early boat and leave Crystal Bay before the light gets good. It is a lot of van. For a first look, it is fine, and the tours listed here do it with the boat and pickup included so the logistics are not yours.",
            tourCard: {
              slug: "nusa-penida-package-2-day-1-night-snorkeling-and-tour-island",
              title: "Nusa Penida Package 2-Day 1-Night : Snorkeling and Tour Island",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 271.00",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-package-2-day-1-night-snorkeling-and-tour-island/img0/1600.webp",
            },
          },
          {
            title: "What a night buys",
            icon: "moon",
            content: "Staying one night, arriving on a midday boat and leaving the following afternoon, changes the trip. You do the west side in the late afternoon when the vans are leaving, sleep, and are at Kelingking before eight the next morning with the cliff to yourself. Then the east side, or the mantas, before the boat home. The crossing in the middle of the day is calmer than the afternoon return the day-trippers take.\n\nTwo nights adds the snorkelling and removes the rush entirely.",
            tourCard: {
              slug: "fun-dive-safari-2-days-1-night-4-dives-in-nusa-penida",
              title: "Fun Dive Safari 2 Days 1 Night (4 Dives) in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 405.50",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/fun-dive-safari-2-days-1-night-4-dives-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Where to stay",
            icon: "map",
            content: "The north coast around Toya Pakeh and Sampalan has most of the guesthouses and is closest to the harbours and the good warungs. The west, near Crystal Bay and on the cliffs above Kelingking, has the views and the sunsets and longer drives to everything else. Accommodation is simpler and cheaper than Bali; a clean guesthouse with a view is the norm rather than a resort.",
            tourCard: {
              slug: "snorkel-tour-adventure-2-days-1-night-in-nusa-penida",
              title: "Snorkel + Tour Adventure 2 Days 1 Night in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 133.00",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/snorkel-tour-adventure-2-days-1-night-in-nusa-penida/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Nusa Penida worth a day trip?", a: "Yes, for a first look at the west side. It is a ten-to-twelve-hour day with a lot of time in a van, and the sights are at their busiest when you reach them." },
          { q: "Is it better to stay overnight on Nusa Penida?", a: "For most people, yes. One night gives you Kelingking at dawn, both sides of the island, and calmer boats. It is also usually cheaper per night than Bali." },
          { q: "Where should I stay on Nusa Penida?", a: "North coast near the harbours for convenience and food; the west near Crystal Bay for views and sunsets." },
          { q: "How do you get around Nusa Penida?", a: "A driver for the day, arranged through the tour or your guesthouse. Scooters are cheap but the roads are rough and only suit confident, licensed riders." },
        ],
      };

    case "diamond-beach-and-atuh-guide":
      return {
        title: "Diamond Beach and Atuh Beach: The Cliff Steps, the Shore Break, and the Rest of Nusa Penida's East",
        seoTitle: "Diamond Beach Nusa Penida Guide 2026",
        description: "How the stairs down to Diamond Beach work, why it is a beach for the picture and not the swim, Atuh across the headland, the tree house and the Thousand Islands viewpoint, and the time the east side needs.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "footprints", label: "Steps", value: "Cut into the cliff in 2018; 10 to 15 minutes down" },
          { icon: "droplet", label: "Sea", value: "Strong shore break; no lifeguard" },
          { icon: "map", label: "Atuh", value: "The next cove, reached by its own steps" },
          { icon: "camera", label: "Viewpoints", value: "Thousand Islands, Rumah Pohon tree house" },
          { icon: "car", label: "From the harbour", value: "About 1.5 hours on narrow roads" },
          { icon: "sun", label: "Best light", value: "Morning on the white cliffs" },
        ],
        sections: [
          {
            title: "Diamond Beach",
            icon: "camera",
            content: "Diamond Beach is a wedge of white sand at the foot of a limestone cliff on Nusa Penida's south-east corner, named for the pointed rock stacks off its end. Until 2018 it was viewed from above; then a staircase was cut into the cliff face, and it became possible to walk down. The view from the top of the steps, along the cliff to the stacks, is the photograph. The beach at the bottom is small, the sand is coarse, and the sea comes in with a shore break that knocks people over; there is no lifeguard and the currents beyond the break are strong. Go down for the walk and the base of the cliff, not for a swim.",
            tourCard: {
              slug: "nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida",
              title: "Nusa Penida Journey to Atuh Diamond Beach and Tree House Tour (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 117.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Atuh Beach",
            icon: "droplet",
            content: "Atuh is the next cove east, on the other side of the headland from Diamond Beach, and the two share the same car park area with the steps going down opposite sides. Atuh's beach is larger and more sheltered, with a few warungs under umbrellas selling coconuts and grilled fish, and the water is calmer at low tide, though the same care applies. The rock arch in the bay and the stacks make it as photogenic as its neighbour and it is usually less crowded. Coming down to one and up the other, with an hour on the sand, is a fair half-day.",
            tourCard: {
              slug: "kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida",
              title: "Kelingking Beach, Broken Beach and Sunset Dinner in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 43.64",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "The viewpoints",
            icon: "map",
            content: "Ten minutes from the beaches, the Thousand Islands viewpoint, Raja Lima, looks along the coast at a line of small rock islands in the sea, and the Rumah Pohon tree houses, wooden huts on stilts on the cliff edge, are the spot everyone photographs from. The tree houses are rented for the night and are otherwise a queue for the photo. A little further, the Teletubbies hills are rounded green hills that are worth a stop from the road and no more. Together with the beaches these are the east side, and they are an hour and a half from the harbour on roads that are narrow and poor.",
            tourCard: {
              slug: "tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida",
              title: "Tembeling beach and forest, kelingking beach broken in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 74.52",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Fitting it in",
            icon: "clock",
            content: "The east does not fit into a day trip from Bali with the west side; it is a day of its own or the second morning of an overnight stay. Arrive early for the light on the white cliffs and to have the steps before the heat, and be off the beaches by noon. For how the two sides compare, see [west or east](/indonesia/nusa-penida/nusa-penida-west-vs-east); for whether to stay, [day trip or overnight](/indonesia/nusa-penida/nusa-penida-day-trip-or-overnight); and for the west side's own cliff, the [Kelingking guide](/indonesia/nusa-penida/kelingking-beach-guide).",
            tourCard: {
              slug: "kelingking-and-tembeling-beach-tour-in-nusa-penida",
              title: "Kelingking and Tembeling Beach Tour in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 99.18",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-and-tembeling-beach-tour-in-nusa-penida/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can you swim at Diamond Beach?", a: "Not safely. The shore break is strong, there is no lifeguard and the currents beyond it are dangerous. Go down for the cliff and the view; paddle at the edge at most." },
          { q: "How do you get down to Diamond Beach?", a: "By a staircase cut into the cliff in 2018, ten to fifteen minutes down and a little more up. It is steep but has handrails on most sections." },
          { q: "Is Atuh Beach next to Diamond Beach?", a: "Yes, on the other side of the same headland, with its own steps from the same car park. Atuh is larger, more sheltered and has warungs." },
          { q: "Can I see Diamond Beach on a day trip from Bali?", a: "Only on a dedicated east-side day. Standard day trips do the west side; the east is an hour and a half from the harbour and needs its own day or an overnight." },
        ],
      };

    case "broken-beach-angels-billabong-guide":
      return {
        title: "Broken Beach and Angel's Billabong: The Arch, the Tide Pool, and the Tide That Decides Whether You Swim",
        seoTitle: "Broken Beach & Angel's Billabong Guide 2026",
        description: "What the two sites next to each other on Nusa Penida's west coast are, why Angel's Billabong is safe at one tide and dangerous at the other, and how they fit with Kelingking.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "landmark", label: "Broken Beach", value: "Collapsed sea cave leaving a natural arch; no way down" },
          { icon: "droplet", label: "Angel's Billabong", value: "Tide pool at the cliff foot; swim at low tide only" },
          { icon: "map", label: "Together", value: "Five minutes apart, same car park" },
          { icon: "clock", label: "Time", value: "30 to 45 minutes for both" },
          { icon: "car", label: "From Kelingking", value: "About 20 minutes" },
          { icon: "shield", label: "Danger", value: "Waves over the pool lip at high tide and in swell" },
        ],
        sections: [
          {
            title: "Broken Beach",
            icon: "landmark",
            content: "Pasih Uug, Broken Beach, is a circular cove on Nusa Penida's west coast where the roof of a sea cave fell in, leaving a bowl of cliff around a beach that the sea reaches through a natural arch in the wall. You walk around the rim of the bowl, look down at the beach and the turquoise water inside, and watch the swell push through the arch. There is no path down and no swimming; it is a viewpoint, a fine one, and it takes twenty minutes including the walk around. Manta rays are sometimes seen from the rim in the water below.",
            tourCard: {
              slug: "kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida",
              title: "Kelingking Beach, Broken Beach and Sunset Dinner in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 43.64",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Angel's Billabong",
            icon: "droplet",
            content: "Five minutes on foot from Broken Beach, Angel's Billabong is a natural pool in the rock at the bottom of the cliff, filled by the sea at high tide and left as a clear green basin at low tide, with the open sea beyond a lip of rock. At low tide on a calm day people climb down and swim in it, and it is as good as it looks. At high tide, and at any tide when there is swell, waves come over the lip into the pool and have carried people out; there have been deaths here. The rule is simple: swim only at low tide in calm sea, stay away from the lip, and if the water is moving, look and leave.",
            tourCard: {
              slug: "tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida",
              title: "Tembeling beach and forest, kelingking beach broken in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 74.52",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Reading the tide",
            icon: "clock",
            content: "Your driver will know the tide, and the warungs at the car park will tell you; there are also signs. Low tide falls at a different hour each day, so whether you swim is a matter of which day you come, not of planning. In the dry season, April to October, the sea is generally calmer; in the wet season the south-westerly swell makes the pool unsafe on more days. Do not let a photograph of someone else in the pool decide it for you.",
            tourCard: {
              slug: "island-beach-highlights-swim-and-hike-tour-in-nusa-penida",
              title: "Island Beach Highlights Swim and Hike Tour in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 37.77",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/island-beach-highlights-swim-and-hike-tour-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "With Kelingking",
            icon: "map",
            content: "These two sit twenty minutes from Kelingking and the three make up the standard west-side circuit, usually in the order Kelingking first for the light, then Broken Beach and Angel's Billabong, then Crystal Bay for a swim and lunch. See the [Kelingking guide](/indonesia/nusa-penida/kelingking-beach-guide) and the [Crystal Bay guide](/indonesia/nusa-penida/crystal-bay-guide); for how the west compares with the east, [west or east](/indonesia/nusa-penida/nusa-penida-west-vs-east).",
            tourCard: {
              slug: "kelingking-and-tembeling-beach-tour-in-nusa-penida",
              title: "Kelingking and Tembeling Beach Tour in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 99.18",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-and-tembeling-beach-tour-in-nusa-penida/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can you swim at Angel's Billabong?", a: "Only at low tide in a calm sea. At high tide and in swell, waves come over the rock lip into the pool and have swept people out. Ask your driver about the tide and look before you climb down." },
          { q: "Can you go down to Broken Beach?", a: "No. There is no path to the beach inside the arch. It is viewed from the rim, which takes about twenty minutes to walk around." },
          { q: "How far is Broken Beach from Kelingking?", a: "About twenty minutes by car. Angel's Billabong is a five-minute walk from Broken Beach." },
          { q: "When is the sea calmest at Angel's Billabong?", a: "In the dry season, April to October, and at low tide. Wet-season swell makes the pool unsafe on many days." },
        ],
      };

    case "crystal-bay-guide":
      return {
        title: "Crystal Bay: The Swim, the Snorkel from the Beach, the Sunfish Season, and the Current",
        seoTitle: "Crystal Bay Nusa Penida Guide 2026",
        description: "Nusa Penida's easiest beach, what you see snorkelling straight off the sand, why divers come for the mola mola from July to October, and where the current runs.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "droplet", label: "Swim", value: "The calmest beach on Penida's west side" },
          { icon: "fish", label: "Snorkel", value: "Reef off the beach; boat trips go to the outer bay" },
          { icon: "sun", label: "Sunset", value: "West-facing; the best on the island" },
          { icon: "calendar", label: "Mola mola", value: "July to October, at depth, for divers" },
          { icon: "shield", label: "Current", value: "Strong outside the bay; stay inside the headlands" },
          { icon: "map", label: "From the harbour", value: "About 30 minutes" },
        ],
        sections: [
          {
            title: "The beach",
            icon: "sun",
            content: "Crystal Bay is a horseshoe of white sand on Nusa Penida's west coast, framed by two headlands with a small rock island in the mouth, and it is the one beach on the island where you can simply walk in and swim. Coconut palms, a few warungs with loungers, and the sun setting straight out of the bay make it the natural end to a west-side day. It is the busiest beach on Penida by mid-afternoon, which on Penida still means a few hundred people.",
            tourCard: {
              slug: "kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida",
              title: "Kelingking Beach, Broken Beach and Sunset Dinner in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 43.64",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Snorkelling",
            icon: "fish",
            content: "Off the beach to the sides of the bay there is coral in two to six metres with the usual reef fish, and it is worth a mask for an hour at mid to high tide. The snorkelling boats that run the west coast use the outer bay as one of their three stops with Manta Point and Gamat Bay, where the coral is better and the water clearer. The current outside the headlands is strong and runs along the coast; snorkellers who drift out of the bay get into trouble, so stay inside the line of the headlands unless you are with a boat.",
            tourCard: {
              slug: "manta-point-and-gamat-bay-snorkeling-tour-in-nusa-penida",
              title: "Manta Point and Gamat Bay Snorkeling Tour in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 15.26",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-and-gamat-bay-snorkeling-tour-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "The sunfish",
            icon: "calendar",
            content: "Crystal Bay is one of the few places in the world where the oceanic sunfish, mola mola, can be seen with some reliability. Between July and October, cold water wells up from the deep channel and the fish, which can be two metres across, rise to cleaning stations on the reef wall at 20 to 40 metres. It is a dive, not a snorkel, the water at depth can be 18 to 20°C, and the current on the wall is serious; it is for certified divers with an operator who knows the site. Dive days from Bali and Penida run to it through the season; see the [manta and snorkelling guide](/indonesia/nusa-penida/nusa-penida-manta-snorkelling-guide) for the boats.",
            tourCard: {
              slug: "manta-point-snorkel-boat-and-west-coast-tour-in-nusa-penida",
              title: "Manta Point Snorkel Boat and West Coast Tour in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 37.38",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-snorkel-boat-and-west-coast-tour-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "map",
            content: "Thirty minutes from the harbour and twenty from Kelingking, so it closes the west-side loop; the standard day arrives here at about 2:00 for a swim and lunch. There is a small parking fee and the warungs rent loungers. Sunset is at about 6:15 and the last boats from the harbour leave earlier, so day-trippers see the afternoon, not the sunset; that is one of the arguments in the [day trip or overnight guide](/indonesia/nusa-penida/nusa-penida-day-trip-or-overnight).",
            tourCard: {
              slug: "nusa-penida-3-spot-manta-bay-snorkel-with-gopro",
              title: "Nusa Penida 3-Spot Manta Bay Snorkel with GoPro",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 38.14",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-3-spot-manta-bay-snorkel-with-gopro/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Crystal Bay safe for swimming?", a: "Inside the bay, yes; it is the calmest beach on Nusa Penida. The current outside the headlands is strong, so do not swim or snorkel beyond them." },
          { q: "Can you snorkel from the beach at Crystal Bay?", a: "Yes, there is coral off both sides of the bay in shallow water. The boat stops in the outer bay are better." },
          { q: "When can you see mola mola at Crystal Bay?", a: "July to October, on the reef wall at 20 to 40 metres. It is a dive for certified divers with an experienced operator, not a snorkel." },
          { q: "How far is Crystal Bay from Kelingking?", a: "About twenty minutes by car. It is usually the last stop of a west-side day, for a swim and lunch." },
        ],
      };

    case "nusa-lembongan-vs-nusa-penida":
      return {
        title: "Nusa Lembongan or Nusa Penida: Which Island for a Day, and Which for a Stay",
        seoTitle: "Nusa Lembongan vs Nusa Penida 2026",
        description: "The two islands off Bali's coast compared honestly: what each has, how they feel, the boats, and who should choose which.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "ship", label: "Lembongan", value: "30 minutes from Sanur; small, flat, easy" },
          { icon: "ship", label: "Penida", value: "30 to 45 minutes from Sanur; big, rough, dramatic" },
          { icon: "map", label: "Between them", value: "A 10-minute boat, or the Yellow Bridge to Ceningan" },
          { icon: "droplet", label: "Snorkel", value: "Both reach Manta Point; Lembongan has Mangrove Point" },
          { icon: "bed", label: "Stay", value: "Lembongan for comfort, Penida for the sights" },
          { icon: "clock", label: "Both", value: "Two nights on Lembongan with a Penida day is the classic" },
        ],
        sections: [
          {
            title: "Two different islands",
            icon: "map",
            content: "Nusa Lembongan is eight square kilometres, flat enough to cycle, with a village, a strip of guesthouses and villas above Jungutbatu beach, mangroves on one side and cliffs on the other, and a bridge to tiny Nusa Ceningan. Nusa Penida is 200 square kilometres of limestone with cliffs on three sides, a handful of villages, roads that are still being built, and the sights that made it famous: Kelingking, Broken Beach, Diamond Beach, Manta Point. Lembongan is a place to stay; Penida is a place to see. They are twenty minutes apart by boat and most people, given the time, do both.",
            tourCard: {
              slug: "nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida",
              title: "Nusa Penida Journey to Atuh Diamond Beach and Tree House Tour (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 117.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "What each has",
            icon: "droplet",
            content: "Lembongan: Devil's Tear, where the swell explodes through a rock shelf; Dream Beach and Sandy Bay; the mangrove channels by small boat; Mangrove Point drift snorkelling; the Yellow Bridge and Ceningan's Blue Lagoon; a surf break off Jungutbatu; and enough restaurants and bars for an evening. Penida: the cliffs and beaches of the [west](/indonesia/nusa-penida/kelingking-beach-guide) and [east](/indonesia/nusa-penida/diamond-beach-and-atuh-guide), Crystal Bay, the mantas, and quiet. Both islands' snorkelling boats go to Manta Point, and a Lembongan boat reaches it in twenty minutes.",
            tourCard: {
              slug: "nusa-lembongan-and-ceningan-ultimate-scooter-island-adventure-nusa-penida",
              title: "Nusa Lembongan and Ceningan: Ultimate Scooter Island Adventure (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 76.28",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-and-ceningan-ultimate-scooter-island-adventure-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Who should choose which",
            icon: "users",
            content: "A day trip from Bali: Penida, for Kelingking; nothing on Lembongan is a reason for a thirteen-hour day. One night: Penida, to do both sides. Two or three nights, with children, or wanting a pool and a good dinner at the end of the day: Lembongan, with a day trip across to Penida's west side by boat and car, which every Lembongan hotel arranges. Divers: either; the sites are shared. People who want the wild, empty coast: Penida, and go east.",
            tourCard: {
              slug: "nusa-lembongan-and-ceningan-island-day-tour",
              title: "Nusa Lembongan and Ceningan Island Day Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 135.80",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-and-ceningan-island-day-tour/img0/1600.webp",
            },
          },
          {
            title: "Boats",
            icon: "ship",
            content: "Fast boats from Sanur serve both, 30 minutes to Lembongan and 30 to 45 to Penida, with the first departures around 7:00; Padang Bai also serves Penida. Between the islands, public boats cross in ten minutes from Lembongan's Jungutbatu to Penida's Toyapakeh several times a day, and hotels charter them. In a big swell both crossings are cancelled, more often in the wet season. Details on harbours and check-in are in [getting to Nusa Penida](/indonesia/nusa-penida/getting-to-nusa-penida).",
            tourCard: {
              slug: "nusa-lembongan-island-tour-with-lunch-and-transfers",
              title: "Nusa Lembongan Island Tour with Lunch and Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 87.74",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-island-tour-with-lunch-and-transfers/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Nusa Lembongan or Nusa Penida better?", a: "Penida for the sights, Lembongan for the stay. A day trip should be Penida; two or three nights are better spent on Lembongan with a day across to Penida." },
          { q: "How far apart are Nusa Lembongan and Nusa Penida?", a: "A ten-minute public boat between Jungutbatu on Lembongan and Toyapakeh on Penida, several times a day." },
          { q: "Can you see manta rays from Nusa Lembongan?", a: "Yes. Snorkelling boats from Lembongan reach Manta Point on Penida's south coast in about twenty minutes." },
          { q: "Which island is better for families?", a: "Lembongan: flat, small, with pools, calm beaches and restaurants. Penida's sights involve cliffs, steps and long drives." },
        ],
      };

    case "nusa-penida-2-day-itinerary":
      return {
        title: "Nusa Penida in Two Days: West Side, East Side, Mantas, and Where to Sleep",
        seoTitle: "Nusa Penida 2 Day Itinerary 2026",
        description: "A realistic two-day plan for Nusa Penida with one night on the island: the west side on arrival, the mantas and the east on day two, and the boat home.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
        fastFacts: [
          { icon: "ship", label: "Day 1", value: "7:00 boat from Sanur; west side by car" },
          { icon: "sun", label: "Night", value: "Crystal Bay sunset; sleep near the harbour or the west" },
          { icon: "droplet", label: "Day 2", value: "Manta boat at 8:00, then the east side" },
          { icon: "ship", label: "Home", value: "Boat back at about 3:30 to 4:00" },
          { icon: "car", label: "Transport", value: "Car and driver both days; scooters only for the confident" },
          { icon: "ticket", label: "Budget", value: "Simple guesthouses; cash for everything" },
        ],
        sections: [
          {
            title: "Day one: the west",
            icon: "car",
            content: "Take the first boat from Sanur at about 7:00 and have a car and driver waiting at the harbour; every guesthouse arranges one. Kelingking first, by 9:00, for the light on the cliff and before the queue at the viewpoint; go down to the beach only if you have the legs and the time, and count on two hours if you do. Broken Beach and Angel's Billabong next, with the tide deciding the swim. Crystal Bay for lunch, an hour in the water, and the sunset, which day-trippers never see. Sleep in a guesthouse near Crystal Bay or the harbour villages; the island's accommodation is simple and the good places book out in high season.",
            tourCard: {
              slug: "kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida",
              title: "Kelingking Beach, Broken Beach and Sunset Dinner in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 43.64",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Day two: mantas and the east",
            icon: "droplet",
            content: "A snorkelling boat from the harbour at about 8:00 runs Manta Point, Gamat Bay and Crystal Bay's outer reef in three hours; the mantas are there year-round and the boat skips the point only if the swell is up. Back on land by 11:30, the car heads east: an hour and a half to Diamond Beach and Atuh, the steps down and up, the Thousand Islands viewpoint and the tree house, and back to the harbour for a boat at 3:30 or 4:00. It is a long second day and it is the one that shows you the island the day trips miss.",
            tourCard: {
              slug: "nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida",
              title: "Nusa Penida Journey to Atuh Diamond Beach and Tree House Tour (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 117.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-journey-to-atuh-diamond-beach-and-tree-house-tour-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Alternatives",
            icon: "map",
            content: "If the sea is rough and the manta boat is cancelled, do the east in the morning instead and take a later boat. If two days feel like too much driving, drop the east side, snorkel on day two and spend the afternoon at Crystal Bay again; nobody regrets that. With a third day, cross to Nusa Lembongan for the mangroves and Devil's Tear and take the boat to Sanur from there; see [Lembongan vs Penida](/indonesia/nusa-penida/nusa-lembongan-vs-nusa-penida).",
            tourCard: {
              slug: "tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida",
              title: "Tembeling beach and forest, kelingking beach broken in Nusa Penida",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 74.52",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tembeling-beach-and-forest-kelingking-beach-broken-in-nusa-penida/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "shield",
            content: "Bring cash; ATMs on Penida fail often and most warungs and drivers do not take cards. Book the car and driver through your guesthouse for both days, fix the price in advance, and give them the plan. The roads are narrow and the driving is slow, so a scooter is only for people who ride daily at home. Sun cover, reef-safe sunscreen and shoes with grip for the steps. For the individual sites, see the [Kelingking](/indonesia/nusa-penida/kelingking-beach-guide), [Broken Beach](/indonesia/nusa-penida/broken-beach-angels-billabong-guide), [Crystal Bay](/indonesia/nusa-penida/crystal-bay-guide) and [Diamond Beach](/indonesia/nusa-penida/diamond-beach-and-atuh-guide) guides, and [getting to Nusa Penida](/indonesia/nusa-penida/getting-to-nusa-penida) for the boats.",
            tourCard: {
              slug: "3-days-nusa-penida-tour-west-east-and-nusa-lembongan-nusa-penida",
              title: "3 Days Nusa Penida Tour: West, East and Nusa Lembongan (Nusa Penida)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 226.95",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/3-days-nusa-penida-tour-west-east-and-nusa-lembongan-nusa-penida/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is two days enough for Nusa Penida?", a: "Yes: the west side on day one with a Crystal Bay sunset, the manta snorkel and the east side on day two, and the afternoon boat home. It covers everything the island is known for." },
          { q: "Where should I stay on Nusa Penida?", a: "Near Crystal Bay or the harbour villages on the north-west coast, which keeps both days' driving shortest. Accommodation is simple; book ahead in high season." },
          { q: "Can you do mantas and the east side in one day?", a: "Yes: a three-hour snorkelling boat from 8:00, then the drive east from about 11:30, and the boat home at 3:30 to 4:00. It is a long day." },
          { q: "Do I need a driver on Nusa Penida?", a: "Yes unless you ride a scooter daily at home. The roads are narrow and poor. Guesthouses arrange a car and driver for a fixed daily price." },
        ],
      };

    case "is-scuba-diving-worth-it-nusa-penida":
      return {
        title: "Is Scuba Diving Worth It in Nusa Penida?",
        description: "Compare beginner scuba diving options in Nusa Penida — a pool-plus-ocean 'try dive' versus a two-ocean-dive beginner course.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/try-scuba-diving-day-trip-to-nusa-penida-pool-2-dives/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nusa Penida's waters offer genuine scuba diving beyond the snorkeling most visitors do — a different, more immersive way to see the manta rays and reefs that make this area famous.",
            tourCard: { slug: "try-scuba-diving-day-trip-to-nusa-penida-pool-2-dives", title: "Try Scuba Diving day trip to Nusa Penida pool+2 dives", description: "A try-dive day trip with pool training and 2 ocean dives.", price: "From $545", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/try-scuba-diving-day-trip-to-nusa-penida-pool-2-dives/img0/1600.webp" },
          },
          {
            title: "More Affordable: Beginner Scuba Diving with 2 Ocean Dives",
            content: "This version skips the pool session and goes straight to 2 ocean dives with an instructor, a more affordable option for those comfortable in open water without pool practice first.",
            tourCard: { slug: "beginner-scuba-diving-with-2-ocean-dives-in-nusa-penida", title: "Beginner Scuba Diving with 2 Ocean Dives in Nusa Penida", description: "A beginner scuba diving experience with 2 ocean dives.", price: "From $237", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-scuba-diving-with-2-ocean-dives-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "If you're nervous in open water, the pool-training version is worth the extra cost; if you're already a confident swimmer, the 2-ocean-dive version saves money." },
        ],
        faqs: [
          { q: "Do I need certification to scuba dive in Nusa Penida?", a: "No, beginner 'try dive' options with an instructor are available for uncertified divers." },
          { q: "Is scuba diving worth it in Nusa Penida compared to snorkeling?", a: "Yes, for a more immersive view of the manta rays and reefs the area is famous for." },
        ],
      };

    case "best-nusa-penida-day-tour":
      return {
        title: "Which Is the Best Nusa Penida Day Tour?",
        seoTitle: "Best Nusa Penida Day Tour 2026: 4 Real Options",
        description: "A full-day highlights tour, a west coast sightseeing version, a Kelingking-and-sunset-dinner combo, or a multi-pickup day trip: an honest comparison of Nusa Penida day tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/full-day-nusa-penida-highlights-tour-with-transfer/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Nusa Penida day tour is a full-day highlights tour with hotel transfer, since it covers the island's main west-coast viewpoints (Kelingking, Broken Beach, Angel's Billabong) in a single affordable day without needing to arrange your own transport on the island.",
            tourCard: { slug: "full-day-nusa-penida-highlights-tour-with-transfer", title: "Full-Day Nusa Penida Highlights Tour with Transfer", description: "A full-day highlights tour covering the island's main west-coast viewpoints with hotel transfer.", price: "From $37", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-nusa-penida-highlights-tour-with-transfer/img0/1600.webp" },
          },
          {
            title: "If you want a dedicated west coast tour",
            content: "This version focuses specifically on the west coast sightseeing circuit, worth it if you want a slower pace at Kelingking and Broken Beach rather than a rushed highlights-reel day.",
            tourCard: { slug: "day-tour-nusa-penida-west-coast-sightseeing-nusa-penida", title: "Day Tour Nusa Penida: West Coast Sightseeing", description: "A day tour focused on Nusa Penida's west coast sightseeing circuit.", price: "From $57", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/day-tour-nusa-penida-west-coast-sightseeing-nusa-penida/img0/1600.webp" },
          },
          {
            title: "If you want Kelingking plus a sunset dinner",
            content: "This version pairs the Kelingking and Broken Beach stops with a sunset dinner, worth it for travelers who want to end the day with a view rather than rushing back for the last boat.",
            tourCard: { slug: "kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida", title: "Kelingking Beach, Broken Beach and Sunset Dinner", description: "A day tour combining Kelingking Beach, Broken Beach, and a sunset dinner.", price: "From $43", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-broken-beach-and-sunset-dinner-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "If you want flexible pickup and a longer day",
            content: "This version offers various pickup points and a longer 10-hour day, worth it for travelers staying outside the usual Sanur or Kuta pickup zones.",
            tourCard: { slug: "nusa-penida-day-trip-with-various-pickup-and-admission", title: "Nusa Penida: Day Trip with Various Pickup and Admission", description: "A Nusa Penida day trip with flexible pickup points and admission included.", price: "From $74", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-day-trip-with-various-pickup-and-admission/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Nusa Penida's roads are rough and distances between viewpoints are longer than they look on a map, so a tour with a driver is far less stressful than renting a scooter. Book the earliest fast boat slot you can, since the island day starts the moment you land, not when you leave the mainland." },
        ],
        faqs: [
          { q: "What is the best Nusa Penida day tour?", a: "A full-day highlights tour covering Kelingking, Broken Beach, and Angel's Billabong suits most visitors; add a sunset dinner or a dedicated west coast focus for a slower pace." },
          { q: "Can I do Nusa Penida as a day trip from Bali?", a: "Yes, most tours include the fast-boat crossing from Sanur and return the same evening." },
          { q: "Is one day enough to see Nusa Penida's highlights?", a: "It's enough for the main west-coast viewpoints, but an overnight stay lets you add the east coast or Nusa Lembongan as well." },
        ],
      };

    case "best-manta-ray-snorkeling-tour-nusa-penida":
      return {
        title: "Which Is the Best Manta Ray Snorkeling Tour in Nusa Penida?",
        seoTitle: "Best Manta Ray Snorkeling Tour Nusa Penida 2026",
        description: "A budget Manta Point and Gamat Bay trip, a turtle and manta combo, a 3-spot snorkel with GoPro footage, or an all-day premium yacht version: an honest comparison of Nusa Penida manta ray snorkeling tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-and-gamat-bay-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best manta ray snorkeling tour pairs Manta Point with Gamat Bay, since it covers the manta sighting spot and a second snorkel site at the lowest price among the real options.",
            tourCard: { slug: "manta-point-and-gamat-bay-snorkeling-tour-in-nusa-penida", title: "Manta Point and Gamat Bay Snorkeling Tour in Nusa Penida", description: "A snorkeling tour covering Manta Point and Gamat Bay in Nusa Penida.", price: "From $15", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-and-gamat-bay-snorkeling-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "If you want turtles added",
            content: "This version adds turtle sightings alongside the manta encounter and beautiful coral, worth it for travelers who want more marine life variety in the same outing.",
            tourCard: { slug: "nusa-penida-manta-snorkeling-with-turtle-and-beautiful-corals-nusa-penida", title: "Nusa Penida Manta Snorkeling with Turtle and Beautiful Corals", description: "A manta snorkeling tour in Nusa Penida including turtle sightings and coral.", price: "From $47", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-manta-snorkeling-with-turtle-and-beautiful-corals-nusa-penida/img0/1600.webp" },
          },
          {
            title: "If you want more spots and GoPro footage",
            content: "This version covers 3 snorkel spots and includes GoPro footage of the trip, worth it for travelers who want to come away with their own video of the mantas rather than relying on memory.",
            tourCard: { slug: "nusa-penida-3-spot-manta-bay-snorkel-with-gopro", title: "Nusa Penida 3-Spot Manta Bay Snorkel with GoPro", description: "A 3-spot manta snorkeling tour in Nusa Penida with GoPro footage included.", price: "From $38", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-3-spot-manta-bay-snorkel-with-gopro/img0/1600.webp" },
          },
          {
            title: "If you want a full day on a premium yacht",
            content: "This version combines manta snorkeling with a land tour aboard a premium yacht, worth it for travelers who want a more comfortable boat and a full day combining water and island sightseeing.",
            tourCard: { slug: "premium-yacht-nusa-penida-manta-snorkeling-and-land-tour", title: "Premium Yacht Nusa Penida Manta Snorkeling and Land Tour", description: "A premium yacht tour combining manta snorkeling with Nusa Penida's land sightseeing.", price: "From $132", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/premium-yacht-nusa-penida-manta-snorkeling-and-land-tour/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Manta Point's current can be strong, so basic swimming comfort matters more here than at calmer snorkel sites, and boats generally ask guests to stay close to the group. Mantas are present year-round at this site, but morning trips tend to have calmer water and better visibility than afternoon ones." },
        ],
        faqs: [
          { q: "What is the best manta ray snorkeling tour in Nusa Penida?", a: "A Manta Point and Gamat Bay trip suits most visitors at the lowest price; add turtles or GoPro footage for extras, or go premium yacht for a full day combining snorkeling and land sightseeing." },
          { q: "Is it hard to snorkel at Manta Point?", a: "The current can be strong, so basic swimming comfort helps; boats generally ask guests to stay close to the group." },
          { q: "Are mantas guaranteed at Nusa Penida's Manta Point?", a: "They're present year-round at this site, though sightings aren't guaranteed on any single trip, and morning trips tend to have calmer, clearer water." },
        ],
      };

    case "best-nusa-lembongan-tour-nusa-penida":
      return {
        title: "Which Is the Best Nusa Lembongan Day Tour?",
        seoTitle: "Best Nusa Lembongan Day Tour 2026",
        description: "A budget general day tour, a manta snorkeling and mangrove trip, a scooter island adventure to Nusa Ceningan, or a full sailing cruise with BBQ lunch: an honest comparison of Nusa Lembongan day tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-day-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Nusa Lembongan day tour is a general day tour, since it covers the island's beaches and viewpoints at the lowest price among the real options.",
            tourCard: { slug: "nusa-lembongan-day-tour", title: "Nusa Lembongan Day Tour", description: "A general day tour of Nusa Lembongan.", price: "From $19", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-day-tour/img0/1600.webp" },
          },
          {
            title: "If you want manta snorkeling added",
            content: "This version combines a manta snorkeling trip with a mangrove and island tour, worth it for travelers who want a wildlife encounter alongside the island sightseeing.",
            tourCard: { slug: "nusa-lembongan-manta-snorkeling-trip-mangrove-and-island-tour-nusa-penida", title: "Nusa Lembongan Manta Snorkeling Trip, Mangrove and Island Tour", description: "A tour combining manta snorkeling, mangroves, and Nusa Lembongan island sightseeing.", price: "From $46", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-manta-snorkeling-trip-mangrove-and-island-tour-nusa-penida/img0/1600.webp" },
          },
          {
            title: "If you want to cover more ground",
            content: "This version is a scooter adventure covering both Nusa Lembongan and the neighboring island of Nusa Ceningan, worth it for travelers who want an active, flexible way to explore two islands in one day.",
            tourCard: { slug: "nusa-lembongan-and-ceningan-ultimate-scooter-island-adventure-nusa-penida", title: "Nusa Lembongan and Ceningan: Ultimate Scooter Island Adventure", description: "A scooter adventure covering Nusa Lembongan and Nusa Ceningan.", price: "From $76", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-and-ceningan-ultimate-scooter-island-adventure-nusa-penida/img0/1600.webp" },
          },
          {
            title: "If you want a full sailing day",
            content: "This version is a full sailing cruise with snorkeling and a BBQ lunch, worth it for travelers who want a more relaxed boat-based day rather than island-hopping on land.",
            tourCard: { slug: "nusa-lembongan-cruise-with-snorkeling-and-bbq-lunch", title: "Nusa Lembongan Cruise with Snorkeling and BBQ Lunch", description: "A sailing cruise to Nusa Lembongan with snorkeling and a BBQ lunch.", price: "From $157", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-cruise-with-snorkeling-and-bbq-lunch/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Nusa Lembongan and the neighboring Nusa Ceningan are connected by the Yellow Bridge, a narrow suspension bridge that lets you cross between the two islands on foot, bike, or scooter without a boat. The island is noticeably quieter and less developed than Nusa Penida itself, so it suits travelers who want a slower, beach-focused day over heavy sightseeing." },
        ],
        faqs: [
          { q: "What is the best Nusa Lembongan day tour?", a: "A general day tour suits most visitors at the lowest price; add manta snorkeling for wildlife, a scooter adventure to cover more ground, or a sailing cruise for a relaxed boat day." },
          { q: "How do you get between Nusa Lembongan and Nusa Ceningan?", a: "By the Yellow Bridge, a narrow suspension bridge connecting the two islands, crossable on foot, bike, or scooter." },
          { q: "Is Nusa Lembongan quieter than Nusa Penida?", a: "Yes, it's noticeably less developed and more beach-focused, suiting travelers who want a slower day over heavy sightseeing." },
        ],
      };

    case "best-scuba-diving-tour-nusa-penida":
      return {
        title: "Which Is the Best Scuba Diving Tour in Nusa Penida?",
        seoTitle: "Best Scuba Diving Tour Nusa Penida 2026",
        description: "A budget fun diving island adventure, a beginner 2-dive course, a version adding Nusa Lembongan, or a 3-dive trip from Sanur: an honest comparison of Nusa Penida scuba diving tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/fun-diving-island-adventure-1-day-trip-lunch-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best scuba diving tour is a fun diving island adventure with lunch, since it covers Nusa Penida's dive sites at the lowest price among the real options for certified divers.",
            tourCard: { slug: "fun-diving-island-adventure-1-day-trip-lunch-in-nusa-penida", title: "Fun Diving Island Adventure 1-Day Trip + Lunch", description: "A 1-day fun diving trip around Nusa Penida with lunch included.", price: "From $184", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/fun-diving-island-adventure-1-day-trip-lunch-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "If you've never dived before",
            content: "This version is a beginner course with 2 ocean dives, worth it for travelers with no diving certification who want to try it under instructor supervision rather than snorkeling at the surface.",
            tourCard: { slug: "beginner-scuba-diving-with-2-ocean-dives-in-nusa-penida", title: "Beginner Scuba Diving with 2 Ocean Dives", description: "A beginner scuba diving experience with 2 ocean dives in Nusa Penida.", price: "From $237", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-scuba-diving-with-2-ocean-dives-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "If you want Lembongan added",
            content: "This version is a beginner dive trip covering both Nusa Penida and Nusa Lembongan, worth it for travelers who want dive sites around both islands in one package.",
            tourCard: { slug: "beginner-scuba-diving-to-nusa-penida-and-lembongan", title: "Beginner Scuba Diving to Nusa Penida and Lembongan", description: "A beginner scuba diving trip covering Nusa Penida and Nusa Lembongan.", price: "From $363", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-scuba-diving-to-nusa-penida-and-lembongan/img0/1600.webp" },
          },
          {
            title: "If you want 3 dives from Sanur",
            content: "This version is a 3-dive day trip departing from Sanur in Bali, worth it for certified divers staying in Bali who want a fuller day of diving rather than just 1-2 dives.",
            tourCard: { slug: "bali-sanur-scuba-diving-day-trip-to-nusa-penida-3-dives-nusa-penida", title: "Bali Sanur: Scuba Diving Day Trip to Nusa Penida, 3 Dives", description: "A 3-dive scuba diving day trip to Nusa Penida departing from Sanur.", price: "From $527", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/bali-sanur-scuba-diving-day-trip-to-nusa-penida-3-dives-nusa-penida/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Nusa Penida's dive sites are known for strong currents, especially around Manta Point and Crystal Bay, so this isn't the easiest place for a first-ever dive even with instructor supervision; mention your experience level honestly when booking. Mola mola (oceanic sunfish) pass through seasonally, typically July to September, so time your trip for then if that's a specific goal." },
        ],
        faqs: [
          { q: "What is the best scuba diving tour in Nusa Penida?", a: "A fun diving island adventure suits certified divers at the lowest price; beginners should book a dedicated 2-dive course, and those wanting more diving can add Lembongan or book 3 dives from Sanur." },
          { q: "Is Nusa Penida good for beginner divers?", a: "The currents can be strong, especially around Manta Point and Crystal Bay, so be honest about your experience level when booking a beginner course." },
          { q: "When can you see mola mola at Nusa Penida?", a: "Typically July to September, when the oceanic sunfish passes through the area's waters seasonally." },
        ],
      };

    case "is-coral-reef-restoration-worth-it-nusa-penida":
      return {
        title: "Is Coral Reef Restoration with Marine Scientists Worth It in Nusa Penida?",
        description: "An honest look at Nusa Penida's coral reef restoration activity with marine scientists, a hands-on conservation experience distinct from the island's usual snorkeling and diving trips.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/coral-reef-restoration-with-marine-scientists-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This activity has you working alongside marine scientists on actual coral restoration, a genuinely hands-on conservation experience rather than a passive snorkeling trip — worth it for travelers who want to contribute to something beyond sightseeing.",
            tourCard: { slug: "coral-reef-restoration-with-marine-scientists-in-nusa-penida", title: "Coral Reef Restoration with Marine Scientists in Nusa Penida", description: "A hands-on coral reef restoration activity alongside marine scientists.", price: "From $114", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/coral-reef-restoration-with-marine-scientists-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Basic swimming comfort is useful, but this is framed as a conservation activity rather than a recreational dive, so set expectations accordingly.",
          },
        ],
        faqs: [
          { q: "Is coral reef restoration worth it in Nusa Penida?", a: "Yes, for travelers wanting a genuine hands-on conservation activity rather than a standard snorkeling or diving trip." },
        ],
      };

    case "is-canang-sari-workshop-worth-it-nusa-penida":
      return {
        title: "Is the Canang Sari Workshop Worth It in Nusa Penida?",
        description: "An honest look at Nusa Penida's canang sari offering-making workshop, a hands-on cultural craft activity distinct from the island's natural sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/canang-sari-workshop-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning to make canang sari, the small daily offerings seen throughout Bali, gives genuine insight into Balinese Hindu practice, a hands-on cultural activity that pairs well with the island's natural sightseeing-heavy itineraries.",
            tourCard: { slug: "canang-sari-workshop-in-nusa-penida", title: "Canang Sari Workshop in Nusa Penida", description: "A hands-on workshop making traditional Balinese canang sari offerings.", price: "From $19", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/canang-sari-workshop-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a short, inexpensive add-on, best paired with a half-day of the island's cliff and viewpoint sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the canang sari workshop worth it in Nusa Penida?", a: "Yes, for genuine insight into Balinese Hindu daily practice, a nice hands-on complement to the island's natural sightseeing." },
        ],
      };

    case "is-kelingking-beach-hike-worth-it-nusa-penida":
      return {
        title: "Is the Kelingking Beach Descent Hike Worth It?",
        description: "An honest look at the Kelingking Beach descent hike, reaching Nusa Penida's most photographed beach below its famous T-Rex-shaped cliff viewpoint.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-descent-hike-with-local-guide-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kelingking's cliff viewpoint is one of the most photographed spots in Bali, but the beach itself sits far below down a genuinely steep, strenuous trail, and a local guide makes the descent and climb back up safer and more manageable than attempting it alone.",
            tourCard: { slug: "kelingking-beach-descent-hike-with-local-guide-in-nusa-penida", title: "Kelingking Beach Descent Hike with Local Guide", description: "A guided hike down to Kelingking Beach from the cliff viewpoint.", price: "From $129", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/kelingking-beach-descent-hike-with-local-guide-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear real hiking shoes, not sandals — the descent trail is steep, loose, and genuinely slippery in places." ,
          },
        ],
        faqs: [
          { q: "Is the Kelingking Beach hike difficult?", a: "Yes, it's a genuinely steep, strenuous trail — a local guide makes the descent and return climb noticeably safer and more manageable." },
        ],
      };

    case "is-manta-ray-snorkeling-worth-it-nusa-penida":
      return {
        title: "Is Manta Ray Snorkeling Worth It in Nusa Penida?",
        description: "An honest look at the 2-spot manta ray snorkeling tour, one of the most reliable places in the world to snorkel alongside wild manta rays.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/all-inclusive-2-spot-manta-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nusa Penida's manta point is one of the most reliable places in the world to snorkel alongside wild manta rays, giving a genuine wildlife encounter that doesn't require scuba certification, just open-water snorkeling confidence.",
            tourCard: { slug: "all-inclusive-2-spot-manta-snorkeling-tour-in-nusa-penida", title: "All-Inclusive 2-Spot Manta Snorkeling Tour", description: "A snorkeling tour to two manta ray sites around Nusa Penida.", price: "From $38", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/all-inclusive-2-spot-manta-snorkeling-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Currents at manta point can be genuinely strong — only confident swimmers should attempt this without additional flotation support.",
          },
        ],
        faqs: [
          { q: "Is manta ray snorkeling worth it in Nusa Penida?", a: "Yes, it's one of the most reliable spots in the world to see wild manta rays while snorkeling, no scuba certification required." },
        ],
      };

    case "is-gate-of-heaven-tour-worth-it-nusa-penida":
      return {
        title: "Is the Gate of Heaven Tour Worth It in Nusa Penida?",
        description: "An honest look at the Gate of Heaven private tour, reaching one of Bali's most iconic photo spots away from the crowds at the mainland original.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/gate-of-heaven-private-tour-by-luxury-car-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Gate of Heaven photo spots have become genuinely iconic across Bali's social media feeds, and this private tour reaches one such temple gate with a mirrored-photo setup, worth it specifically for travelers after that exact shot rather than deep temple history.",
            tourCard: { slug: "gate-of-heaven-private-tour-by-luxury-car-in-nusa-penida", title: "Gate of Heaven Private Tour by Luxury Car", description: "A private tour to the Gate of Heaven photo spot.", price: "From $114", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/gate-of-heaven-private-tour-by-luxury-car-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go with realistic expectations — the mirrored photo effect usually involves a staff member holding a mirror below the camera, not a literal reflecting pool." ,
          },
        ],
        faqs: [
          { q: "Is the Gate of Heaven worth visiting?", a: "Yes, specifically if you're after the iconic mirrored photo — go in knowing the effect is staged with a handheld mirror, not a natural reflection." },
        ],
      };

    case "is-lembongan-ceningan-day-trip-worth-it-nusa-penida":
      return {
        title: "Is the Nusa Lembongan and Ceningan Day Trip Worth It?",
        description: "An honest look at the full-day trip to Nusa Lembongan and Ceningan islands, quieter and smaller neighbors to Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/full-day-trip-to-nusa-lembongan-and-ceningan-islands-from-bali-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nusa Lembongan and Ceningan are smaller, quieter neighboring islands connected by a yellow bridge, genuinely less crowded than Nusa Penida's main attractions, with calmer beaches better suited to a relaxed day than a photo-spot checklist.",
            tourCard: { slug: "full-day-trip-to-nusa-lembongan-and-ceningan-islands-from-bali-nusa-penida", title: "Full-Day Trip to Nusa Lembongan and Ceningan Islands", description: "A full-day trip to the islands of Nusa Lembongan and Ceningan.", price: "From $211", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-trip-to-nusa-lembongan-and-ceningan-islands-from-bali-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for travelers who've already done Nusa Penida's main cliff viewpoints and want a calmer, less crowded island day instead." ,
          },
        ],
        faqs: [
          { q: "Is Nusa Lembongan worth visiting alongside Nusa Penida?", a: "Yes, for genuinely quieter beaches and a more relaxed pace than Nusa Penida's busier photo-spot circuit." },
        ],
      };

    case "is-west-coast-tour-worth-it-nusa-penida":
      return {
        title: "Is the Nusa Penida West Coast Sightseeing Tour Worth It?",
        description: "An honest look at the Nusa Penida west coast day tour, covering the island's cluster of cliff viewpoints in one organized day.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/day-tour-nusa-penida-west-coast-sightseeing-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nusa Penida's biggest cliff viewpoints, including Kelingking and Angel's Billabong, are clustered on the west coast but spread far enough apart that a guided day tour genuinely saves time over trying to arrange transport between each stop independently.",
            tourCard: { slug: "day-tour-nusa-penida-west-coast-sightseeing-nusa-penida", title: "Day Tour: Nusa Penida West Coast Sightseeing", description: "A day tour covering Nusa Penida's west coast cliff viewpoints.", price: "From $57", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/day-tour-nusa-penida-west-coast-sightseeing-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The island's roads are genuinely rough and the distances between viewpoints add up — a guided tour with a driver who knows the route saves real time." ,
          },
        ],
        faqs: [
          { q: "Is the Nusa Penida west coast tour worth it?", a: "Yes, it genuinely saves time covering the island's spread-out cliff viewpoints versus arranging transport independently between each stop." },
        ],
      };

    case "is-lembongan-ceningan-tuk-tuk-tour-worth-it-nusa-penida":
      return {
        title: "Is the Lembongan & Ceningan Private Tuk-Tuk Tour Worth It?",
        description: "An honest look at touring Nusa Lembongan and Nusa Ceningan by private tuk-tuk, a different transport mode from the standard scooter or car day trip.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lembongan-and-ceningan-private-tuk-tuk-tour-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Touring Lembongan and Ceningan by tuk-tuk is a genuinely fun, open-air way to see both islands' narrow lanes and coastal viewpoints, a good alternative for travelers who'd rather not navigate a scooter themselves on unfamiliar roads.",
            tourCard: { slug: "lembongan-and-ceningan-private-tuk-tuk-tour-nusa-penida", title: "Lembongan & Ceningan Private Tuk-Tuk Tour", description: "A private tuk-tuk tour of Nusa Lembongan and Nusa Ceningan.", price: "From $151", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/lembongan-and-ceningan-private-tuk-tuk-tour-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick specifically for travelers uncomfortable riding a scooter on the islands' narrow, unfamiliar roads.",
          },
        ],
        faqs: [
          { q: "Is the Lembongan and Ceningan tuk-tuk tour worth it?", a: "Yes, it's a fun, open-air alternative for travelers who'd rather not navigate a scooter themselves." },
        ],
      };

    case "is-diving-tour-hotel-transfer-worth-it-nusa-penida":
      return {
        title: "Is the Nusa Penida Diving Tour with Hotel Transfer Worth It?",
        description: "An honest look at the Nusa Penida diving tour that includes hotel transfer and lunch, a more convenient all-inclusive format than arranging transport separately.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-diving-tour-with-hotel-transfer-and-lunch/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Having hotel transfer and lunch bundled into the diving trip removes the hassle of arranging your own way to the boat departure point, a genuinely more convenient format for certified divers who just want to show up and dive.",
            tourCard: { slug: "nusa-penida-diving-tour-with-hotel-transfer-and-lunch", title: "Nusa Penida Diving Tour with Hotel Transfer & Lunch", description: "A diving tour in Nusa Penida with hotel transfer and lunch included.", price: "From $375", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-diving-tour-with-hotel-transfer-and-lunch/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm your dive certification requirements with the operator before booking, since this is a genuine open-water dive trip.",
          },
        ],
        faqs: [
          { q: "Is the Nusa Penida diving tour with hotel transfer worth it?", a: "Yes, bundling transfer and lunch into the trip is a genuinely more convenient format than arranging transport yourself." },
        ],
      };

    case "is-padel-class-worth-it-nusa-penida":
      return {
        title: "Is the Padel Club Beginner Class Worth It in Nusa Penida?",
        description: "An honest look at the padel club beginner class with equipment in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/padel-club-beginner-class-with-equipment-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Padel is a genuinely fast-growing racquet sport, and a beginner class with equipment provided gives an easy, low-commitment way to try it, a distinctly different activity from the island's snorkeling and cliff-viewpoint circuit.",
            tourCard: { slug: "padel-club-beginner-class-with-equipment-in-nusa-penida", title: "Padel Club Beginner Class with Equipment in Nusa Penida", description: "A beginner padel class with equipment provided.", price: "From $38", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/padel-club-beginner-class-with-equipment-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior racquet-sport experience is needed — the class is built for genuine beginners.",
          },
        ],
        faqs: [
          { q: "Is the padel beginner class worth it in Nusa Penida?", a: "Yes, for a fun, low-commitment introduction to a fast-growing sport, distinct from the island's snorkeling and viewpoint circuit." },
        ],
      };

    case "is-turtle-conservation-cave-temple-tour-worth-it-nusa-penida":
      return {
        title: "Is the Turtle Conservation and Massive Cave Temple Tour Worth It in Nusa Penida?",
        description: "An honest look at the turtle conservation and massive cave temple tour in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-turtle-conservation-massive-cave-temple/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing a genuine sea turtle conservation visit with a striking cave temple gives two distinct experiences in one trip — wildlife conservation and a dramatic underground religious site — well off the island's main cliff-viewpoint circuit.",
            tourCard: { slug: "nusa-penida-turtle-conservation-massive-cave-temple", title: "Nusa Penida: Turtle Conservation, Massive Cave Temple", description: "A tour combining a turtle conservation visit with a massive cave temple.", price: "From $75", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-turtle-conservation-massive-cave-temple/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask the operator directly how the conservation program benefits the turtles before booking, to confirm it's a genuine conservation effort.",
          },
        ],
        faqs: [
          { q: "Is the turtle conservation and cave temple tour worth it in Nusa Penida?", a: "Yes, for two genuinely distinct experiences — wildlife conservation and a dramatic cave temple — well off the main cliff-viewpoint circuit." },
        ],
      };

    case "is-open-air-buggy-tour-worth-it-nusa-penida":
      return {
        title: "Is the Private Open-Air Buggy Tour Worth It in Nusa Penida?",
        description: "An honest look at the private 4-seater open-air buggy tour in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-4-seater-open-air-buggy-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Touring the island's rough, unpaved roads by open-air buggy is a genuinely more adventurous and breezier way to reach the viewpoints than a standard private car, worth it specifically for travelers who want some of the journey itself to be the fun part.",
            tourCard: { slug: "private-4-seater-open-air-buggy-tour-in-nusa-penida", title: "Private 4-Seater Open-Air Buggy Tour in Nusa Penida", description: "A private open-air buggy tour of Nusa Penida.", price: "From $61", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-4-seater-open-air-buggy-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect a genuinely bumpy ride on the island's rougher roads — this isn't the smooth, enclosed-car experience some travelers expect.",
          },
        ],
        faqs: [
          { q: "Is the open-air buggy tour worth it in Nusa Penida?", a: "Yes, for travelers who want the journey itself to be part of the adventure, with a breezier, more open feel than a standard car." },
        ],
      };

    case "is-mangrove-point-snorkeling-worth-it-nusa-penida":
      return {
        title: "Is the Mangrove Point Snorkeling Tour Worth It in Nusa Penida?",
        description: "An honest look at the Mangrove Point snorkeling tour in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mangrove Point gives a genuinely different underwater landscape from the island's famous manta ray and Crystal Bay sites, with calmer waters and root-system scenery, a good pick for less-experienced snorkelers wanting a gentler site.",
            tourCard: { slug: "mangrove-point-snorkeling-tour-in-nusa-penida", title: "Mangrove Point Snorkeling Tour in Nusa Penida", description: "A snorkeling tour at Mangrove Point in Nusa Penida.", price: "From $140", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for less-experienced snorkelers, since the calmer waters here are gentler than the island's more famous manta ray sites.",
          },
        ],
        faqs: [
          { q: "Is Mangrove Point snorkeling worth it in Nusa Penida?", a: "Yes, for calmer waters and a different underwater landscape, a gentler alternative to the famous manta ray sites." },
        ],
      };

    case "is-calendula-spa-worth-it-nusa-penida":
      return {
        title: "Is the Calendula Spa and Wellness Treatments Worth It in Nusa Penida?",
        description: "An honest look at the Calendula Spa and wellness treatments in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A proper spa treatment gives genuine recovery time after the island's long, bumpy sightseeing days, worth it specifically for travelers wanting to unwind rather than packing in another snorkel or viewpoint stop.",
            tourCard: { slug: "calendula-spa-and-wellness-treatments-in-nusa-penida", title: "Calendula Spa and Wellness Treatments in Nusa Penida", description: "Spa and wellness treatments at Calendula Spa in Nusa Penida.", price: "From $27", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book for the evening after a full day of sightseeing, since Nusa Penida's roads and heat make genuine recovery time worthwhile.",
          },
        ],
        faqs: [
          { q: "Is the Calendula Spa worth it in Nusa Penida?", a: "Yes, for genuine recovery time after the island's long, bumpy sightseeing days, rather than packing in another activity." },
        ],
      };

    case "is-private-car-rental-worth-it-nusa-penida":
      return {
        title: "Is Private Car Rental Worth It in Nusa Penida?",
        description: "An honest look at private car rental in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Renting your own car with a driver gives genuine flexibility over which viewpoints and beaches to linger at, worth it specifically for travelers who'd rather set their own pace than follow a fixed group tour itinerary across the island's rough roads.",
            tourCard: { slug: "private-car-rental-in-nusa-penida", title: "Private Car Rental in Nusa Penida", description: "A private car rental with driver in Nusa Penida.", price: "From $56", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm whether a driver is included — the island's roads are genuinely rough, and self-driving isn't recommended for most visitors.",
          },
        ],
        faqs: [
          { q: "Is private car rental worth it in Nusa Penida?", a: "Yes, for travelers wanting genuine flexibility to linger at specific spots, rather than following a fixed group tour schedule." },
        ],
      };

    case "is-kerta-gosa-tenganan-virgin-beach-tour-worth-it-nusa-penida":
      return {
        title: "Is the Kerta Gosa, Tenganan and Virgin Beach Tour Worth It?",
        description: "An honest look at the Kerta Gosa, Tenganan, and Virgin Beach all-inclusive tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining the historic Kerta Gosa justice hall, the traditional Tenganan village, and a quieter Virgin Beach stop covers heritage, culture, and coast in one day, worth it for travelers wanting variety beyond the usual snorkeling and viewpoint circuit.",
            tourCard: { slug: "kerta-gosa-tenganan-and-virgin-beach-all-inclusive-tour-in-nusa-penida", title: "Kerta Gosa, Tenganan and Virgin Beach All-Inclusive Tour", description: "An all-inclusive tour covering Kerta Gosa, Tenganan village, and Virgin Beach.", price: "From $114", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a long day covering heritage, village culture, and beach — pace your energy accordingly across all three stops.",
          },
        ],
        faqs: [
          { q: "Is the Kerta Gosa, Tenganan and Virgin Beach tour worth it?", a: "Yes, for travelers wanting heritage, traditional village culture, and a quieter beach stop all in one day, a genuine change from the usual snorkeling circuit." },
        ],
      };

    case "is-historic-murals-fairy-garden-bat-cave-tour-worth-it-nusa-penida":
      return {
        title: "Is the Historic Murals, Fairy Garden and Bat Cave Temple Tour Worth It?",
        description: "An honest look at the historic murals, fairy garden, and bat cave temple tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This tour covers genuinely offbeat stops — historic murals, a fairy-tale-style garden, and a bat cave temple — that most itineraries skip entirely, worth it for travelers who've already seen the island's main viewpoints and want something different.",
            tourCard: { slug: "historic-murals-fairy-garden-and-bat-cave-temple-tour-in-nusa-penida", title: "Historic Murals, Fairy Garden and Bat Cave Temple Tour", description: "A tour covering historic murals, a fairy garden, and a bat cave temple.", price: "From $131", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mangrove-point-snorkeling-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a flashlight for the bat cave temple portion, since lighting inside can be limited.",
          },
        ],
        faqs: [
          { q: "Is the historic murals, fairy garden and bat cave temple tour worth it?", a: "Yes, specifically for travelers who've already seen the island's main viewpoints and want genuinely offbeat stops instead." },
        ],
      };

    case "is-7day-guided-tour-accommodation-worth-it-nusa-penida":
      return {
        title: "Is the 7-Day Guided Tour with Accommodation Worth It in Nusa Penida?",
        description: "An honest look at the 7-day guided tour with accommodation in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/7-day-guided-tour-with-accommodation-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A week on Nusa Penida with accommodation and a guide handled gives genuine time to see the island's west and east sides properly, rather than squeezing both into a rushed day trip from Bali, worth it for travelers who want to settle into the island's slower pace.",
            tourCard: { slug: "7-day-guided-tour-with-accommodation-in-nusa-penida", title: "7-Day Guided Tour with Accommodation in Nusa Penida", description: "A 7-day guided tour of Nusa Penida with accommodation included.", price: "From $1318", duration: "7 days", image: "https://images.asiabylocals.com/asiabylocals/tours/7-day-guided-tour-with-accommodation-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm which accommodation standard is included, since Nusa Penida's lodging ranges from very basic to genuinely comfortable.",
          },
        ],
        faqs: [
          { q: "Is the 7-day guided tour with accommodation worth it in Nusa Penida?", a: "Yes, for travelers wanting real time to properly see both sides of the island, rather than rushing through on a day trip from Bali." },
        ],
      };

    case "is-4day-private-tour-package-worth-it-nusa-penida":
      return {
        title: "Is the Four Days Private Tour Package Worth It in Nusa Penida?",
        description: "An honest look at the 4-day private tour package in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/four-days-private-tour-package-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Four days with a private guide and vehicle gives genuine flexibility to cover the island's viewpoints, snorkeling spots, and offbeat corners at your own pace, worth it for travelers who want more than a single rushed day but less commitment than a full week.",
            tourCard: { slug: "four-days-private-tour-package-in-nusa-penida", title: "Four Days Private Tour Package in Nusa Penida", description: "A 4-day private tour package covering Nusa Penida's main sights.", price: "From $976", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/four-days-private-tour-package-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Discuss your priorities with the guide upfront, since four days leaves room to add offbeat stops beyond the standard viewpoint circuit.",
          },
        ],
        faqs: [
          { q: "Is the four-day private tour package worth it in Nusa Penida?", a: "Yes, for travelers wanting genuine flexibility and pacing, more than a rushed single day but less commitment than a full week." },
        ],
      };

    case "is-sanur-penida-open-water-course-worth-it-nusa-penida":
      return {
        title: "Is the Open Water Diver Course in Sanur and Penida Worth It?",
        description: "An honest look at the Open Water Diver certification course across Sanur and Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/open-water-diver-course-in-sanur-and-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Splitting the Open Water certification between Sanur's calmer training waters and Nusa Penida's more dramatic dive sites gives a genuine mix of easy skill-building and exciting real diving, worth it for beginners wanting a proper certification rather than a single discover-dive outing.",
            tourCard: { slug: "open-water-diver-course-in-sanur-and-penida", title: "Open Water Diver Course in Sanur and Penida", description: "A PADI Open Water Diver certification course split between Sanur and Nusa Penida.", price: "From $673", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/open-water-diver-course-in-sanur-and-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect the Sanur portion to focus on basic skills in calmer water, with the more exciting diving saved for the Penida days.",
          },
        ],
        faqs: [
          { q: "Is the Open Water Diver course in Sanur and Penida worth it?", a: "Yes, for beginners wanting a proper certification with a genuine mix of easy skill-building and exciting real diving." },
        ],
      };

    case "is-west-nusa-penida-photographer-tour-worth-it-nusa-penida":
      return {
        title: "Is the West Nusa Penida Tour with Photographer Service Worth It?",
        description: "An honest look at the West Nusa Penida tour with a dedicated photographer service.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/west-nusa-penida-tour-with-photografer-service/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bringing a dedicated photographer to the west side's iconic viewpoints like Kelingking and Broken Beach gets a genuinely better result than handing your phone to a stranger, worth it for travelers who specifically want quality photos of the island's most photographed spots.",
            tourCard: { slug: "west-nusa-penida-tour-with-photografer-service", title: "West Nusa Penida Tour with Photografer Service", description: "A tour of West Nusa Penida's viewpoints with a dedicated photographer.", price: "From $283", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/west-nusa-penida-tour-with-photografer-service/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go early morning to beat both the crowds and the harsh midday light at the viewpoints.",
          },
        ],
        faqs: [
          { q: "Is the West Nusa Penida tour with photographer service worth it?", a: "Yes, for travelers specifically wanting quality photos of the island's most photographed viewpoints, better than a self-shot phone photo." },
        ],
      };

    case "is-holy-cave-temple-purification-worth-it-nusa-penida":
      return {
        title: "Is the Holy Cave Temple Purification Experience Worth It in Nusa Penida?",
        description: "An honest look at the Holy Cave Temple purification ceremony experience in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-the-holy-cave-temple-purification/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This gives genuine access to a real Balinese purification ritual inside a sacred cave temple, worth it for travelers wanting authentic spiritual and cultural depth rather than just the island's famous photo-stop viewpoints.",
            tourCard: { slug: "nusa-penida-the-holy-cave-temple-purification", title: "Nusa Penida: The Holy Cave Temple Purification", description: "A Balinese purification ceremony experience at a holy cave temple in Nusa Penida.", price: "From $201", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-penida-the-holy-cave-temple-purification/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly and approach the ritual with genuine respect — this is a real active religious practice, not a staged tourist show.",
          },
        ],
        faqs: [
          { q: "Is the Holy Cave Temple purification experience worth it in Nusa Penida?", a: "Yes, for travelers wanting genuinely authentic spiritual and cultural depth, beyond the island's famous photo-stop viewpoints." },
        ],
      };

    case "is-cultural-photography-dance-tour-worth-it-nusa-penida":
      return {
        title: "Is the Cultural Photography Tour with Tradition and Dance Worth It in Nusa Penida?",
        description: "An honest look at the cultural photography tour combining Balinese tradition and dance in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cultural-photography-tour-tradition-dance-and-balinese-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining traditional Balinese dance and cultural elements with a dedicated photography focus gives genuinely more meaningful images than typical landscape photo stops, worth it for travelers wanting cultural depth alongside their photography.",
            tourCard: { slug: "cultural-photography-tour-tradition-dance-and-balinese-in-nusa-penida", title: "Cultural Photography Tour, Tradition, Dance and Balinese in Nusa Penida", description: "A cultural photography tour combining Balinese tradition and dance in Nusa Penida.", price: "From $185", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/cultural-photography-tour-tradition-dance-and-balinese-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring or rent traditional Balinese attire if offered — it genuinely adds authenticity to the cultural photos.",
          },
        ],
        faqs: [
          { q: "Is the cultural photography tour with tradition and dance worth it in Nusa Penida?", a: "Yes, for travelers wanting genuinely meaningful cultural photos, combining traditional dance and Balinese elements rather than just scenic landscapes." },
        ],
      };

    case "is-mangrove-adventure-worth-it-nusa-penida":
      return {
        title: "Is the Nusa Lembongan Island and Mangrove Adventure Worth It from Nusa Penida?",
        description: "An honest look at the Nusa Lembongan island and mangrove adventure tour from Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-tour-island-and-mangrove-adventure-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining Nusa Lembongan's island sights with a mangrove forest exploration gives genuine ecological variety beyond the usual snorkeling and viewpoint circuit, worth it for travelers wanting a mix of nature and island scenery.",
            tourCard: { slug: "nusa-lembongan-tour-island-and-mangrove-adventure-nusa-penida", title: "Nusa Lembongan Tour: Island and Mangrove Adventure", description: "An island and mangrove forest adventure tour at Nusa Lembongan.", price: "From $184", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-lembongan-tour-island-and-mangrove-adventure-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring insect repellent — mangrove forests genuinely attract more mosquitoes than the island's open beaches.",
          },
        ],
        faqs: [
          { q: "Is the Nusa Lembongan island and mangrove adventure worth it from Nusa Penida?", a: "Yes, for travelers wanting genuine ecological variety, mixing mangrove forest exploration with island scenery beyond typical snorkeling." },
        ],
      };

    case "is-santara-villas-beach-dinner-worth-it-nusa-penida":
      return {
        title: "Is the Santara Villas Full-Day Tour with Beach Dinner Worth It in Nusa Penida?",
        description: "An honest look at the Santara Villas full-day Nusa Penida tour with a beach dinner included.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/santara-villas-nusa-penida-full-day-tour-with-beach-dinner-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bundling a full day of island sightseeing with a proper beach dinner gives genuine value and logistics handled in one booking, worth it for travelers wanting their day's activities and evening meal combined without separate arrangements.",
            tourCard: { slug: "santara-villas-nusa-penida-full-day-tour-with-beach-dinner-nusa-penida", title: "Santara Villas: Nusa Penida Full-Day Tour with Beach Dinner", description: "A full-day Nusa Penida tour with a beach dinner at Santara Villas.", price: "From $283", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/santara-villas-nusa-penida-full-day-tour-with-beach-dinner-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm the exact sightseeing stops included, since 'full-day tour' itineraries vary between operators.",
          },
        ],
        faqs: [
          { q: "Is the Santara Villas full-day tour with beach dinner worth it in Nusa Penida?", a: "Yes, for travelers wanting genuine value and logistics handled in one booking, combining a full day of sightseeing with a proper evening meal." },
        ],
      };

    case "is-manta-point-dive-ecology-worth-it-nusa-penida":
      return {
        title: "Is the Manta Point Dive and Manta Ecology Experience Worth It in Nusa Penida?",
        description: "An honest look at the Manta Point dive combined with manta ray ecology education in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-dive-and-manta-ecology-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing a genuine Manta Point dive with real ecology education gives deeper understanding of manta ray behavior and conservation than a standard snorkeling trip, worth it for certified divers with genuine interest in marine biology alongside the sighting itself.",
            tourCard: { slug: "manta-point-dive-and-manta-ecology-in-nusa-penida", title: "Manta Point Dive and Manta Ecology in Nusa Penida", description: "A dive at Manta Point combined with manta ray ecology education.", price: "From $265", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-dive-and-manta-ecology-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm your certification level meets the dive requirements before booking, since this is a genuine scuba dive, not a snorkeling trip.",
          },
        ],
        faqs: [
          { q: "Is the Manta Point dive and manta ecology experience worth it in Nusa Penida?", a: "Yes, for certified divers with genuine interest in marine biology, offering deeper understanding than a standard snorkeling trip." },
        ],
      };

    case "is-amok-sunset-photography-worth-it-nusa-penida":
      return {
        title: "Is the West Nusa Penida Tour with Photography Service and Amok Sunset Worth It?",
        description: "An honest look at the West Nusa Penida tour with a professional photography service and sunset at Amok.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuinely professional photos of Nusa Penida's famous clifftop viewpoints — this tour includes a dedicated photographer and times the day to end with sunset at Amok, giving both quality shots and a scenic finish most standard tours don't offer.",
            tourCard: { slug: "west-nusa-penida-with-photography-service-and-amok-sunset-nusa-penida", title: "West Nusa Penida with Photography Service and Amok Sunset (Nusa Penida)", description: "A West Nusa Penida tour with a professional photography service and sunset at Amok.", price: "From $173", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask in advance how the final photos are delivered and how many you'll receive, since this varies by operator.",
          },
        ],
        faqs: [
          { q: "Is the West Nusa Penida photography and Amok sunset tour worth it?", a: "Yes, for travelers wanting genuinely professional photos of the island's viewpoints combined with a scenic sunset finish." },
        ],
      };

    case "is-watersport-adventure-lunch-worth-it-nusa-penida":
      return {
        title: "Is the Nusa Penida Watersport Adventure with Lunch Worth It?",
        description: "An honest look at Nusa Penida's watersport adventure package with lunch included.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want more active water activities than just snorkeling — this bundles multiple watersport elements into one day with lunch included, a more varied, adrenaline-focused option than the standard snorkel-only boat trips.",
            tourCard: { slug: "nusa-penida-watersport-adventure-with-lunch", title: "Nusa Penida Watersport Adventure with Lunch", description: "A watersport adventure package in Nusa Penida with lunch included.", price: "From $173", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask exactly which watersport activities are included before booking, since the specific lineup can vary by operator.",
          },
        ],
        faqs: [
          { q: "Is the Nusa Penida watersport adventure with lunch worth it?", a: "Yes, for travelers wanting more active water activities than a standard snorkel-only boat trip." },
        ],
      };

    case "is-blapoeh-sunrise-highlights-worth-it-nusa-penida":
      return {
        title: "Is the East Nusa Penida Highlights with Blapoeh Point Sunrise Tour Worth It?",
        description: "An honest look at the East Nusa Penida highlights tour featuring sunrise at Blapoeh Point.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to beat the crowds at Nusa Penida's famous viewpoints — starting the day with sunrise at the lesser-known Blapoeh Point gives a genuinely quieter, more peaceful start before the island's main sights get busy.",
            tourCard: { slug: "east-nusa-penida-highlights-with-blapoeh-point-sunrise", title: "East Nusa Penida Highlights with Blapoeh Point Sunrise", description: "An East Nusa Penida highlights tour featuring sunrise at Blapoeh Point.", price: "From $141", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Confirm the pickup time with your operator, since catching sunrise means a genuinely early start.",
          },
        ],
        faqs: [
          { q: "Is the East Nusa Penida tour with Blapoeh Point sunrise worth it?", a: "Yes, for travelers wanting a quieter, less crowded start to the day at a lesser-known sunrise viewpoint." },
        ],
      };

    case "is-reverse-tour-land-first-snorkel-later-worth-it-nusa-penida":
      return {
        title: "Is the Nusa Penida Reverse Tour (Land First, Snorkel Later) Worth It?",
        description: "An honest look at Nusa Penida's reverse-order tour that covers land sights first and snorkeling later in the day.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if crowds at the main viewpoints are a concern — flipping the usual order to visit land sights first and snorkel later means you reach famous spots like Kelingking before the bulk of day-trippers arrive from Bali.",
            tourCard: { slug: "nusa-penida-reverse-tour-land-first-snorkel-later-nusa-penida", title: "Nusa Penida Reverse Tour: Land First, Snorkel Later (Nusa Penida)", description: "A reverse-order Nusa Penida tour covering land sights first and snorkeling later in the day.", price: "From $227", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This requires an earlier departure than standard tours to actually beat the crowds, so confirm the pickup time works for you.",
          },
        ],
        faqs: [
          { q: "Is the reverse-order Nusa Penida tour worth it?", a: "Yes, for travelers wanting to reach famous viewpoints before the crowds by flipping the usual land-then-snorkel order." },
        ],
      };

    case "is-sacred-peaks-eternal-blooms-worth-it-nusa-penida":
      return {
        title: "Is From Sacred Peaks to the Valley of Eternal Blooms Worth It in Nusa Penida?",
        description: "An honest look at Nusa Penida's tour connecting sacred clifftop peaks with a valley of blooming flowers.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuine landscape variety beyond the island's famous clifftop viewpoints — this pairs sacred peaks with a lush flowering valley, giving a real contrast between the island's dramatic coastline and its greener interior.",
            tourCard: { slug: "from-sacred-peaks-to-the-valley-of-eternal-blooms-in-nusa-penida", title: "From Sacred Peaks to the Valley of Eternal Blooms in Nusa Penida", description: "A tour connecting sacred clifftop peaks with a valley of blooming flowers in Nusa Penida.", price: "From $130", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a camera for both halves of the day — the sacred peaks and the flower valley offer genuinely different photo opportunities.",
          },
        ],
        faqs: [
          { q: "Is the Sacred Peaks to Eternal Blooms tour worth it in Nusa Penida?", a: "Yes, for travelers wanting genuine landscape variety, pairing dramatic clifftop scenery with the island's greener interior." },
        ],
      };

    case "is-lembongan-mangrove-buggy-worth-it-nusa-penida":
      return {
        title: "Is the Lembongan and Mangrove Buggy Tour with Buffet Lunch Worth It?",
        description: "An honest look at the Lembongan tour combining a mangrove visit with a buggy ride and buffet lunch.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want an active land-based element added to the standard Lembongan island day — this pairs a mangrove forest visit with a buggy ride through the island's interior, plus a buffet lunch, rather than sticking purely to beach and snorkel stops.",
            tourCard: { slug: "lembongan-and-mangrove-buggy-tour-with-buffet-lunch", title: "Lembongan and Mangrove Buggy Tour with Buffet Lunch", description: "A Lembongan tour combining a mangrove visit, buggy ride, and buffet lunch.", price: "From $102", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear closed-toe shoes for the buggy portion, since the terrain can get genuinely bumpy and uneven.",
          },
        ],
        faqs: [
          { q: "Is the Lembongan mangrove and buggy tour worth it?", a: "Yes, for travelers wanting an active land-based element added to the standard Lembongan beach and snorkel day." },
        ],
      };

    case "is-ceningan-bridge-tour-worth-it-nusa-penida":
      return {
        title: "Is the Lembongan and Ceningan Bridge Tour with Snorkeling Worth It?",
        description: "An honest look at the Lembongan and Ceningan Bridge tour, paired with snorkeling.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to see the distinctive yellow suspension bridge connecting Lembongan and Ceningan islands alongside your snorkeling — it's a genuinely photogenic local landmark most standard Nusa Penida day trips skip entirely.",
            tourCard: { slug: "lembongan-and-ceningan-bridge-tour-with-snorkeling", title: "Lembongan and Ceningan Bridge Tour with Snorkeling", description: "A tour of the Lembongan and Ceningan Bridge, combined with snorkeling.", price: "From $92", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "The bridge itself makes for a genuinely good photo stop — budget a few extra minutes there before or after snorkeling.",
          },
        ],
        faqs: [
          { q: "Is the Ceningan Bridge tour worth it with snorkeling?", a: "Yes, for travelers wanting to see the distinctive bridge landmark, which most standard Nusa Penida day trips skip entirely." },
        ],
      };

    case "is-turtle-conservation-quiet-snorkel-worth-it-nusa-penida":
      return {
        title: "Is Turtle Conservation and Quiet Snorkel Worth It in Nusa Penida?",
        description: "An honest look at Nusa Penida's turtle conservation visit paired with a quiet snorkel session.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a calmer, more conservation-focused activity than the usual crowded Manta Point or Crystal Bay snorkel trips — this pairs a visit to a turtle conservation site with a quieter, less crowded snorkel session.",
            tourCard: { slug: "turtle-conservation-and-quiet-snorkel-in-nusa-penida", title: "Turtle Conservation and Quiet Snorkel in Nusa Penida", description: "A turtle conservation visit paired with a quiet snorkel session in Nusa Penida.", price: "From $121", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Ask the operator how the conservation site actually supports turtle populations, since genuine conservation efforts vary by operator.",
          },
        ],
        faqs: [
          { q: "Is the turtle conservation and quiet snorkel tour worth it in Nusa Penida?", a: "Yes, for travelers wanting a calmer, conservation-focused alternative to the island's usual crowded snorkel spots." },
        ],
      };

    case "is-manta-point-private-snorkeling-worth-it-nusa-penida":
      return {
        title: "Is the Manta Point Private Snorkeling Tour Worth It in Nusa Penida?",
        description: "An honest look at the 3-hour private snorkeling tour covering Manta Bay, Gamat Bay, and Mangrove Point in Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-private-snorkeling-tour-in-nusa-penida/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a private boat rather than sharing with a large group — covering Manta Bay, Gamat Bay, and Mangrove Point in a single 3-hour private tour gives a real shot at manta ray sightings without competing for space with crowded group snorkel boats.",
            tourCard: { slug: "manta-point-private-snorkeling-tour-in-nusa-penida", title: "Manta Point Private Snorkeling Tour in Nusa Penida", description: "A 3-hour private snorkeling tour covering Manta Bay, Gamat Bay, and Mangrove Point in Nusa Penida.", price: "From $303", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/manta-point-private-snorkeling-tour-in-nusa-penida/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Manta ray sightings are never guaranteed, but mornings generally offer calmer water and better visibility at Manta Bay.",
          },
        ],
        faqs: [
          { q: "Is the Manta Point private snorkeling tour worth it in Nusa Penida?", a: "Yes, for travelers wanting a private boat and a real shot at manta ray sightings without crowded group snorkel boats." },
        ],
      };

    default:
      return null;
  }
}
