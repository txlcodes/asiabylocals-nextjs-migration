// Da Nang authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getDaNangInfoContent() -> getCityInfoContent().
import type { CityInfoData } from './cityInfoContent';

const IMG = 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201269/asiabylocals/tours/ba-na-hills-and-golden-bridge-cable-car-ticket-in-da-nang/img0.jpg';

export function getDaNangInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    case "ba-na-hills-golden-bridge-guide":
      return {
        title: "Ba Na Hills and the Golden Bridge: Crowds, Timing and What It Really Is",
        seoTitle: "Ba Na Hills Golden Bridge Guide 2026",
        description: "How to get the bridge without the queue, what the rest of the hilltop is, and why the weather up there is a different day.",
        heroImage: IMG,
        fastFacts: [
          { icon: "cable-car", label: "Getting up", value: "Cable car; among the longest non-stop systems in the world" },
          { icon: "clock", label: "Go early", value: "First cars up, before roughly 9am" },
          { icon: "thermometer", label: "Up top", value: "Often 8-10°C cooler than Da Nang" },
          { icon: "cloud", label: "Visibility", value: "Cloud sits on the hill often; mornings are clearer" },
          { icon: "users", label: "Expect", value: "A theme park, not a quiet viewpoint" },
        ],
        sections: [
          {
            title: "Ba Na Hills and the Golden Bridge: Crowds, Timing and What It Really Is",
            icon: "cable-car",
            content: "The Golden Bridge, held up by two enormous stone hands, is the most photographed object in central Vietnam and it is a short walkway at the top of a hill resort.\n\nThat is worth knowing before you go, because a lot of people arrive expecting a remote mountain structure and find a French-themed village with rides, restaurants and a great many other visitors.\n\nIf you take it for what it is, it is a genuinely good day out and the cable car ride is remarkable on its own. If you are only there for one photograph, understand that hundreds of other people are there for the same one.",
            tourCard: {
              slug: "bana-hills-and-golden-bridge-small-group-tour-in-da-nang",
              title: "Ba Na Hills and Golden Bridge Small-Group Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 26",
              duration: "8.5 hours",
              image: IMG,
            },
          },
          {
            title: "Timing, which decides the whole day",
            icon: "clock",
            content: "⚠️ The bridge is at its emptiest in the first hour after opening and effectively never empty after mid-morning.\n\nThe tours that leave Da Nang early and go straight up are worth the earlier start. Tours that stop somewhere first arrive into the queue.\n\nCloud is the other reason mornings win. The hill makes its own weather and by afternoon it is frequently inside a cloud, which means no view from the bridge at all and a cable car ride through white.\n\nWeekends and Vietnamese public holidays are substantially busier than weekdays. A Tuesday in a shoulder month is a different experience from a Saturday in July.",
          },
          {
            title: "What to bring up the hill",
            icon: "shirt",
            content: "It is meaningfully colder at the top, often eight to ten degrees below Da Nang, and windier. People go up in beach clothes and regret it.\n\nTake a layer, and something waterproof in the wet season, because a shower up there arrives without warning.\n\nAllow more time than you expect. The cable car queue at peak times can be long in both directions, and the descent queue late in the afternoon is the one that catches people with an evening flight.",
          },
        ],
      };

    case "marble-mountains-guide":
      return {
        title: "The Marble Mountains: The Lift, the Caves and Which Peak to Climb",
        seoTitle: "Marble Mountains Da Nang Guide 2026",
        description: "Five limestone hills between Da Nang and Hoi An, the one you actually climb, and the cave that is worth the extra ticket.",
        heroImage: IMG,
        fastFacts: [
          { icon: "mountain", label: "The hills", value: "Five peaks named for the elements; one is open to visitors" },
          { icon: "arrow-up", label: "Getting up", value: "A lift, or a long staircase" },
          { icon: "flashlight", label: "Am Phu cave", value: "A separate ticket; the Buddhist hell cave" },
          { icon: "clock", label: "Allow", value: "Two to three hours for the main peak" },
          { icon: "thermometer", label: "Inside", value: "Caves are cool; the steps outside are not" },
        ],
        sections: [
          {
            title: "The Marble Mountains: The Lift, the Caves and Which Peak to Climb",
            icon: "mountain",
            content: "Five marble and limestone hills rise straight out of flat coastal land between Da Nang and Hoi An, each named after one of the five elements. Only Thuy Son, the water mountain, is developed for visitors, and it is the one every tour means.\n\nInside it are caves that have been used as Buddhist and Hindu shrines for centuries, with pagodas built into the rock and openings in the ceiling that drop shafts of light onto altars.\n\nIt is a short visit with a lot in it, and it works well as a half day paired with something else rather than as a day on its own.",
            tourCard: {
              slug: "marble-mountain-monkey-mountain-and-am-phu-cave-tour-in-da-nang",
              title: "Marble Mountain, Monkey Mountain and Am Phu Cave Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 30",
              duration: "4.5 hours",
              image: IMG,
            },
          },
          {
            title: "The lift, and whether to take it",
            icon: "arrow-up",
            content: "There is a lift up the side of Thuy Son and there is a staircase. The lift costs a small extra fee and saves a climb of well over a hundred steps in heat.\n\nTaking the lift up and walking down is the arrangement most people are happiest with. The descent passes several shrines the lift skips and is much easier than the ascent.\n\nThere are still steps once you are up there, including narrow and uneven ones inside the caves, so the lift removes the worst of it rather than all of it. Shoes with grip help: the marble underfoot is polished by centuries of feet and is slippery when damp.",
          },
          {
            title: "Am Phu cave, which is a separate thing",
            icon: "flashlight",
            content: "Am Phu is at the base rather than the top and needs its own ticket, which is why some tours include it and some do not.\n\nIt is a depiction of the Buddhist hell, laid out as a descent into the dark past scenes of judgment and punishment, with a climb back up towards the light. It is genuinely atmospheric and a little unnerving, and it is unlike anything else at the site.\n\nIt is dark and uneven. A phone torch is worth having, and it is not the right place for anyone unsteady on their feet.",
          },
        ],
      };

    case "getting-around-da-nang":
      return {
        title: "Getting Around Da Nang and On to Hoi An",
        seoTitle: "Da Nang Transport Guide 2026",
        description: "The 45 minutes between Da Nang and Hoi An, the Hai Van Pass, and how the two cities split a trip.",
        heroImage: IMG,
        fastFacts: [
          { icon: "car", label: "Da Nang to Hoi An", value: "About 45 minutes by road" },
          { icon: "plane", label: "The airport", value: "Inside the city, about 10 minutes from the beach strip" },
          { icon: "mountain", label: "Hai Van Pass", value: "North towards Hue; the scenic route, not the fast one" },
          { icon: "train", label: "By rail", value: "The Da Nang to Hue line is one of Vietnam's best rides" },
          { icon: "bike", label: "In the city", value: "Ride-hailing apps work well and are cheap" },
        ],
        sections: [
          {
            title: "Getting Around Da Nang and On to Hoi An",
            icon: "car",
            content: "Da Nang and Hoi An are forty-five minutes apart and most visitors use one as a base and day-trip to the other. Which way round is worth thinking about.\n\nDa Nang is a modern coastal city: a long beach, big hotels, bridges lit at night, and an international airport inside the city. It is easy and it is not especially characterful.\n\nHoi An is the old town, smaller, prettier and busier in the evenings, with its own beaches a short ride away.\n\nMost people who have done both say stay in Hoi An and day-trip to Da Nang, unless you want a resort beach holiday, in which case reverse it.",
            tourCard: {
              slug: "transfer-from-da-nang-to-hoian-or-vice-versa",
              title: "Transfer Between Da Nang and Hoi An",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 19",
              duration: "45 minutes",
              image: IMG,
            },
          },
          {
            title: "The Hai Van Pass",
            icon: "mountain",
            content: "The pass climbs over the mountains between Da Nang and Hue and is one of the great coastal roads anywhere. There is now a tunnel underneath it, which is what buses and most traffic use, so the pass itself is quieter than it used to be.\n\nThat means a transfer to Hue can go either way, and the fast way misses the entire point. If you are moving between the two cities, pay for the route over the top.\n\nThe train takes a lower line along the coast and is a genuinely spectacular ride in its own right, arguably better than the road for scenery and much better for not watching the road.\n\nCloud sits on the pass often. A clear day is luck rather than planning.",
          },
          {
            title: "Getting around the city itself",
            icon: "bike",
            content: "Ride-hailing apps work throughout Da Nang and are inexpensive, which makes them the default for most visitors. Car and motorbike options both appear in the same apps.\n\nThe beach strip is long and the distances along it are further than they look on a map, so walking from one end to the other is not the plan it appears to be.\n\nThe Dragon Bridge breathes fire and water on weekend evenings. It is a short show, it draws a crowd, and the bridge closes to traffic around it, which is worth knowing if you are trying to cross the river at that hour.",
          },
        ],
      };

    case "best-time-to-visit-da-nang":
      return {
        title: "Best Time to Visit Da Nang: The Dry Months, the October Floods, Beach Season, and the Hai Van Pass in Cloud",
        seoTitle: "Best Time to Visit Da Nang 2026",
        description: "Central Vietnam's weather is its own, out of step with Hanoi and Saigon. The dry season from February to August, the typhoon and flood months, sea conditions for My Khe, and when Ba Na and the pass are clear.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "sun", label: "Dry season", value: "February to August" },
          { icon: "cloud", label: "Wet season", value: "September to January; October and November wettest" },
          { icon: "thermometer", label: "Hottest", value: "June to August, 33 to 36 degrees" },
          { icon: "droplet", label: "Sea", value: "Calm March to August; rough and red-flagged Oct to Feb" },
          { icon: "calendar", label: "Sweet spot", value: "February to April" },
          { icon: "wind", label: "Typhoons", value: "September to November" },
        ],
        sections: [

          {
            title: "A different calendar",
            icon: "sun",
            content: "Da Nang sits on the central coast, where the weather runs opposite to the north and south: the dry, hot season is February to August, and the rain arrives in September and peaks in October and November, when typhoons and the north-east monsoon bring days of continuous rain and the Thu Bon and Han rivers flood. Hanoi and Saigon guides will tell you December is dry; in Da Nang it is grey and cool with a rough sea. Plan central Vietnam by its own clock.",
            tourCard: {
              slug: "da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator",
              title: "Da Nang or Hue: Hai Van Pass Scenic Train Ticket by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 31.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Month by month",
            icon: "calendar",
            content: "February to April: the best months, 24 to 30 degrees, dry, the sea calming, the rice green, Ba Na and the pass mostly clear. May to August: hot (33 to 36) and sunny, the beach season, with domestic holiday crowds in June and July and the fire on the Dragon Bridge every weekend night. September: the change, with the first typhoon risk. October and November: the wettest months in Vietnam, flooding in Hoi An's old town some years, Ba Na in cloud, Cham Island closed. December and January: cooler (20 to 25), drizzly, the sea unswimmable, but the town quiet and the pass dramatic on clear days.",
            tourCard: {
              slug: "hai-van-pass-easy-rider-motorbike-with-swimming-in-da-nang",
              title: "Hai Van Pass Easy Rider Motorbike with Swimming in Da Nang",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 155.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hai-van-pass-easy-rider-motorbike-with-swimming-in-da-nang/img0/1600.webp",
            },
          },
          {
            title: "What the weather changes",
            icon: "map",
            content: "The beach and Cham Island are a March-to-August proposition. Ba Na Hills at 1,400 metres is often inside cloud from October to January, when the Golden Bridge photographs are grey; the [Ba Na guide](/vietnam/da-nang/ba-na-hills-golden-bridge-guide) covers it. The Hai Van Pass is clearest in the dry months and spectacular in cloud, which is a matter of taste. The Marble Mountains and the city are fine in any month with a rain jacket. Hoi An's lantern evenings run year-round.",
            tourCard: {
              slug: "hai-van-pass-and-hue-city-explore-1-day-tour-da-nang",
              title: "HAI VAN PASS and HUE CITY EXPLORE 1 DAY TOUR (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 72.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hai-van-pass-and-hue-city-explore-1-day-tour-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Crowds and prices",
            icon: "users",
            content: "The tourist peak is February to April, with Vietnamese holiday crowds at the beach in June and July and around the 30 April and 1 May holidays. Hotel rates drop sharply from October to January, when the weather is the reason. Tet (late January or February) brings the domestic holiday and closures. The [getting around](/vietnam/da-nang/getting-around-da-nang) page has the transport for any month.",
            tourCard: {
              slug: "hue-imperial-city-royal-tomb-and-hai-van-pass-full-day-tour-da-nang",
              title: "Hue Imperial City, Royal Tomb and Hai Van Pass Full-Day Tour (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 70.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-city-royal-tomb-and-hai-van-pass-full-day-tour-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Booking sense",
            icon: "clock",
            content: "February to April for the classic trip, May to August for the beach with early starts, September to January only with a rain plan and no beach expectations. Tours run in all months; Cham Island boats and Ba Na cable car close only in storms. If a typhoon is forecast the operators reschedule and refund, and Da Nang airport is the one that closes, so keep a day of slack in October and November.",
            tourCard: {
              slug: "easy-rider-expedition-via-hai-van-pass-and-ho-chi-minh-trails-da-nang",
              title: "Easy Rider Expedition via Hai Van Pass and Ho Chi Minh Trails (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 77.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/easy-rider-expedition-via-hai-van-pass-and-ho-chi-minh-trails-da-nang/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What is the best month to visit Da Nang?", a: "February to April: dry, warm, calm sea and clear mountains. May to August is hotter and is the beach season." },
          { q: "When is the rainy season in Da Nang?", a: "September to January, with October and November the wettest months, typhoons and flooding possible." },
          { q: "Can you swim in Da Nang in December?", a: "Usually not. The sea is rough and often red-flagged from October to February; swimming season is March to August." },
          { q: "Is Ba Na Hills clear in winter?", a: "Often not: at 1,400 metres it sits in cloud much of October to January. February to August gives the best chance of a clear Golden Bridge." },
        ],
      };

    case "hai-van-pass-guide":
      return {
        title: "The Hai Van Pass: Driving It, Riding It Pillion, the Bunkers on the Summit, and Whether to Go One Way to Hue",
        seoTitle: "Hai Van Pass Guide 2026",
        description: "The cloud pass between Da Nang and Hue: its history, the 20 km of hairpins, the French and American bunkers, Lang Co below, the motorbike and car options, the one-way transfer trick, and the weather that makes or breaks it.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "mountain", label: "Height", value: "496 m at the summit gate" },
          { icon: "map", label: "Route", value: "Da Nang to Lang Co, about 21 km of pass road" },
          { icon: "clock", label: "Time", value: "2 hours over the pass with stops; Da Nang to Hue 4 to 5 hours by motorbike" },
          { icon: "bike", label: "Format", value: "Pillion with an Easy Rider, self-drive, or private car" },
          { icon: "ticket", label: "Price", value: "USD 45 to 80 pillion one-way to Hue; car USD 60 to 110" },
          { icon: "cloud", label: "Name", value: "Hai Van means sea cloud; often in mist" },
        ],
        sections: [

          {
            title: "What it is",
            icon: "mountain",
            content: "The Hai Van Pass is the spur of the Truong Son mountains that runs into the sea between Da Nang and Hue, the historic border between Champa and Dai Viet and the climate line between the tropical south and the cooler north. The old Highway 1 climbs it in 20 kilometres of hairpins to a 496-metre gate, with the bay of Da Nang on one side and the Lang Co lagoon on the other; since the 2005 tunnel took the trucks, the pass road is quiet, and a British motoring programme's visit in 2008 made it famous. It is the best drive in Vietnam by a distance.",
            tourCard: {
              slug: "da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator",
              title: "Da Nang or Hue: Hai Van Pass Scenic Train Ticket by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 31.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "The summit",
            icon: "landmark",
            content: "At the top stand the Hai Van Quan gate, built in 1826 by Emperor Minh Mang and restored in 2024, and the concrete bunkers the French built and the Americans reused, pocked with bullet holes, which you can climb for the view both ways. On a clear day you see Da Nang's whole bay to the south and the lagoon and the railway threading the cliffs to the north. Vendors sell coffee and coconuts. Cloud can close in within minutes; the name is the warning.",
            tourCard: {
              slug: "hai-van-pass-and-hue-city-explore-1-day-tour-da-nang",
              title: "HAI VAN PASS and HUE CITY EXPLORE 1 DAY TOUR (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 72.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hai-van-pass-and-hue-city-explore-1-day-tour-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Pillion, car or self-drive",
            icon: "bike",
            content: "The Easy Rider format, riding pillion behind a local driver on a motorbike, is the classic: the wind, the stops wherever you like, the Lang Co seafood lunch. A private car does the same road in comfort and is better in rain or for families. Self-drive rentals are everywhere in Hoi An and Da Nang, but a motorcycle licence and a 1968-convention international permit are legally required and travel insurance will not cover you without them; the police check at the pass. The pillion or car keeps it simple.",
            tourCard: {
              slug: "private-hue-trip-via-hai-van-pass",
              title: "Private Hue Trip via Hai Van Pass",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 86.00",
              duration: "12 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-hue-trip-via-hai-van-pass/img0/1600.webp",
            },
          },
          {
            title: "One way to Hue",
            icon: "map",
            content: "The pass is the road from Da Nang or Hoi An to Hue, and the best way to do it is one-way with luggage: your bags go ahead in a car (or on the support vehicle of an Easy Rider company), you ride the pass with stops at the summit, Lang Co beach and the Elephant Springs, and arrive in Hue by mid-afternoon. Round trips from Da Nang or Hoi An are fine but repeat the road. The [Da Nang day trips](/vietnam/da-nang/marble-mountains-guide) alternative is the Marble Mountains half day if the weather is bad.",
            tourCard: {
              slug: "private-hue-day-trip-with-imperial-via-hai-van-pass",
              title: "Private Hue Day Trip with Imperial Via Hai Van Pass",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 99.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-hue-day-trip-with-imperial-via-hai-van-pass/img0/1600.webp",
            },
          },
          {
            title: "Weather and practical",
            icon: "cloud",
            content: "February to August gives the clearest days; October to January the pass is often in cloud and rain, which is atmospheric on a good day and pointless on a bad one. Bring a jacket, it is 5 degrees cooler on top. Helmets are provided and compulsory; closed shoes and long trousers for pillion. The [best time to visit](/vietnam/da-nang/best-time-to-visit-da-nang) page has the months. The train from Da Nang to Hue runs the cliff line below the pass and is the alternative view for USD 5.",
            tourCard: {
              slug: "hue-imperial-city-royal-tomb-and-hai-van-pass-full-day-tour-da-nang",
              title: "Hue Imperial City, Royal Tomb and Hai Van Pass Full-Day Tour (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 70.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-city-royal-tomb-and-hai-van-pass-full-day-tour-da-nang/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can I drive the Hai Van Pass myself?", a: "Legally only with a motorcycle licence and a 1968-convention international permit; without them insurance is void and police check at the pass. Riding pillion with an Easy Rider driver or taking a private car avoids the issue." },
          { q: "How long does the Hai Van Pass take?", a: "About two hours over the pass with stops; Da Nang or Hoi An to Hue with the pass, Lang Co and lunch takes four to six hours." },
          { q: "Is the Hai Van Pass worth it?", a: "Yes, it is the best road in Vietnam: hairpins over the sea, bunkers on the summit and the lagoon beyond. Go one-way to Hue with your luggage sent ahead." },
          { q: "When is the Hai Van Pass clear?", a: "Most often from February to August. In October to January it is frequently in cloud and rain." },
        ],
      };

    case "da-nang-beaches-and-water-sports":
      return {
        title: "Da Nang's Beaches: My Khe, Non Nuoc, Son Tra's Coves, the Swimming Season, and Water Sports",
        seoTitle: "Da Nang Beaches & Water Sports 2026",
        description: "Which stretch of Da Nang's 30 km of sand to use, the flags and rip currents, the March to August swimming season, the quiet coves under Son Tra, and what the water-sports operators actually offer.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/son-tra-peninsula-sunrise-or-sunset-jeep-tour-in-da-nang/img0/1600.webp",
        fastFacts: [
          { icon: "sun", label: "Main beach", value: "My Khe, 10 km of sand along the city" },
          { icon: "droplet", label: "Swimming", value: "March to August; rough and flagged Oct to Feb" },
          { icon: "map", label: "Quiet", value: "Son Tra's coves: Bai But, Bai Rang, Tien Sa" },
          { icon: "users", label: "Lifeguards", value: "On My Khe in season, flags and zones" },
          { icon: "ship", label: "Sports", value: "Jet ski, parasailing, SUP, surfing lessons in the off-season swell" },
          { icon: "clock", label: "Best hours", value: "Before 9:00 and after 16:00 in summer" },
        ],
        sections: [

          {
            title: "The coast",
            icon: "sun",
            content: "Da Nang's beach runs 30 kilometres from the Son Tra peninsula south to the Marble Mountains and on to Hoi An, and My Khe is the city's stretch: wide, white, backed by a promenade and the resort strip, with lifeguards, showers and rows of umbrellas from the Pham Van Dong end southwards. Non Nuoc, below the Marble Mountains, is the resort beach. Between them the sand is continuous and mostly empty on a weekday morning. The water is clean; the sand gets hot by ten.",
            tourCard: {
              slug: "son-tra-peninsula-sunrise-or-sunset-jeep-tour-in-da-nang",
              title: "Son Tra Peninsula Sunrise or Sunset Jeep Tour in Da Nang",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 227.50",
              duration: "4.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/son-tra-peninsula-sunrise-or-sunset-jeep-tour-in-da-nang/img0/1600.webp",
            },
          },
          {
            title: "The season and the flags",
            icon: "droplet",
            content: "From March to August the sea is calm and warm and the beach is the reason to be in Da Nang. From October to February the north-east monsoon brings big swell, rips and red flags, and swimming is banned on the flagged days; the sand is still walkable and the surfers come. Swim between the flags and near the lifeguard towers on My Khe; the rips off the empty stretches have caught strong swimmers. Early morning and late afternoon are the Vietnamese beach hours, when the city comes down to exercise and swim.",
            tourCard: {
              slug: "sunrise-photo-tour-and-discover-da-nang-city-by-local-operator",
              title: "Sunrise Photo Tour and Discover Da Nang City by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 67.50",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sunrise-photo-tour-and-discover-da-nang-city-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Son Tra's coves",
            icon: "map",
            content: "The Son Tra peninsula north of the city is a forested nature reserve with the Lady Buddha at Linh Ung pagoda, the last red-shanked douc langurs, and small coves reached by the coast road: Bai But with its beach club, Bai Rang, and the Tien Sa area. They are quieter than My Khe, some with snorkelling on calm days, and a motorbike or taxi ride of 20 to 30 minutes. The road loops the peninsula with viewpoints over the whole bay; combine it with the pagoda for a half day.",
            tourCard: {
              slug: "3-day-wildlife-photography-experience-in-son-tra-in-da-nang",
              title: "3-Day Wildlife Photography Experience in Son Tra in Da Nang",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 376.00",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/3-day-wildlife-photography-experience-in-son-tra-in-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Water sports",
            icon: "ship",
            content: "My Khe's operators run jet skis, parasailing, banana boats and stand-up paddleboards from the central beach in season, priced per 15 or 30 minutes; agree the price and time before starting. Surfing is an off-season sport here, with lessons on the smaller days from October to March. Snorkelling and diving are done from Cham Island out of Hoi An, not from Da Nang's beaches. Sunset SUP sessions on the calm summer evenings are the pleasant one.",
            tourCard: {
              slug: "son-tra-peninsula-explorer-classic-us-army-jeep-adventure-in-da-nang",
              title: "Son Tra Peninsula Explorer: Classic US Army Jeep Adventure in Da Nang",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 153.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/son-tra-peninsula-explorer-classic-us-army-jeep-adventure-in-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "clock",
            content: "Sunbeds and umbrellas are rented by the day along the resort stretch; the public stretch north of it is free. Change and shower at the beach facilities on the promenade. In summer keep midday for the pool or the [Marble Mountains](/vietnam/da-nang/marble-mountains-guide) caves. The [best time to visit](/vietnam/da-nang/best-time-to-visit-da-nang) page covers the months, and Hoi An's An Bang beach is the calmer family option 25 km south.",
            tourCard: {
              slug: "son-tra-peninsula-sea-adventure-and-nature-tour-in-da-nang",
              title: "Son Tra Peninsula Sea Adventure and Nature Tour in Da Nang",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 199.50",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/son-tra-peninsula-sea-adventure-and-nature-tour-in-da-nang/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Which is the best beach in Da Nang?", a: "My Khe for facilities and lifeguards, Non Nuoc for the resorts, and the Son Tra coves for quiet. All are on the same 30 km strip." },
          { q: "When can you swim in Da Nang?", a: "March to August. From October to February the sea is rough with rips and red flags most days." },
          { q: "Are there lifeguards on My Khe beach?", a: "Yes, in season, with flagged swimming zones near the towers. Swim between the flags; rips off the empty stretches are dangerous." },
          { q: "What water sports are there in Da Nang?", a: "Jet ski, parasailing, banana boats and SUP on My Khe in summer; surfing lessons in the off-season swell; snorkelling from Cham Island out of Hoi An." },
        ],
      };

    case "hue-day-trip-from-da-nang":
      return {
        title: "Hue from Da Nang: The Imperial City, Which Tombs to Choose, Thien Mu, and Doing It in a Day over the Pass",
        seoTitle: "Hue Day Trip from Da Nang 2026",
        description: "How to see the Nguyen capital in a day from Da Nang or Hoi An: the citadel's layout and entry, the three tombs worth the drive and which one to pick, the pagoda on the river, the Hai Van route, food, and when a night in Hue is better.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-citadel-tombs-perfume-river-boat-tour-and-van-da-nang/img0/1600.webp",
        fastFacts: [
          { icon: "landmark", label: "Imperial City", value: "Nguyen capital 1802 to 1945, UNESCO 1993" },
          { icon: "map", label: "From Da Nang", value: "100 km, 2.5 hours via the Hai Van Pass, 2 by the tunnel" },
          { icon: "ticket", label: "Entry", value: "Citadel around 200,000 dong; each tomb 100,000 to 150,000" },
          { icon: "clock", label: "Day length", value: "10 to 12 hours round trip" },
          { icon: "utensils", label: "Eat", value: "Bun bo Hue, banh khoai, the imperial small dishes" },
          { icon: "calendar", label: "Weather", value: "Wetter and cooler than Da Nang; October to January is the rain" },
        ],
        sections: [

          {
            title: "Hue in a day",
            icon: "landmark",
            content: "Hue was the capital of the Nguyen emperors from 1802 until Bao Dai abdicated in 1945, and its Imperial City, a walled palace complex inside the citadel on the Perfume River modelled on Beijing's Forbidden City, was largely destroyed in the 1968 Tet Offensive and is being rebuilt hall by hall. A day trip from Da Nang or Hoi An is standard: two to three hours each way, and six hours in Hue for the citadel, one or two tombs, the pagoda and lunch. It is a long day and a rewarding one; a night in Hue is better if the itinerary allows.",
            tourCard: {
              slug: "hue-imperial-citadel-tombs-perfume-river-boat-tour-and-van-da-nang",
              title: "Hue Imperial Citadel, Tombs, Perfume River Boat Tour and Van (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 21.50",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-citadel-tombs-perfume-river-boat-tour-and-van-da-nang/img0/1600.webp",
            },
          },
          {
            title: "The citadel",
            icon: "map",
            content: "Enter by the Ngo Mon gate, cross to the Thai Hoa throne hall, then the ruined and restored courtyards behind: the Forbidden Purple City's foundations, the To Mieu temple with the nine dynastic urns, the restored Kien Trung palace (reopened 2024), and the Royal Theatre, where a short court-music performance runs a few times a day. Two hours with a guide, who is worth having here more than anywhere in Vietnam because so much is absent and needs explaining. Shoulders and knees covered inside the temples.",
            tourCard: {
              slug: "hue-imperial-city-royal-tombs-and-thien-mu-pagoda",
              title: "Hue Imperial City, Royal Tombs and Thien Mu Pagoda",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 73.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-city-royal-tombs-and-thien-mu-pagoda/img0/1600.webp",
            },
          },
          {
            title: "The tombs",
            icon: "landmark",
            content: "Seven Nguyen emperors built tombs along the river south of the city, each to his own taste, and a day allows two. Tu Duc's, the most beautiful, is a lakeside park of pavilions where the emperor wrote poetry; Khai Dinh's, up 127 steps, is a 1920s concrete-and-mosaic extravagance, small and startling; Minh Mang's is the most classically composed, symmetrical along a lake. Tu Duc and Khai Dinh are the usual pair and sit close together. Each has its own ticket; combined citadel-and-tombs tickets save a little.",
            tourCard: {
              slug: "hue-imperial-city-royal-tomb-and-hai-van-pass-full-day-tour-da-nang",
              title: "Hue Imperial City, Royal Tomb and Hai Van Pass Full-Day Tour (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 70.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-city-royal-tomb-and-hai-van-pass-full-day-tour-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Thien Mu and the river",
            icon: "ship",
            content: "Thien Mu pagoda, the seven-storey tower on the riverbank west of the city, is Hue's symbol and the home of the Austin car that carried Thich Quang Duc to his 1963 self-immolation in Saigon. Dragon-boat rides on the Perfume River from the city to the pagoda are the pleasant half hour between the citadel and the tombs; tours include them or a taxi. The [Hai Van Pass guide](/vietnam/da-nang/hai-van-pass-guide) covers the road there.",
            tourCard: {
              slug: "han-river-night-boat-trip-with-show-on-weekends-in-da-nang",
              title: "Han River Night Boat Trip with Show on Weekends in Da Nang",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 9.00",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/han-river-night-boat-trip-with-show-on-weekends-in-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "calendar",
            content: "Group day tours from Da Nang or Hoi An with lunch run USD 45 to 80 per person via the tunnel; private cars USD 90 to 150 for the day, more via the pass. Take the pass one way at least. Hue is 3 to 5 degrees cooler and much wetter than the coast from October to January, so pack a jacket and a rain layer. Bun bo Hue, the beef and lemongrass noodle soup, is the lunch; the imperial small dishes (banh beo, banh nam, banh loc) are the afternoon snack. The [best time to visit Da Nang](/vietnam/da-nang/best-time-to-visit-da-nang) page has the seasons.",
            tourCard: {
              slug: "da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator",
              title: "Da Nang or Hue: Hai Van Pass Scenic Train Ticket by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 31.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can you do Hue as a day trip from Da Nang?", a: "Yes: 2 to 2.5 hours each way and six hours in Hue for the citadel, two tombs, Thien Mu pagoda and lunch. It is a 10- to 12-hour day; a night in Hue is better if you have it." },
          { q: "Which Hue tombs are best?", a: "Tu Duc for the setting, Khai Dinh for the mosaics; they are close together and are the usual pair. Minh Mang for classical symmetry if you have time for a third." },
          { q: "How much is the Hue Imperial City ticket?", a: "Around 200,000 dong for the citadel; each tomb 100,000 to 150,000. Combined tickets save a little." },
          { q: "Should I go via the Hai Van Pass or the tunnel?", a: "The pass at least one way: it is the best road in Vietnam. The tunnel is 30 minutes faster and the choice in heavy rain." },
        ],
      };

    case "da-nang-2-day-itinerary":
      return {
        title: "Two Days in Da Nang: Marble Mountains, Son Tra and Lady Buddha, Ba Na Hills, the Beach, and the Dragon Bridge",
        seoTitle: "Da Nang 2-Day Itinerary 2026",
        description: "A realistic two-day plan for Da Nang: the sights in the order that beats the heat and the crowds, when to do Ba Na, the fire-breathing bridge, where to eat, and how Hoi An and Hue fit around it.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/marble-mountains-lady-buddha-and-am-phu-cave-tour-da-nang/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Day 1", value: "Marble Mountains early, Son Tra and Lady Buddha, beach, Dragon Bridge night" },
          { icon: "ticket", label: "Day 2", value: "Ba Na Hills from opening, or the Hai Van Pass" },
          { icon: "map", label: "Base", value: "My Khe beach strip or the Han river side" },
          { icon: "utensils", label: "Eat", value: "Mi quang, banh xeo, seafood on the beach road" },
          { icon: "calendar", label: "Dragon fire", value: "Saturday and Sunday nights, 21:00" },
          { icon: "sun", label: "Beach", value: "March to August" },
        ],
        sections: [

          {
            title: "Day 1: mountains, peninsula, beach",
            icon: "map",
            content: "Start at the Marble Mountains at 7:30, before the heat: the lift or the steps up Thuy Son, the Huyen Khong cave with its shaft of light, the pagodas and the view over the coast, ninety minutes. Then the Son Tra peninsula by taxi or motorbike: the 67-metre Lady Buddha at Linh Ung pagoda, the coast road viewpoints, and if you are lucky the red-shanked douc langurs in the trees. Lunch on the beach road, the afternoon on My Khe in season or at the pool, and the [Marble Mountains guide](/vietnam/da-nang/marble-mountains-guide) has the caves in detail.",
            tourCard: {
              slug: "marble-mountains-lady-buddha-and-am-phu-cave-tour-da-nang",
              title: "Marble Mountains, Lady Buddha and Am Phu Cave Tour (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 33.00",
              duration: "Flexible",
              image: "https://images.asiabylocals.com/asiabylocals/tours/marble-mountains-lady-buddha-and-am-phu-cave-tour-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Day 1 evening: the river",
            icon: "moon",
            content: "Da Nang's night is the Han river: the Dragon Bridge breathes fire and water at 21:00 on Saturday and Sunday nights (crowds line the east bank from 20:30), the Love Bridge and the carp statue beside it, the night market on the east bank, and the rooftop bars on the west side for the lit bridges. Seafood restaurants along the beach road and the Han Market's food stalls cover dinner; mi quang, the turmeric noodle of the province, is the local dish.",
            tourCard: {
              slug: "han-river-night-boat-trip-with-show-on-weekends-in-da-nang",
              title: "Han River Night Boat Trip with Show on Weekends in Da Nang",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 9.00",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/han-river-night-boat-trip-with-show-on-weekends-in-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Day 2: Ba Na Hills or the pass",
            icon: "ticket",
            content: "Ba Na Hills is a full day: leave at 7:00 to ride the cable car at opening, see the Golden Bridge before 9:00 when it is still walkable, then the French village, the gardens and the Fantasy Park, and come down after lunch when the crowds are thickest going up. The [Ba Na guide](/vietnam/da-nang/ba-na-hills-golden-bridge-guide) has tickets and timing. The alternative for people who dislike theme parks is the [Hai Van Pass](/vietnam/da-nang/hai-van-pass-guide) to Lang Co and back, or one-way to Hue.",
            tourCard: {
              slug: "tien-sa-port-marble-mountain-and-ba-na-hills-golden-bridge-da-nang",
              title: "Tien Sa Port: Marble Mountain and Ba Na Hills - Golden Bridge (Da Nang)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 99.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tien-sa-port-marble-mountain-and-ba-na-hills-golden-bridge-da-nang/img0/1600.webp",
            },
          },
          {
            title: "Fitting in Hoi An and Hue",
            icon: "calendar",
            content: "Hoi An is 30 km south and most people sleep there rather than in Da Nang; the two-day plan above works from either base, with a 45-minute transfer. Hue is a [day trip](/vietnam/da-nang/hue-day-trip-from-da-nang) or, better, the next stop over the pass. A third day goes to Cham Island in season or to a cooking class. The [getting around](/vietnam/da-nang/getting-around-da-nang) page covers taxis, Grab and the airport.",
            tourCard: {
              slug: "da-nang-beach-and-hue-heritage-3-day-all-inclusive-tour-by-local-operator",
              title: "Da Nang Beach and Hue Heritage: 3-Day All-Inclusive Tour by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 491.50",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-beach-and-hue-heritage-3-day-all-inclusive-tour-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "sun",
            content: "Da Nang is hot from May to August, so the order matters: outdoor sights before 10:00, water or indoors at midday, the beach and the river after 16:00. From October to January bring a rain layer and expect Ba Na in cloud. Grab is cheap and everywhere; a private car with driver for a day runs USD 50 to 90 and removes the waiting. The [best time to visit](/vietnam/da-nang/best-time-to-visit-da-nang) page decides the month.",
            tourCard: {
              slug: "marble-mountains-monkey-mountains-and-lady-buddha",
              title: "Marble Mountains, Monkey Mountains, and Lady Buddha",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 31.50",
              duration: "4.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/marble-mountains-monkey-mountains-and-lady-buddha/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is two days enough for Da Nang?", a: "Yes: one day for the Marble Mountains, Son Tra and the beach with the Dragon Bridge at night, one for Ba Na Hills or the Hai Van Pass. Hoi An and Hue are separate days." },
          { q: "When does the Dragon Bridge breathe fire?", a: "At 21:00 on Saturday and Sunday nights; stand on the east bank from 20:30. It sprays water after the fire, so the near end gets wet." },
          { q: "Should I stay in Da Nang or Hoi An?", a: "Hoi An for atmosphere and evenings, Da Nang for the beach and city convenience; they are 30 km apart and the itinerary works from either." },
          { q: "What is the best order for Da Nang sights?", a: "Marble Mountains first thing, Son Tra mid-morning, beach or pool in the afternoon, the river at night; Ba Na from cable-car opening on the second day." },
        ],
      };

    case "best-ba-na-hills-golden-bridge-tour-da-nang":
      return {
        title: "Which Is the Best Ba Na Hills and Golden Bridge Tour from Da Nang?",
        seoTitle: "Best Ba Na Hills Golden Bridge Tour Da Nang 2026",
        description: "A budget group tour, a small-group version, one that adds Marble Mountains, or a sunset-with-dinner option: an honest comparison of Ba Na Hills and Golden Bridge tours from Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ba-na-hills-and-golden-bridge-tour-and-options/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to see Ba Na Hills and the Golden Bridge is a standard full-day group tour, since it covers the cable car ride, the Golden Bridge's hands sculpture, and the French Village at the top without paying extra for a smaller group or added stops.",
            tourCard: { slug: "full-day-golden-bridge-and-ba-na-hills-group-tour", title: "Full Day Golden Bridge and Ba Na Hills Group Tour", description: "A standard full-day group tour covering the Golden Bridge and Ba Na Hills.", price: "From $19", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-golden-bridge-and-ba-na-hills-group-tour/img0/1600.webp" },
          },
          {
            title: "Cheapest: Tour and Options",
            content: "The lowest-priced version with flexible add-on options, good for travelers who want to keep the core visit cheap and only pay extra for specific extras they actually want.",
            tourCard: { slug: "ba-na-hills-and-golden-bridge-tour-and-options", title: "Ba Na Hills and Golden Bridge Tour and Options", description: "A budget tour of Ba Na Hills and the Golden Bridge with optional add-ons.", price: "From $16", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ba-na-hills-and-golden-bridge-tour-and-options/img0/1600.webp" },
          },
          {
            title: "If you want a smaller group",
            content: "This version caps the group size, worth it for travelers who find standard large-bus day tours crowded and want more room on the cable car and at the viewpoints.",
            tourCard: { slug: "bana-hills-and-golden-bridge-small-group-tour-in-da-nang", title: "Bana Hills and Golden Bridge Small Group Tour in Da Nang", description: "A small-group tour of Ba Na Hills and the Golden Bridge.", price: "From $26", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/bana-hills-and-golden-bridge-small-group-tour-in-da-nang/img0/1600.webp" },
          },
          {
            title: "If you want Marble Mountains added",
            content: "This version adds a stop at the Marble Mountains, worth it for travelers who want to combine Da Nang's two biggest landmark visits into one day rather than booking them separately.",
            tourCard: { slug: "ba-na-hills-golden-bridge-and-marble-mountains", title: "Ba Na Hills, Golden Bridge and Marble Mountains", description: "A tour combining Ba Na Hills, the Golden Bridge, and the Marble Mountains.", price: "From $36", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ba-na-hills-golden-bridge-and-marble-mountains/img0/1600.webp" },
          },
          {
            title: "If you want sunset timing with dinner",
            content: "This version times the visit for sunset and includes dinner at the top, worth it for travelers who want the Golden Bridge in golden-hour light rather than the midday crowds.",
            tourCard: { slug: "explore-ba-na-hill-golden-bridge-in-the-sunset-with-dinner-da-nang", title: "Explore Ba Na Hill, Golden Bridge in the Sunset with Dinner", description: "A sunset tour of Ba Na Hills and the Golden Bridge with dinner included.", price: "From $40", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/explore-ba-na-hill-golden-bridge-in-the-sunset-with-dinner-da-nang/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Go early or aim for the sunset slot to avoid the midday crowds at the Golden Bridge's hands sculpture, which gets very busy by late morning. The cable car ride itself is one of the world's longest and is worth the trip on its own, regardless of weather." },
        ],
        faqs: [
          { q: "What is the best Ba Na Hills and Golden Bridge tour from Da Nang?", a: "A standard full-day group tour suits most visitors; go small-group or add Marble Mountains depending on your priorities." },
          { q: "Is the Golden Bridge worth the trip from Da Nang?", a: "Yes, it's one of Vietnam's most photographed landmarks, and the cable car ride up is itself one of the longest in the world." },
          { q: "When is the best time to visit the Golden Bridge?", a: "Early morning or sunset, to avoid the midday crowds at the hands sculpture." },
        ],
      };

    case "best-food-tour-da-nang":
      return {
        title: "Which Is the Best Food Tour in Da Nang?",
        seoTitle: "Best Food Tour Da Nang 2026: Real Options",
        description: "A budget private motorbike tour, a nighttime 15+ tastings version, a standard walking tour, or a Michelin-selected option — which Da Nang food tour to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-motor-street-food-tour-with-a-local-guide-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best pick is the **private motorbike street food tour with a local guide** — it's an affordable way to reach multiple local eateries with the flexibility of a private rather than shared format.",
            tourCard: { slug: "private-motor-street-food-tour-with-a-local-guide-in-da-nang", title: "Private Motor Street Food Tour with a Local Guide in Da Nang", description: "A private motorbike street food tour in Da Nang with a local guide.", price: "From $24", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/private-motor-street-food-tour-with-a-local-guide-in-da-nang/img0/1600.webp" },
          },
          {
            title: "If you want more tastings at night",
            content: "This version runs after dark with 15 or more tastings, worth it for travelers who want a fuller food crawl and to see Da Nang's street food scene come alive in the evening.",
            tourCard: { slug: "da-nang-nights-food-tour-with-15-tastings-by-local-operator", title: "Da Nang Nights Food Tour with 15+ Tastings by Local Operator", description: "A nighttime Da Nang food tour with 15 or more tastings.", price: "From $59", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/private-motor-street-food-tour-with-a-local-guide-in-da-nang/img0/1600.webp" },
          },
          {
            title: "If you'd rather walk than ride",
            content: "A standard walking tour covers the same street food scene on foot rather than by motorbike, worth it for travelers who prefer a slower pace or aren't comfortable riding as a passenger.",
            tourCard: { slug: "da-nang-street-food-walking-tour-by-local-operator", title: "Da Nang Street Food Walking Tour by Local Operator", description: "A walking street food tour in Da Nang.", price: "From $62", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/private-motor-street-food-tour-with-a-local-guide-in-da-nang/img0/1600.webp" },
          },
          {
            title: "If Michelin-selected stops matter",
            content: "This version is built around stalls selected by the Michelin Guide, worth it for travelers who want some assurance of quality behind the stops rather than a purely word-of-mouth route.",
            tourCard: { slug: "michelin-selected-street-food-tour-with-local-guide-in-da-nang", title: "Michelin-Selected Street Food Tour with Local Guide in Da Nang", description: "A Michelin-selected street food tour in Da Nang with a local guide.", price: "From $62", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/private-motor-street-food-tour-with-a-local-guide-in-da-nang/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Come hungry and pace yourself across the stops, since most food tours involve multiple tastings that add up to a full meal. Mention any dietary restrictions when booking, since several operators can adapt or already run dedicated vegetarian versions." },
        ],
        faqs: [
          { q: "What is the best food tour in Da Nang?", a: "A private motorbike street food tour with a local guide suits most visitors, balancing affordability with flexibility." },
          { q: "Should I book a day or night food tour in Da Nang?", a: "Night tours tend to cover more tastings and a livelier street food scene, since Da Nang's stalls are busiest after dark." },
          { q: "Can I find a Michelin-selected food tour in Da Nang?", a: "Yes, a dedicated Michelin-selected street food tour exists for travelers who want curated, critically-reviewed stops." },
        ],
      };

    case "best-marble-mountains-tour-da-nang":
      return {
        title: "Which Is the Best Marble Mountains Tour in Da Nang?",
        seoTitle: "Best Marble Mountains Tour Da Nang 2026",
        description: "A standard Marble Mountain, Am Phu Cave and Monkey Mountain combo, a Lady Buddha version, a half-day option, or a Linh Ung Pagoda morning tour with lunch: an honest comparison of Marble Mountains tours.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201385/asiabylocals/tours/marble-mountain-am-phu-cave-monkey-mountain-in-da-nang/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Marble Mountains tour combines the marble peaks with Am Phu Cave and Monkey Mountain, since this version covers the area's three main sights, the cave temples, the mountain peaks, and the nearby wildlife mountain, in one affordable outing.",
            tourCard: { slug: "marble-mountain-am-phu-cave-monkey-mountain-in-da-nang", title: "Marble Mountain, Am Phu Cave, Monkey Mountain in Da Nang", description: "A tour combining Marble Mountain, Am Phu Cave, and Monkey Mountain.", price: "From $26", duration: "5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201385/asiabylocals/tours/marble-mountain-am-phu-cave-monkey-mountain-in-da-nang/img0.jpg" },
          },
          {
            title: "If you want the Lady Buddha statue added",
            content: "This version adds the giant Lady Buddha statue at Son Tra alongside the Marble Mountains and Am Phu Cave, worth it for travelers who want one of Da Nang's most recognizable landmarks included.",
            tourCard: { slug: "lady-buddha-marble-mountains-and-am-phu-cave-in-da-nang", title: "Lady Buddha, Marble Mountains and Am Phu Cave", description: "A tour combining the Lady Buddha statue with the Marble Mountains and Am Phu Cave.", price: "From $30", duration: "11.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201398/asiabylocals/tours/lady-buddha-marble-mountains-and-am-phu-cave-in-da-nang/img0.jpg" },
          },
          {
            title: "If you want a shorter half-day version",
            content: "This version trims the day to just Marble Mountain and Monkey Mountain, worth it for travelers who want the essentials covered in a half day rather than a longer multi-stop itinerary.",
            tourCard: { slug: "marble-mountain-and-monkey-mountain-halfday-tour", title: "Marble Mountain and Monkey Mountain Halfday Tour", description: "A half-day tour covering Marble Mountain and Monkey Mountain.", price: "From $35", duration: "4.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/marble-mountain-and-monkey-mountain-halfday-tour/img0/1600.webp" },
          },
          {
            title: "If you want Linh Ung Pagoda with lunch",
            content: "This version pairs the Marble Mountains with Linh Ung Pagoda in the morning and includes lunch, worth it for travelers who want a quieter morning schedule with a meal built in.",
            tourCard: { slug: "linh-ung-pagoda-marble-mountains-morning-tour", title: "Linh Ung Pagoda & Marble Mountains Morning Tour with Lunch", description: "A morning tour combining Linh Ung Pagoda and the Marble Mountains with lunch.", price: "From $45", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/danang-linh-ung-marble-mountains-morning/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Wear comfortable shoes, the Marble Mountains involve real stairs and uneven cave paths. Go in the morning to beat both the heat and the midday tour-bus crowds at the main viewpoints." },
        ],
        faqs: [
          { q: "What is the best Marble Mountains tour in Da Nang?", a: "A combo with Am Phu Cave and Monkey Mountain suits most visitors; add Lady Buddha for a landmark stop, or go half-day for a shorter trip." },
          { q: "How much walking is involved at the Marble Mountains?", a: "A fair amount; expect real stairs and uneven cave paths, so comfortable shoes matter." },
          { q: "What is Am Phu Cave?", a: "A cave within the Marble Mountains complex themed around Buddhist concepts of heaven and hell, a notable stop alongside the mountain viewpoints." },
        ],
      };

    case "best-hue-imperial-city-tour-da-nang":
      return {
        title: "Which Is the Best Hue Imperial City Tour from Da Nang?",
        seoTitle: "Best Hue Imperial City Tour Da Nang 2026",
        description: "A budget Citadel, tombs, and Perfume River boat combo, a heritage train version, a group tour, or a day trip adding royal tombs and Thien Mu Pagoda: an honest comparison of Hue Imperial City tours from Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-citadel-tombs-perfume-river-boat-tour-and-van-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Hue Imperial City tour combines the Citadel, royal tombs, and a Perfume River boat ride, since it covers the former imperial capital's main sights at the lowest price among the real options.",
            tourCard: { slug: "hue-imperial-citadel-tombs-perfume-river-boat-tour-and-van-da-nang", title: "Hue Imperial Citadel, Tombs, Perfume River Boat Tour and Van", description: "A tour combining Hue's Imperial Citadel, royal tombs, and a Perfume River boat ride.", price: "From $21", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-citadel-tombs-perfume-river-boat-tour-and-van-da-nang/img0/1600.webp" },
          },
          {
            title: "If you want the scenic train journey",
            content: "This version is a heritage train journey paired with a cultural experience in Hue, worth it for travelers who want the classic rail approach to the old imperial capital.",
            tourCard: { slug: "hue-heritage-train-journey-and-cultural-experience", title: "Hue Heritage Train Journey and Cultural Experience", description: "A heritage train journey to Hue with a cultural experience.", price: "From $30", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/hue-heritage-train-journey-and-cultural-experience/img0/1600.webp" },
          },
          {
            title: "If you want a shared group day",
            content: "This version is a standard group tour of the Imperial City, worth it for travelers who want an affordable shared experience rather than a private booking.",
            tourCard: { slug: "hue-imperial-city-by-group-tour", title: "Hue Imperial City by Group Tour", description: "A group tour of Hue's Imperial City.", price: "From $72", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-city-by-group-tour/img0/1600.webp" },
          },
          {
            title: "If you want more temples and tombs",
            content: "This version adds the royal tombs and Thien Mu Pagoda, Hue's most iconic pagoda, worth it for travelers who want a fuller sweep of the former capital's religious and royal sites.",
            tourCard: { slug: "hue-imperial-city-royal-tombs-and-thien-mu-pagoda", title: "Hue Imperial City, Royal Tombs and Thien Mu Pagoda", description: "A tour covering Hue's Imperial City, royal tombs, and Thien Mu Pagoda.", price: "From $73", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-city-royal-tombs-and-thien-mu-pagoda/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Hue was Vietnam's imperial capital from 1802 to 1945 under the Nguyen Dynasty, and the Citadel and Imperial City are UNESCO World Heritage listed, so budget real time there rather than treating it as a quick photo stop. Hue sits roughly 2-3 hours from Da Nang, often via the scenic Hai Van Pass, so most day trips run long given the travel time each way." },
        ],
        faqs: [
          { q: "What is the best Hue Imperial City tour from Da Nang?", a: "A combo covering the Citadel, tombs, and a Perfume River boat ride suits most visitors at the lowest price; go for the heritage train for a scenic approach, or add royal tombs and Thien Mu Pagoda for a fuller day." },
          { q: "Why is Hue historically significant?", a: "It was Vietnam's imperial capital from 1802 to 1945 under the Nguyen Dynasty, and its Citadel and Imperial City are UNESCO World Heritage listed." },
          { q: "How far is Hue from Da Nang?", a: "Roughly 2-3 hours, often via the scenic Hai Van Pass, making most day trips a genuinely long day given the travel time each way." },
        ],
      };

    case "best-hai-van-pass-tour-da-nang":
      return {
        title: "Which Is the Best Hai Van Pass Tour from Da Nang?",
        seoTitle: "Best Hai Van Pass Tour Da Nang 2026",
        description: "A cheap private transfer, a scenic train ticket, a Hue Imperial City combo, or an Easy Rider motorbike tour: an honest comparison of Hai Van Pass tours from Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hue-hoi-an-and-da-nang-via-hai-van-pass/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to cross Hai Van Pass is a private transfer between Hue, Hoi An, and Da Nang, since it covers the famously scenic coastal mountain road as practical transport between cities rather than a separate activity.",
            tourCard: { slug: "hue-hoi-an-and-da-nang-via-hai-van-pass", title: "Hue ↔ Hoi An and Da Nang via Hai Van Pass", description: "A private transfer between Hue, Hoi An, and Da Nang via Hai Van Pass.", price: "From $18", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/hue-hoi-an-and-da-nang-via-hai-van-pass/img0/1600.webp" },
          },
          {
            title: "If you want the scenic train instead",
            content: "This version is a heritage train ticket over Hai Van Pass, worth it for travelers who want the views from a classic rail journey rather than a road transfer.",
            tourCard: { slug: "da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator", title: "Da Nang or Hue: Hai Van Pass Scenic Train Ticket", description: "A scenic train ticket over Hai Van Pass between Da Nang and Hue.", price: "From $31", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want the Hue Imperial City included",
            content: "This version pairs the pass crossing with a tour of Hue's Imperial City, worth it for travelers who want the historic former capital included alongside the scenic drive.",
            tourCard: { slug: "hue-imperial-city-tour-via-hai-van-pass", title: "Hue Imperial City Tour via Hai Van Pass", description: "A tour of Hue's Imperial City combined with the Hai Van Pass crossing.", price: "From $46", duration: "8 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201369/asiabylocals/tours/hue-imperial-city-tour-via-hai-van-pass/img0.jpg" },
          },
          {
            title: "If you want it by motorbike",
            content: "This Easy Rider motorbike tour crosses the pass between Hue, Hoi An, and Da Nang, worth it for travelers who want the open-air, stop-anywhere experience rather than riding in a car or train.",
            tourCard: { slug: "easy-rider-motorbike-tour-via-hai-van-pass-hoi-an-da-nang-hue-by-local-operator", title: "Easy Rider Motorbike Tour via Hai Van Pass: Hoi An/Da Nang/Hue", description: "An Easy Rider motorbike tour crossing Hai Van Pass.", price: "From $72", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/easy-rider-motorbike-tour-via-hai-van-pass-hoi-an-da-nang-hue-by-local-operator/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Hai Van Pass is genuinely scenic, with viewpoints over the coastline on clear days, so plan the crossing for daylight hours regardless of which option you choose. If you're also visiting Hue, treating the pass as a scenic leg of that transfer rather than a standalone day trip makes the most efficient use of the drive." },
        ],
        faqs: [
          { q: "What is the best Hai Van Pass tour from Da Nang?", a: "A private transfer between cities suits most travelers; go by train for the classic rail views, or by motorbike for an open-air Easy Rider experience." },
          { q: "Is Hai Van Pass worth crossing for the scenery alone?", a: "Yes, it's genuinely scenic with coastal viewpoints, though most travelers combine it with transport between Hue, Hoi An, and Da Nang rather than visiting it as a standalone trip." },
          { q: "Can I cross Hai Van Pass by train?", a: "Yes, a heritage train route runs over the pass between Da Nang and Hue." },
        ],
      };

    case "is-son-tra-wildlife-tour-worth-it-da-nang":
      return {
        title: "Is the Son Tra Wildlife Experience Worth It in Da Nang?",
        description: "An honest look at Son Tra Peninsula's wildlife-focused tour, home to the endangered red-shanked douc langur.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/son-tra-wildlife-experience-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Son Tra Peninsula is home to the endangered red-shanked douc langur, found almost nowhere else — this wildlife-focused tour goes beyond the standard Lady Buddha photo stop most Son Tra visits are limited to.",
            tourCard: { slug: "son-tra-wildlife-experience-in-da-nang", title: "Son Tra Wildlife Experience in Da Nang", description: "A wildlife-focused experience on Son Tra Peninsula.", price: "From $90", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/son-tra-wildlife-experience-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Early morning is the best time for wildlife sightings, when the langurs are most active before the day heats up.",
          },
        ],
        faqs: [
          { q: "What is the red-shanked douc langur?", a: "An endangered primate species found on Son Tra Peninsula, rare almost everywhere else." },
          { q: "Is the Son Tra wildlife tour worth it?", a: "Yes, for travelers who want more than the standard Lady Buddha photo stop." },
        ],
      };

    case "is-vietnamese-cooking-class-worth-it-da-nang":
      return {
        title: "Is a Vietnamese Cooking Class Worth It in Da Nang?",
        description: "An honest look at Da Nang's hands-on Vietnamese cooking class, including transportation.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201381/asiabylocals/tours/vietnamese-cooking-class-with-transportation-in-da-nang/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This hands-on cooking class teaches classic Vietnamese dishes with transportation included, a good lower-key cultural activity to pair with a day of beach or mountain sightseeing.",
            tourCard: { slug: "vietnamese-cooking-class-with-transportation-in-da-nang", title: "Vietnamese Cooking Class with Transportation in Da Nang", description: "A hands-on Vietnamese cooking class with transportation included.", price: "From $60", duration: "3 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201381/asiabylocals/tours/vietnamese-cooking-class-with-transportation-in-da-nang/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Market visits are often included before the cooking session — ask your operator if a market stop is part of the format you book.",
          },
        ],
        faqs: [
          { q: "Is a Vietnamese cooking class worth it in Da Nang?", a: "Yes, as a relaxed cultural activity to pair with beach or mountain sightseeing days." },
        ],
      };

    case "is-herbal-head-spa-worth-it-da-nang":
      return {
        title: "Is the Herbal Head Spa Worth It in Da Nang?",
        description: "An honest look at Da Nang's herbal head spa near Dragon Bridge, a short relaxation stop distinct from the city's beach and mountain day trips.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/90-minute-herbal-head-spa-near-dragon-bridge-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This 90-minute herbal head spa near Dragon Bridge is a quick, affordable way to recover after a Ba Na Hills day or a beach day in the sun, rather than a destination activity on its own.",
            tourCard: { slug: "90-minute-herbal-head-spa-near-dragon-bridge-in-da-nang", title: "90-Minute Herbal Head Spa Near Dragon Bridge in Da Nang", description: "A 90-minute herbal head spa treatment near Dragon Bridge.", price: "From $36", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/90-minute-herbal-head-spa-near-dragon-bridge-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book this for the evening after a full day of sightseeing rather than at the start of your trip, when it's most useful.",
          },
        ],
        faqs: [
          { q: "Is the herbal head spa worth it in Da Nang?", a: "Yes, as an affordable recovery activity after a full day of sightseeing or beach time." },
        ],
      };

    case "is-street-food-scooter-tour-worth-it-da-nang":
      return {
        title: "Is the Street Food and Craft Beer Scooter Tour Worth It in Da Nang?",
        description: "An honest look at Da Nang's street food and craft beer tour by scooter with a local lady rider, a flavor-first evening activity distinct from the city's sightseeing day trips.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/12-street-foods-and-6-craft-beers-by-scooter-with-a-lady-rider-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding behind a local guide on a scooter between street food stalls and craft beer stops packs several tastes and local-life moments into three hours — a genuinely different format from the city's usual guided walking or bus-based sightseeing.",
            tourCard: { slug: "12-street-foods-and-6-craft-beers-by-scooter-with-a-lady-rider-in-da-nang", title: "12 Street Foods and 6 Craft Beers by Scooter with a Lady Rider in Da Nang", description: "A scooter tour of street food stalls and craft beer stops with a local guide.", price: "From $34", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/12-street-foods-and-6-craft-beers-by-scooter-with-a-lady-rider-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come hungry but not full — the format is many small tastes across several stops rather than one sit-down meal.",
          },
        ],
        faqs: [
          { q: "Is the street food scooter tour worth it in Da Nang?", a: "Yes, for a flavor-first, local-life way to see the city by night, genuinely different from standard walking or bus tours." },
        ],
      };

    case "is-ba-na-hills-tour-worth-it-da-nang":
      return {
        title: "Is the Ba Na Hills Tour Worth It from Da Nang?",
        description: "An honest look at the Ba Na Hills tour with cable car, a hilltop theme park famous for the Golden Bridge's giant stone hand sculptures.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ba-na-hills-tour-with-cable-car/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ba Na Hills is a hilltop theme park reached by one of the world's longest cable car rides, home to the famous Golden Bridge with its giant hand sculptures, a genuinely different, more theme-park-like day than Da Nang's beaches and bridges.",
            tourCard: { slug: "ba-na-hills-tour-with-cable-car", title: "Ba Na Hills Tour with Cable Car", description: "A tour to Ba Na Hills with cable car access.", price: "From $63", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ba-na-hills-tour-with-cable-car/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This gets genuinely crowded, especially on weekends — go on a weekday and arrive early for the best shot at the Golden Bridge without a packed crowd.",
          },
        ],
        faqs: [
          { q: "Is Ba Na Hills worth visiting from Da Nang?", a: "Yes, for the famous Golden Bridge and a genuinely different theme-park-style day, though it gets crowded — go early on a weekday." },
        ],
      };

    case "is-marble-mountains-tour-worth-it-da-nang":
      return {
        title: "Is the Marble Mountains Tour Worth It in Da Nang?",
        description: "An honest look at the Marble Mountains, Am Phu Cave, and Monkey Mountain sunset trip, a cluster of limestone peaks with Buddhist shrines and cave temples.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/am-phu-cave-marble-mountains-and-monkey-mountain-sunset-trip-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Marble Mountains are a cluster of five limestone peaks with cave temples and Buddhist shrines carved into the rock, a genuinely different kind of sight from Da Nang's beaches, and this tour pairs them with a sunset stop at Monkey Mountain.",
            tourCard: { slug: "am-phu-cave-marble-mountains-and-monkey-mountain-sunset-trip-da-nang", title: "Am Phu Cave, Marble Mountains & Monkey Mountain Sunset", description: "A tour of the Marble Mountains, Am Phu Cave, and a Monkey Mountain sunset.", price: "From $36", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/am-phu-cave-marble-mountains-and-monkey-mountain-sunset-trip-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "There are genuine stairs and climbing involved to reach the cave temples — wear real shoes, not sandals.",
          },
        ],
        faqs: [
          { q: "Are the Marble Mountains worth visiting in Da Nang?", a: "Yes, for cave temples and Buddhist shrines carved into limestone peaks, a genuinely different sight from the city's beaches." },
        ],
      };

    case "is-mang-den-highland-tour-worth-it-da-nang":
      return {
        title: "Is the Mang Den Highland Tour Worth It from Da Nang?",
        description: "An honest look at the 2-day Mang Den highland tour, a cool-climate mountain retreat genuinely different from Da Nang's coastal heat.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-private-mang-den-highland-tour-by-car-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mang Den is a cool-climate highland retreat, sometimes called a 'mini Da Lat', offering genuinely different pine forest scenery and cooler air than Da Nang's coastal heat, worth the 2-day commitment for travelers wanting a real change of pace.",
            tourCard: { slug: "2-day-private-mang-den-highland-tour-by-car-in-da-nang", title: "2-Day Private Mang Den Highland Tour by Car", description: "A 2-day private tour to the Mang Den highlands.", price: "From $447", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-private-mang-den-highland-tour-by-car-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack a light jacket — the highland altitude makes Mang Den noticeably cooler than coastal Da Nang, especially in the evenings." ,
          },
        ],
        faqs: [
          { q: "Is Mang Den worth visiting from Da Nang?", a: "Yes, for genuinely cooler highland air and pine forest scenery, a real change of pace from the coastal heat, though it's a 2-day commitment." },
        ],
      };

    case "is-charming-da-nang-show-worth-it":
      return {
        title: "Is the Charming Da Nang Show Worth It?",
        description: "An honest look at the Charming Da Nang show, a cultural and historical performance blending traditional Vietnamese art forms with modern staging.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/charming-da-nang-show-ticket/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This show blends traditional Vietnamese art forms with modern staging to tell Da Nang's cultural and historical story, a good indoor evening activity distinct from the city's usual beach and bridge sightseeing.",
            tourCard: { slug: "charming-da-nang-show-ticket", title: "Charming Da Nang Show Ticket", description: "A ticket to the Charming Da Nang cultural performance.", price: "From $31", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/charming-da-nang-show-ticket/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good rainy-day or evening activity to pair with a day otherwise spent at the beach or sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the Charming Da Nang show worth it?", a: "Yes, as a good indoor evening activity blending traditional Vietnamese art with modern staging, distinct from beach and bridge sightseeing." },
        ],
      };

    case "is-surf-retreat-worth-it-da-nang":
      return {
        title: "Is the Da Nang Surf Retreat Worth It?",
        description: "An honest look at the 10-day surf retreat with 1-on-1 coaching, a serious commitment distinct from a casual single surf lesson.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/10-day-surf-retreat-with-1-on-1-coaching-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This 10-day program with 1-on-1 coaching is a genuine skill-building commitment, aimed at travelers who want to actually improve as surfers over an extended stay rather than try the sport once on a casual single lesson.",
            tourCard: { slug: "10-day-surf-retreat-with-1-on-1-coaching-in-da-nang", title: "10-Day Surf Retreat with 1-on-1 Coaching in Da Nang", description: "A 10-day surf retreat with personalized coaching.", price: "From $520", duration: "10 days", image: "https://images.asiabylocals.com/asiabylocals/tours/10-day-surf-retreat-with-1-on-1-coaching-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a real time and money commitment aimed at skill progression — a single casual lesson is the better fit if you just want to try surfing once." ,
          },
        ],
        faqs: [
          { q: "Is the surf retreat worth it in Da Nang?", a: "Yes, but only for travelers wanting genuine skill progression over an extended stay, not a casual first-time try." },
        ],
      };

    case "is-hue-day-trip-worth-it-da-nang":
      return {
        title: "Is a Hue Day Trip Worth It from Da Nang?",
        description: "An honest look at the day trip to Hue's Imperial City, royal tombs, and Thien Mu Pagoda from Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-city-royal-tombs-and-thien-mu-pagoda/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hue's Imperial City, royal tombs, and Thien Mu Pagoda pack in a different kind of sightseeing than Da Nang's beaches and mountains, and at 8 hours the day trip is a reasonable way to see Vietnam's former imperial capital without needing to overnight there.",
            tourCard: { slug: "hue-imperial-city-royal-tombs-and-thien-mu-pagoda", title: "Hue Imperial City, Royal Tombs & Thien Mu Pagoda", description: "A day trip from Da Nang to Hue's Imperial City, royal tombs, and Thien Mu Pagoda.", price: "From $73", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hue-imperial-city-royal-tombs-and-thien-mu-pagoda/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "It's a long day with a lot of driving each way, so this suits travelers who want to see Hue's history without committing an extra overnight stay.",
          },
        ],
        faqs: [
          { q: "Is a Hue day trip worth it from Da Nang?", a: "Yes, it covers Hue's Imperial City, royal tombs, and Thien Mu Pagoda in a single long day without needing to overnight there." },
        ],
      };

    case "is-hai-van-pass-train-worth-it-da-nang":
      return {
        title: "Is the Hai Van Pass Scenic Train Worth It from Da Nang?",
        description: "An honest look at the scenic train ride over the Hai Van Pass between Da Nang and Hue, a relaxed alternative to the motorbike version.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The train over the Hai Van Pass gives you the same dramatic coastal mountain views as the famous motorbike crossing, but without driving yourself or riding pillion — a relaxed option for travelers who'd rather sit back and watch the coastline go by.",
            tourCard: { slug: "da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator", title: "Da Nang/Hue Hai Van Pass Scenic Train Ticket", description: "A scenic train ride over the Hai Van Pass between Da Nang and Hue.", price: "From $31", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-or-hue-hai-van-pass-scenic-train-ticket-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book a window seat on the mountain side for the best views, and check the schedule in advance since departures are limited.",
          },
        ],
        faqs: [
          { q: "Is the Hai Van Pass train worth it from Da Nang?", a: "Yes, it delivers the same dramatic coastal views as the motorbike crossing without any of the driving." },
        ],
      };

    case "is-pottery-workshop-worth-it-da-nang":
      return {
        title: "Is the Pottery Workshop & Craft Village Tour Worth It in Da Nang?",
        description: "An honest look at the pottery workshop paired with a craft village visit near Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/pottery-workshop-with-craft-village-tour-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing a hands-on pottery lesson with a visit to a working craft village gives this a bit more depth than a typical souvenir-shop stop, and at 3 hours and a modest price it's an easy add-on to a beach or city day in Da Nang.",
            tourCard: { slug: "pottery-workshop-with-craft-village-tour-in-da-nang", title: "Pottery Workshop with Craft Village Tour", description: "A hands-on pottery workshop paired with a craft village visit near Da Nang.", price: "From $31", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/pottery-workshop-with-craft-village-tour-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting a little messy, since you'll be working with wet clay for part of the session.",
          },
        ],
        faqs: [
          { q: "Is the pottery workshop worth it in Da Nang?", a: "Yes, visiting a real working craft village alongside the hands-on lesson gives it more depth than a typical souvenir stop." },
        ],
      };

    case "is-surfing-lesson-worth-it-da-nang":
      return {
        title: "Is a Private Surfing Lesson Worth It in Da Nang?",
        description: "An honest look at taking a single private surfing lesson at My Khe Beach in Da Nang, distinct from the multi-day surf retreat.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-surfing-lesson-with-instructor-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A single 1.5-hour private lesson at My Khe Beach is the right call if you just want to try surfing once rather than commit to the multi-day surf retreat — one-on-one coaching means faster progress standing up than a group class.",
            tourCard: { slug: "private-surfing-lesson-with-instructor-in-da-nang", title: "Private Surfing Lesson with Instructor", description: "A private one-on-one surfing lesson at My Khe Beach in Da Nang.", price: "From $120", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-surfing-lesson-with-instructor-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "My Khe Beach's waves are generally gentle and beginner-friendly, so this works well even with zero prior surfing experience.",
          },
        ],
        faqs: [
          { q: "Is a private surfing lesson worth it in Da Nang?", a: "Yes, for a first-time try, one-on-one coaching gets you standing up faster than a group lesson, without the commitment of the multi-day retreat." },
        ],
      };

    case "is-woodblock-printing-workshop-worth-it-da-nang":
      return {
        title: "Is the Woodblock Printing Workshop and Craft Village Visit Worth It in Da Nang?",
        description: "An honest look at the woodblock printing workshop and craft village visit in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/woodblock-printing-workshop-and-craft-village-visit-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Woodblock printing is a genuine traditional Vietnamese craft, and pairing a hands-on session with a visit to an actual craft village gives real context for where the technique is still practiced today, distinct from a generic souvenir-shop stop.",
            tourCard: { slug: "woodblock-printing-workshop-and-craft-village-visit-in-da-nang", title: "Woodblock Printing Workshop and Craft Village Visit in Da Nang", description: "A hands-on woodblock printing workshop with a craft village visit.", price: "From $22", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/woodblock-printing-workshop-and-craft-village-visit-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "You take home the print you make — a genuinely handmade souvenir rather than a factory-made one.",
          },
        ],
        faqs: [
          { q: "Is the woodblock printing workshop worth it in Da Nang?", a: "Yes, for a genuine traditional craft with real village context, distinct from a generic souvenir-shop stop." },
        ],
      };

    case "is-mi-quang-noodle-show-worth-it-da-nang":
      return {
        title: "Is the Mi Quang Noodle Show and Cultural Experience Worth It in Da Nang?",
        description: "An honest look at the Mi Quang noodle show and cultural experience in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mi-quang-noodle-show-and-cultural-experience-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mi Quang is a genuinely regional Quang Nam specialty noodle dish, and this show-style format combines watching the dish prepared with a cultural presentation, a more theatrical angle than a standard cooking class or street food stop.",
            tourCard: { slug: "mi-quang-noodle-show-and-cultural-experience-in-da-nang", title: "Mi Quang Noodle Show and Cultural Experience in Da Nang", description: "A show-style presentation of Mi Quang noodles paired with cultural elements.", price: "From $25", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/mi-quang-noodle-show-and-cultural-experience-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good short, low-commitment add-on if you want a taste of regional cuisine without a full cooking class.",
          },
        ],
        faqs: [
          { q: "Is the Mi Quang noodle show worth it in Da Nang?", a: "Yes, for a genuine regional specialty presented in a more theatrical, cultural format than a standard street food stop." },
        ],
      };

    case "is-do-paper-workshop-worth-it-da-nang":
      return {
        title: "Is the Dó Paper Making Workshop Worth It in Da Nang?",
        description: "An honest look at the Dó paper and Dó paper notebook making workshop in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/workshop-on-making-d-paper-and-d-paper-notebooks-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Dó paper, made from the bark of the dó tree, is a genuine centuries-old Vietnamese papermaking tradition historically used for royal documents and folk art, and making your own notebook from it gives real hands-on context for a craft that's otherwise easy to overlook.",
            tourCard: { slug: "workshop-on-making-d-paper-and-d-paper-notebooks-in-da-nang", title: "Workshop on making Dó paper and Dó paper notebooks in Da Nang", description: "A hands-on Dó paper and notebook making workshop.", price: "From $31", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/workshop-on-making-d-paper-and-d-paper-notebooks-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "You take home the notebook you make — a genuinely unique, historically rooted souvenir unlike a typical gift-shop item.",
          },
        ],
        faqs: [
          { q: "Is the Dó paper making workshop worth it in Da Nang?", a: "Yes, for a genuine centuries-old craft tradition and a historically rooted souvenir you make yourself." },
        ],
      };

    case "is-nui-than-tai-hot-springs-worth-it-da-nang":
      return {
        title: "Is Nui Than Tai Hot Springs Park Worth It in Da Nang?",
        description: "An honest look at Nui Than Tai Hot Springs Park near Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/nui-than-tai-hot-springs-park-entry-ticket-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nui Than Tai offers genuine natural mineral hot spring pools plus a water park section, giving a relaxing, resort-like day distinct from Da Nang's beach-and-mountain sightseeing circuit, with options for both soaking and more active play.",
            tourCard: { slug: "nui-than-tai-hot-springs-park-entry-ticket-in-da-nang", title: "Nui Than Tai Hot Springs Park Entry Ticket in Da Nang", description: "Entry ticket to Nui Than Tai Hot Springs Park.", price: "From $36", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/nui-than-tai-hot-springs-park-entry-ticket-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit and towel — this is a genuine soak-and-play day, not a quick sightseeing stop.",
          },
        ],
        faqs: [
          { q: "Is Nui Than Tai Hot Springs Park worth it in Da Nang?", a: "Yes, for a relaxing, resort-like day combining natural mineral pools with a water park, distinct from the city's sightseeing circuit." },
        ],
      };

    case "is-perfume-making-workshop-worth-it-da-nang":
      return {
        title: "Is the Perfume Making Workshop Worth It in Da Nang?",
        description: "An honest look at the perfume making workshop with a local instructor in Da Nang.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201283/asiabylocals/tours/perfume-making-workshop-with-local-instructor-in-da-nang/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A relaxed, personal craft activity where you blend and bottle your own custom fragrance under a local instructor's guidance, worth it as a short, low-key stop between beach and mountain sightseeing rather than a major cultural experience.",
            tourCard: { slug: "perfume-making-workshop-with-local-instructor-in-da-nang", title: "Perfume Making Workshop with Local Instructor in Da Nang", description: "A hands-on custom perfume making workshop with a local instructor.", price: "From $29", duration: "1.5 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201283/asiabylocals/tours/perfume-making-workshop-with-local-instructor-in-da-nang/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Check airline liquid restrictions before flying home with your finished bottle.",
          },
        ],
        faqs: [
          { q: "Is the perfume making workshop worth it in Da Nang?", a: "Yes, as a relaxed, personal craft activity that's a nice low-key break from the city's beach and mountain sightseeing." },
        ],
      };

    case "is-night-squid-fishing-worth-it-da-nang":
      return {
        title: "Is the Danang Night Squid Fishing Experience Worth It?",
        description: "An honest look at the Danang night squid fishing experience.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/danang-night-squid-fishing-experience-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Squid fishing at night, with the lights drawing them to the boat, is a genuinely different evening activity from Da Nang's usual sunset cruises or city tours, worth it for travelers who want a hands-on local fishing experience rather than just watching from a cruise deck.",
            tourCard: { slug: "danang-night-squid-fishing-experience-da-nang", title: "Danang Night Squid Fishing Experience", description: "A hands-on night squid fishing experience in Da Nang.", price: "From $37", duration: "4.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/danang-night-squid-fishing-experience-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting a bit wet or smelling of the sea — this is genuine fishing, not a staged photo-op.",
          },
        ],
        faqs: [
          { q: "Is the Danang night squid fishing experience worth it?", a: "Yes, for a genuinely hands-on local fishing activity, distinct from the city's usual sunset cruises." },
        ],
      };

    case "is-natural-dyeing-fan-painting-worth-it-da-nang":
      return {
        title: "Is the Natural Dyeing and Fabric Fan Painting Workshop Worth It?",
        description: "An honest look at the natural dyeing and fabric fan painting workshop in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/natural-dyeing-and-free-fabric-fan-painting-workshop-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This workshop teaches natural plant-based dyeing techniques alongside a fabric fan painting activity, worth it for travelers who want a genuinely hands-on craft experience that produces two distinct take-home souvenirs in one booking.",
            tourCard: { slug: "natural-dyeing-and-free-fabric-fan-painting-workshop-in-da-nang", title: "Natural Dyeing and Free Fabric Fan Painting Workshop in Da Nang", description: "A hands-on natural dyeing and fabric fan painting workshop.", price: "From $44", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/natural-dyeing-and-free-fabric-fan-painting-workshop-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting a bit of dye on, even with aprons provided.",
          },
        ],
        faqs: [
          { q: "Is the natural dyeing and fabric fan painting workshop worth it in Da Nang?", a: "Yes, it's a genuinely hands-on craft session producing two distinct souvenirs — a dyed piece and a painted fan — in one booking." },
        ],
      };

    case "is-speedboat-fishing-experience-worth-it-da-nang":
      return {
        title: "Is the Small-Group Speedboat and Fishing Experience Worth It?",
        description: "An honest look at the small-group speedboat and fishing experience in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A short, active speedboat outing combined with a fishing stop, worth it for travelers wanting a quick, high-energy water activity in a small group setting rather than the longer Cham Island snorkeling day trip.",
            tourCard: { slug: "small-group-speedboat-and-fishing-experience-in-da-nang", title: "Small-Group Speedboat and Fishing Experience in Da Nang", description: "A speedboat and fishing experience in a small group setting.", price: "From $46", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring sun protection — most of this experience happens out on open water with little shade.",
          },
        ],
        faqs: [
          { q: "Is the small-group speedboat and fishing experience worth it in Da Nang?", a: "Yes, for a quick, active water outing in a small group, a good shorter alternative to the longer Cham Island day trip." },
        ],
      };

    case "is-cham-island-speedboat-snorkeling-worth-it-da-nang":
      return {
        title: "Is the Cham Island Speedboat & Snorkeling Day Tour Worth It?",
        description: "An honest look at the Cham Island speedboat and snorkeling day tour from Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Cham Island's marine protected waters give genuinely clearer snorkeling than most mainland beach spots, worth it specifically for travelers wanting a real snorkeling destination rather than the shorter speedboat-and-fishing outing closer to the city.",
            tourCard: { slug: "cham-island-speedboat-snorkeling-day-tour", title: "Cham Island Speedboat & Snorkeling Day Tour", description: "A speedboat and snorkeling day tour to Cham Island from Da Nang.", price: "From $59", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book earlier in your trip in case rough seas force a reschedule — this is a longer day than the shorter speedboat-and-fishing outing closer to shore.",
          },
        ],
        faqs: [
          { q: "Is the Cham Island speedboat and snorkeling tour worth it from Da Nang?", a: "Yes, specifically for travelers wanting genuinely clear marine-protected waters rather than a shorter, closer-to-shore speedboat outing." },
        ],
      };

    case "is-dong-giang-heaven-gate-tour-worth-it-da-nang":
      return {
        title: "Is the Dong Giang Heaven Gate Tour with Lunch Worth It?",
        description: "An honest look at the Dong Giang Heaven Gate tour with lunch from Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Dong Giang's mountain pass and 'Heaven Gate' viewpoint give a completely different highland landscape than Da Nang's beaches and city sights, worth it specifically for travelers wanting genuine mountain scenery without the longer drive out to Hue or Bach Ma.",
            tourCard: { slug: "dong-giang-heaven-gate-tour-with-lunch-in-da-nang", title: "Dong Giang Heaven Gate Tour with Lunch in Da Nang", description: "A tour to Dong Giang's Heaven Gate viewpoint with lunch, from Da Nang.", price: "From $70", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a light jacket — the higher elevation at Heaven Gate can be noticeably cooler than Da Nang's coastline.",
          },
        ],
        faqs: [
          { q: "Is the Dong Giang Heaven Gate tour worth it from Da Nang?", a: "Yes, for travelers wanting genuine mountain scenery closer to the city, without the longer drive out to Hue or Bach Ma." },
        ],
      };

    case "is-private-fitness-class-worth-it-da-nang":
      return {
        title: "Is the Fitness Class with a Private Personal Trainer Worth It?",
        description: "An honest look at the private personal trainer fitness class in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A private trainer session lets you keep up a real fitness routine while traveling, worth it specifically for travelers who don't want to lose momentum on their workout habits during a trip focused on sightseeing and food.",
            tourCard: { slug: "fitness-class-private-personal-trainer-all-levels-in-da-nang", title: "Fitness Class, Private Personal Trainer - All Levels in Da Nang", description: "A private personal trainer fitness class for all levels in Da Nang.", price: "From $51", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Mention your fitness level and any goals beforehand, since the session is tailored to all levels rather than a fixed format.",
          },
        ],
        faqs: [
          { q: "Is the private personal trainer fitness class worth it in Da Nang?", a: "Yes, for travelers wanting to keep up a real fitness routine while traveling, rather than losing momentum during a sightseeing-heavy trip." },
        ],
      };

    case "is-night-motorbike-han-cruise-worth-it-da-nang":
      return {
        title: "Is the Night City Motorbike and Han Cruise by Aodai Riders Worth It?",
        description: "An honest look at the night city motorbike tour and Han River cruise by Aodai Riders in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing a night motorbike tour with a Han River cruise covers both the city's illuminated streets and the Dragon Bridge from the water, worth it specifically for travelers wanting both perspectives on Da Nang after dark in one booking.",
            tourCard: { slug: "da-nang-night-city-motorbike-and-han-cruise-by-aodai-riders-da-nang", title: "Da Nang Night City Motorbike and Han Cruise by Aodai Riders", description: "A night motorbike tour and Han River cruise with Aodai-dressed riders.", price: "From $62", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-speedboat-and-fishing-experience-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a light layer — riding on the back of a motorbike at night can feel cooler than walking the same streets.",
          },
        ],
        faqs: [
          { q: "Is the night motorbike and Han cruise tour worth it in Da Nang?", a: "Yes, for travelers wanting both the city's illuminated streets and a river view of the Dragon Bridge covered in one evening booking." },
        ],
      };

    case "is-intercontinental-citron-afternoon-tea-worth-it-da-nang":
      return {
        title: "Is the Luxury Afternoon Tea at InterContinental Citron Worth It?",
        description: "An honest look at the luxury afternoon tea at InterContinental Danang's Citron restaurant.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-luxury-afternoon-tea-at-intercontinental-citron-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A proper afternoon tea at one of Da Nang's most architecturally striking resorts gives a genuinely relaxed, upscale break from sightseeing, with real ocean views, worth it for travelers wanting a memorable splurge rather than another temple or market stop.",
            tourCard: { slug: "da-nang-luxury-afternoon-tea-at-intercontinental-citron-by-local-operator", title: "Da Nang Luxury Afternoon Tea at InterContinental Citron by Local Operator", description: "A luxury afternoon tea experience at InterContinental Danang's Citron restaurant.", price: "From $569", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-luxury-afternoon-tea-at-intercontinental-citron-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book ahead and ask for a table with ocean views, since the resort's architecture and setting are a big part of the appeal.",
          },
        ],
        faqs: [
          { q: "Is the InterContinental Citron afternoon tea worth it in Da Nang?", a: "Yes, for travelers wanting a memorable, relaxed upscale experience with real ocean views, beyond standard sightseeing." },
        ],
      };

    case "is-off-road-atv-bbq-worth-it-da-nang":
      return {
        title: "Is the Off-Road ATV Adventure with BBQ Feast Worth It in Da Nang?",
        description: "An honest look at the off-road ATV adventure with BBQ feast in Da Nang.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201346/asiabylocals/tours/off-road-atv-adventure-with-bbq-feast-in-da-nang/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding ATVs across genuine off-road terrain and finishing with a proper BBQ feast gives a satisfying mix of adrenaline and reward, worth it for travelers wanting an active half-day that isn't centered on Ba Na Hills or the beach.",
            tourCard: { slug: "off-road-atv-adventure-with-bbq-feast-in-da-nang", title: "Off-Road ATV Adventure with BBQ Feast in Da Nang", description: "An off-road ATV adventure with a BBQ feast in Da Nang.", price: "From $174", duration: "Half day", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201346/asiabylocals/tours/off-road-atv-adventure-with-bbq-feast-in-da-nang/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting dusty or muddy, since this covers genuine off-road terrain.",
          },
        ],
        faqs: [
          { q: "Is the off-road ATV adventure with BBQ worth it in Da Nang?", a: "Yes, for travelers wanting an active half-day combining real off-road adrenaline with a satisfying BBQ reward." },
        ],
      };

    case "is-countryside-bike-stream-dip-worth-it-da-nang":
      return {
        title: "Is the Scenic Countryside Bike Tour with Stream Dip Worth It?",
        description: "An honest look at the scenic countryside bike tour, lunch and stream dip in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/scenic-countryside-bike-tour-lunch-and-stream-dip-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Cycling through Da Nang's rural countryside with a cooling stream dip and lunch stop gives a genuinely relaxed, active day distinct from the city's beach and Ba Na Hills circuit, worth it for travelers wanting a slower, nature-focused pace.",
            tourCard: { slug: "scenic-countryside-bike-tour-lunch-and-stream-dip-in-da-nang", title: "Scenic Countryside Bike Tour, Lunch and Stream Dip in Da Nang", description: "A countryside bike tour with lunch and a stream dip in Da Nang.", price: "From $218", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/scenic-countryside-bike-tour-lunch-and-stream-dip-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit and towel for the stream dip, and reasonable fitness for a full day of cycling.",
          },
        ],
        faqs: [
          { q: "Is the countryside bike tour with stream dip worth it in Da Nang?", a: "Yes, for travelers wanting a slower, nature-focused active day distinct from the beach and Ba Na Hills circuit." },
        ],
      };

    case "is-full-day-fishing-local-boat-worth-it-da-nang":
      return {
        title: "Is the Full-Day Fishing Trip by Local Boat Worth It in Da Nang?",
        description: "An honest look at the full-day fishing trip by local boat in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/full-day-fishing-trip-by-local-boat-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A full day of real traditional fishing aboard a local boat gives a genuinely slower, more authentic experience than the short speedboat-and-fishing outing, worth it for travelers who actually want to fish rather than squeeze in a quick water activity.",
            tourCard: { slug: "full-day-fishing-trip-by-local-boat-in-da-nang", title: "Full-Day Fishing Trip by Local Boat in Da Nang", description: "A full-day traditional fishing trip aboard a local boat in Da Nang.", price: "From $312", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-fishing-trip-by-local-boat-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring sun protection and snacks, since this is a genuine full day on the water rather than a short outing.",
          },
        ],
        faqs: [
          { q: "Is the full-day fishing trip by local boat worth it in Da Nang?", a: "Yes, for travelers who genuinely want to fish, with a slower, more authentic pace than the short speedboat version." },
        ],
      };

    case "is-silver-jewelry-making-worth-it-da-nang":
      return {
        title: "Is the Silver Jewelry Making Workshop Worth It in Da Nang?",
        description: "An honest look at Da Nang's silver jewelry making workshop with an instructor.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/silver-jewelry-making-workshop-with-instructor-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Making a real piece of silver jewelry under proper instruction gives a genuinely more meaningful souvenir than buying finished pieces, worth it for travelers wanting a hands-on craft activity with a wearable result.",
            tourCard: { slug: "silver-jewelry-making-workshop-with-instructor-in-da-nang", title: "Silver Jewelry Making Workshop with Instructor in Da Nang", description: "A hands-on silver jewelry making workshop with an instructor in Da Nang.", price: "From $156", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/silver-jewelry-making-workshop-with-instructor-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior jewelry-making experience is needed — instructors genuinely guide beginners through the full process step by step.",
          },
        ],
        faqs: [
          { q: "Is the silver jewelry making workshop worth it in Da Nang?", a: "Yes, for a genuinely meaningful, wearable souvenir you make yourself, rather than buying a finished piece." },
        ],
      };

    case "is-endangered-monkey-safari-worth-it-da-nang":
      return {
        title: "Is the Safari to Find the World's Most Endangered Monkey Worth It in Da Nang?",
        description: "An honest look at the safari experience to find one of the world's most endangered monkey species near Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/safari-finding-the-most-endangered-monkey-in-the-world-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This safari gives a genuine chance to spot one of the world's most endangered primate species in the wild, worth it specifically for wildlife enthusiasts wanting real conservation interest rather than a typical sightseeing stop.",
            tourCard: { slug: "safari-finding-the-most-endangered-monkey-in-the-world-in-da-nang", title: "Safari - Finding the Most Endangered Monkey in the World in Da Nang", description: "A wildlife safari to spot one of the world's most endangered monkey species near Da Nang.", price: "From $83", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/safari-finding-the-most-endangered-monkey-in-the-world-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring binoculars and set realistic expectations — genuine wildlife sightings of rare species are never guaranteed.",
          },
        ],
        faqs: [
          { q: "Is the endangered monkey safari worth it in Da Nang?", a: "Yes, specifically for wildlife enthusiasts wanting genuine conservation interest and a real chance to spot a rare primate species." },
        ],
      };

    case "is-prescription-glasses-worth-it-da-nang":
      return {
        title: "Are Custom-Made Prescription Glasses Worth It in Da Nang?",
        description: "An honest look at getting custom-made prescription glasses at Colonial Optic in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/custom-made-prescription-glasses-in-colonial-optic-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Vietnam genuinely offers quality prescription eyewear at a fraction of Western prices, and this service handles the custom fitting professionally, worth it specifically for travelers needing new glasses who want real savings without sacrificing quality.",
            tourCard: { slug: "custom-made-prescription-glasses-in-colonial-optic-in-da-nang", title: "Custom-Made Prescription Glasses in Colonial Optic in Da Nang", description: "Custom-made prescription glasses service at Colonial Optic in Da Nang.", price: "From $109", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/custom-made-prescription-glasses-in-colonial-optic-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring your current prescription or a recent eye exam result to genuinely speed up the fitting process.",
          },
        ],
        faqs: [
          { q: "Are custom-made prescription glasses worth it in Da Nang?", a: "Yes, specifically for travelers needing new glasses, with genuine savings compared to Western prices without sacrificing quality." },
        ],
      };

    case "is-champa-war-tour-worth-it-da-nang":
      return {
        title: "Is the Da Nang War Tour from Champa Kingdom to Weaponry Worth It?",
        description: "An honest look at the Da Nang war tour covering Champa Kingdom sculpture through to weaponry history.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201260/asiabylocals/tours/da-nang-war-tour-from-champa-kingdom-sculptury-to-weaponry-da-nang/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Spanning from ancient Champa Kingdom sculpture through to modern war-era weaponry gives genuinely unusual historical range in one tour, worth it for travelers interested in Da Nang's layered history beyond the standard beach and bridge sightseeing.",
            tourCard: { slug: "da-nang-war-tour-from-champa-kingdom-sculptury-to-weaponry-da-nang", title: "Da Nang War Tour from Champa Kingdom Sculptury to Weaponry", description: "A historical tour spanning Champa Kingdom sculpture to war-era weaponry in Da Nang.", price: "From $88", duration: "Half day", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201260/asiabylocals/tours/da-nang-war-tour-from-champa-kingdom-sculptury-to-weaponry-da-nang/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Come with genuine interest in history spanning centuries — this covers a wide range rather than focusing on just one era.",
          },
        ],
        faqs: [
          { q: "Is the Champa Kingdom to weaponry war tour worth it in Da Nang?", a: "Yes, for travelers interested in genuinely unusual historical range, from ancient Champa sculpture through to modern war history." },
        ],
      };

    case "is-bach-ma-trekking-five-lakes-worth-it-da-nang":
      return {
        title: "Is the Bach Ma Trekking, Five Lakes and Waterfall Adventure Worth It from Da Nang?",
        description: "An honest look at the Bach Ma trekking adventure covering five lakes and a waterfall from Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bach-ma-trekking-five-lakes-and-waterfall-adventure-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bach Ma National Park's genuine cloud-forest trails, five lakes, and waterfall give real nature immersion that's distinct from Da Nang's beach and Golden Bridge circuit, worth it for travelers wanting a proper hiking day in the mountains.",
            tourCard: { slug: "bach-ma-trekking-five-lakes-and-waterfall-adventure-in-da-nang", title: "Bach Ma Trekking, Five Lakes and Waterfall Adventure in Da Nang", description: "A trekking adventure through Bach Ma National Park covering five lakes and a waterfall.", price: "From $81", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/bach-ma-trekking-five-lakes-and-waterfall-adventure-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear proper hiking shoes and expect genuinely humid cloud-forest conditions, even on otherwise sunny days.",
          },
        ],
        faqs: [
          { q: "Is the Bach Ma trekking and five lakes adventure worth it from Da Nang?", a: "Yes, for travelers wanting a genuine mountain hiking day, distinct from the city's usual beach and Golden Bridge sightseeing." },
        ],
      };

    case "is-waterfall-sliding-food-tour-worth-it-da-nang":
      return {
        title: "Is the Da Nang Food Tour and Waterfall Sliding Adventure Worth It?",
        description: "An honest look at Da Nang's food tour combined with a waterfall sliding adventure.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want an active adventure element alongside your food stops — sliding down natural waterfalls adds genuine adrenaline to what's usually a purely culinary activity, a distinctive combination in Da Nang.",
            tourCard: { slug: "da-nang-food-tour-and-waterfall-sliding-adventure-by-local-operator", title: "Da Nang Food Tour and Waterfall Sliding Adventure by Local Operator", description: "A food tour combined with a waterfall sliding adventure in Da Nang.", price: "From $187", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit and quick-dry clothes for the waterfall portion, and save the heavier eating for after the sliding activity.",
          },
        ],
        faqs: [
          { q: "Is the food tour and waterfall sliding adventure worth it in Da Nang?", a: "Yes, for travelers wanting genuine adrenaline combined with food stops, rather than a purely culinary day." },
        ],
      };

    case "is-atv-quad-massage-resort-worth-it-da-nang":
      return {
        title: "Is the Da Nang ATV Quad Adventure and Massage at a 4-Star Resort Worth It?",
        description: "An honest look at Da Nang's ATV quad adventure paired with a massage at a 4-star resort.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want the adrenaline of an ATV ride balanced by genuine relaxation afterward — this pairs off-road quad riding with a resort-quality massage, giving both an active and recovery element in one booking.",
            tourCard: { slug: "atv-quad-adventure-and-massage-at-a-4-star-resort-in-da-nang", title: "ATV Quad Adventure and Massage at a 4-Star Resort in Da Nang", description: "An ATV quad adventure paired with a massage at a 4-star resort in Da Nang.", price: "From $153", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Book the massage for right after the ATV ride, when your muscles will genuinely benefit most from it.",
          },
        ],
        faqs: [
          { q: "Is the ATV quad adventure and resort massage worth it in Da Nang?", a: "Yes, for travelers wanting both an adrenaline activity and genuine relaxation balanced into one booking." },
        ],
      };

    case "is-pho-local-girl-cooking-class-worth-it-da-nang":
      return {
        title: "Is the Da Nang Traditional Cooking Class and Pho with a Local Girl Worth It?",
        description: "An honest look at Da Nang's traditional cooking class learning to make pho with a local host.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to learn Vietnam's signature dish properly rather than just eat it — this hands-on class teaches you to make genuine pho from scratch with a local host, going deeper than a standard market-and-cook class.",
            tourCard: { slug: "traditional-cooking-class-and-pho-with-local-girl-in-da-nang", title: "Traditional Cooking Class and Pho with Local Girl in Da Nang", description: "A traditional cooking class learning to make pho with a local host in Da Nang.", price: "From $88", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Pho's broth takes real time to develop properly, so expect a genuinely hands-on, multi-step cooking process rather than a quick assembly class.",
          },
        ],
        faqs: [
          { q: "Is the pho cooking class with a local host worth it in Da Nang?", a: "Yes, for travelers wanting to genuinely learn Vietnam's signature dish from scratch, rather than just eating it." },
        ],
      };

    case "is-cyclo-japanese-guide-food-worth-it-da-nang":
      return {
        title: "Is the Da Nang City Tour by Cyclo with Michelin Food and Japanese Guide Worth It?",
        description: "An honest look at Da Nang's cyclo city tour with Michelin-recommended food stops and a Japanese-speaking guide.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, specifically for Japanese-speaking travelers who want a relaxed, old-fashioned way to see the city — riding by cyclo (pedal rickshaw) rather than walking or driving, with Michelin-recommended food stops and a guide explaining everything in Japanese.",
            tourCard: { slug: "da-nang-city-tour-by-cyclo-michelin-food-and-japanese-guide-by-local-operator", title: "Da Nang City Tour by Cyclo Michelin Food and Japanese Guide by Local Operator", description: "A cyclo city tour in Da Nang with Michelin-recommended food stops and a Japanese-speaking guide.", price: "From $112", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Cyclo rides are slower-paced than a car or scooter tour, so this suits travelers who want to take in the city at a relaxed pace rather than cover maximum ground.",
          },
        ],
        faqs: [
          { q: "Is the cyclo tour with Michelin food and a Japanese guide worth it in Da Nang?", a: "Yes, for Japanese-speaking travelers wanting a relaxed, old-fashioned city tour with quality food stops and no language barrier." },
        ],
      };

    case "is-coffee-making-cooking-class-worth-it-da-nang":
      return {
        title: "Is the Coffee Making and Cooking Class Worth It in Da Nang?",
        description: "An honest look at the half-day Vietnamese coffee making workshop paired with a hands-on cooking class in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/coffee-making-and-cooking-class-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want two distinct hands-on skills rather than just watching a demonstration — Vietnamese coffee has its own brewing technique worth learning properly, and pairing it with a full cooking class makes for a more complete half-day than either activity alone.",
            tourCard: { slug: "coffee-making-and-cooking-class-in-da-nang", title: "Coffee Making and Cooking Class in Da Nang", description: "A Vietnamese coffee making workshop paired with a hands-on cooking class in Da Nang.", price: "From $135", duration: "4.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/coffee-making-and-cooking-class-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Vietnamese egg coffee and ca phe sua da use different techniques from Western brewing, so pay close attention during the coffee segment if you want to replicate it at home.",
          },
        ],
        faqs: [
          { q: "Is the coffee making and cooking class worth it in Da Nang?", a: "Yes, for travelers wanting to learn both genuine Vietnamese coffee brewing and a full hands-on cooking class in one session." },
        ],
      };

    case "is-scenic-train-journey-worth-it-da-nang":
      return {
        title: "Is the Scenic Train Journey Through Vietnam Worth It from Da Nang?",
        description: "An honest look at the full-day scenic train journey between Hanoi and Da Nang with a reserved sleeper berth.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-scenic-train-journey-through-vietnam/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to see the Vietnamese coastline unfold slowly rather than flying between cities — the Hanoi-Da Nang rail line runs along dramatic stretches of coast, and a reserved sleeper berth makes the long journey genuinely comfortable.",
            tourCard: { slug: "da-nang-scenic-train-journey-through-vietnam", title: "Da Nang: Scenic Train Journey Through Vietnam", description: "A full-day scenic train journey between Hanoi and Da Nang with a reserved sleeper berth.", price: "From $118", duration: "16 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-scenic-train-journey-through-vietnam/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuine long-haul option, not a scenic day excursion — treat it as part of your transport between cities rather than a standalone activity." },
        ],
        faqs: [
          { q: "Is the scenic train journey worth it from Da Nang?", a: "Yes, for travelers wanting to see Vietnam's coastline slowly with a comfortable sleeper berth, as part of their transport between cities." },
        ],
      };

    case "is-private-hai-van-pass-food-options-worth-it-da-nang":
      return {
        title: "Is the Private Hai Van Pass Tour with Food Options Worth It in Da Nang?",
        description: "An honest look at the full-day private Hai Van Pass tour with food options in Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-hai-van-pass-tour-with-food-options-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to combine Hai Van Pass's dramatic coastal views with genuine local food stops — private transport by car, van, or Dcar limousine lets you set your own pace along the pass rather than rushing through on a group schedule.",
            tourCard: { slug: "private-hai-van-pass-tour-with-food-options-in-da-nang", title: "Private Hai Van Pass Tour with Food Options in Da Nang", description: "A full-day private Hai Van Pass tour with food options in Da Nang.", price: "From $224", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-hai-van-pass-tour-with-food-options-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask your driver about which specific food stops are included, since options can vary by operator and route." },
        ],
        faqs: [
          { q: "Is the private Hai Van Pass tour with food options worth it in Da Nang?", a: "Yes, for travelers wanting dramatic coastal views paired with genuine local food stops at their own pace." },
        ],
      };

    case "is-vegetarian-food-walking-tour-worth-it-da-nang":
      return {
        title: "Is the Vegetarian Food Walking Tour Worth It in Da Nang?",
        description: "An honest look at this vegetarian-focused food walking tour, a genuine alternative to Da Nang's meat- and seafood-heavy street food circuits.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-vegetarian-food-walking-tour-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Most Da Nang food tours lean heavily on seafood and meat dishes, so a dedicated vegetarian route genuinely solves a real gap, worth it for vegetarian travelers who'd otherwise struggle to navigate the usual street food stops confidently.",
            tourCard: { slug: "da-nang-vegetarian-food-walking-tour-by-local-operator", title: "Da Nang Vegetarian Food Walking Tour by Local Operator", description: "A vegetarian-focused food walking tour through Da Nang on foot.", price: "From $62", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/da-nang-vegetarian-food-walking-tour-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Mention any further dietary restrictions when booking, vegetarian doesn't automatically mean vegan or allergy-safe on every stop." },
        ],
        faqs: [
          { q: "Is the vegetarian food walking tour worth it in Da Nang?", a: "Yes, for vegetarian travelers who want a confident, dedicated route rather than navigating the usual seafood-heavy street food stops themselves." }
        ],
      };

    case "is-scooter-city-tour-ao-dai-rider-worth-it-da-nang":
      return {
        title: "Is the Private City Tour by Scooter with an Ao Dai Lady Rider Worth It?",
        description: "An honest look at this scooter city tour, which pairs an English-speaking rider in traditional Ao Dai with a more personal, photogenic way to see Da Nang.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-city-tour-by-scooter-with-ao-dai-lady-rider-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding pillion with a local guide through the city gives a more intimate, photo-friendly feel than a van or private car tour, worth it for travelers who want the classic Vietnam scooter experience with a knowledgeable, English-speaking rider rather than driving themselves.",
            tourCard: { slug: "private-city-tour-by-scooter-with-ao-dai-lady-rider-in-da-nang", title: "Private City Tour by Scooter with Ao Dai Lady Rider in Da Nang", description: "A private scooter city tour of Da Nang with an English-speaking rider in traditional Ao Dai.", price: "From $71", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-city-tour-by-scooter-with-ao-dai-lady-rider-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a jacket even in warm weather, wind on an open scooter at speed feels cooler than you'd expect." },
        ],
        faqs: [
          { q: "Is the private city tour by scooter with an Ao Dai lady rider worth it in Da Nang?", a: "Yes, for travelers wanting a personal, photogenic scooter tour with a knowledgeable local rider rather than a van tour or self-driving." }
        ],
      };

    case "is-luxury-yacht-dragon-bridge-fire-show-worth-it-da-nang":
      return {
        title: "Is the Private Luxury Yacht and Dragon Bridge Fire Show Worth It in Da Nang?",
        description: "An honest look at this evening yacht cruise timed to the Dragon Bridge's fire and water show, booked direct with the operator rather than through a reseller.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-luxury-yacht-and-dragon-bridge-fire-show-in-da-nang/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Watching the Dragon Bridge breathe fire from the water on a private yacht beats the crowded riverside sidewalks most visitors use, worth it for travelers who want the best seat for the show and a short, scenic evening cruise rather than jostling for a view on the bank.",
            tourCard: { slug: "private-luxury-yacht-and-dragon-bridge-fire-show-in-da-nang", title: "Private Luxury Yacht and Dragon Bridge Fire Show in Da Nang", description: "A private yacht cruise with prime viewing of the Dragon Bridge fire and water show in Da Nang.", price: "From $83", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/private-luxury-yacht-and-dragon-bridge-fire-show-in-da-nang/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm the show runs on your chosen night, the Dragon Bridge typically only breathes fire on weekend evenings." },
        ],
        faqs: [
          { q: "Is the private luxury yacht and Dragon Bridge fire show worth it in Da Nang?", a: "Yes, for travelers who want the best vantage point for the show on a short private cruise rather than crowding the riverside." }
        ],
      };

    default:
      return null;
  }
}
