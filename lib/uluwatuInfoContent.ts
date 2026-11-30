// Uluwatu authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getUluwatuInfoContent() -> getCityInfoContent().
// Tour cards are added after the Bali import lands and the slugs exist.
import type { CityInfoData } from './cityInfoContent';

const IMG = '/bali-hero.webp';

export function getUluwatuInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    case "uluwatu-temple-kecak-guide":
      return {
        title: "Uluwatu Temple and the Kecak Fire Dance: Timing, Seats, and the Monkeys on the Cliff",
        seoTitle: "Uluwatu Temple & Kecak Dance Guide 2026",
        description: "How the sunset performance works, when to arrive for a seat that faces the sun, what the dance is actually telling, and the monkeys that take glasses.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-tour-with-sunset-kecak-fire-dance/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Kecak", value: "Daily at sunset, about 6pm; arrive by 5 for a good seat" },
          { icon: "ticket", label: "Tickets", value: "Temple entry and the dance are separate; sarong included with entry" },
          { icon: "mountain", label: "The cliff", value: "About 70 m straight down to the sea; the walkway runs along the edge" },
          { icon: "alert", label: "Monkeys", value: "Take sunglasses, hats and phones; keep everything zipped" },
          { icon: "users", label: "Crowd", value: "Several hundred at the dance every evening; larger in high season" },
        ],
        sections: [
          {
            title: "Uluwatu Temple and the Kecak Fire Dance: Timing, Seats, and the Monkeys on the Cliff",
            icon: "landmark",
            content: "Pura Luhur Uluwatu is one of Bali's six directional temples, set on the very tip of the Bukit peninsula on a cliff seventy metres above the Indian Ocean. The temple itself is small and closed to non-worshippers; what you come for is the clifftop walk, the view down the coast, and the Kecak performance in the open-air amphitheatre next to it as the sun goes into the sea.\n\nIt is one of the most reliably good evenings on the island, and it is also one where a little planning makes a large difference.",
            tourCard: {
              slug: "uluwatu-temple-tour-with-sunset-kecak-fire-dance",
              title: "Uluwatu Temple Tour with Sunset Kecak Fire Dance",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 22.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-tour-with-sunset-kecak-fire-dance/img0/1600.webp",
            },
          },
          {
            title: "The Kecak, and what you are watching",
            icon: "music",
            content: "The Kecak is a chorus of fifty or more men sitting in concentric rings, chanting a rhythmic 'cak' in interlocking patterns with no instruments, while dancers act out an episode from the Ramayana: Rama, Sita, the golden deer, the demon king Ravana, and Hanuman's monkey army setting fire to Lanka. The fire at the end is real, and Hanuman kicks it around the arena.\n\nThe form is Balinese but the staging as a tourist performance dates from the 1930s. That does not make it less worth seeing; the chant with the sun going down behind it is a genuinely strange and stirring hour.\n\nThe performance runs about an hour and starts around six, timed to the sunset. Tickets are sold at the amphitheatre entrance and are separate from temple entry; on busy evenings they sell out, which is one reason the tours here include them.",
            tourCard: {
              slug: "uluwatu-temple-sunset-tour-with-kecak-fire-dance",
              title: "Uluwatu Temple Sunset Tour with Kecak Fire Dance",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 97.50",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp",
            },
          },
          {
            title: "Where to sit and when to arrive",
            icon: "clock",
            content: "The amphitheatre is a semicircle of stone tiers with the sea and the sunset behind the stage. The seats on the left as you enter, on the north side, face the sun and the cliff; the right side faces the performers with the sunset out of frame. Left side, high up, is where you want to be, and those seats go first.\n\nBe through the temple gate by half past four, walk the cliff path while the light is good, and be in the amphitheatre by five. In July and August, earlier.",
            tourCard: {
              slug: "surfing-class-tanah-lot-and-kecak-dance-sunset-tour",
              title: "Surfing Class, Tanah Lot and Kecak Dance Sunset Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 76.50",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/surfing-class-tanah-lot-and-kecak-dance-sunset-tour/img0/1600.webp",
            },
          },
          {
            title: "The monkeys",
            icon: "alert",
            content: "The temple's macaques have learned that sunglasses, hats and phones can be traded back for food, and they take them off people's heads with real skill. Glasses go in a zipped bag before you pass the gate; hats come off; phones are held with two hands or not at all. Do not feed them, do not tease them, and if one takes something, a temple attendant with a banana is the way to get it back, not a chase.",
            tourCard: {
              slug: "uluwatu-temple-naughty-monkeys-and-beaches-tour-with-pickup",
              title: "Uluwatu Temple, Naughty Monkeys, and Beaches Tour with Pickup",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-naughty-monkeys-and-beaches-tour-with-pickup/img0/1600.webp",
            },
          },
          {
            title: "Dress and entry",
            icon: "shirt",
            content: "A sarong and sash are required and provided with the entry ticket. Shoulders covered. The inner temple is for Hindu worshippers, and the walkway along the cliff, the outer courtyards and the amphitheatre are open to everyone.\n\nThe tours listed on this site for Uluwatu pair the temple and dance with an afternoon at one of the cliff beaches and a driver who knows the parking, which at sunset is the other thing worth having sorted.",
            tourCard: {
              slug: "kecak-fire-dance-show-and-uluwatu-temple-entry-ticket",
              title: "Kecak Fire Dance Show and Uluwatu Temple Entry Ticket",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.50",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kecak-fire-dance-show-and-uluwatu-temple-entry-ticket/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What time is the Kecak dance at Uluwatu?", a: "Around six in the evening, daily, timed to sunset. Arrive at the amphitheatre by five for a seat on the left side that faces the sun." },
          { q: "How much is the Uluwatu Kecak dance?", a: "The dance ticket is separate from temple entry and sold at the amphitheatre. Both together are a modest sum in rupiah; on busy evenings the dance sells out, which is why tours include it." },
          { q: "Are the monkeys at Uluwatu dangerous?", a: "They are thieves rather than attackers. They take sunglasses, hats and phones. Keep everything zipped away before the gate and do not feed or tease them." },
          { q: "Can you go inside Uluwatu temple?", a: "The inner temple is for worshippers only. The clifftop walkway, outer courtyards and amphitheatre are open with a ticket, and a sarong is provided." },
        ],
      };

    case "uluwatu-beaches-guide":
      return {
        title: "Uluwatu's Cliff Beaches: Padang Padang, Bingin, Suluban, Balangan and the Tide That Hides Them",
        seoTitle: "Uluwatu Beaches Guide 2026",
        description: "Which cove suits swimming, which is for surfers, how many steps each one costs you, and why the same beach can be sand at 9am and gone by noon.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/turtle-island-melasti-beach-uluwatu-and-kecak-sunset/img0/1600.webp",
        fastFacts: [
          { icon: "waves", label: "Swimming", value: "Padang Padang and Balangan at mid to high tide; Bingin at high tide" },
          { icon: "waves", label: "Surf", value: "Uluwatu, Padang Padang, Bingin, Impossibles: reef breaks for experienced surfers" },
          { icon: "footprints", label: "Access", value: "Cliff stairs at every beach; 100 to 200 steps is typical" },
          { icon: "clock", label: "Tide", value: "Several beaches all but disappear at high tide; check before you climb down" },
          { icon: "sun", label: "Shade", value: "Little to none; warungs on the sand rent umbrellas" },
        ],
        sections: [
          {
            title: "Uluwatu's Cliff Beaches: Padang Padang, Bingin, Suluban, Balangan and the Tide That Hides Them",
            icon: "waves",
            content: "The Bukit peninsula is a limestone plateau with its edges eaten into coves, and the beaches are at the bottom of the cliffs: small, white-sand, reached by staircases cut into the rock, and utterly unlike the long black-sand surf beaches further north. They are the most beautiful beaches on the mainland of Bali and the ones with the most conditions attached.\n\nThe biggest condition is the tide. Several of these coves are wide sand at low tide and a strip of rock and foam at high; the reef that makes the surf famous is also what makes a wrong-time swim dangerous.",
            tourCard: {
              slug: "turtle-island-melasti-beach-uluwatu-and-kecak-sunset",
              title: "Turtle Island, Melasti Beach, Uluwatu and Kecak Sunset",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 107.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/turtle-island-melasti-beach-uluwatu-and-kecak-sunset/img0/1600.webp",
            },
          },
          {
            title: "Padang Padang",
            icon: "waves",
            content: "The famous one, reached through a narrow cleft in the rock and down a staircase past macaques. Small, sheltered, sandy, and swimmable at mid to high tide when the water over the reef is deep enough. At low tide the reef is exposed and it is a rock pool. It is also a world-class surf break in the dry season, with a left-hander that draws professionals, and on those days the beach is a spectator stand.\n\nIt gets full. Go early, or in the last two hours of light.",
            tourCard: {
              slug: "gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu",
              title: "GWK Park, Dreamland Beach, and Melasti Sunset Kecak Tour in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 91.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Bingin and Suluban",
            icon: "waves",
            content: "Bingin is a long, steep staircase down through a cluster of cliffside guesthouses and warungs to a narrow beach with a reef break in front of it. At high tide there is almost no sand and the swimming is between waves; at low tide it is a shelf of rock. It is a surfers' beach that happens to be lovely to sit above with a drink.\n\nSuluban, under the cliffs near the temple, is the Uluwatu surf break's beach: a cave passage down to a sliver of sand that vanishes at high tide, and the best place on the island to watch serious surfing from the cliff bars above.",
            tourCard: {
              slug: "uluwatu-sunset-magic-kecak-padang-padang-cliff-and-dinner-uluwatu",
              title: "Uluwatu Sunset Magic: Kecak, Padang Padang Cliff and Dinner (Uluwatu)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 76.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-sunset-magic-kecak-padang-padang-cliff-and-dinner-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Balangan and Melasti",
            icon: "sun",
            content: "Balangan is the swimmer's answer: longer, wider and sandier than the others, with a gentler reef, warungs with sunbeds, and a cliff viewpoint at the north end that is one of the peninsula's best. Mid to high tide for swimming.\n\nMelasti, on the south coast of the Bukit, is reached by a road cut down through the cliff rather than stairs, which makes it the accessible choice, and its wide sand and clear shallows at low tide suit families. It has beach clubs now and a fee at the road.",
            tourCard: {
              slug: "beaches-uluwatu-sunset-kecak-and-romantic-beach-dinner",
              title: "Beaches, Uluwatu, Sunset Kecak and Romantic Beach Dinner",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 118.50",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/beaches-uluwatu-sunset-kecak-and-romantic-beach-dinner/img0/1600.webp",
            },
          },
          {
            title: "Practicalities",
            icon: "footprints",
            content: "Every beach except Melasti is a staircase, and climbing back up at three in the afternoon in full sun is the part people forget. Carry water down. Shade on the sand is rented from the warungs. Reef shoes are worth having anywhere you will walk in the water at low tide.\n\nCheck the tide before you commit to a cove, or let a driver who knows the peninsula choose the beach for the hour; the tours listed here for Uluwatu are built that way.",
            tourCard: {
              slug: "padang-padang-beach-uluwatu-temple-and-kecak-dance-tour",
              title: "Padang Padang Beach, Uluwatu Temple and Kecak Dance Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 31.00",
              duration: "2.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/padang-padang-beach-uluwatu-temple-and-kecak-dance-tour/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Which Uluwatu beach is best for swimming?", a: "Balangan at mid to high tide, or Melasti at low tide for calm shallows. Padang Padang is swimmable at mid to high tide when the reef is covered." },
          { q: "Can you swim at Padang Padang?", a: "At mid to high tide, yes, in the sheltered cove. At low tide the reef is exposed and it is not a swimming beach. In dry-season surf it is a spectator beach." },
          { q: "How many steps down to Bingin beach?", a: "A long, steep descent through the cliffside guesthouses, on the order of a couple of hundred steps. The climb back up in the afternoon heat is the hard part." },
          { q: "Is Uluwatu beach the same as Uluwatu temple?", a: "No. The temple is on the cliff at the tip of the peninsula. Suluban, below the surf bars near it, is the beach usually meant by 'Uluwatu beach', and it is a surf break with very little sand at high tide." },
        ],
      };

    case "uluwatu-surf-guide":
      return {
        title: "Surfing Uluwatu: Reef Breaks for People Who Already Surf, and What Beginners Should Do Instead",
        seoTitle: "Uluwatu Surf Guide 2026",
        description: "The breaks along the Bukit, why they are not for learning, the dry-season swell, and where a beginner on this side of the island should actually go.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/beginner-and-intermediate-surf-lesson-with-equipment-in-uluwatu/img0/1600.webp",
        fastFacts: [
          { icon: "waves", label: "The breaks", value: "Uluwatu, Padang Padang, Impossibles, Bingin, Dreamland, Balangan" },
          { icon: "alert", label: "Bottom", value: "Sharp limestone reef at every one; wax, booties, and know the tide" },
          { icon: "sun", label: "Season", value: "Dry season, April to October, for the classic left-hand reef waves" },
          { icon: "users", label: "Beginners", value: "Not here. Lessons happen at Kuta, Legian, Seminyak or Canggu" },
          { icon: "compass", label: "Access", value: "Cliff stairs and caves; a boat is used at Uluwatu on big days" },
        ],
        sections: [
          {
            title: "Surfing Uluwatu: Reef Breaks for People Who Already Surf, and What Beginners Should Do Instead",
            icon: "waves",
            content: "The Bukit's west coast is one of the world's great stretches of surf: a chain of left-hand reef breaks facing the dry-season swell from the Indian Ocean, from the long walls of Uluwatu itself through Padang Padang's barrel to the friendlier reefs at Dreamland and Balangan. It is why the peninsula has a surf town on it at all.\n\nIt is also, without exception, reef. Every wave here breaks over sharp limestone, the paddle-outs are through caves and channels, and the crowd is experienced and international. This page is honest about who it is for.",
            tourCard: {
              slug: "beginner-and-intermediate-surf-lesson-with-equipment-in-uluwatu",
              title: "Beginner and Intermediate Surf Lesson with Equipment in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 45.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-and-intermediate-surf-lesson-with-equipment-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "The breaks, roughly north to south",
            icon: "map",
            content: "Balangan and Dreamland are the softer end: reef breaks that work at smaller sizes and take an intermediate surfer who can already read a wave. Bingin is a short, mechanical, hollow left that photographs beautifully and closes out on the reef if you are late. Impossibles is a long, fast wall between Bingin and Padang Padang that lives up to the name when it is big.\n\nPadang Padang is the famous barrel, a tube over shallow reef that only works on a real swell and is contested by very good surfers when it does. Uluwatu, under the temple cliff, is a set of breaks from the Peak down to Racetracks that hold everything from head-high to well overhead and have a paddle-out through a sea cave.",
            tourCard: {
              slug: "bali-cruise-private-customizable-shore-excursion-north-and-south-uluwatu",
              title: "Bali Cruise Private Customizable Shore Excursion North and South (Uluwatu)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 111.00",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/bali-cruise-private-customizable-shore-excursion-north-and-south-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Season and tide",
            icon: "sun",
            content: "April to October is the season, with the largest and most consistent swells from June to September. Mornings are offshore and clean; afternoons pick up wind. The wet season has surf, smaller and less reliable, and the east coast of the island takes over as the wind switches.\n\nTide changes everything on reef. Low tide exposes rock at Bingin and Padang Padang and makes Uluwatu's inside section unrideable; mid tide is the usual window. Ask at the board shops on the cliff at Suluban; they know the day.",
            tourCard: {
              slug: "semi-private-surf-lesson-with-surf-photos-and-videos-in-uluwatu",
              title: "Semi Private Surf Lesson with Surf Photos and Videos in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/semi-private-surf-lesson-with-surf-photos-and-videos-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "If you are learning",
            icon: "users",
            content: "Do not learn here. The beach breaks with sand bottoms, lifeguards and surf schools are Kuta, Legian and Seminyak, twenty to forty minutes north, and Canggu further up the coast. That is where every school on the island teaches, and the lessons listed on this site are at those beaches for that reason.\n\nCome to Uluwatu to watch. The cliff bars above Suluban look straight down onto the Peak, and an afternoon there with the swell running is one of the best free things on the island.",
            tourCard: {
              slug: "beginner-advanced-surf-lesson-with-instructor-in-uluwatu",
              title: "Beginner-advanced Surf Lesson with Instructor in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 99.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-advanced-surf-lesson-with-instructor-in-uluwatu/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can beginners surf in Uluwatu?", a: "No. Every break on the Bukit is a reef break for experienced surfers. Beginners learn at the sand-bottom beaches of Kuta, Legian, Seminyak or Canggu, where the surf schools are." },
          { q: "When is surf season in Uluwatu?", a: "April to October, with the biggest and most consistent swell from June to September. Mornings are offshore." },
          { q: "What is the best surf break in Uluwatu?", a: "Uluwatu itself, under the temple, for length and size; Padang Padang for the barrel on a big swell; Balangan and Dreamland for intermediate surfers." },
          { q: "Do you need reef boots in Uluwatu?", a: "They are strongly advised. Every break is over sharp limestone and the walk-outs at low tide are across it." },
        ],
      };

    case "best-time-to-visit-uluwatu":
      return {
        title: "Best Time to Visit Uluwatu: Dry Season Surf, Wet Season Calm, and the Cliff Sunsets Either Way",
        seoTitle: "Best Time to Visit Uluwatu 2026",
        description: "How the Bukit's seasons differ from the rest of Bali, the swimming-versus-surf trade-off, and the March closure to book around.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/beginner-and-intermediate-surf-lesson-with-equipment-in-uluwatu/img0/1600.webp",
        fastFacts: [
          { icon: "sun", label: "Dry season", value: "April to October; big surf, clear skies, busy" },
          { icon: "umbrella", label: "Wet season", value: "November to March; calmer seas, better swimming, afternoon storms" },
          { icon: "thermometer", label: "Drier than the north", value: "The Bukit is the driest corner of the island" },
          { icon: "moon", label: "Nyepi", value: "One day in March: airport closed, everyone indoors, no lights" },
          { icon: "sun", label: "Sunset", value: "Faces west; good all year, best with dry-season clarity" },
        ],
        sections: [
          {
            title: "Best Time to Visit Uluwatu: Dry Season Surf, Wet Season Calm, and the Cliff Sunsets Either Way",
            icon: "sun",
            content: "The Bukit peninsula is the driest part of Bali, a limestone plateau that catches less rain than the volcanic interior, so the wet-season difference here is smaller than in Ubud. What changes more through the year is the sea: the dry season brings the big swell that makes the surf famous, and the wet season brings calmer water that makes the coves swimmable.\n\nWhich is better depends on whether you are here to ride the waves or to sit in the sea beneath them.",
            tourCard: {
              slug: "beginner-and-intermediate-surf-lesson-with-equipment-in-uluwatu",
              title: "Beginner and Intermediate Surf Lesson with Equipment in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 45.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-and-intermediate-surf-lesson-with-equipment-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Nyepi",
            icon: "moon",
            content: "Nyepi is the Balinese day of silence in March, on a date that moves with the lunar calendar. For twenty-four hours from six in the morning the airport closes, everyone stays inside, roads and beaches are empty, and lights and noise are forbidden. The temple, the dance and the beach clubs are all closed. The parade of ogoh-ogoh demon effigies the night before is spectacular and worth being here for; a flight timed to land on the day itself will not. Check the date before booking March.",
            tourCard: {
              slug: "semi-private-surf-lesson-with-surf-photos-and-videos-in-uluwatu",
              title: "Semi Private Surf Lesson with Surf Photos and Videos in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/semi-private-surf-lesson-with-surf-photos-and-videos-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Dry season, April to October",
            icon: "sun",
            content: "Clear skies, low humidity, and the swell that draws surfers from everywhere. Sunsets at the temple are at their sharpest. The coves are for surfing and spectating rather than swimming when the sets are running, and July and August fill the peninsula's villas and the Kecak amphitheatre.\n\nMay, June and September are the best of it: same weather, more room.",
            tourCard: {
              slug: "beginner-advanced-surf-lesson-with-instructor-in-uluwatu",
              title: "Beginner-advanced Surf Lesson with Instructor in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 99.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-advanced-surf-lesson-with-instructor-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Wet season, November to March",
            icon: "umbrella",
            content: "The Bukit gets afternoon storms rather than all-day rain, and fewer of them than the rest of the island. The sea calms, the coves at Padang Padang and Balangan become swimming beaches on many days, and outside the Christmas fortnight the villas and the dance are quieter and cheaper. Cloud can take the sunset some evenings; the Kecak runs regardless.",
            tourCard: {
              slug: "surf-lesson-with-local-instructor-in-uluwatu",
              title: "Surf Lesson with Local Instructor in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 51.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/surf-lesson-with-local-instructor-in-uluwatu/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "When is the best time to visit Uluwatu?", a: "May, June or September for dry-season clarity and surf without the peak crowd. November to March if swimming in the coves matters more than surf; the seas are calmer then." },
          { q: "Does Uluwatu get much rain?", a: "Less than the rest of Bali. The Bukit is the island's driest corner. Wet-season rain comes as afternoon storms, mostly December to February." },
          { q: "Is the Kecak dance on during the wet season?", a: "Yes, daily year round, weather permitting. Cloud can hide the sunset on some wet-season evenings; the performance goes ahead." },
          { q: "Is Uluwatu open during Nyepi?", a: "No. On Nyepi, one day in March, the whole island closes for 24 hours: airport, roads, temple, beaches and businesses. The parade the evening before is worth seeing." },
        ],
      };

    case "day-trips-from-uluwatu":
      return {
        title: "Day Trips from Uluwatu: Nusa Penida by Boat, the Sea Temple Circuit, and Getting to Ubud",
        seoTitle: "Day Trips from Uluwatu 2026",
        description: "What is close to the Bukit, what is deceptively far, and the boat crossing to Nusa Penida that works better from here than from anywhere north.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/underwater-sea-walk-uluwatu-temple-and-kecak-dance/img0/1600.webp",
        fastFacts: [
          { icon: "ship", label: "Nusa Penida", value: "Sanur is 45 minutes away; the boat 45 more; the closest mainland base for it" },
          { icon: "landmark", label: "Sea temples", value: "Uluwatu is one of six; Tanah Lot is 1.5 hours north" },
          { icon: "map", label: "Ubud", value: "1.5 to 2 hours; a long day trip, better as an overnight" },
          { icon: "waves", label: "On the peninsula", value: "Beaches, the temple, Garuda Wisnu Kencana; no driving needed" },
          { icon: "car", label: "Traffic", value: "The airport bottleneck north of the Bukit adds an hour from noon on" },
        ],
        sections: [
          {
            title: "Day Trips from Uluwatu: Nusa Penida by Boat, the Sea Temple Circuit, and Getting to Ubud",
            icon: "compass",
            content: "Uluwatu is at the bottom of the island, which makes it the best mainland base for Nusa Penida and the worst for the north. Everything north of the airport passes through the same congested roads, and by midday that adds an hour to any trip. Plan the peninsula's own sights for the middle of the day and leave early for anything beyond it.",
            tourCard: {
              slug: "underwater-sea-walk-uluwatu-temple-and-kecak-dance",
              title: "Underwater Sea Walk, Uluwatu Temple, and Kecak Dance",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 31.00",
              duration: "45 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/underwater-sea-walk-uluwatu-temple-and-kecak-dance/img0/1600.webp",
            },
          },
          {
            title: "Nusa Penida",
            icon: "ship",
            content: "Fast boats to Penida leave from Sanur, about forty-five minutes from Uluwatu in the early morning, and the crossing is about forty-five minutes more. From the Bukit that makes a Penida day trip a ten-hour outing rather than the twelve it is from Ubud or Canggu.\n\nThe standard day covers the west of the island: Kelingking's T-rex cliff, Broken Beach, Angel's Billabong and Crystal Bay for a swim. Snorkelling trips to the manta cleaning station are the other version. The tours listed here for Penida include the transfer from the peninsula so the 6am start is someone else's driving.",
            tourCard: {
              slug: "surfing-class-tanah-lot-and-kecak-dance-sunset-tour",
              title: "Surfing Class, Tanah Lot and Kecak Dance Sunset Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 76.50",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/surfing-class-tanah-lot-and-kecak-dance-sunset-tour/img0/1600.webp",
            },
          },
          {
            title: "The peninsula itself",
            icon: "waves",
            content: "Half the point of staying in Uluwatu is that the best things are already here. A day of beaches, the temple and Kecak at sunset, and the Garuda Wisnu Kencana cultural park with its 120-metre statue needs no long drive. Jimbaran's fish grills on the sand for dinner are twenty minutes away.\n\nBuild those into the days you do not want to spend in a car.",
            tourCard: {
              slug: "bukit-peninsula-2-hour-surf-experience-at-uluwatu-beach-uluwatu",
              title: "Bukit Peninsula: 2-Hour Surf Experience at Uluwatu Beach (Uluwatu)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 42.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/bukit-peninsula-2-hour-surf-experience-at-uluwatu-beach-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Ubud and the interior",
            icon: "map",
            content: "Ubud is an hour and a half to two hours away, and a day trip from Uluwatu means arriving at the rice terraces and temples in the mid-morning peak and leaving before the evening calm. It can be done. A night in Ubud does it properly and lets you see the terraces at dawn, which is the whole reason to go.\n\nThe same applies to Batur: a sunrise trek from Uluwatu means a midnight pickup. Stay in Ubud the night before.",
            tourCard: {
              slug: "kecak-fire-dance-show-and-uluwatu-temple-entry-ticket",
              title: "Kecak Fire Dance Show and Uluwatu Temple Entry Ticket",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.50",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kecak-fire-dance-show-and-uluwatu-temple-entry-ticket/img0/1600.webp",
            },
          },
          {
            title: "Tanah Lot and the west",
            icon: "landmark",
            content: "Tanah Lot, the other famous sea temple, is an hour and a half north on the west coast. The two are often paired as a 'temple day' with the Kecak at Uluwatu for the finish, and it works if you leave the Bukit by mid-morning, do Tanah Lot at low tide, and return for the dance. Check the tide; at high tide Tanah Lot is a view rather than a visit.",
            tourCard: {
              slug: "gwk-cultural-park-beach-and-sunset-temple-in-uluwatu",
              title: "GWK Cultural Park, Beach and Sunset Temple in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 84.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gwk-cultural-park-beach-and-sunset-temple-in-uluwatu/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How do I get to Nusa Penida from Uluwatu?", a: "Drive to Sanur harbour, about 45 minutes early in the morning, then a 45-minute fast boat. Uluwatu is the closest mainland base for Penida; it is a ten-hour day rather than twelve from Ubud." },
          { q: "How far is Ubud from Uluwatu?", a: "An hour and a half to two hours, more in traffic through the airport area. A day trip is possible; an overnight is much better." },
          { q: "What can you do in Uluwatu without a long drive?", a: "The cliff beaches, the temple and Kecak at sunset, the GWK statue park, and Jimbaran's seafood on the sand, all within twenty minutes." },
          { q: "Can you combine Uluwatu and Tanah Lot in a day?", a: "Yes. Leave by mid-morning, visit Tanah Lot at low tide, and return to Uluwatu for the Kecak at sunset. The two are about an hour and a half apart." },
        ],
      };

    case "getting-around-uluwatu":
      return {
        title: "Getting Around Uluwatu: There Is No Centre, and That Changes Everything",
        seoTitle: "Getting Around Uluwatu 2026",
        description: "Why the Bukit needs wheels, the scooter and licence reality, what a driver day costs, and the airport run that is short in the morning and long by afternoon.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kecak-fire-dance-show-and-uluwatu-temple-entry-ticket/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "Layout", value: "Villas, beaches and restaurants spread across a large plateau; nothing is walkable to much else" },
          { icon: "bike", label: "Scooters", value: "The local default; an international permit with a motorcycle category is required by law" },
          { icon: "car", label: "Driver day", value: "Roughly USD 40 to 60 for 8 to 10 hours, fuel included" },
          { icon: "phone", label: "Apps", value: "Work for pickups across the peninsula, with waits in the evening" },
          { icon: "plane", label: "Airport", value: "30 to 40 minutes early; over an hour from midday" },
        ],
        sections: [
          {
            title: "Getting Around Uluwatu: There Is No Centre, and That Changes Everything",
            icon: "map",
            content: "Uluwatu is not a town. It is a name applied to a plateau of villas, cliff resorts, surf camps and restaurants strung along a few roads above the coves, with the temple at the far tip. There is no main street to walk down and no cluster of things within a stroll of each other. Everything is a ride, and the ride is the first thing to plan.",
            tourCard: {
              slug: "kecak-fire-dance-show-and-uluwatu-temple-entry-ticket",
              title: "Kecak Fire Dance Show and Uluwatu Temple Entry Ticket",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.50",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kecak-fire-dance-show-and-uluwatu-temple-entry-ticket/img0/1600.webp",
            },
          },
          {
            title: "Scooters",
            icon: "bike",
            content: "Most people who stay more than a couple of days rent a scooter, and the roads here are quieter and better than Canggu's, which makes it a more reasonable choice for a competent rider. The legal requirement is unchanged: an international driving permit with a motorcycle category. Police checkpoints on the main road onto the Bukit stop foreigners, and an unlicensed rider's accident is uninsured.\n\nThe descents to the beaches are steep and the car parks at the top are where the scooter stays; the last part is on foot.",
            tourCard: {
              slug: "beginner-and-intermediate-surf-lesson-with-equipment-in-uluwatu",
              title: "Beginner and Intermediate Surf Lesson with Equipment in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 45.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-and-intermediate-surf-lesson-with-equipment-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Drivers and apps",
            icon: "car",
            content: "Ride-hailing apps work across the peninsula for cars and scooter taxis, with longer waits in the evening when everyone is heading to dinner. For a day of beaches and the temple, or any trip off the Bukit, a private driver for eight to ten hours at a flat rate is simpler and the way every driver-based tour on this site is arranged.",
            tourCard: {
              slug: "full-day-private-or-shared-uluwatu-highlights-tour",
              title: "Full-Day Private or Shared Uluwatu Highlights Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 31.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-private-or-shared-uluwatu-highlights-tour/img0/1600.webp",
            },
          },
          {
            title: "Airport",
            icon: "plane",
            content: "The airport is thirty to forty minutes away first thing in the morning and can be well over an hour from midday, when the roads north of the Bukit jam. Book a fixed-price transfer both ways and allow the long estimate for the departure.",
            tourCard: {
              slug: "all-inclusive-combo-adventure-ticket-with-transfer-in-uluwatu",
              title: "All-Inclusive Combo Adventure Ticket with Transfer in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 53.00",
              duration: "6.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/all-inclusive-combo-adventure-ticket-with-transfer-in-uluwatu/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Uluwatu walkable?", a: "No. It is a spread-out plateau of villas and beaches with no centre. Every beach, restaurant and the temple is a short ride from wherever you stay." },
          { q: "Do you need a scooter in Uluwatu?", a: "Wheels of some kind, yes. Scooters are the local choice for licensed riders; ride-hailing apps and private drivers cover everyone else." },
          { q: "How much is a driver for a day in Uluwatu?", a: "Around forty to sixty US dollars for eight to ten hours, fuel and parking included, for the car." },
          { q: "How long from the airport to Uluwatu?", a: "Thirty to forty minutes early in the morning, over an hour from midday onwards." },
        ],
      };

    case "gwk-cultural-park-guide":
      return {
        title: "GWK Cultural Park: The 121-Metre Statue, the Show Times, and Whether It Is Worth the Ticket",
        seoTitle: "GWK Cultural Park Guide 2026",
        description: "What the Garuda Wisnu Kencana statue is and how long it took, what is inside the park, the dance timetable, and how to fit it with Uluwatu temple in one afternoon.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/gwk-cultural-park-beach-and-sunset-temple-in-uluwatu/img0/1600.webp",
        fastFacts: [
          { icon: "landmark", label: "The statue", value: "121 m including the base; completed 2018 after 28 years" },
          { icon: "clock", label: "Hours", value: "Roughly 9:00 to 8:00pm; shows through the day" },
          { icon: "ticket", label: "Entry", value: "A few hundred thousand rupiah; statue interior extra" },
          { icon: "map", label: "Location", value: "Ungasan, 20 minutes from Uluwatu temple" },
          { icon: "sun", label: "Best hour", value: "Late afternoon, then Uluwatu for sunset" },
          { icon: "users", label: "Time needed", value: "1.5 to 2 hours" },
        ],
        sections: [
          {
            title: "What it is",
            icon: "landmark",
            content: "Garuda Wisnu Kencana is a statue of the god Vishnu riding the eagle Garuda, 121 metres from the ground to the top of Garuda's wings, standing on a limestone plateau at Ungasan on the Bukit peninsula. The sculptor Nyoman Nuarta began it in 1990; the copper and brass sections were assembled in 2018, 28 years later, making it one of the tallest statues in the world and by some distance the largest on Bali. It is visible from the airport approach and from most of the peninsula.\n\nThe park around it was cut out of the plateau's old limestone quarry, which is why the plazas are walled by sheer white cliffs; the cliffs are the second thing people photograph.",
            tourCard: {
              slug: "gwk-cultural-park-beach-and-sunset-temple-in-uluwatu",
              title: "GWK Cultural Park, Beach and Sunset Temple in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 83.92",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gwk-cultural-park-beach-and-sunset-temple-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Inside the park",
            icon: "map",
            content: "The park is a series of plazas at different levels: the Lotus Pond, the huge flat arena walled by cliffs where the big events are staged; the Wisnu Plaza with the older head-and-shoulders statue from the 1990s; the Garuda Plaza; and the Street Theatre where the daily dances run. The main statue can be entered, with a lift to viewing floors inside it, for a separate ticket. There are restaurants, and a shuttle between the levels for anyone who does not want the stairs in the heat. Two hours covers it without rushing.",
            tourCard: {
              slug: "gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu",
              title: "GWK Park, Dreamland Beach, and Melasti Sunset Kecak Tour in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 90.78",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "The shows",
            icon: "clock",
            content: "Balinese dances run on a timetable through the day at the Street Theatre, usually a Barong and a Legong in the morning and afternoon, with a Kecak in the early evening and occasionally a larger production at the Lotus Pond. They are included in the entry and they are decent, but the Kecak here competes with the one at Uluwatu temple at sunset, twenty minutes away, and the temple's cliff setting wins. The usual plan is GWK in the mid-afternoon and Uluwatu for the 6:00 Kecak; see the [Uluwatu temple and Kecak guide](/indonesia/uluwatu/uluwatu-temple-kecak-guide).",
            tourCard: {
              slug: "kecak-fire-dance-show-and-uluwatu-temple-entry-ticket",
              title: "Kecak Fire Dance Show and Uluwatu Temple Entry Ticket",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.37",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kecak-fire-dance-show-and-uluwatu-temple-entry-ticket/img0/1600.webp",
            },
          },
          {
            title: "Is it worth it",
            icon: "ticket",
            content: "For the statue and the quarry cliffs, yes, once, especially with children or on a day too hot for the beaches. It is a built attraction rather than a historic site, and people who expect a temple are disappointed. Go from about 3:00 when the light softens, do the plazas and a show, and leave for Uluwatu by 5:00. It combines well with the [Melasti beach](/indonesia/uluwatu/melasti-beach-guide) road, which is ten minutes south, and with a [Jimbaran seafood dinner](/indonesia/uluwatu/jimbaran-seafood-dinner-guide) afterwards.",
            tourCard: {
              slug: "pirate-dinner-cruise-with-optional-gwk-park-visit-in-uluwatu",
              title: "Pirate Dinner Cruise with Optional GWK Park Visit in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 129.69",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/pirate-dinner-cruise-with-optional-gwk-park-visit-in-uluwatu/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How tall is the GWK statue?", a: "121 metres including the base, to the top of Garuda's wings. It was begun in 1990 and completed in 2018." },
          { q: "How long do you need at GWK Cultural Park?", a: "An hour and a half to two hours for the plazas, the cliffs and one dance show. The statue interior is a separate ticket and adds half an hour." },
          { q: "Are there dance shows at GWK?", a: "Yes, several a day at the Street Theatre, included in the entry, plus a Kecak in the early evening. The sunset Kecak at Uluwatu temple twenty minutes away is the better setting." },
          { q: "Is GWK near Uluwatu temple?", a: "About twenty minutes by car. The usual plan is GWK mid-afternoon and Uluwatu temple for the sunset Kecak at 6:00." },
        ],
      };

    case "jimbaran-seafood-dinner-guide":
      return {
        title: "Jimbaran Seafood Dinner: How the Beach Restaurants Work, What It Costs, and the Best Time to Sit Down",
        seoTitle: "Jimbaran Seafood Dinner Guide 2026",
        description: "How the grilled-fish dinners on Jimbaran beach are priced, the three restaurant strips, the sunset timing, and how to combine it with Uluwatu's Kecak.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/jimbaran-bay-romantic-spa-and-seafood-sunset-dinner/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "Where", value: "Jimbaran Bay, south of the airport, 25 minutes from Uluwatu" },
          { icon: "clock", label: "Sunset", value: "About 6:15 to 6:30 all year" },
          { icon: "utensils", label: "Pricing", value: "By weight for fish, lobster and prawns; set menus too" },
          { icon: "ticket", label: "Budget", value: "Set menus from a few hundred thousand rupiah per person" },
          { icon: "users", label: "Reservation", value: "Needed on weekends and in high season" },
          { icon: "sun", label: "Order", value: "Uluwatu Kecak first, then dinner at 7:30" },
        ],
        sections: [
          {
            title: "The setup",
            icon: "utensils",
            content: "Jimbaran is a fishing village on the bay south of the airport, and along its beach stand rows of restaurants that put tables on the sand each evening and grill fish, prawns, squid, clams and lobster over coconut husks. You choose from the display at the front, it is weighed and priced, and it arrives grilled with rice, kangkung, sambal and a plate of fruit. Planes land behind you, the fishing boats sit on the sand, and the sun goes down over the bay. It is one of the set pieces of a Bali holiday and it is exactly what it sounds like.",
            tourCard: {
              slug: "jimbaran-bay-romantic-spa-and-seafood-sunset-dinner",
              title: "Jimbaran Bay Romantic Spa and Seafood Sunset Dinner",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 118.25",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/jimbaran-bay-romantic-spa-and-seafood-sunset-dinner/img0/1600.webp",
            },
          },
          {
            title: "The three strips",
            icon: "map",
            content: "There are three groups of restaurants along the bay. The northern strip near the fish market has the cheapest and simplest places and the most local trade. The middle strip at Muaya Beach is the biggest and busiest, with the most tables on the sand and dance performances at some. The southern strip near the Four Seasons, sometimes called Kedonganan, is quieter and slightly more expensive. The food is similar along the whole bay; the differences are noise, price and how many tables are between you and the water.",
            tourCard: {
              slug: "kecak-fire-dance-temple-and-jimbaran-seafood-dinner",
              title: "Kecak Fire Dance, Temple and Jimbaran Seafood Dinner",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 67.90",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/kecak-fire-dance-temple-and-jimbaran-seafood-dinner/img0/1600.webp",
            },
          },
          {
            title: "How to order and what it costs",
            icon: "ticket",
            content: "Fish is sold by the hundred grams from the display; a half-kilo snapper for two is normal. Lobster and prawns are priced per weight too and are where the bill climbs. Most restaurants also offer set menus per person with a mix of fish, prawns, squid and clams, which are the simpler choice and usually fairer value. Confirm the price of anything weighed before it goes on the grill, and ask whether the rice, vegetables and fruit are included. Cash and cards are both fine at the larger places.",
            tourCard: {
              slug: "south-bali-tour-uluwatu-sunset-beaches-and-seafood-dinner-uluwatu",
              title: "South Bali Tour: Uluwatu Sunset, Beaches and Seafood Dinner (Uluwatu)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 41.60",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/south-bali-tour-uluwatu-sunset-beaches-and-seafood-dinner-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Timing, and pairing with Uluwatu",
            icon: "clock",
            content: "Sunset is between 6:15 and 6:30 all year, and the tables closest to the water are taken by 5:30 on a weekend. Many people watch the Kecak at Uluwatu temple at 6:00 and reach Jimbaran at about 7:30 for dinner after dark, which loses the sunset but gains the show and the cooler evening; the drive is about 25 minutes. Or reverse it another day. For the temple side, see the [Uluwatu temple guide](/indonesia/uluwatu/uluwatu-temple-kecak-guide); for the beaches to spend the afternoon on first, the [Uluwatu beaches guide](/indonesia/uluwatu/uluwatu-beaches-guide).",
            tourCard: {
              slug: "jimbaran-sunset-seafood-dining-experience-for-2",
              title: "Jimbaran Sunset Seafood Dining Experience for 2",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 22.82",
              duration: "Flexible",
              image: "https://images.asiabylocals.com/asiabylocals/tours/jimbaran-sunset-seafood-dining-experience-for-2/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How much is a seafood dinner in Jimbaran?", a: "Set menus start at a few hundred thousand rupiah per person. Fish is priced by weight; lobster and prawns push the bill up. Confirm prices before anything is grilled." },
          { q: "What time is sunset at Jimbaran?", a: "Between 6:15 and 6:30 all year. Beachfront tables fill by 5:30 on weekends." },
          { q: "Can I do the Uluwatu Kecak and a Jimbaran dinner on the same evening?", a: "Yes. Kecak at 6:00 at Uluwatu, then a 25-minute drive to Jimbaran for dinner at about 7:30, after dark." },
          { q: "Which part of Jimbaran beach is best for dinner?", a: "The middle strip at Muaya Beach for the classic tables-on-the-sand scene, the northern strip near the fish market for simpler and cheaper, the southern strip for quieter." },
        ],
      };

    case "melasti-beach-guide":
      return {
        title: "Melasti Beach: The Cliff Road, the Beach Clubs, and Why It Is the Easy Uluwatu Beach",
        seoTitle: "Melasti Beach Uluwatu Guide 2026",
        description: "The one Bukit beach with a road down the cliff, what the beach and the clubs are like, the tide, the ceremony it is named for, and how it fits an Uluwatu afternoon.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/turtle-island-melasti-beach-uluwatu-and-kecak-sunset/img0/1600.webp",
        fastFacts: [
          { icon: "car", label: "Access", value: "A switchback road down the cliff; no steps" },
          { icon: "ticket", label: "Entry", value: "Small fee per person and per vehicle" },
          { icon: "sun", label: "Best", value: "Afternoon; the cliff shades the beach late" },
          { icon: "droplet", label: "Sea", value: "Calmer than the surf beaches; reef at low tide" },
          { icon: "map", label: "Location", value: "Ungasan, 15 minutes from Uluwatu temple" },
          { icon: "landmark", label: "Name", value: "From the melasti purification ceremony before Nyepi" },
        ],
        sections: [
          {
            title: "What it is",
            icon: "map",
            content: "Most of the beaches on the Bukit peninsula sit at the bottom of a cliff and are reached by steps. Melasti, on the south coast below Ungasan, is the exception: a road was cut in switchbacks down the white limestone cliff to the sand, so you can drive down, which is the reason it became popular and the reason it has beach clubs. The beach itself is long, white and open, with the cliff behind it and clear water in front; the road down, carved through the rock, is a sight on its own.\n\nThe name is from the melasti ceremony, in which villages carry their temple's sacred objects to the sea for cleansing in the days before Nyepi; this beach is one of the places the Ungasan villages come to, and in the week before Nyepi you may see it.",
            tourCard: {
              slug: "turtle-island-melasti-beach-uluwatu-and-kecak-sunset",
              title: "Turtle Island, Melasti Beach, Uluwatu and Kecak Sunset",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 106.81",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/turtle-island-melasti-beach-uluwatu-and-kecak-sunset/img0/1600.webp",
            },
          },
          {
            title: "The beach and the clubs",
            icon: "sun",
            content: "The sand is wide at low tide and the water is calmer than at Padang Padang or Bingin because a reef offshore takes the surf; it is swimmable in the middle of the day at mid to high tide, and at low tide the reef is exposed for rock pools. Several beach clubs have built onto the sand with pools, daybeds and minimum spends; they are the main draw for many visitors and the reason the beach is busier than it was. Away from the clubs, the beach is free to walk and there is shade under the cliff in the late afternoon.",
            tourCard: {
              slug: "gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu",
              title: "GWK Park, Dreamland Beach, and Melasti Sunset Kecak Tour in Uluwatu",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 90.78",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "shield",
            content: "There is a small entry fee at the top of the road, per person and per vehicle, and parking at the bottom. Bring water and sun cover; the white cliff reflects a lot of light. Sunset here is over the water to the west-south-west and is good from the beach, but the cliff above blocks it early, so most people move to the top of the road or on to Uluwatu temple. Fifteen minutes to the temple, ten to GWK; it slots into an afternoon between the two. For the steeper, wilder beaches, see the [Uluwatu beaches guide](/indonesia/uluwatu/uluwatu-beaches-guide); for the temple, the [Kecak guide](/indonesia/uluwatu/uluwatu-temple-kecak-guide).",
            tourCard: {
              slug: "uluwatu-sunset-magic-kecak-padang-padang-cliff-and-dinner-uluwatu",
              title: "Uluwatu Sunset Magic: Kecak, Padang Padang Cliff and Dinner (Uluwatu)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 75.53",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-sunset-magic-kecak-padang-padang-cliff-and-dinner-uluwatu/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can you drive down to Melasti Beach?", a: "Yes. A switchback road cut into the cliff goes to the sand, which makes it the easiest of the Uluwatu beaches to reach. There is a small fee at the top." },
          { q: "Is Melasti Beach good for swimming?", a: "Better than the surf beaches: a reef offshore calms the water. Swim at mid to high tide; at low tide the reef is exposed." },
          { q: "Are there beach clubs at Melasti?", a: "Yes, several on the sand with pools and daybeds on minimum spends. The rest of the beach is free." },
          { q: "How far is Melasti Beach from Uluwatu temple?", a: "About fifteen minutes by car, and ten from GWK Cultural Park." },
        ],
      };

    case "uluwatu-sunset-spots-guide":
      return {
        title: "Where to Watch the Sunset in Uluwatu: The Temple, the Cliffs, the Beaches, and the Crowds at Each",
        seoTitle: "Uluwatu Sunset Spots Guide 2026",
        description: "The sunset time all year, what each Uluwatu viewpoint gives you, the ones with the Kecak, the ones with a drink, and the ones with nobody.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-tour-with-sunset-kecak-fire-dance/img0/1600.webp",
        fastFacts: [
          { icon: "sun", label: "Sunset", value: "6:10 to 6:40 through the year" },
          { icon: "landmark", label: "Temple", value: "Cliff path and the Kecak at 6:00; busiest" },
          { icon: "droplet", label: "Beaches", value: "Padang Padang, Bingin and Melasti face west enough" },
          { icon: "camera", label: "Karang Boma", value: "The cliff edge; free, no rail, no shade" },
          { icon: "users", label: "Clubs", value: "Single Fin at Suluban, Sundays especially" },
          { icon: "clock", label: "Arrive", value: "45 minutes before; the light before sunset is the show" },
        ],
        sections: [
          {
            title: "The sun, and the shape of the coast",
            icon: "sun",
            content: "Uluwatu is the south-western tip of Bali, so the whole coast from Jimbaran round to the temple faces the setting sun, and sunset is between 6:10 and 6:40 depending on the month, with dark within half an hour. The dry season, April to October, gives clear horizons; the wet season gives cloud banks that either hide the sun or turn the sky red for ten minutes, and you do not know which until it happens. Every spot below is a twenty-minute drive from any other.",
            tourCard: {
              slug: "uluwatu-temple-tour-with-sunset-kecak-fire-dance",
              title: "Uluwatu Temple Tour with Sunset Kecak Fire Dance",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 22.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-tour-with-sunset-kecak-fire-dance/img0/1600.webp",
            },
          },
          {
            title: "The temple and the Kecak",
            icon: "landmark",
            content: "Pura Luhur Uluwatu's cliff path runs along the top of a 70-metre drop with the sea below and the temple at the end, and the Kecak amphitheatre beside it is arranged so the sun sets behind the dancers. It is the classic sunset and the most crowded; the Kecak is ticketed and sells out in high season, and the path is busy from 5:00. Worth doing once. Details in the [temple and Kecak guide](/indonesia/uluwatu/uluwatu-temple-kecak-guide).",
            tourCard: {
              slug: "uluwatu-temple-sunset-tour-with-kecak-fire-dance",
              title: "Uluwatu Temple Sunset Tour with Kecak Fire Dance",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 97.27",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp",
            },
          },
          {
            title: "The cliffs without the temple",
            icon: "camera",
            content: "Karang Boma is a bare limestone cliff edge near Pecatu with the same 70-metre drop and the same view, no temple, no rail, no fee and no shade; it is where the photographers go, and it is not a place for children or for standing near the edge in wind. Further along, the cliff tops above Bingin and Impossibles have small warungs with a table and a view. At Suluban, the cliff-top clubs above the Uluwatu surf break, Single Fin the best known, give you a drink, a crowd and the surfers below; Sunday evenings are the party.",
            tourCard: {
              slug: "surfing-class-tanah-lot-and-kecak-dance-sunset-tour",
              title: "Surfing Class, Tanah Lot and Kecak Dance Sunset Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 76.32",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/surfing-class-tanah-lot-and-kecak-dance-sunset-tour/img0/1600.webp",
            },
          },
          {
            title: "The beaches",
            icon: "droplet",
            content: "Padang Padang, Bingin and Melasti all face west enough for the sun to set over the water. Bingin's warungs on the cliff steps put you a few metres above the surf with the sun going down in front; Melasti loses the sun early behind its cliff unless you climb the road. Jimbaran, twenty-five minutes north, is the sunset with dinner, covered in the [Jimbaran guide](/indonesia/uluwatu/jimbaran-seafood-dinner-guide). For the beaches themselves, see the [beaches guide](/indonesia/uluwatu/uluwatu-beaches-guide) and the [Melasti guide](/indonesia/uluwatu/melasti-beach-guide).",
            tourCard: {
              slug: "beaches-uluwatu-sunset-kecak-and-romantic-beach-dinner",
              title: "Beaches, Uluwatu, Sunset Kecak and Romantic Beach Dinner",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 118.30",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/beaches-uluwatu-sunset-kecak-and-romantic-beach-dinner/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What time is sunset in Uluwatu?", a: "Between 6:10 and 6:40 all year, with full dark about half an hour later. Arrive 45 minutes early for the light." },
          { q: "Where is the best sunset in Uluwatu?", a: "The temple cliff path with the Kecak for the classic view, Karang Boma cliff for the same view without the crowd, Single Fin at Suluban for a drink above the surf, Bingin's cliff warungs for the quiet version." },
          { q: "Is the Uluwatu Kecak at sunset?", a: "Yes, it starts at about 6:00 daily beside the temple, timed so the sun sets behind the dancers. Tickets sell out in high season." },
          { q: "Is Karang Boma cliff safe?", a: "It is a bare cliff edge with no rail. Fine for adults who keep back from the edge; not for children or in strong wind." },
        ],
      };

    case "best-tours-in-uluwatu":
      return {
        title: "Best Tours in Uluwatu — 2026, Honestly Compared",
        seoTitle: "Best Tours in Uluwatu 2026: Top-Rated Picks by Category",
        description: "The best Uluwatu tours for 2026, picked by category — the Kecak fire dance at sunset, a combined surfing and Tanah Lot day, and the temple's naughty monkeys — with real prices and an honest note on how we chose them.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "**Uluwatu Temple at sunset with the Kecak fire dance** is Bali's single most iconic evening experience — the cliff-top temple, the sunset over the ocean, and the trance-like fire dance performed as the light fades.",
            tourCard: { slug: "uluwatu-temple-sunset-tour-with-kecak-fire-dance", title: "Uluwatu Temple Sunset Tour with Kecak Fire Dance", description: "Bookable directly through AsiaByLocals, with a verified local operator.", price: "From USD 97.50", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
          {
            title: "Best Combined Day: Surfing & Tanah Lot",
            content: "A **surfing class paired with Tanah Lot and the Kecak dance** covers Bali's two most iconic temple sunsets and a surf lesson in a single full day — efficient if your time in Bali is limited.",
            tourCard: { slug: "surfing-class-tanah-lot-and-kecak-dance-sunset-tour", title: "Surfing Class, Tanah Lot and Kecak Dance Sunset Tour", description: "Bookable directly through AsiaByLocals, with a verified local operator.", price: "From USD 76.50", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/surfing-class-tanah-lot-and-kecak-dance-sunset-tour/img0/1600.webp" },
          },
          {
            title: "Best for a Shorter Visit: Temple & Monkeys",
            content: "**Uluwatu Temple, the naughty monkeys and nearby beaches**, with pickup included, is the best half-day version if you don't want the full sunset wait — the resident macaques are a genuine attraction of their own (watch your sunglasses).",
            tourCard: { slug: "uluwatu-temple-naughty-monkeys-and-beaches-tour-with-pickup", title: "Uluwatu Temple, Naughty Monkeys, and Beaches Tour with Pickup", description: "Bookable directly through AsiaByLocals, with a verified local operator.", price: "From USD 65.00", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-naughty-monkeys-and-beaches-tour-with-pickup/img0/1600.webp" },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Uluwatu tours](/indonesia/uluwatu)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Uluwatu?", a: "Uluwatu Temple at sunset with the Kecak fire dance — the cliff-top temple, ocean sunset, and trance-like fire dance in one evening." },
          { q: "Are the monkeys at Uluwatu Temple dangerous?", a: "They're known for grabbing sunglasses, hats and loose items rather than being dangerous — keep valuables secured and don't engage with them directly." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Uluwatu?", "acceptedAnswer": { "@type": "Answer", "text": "Uluwatu Temple at sunset with the Kecak fire dance." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Uluwatu Sunset + Kecak Dance' },
          { icon: 'Waves', label: 'Best Combined Day', value: 'Surfing + Tanah Lot' }
        ]
      };

    // GEO trust page (2026-10)
    case "should-i-book-uluwatu-tour-direct-or-through-app":
      return {
        title: "Should You Book an Uluwatu Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book an Uluwatu Tour",
        description: "Direct-with-the-operator vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp",
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Uluwatu operators will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA Kecak sunset tour or a combined surfing-and-Tanah Lot day involves real logistics — the exact pickup time to make the sunset slot, whether the surf lesson suits a complete beginner. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through an operator's own contact or a polished app — you're booking blind either way.",
            tourCard: { slug: "uluwatu-temple-sunset-tour-with-kecak-fire-dance", title: "Uluwatu Temple Sunset Tour with Kecak Fire Dance", description: "Ask about the exact pickup time needed to make the sunset dance slot before booking.", price: "From USD 97.50", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local operator removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the operator who actually runs the tour. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found through a villa concierge is also \"direct,\" and has none of the accountability of a platform that vets operators and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or an operator's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the sunset tour or the temple-and-monkeys half-day would know — whether the Kecak ticket is included in the price, or how to keep sunglasses safe from the resident macaques. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the operator can't take your date.** If a platform or operator can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Uluwatu tour — the [best tours in Uluwatu](/indonesia/uluwatu/best-tours-in-uluwatu), the Kecak sunset tour, the temple-and-monkeys half-day — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local operator directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Uluwatu; several of our tours are also run by the same operators through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: { slug: "uluwatu-temple-naughty-monkeys-and-beaches-tour-with-pickup", title: "Uluwatu Temple, Naughty Monkeys, and Beaches Tour with Pickup", description: "Ask how to keep valuables safe from the resident macaques before booking.", price: "From USD 65.00", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-naughty-monkeys-and-beaches-tour-with-pickup/img0/1600.webp" },
          },
        ],
        faqs: [
          { q: "Is it better to book an Uluwatu tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local operator's own contact." },
          { q: "Is it cheaper to book Uluwatu tours direct with an operator?", a: "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if an Uluwatu tour operator is legit before booking?", a: "Message them a specific question — whether the Kecak ticket is included, the pickup timing — before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking an Uluwatu tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local operator before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book an Uluwatu tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Uluwatu tours direct with an operator?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if an Uluwatu tour operator is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking an Uluwatu tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local operator before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-11-01)
    case "how-much-should-a-private-tour-guide-cost-in-uluwatu":
      return {
        title: "How Much Should a Private Tour Guide Cost in Uluwatu?",
        seoTitle: "Uluwatu Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private guide or car tour around Uluwatu in 2026, so you know what's fair before you book.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A **private Uluwatu Temple and watersports tour** runs a flat **$68 regardless of group size** on some operators. A **full-day customizable Bali private tour** runs flat **$85**, also regardless of group size. A **private South Bali beach-hopping tour** runs **$87 solo**, stepping up roughly $25-40 per added traveller. A **private cooking class with a market tour** runs **$246 solo**, scaling per student since ingredients and instruction are a real per-head cost.",
            tourCard: { slug: "watersports-and-uluwatu-temple-private-tour", title: "Bali: Watersports & Uluwatu Temple Private Tour", description: "A real example of flat pricing regardless of group size.", price: "From $68", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
          {
            title: "Why Flat Pricing Is Common Around Uluwatu",
            content: "Most Uluwatu private car tours quote one flat price because the real cost is the driver and vehicle for the day, not per-head consumption — a genuinely good deal once you have 3-4 people sharing. Activities with real per-person costs (cooking classes with ingredients, kayaking/jet-ski gear) step up per traveller instead, since each person needs their own equipment or portion.",
          },
          {
            title: "Red Flags on Price",
            content: "A private tour quote well under $68-85 for a full day often means a shorter route or fewer stops than advertised. For the Kecak fire dance specifically, confirm whether the show ticket is included in the quote or charged separately at the temple.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly which stops and how much time at each are included, and whether temple entrance or show tickets are bundled. On AsiaByLocals, every Uluwatu tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Uluwatu tours](/indonesia/uluwatu) to compare real, current prices directly.",
            tourCard: { slug: "full-day-customizable-bali-private-or-shared-tour-uluwatu", title: "Full Day Customizable Bali Private or Shared Tour", description: "A real example of flat pricing regardless of group size for a full-day tour.", price: "From $85", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Uluwatu?", a: "A private Uluwatu Temple and watersports tour runs a flat $68 regardless of group size. A full-day customizable private tour runs flat $85." },
          { q: "Why is flat pricing so common for Uluwatu private tours?", a: "The real cost is the driver and vehicle for the day, not per-head consumption, which is why many quotes stay flat up to the car's capacity." },
          { q: "Is a very cheap private Uluwatu tour quote a red flag?", a: "Often yes — it can mean a shorter route or fewer stops than advertised." },
          { q: "Does a private Uluwatu Temple tour include the Kecak fire dance ticket?", a: "Not always — confirm whether the show ticket is bundled or charged separately at the temple before booking." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Uluwatu?", "acceptedAnswer": { "@type": "Answer", "text": "A private Uluwatu Temple and watersports tour runs a flat $68 regardless of group size." } },
            { "@type": "Question", "name": "Why is flat pricing so common for Uluwatu private tours?", "acceptedAnswer": { "@type": "Answer", "text": "The real cost is the driver and vehicle for the day, not per-head consumption." } },
            { "@type": "Question", "name": "Is a very cheap private Uluwatu tour quote a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a shorter route or fewer stops." } },
            { "@type": "Question", "name": "Does a private Uluwatu Temple tour include the Kecak fire dance ticket?", "acceptedAnswer": { "@type": "Answer", "text": "Not always — confirm whether the show ticket is bundled or separate." } },
          ],
        },
      };

    case "best-surf-lesson-uluwatu":
      return {
        title: "Which Is the Best Surf Lesson in Uluwatu?",
        seoTitle: "Best Surf Lesson Uluwatu 2026 | Honest Comparison",
        description: "Compare real Uluwatu surf lessons — from a $40 beginner session at Uluwatu Beach to a semi-private lesson with photos and video, plus a combo lesson paired with a Kecak sunset show.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Uluwatu is one of Bali's most famous surf breaks, and beginner lessons here run roughly $40-57 depending on group size and whether photos or video are included. Most lessons are 2 hours on a soft-top board covering paddling, popping up, and catching whitewash waves at a sheltered beginner-friendly beach, not the reef break the area is known for among experienced surfers.",
            tourCard: { slug: "beginner-advanced-surf-lesson-with-instructor-in-uluwatu", title: "Beginner-Advanced Surf Lesson with Instructor in Uluwatu", description: "A standard surf lesson with an instructor, suited to beginner through advanced levels.", price: "From $53", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/beginner-advanced-surf-lesson-with-instructor-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Cheapest: 2-Hour Surf Experience",
            content: "The lowest-priced option is a straightforward 2-hour surf experience at Uluwatu Beach, good for a first try without paying extra for photos or a semi-private setup.",
            tourCard: { slug: "surfers-paradise-2-hour-surf-experience-in-uluwatu-uluwatu", title: "Surfers Paradise: 2-Hour Surf Experience in Uluwatu", description: "A budget-friendly 2-hour surf session at Uluwatu Beach.", price: "From $40", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/surfers-paradise-2-hour-surf-experience-in-uluwatu-uluwatu/img0/1600.webp" },
          },
          {
            title: "If You Want Photos and Video of Your Session",
            content: "This semi-private lesson includes a photographer capturing your session, worth it if you want proof of standing up on a wave at one of Bali's most famous surf spots, not just the memory.",
            tourCard: { slug: "semi-private-surf-lesson-with-surf-photos-and-videos-in-uluwatu", title: "Semi Private Surf Lesson with Surf Photos and Videos", description: "A semi-private lesson that includes photos and video of your session.", price: "From $57", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/semi-private-surf-lesson-with-surf-photos-and-videos-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "If You Want a Full Day: Surfing Plus Tanah Lot and Kecak Dance",
            content: "This combo pairs a surf lesson with a visit to the Tanah Lot sea temple and the sunset Kecak fire dance, worth it for travelers who want to turn the lesson into a full day rather than booking three things separately.",
            tourCard: { slug: "surfing-class-tanah-lot-and-kecak-dance-sunset-tour", title: "Surfing Class, Tanah Lot and Kecak Dance Sunset Tour", description: "A full day combining a surf lesson with Tanah Lot temple and the sunset Kecak dance.", price: "From $75", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/surfing-class-tanah-lot-and-kecak-dance-sunset-tour/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Morning sessions generally have calmer, more consistent waves for beginners than afternoon ones at Uluwatu's beach breaks. Board and rash guard are included in all of these; Uluwatu's famous reef break is for experienced surfers only, so beginner lessons are run at a separate, sheltered beach nearby." },
        ],
        faqs: [
          { q: "How much does a surf lesson in Uluwatu cost?", a: "Beginner lessons run roughly $40-57 for 2 hours depending on group size and whether photos or video are included." },
          { q: "Is Uluwatu good for beginner surfers?", a: "Beginner lessons are run at a sheltered beach break near Uluwatu, separate from the famous reef break that's for experienced surfers only." },
          { q: "Can I combine a surf lesson with other Uluwatu sights?", a: "Yes, combo tours pair a surf lesson with Tanah Lot temple and the sunset Kecak fire dance for a full day." },
        ],
      };

    case "best-kecak-dance-tour-uluwatu":
      return {
        title: "Which Is the Best Kecak Fire Dance Tour in Uluwatu?",
        seoTitle: "Best Kecak Fire Dance Tour Uluwatu 2026 | Honest Comparison",
        description: "Compare real Uluwatu Kecak fire dance tours — from a $23 show-only ticket to combo tours with GWK Park, Melasti Beach sunset, or a seafood dinner in Jimbaran.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "The Kecak fire dance at Uluwatu Temple at sunset is one of Bali's most photographed experiences — dozens of bare-chested dancers circling a fire while chanting, with the temple cliff and ocean as the backdrop. Nearly every operator in Uluwatu sells some version of it, but they differ a lot in what else is bundled in. The standard version pairs the show with a quick temple visit and hotel transfer for around $23-30. Combo tours add GWK Cultural Park, Melasti Beach, or a private itinerary, and prices scale up from there.",
            tourCard: { slug: "kecak-fire-dance-show-with-optional-hotel-transfer-in-uluwatu", title: "Kecak Fire Dance Show with Optional Hotel Transfer", description: "The standard, no-frills way to see the Kecak dance at Uluwatu Temple with a simple round-trip transfer.", price: "From $23", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
          {
            title: "Cheapest: Show-Only Ticket",
            content: "If you just want the dance itself and nothing else, a show-only ticket with transfer is the cheapest way in — you watch the performance, see the temple cliffs at golden hour, and head back. Good for travellers on a tight schedule or anyone staying nearby who doesn't need a full day built around it.",
            tourCard: { slug: "kecak-fire-dance-show-with-optional-hotel-transfer-in-uluwatu", title: "Kecak Fire Dance Show with Optional Hotel Transfer", description: "Just the show, the temple, and a transfer — nothing extra to pay for.", price: "From $23", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
          {
            title: "If You Want a Fuller Day: GWK Park + Beaches Combo",
            content: "GWK Cultural Park (home of the giant Garuda Wisnu Kencana statue), Dreamland Beach, and Melasti Beach's sunset viewpoint all sit a short drive from Uluwatu Temple, so pairing them with the Kecak show makes for a full, well-paced day rather than three separate bookings.",
            tourCard: { slug: "gwk-park-dreamland-beach-and-melasti-sunset-kecak-tour-in-uluwatu", title: "GWK Park, Dreamland Beach and Melasti Sunset Kecak Tour", description: "A full day combining GWK Park, two beaches, and the sunset Kecak show.", price: "From $90", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
          {
            title: "If You Want It Private",
            content: "A private version covers GWK Park, Suluban Beach's cliffside setting, and the Kecak show with your own driver and no group to coordinate around — useful for families, couples wanting their own pace, or anyone who dislikes being herded between stops.",
            tourCard: { slug: "private-gwk-suluban-beach-uluwatu-and-kecak-dance-tour", title: "Private GWK, Suluban Beach, Uluwatu and Kecak Dance Tour", description: "Your own car and driver through GWK Park, Suluban Beach, and the sunset Kecak show.", price: "From $139", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
          {
            title: "If You Want Dinner Included",
            content: "Jimbaran Bay's beachfront seafood grills are a short drive from Uluwatu and a natural way to end the evening after the Kecak show — fresh-caught fish and prawns grilled right on the sand, with the ocean a few steps away.",
            tourCard: { slug: "kecak-fire-dance-temple-and-jimbaran-seafood-dinner", title: "Kecak Fire Dance, Temple and Jimbaran Seafood Dinner", description: "The sunset Kecak show followed by a beachfront seafood dinner in Jimbaran Bay.", price: "From $67", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-temple-sunset-tour-with-kecak-fire-dance/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Arrive at least 45-60 minutes before showtime — seating fills up fast and the pre-sunset views over the cliffs are part of the experience. Dress modestly for the temple grounds (a sarong is usually provided or required at entry). Book the combo or private options if you want the day planned around the show rather than racing back from elsewhere in Bali.",
          },
        ],
        faqs: [
          { q: "What is the Kecak fire dance in Uluwatu?", a: "A traditional Balinese dance performed at sunset on the cliffs of Uluwatu Temple, where dancers chant and circle a fire while telling a story from the Ramayana." },
          { q: "What's the cheapest way to see the Kecak dance?", a: "A show-only ticket with hotel transfer runs from about $23 — the cheapest way to see just the performance and the temple." },
          { q: "Can I combine the Kecak show with other Uluwatu attractions?", a: "Yes — common combinations include GWK Cultural Park, Dreamland or Melasti Beach, Suluban Beach, and a Jimbaran seafood dinner afterward." },
          { q: "How early should I arrive for the Kecak show?", a: "Arrive 45-60 minutes early to get good seating and catch the pre-sunset views over the temple cliffs." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the Kecak fire dance in Uluwatu?", "acceptedAnswer": { "@type": "Answer", "text": "A traditional Balinese dance performed at sunset on the cliffs of Uluwatu Temple, telling a story from the Ramayana around a fire." } },
            { "@type": "Question", "name": "What's the cheapest way to see the Kecak dance?", "acceptedAnswer": { "@type": "Answer", "text": "A show-only ticket with hotel transfer runs from about $23." } },
            { "@type": "Question", "name": "Can I combine the Kecak show with other Uluwatu attractions?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — GWK Cultural Park, Dreamland or Melasti Beach, Suluban Beach, and a Jimbaran seafood dinner are common pairings." } },
            { "@type": "Question", "name": "How early should I arrive for the Kecak show?", "acceptedAnswer": { "@type": "Answer", "text": "45-60 minutes early for good seating and the pre-sunset views." } },
          ],
        },
      };

    case "is-devdan-show-worth-it-uluwatu":
      return {
        title: "Is the Devdan Show Worth It near Uluwatu?",
        description: "An honest look at the Devdan Show at Bali Nusa Dua Theatre, a large-scale theatrical production distinct from the area's Kecak fire dance performances.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/devdan-show-at-bali-nusa-dua-theatre-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Devdan is a large-scale theatrical production with acrobatics, costumes, and multimedia effects celebrating Indonesia's cultural diversity, a very different format from the Kecak fire dance's simpler, open-air traditional storytelling — worth it if you want a polished, Vegas-style production rather than a traditional performance.",
            tourCard: { slug: "devdan-show-at-bali-nusa-dua-theatre-uluwatu", title: "Devdan Show at Bali Nusa Dua Theatre", description: "A large-scale theatrical show celebrating Indonesian culture at Bali Nusa Dua Theatre.", price: "From $31", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/devdan-show-at-bali-nusa-dua-theatre-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The theatre is in Nusa Dua, a drive from Uluwatu itself, so factor in transport time when scheduling around other activities.",
          },
        ],
        faqs: [
          { q: "Is the Devdan Show worth it near Uluwatu?", a: "Yes, for a polished, large-scale theatrical production, a different format from the area's traditional Kecak fire dance performances." },
        ],
      };

    case "is-tandem-paragliding-worth-it-uluwatu":
      return {
        title: "Is Tandem Paragliding Worth It in Uluwatu?",
        description: "An honest look at Bali's tandem paragliding flight with hotel pickup in Uluwatu, an aerial coastal activity distinct from the area's surf and watersports scene.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bali-tandem-paragliding-with-hotel-pickup-and-drop-off-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Tandem paragliding over Uluwatu's limestone cliffs and coastline gives an aerial perspective that no surf session or beach day can match, with hotel pickup and drop-off included to simplify logistics.",
            tourCard: { slug: "bali-tandem-paragliding-with-hotel-pickup-and-drop-off-uluwatu", title: "Bali Tandem Paragliding with Hotel Pickup and Drop-off", description: "A tandem paragliding flight over Uluwatu's coastline with hotel pickup included.", price: "From $140", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/bali-tandem-paragliding-with-hotel-pickup-and-drop-off-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Flights depend on wind conditions, so build flexibility into your schedule in case of a reschedule.",
          },
        ],
        faqs: [
          { q: "Is tandem paragliding worth it in Uluwatu?", a: "Yes, for a genuinely different aerial view of the cliffs and coastline, distinct from the area's surf and beach activities." },
        ],
      };

    case "is-kecak-sunset-temple-tour-worth-it-uluwatu":
      return {
        title: "Is the Uluwatu Kecak Fire Dance Sunset Tour Worth It?",
        description: "An honest look at the Uluwatu sunset temple tour with the Kecak fire dance, Bali's most famous clifftop temple paired with a traditional trance-fire performance.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sunset-temple-tour-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Uluwatu Temple sits dramatically on a clifftop above the ocean, and timing a visit for sunset to catch the Kecak fire dance, a traditional trance performance with chanting and fire, makes this the single most popular evening activity in south Bali.",
            tourCard: { slug: "sunset-temple-tour-in-uluwatu", title: "Sunset Temple Tour in Uluwatu", description: "A sunset tour of Uluwatu Temple with the Kecak fire dance.", price: "From $69", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sunset-temple-tour-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Arrive early for a good seat, since this is genuinely one of the most popular evening activities in south Bali and seating can fill up." ,
          },
        ],
        faqs: [
          { q: "Is the Kecak fire dance worth seeing at Uluwatu?", a: "Yes, it's the single most popular evening activity in south Bali, pairing a dramatic clifftop temple sunset with a traditional trance-fire performance." },
        ],
      };

    case "is-gwk-cultural-park-worth-it-uluwatu":
      return {
        title: "Is the GWK Cultural Park Worth It near Uluwatu?",
        description: "An honest look at Garuda Wisnu Kencana (GWK) Cultural Park, home to one of the tallest statues in the world and a Kecak dance performance venue.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bali-ultimate-gwk-experience-explore-museum-and-kecak-dance-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "GWK Cultural Park holds the Garuda Wisnu Kencana statue, one of the tallest statues in the world, alongside a cultural museum and its own Kecak dance venue, making it a worthwhile full-day stop that combines a modern engineering landmark with traditional performance.",
            tourCard: { slug: "bali-ultimate-gwk-experience-explore-museum-and-kecak-dance-uluwatu", title: "Bali: Ultimate GWK Experience, Museum and Kecak Dance", description: "A full-day visit to GWK Cultural Park including the museum and a Kecak dance show.", price: "From $114", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/bali-ultimate-gwk-experience-explore-museum-and-kecak-dance-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The statue's full scale is best appreciated from the park's dedicated viewing plaza — budget time to walk the full grounds rather than rushing through." ,
          },
        ],
        faqs: [
          { q: "Is GWK Cultural Park worth visiting?", a: "Yes, for one of the tallest statues in the world alongside a cultural museum and its own Kecak dance performance venue." },
        ],
      };

    case "is-tanjung-benoa-watersports-worth-it-uluwatu":
      return {
        title: "Is the Tanjung Benoa Watersports Package Worth It?",
        description: "An honest look at the Tanjung Benoa watersports adventure, bundling multiple water activities like banana boat and jet ski into one package.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/exclusive-tanjung-benoa-watersports-adventure-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Tanjung Benoa is south Bali's watersports hub, and these packages bundle several activities like banana boat rides, jet skiing, and parasailing into one booking, a genuinely efficient way to try multiple activities rather than booking each separately.",
            tourCard: { slug: "exclusive-tanjung-benoa-watersports-adventure-in-uluwatu", title: "Exclusive Tanjung Benoa Watersports Adventure", description: "A bundled watersports package at Tanjung Benoa.", price: "From $12", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/exclusive-tanjung-benoa-watersports-adventure-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Packages vary in which activities are included — confirm the exact lineup before booking if you have a specific activity you want to make sure is included." ,
          },
        ],
        faqs: [
          { q: "Is Tanjung Benoa watersports worth it?", a: "Yes, for an efficient way to try multiple water activities in one bundled package rather than booking each separately." },
        ],
      };

    case "is-surf-lessons-worth-it-uluwatu":
      return {
        title: "Are Surf Lessons Worth It in Uluwatu?",
        description: "An honest look at beginner and intermediate surf lessons in Uluwatu, one of the world's most famous surf destinations with breaks for every level.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/surf-lessons-beginner-intermediate-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Uluwatu is one of the world's most famous surf destinations, but its main breaks are genuinely advanced — a proper lesson with an instructor who knows which specific beginner-friendly spots to use makes this accessible rather than intimidating for first-timers.",
            tourCard: { slug: "surf-lessons-beginner-intermediate-in-uluwatu", title: "Surf Lessons: Beginner & Intermediate in Uluwatu", description: "Beginner and intermediate surf lessons in Uluwatu.", price: "From $53", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/surf-lessons-beginner-intermediate-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Uluwatu's main reef breaks are genuinely advanced — make sure your lesson is at a beginner-appropriate spot, not the famous reef break itself." ,
          },
        ],
        faqs: [
          { q: "Can beginners surf in Uluwatu?", a: "Yes, with a proper lesson at the right beginner-friendly spot — the area's famous reef breaks themselves are genuinely advanced." },
        ],
      };

    case "is-nusa-dua-snorkeling-turtle-tour-worth-it-uluwatu":
      return {
        title: "Is the Nusa Dua Snorkeling and Turtle Conservation Tour Worth It?",
        description: "An honest look at the Nusa Dua snorkeling tour with a traditional boat and turtle conservation stop, pairing reef snorkeling with a hands-on conservation visit.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-dua-snorkeling-traditional-boat-and-turtle-conservation-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This pairs reef snorkeling off Nusa Dua with a stop at a turtle conservation site, giving a genuine wildlife and marine conservation angle alongside the usual beach and reef activities that dominate most south Bali itineraries.",
            tourCard: { slug: "nusa-dua-snorkeling-traditional-boat-and-turtle-conservation-in-uluwatu", title: "Nusa Dua Snorkeling, Traditional Boat & Turtle Conservation", description: "A snorkeling tour with a turtle conservation stop near Nusa Dua.", price: "From $76", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-dua-snorkeling-traditional-boat-and-turtle-conservation-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for families with kids, who often engage more with the hands-on turtle conservation stop than with reef snorkeling alone." ,
          },
        ],
        faqs: [
          { q: "Is the Nusa Dua turtle conservation tour worth it?", a: "Yes, for a genuine wildlife conservation angle alongside standard reef snorkeling, and a good pick for families." },
        ],
      };

    case "is-tulamben-liberty-wreck-diving-worth-it-uluwatu":
      return {
        title: "Is the Tulamben USAT Liberty Shipwreck Diving Experience Worth It?",
        description: "An honest look at diving the USAT Liberty shipwreck at Tulamben, one of Bali's most famous dive sites.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tulamben-usat-liberty-shipwreck-diving-experience-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The USAT Liberty is genuinely one of Bali's most famous dive sites, a WWII-era shipwreck now covered in coral and marine life, making the long drive from Uluwatu worthwhile for certified divers specifically seeking a world-class wreck dive.",
            tourCard: { slug: "tulamben-usat-liberty-shipwreck-diving-experience-in-uluwatu", title: "Tulamben USAT Liberty Shipwreck Diving Experience", description: "A diving trip to the USAT Liberty shipwreck at Tulamben from Uluwatu.", price: "From $237", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tulamben-usat-liberty-shipwreck-diving-experience-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "It's a genuinely long day trip from Uluwatu, so confirm your dive certification requirements with the operator before booking.",
          },
        ],
        faqs: [
          { q: "Is the Tulamben USAT Liberty wreck dive worth it from Uluwatu?", a: "Yes, for certified divers, it's one of Bali's most famous dive sites and worth the long drive." },
        ],
      };

    case "is-nusa-dua-spa-worth-it-uluwatu":
      return {
        title: "Is the Nusa Dua Traditional Spa Massage Experience Worth It?",
        description: "An honest look at the traditional spa massage experience in Nusa Dua, a relaxed break from South Bali's beach and temple sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nusa-dua-relaxing-traditional-spa-massage-experience-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "At just 1 hour and a modest price, a traditional Balinese massage is an easy, affordable way to recover from a day of beach hopping or temple sightseeing, genuinely good value compared to resort spa pricing.",
            tourCard: { slug: "nusa-dua-relaxing-traditional-spa-massage-experience-in-uluwatu", title: "Nusa Dua Relaxing Traditional Spa Massage Experience", description: "A traditional Balinese spa massage experience in Nusa Dua.", price: "From $32", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/nusa-dua-relaxing-traditional-spa-massage-experience-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book for later in the day after beach or sightseeing activities, since it works well as a recovery session.",
          },
        ],
        faqs: [
          { q: "Is the Nusa Dua traditional spa massage worth it?", a: "Yes, it's an affordable, relaxing way to recover from sightseeing, genuinely good value compared to resort spa pricing." },
        ],
      };

    case "is-silver-jewelry-workshop-worth-it-uluwatu":
      return {
        title: "Is the Uluwatu Silver Jewelry Making Workshop Worth It?",
        description: "An honest look at the silver jewelry making workshop in Uluwatu, a hands-on craft lesson distinct from the area's beach and temple circuit.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-silver-jewelry-making-workshop/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bali has a genuine silversmithing tradition, and this hands-on workshop lets you make a real wearable piece to take home, a good change of pace from Uluwatu's usual beach, surf, and temple activities.",
            tourCard: { slug: "uluwatu-silver-jewelry-making-workshop", title: "Uluwatu Silver Jewelry Making Workshop", description: "A hands-on silver jewelry making workshop in Uluwatu.", price: "From $57", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-silver-jewelry-making-workshop/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good rainy-day or non-beach activity, since it's a genuine hands-on craft session rather than outdoor sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the Uluwatu silver jewelry workshop worth it?", a: "Yes, you leave with a genuine handmade piece, and it's a good change of pace from the usual beach and temple circuit." },
        ],
      };

    case "is-cooking-class-market-tour-worth-it-uluwatu":
      return {
        title: "Is the Private Cooking Class with Market Tour Worth It in Uluwatu?",
        description: "An honest look at the private cooking class with a local market tour in Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-cooking-class-with-market-tour-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Starting with a real local market visit before cooking gives this class more context than a kitchen-only lesson, and at 6.5 hours it's a solid full-morning or afternoon activity teaching Balinese dishes you can actually recreate at home.",
            tourCard: { slug: "private-cooking-class-with-market-tour-in-uluwatu", title: "Private Cooking Class with Market Tour in Uluwatu", description: "A private Balinese cooking class with a local market tour in Uluwatu.", price: "From $246", duration: "6.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-cooking-class-with-market-tour-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Mention any dietary restrictions ahead of time, since the market visit determines what ingredients get cooked that day.",
          },
        ],
        faqs: [
          { q: "Is the cooking class with market tour worth it in Uluwatu?", a: "Yes, the market visit gives real context before cooking, making it more worthwhile than a kitchen-only class." },
        ],
      };

    case "is-padang-padang-photoshoot-worth-it-uluwatu":
      return {
        title: "Is the Padang Padang Beach Private Photoshoot Worth It in Uluwatu?",
        description: "An honest look at the private photoshoot experience at Padang Padang Beach in Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/padang-padang-beach-private-photoshoot-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Padang Padang's dramatic cliff-framed cove is a genuinely photogenic spot, and having a dedicated photographer handle the session gets you real, professional-quality shots rather than awkward self-timer attempts on a tripod.",
            tourCard: { slug: "padang-padang-beach-private-photoshoot-in-uluwatu", title: "Padang Padang Beach Private Photoshoot in Uluwatu", description: "A private professional photoshoot at Padang Padang Beach.", price: "From $86", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/padang-padang-beach-private-photoshoot-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book for golden hour if possible — the cliff lighting at Padang Padang is at its best in the early morning or late afternoon.",
          },
        ],
        faqs: [
          { q: "Is the Padang Padang photoshoot worth it in Uluwatu?", a: "Yes, for genuinely professional-quality shots at one of Bali's most photogenic beaches, without the hassle of a self-timer setup." },
        ],
      };

    case "is-sunset-dinner-cruise-buffet-show-worth-it-uluwatu":
      return {
        title: "Is the Sunset Dinner Cruise with Buffet and Live Show Worth It in Uluwatu?",
        description: "An honest look at the sunset dinner cruise with buffet and live show from Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sunset-dinner-cruise-with-buffet-and-live-show-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bundling a sunset cruise with a full buffet dinner and a live show gives a genuinely complete evening in one booking, a good value alternative to arranging the kecak temple sunset show and a separate dinner yourself.",
            tourCard: { slug: "sunset-dinner-cruise-with-buffet-and-live-show-in-uluwatu", title: "Sunset Dinner Cruise with Buffet and Live Show in Uluwatu", description: "A sunset dinner cruise with a buffet and live show.", price: "From $103", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sunset-dinner-cruise-with-buffet-and-live-show-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check the show schedule when booking, since timing it with sunset is the main draw of this combination.",
          },
        ],
        faqs: [
          { q: "Is the sunset dinner cruise with live show worth it in Uluwatu?", a: "Yes, it's a good-value way to combine a sunset cruise, full dinner, and live entertainment in one booking." },
        ],
      };

    case "is-south-coast-3-beaches-tour-worth-it-uluwatu":
      return {
        title: "Is the South Coast 3 Beaches and Sunset Tour Worth It in Uluwatu?",
        description: "An honest look at the South Coast 3 beaches and sunset tour in Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/south-coast-3-beaches-and-sunset-tour-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hitting three distinct south coast beaches in one day, ending with sunset, gives genuinely efficient coverage of the area's best coastline without needing to arrange separate trips to each one.",
            tourCard: { slug: "south-coast-3-beaches-and-sunset-tour-in-uluwatu", title: "South Coast 3 Beaches and Sunset Tour in Uluwatu", description: "A tour covering three south coast beaches ending at sunset.", price: "From $68", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/south-coast-3-beaches-and-sunset-tour-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm exactly which three beaches are included before booking, since the specific combination can vary by operator.",
          },
        ],
        faqs: [
          { q: "Is the South Coast 3 Beaches tour worth it in Uluwatu?", a: "Yes, for efficient coverage of several of the area's best beaches in one day, ending with sunset." },
        ],
      };

    case "is-mangrove-kayaking-tour-worth-it-uluwatu":
      return {
        title: "Is the South Bali Mangrove Kayaking Tour Worth It from Uluwatu?",
        description: "An honest look at the private customizable mangrove kayaking tour from Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/south-bali-private-customizable-mangrove-kayaking-tour-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Paddling through South Bali's mangrove forest gives a genuinely calm, nature-focused activity distinct from Uluwatu's surf-and-cliff scene, a good pick for travelers wanting a quieter day away from the beach crowds.",
            tourCard: { slug: "south-bali-private-customizable-mangrove-kayaking-tour-uluwatu", title: "South Bali Private Customizable Mangrove Kayaking Tour (Uluwatu)", description: "A private, customizable mangrove kayaking tour in South Bali.", price: "From $126", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/south-bali-private-customizable-mangrove-kayaking-tour-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A reasonable fitness level helps for the paddling, though the mangrove waters are generally calm and beginner-friendly.",
          },
        ],
        faqs: [
          { q: "Is the mangrove kayaking tour worth it from Uluwatu?", a: "Yes, for a calm, nature-focused day away from the area's surf-and-cliff scene." },
        ],
      };

    case "is-romantic-evening-cruise-worth-it-uluwatu":
      return {
        title: "Is the 5-Course Romantic Evening Cruise with Live Music Worth It in Uluwatu?",
        description: "An honest look at the 5-course romantic evening cruise with live music near Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/5-course-romantic-evening-cruise-with-live-music-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A genuine 5-course dinner cruise with live music gives a polished, romantic evening on the water, worth it specifically for couples wanting a special occasion handled in one booking rather than arranging dinner and a boat separately.",
            tourCard: { slug: "5-course-romantic-evening-cruise-with-live-music-in-uluwatu", title: "5-Course Romantic Evening Cruise With Live Music in Uluwatu", description: "A 5-course dinner cruise with live music near Uluwatu.", price: "From $112", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/5-course-romantic-evening-cruise-with-live-music-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book this for an anniversary or special occasion specifically — the pricing reflects the premium, romantic framing." },
        ],
        faqs: [
          { q: "Is the 5-course romantic evening cruise worth it in Uluwatu?", a: "Yes, specifically for couples wanting a genuinely polished, special-occasion evening with dinner and live music handled in one booking." }
        ],
      };

    case "is-surf-skills-coaching-worth-it-uluwatu":
      return {
        title: "Is Improving Your Surf Skills Worth It in Uluwatu?",
        description: "An honest look at the dedicated surf skills improvement coaching program in Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/improve-your-surf-skills-with-us-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This focuses specifically on improving existing surf technique rather than teaching complete beginners, worth it for travelers who already surf and want genuine skill progression at one of the world's most famous surf destinations.",
            tourCard: { slug: "improve-your-surf-skills-with-us-in-uluwatu", title: "Improve Your Surf Skills with Us in Uluwatu", description: "A dedicated surf skills coaching session in Uluwatu.", price: "From $53", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/improve-your-surf-skills-with-us-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come with genuine prior surfing experience — this is coaching for improvement, not a beginner lesson." },
        ],
        faqs: [
          { q: "Is the surf skills coaching worth it in Uluwatu?", a: "Yes, for travelers who already surf and want genuine technique progression at one of the world's most famous surf breaks." }
        ],
      };

    case "is-silver-brass-jewelry-class-worth-it-uluwatu":
      return {
        title: "Is the Uluwatu Silver and Brass Jewelry Class Worth It?",
        description: "An honest look at the Uluwatu silver and brass jewelry class with a gold-plating option.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-silver-and-brass-jewelry-class-with-gold-plating-option-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Making a real piece of silver or brass jewelry, with an optional gold-plating finish, gives a genuinely more meaningful souvenir than buying finished pieces, worth it for travelers wanting a hands-on craft activity with a wearable result.",
            tourCard: { slug: "uluwatu-silver-and-brass-jewelry-class-with-gold-plating-option-uluwatu", title: "Uluwatu Silver and Brass Jewelry Class with Gold Plating Option", description: "A hands-on silver and brass jewelry-making class with an optional gold-plating finish in Uluwatu.", price: "From $48", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uluwatu-silver-and-brass-jewelry-class-with-gold-plating-option-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Choose the gold-plating option specifically if you want a genuinely more premium finished look to your piece." },
        ],
        faqs: [
          { q: "Is the silver and brass jewelry class worth it in Uluwatu?", a: "Yes, for a genuinely meaningful, wearable souvenir you make yourself, with an optional premium gold-plated finish." }
        ],
      };

    case "is-turtle-island-beaches-tour-worth-it-uluwatu":
      return {
        title: "Is the Turtle Island and Beaches Private Tour Worth It from Uluwatu?",
        description: "An honest look at the private Turtle Island and beaches tour from Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/turtle-island-and-beaches-private-tour-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining a genuine turtle conservation visit with multiple beach stops gives real wildlife interest alongside the area's usual beach-hopping, worth it for travelers wanting a mix of nature and relaxation in one private tour.",
            tourCard: { slug: "turtle-island-and-beaches-private-tour-in-uluwatu", title: "Turtle Island and Beaches - Private Tour in Uluwatu", description: "A private tour combining Turtle Island and multiple beach stops from Uluwatu.", price: "From $106", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/turtle-island-and-beaches-private-tour-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask about the turtle conservation center's current rescue population — it genuinely varies by season." },
        ],
        faqs: [
          { q: "Is the Turtle Island and beaches private tour worth it from Uluwatu?", a: "Yes, for travelers wanting genuine wildlife interest combined with relaxed beach-hopping in one private tour." }
        ],
      };

    case "is-monumental-grace-art-worth-it-uluwatu":
      return {
        title: "Is the Monumental Grace, Art Reflection and Hidden Calm Shore Tour Worth It in Uluwatu?",
        description: "An honest look at the Monumental Grace tour combining art reflection and a hidden calm shore in Uluwatu.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/monumental-grace-art-reflection-and-hidden-calm-shore-in-uluwatu/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This combines genuine art and monument appreciation with a quieter, lesser-known shore stop, worth it for travelers wanting a reflective, slower-paced day distinct from Uluwatu's busier surf and sunset crowds.",
            tourCard: { slug: "monumental-grace-art-reflection-and-hidden-calm-shore-in-uluwatu", title: "Monumental Grace, Art Reflection and Hidden Calm Shore in Uluwatu", description: "A tour combining monumental art and a hidden calm shore experience in Uluwatu.", price: "From $132", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/monumental-grace-art-reflection-and-hidden-calm-shore-in-uluwatu/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go in with an unhurried mindset — the genuine value here is the reflective pace, not covering maximum ground." },
        ],
        faqs: [
          { q: "Is the Monumental Grace art and hidden shore tour worth it in Uluwatu?", a: "Yes, for travelers wanting a genuinely reflective, slower-paced day away from the area's busier surf and sunset crowds." }
        ],
      };

    default:
      return null;
  }
}
