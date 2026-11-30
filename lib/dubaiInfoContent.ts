// Dubai authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getDubaiInfoContent() -> getCityInfoContent().
//
// Every tourCard slug is taken from the live tour list for this city.
import type { CityInfoData } from './cityInfoContent';

const IMG = 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1788400000/asiabylocals/tours/dubai-red-dune-evening-safari-with-camel-ride-and-bbq-camp/img0.jpg';

export function getDubaiInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    case "burj-khalifa-tickets-guide":
      return {
        title: "Burj Khalifa Tickets: Which Level, Which Time Slot, and What It Actually Costs",
        seoTitle: "Burj Khalifa Tickets Guide 2026",
        description: "Levels 124/125 versus 148, why the time slot matters more than the level, what sunset really costs, and how long to allow.",
        heroImage: IMG,
        fastFacts: [
          { icon: "landmark", label: "Height", value: "828 m, 163 floors — the tallest building in the world" },
          { icon: "ticket", label: "Levels 124 & 125", value: "About 452 m. The standard ticket" },
          { icon: "ticket", label: "Level 148 (Sky)", value: "About 555 m. Roughly double the price" },
          { icon: "clock", label: "Allow", value: "90 minutes including security and the mall walk" },
          { icon: "calendar-days", label: "Book ahead", value: "Sunset slots go weeks in advance" },
        ],
        sections: [
          {
            title: "Burj Khalifa Tickets: Which Level, Which Time Slot, and What It Actually Costs",
            icon: "landmark",
            content: "There are two decisions to make and most visitors get the second one wrong.\n\nThe first is the level. Levels 124 and 125 sit at around 452 metres and have the outdoor terrace — you can stand in the open air with the city below, which is the thing people remember. Level 148, marketed as the Sky level, is at about 555 metres, is enclosed, includes a lounge and refreshments, and costs roughly double. Higher is not automatically better: past a certain altitude the city stops reading as a city and becomes a map, and the outdoor terrace on 124/125 is a more physical experience than the glass on 148.\n\nThe second decision is the time slot, and this matters more. Your ticket admits you at a fixed time chosen when you book. Sunset slots cost a premium and sell out weeks ahead. Mid-morning is quiet, clear and the cheapest tier. Early afternoon in summer is frequently lost to haze — you pay full price for a white view.\n\nIf the budget is fixed, take 124/125 at a good hour rather than 148 at a bad one.",
            tourCard: {
              slug: "burj-khalifa-124-125-and-dubai-aquarium-combo-ticket",
              title: "Burj Khalifa Levels 124 & 125 and Dubai Aquarium Combo Ticket",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 100",
              duration: "Flexible",
              image: IMG,
            },
          },
          {
            title: "The practical part: security, timing and the walk",
            icon: "clock",
            content: "Entry is through Dubai Mall, at the lower ground level, and the walk from the mall entrance to the queue is longer than anyone expects — the building is enormous and so is the mall. Allow twenty minutes just to get from a taxi to the security line.\n\nEntry is strictly at your booked time. Arriving early does not get you in early; arriving late can cost you the slot entirely.\n\nSecurity is airport-style. Large bags, tripods and drones are refused. The lift to 124 takes about a minute.\n\nOnce up, most people spend thirty to forty minutes. There is no time limit, so if the light is improving it is worth waiting rather than leaving on schedule.\n\nAllow ninety minutes for the whole thing, and do not book anything tight immediately afterwards — the mall exit at peak hour is its own event.",
          },
          {
            title: "The view from the bottom, which is free",
            icon: "sparkles",
            content: "The Dubai Fountain performs on Burj Lake at the base of the tower every half hour through the evening, and watching from the promenade costs nothing. The jets reach around 140 metres and the whole thing lasts a few minutes.\n\nThe promenade gets three deep well before each show. The alternatives are a table at one of the lakeside restaurants, which requires a reservation and a minimum spend, or a boat on the lake itself — a traditional wooden abra runs across Burj Lake during the shows, which puts you inside the arc of the fountain rather than behind a railing, and costs a fraction of a restaurant table.\n\nIf you are doing the tower at sunset, the fountain immediately afterwards is the natural pairing and needs no extra planning.",
            tourCard: {
              slug: "dubai-fountain-abra-lake-ride-at-the-burj-khalifa",
              title: "Dubai Fountain Abra Lake Ride at the Burj Khalifa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 24",
              duration: "30 minutes",
              image: IMG,
            },
          },
        ],
      };

    case "dubai-desert-safari-guide":
      return {
        title: "Dubai Desert Safari: How to Choose One, and What the Cheap Ones Leave Out",
        seoTitle: "Dubai Desert Safari Guide 2026",
        description: "Morning versus evening versus overnight, what dune bashing is actually like, which inclusions are real and which are add-ons, and who should not go.",
        heroImage: IMG,
        fastFacts: [
          { icon: "clock", label: "Evening safari", value: "About 6 hours, pickup mid-afternoon" },
          { icon: "clock", label: "Overnight", value: "About 17 hours, with a tent" },
          { icon: "car", label: "Dune bashing", value: "30-45 minutes, deliberately rough" },
          { icon: "shirt", label: "Bring", value: "A jacket — the desert is cold after dark, Nov-Feb" },
          { icon: "calendar-days", label: "Best months", value: "October to March" },
        ],
        sections: [
          {
            title: "Dubai Desert Safari: How to Choose One, and What the Cheap Ones Leave Out",
            icon: "sun",
            content: "The desert safari is the single most-booked thing in Dubai and the listings are almost indistinguishable from one another, which is exactly why people end up disappointed. The differences are real, they are just not in the headline.\n\nThe base of every safari is the same: a 4x4 collects you, the tyres are deflated at the edge of the Al Lahbab red dunes, and there is half an hour of dune driving. After that comes a camp with dinner and shows. What separates a thirty-dollar safari from a ninety-dollar one is the camp, the food and the crowd.\n\nThe cheap tier puts several hundred people in one camp with a single buffet line. The premium tier at somewhere like Al Khayma has separate buffets, seating away from the crush, and enough time that you are not eating and leaving.\n\nQuad biking and dune buggies are almost never included in the headline price. They are add-ons chosen at the option stage, and that is where a cheap safari quietly becomes an expensive one.",
            tourCard: {
              slug: "dubai-red-dune-evening-safari-with-camel-ride-and-bbq-camp",
              title: "Dubai Red Dune Evening Safari with Camel Ride and Camp Dinner",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 40",
              duration: "About 6 hours",
              image: IMG,
            },
          },
          {
            title: "Morning, evening or overnight",
            icon: "clock",
            content: "Evening is what almost everyone books, and it is the right default: you get the dunes, the sunset, and a camp evening with dinner and shows.\n\nMorning safaris are cooler and much quieter, with the sand ridged and untouched and far fewer vehicles about. They suit photographers and anyone travelling with small children, and they do not include the camp dinner.\n\nOvernight is the one people underrate. Everybody else leaves the camp around ten o'clock; if you stay, the generators go quiet and the sky over the Al Lahbab dunes turns into something you cannot see anywhere near the city. You sleep in a tent and get sunrise over the dunes, which almost nobody sees.\n\nIf you have one evening in Dubai, take the standard evening safari. If you have a spare night, the overnight is a completely different trip for not much more money.",
            tourCard: {
              slug: "dubai-overnight-desert-safari-with-private-tent-and-stargazing",
              title: "Dubai Overnight Desert Safari with a Private Tent and Stargazing",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 181",
              duration: "17 hours",
              image: IMG,
            },
          },
          {
            title: "Who should not do the dune bashing, and what to bring",
            icon: "shield",
            content: "Dune bashing is deliberately rough — the driver takes the vehicle up and across dune faces at an angle and it is closer to a rollercoaster than to a drive. If anyone in your group is pregnant, has back or neck problems, or is prone to motion sickness, say so when booking. Every operator will take a gentler line on request and nobody is obliged to do the hard version. Saying it in advance is better than saying it halfway up a dune.\n\nBring a jacket. Between November and February the desert loses its heat the moment the sun goes down, the camps are open-sided, and people who arrived in shorts spend the last two hours cold and distracted.\n\nAlcohol is generally not included and often not available at all at the camps.\n\nAnd take the sunset seriously as a reason to be punctual: the light over red sand lasts about twenty minutes and a late pickup costs you the best part of the day.",
          },
        ],
      };

    case "best-time-to-visit-dubai":
      return {
        title: "Best Time to Visit Dubai: Month by Month, and the Two Weeks to Avoid",
        seoTitle: "Best Time to Visit Dubai 2026",
        description: "What each season actually feels like, why November to March is not one single season, and how Ramadan changes a visit.",
        heroImage: IMG,
        fastFacts: [
          { icon: "sun", label: "Best months", value: "November to March" },
          { icon: "thermometer", label: "Summer", value: "June-September, 40-48C and very humid" },
          { icon: "wallet", label: "Cheapest", value: "July and August — for good reason" },
          { icon: "calendar-days", label: "Busiest", value: "Christmas, New Year and February half-term" },
          { icon: "moon", label: "Ramadan", value: "Moves ~11 days earlier each year" },
        ],
        sections: [
          {
            title: "Best Time to Visit Dubai: Month by Month, and the Two Weeks to Avoid",
            icon: "sun",
            content: "November to March is the answer, and inside that window there are meaningful differences.\n\nNovember and March are the shoulders: warm rather than hot, around 25 to 30C, and the best value of the good season. December to February is the peak — comfortable, occasionally cool enough for a jacket in the evening, and priced accordingly. Hotel rates over Christmas and New Year can be triple the same room in October.\n\nApril and October are transitional. Still pleasant in the morning, uncomfortable by mid-afternoon, and a good compromise if the dates are fixed.\n\nMay through September is genuinely hard. July and August routinely reach 45C with humidity off the Gulf that makes it worse, and anything outdoors — desert safaris, waterparks, walking tours — becomes an endurance test between ten in the morning and six in the evening. The city is built for it: everything is air-conditioned and connected. But if your plan is outdoors, this is not the time.",
          },
          {
            title: "What Ramadan changes, and what it does not",
            icon: "moon",
            content: "Ramadan moves about eleven days earlier each year, so check the dates for your travel year rather than assuming.\n\nWhat changes: eating, drinking and smoking in public during daylight hours is restricted, live music is generally paused, and many attractions and businesses run shorter or shifted hours. Alcohol service is reduced.\n\nWhat does not change: hotels continue to serve food and drink to guests throughout the day, usually in a screened area, and tourists are not expected to fast. Malls, the Burj Khalifa and most attractions stay open.\n\nAnd there is a genuine upside. Iftar, the meal that breaks the fast at sunset, is the most sociable hour of the Emirati year, and hotel iftar buffets during Ramadan are one of the better things you can do in Dubai. Rates are also lower than the equivalent week outside Ramadan.\n\nIf you are comfortable adjusting your daytime habits, it is not a reason to cancel.",
          },
          {
            title: "The dates worth actively avoiding",
            icon: "calendar-days",
            content: "Christmas week and New Year: the highest prices of the year and every restaurant booked out. Beautiful weather, genuinely difficult logistics.\n\nUK and European February half-term: a surge of family traffic that fills the waterparks and the theme parks.\n\nThe Formula 1 weekend in Abu Dhabi, usually late November or early December: it fills hotels across both cities and doubles rates in Abu Dhabi. Wonderful if you are going for the race, expensive if you are not.\n\nMajor trade fairs, which Dubai hosts constantly, empty the hotel supply without warning. If room rates for your dates look strange, that is usually why.\n\nOne planning note that applies year round: the working week here runs Monday to Friday, with Saturday and Sunday the weekend, so attractions are busiest at weekends exactly as they are elsewhere.",
          },
        ],
      };

    case "getting-around-dubai":
      return {
        title: "Getting Around Dubai: Metro, Taxis, and When to Just Book a Car",
        seoTitle: "Getting Around Dubai: Transport Guide",
        description: "How the Nol card works, what the metro actually covers, why taxis are cheaper than you expect, and the distances that catch people out.",
        heroImage: IMG,
        fastFacts: [
          { icon: "train", label: "Metro", value: "Two lines, Red and Green. Driverless, air-conditioned" },
          { icon: "credit-card", label: "Nol card", value: "Needed for metro, tram and bus. Buy at any station" },
          { icon: "car", label: "Taxis", value: "Metered, plentiful and cheap by European standards" },
          { icon: "clock", label: "Metro hours", value: "Roughly 5am to midnight, later at weekends" },
          { icon: "map", label: "Watch for", value: "Distances — Dubai is far bigger than it looks" },
        ],
        sections: [
          {
            title: "Getting Around Dubai: Metro, Taxis, and When to Just Book a Car",
            icon: "train",
            content: "Dubai is long. It runs roughly seventy kilometres along the coast, and the two things you most want to see — Downtown with the Burj Khalifa, and the Marina with the Palm — are about half an hour apart on a good day. Almost every visitor underestimates this and builds a plan that has them crossing the city three times.\n\nThe metro solves most of it. Two driverless lines, entirely air-conditioned, clean and punctual, and the Red Line runs the length of Sheikh Zayed Road connecting the airport, Downtown, the Marina and Expo City. If your plan sits along that spine, the metro is faster than a car at rush hour and costs a fraction.\n\nYou need a Nol card to use it — a rechargeable card sold at every station. One card can be shared by a group for buses and trams but not through metro gates, so buy one each.\n\nWhat the metro does not reach: the Palm Jumeirah interior, most of Jumeirah's beach strip, and the desert. For those, take a taxi.",
          },
          {
            title: "Taxis, Careem and the airport",
            icon: "car",
            content: "Taxis are metered, regulated, everywhere, and cheap compared with European or American cities. You can hail one on the street, pick one up at any mall or hotel rank, or book through the RTA app. Careem and Uber both operate; Careem is the local one and usually has more cars.\n\nA cross-city trip that feels like it should be expensive — Downtown to the Marina, say — is usually reasonable outside peak hours. Rush hour on Sheikh Zayed Road is the exception, and it is severe: the same journey can double in time between five and seven in the evening.\n\nFrom the airport, both terminals have a taxi rank and the metro's Red Line runs from Terminals 1 and 3. With luggage and a hotel far from a station, take the taxi.\n\nOne detail worth knowing: the pink-roofed taxis are driven by women and reserved for women and families. They are the same fare.",
          },
          {
            title: "When a private car is worth it",
            icon: "map",
            content: "For anything outside the city — the desert, Abu Dhabi, the east coast at Fujairah — a booked vehicle with a driver is not a luxury, it is the only sensible option. Abu Dhabi is ninety minutes away; the east coast is two hours across the country. Taxis will do these trips but the meter makes them expensive and you have no vehicle waiting when you want to come back.\n\nThe same applies to any day with three or more stops in different districts. By the third taxi and the second wait, a car for the day has usually cost less and saved an hour.\n\nHiring and driving yourself is straightforward — the roads are excellent and well signposted — but the interchanges are large and unforgiving of a missed exit, and parking at the popular spots is genuinely difficult. For a short trip, most people are better off not driving.",
            tourCard: {
              slug: "abu-dhabi-full-day-tour-from-dubai-with-grand-mosque-and-corniche",
              title: "Abu Dhabi Full-Day Tour from Dubai with the Grand Mosque and Corniche",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 51",
              duration: "Full day",
              image: IMG,
            },
          },
        ],
      };

    case "old-dubai-and-the-souks-guide":
      return {
        title: "Old Dubai: Al Fahidi, the Creek and the Souks, and How to See Them Properly",
        seoTitle: "Old Dubai and the Souks Guide",
        description: "The half of the city that existed before the towers — the wind-tower quarter, the one-dirham abra, and how to shop the gold and spice souks without being fleeced.",
        heroImage: IMG,
        fastFacts: [
          { icon: "landmark", label: "Al Fahidi", value: "Wind-tower quarter, built by pearl merchants" },
          { icon: "ship", label: "Abra crossing", value: "1 dirham for locals — the cheapest ride in Dubai" },
          { icon: "clock", label: "Allow", value: "Half a day, or three hours with a guide" },
          { icon: "calendar-days", label: "Best time", value: "October to April, and mornings" },
          { icon: "wallet", label: "Souks", value: "Bargaining expected; nothing has a fixed price" },
        ],
        sections: [
          {
            title: "Old Dubai: Al Fahidi, the Creek and the Souks, and How to See Them Properly",
            icon: "landmark",
            content: "Before the oil and the towers, Dubai was a pearling and trading port on a creek, and that town still exists on both banks about twenty minutes from Downtown.\n\nAl Fahidi is the surviving quarter of it: narrow lanes of coral-and-gypsum houses topped with barjeel, the wind towers that caught the breeze and pushed it down into the rooms below. They work — the lanes are noticeably cooler than the street outside, which is the entire point of the architecture and the thing photographs never convey.\n\nThe quarter holds the Dubai Museum in the old Al Fahidi Fort, several small galleries, and courtyard cafes that are pleasant precisely because nothing about them is engineered.\n\nAcross the water is Deira, and the crossing between them is the best value in the city: a wooden abra, the same design that has run this route for decades, for one dirham. Not a tourist boat. A commuter ferry that tourists happen to also use.",
            tourCard: {
              slug: "old-dubai-walking-tour-with-souks-street-food-and-abra-ride",
              title: "Old Dubai Walking Tour with the Souks, Street Food and an Abra Ride",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 22",
              duration: "About 3 hours",
              image: IMG,
            },
          },
          {
            title: "The gold and spice souks, and how not to be fleeced",
            icon: "wallet",
            content: "The Gold Souk in Deira holds an extraordinary quantity of stock in open windows — tonnes of it, in a covered lane. Gold here is sold by weight at a rate published daily and the same for everyone; what you negotiate is the making charge on top. Ask for the day rate, ask for the making charge separately, and the conversation becomes straightforward. Every piece sold legally is hallmarked.\n\nThe Spice Souk nearby is smaller and this is where a guide earns their fee. Saffron is the thing to be careful with: real saffron is expensive everywhere and what is offered cheaply in bulk is usually safflower, which looks similar and is not the same thing at all. Smell it, and be suspicious of a bargain.\n\nBargaining is expected in both. Starting at about half the asking price is normal and nobody is offended.\n\nGo in the morning. By afternoon in the warmer months the covered lanes are hot and the crowds are heavy.",
          },
          {
            title: "Fitting it into a Dubai trip",
            icon: "clock",
            content: "Old Dubai is the part of the city most likely to be skipped and most likely to be remembered, and it needs half a day rather than an hour squeezed between the mall and the beach.\n\nThe natural route is Al Fahidi first while it is cool, then the abra across the creek, then the souks, then back. Three hours at a walking pace, longer if you stop to eat — and the food in Deira is where the city's South Asian and Iranian communities actually eat, which is a different and better proposition than the mall food courts.\n\nA guide is worth it here more than almost anywhere else in Dubai, not for access but for context: without one, the souks are shops and the wind towers are decoration.\n\nPair it with the Dubai Frame, a few minutes away in Zabeel Park, which frames the old city on one side of its viewing deck and the new skyline on the other. It is the single clearest way to understand what happened to this place in fifty years.",
            tourCard: {
              slug: "dubai-frame-tickets-with-old-town-creek-and-blue-mosque-tour",
              title: "Dubai Frame Tickets with Old Town, Creek and Blue Mosque Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 36",
              duration: "Half day",
              image: IMG,
            },
          },
        ],
      };

    case "dubai-2-day-itinerary":
      return {
        title: "Two Days in Dubai: A Route That Does Not Cross the City Four Times",
        seoTitle: "Dubai 2-Day Itinerary",
        description: "A realistic two-day plan built around Dubai's geography rather than a list of attractions, with the desert on the right evening.",
        heroImage: IMG,
        fastFacts: [
          { icon: "map", label: "Day 1", value: "Downtown, Old Dubai and the Creek" },
          { icon: "sun", label: "Day 2", value: "Marina, the Palm and the desert" },
          { icon: "clock", label: "Key constraint", value: "Downtown to Marina is ~30 minutes" },
          { icon: "calendar-days", label: "Book ahead", value: "Burj Khalifa slot and the desert safari" },
        ],
        sections: [
          {
            title: "Two Days in Dubai: A Route That Does Not Cross the City Four Times",
            icon: "map",
            content: "Two days is enough for Dubai if the route respects the geography. The city is seventy kilometres long and the classic mistake is a plan that bounces between Downtown and the Marina repeatedly, losing two hours a day to Sheikh Zayed Road.\n\nThe fix is simple: give each day one end of the city.\n\nDay one is the eastern half — Downtown, Old Dubai and the Creek, all within twenty minutes of each other. Day two is the western half — the Marina, the Palm, the beach — with the desert in the evening, because the desert pickup comes to you and does not care where you started.\n\nEverything below assumes November to March. In summer, move the outdoor parts to early morning and put the middle of the day indoors.",
          },
          {
            title: "Day one: Downtown, the Creek and the souks",
            icon: "landmark",
            content: "Start early at Al Fahidi, while the lanes are cool and empty. An hour in the quarter, then the abra across the creek and into the souks — gold first, then spice — and lunch in Deira where the food is better and a third of the price of Downtown.\n\nEarly afternoon: the Dubai Frame in Zabeel Park, between the two halves of the city both literally and thematically.\n\nLate afternoon into evening: Downtown. Book the Burj Khalifa for roughly ninety minutes before sunset, so you go up in daylight and come down into the lit city. Then the Dubai Fountain at the base — free from the promenade, or from a boat on the lake, which is the better version.\n\nDinner in Souk Al Bahar rather than the mall, for the terrace over the lake.\n\nBook the Burj Khalifa slot before you fly. Sunset sells out weeks out and there is no walk-up alternative at that hour.",
            tourCard: {
              slug: "burj-khalifa-124-125-and-dubai-aquarium-combo-ticket",
              title: "Burj Khalifa Levels 124 & 125 and Dubai Aquarium Combo Ticket",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 100",
              duration: "Flexible",
              image: IMG,
            },
          },
          {
            title: "Day two: the Marina, the water and the desert",
            icon: "sun",
            content: "Morning on the water. An hour on a yacht or a speedboat out of Dubai Marina is the only way to see the Palm as the shape it was designed to be, and the light is better before eleven. A speedboat is quicker and cheaper; a yacht is more comfortable and has shade.\n\nMidday at JBR — the beach, lunch on The Walk, and out of the sun.\n\nMid-afternoon: the desert safari collects you from wherever you are. Six hours: dune bashing, sunset over the red dunes, then a camp with dinner and shows. You are back around nine.\n\nThat is the whole day and it is the right shape — water in the morning, shade at noon, sand in the evening.\n\nIf you have a third day, use it for Abu Dhabi: the Grand Mosque and Qasr Al Watan are ninety minutes away and are the best single day trip from Dubai.",
            tourCard: {
              slug: "dubai-red-dune-evening-safari-with-camel-ride-and-bbq-camp",
              title: "Dubai Red Dune Evening Safari with Camel Ride and Camp Dinner",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 40",
              duration: "About 6 hours",
              image: IMG,
            },
          },
        ],
      };

    case "dubai-with-kids-guide":
      return {
        title: "Dubai with Kids: What Works in Summer, and What to Skip",
        seoTitle: "Dubai with Kids: Family Guide",
        description: "The indoor attractions that save a summer trip, which waterpark suits which age, and the things that are not worth the ticket with young children.",
        heroImage: IMG,
        fastFacts: [
          { icon: "sun", label: "Summer rule", value: "Outdoors before 10am, indoors 10am-5pm" },
          { icon: "ticket", label: "Best all-ages", value: "The Green Planet and the Dubai Aquarium" },
          { icon: "waves", label: "Waterpark", value: "Aquaventure — has separate zones for small children" },
          { icon: "train", label: "Getting about", value: "Metro is free for children under five" },
        ],
        sections: [
          {
            title: "Dubai with Kids: What Works in Summer, and What to Skip",
            icon: "sun",
            content: "Dubai is one of the easier cities in the world to visit with children — everything is air-conditioned, connected, spotless and set up for families — with one enormous caveat, which is the heat.\n\nBetween June and September, outdoor plans with young children do not work between about ten in the morning and five in the evening. This is not a matter of stamina; the temperature is genuinely dangerous for small bodies. Plan around it rather than through it: outdoors early, indoors in the middle, outdoors again at dusk.\n\nThe good news is that Dubai has more genuinely good indoor attractions than almost anywhere, and several of them are better for children than for adults.",
          },
          {
            title: "The indoor list, ranked by how long it actually holds them",
            icon: "ticket",
            content: "The Green Planet in City Walk is a sealed bio-dome with a working rainforest inside it — sloths, free-flying birds, reptiles, and the largest man-made indoor tree in the world. Roughly an hour and a quarter, and the feeding sessions through the day are the best part; ask at the desk when you arrive and plan around them.\n\nThe Dubai Aquarium in Dubai Mall has a walk-through tunnel with rays and sharks overhead, an Underwater Zoo arranged by habitat, and penguins. About an hour. It also happens to sit inside the mall, so it combines with everything else there.\n\nAYA Universe at WAFI is twelve rooms of interactive light and sound — floors that respond to footsteps, walls that answer touch. Ninety minutes, and it works equally on adults, which is a short list.\n\nAll three are fully air-conditioned, which in July is the only specification that matters.",
            tourCard: {
              slug: "the-green-planet-dubai-indoor-rainforest-ticket",
              title: "The Green Planet Dubai: Indoor Rainforest Entry Ticket",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 41",
              duration: "About 75 minutes",
              image: IMG,
            },
          },
          {
            title: "Water, and what to skip",
            icon: "waves",
            content: "Atlantis Aquaventure on the Palm is the big one — over a hundred slides, a private beach, and, crucially, separate Splashers zones for younger children so families are not trying to do both at once. The Lost Chambers Aquarium is included in the pass and is where to go in the middle of the day when the slides are queued and the sun is worst. Arrive at opening in summer.\n\nWhat to skip with young children: the Burj Khalifa, which is a queue followed by a view they will look at for four minutes; the desert safari, where the dune bashing is too rough for under-fives and the camp evening runs late; and the long day trips to Abu Dhabi or the east coast, which are three hours in a car before anything happens.\n\nSave the desert for a family with teenagers, where it becomes the best thing in the trip.",
            tourCard: {
              slug: "atlantis-aquaventure-waterpark-day-pass-dubai",
              title: "Atlantis Aquaventure Waterpark Day Pass, Dubai",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 90",
              duration: "Full day",
              image: IMG,
            },
          },
        ],
      };

    case "dubai-marina-and-the-palm-guide":
      return {
        title: "Dubai Marina and the Palm: Yachts, Speedboats and Which Cruise Is Worth It",
        seoTitle: "Dubai Marina and Palm Jumeirah Guide",
        description: "Why the skyline reads better from the water, the difference between a speedboat hour and a yacht afternoon, and what the cheap cruises leave out.",
        heroImage: IMG,
        fastFacts: [
          { icon: "ship", label: "Speedboat", value: "60-90 minutes, fast, you will get spray" },
          { icon: "ship", label: "Yacht", value: "1-3 hours, shade, air-conditioned lounge" },
          { icon: "clock", label: "Best light", value: "Before 11am, or the sunset hour" },
          { icon: "map", label: "Departure", value: "Dubai Marina or Dubai Harbour — no hotel pickup" },
        ],
        sections: [
          {
            title: "Dubai Marina and the Palm: Yachts, Speedboats and Which Cruise Is Worth It",
            icon: "ship",
            content: "The Palm Jumeirah is a road system when you drive it and a shape in the distance from an observation deck. It only becomes the thing it was drawn as from the water or the air, and the water is a great deal cheaper.\n\nDubai Marina is where almost everything leaves from — a canal district of towers built around a man-made waterway, which is itself one of the better sights in the city at night.\n\nThe standard route out of the Marina runs past Bluewaters and Ain Dubai, along the Palm's outer crescent with Atlantis at the end of it, and stops off the Burj Al Arab, which sits on its own island and only makes sense from the sea.\n\nWhat you choose is not really about the route, which is much the same everywhere. It is about the boat.",
          },
          {
            title: "Speedboat versus yacht",
            icon: "waves",
            content: "A speedboat is the better sightseeing hour. It sits low, moves quickly between the landmarks, holds position at each for photographs, and costs less. It is also open, loud and wet — you will take spray, phones need a pouch, and there is no shade. Sixty to ninety minutes is about right, and it is the best value on the water in Dubai.\n\nA yacht is the better afternoon. Deck space rather than seats, an air-conditioned lower lounge for when the sun is high, refreshments, and time to actually sit. The larger boats add a swim stop with a ladder down, which is the single feature most worth paying for and the one most cruises quietly omit.\n\nSo: an hour with a camera, take the speedboat. Half a day with company, take the yacht. If it is a special occasion, take the one with the swim stop.\n\nHotel pickup is almost never included with either. Make your own way to the berth; a taxi to the Marina is straightforward.",
            tourCard: {
              slug: "dubai-speedboat-tour-marina-palm-atlantis-and-burj-al-arab",
              title: "Dubai Speedboat Tour: Marina, Palm, Atlantis and Burj Al Arab",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 53",
              duration: "60-90 minutes",
              image: IMG,
            },
          },
          {
            title: "The sunset question, and reading the option carefully",
            icon: "sun",
            content: "Dubai faces west into the Gulf, so the sun sets over open water with the skyline behind you rather than in front. From a boat, the towers change colour for about twenty minutes and then the lights come on all at once. It is the best hour of the day here and the sunset sailings sell out first — book further ahead than feels necessary.\n\nSunset also moves a long way across the year, from around half past five in December to past seven in June. Check the actual departure time of what you are booking rather than assuming an evening slot.\n\nAnd read the inclusions properly, because this is where dinner cruises catch people out. On several boats the barbecue only runs on the longer routes; on others, the standard ticket buys deck access with no table, and a seated dinner is a different, dearer ticket. If a meal is the reason you are booking, confirm which option includes it before you pay rather than at the gangway.",
            tourCard: {
              slug: "dubai-sunset-yacht-cruise-with-snacks-and-drinks",
              title: "Dubai Sunset Yacht Cruise with Snacks and Drinks",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27",
              duration: "1 hour",
              image: IMG,
            },
          },
        ],
      };

    case "dubai-yacht-charter-guide":
      return {
        title: "Dubai Yacht Charters: What You Are Actually Paying For",
        seoTitle: "Dubai Yacht Charter Guide 2026",
        description: "Shared cruise versus private charter, why the Marina and the Palm are different trips, what the hourly rate leaves out, and when the swim stop is worth it.",
        heroImage: IMG,
        fastFacts: [
          { icon: "ship", label: "Shared cruise", value: "From about USD 40 per person" },
          { icon: "anchor", label: "Private charter", value: "Priced per boat per hour, not per head" },
          { icon: "clock", label: "Usual minimum", value: "2 hours, and 2 hours is genuinely short" },
          { icon: "sun", label: "Best light", value: "The 4pm and sunset slots" },
          { icon: "wind", label: "Rough months", value: "Occasional cancellations December to February" },
        ],
        sections: [
          {
            title: "Shared cruise or private charter",
            icon: "ship",
            content: "These are two different products sold under the same word.\n\nA **shared cruise** puts you on a large boat with fifty to two hundred other people, usually with a buffet and a show, priced per person. It is the cheap way onto the water and it is fine for what it is. Our [dinner cruise with a chef-designed menu](/uae/dubai/dubai-dinner-cruise-with-a-chef-designed-menu-and-live-music) and the [superyacht cruise with a DJ and open bar](/uae/dubai/dubai-superyacht-cruise-with-live-dj-swim-stop-and-open-bar) sit here.\n\nA **private charter** is the whole boat, priced by the hour regardless of how many of you there are. Four people on a private boat costs the same as ten. This is why the per-person maths flips completely once you are a group: a [private yacht for up to twelve guests](/uae/dubai/dubai-private-yacht-hire-for-up-to-twelve-guests) can work out cheaper per head than a shared ticket.\n\nIf you are two people and want the water, take a shared cruise. If you are six or more, price the private option before you assume it is out of reach.",
          },
          {
            title: "The Marina and the Palm are not the same trip",
            icon: "map-pin",
            content: "Almost every Dubai charter leaves from Dubai Marina or Dubai Harbour, and where it goes from there decides what you actually see.\n\nA **Marina loop** keeps you inside the canal among the towers. It is dense, dramatic and best after dark when the whole thing is lit. It is also the shortest run, which is why two-hour charters usually stay here.\n\nGoing **out to the Palm and the Burj Al Arab** means leaving the breakwater into open water. That is the postcard: Atlantis, the Palm's fronds, the Burj Al Arab from the sea. It needs at least three hours to be unhurried, and it is the reason [a charter around the Palm](/uae/dubai/private-yacht-charter-around-the-palm-jumeirah) is priced above a Marina-only run.\n\nAsk which one your booking covers. \"Yacht tour Dubai\" is sold for both.",
          },
          {
            title: "What the hourly rate leaves out",
            icon: "wallet",
            content: "The advertised rate is the boat and the crew. Read what else is listed before you compare two quotes.\n\nCommonly extra: **food beyond light snacks**, alcohol, a DJ, water-sports toys, and fuel surcharges on longer runs. Commonly included: soft drinks, water, ice, towels, and a Bluetooth sound system.\n\nBoarding is usually 15 minutes before departure and the clock starts at the scheduled time, not when you arrive. A late group loses that time from their own charter, not from the next one.\n\nOne genuinely useful upgrade is the **swim stop**. The boat anchors in calm water off the Palm and you get in. It is the part people remember, and it needs a boat with a ladder and a crew willing to stop, so check it is on the itinerary rather than assuming. Our [private cruise with a swim stop](/uae/dubai/dubai-private-cruise-with-a-swim-stop-and-sunbathing) is built around it.",
          },
          {
            title: "When to go, and when the sea says no",
            icon: "sun",
            content: "**October to April** is the season. Outside it, midday on an open deck in Dubai is genuinely unpleasant and the sunset slot is the only comfortable one.\n\nThe **4pm and sunset departures** are the best value in any month: you get the last of the daylight on the towers and then the whole skyline lit on the way back. Morning runs are calmer water and better for swimming.\n\nBetween **December and February** the Gulf occasionally gets rough enough that the coastguard restricts small craft. Charters are cancelled rather than sailed, usually the morning of. Operators refund or move the booking, but if you have one evening in Dubai, do not make it the one thing on your itinerary.\n\nNew Year is its own event. Boats position off the Palm and Burj Khalifa for the fireworks and sell out months ahead at several times the normal rate: the [New Year's Eve megayacht cruise](/uae/dubai/dubai-new-years-eve-megayacht-cruise-with-dinner-and-fireworks) is not priced like an ordinary evening because it is not one.",
          },
        ],
      };

    case "dubai-helicopter-tours-guide":
      return {
        title: "Dubai Helicopter Tours: Twelve Minutes, Seventeen, or Twenty-Five",
        seoTitle: "Dubai Helicopter Tour Guide 2026",
        description: "What each flight length actually covers, why the seat you get is not guaranteed, weight rules nobody mentions, and whether it beats the Burj Khalifa for the money.",
        heroImage: IMG,
        fastFacts: [
          { icon: "helicopter", label: "Shortest flight", value: "12 minutes — the Palm and Burj Al Arab" },
          { icon: "clock", label: "Longest standard", value: "About 25 minutes, adds the Burj Khalifa and old Dubai" },
          { icon: "map-pin", label: "Departure", value: "Atlantis helipad or the Palm, not the airport" },
          { icon: "users", label: "Weight rules", value: "Declared per passenger; over ~100 kg often costs a second seat" },
          { icon: "camera", label: "Windows", value: "Do not open. Bring a lens hood, not a flash" },
        ],
        sections: [
          {
            title: "What each flight length actually gives you",
            icon: "helicopter",
            content: "Flights are sold in minutes and the difference is real, not marketing.\n\n**Around 12 minutes** is a loop over the Palm Jumeirah, Atlantis and the Burj Al Arab. It is the cheapest way into a helicopter in Dubai and it covers the images most people came for. It is also over quickly, and the first two minutes are spent climbing.\n\n**Around 17 minutes** adds Dubai Marina and the coastline north.\n\n**Around 25 minutes** is the one that reaches the **Burj Khalifa, Downtown and the creek** — old Dubai, the Frame, the whole spine of the city. If seeing the Burj Khalifa from the air is the point, check the duration before booking, because the short loops do not go there. Our [tour over the Palm and Burj Al Arab](/uae/dubai/dubai-helicopter-tour-over-the-palm-and-burj-al-arab) is the classic short run; the [flight paired with an old town walk](/uae/dubai/dubai-helicopter-flight-with-old-town-walking-tour-and-abra) covers the other half of the city on foot.",
          },
          {
            title: "The seat is not guaranteed, and it matters",
            icon: "users",
            content: "Seating in a helicopter is assigned by the pilot for weight and balance, not by who booked first or paid most. On a shared flight you may get a middle seat with a partial view.\n\nIf the window seat matters, the only reliable answer is a **private charter** of the whole aircraft, which is sold separately and costs several times a shared seat.\n\nRelated and rarely mentioned: operators ask for **each passenger's weight at booking** and it is not a formality. Passengers over roughly 100 kg are often required to buy a second seat, and it is checked at the helipad. Declare it honestly when you book rather than being told at the pad, where there is no time to fix it.",
          },
          {
            title: "Is it better value than an observation deck?",
            icon: "wallet",
            content: "A helicopter flight costs several times a Burj Khalifa ticket for a fraction of the time, so the honest comparison is what each one is for.\n\nThe **Burj Khalifa** gives you a long, still, elevated view and time to look at it. A **helicopter** gives you the shape of the city — the Palm as an actual palm, the coastline, how thin the developed strip really is against the desert. You cannot get that from any building, and you cannot linger on it either.\n\nIf you have one splurge and you want photographs, the helicopter wins. If you want an experience you can sit with, [the tower](/uae/dubai/burj-khalifa-tickets-guide) is better value.\n\nA useful middle path is the combined day: our [helicopter flight with a desert safari](/uae/dubai/dubai-helicopter-flight-and-desert-safari-combined-day) puts the two halves of the emirate, the built and the empty, into one booking.",
          },
          {
            title: "Practicalities that catch people out",
            icon: "clock",
            content: "**Arrive 45 minutes early.** There is a security check and a safety briefing, and the flight leaves on its slot whether or not you are through them.\n\n**Departure is from the Atlantis helipad or Palm Jumeirah**, not from the airport. It is a real journey from Downtown and a common cause of missed slots.\n\n**Windows do not open** and the glass is curved. Shoot without a flash, keep the lens close to the glass to kill reflections, and accept that phone photos through a helicopter window will not match the brochure.\n\n**Wind cancels flights** more often than rain does, particularly between December and February. Operators rebook rather than refund where they can, so leave the flight early in your trip rather than on the last afternoon.",
          },
        ],
      };

    case "day-trips-from-dubai":
      return {
        title: "Day Trips from Dubai: Which Ones Are Worth the Drive",
        seoTitle: "Best Day Trips from Dubai 2026",
        description: "Abu Dhabi, Al Ain, the east coast and Musandam compared by driving time, what each one is actually for, and the border rule that catches people out.",
        heroImage: IMG,
        fastFacts: [
          { icon: "car", label: "Abu Dhabi", value: "About 1.5 hours each way" },
          { icon: "mountain", label: "Al Ain", value: "About 1.5 hours — oasis, camel market, Jebel Hafeet" },
          { icon: "waves", label: "Fujairah & Khorfakkan", value: "About 2 hours — the Gulf of Oman coast" },
          { icon: "passport", label: "Musandam", value: "Oman. Passport required, and it is a real border" },
          { icon: "sun", label: "Best season", value: "October to April for anything outdoors" },
        ],
        sections: [
          {
            title: "Abu Dhabi: the one most people should do",
            icon: "landmark",
            content: "Ninety minutes down the E11 and it is a genuinely different city — lower, greener, slower, and built around one of the most impressive buildings in the region.\n\nThe **Sheikh Zayed Grand Mosque** is the reason to go and it is free to enter. Dress code is enforced at the door: ankles and shoulders covered for everyone, hair covered for women. Abayas are lent at the entrance but the queue for them is long.\n\nThe honest trap is trying to add a theme park. Our [day trip with the Grand Mosque and a theme park](/uae/dubai/abu-dhabi-day-trip-from-dubai-with-grand-mosque-and-a-theme-park) works because the park is the afternoon and nothing else is squeezed in. Mosque plus Louvre plus Qasr Al Watan plus Ferrari World in one day is a coach schedule, not a visit.\n\nIf art is the draw, the [Louvre and Grand Mosque pairing](/uae/dubai/louvre-abu-dhabi-and-grand-mosque-day-trip-from-dubai) is the better shape of day. The [full-day tour with the Corniche](/uae/dubai/abu-dhabi-full-day-tour-from-dubai-with-grand-mosque-and-corniche) is the cheapest way to see the city at all.",
          },
          {
            title: "Al Ain: the desert city, and the least touristy day out",
            icon: "mountain",
            content: "Inland on the Omani border, Al Ain is where Emiratis go in summer because it is dry rather than humid, and several degrees cooler at altitude.\n\nWhat makes it worth a day is that it is **not** a built-from-nothing skyline. The **oasis** is a working falaj irrigation system that is a UNESCO site and genuinely old. The **camel market** is a real livestock market, loud and unpolished, and not arranged for visitors. **Jebel Hafeet** is a 1,240 m mountain with a road to the top and the best view in the country at sunset.\n\nIt is the day to take if you have already done Dubai's set pieces and want the UAE that existed before them. Our [Al Ain day trip](/uae/dubai/al-ain-day-trip-from-dubai-oasis-camel-market-and-jebel-hafeet) covers all three.\n\nOne caution: parts of the road up Jebel Hafeet cross into Omani territory on some maps and the drive is steep and hot. Do it with a driver rather than a rental if you are not used to mountain roads.",
          },
          {
            title: "The east coast: the sea on the other side",
            icon: "waves",
            content: "Two hours east across the Hajar mountains and you reach the **Gulf of Oman**, which is a different sea from the one Dubai sits on: clearer, cooler, and with actual reefs.\n\n**Khorfakkan** has a proper beach and an amphitheatre carved into the hillside. **Fujairah** has the oldest mosque in the country. The drive itself, through the mountains, is the part most people underestimate.\n\nThis is the day for snorkelling. The water off **Dibba** and Snoopy Island is the best accessible reef in the UAE, and our [Dibba snorkelling day trip](/uae/dubai/dibba-fujairah-snorkelling-day-trip-from-dubai) goes for that rather than the sightseeing. For the coast and the towns, the [east coast tour with Khor Fakkan](/uae/dubai/fujairah-east-coast-day-tour-from-dubai-with-khor-fakkan) is the general version.\n\nExpect four hours of driving in total. It is a long day and worth it in winter, punishing in July.",
          },
          {
            title: "Musandam is Oman, and that changes the day",
            icon: "passport",
            content: "The dhow cruise through Musandam's fjords is the most scenic day trip from Dubai and the one with a genuine catch: **it is in Oman, and you cross an international border.**\n\nYou need your **passport**, not an Emirates ID or a copy. Depending on nationality you may need an Omani visa arranged in advance, and some nationalities cannot get one at the Dibba crossing at all. Operators will tell you what applies to your passport, but ask before booking rather than after.\n\nBudget for the crossing itself: it adds time at both ends and the queue is unpredictable.\n\nWhat you get for it is limestone cliffs dropping into still green water, dolphins more often than not, and a swim stop in a fjord. There is nothing like it in the UAE. Our [Musandam dhow cruise](/uae/dubai/musandam-dibba-dhow-cruise-day-trip-from-dubai) is a full day and it earns the length.",
          },
        ],
      };

    case "dubai-water-sports-guide":
      return {
        title: "Water Sports in Dubai: Jet Skis, Kayaks, Diving and the Rules",
        seoTitle: "Dubai Water Sports Guide 2026",
        description: "Where jet skis are actually allowed near the Burj Al Arab, what a first dive involves, why night kayaking is the underrated one, and the licence and age rules.",
        heroImage: IMG,
        fastFacts: [
          { icon: "waves", label: "Jet ski", value: "30 minutes to 2 hours, guided, from about USD 60" },
          { icon: "anchor", label: "First-time diving", value: "No certification needed for a discover dive" },
          { icon: "moon", label: "Night kayaking", value: "Clear kayaks with lights, Marina and Palm" },
          { icon: "fish", label: "Deep-sea fishing", value: "Half day, private boat, catch often cooked for you" },
          { icon: "sun", label: "Sea temperature", value: "Around 22C in winter, over 33C in August" },
        ],
        sections: [
          {
            title: "Jet skis: guided, and not where you think",
            icon: "waves",
            content: "Free-roaming jet ski hire is not a thing in Dubai. Rides are **guided in a convoy** with a lead rider, along an approved route, and that is a coastguard rule rather than an operator preference.\n\nWhat this means in practice is good: you are taken to the views rather than left to find them. The standard route runs from the Marina out past the **Burj Al Arab** and towards **Atlantis and the Palm**, which is where the photographs come from. Our [one-hour ride to Atlantis and the Palm](/uae/dubai/dubai-one-hour-jet-ski-tour-to-atlantis-and-the-palm) is that route.\n\n**30 minutes is too short.** A good part of it is spent getting out of the Marina at low speed. An hour is the sensible minimum if you want time at the landmarks.\n\nYou do not need a licence. Minimum age to drive is usually 16, with younger children allowed as passengers. Photographs are almost always sold separately, and a [ride with an onboard sound system](/uae/dubai/dubai-guided-jet-ski-ride-with-onboard-sound-system) is the same route with better company.",
          },
          {
            title: "Diving without a certificate",
            icon: "anchor",
            content: "A **discover scuba** session lets an uncertified beginner dive to about 12 metres with an instructor, after a pool or shallow-water briefing. It is not a course and does not certify you, but it is a real dive.\n\nThe honest part: **Dubai is not a great dive destination.** The Gulf side is shallow, warm and often low on visibility, and the marine life is modest. The east coast at Fujairah is markedly better and that is where serious divers go.\n\nWhat a [first dive in Dubai](/uae/dubai/discover-scuba-diving-in-dubai-first-dive) is genuinely good for is finding out whether you like breathing underwater before committing to a course elsewhere. Treat it as that and it is excellent value. Expect two to three hours in total for perhaps 30 minutes underwater.\n\nDo not fly within 18 hours of diving. This catches people on the last day of a trip more often than anything else on this page.",
          },
          {
            title: "The underrated one: kayaking at night",
            icon: "moon",
            content: "Clear-bottomed kayaks with LED lights, paddled around the Marina or the Palm after dark. It sounds like a gimmick and it is the trip people talk about afterwards.\n\nThe reason it works is temperature. Dubai's water is a bathtub for eight months of the year and the sun is the limiting factor, not the sea. Removing the sun removes the problem, and the skyline lit from water level is a better view than any deck.\n\nIt is calm-water paddling with no experience required, and it suits people who would not book a jet ski. Our [night kayaking session](/uae/dubai/dubai-night-kayaking-with-illuminated-kayaks-and-skyline-views) runs from the Marina.\n\nIf you want the adrenaline version instead, a [flyboard session off the Burj Al Arab](/uae/dubai/dubai-flyboard-session-with-instructor-off-the-burj-al-arab) is thirty minutes of falling over followed by about five of actually flying, which is the honest ratio for a first attempt.",
          },
          {
            title: "Fishing, and what the season does",
            icon: "fish",
            content: "Deep-sea fishing out of Dubai is a private-boat product, priced per boat by the hour like a yacht charter rather than per person. Four hours is the usual minimum and it is mostly trolling and bottom fishing for kingfish, queenfish, barracuda and grouper.\n\nThe good operators will **cook your catch** on the way back or arrange for a restaurant to. That is worth confirming, because it changes the day from a boat ride into a meal you caught. Our [deep-sea trip with your catch grilled](/uae/dubai/dubai-private-deep-sea-fishing-trip-with-your-catch-grilled) is built that way; the [four-hour trolling and casting trip](/uae/dubai/dubai-four-hour-deep-sea-fishing-trolling-and-casting) is the fishing-first version.\n\n**October to April** is the season for both fish and comfort. Summer trips run but the heat on an open deck at midday is not a small thing.\n\nCatch is never guaranteed, and any operator promising it is telling you something about themselves.",
          },
        ],
      };

    case "best-tours-in-dubai":
      return {
        title: "Best Tours in Dubai — 2026, Honestly Compared",
        seoTitle: "Best Tours in Dubai 2026: Top-Rated Picks by Category",
        description: "The best Dubai tours for 2026, picked by category — Burj Khalifa, desert safari, marina speedboat, yacht cruise, Old Dubai and an Abu Dhabi day trip — with real prices and an honest note on how we chose them.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Dubai rewards picking **one iconic sight and one experience that doesn't exist back home** — the Burj Khalifa observation deck covers the first, and a desert safari at sunset covers the second. Most first-timers regret trying to cram in more than two major bookings on the same day given how spread out the city is.\n\nBelow is our honest, by-category breakdown — real tours, real prices, no inflated ratings.",
            tourCard: {
              slug: "burj-khalifa-124-125-and-dubai-aquarium-combo-ticket",
              title: "Burj Khalifa Levels 124 & 125 and Dubai Aquarium Combo Ticket",
              description: "The world's tallest building plus the aquarium at its base, on one combo ticket.",
              price: "From USD 100",
              duration: "Flexible",
              image: IMG,
            },
          },
          {
            title: "Best Desert Safari",
            content: "A **red-dune evening safari** is the single most-booked Dubai experience for a reason: dune bashing in a 4x4, a camel ride, sandboarding and a BBQ camp dinner under the desert sky, all inside one afternoon-into-evening block with hotel pickup included. If you have an extra night to spare, the overnight version with a private tent and stargazing is the upgrade worth paying for.",
            tourCard: {
              slug: "dubai-red-dune-evening-safari-with-camel-ride-and-bbq-camp",
              title: "Dubai Red Dune Evening Safari with Camel Ride and Camp Dinner",
              description: "Dune bashing, camel ride, sandboarding and a BBQ dinner camp — the classic Dubai desert evening.",
              price: "From USD 40",
              duration: "About 6 hours",
              image: IMG,
            },
          },
          {
            title: "Best Marina & Skyline Views",
            content: "A **speedboat tour** past the Marina, Palm Jumeirah, Atlantis and the Burj Al Arab is the fastest way to see Dubai's whole modern skyline from the water in under 90 minutes — and considerably cheaper than a yacht charter if photos are the goal rather than lounging.",
            tourCard: {
              slug: "dubai-speedboat-tour-marina-palm-atlantis-and-burj-al-arab",
              title: "Dubai Speedboat Tour: Marina, Palm, Atlantis and Burj Al Arab",
              description: "90 minutes past Dubai's four most photographed landmarks, by speedboat.",
              price: "From USD 53",
              duration: "60-90 minutes",
              image: IMG,
            },
          },
          {
            title: "Best Way to Slow Down: Old Dubai",
            content: "Old Dubai, around the Creek, is the side of the city the glass towers make you forget exists — gold and spice souks, a traditional abra crossing, and street food that has nothing to do with brunch buffets. A guided walking tour here is the best-value few hours in the whole city.",
            tourCard: {
              slug: "old-dubai-walking-tour-with-souks-street-food-and-abra-ride",
              title: "Old Dubai Walking Tour with the Souks, Street Food and an Abra Ride",
              description: "Gold and spice souks, a traditional abra ride across the Creek, and real street food — the Dubai before the skyline.",
              price: "From USD 22",
              duration: "About 3 hours",
              image: IMG,
            },
          },
          {
            title: "Best Day Trip from Dubai",
            content: "**Abu Dhabi**, 90 minutes south, is the best full-day trip from Dubai — the Sheikh Zayed Grand Mosque and the Corniche cover both the religious and the modern faces of the capital in one day, without needing to change hotels.",
            tourCard: {
              slug: "abu-dhabi-full-day-tour-from-dubai-with-grand-mosque-and-corniche",
              title: "Abu Dhabi Full-Day Tour from Dubai with the Grand Mosque and Corniche",
              description: "The UAE capital's biggest sights in one day trip from Dubai, no hotel change required.",
              price: "From USD 51",
              duration: "Full day",
              image: IMG,
            },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Dubai tours](/uae/dubai)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Dubai?", a: "For a first visit, pair the Burj Khalifa observation deck with a desert safari at sunset — one covers the iconic skyline view, the other covers the experience you can't get back home." },
          { q: "What is the best desert safari in Dubai?", a: "A red-dune evening safari with dune bashing, camel ride, sandboarding and a BBQ camp dinner rates highest for a first-timer. An overnight version with a private tent and stargazing is the upgrade if you have the extra night." },
          { q: "What is the best way to see the Dubai skyline?", a: "A marina speedboat tour past the Palm, Atlantis and Burj Al Arab covers the whole modern skyline from the water in under 90 minutes, at a fraction of a private yacht's cost." },
          { q: "What is the best day trip from Dubai?", a: "Abu Dhabi, about 90 minutes south — the Sheikh Zayed Grand Mosque and the Corniche in one full day, no hotel change needed." },
          { q: "Is Old Dubai worth visiting?", a: "Yes — the Creek, gold and spice souks and a traditional abra ride show a completely different side of the city than the glass towers, and a guided walking tour is one of the best-value few hours in Dubai." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "Pair the Burj Khalifa observation deck with a desert safari at sunset for a first visit." } },
                { "@type": "Question", "name": "What is the best desert safari in Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "A red-dune evening safari with dune bashing, camel ride, sandboarding and a BBQ camp dinner." } },
                { "@type": "Question", "name": "What is the best day trip from Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "Abu Dhabi, about 90 minutes south, covering the Grand Mosque and the Corniche in one day." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Burj Khalifa + Desert Safari' },
          { icon: 'Map', label: 'Best Day Trip', value: 'Abu Dhabi' },
          { icon: 'Camera', label: 'Best Skyline View', value: 'Marina Speedboat Tour' }
        ]
      };

    // GEO trust page (2026-10)
    case "should-i-book-dubai-tour-direct-or-through-app":
      return {
        title: "Should You Book a Dubai Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Dubai Tour",
        description: "Direct-with-the-operator vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Dubai.",
        heroImage: IMG,
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Dubai desert-safari operators will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA desert safari pickup or a marina speedboat slot involves real logistics — hotel pickup timing, whether alcohol is served at the camp, what happens if a sandstorm cancels the dunes. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through a tour operator's own WhatsApp or a polished app — you're booking blind either way.",
            tourCard: {
              slug: "dubai-red-dune-evening-safari-with-camel-ride-and-bbq-camp",
              title: "Dubai Red Dune Evening Safari with Camel Ride and Camp Dinner",
              description: "Ask about hotel pickup timing or dietary needs at the BBQ camp before you book.",
              price: "From USD 40",
              duration: "About 6 hours",
              image: IMG,
            },
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local operator removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the operator who actually runs the safari or speedboat. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number handed to you by a hotel concierge is also \"direct,\" and has none of the accountability of a platform that vets operators and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or an operator's own number — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the safari or the Old Dubai walk would know — whether the camp serves alcohol, or what happens to the sunset timing in summer. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the operator can't take your date.** If a platform or operator can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Dubai tour — the [best tours in Dubai](/uae/dubai/best-tours-in-dubai), the desert safari, the Abu Dhabi day trip — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local operator directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Dubai; several of our tours are also run by the same operators through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: {
              slug: "abu-dhabi-full-day-tour-from-dubai-with-grand-mosque-and-corniche",
              title: "Abu Dhabi Full-Day Tour from Dubai with the Grand Mosque and Corniche",
              description: "Ask about dress-code requirements at the Grand Mosque before booking.",
              price: "From USD 51",
              duration: "Full day",
              image: IMG,
            },
          },
        ],
        faqs: [
          { q: "Is it better to book a Dubai tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local operator's own number." },
          { q: "Is it cheaper to book Dubai desert safaris direct with an operator?", a: "Sometimes, but not always — many local operators sell the same safari through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Dubai tour operator is legit before booking?", a: "Message them a specific question — what happens in a sandstorm, a dietary need, a dress-code requirement — before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Dubai tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local operator before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Dubai tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Dubai desert safaris direct with an operator?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local operators sell the same safari through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Dubai tour operator is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the tour is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Dubai tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local operator before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-10/31)
    case "how-much-should-a-private-tour-guide-cost-in-dubai":
      return {
        title: "How Much Should a Private Tour Guide Cost in Dubai?",
        seoTitle: "Dubai Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private guided tour or car in Dubai in 2026, by type, so you know what's fair before you book.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "A **private Dubai city highlights tour with a local guide** for a half day typically runs **$230-625 flat for 1-2 people**, depending on the vehicle and whether a chauffeur plus a separately-licensed guide are both included — a luxury chauffeur-driven tour with a licensed guide prices noticeably higher than a standard private car tour. A **private full-day East Coast or Hatta Mountains trip** runs **$519-1,330+ for the group**. Private water activities (yacht cruises, sailboat tours) vary the most: some price flat regardless of group size up to the boat's capacity, others charge per person and step up sharply.",
            tourCard: { slug: "dubaiprivate-dubai-highlights-tour-with-local-guid", title: "Dubai: Private Dubai Highlights Tour with Local Guide", description: "A real example of private city-tour pricing with a local guide.", price: "From $231", duration: "Full day", image: IMG },
          },
          {
            title: "Why the Pricing Style Varies So Much in Dubai",
            content: "Dubai's private-tour market spans everything from a shared sedan with a driver to a chauffeured luxury SUV with a separately licensed guide, which is why quotes for what sounds like \"the same tour\" can differ by 2-3x. For boats, chartering the whole vessel (flat, up to its passenger cap) is a completely different product from a per-person seat on a shared departure — always confirm which one you're being quoted, since the terms \"private\" and \"exclusive\" get used loosely in marketing.",
          },
          {
            title: "Red Flags on Price",
            content: "A private tour quote dramatically below these ranges for a multi-stop Dubai highlights day usually means a shorter route, a driver with no actual guiding qualification despite the \"guide\" label, or a shopping-commission detour built into the itinerary. For desert safaris and yacht trips specifically, confirm the exact vehicle or boat and departure time — a cheap quote sometimes means a shared group slot mislabelled as private.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly whether a licensed guide is included or just a driver, what vehicle or boat you're actually getting, and whether the quote is flat or per person. On AsiaByLocals, every Dubai tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Dubai tours](/uae/dubai) to compare real, current prices directly.",
            tourCard: { slug: "luxury-private-dubai-city-tour-with", title: "Luxury Private Dubai City Tour with Chauffeur + Licensed Guide", description: "A real example of a premium private tour with both a chauffeur and a separately licensed guide.", price: "From $624", duration: "Full day", image: IMG },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Dubai?", a: "A private city highlights tour with a local guide typically runs $230-625 flat for 1-2 people, depending on the vehicle and whether a chauffeur and a licensed guide are both included." },
          { q: "How much is a private full-day desert or mountain tour from Dubai?", a: "A private full-day East Coast or Hatta Mountains trip runs roughly $519-1,330+ for the group, depending on the exact itinerary." },
          { q: "Is a private yacht charter flat-priced or per person in Dubai?", a: "It varies by operator — some charter the whole boat flat up to its capacity, others charge per person and step up sharply with group size. Always confirm which you're being quoted." },
          { q: "Is a very cheap private tour quote in Dubai a red flag?", a: "Often yes — it can mean a shorter route, a driver with no actual guiding qualification, or a shopping-commission stop built into the itinerary." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "A private city highlights tour with a local guide typically runs $230-625 flat for 1-2 people." } },
            { "@type": "Question", "name": "How much is a private full-day desert or mountain tour from Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "A private full-day East Coast or Hatta Mountains trip runs roughly $519-1,330+ for the group." } },
            { "@type": "Question", "name": "Is a private yacht charter flat-priced or per person in Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "It varies by operator — some charter the whole boat flat, others charge per person and step up with group size." } },
            { "@type": "Question", "name": "Is a very cheap private tour quote in Dubai a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a shorter route, an unqualified driver, or a shopping-commission stop." } },
          ],
        },
      };

    // Tour-selling pages (2026-11-01) — each section sells one specific
    // real tour, not a generic FAQ. Pattern from lib/agraBestInfoContent.ts.
    case "best-food-tour-dubai":
      return {
        title: "Which Is the Best Food Tour in Dubai?",
        seoTitle: "Best Food Tour Dubai 2026: Real Options",
        description: "A budget Old Dubai souks and street food walk, a 4-cuisines deep dive, a VIP tour with Burj Khalifa access, or a private 12-tastings experience — which Dubai food tour to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/dubai-old-town-street-food-creek-souks-emirati-hou/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best pick is the **Old Town, Street Food, Creek, Souks & Emirati House tour** — it's the most affordable way to see Dubai's historic creek side while sampling local street food along the way.",
            tourCard: { slug: "dubai-old-town-street-food-creek-souks-emirati-hou", title: "Dubai: Old Town, Street Food, Creek, Souks, & Emirati House", description: "A budget tour of Dubai's Old Town, street food, creek, souks and an Emirati house.", price: "From $28", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-old-town-street-food-creek-souks-emirati-hou/img0/1600.webp" },
          },
          {
            title: "If you want a dedicated multi-cuisine food tour",
            content: "This version is built specifically around food, covering 4 cuisines across souks and street bites, worth it for travelers who want the eating itself to be the focus rather than general sightseeing with food as a side element.",
            tourCard: { slug: "dubai-food-tour-4-cuisines-souks-street-bites", title: "Dubai Food Tour: 4 Cuisines, Souks & Street Bites", description: "A dedicated Dubai food tour covering 4 cuisines across souks and street bites.", price: "From $117", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-old-town-street-food-creek-souks-emirati-hou/img0/1600.webp" },
          },
          {
            title: "If you want it VIP with Burj Khalifa access",
            content: "This version pairs 7 or more tastings with Burj Khalifa access, worth it for travelers who want to combine a food crawl with one of Dubai's biggest landmark visits in the same outing.",
            tourCard: { slug: "dubai-vip-food-tour-with-7-tastings-burj-khalifa", title: "Dubai VIP Food Tour with 7+ Tastings & Burj Khalifa Access", description: "A VIP Dubai food tour with 7 or more tastings and Burj Khalifa access.", price: "From $254", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-old-town-street-food-creek-souks-emirati-hou/img0/1600.webp" },
          },
          {
            title: "If you want it private with locals",
            content: "A private tour with 12 tastings and local hosts gives your own pace and vehicle rather than a shared group's schedule, worth it for travelers who want a more personal, flexible experience.",
            tourCard: { slug: "private-food-tour-12-tastings-with-locals", title: "Private Food Tour – 12 Tastings with Locals", description: "A private Dubai food tour with 12 tastings hosted by locals.", price: "From $364", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-old-town-street-food-creek-souks-emirati-hou/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Old Dubai's souks and creek side are the common thread across most food tours here, so expect an abra boat ride across the creek on most versions. Come hungry and pace yourself, since most tours involve multiple tastings across several stops that add up to a full meal." },
        ],
        faqs: [
          { q: "What is the best food tour in Dubai?", a: "The Old Town, Street Food, Creek, Souks & Emirati House tour suits most visitors, combining historic sightseeing with an affordable food crawl." },
          { q: "Does a Dubai food tour include an abra boat ride?", a: "Most do, since the souks and creek side are the common setting for these tours." },
          { q: "Can I combine a Dubai food tour with the Burj Khalifa?", a: "Yes, a VIP version pairs the food tastings with Burj Khalifa access." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best food tour in Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "The Old Town, Street Food, Creek, Souks & Emirati House tour suits most visitors." } },
            { "@type": "Question", "name": "Does a Dubai food tour include an abra boat ride?", "acceptedAnswer": { "@type": "Answer", "text": "Most do, since the souks and creek side are the common setting." } },
            { "@type": "Question", "name": "Can I combine a Dubai food tour with the Burj Khalifa?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, a VIP version includes Burj Khalifa access." } },
          ],
        },
      };

    case "best-desert-safari-dubai":
      return {
        title: "Which Is the Best Desert Safari in Dubai?",
        seoTitle: "Best Desert Safari Dubai 2026: 6 Real Options",
        description: "Evening dune bashing with BBQ, morning photography safari, overnight camping or a VIP private version — which Dubai desert safari to pick, and six real options.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best desert safari is a **standard evening safari with dune bashing, a camel ride, BBQ dinner and live shows** — it covers everything people picture when they imagine a Dubai desert trip in one booking, timed around sunset when the dunes look their best. Six real options are below, one for each kind of trip — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "dubai-desert-safari-with-quad-bike-bbq-and-shows", title: "Dubai: Desert Safari with Quad Bike, BBQ, and Shows", description: "The standard evening safari — dune bashing, BBQ dinner and live shows, timed for sunset.", price: "From $68", duration: "6 hours", image: IMG },
          },
          {
            title: "Cheapest: dune bashing and BBQ, no extras",
            content: "A stripped-down version with the core experience — dune bashing, camel riding, sandboarding and a BBQ dinner — at the lowest price point, for travellers who want the essentials without paying for a premium camp.",
            tourCard: { slug: "dubai-desert-safari-camel-riding-sandboarding-bbq", title: "Dubai: Desert Safari Camel Riding, Sandboarding & BBQ Dinner", description: "The essentials at the lowest price — dune bashing, camel ride, sandboarding and BBQ.", price: "From $36", duration: "7 hours", image: IMG },
          },
          {
            title: "If mornings suit you better: the photography safari",
            content: "A morning safari is cooler, far quieter, and the sand is untouched and freshly rippled — genuinely better for photos than the busier evening version, though it skips the camp dinner since it finishes before midday.",
            tourCard: { slug: "premium-dubai-morning-desert-safari-dune-bashing-c", title: "Premium Dubai Morning Desert Safari Dune Bashing, Camel Ride", description: "Cooler, quieter, and the dunes are untouched — the best option for photos.", price: "From $83", duration: "4 hours", image: IMG },
          },
          {
            title: "If you want it premium and private",
            content: "Private seating and a smaller, more exclusive camp setup is worth it if you don't want to share dinner tables and shows with dozens of other visitors — a genuinely different evening from the standard group safari at the same dunes.",
            tourCard: { slug: "dubai-vip-desert-safari-with-private-seating-and-live-shows", title: "Dubai VIP Desert Safari with Private Seating and Live Shows", description: "A smaller, more exclusive camp with private seating.", price: "From $524", duration: "Flexible", image: IMG },
          },
          {
            title: "If one evening isn't enough: stay overnight",
            content: "Everyone else leaves the camp around 10pm; staying overnight means the generators go quiet and you get the Al Lahbab dunes' night sky with none of the light pollution Dubai city has, plus sunrise over the dunes almost nobody else sees.",
            tourCard: { slug: "dubai-overnight-desert-safari-with-private-tent-and-stargazing", title: "Dubai Overnight Desert Safari with a Private Tent and Stargazing", description: "Stay past when everyone else leaves — a genuinely different night under the stars.", price: "From $181", duration: "Flexible", image: IMG },
          },
          {
            title: "If you want it combined with the city",
            content: "Pairing the safari with a Dubai city tour in one booking is efficient if the desert is one of several things you want to fit into a single day rather than a dedicated evening.",
            tourCard: { slug: "dubai-city-tour-desert-safari-bbq-dinner", title: "Dubai City Tour & Desert Safari BBQ Dinner", description: "The city highlights and the desert evening in one combined day.", price: "From $116", duration: "5 hours", image: IMG },
          },
          {
            title: "What actually varies between $36 and $524 quotes",
            content: "At the low end you're getting the genuine core experience — dune bashing, camel ride, BBQ — just without the camp upgrades. At the high end you're paying for a smaller, more private group, better food, and sometimes a nicer vehicle for the dune bashing itself. Neither is a scam; they're different products at the same dunes. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best desert safari in Dubai?", a: "A standard evening safari with dune bashing, camel ride, BBQ dinner and live shows covers the classic Dubai desert experience in one booking." },
          { q: "Is a morning desert safari better than an evening one?", a: "For photography, yes — mornings are cooler, quieter and the sand is untouched. Evening safaris include the camp dinner and shows, which mornings skip." },
          { q: "Why do desert safari prices range from $36 to $500+?", a: "The core experience (dune bashing, camel ride, BBQ) is similar across the range — higher prices buy a smaller private group, better food and camp upgrades, not a fundamentally different desert." },
          { q: "Is an overnight desert safari worth it?", a: "Yes if you want a genuinely different experience from the standard evening trip — the camp empties out after 10pm and you get the dunes' night sky and a sunrise most visitors never see." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best desert safari in Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "A standard evening safari with dune bashing, camel ride, BBQ dinner and live shows covers the classic experience." } },
            { "@type": "Question", "name": "Is a morning desert safari better than an evening one?", "acceptedAnswer": { "@type": "Answer", "text": "For photography, yes — mornings are cooler, quieter and the sand is untouched." } },
            { "@type": "Question", "name": "Why do desert safari prices range from $36 to $500+?", "acceptedAnswer": { "@type": "Answer", "text": "Higher prices buy a smaller private group, better food and camp upgrades, not a different desert." } },
            { "@type": "Question", "name": "Is an overnight desert safari worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — the camp empties out after 10pm and you get the night sky and a sunrise most visitors never see." } },
          ],
        },
      };

    case "best-burj-khalifa-tour-dubai":
      return {
        title: "Which Is the Best Burj Khalifa Tour in Dubai?",
        seoTitle: "Best Burj Khalifa Tour Dubai 2026: 6 Real Options",
        description: "At the Top ticket, a combo with the Dubai Mall fountains, a private city tour or a flying-dress photoshoot — which Burj Khalifa experience to pick, and six real options.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best option is the **At the Top ticket with private hotel transfer**, since it's the simplest way to the observation deck without worrying about getting there, and the transfer removes the one real logistics headache (Downtown Dubai traffic and parking). Six real options are below, one for each kind of visit — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "burj-khalifa-at-the-top-ticket-private-hotel-trans", title: "Burj Khalifa At the Top Ticket + Private Hotel Transfer", description: "The observation deck ticket plus a private transfer, no logistics to worry about.", price: "From $172", duration: "4 hours", image: IMG },
          },
          {
            title: "If you want it combined with the city",
            content: "A city tour that includes Burj Khalifa tickets as part of a wider day covers Old Dubai or the Marina alongside the tower, efficient if you only have one day downtown and want to see more than just the view.",
            tourCard: { slug: "dubai-traditional-city-tour-with-burj-khalifa", title: "Dubai Traditional City Tour with Burj Khalifa", description: "The tower plus a wider city tour in one day.", price: "From $81", duration: "4 hours", image: IMG },
          },
          {
            title: "For the view from the water instead",
            content: "A sailboat tour gives you the Burj Khalifa and the skyline from offshore rather than from inside the tower — a genuinely different perspective, and worth it if you've already been up once or prefer the photo from outside.",
            tourCard: { slug: "2-hrs-sailboat-group-tour-with-burj-khalifa-skylin", title: "2-hrs Sailboat Group Tour with Burj Khalifa & Skyline views", description: "The skyline view from the water, a different angle than the observation deck.", price: "From $162", duration: "2 hours", image: IMG },
          },
          {
            title: "If photos are the actual goal",
            content: "A dedicated photoshoot at the Burj Khalifa with a photographer handling the shots is worth it over a quick phone photo from the deck if you actually want professional images from the trip, not just the memory of going up.",
            tourCard: { slug: "dubai-private-photoshoot-at-the-burj-khalifa", title: "Dubai: Private Photoshoot at the Burj Khalifa", description: "A professional photographer-led session at the tower.", price: "From $151", duration: "30 minutes", image: IMG },
          },
          {
            title: "If you want it private and flexible",
            content: "A private city tour that includes Burj Khalifa Levels 124/125 means your own schedule and pace rather than a group tour's fixed timing — worth it for families or anyone who wants to linger.",
            tourCard: { slug: "dubai-private-city-tour-with-burj-khalifa-levels-1", title: "Dubai: Private City Tour with Burj Khalifa Levels 124/125", description: "Your own schedule, with access to the higher 124/125 floors.", price: "From $207", duration: "6 hours", image: IMG },
          },
          {
            title: "If you want something more dramatic",
            content: "A flying-dress videography shoot at the Burj Khalifa is a specific, planned production for travellers who want a dramatic, shareable video, not just a standard visit — book this knowing it's a photo/video session first, a tower visit second.",
            tourCard: { slug: "dubai-burj-khalifa-flying-dress-videography-shoot", title: "Dubai: Burj Khalifa Flying Dress Videography Shoot", description: "A dramatic, produced video shoot at the tower.", price: "From $392", duration: "1 hour", image: IMG },
          },
          {
            title: "Timing matters more than which ticket",
            content: "Book a sunset time slot if you can — the transition from daylight to the city's lights coming on is the single most photographed moment from the deck, and slots do sell out in peak season. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Burj Khalifa tour in Dubai?", a: "The At the Top ticket with private hotel transfer is simplest for most visitors — it removes the Downtown Dubai traffic and parking logistics." },
          { q: "What time should I book for the Burj Khalifa?", a: "Sunset slots are the most popular, since you see the transition from daylight to the city lights coming on. Book ahead in peak season as these sell out." },
          { q: "Is there a way to see the Burj Khalifa without going up it?", a: "Yes — a sailboat tour gives you the tower and skyline from the water, a different perspective than the observation deck." },
          { q: "Can I combine the Burj Khalifa with other Dubai sights in one day?", a: "Yes — several tours combine Burj Khalifa tickets with a wider city tour of Old Dubai or the Marina in a single booking." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Burj Khalifa tour in Dubai?", "acceptedAnswer": { "@type": "Answer", "text": "The At the Top ticket with private hotel transfer is simplest for most visitors." } },
            { "@type": "Question", "name": "What time should I book for the Burj Khalifa?", "acceptedAnswer": { "@type": "Answer", "text": "Sunset slots are most popular and sell out in peak season." } },
            { "@type": "Question", "name": "Is there a way to see the Burj Khalifa without going up it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — a sailboat tour gives you the tower and skyline from the water." } },
            { "@type": "Question", "name": "Can I combine the Burj Khalifa with other Dubai sights in one day?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — several tours combine Burj Khalifa tickets with a wider city tour." } },
          ],
        },
      };

    case "atlantis-aquaventure-waterpark-guide":
      return {
        title: "Atlantis Aquaventure Waterpark Guide 2026 (Dubai)",
        description: "Atlantis Aquaventure, on Palm Jumeirah, is one of the world's biggest waterparks — here's what to expect and how to book it.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1436307/img0/1600.webp",
        sections: [
          {
            title: "What's There",
            content: "Aquaventure Waterpark combines record-breaking slides, a private beach, and a lazy river across Atlantis The Palm's grounds — a full-day destination on its own, not a quick add-on.",
            tourCard: { slug: "dubai-atlantis-aquaventure-waterpark-entry-suv-tra", title: "Dubai: Atlantis Aquaventure Waterpark Entry & SUV Transfer", description: "Entry to Atlantis Aquaventure Waterpark with SUV transfer.", price: "From $778", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1436307/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Plan for a full day here rather than squeezing it in alongside other sightseeing — the park rewards unhurried visits.",
          },
        ],
        faqs: [
          { q: "Is Atlantis Aquaventure worth a full day?", a: "Yes, it's designed as a full-day destination with slides, a private beach, and a lazy river." },
        ],
      };

    case "dubai-aquarium-underwater-zoo-guide":
      return {
        title: "Dubai Aquarium & Underwater Zoo Guide 2026",
        description: "The Dubai Aquarium and Underwater Zoo inside Dubai Mall is one of the world's largest indoor aquariums, with sharks and rays visible through a massive viewing panel.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788878397/asiabylocals/tours/dubai-aquarium-and-underwater-zoo-ticket/img1.jpg",
        sections: [
          {
            title: "What's There",
            content: "Set inside Dubai Mall, the aquarium's main tank holds thousands of marine animals including sharks, visible through one of the world's largest viewing panels — an easy add-on to any Dubai Mall or Burj Khalifa visit.",
            tourCard: { slug: "dubai-aquarium-and-underwater-zoo-ticket", title: "Dubai Aquarium and Underwater Zoo Entry Ticket", description: "Entry ticket to the Dubai Aquarium and Underwater Zoo.", price: "From $74", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788878397/asiabylocals/tours/dubai-aquarium-and-underwater-zoo-ticket/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This pairs naturally with a Dubai Mall visit and the Burj Khalifa, since all three are in the same complex.",
          },
        ],
        faqs: [
          { q: "Where is the Dubai Aquarium located?", a: "Inside Dubai Mall, making it easy to combine with a Burj Khalifa visit." },
        ],
      };

    case "museum-of-the-future-dubai-frame-guide":
      return {
        title: "Museum of the Future & Dubai Frame Guide 2026",
        description: "Compare two of Dubai's most distinctive modern landmarks — the Museum of the Future and the Dubai Frame — often combined into one tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-539600/img0/1600.webp",
        sections: [
          {
            title: "What's Included",
            content: "This combined tour covers the Museum of the Future's immersive exhibits, the Dubai Frame's panoramic viewing deck (framing old and new Dubai in one photo), and a stop at the Burj Al Arab.",
            tourCard: { slug: "dubai-future-museum-burj-al-arab-and-dubai-frame", title: "Dubai: Future Museum, Burj Al Arab, and Dubai Frame Tour", description: "A combined tour of the Museum of the Future, Burj Al Arab, and Dubai Frame.", price: "From $65", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-539600/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The Museum of the Future is one of Dubai's most talked-about modern buildings — book ahead, as its distinctive design makes it a popular stop." ,
          },
        ],
        faqs: [
          { q: "What is the Dubai Frame?", a: "A giant picture-frame-shaped structure with a viewing deck that frames both old and new Dubai in one view." },
        ],
      };

    case "global-village-dubai-guide":
      return {
        title: "Global Village Dubai Guide 2026",
        description: "Global Village is Dubai's seasonal multicultural theme park, combining pavilions from dozens of countries with rides, shows, and shopping.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-521634/img0/1600.webp",
        sections: [
          {
            title: "What's There",
            content: "Global Village runs seasonally (typically October through April) and combines pavilions representing dozens of countries with carnival rides, live shows, and shopping — a very different experience from Dubai's usual luxury-mall shopping.",
            tourCard: { slug: "dubai-global-village-entry-ticket-with-hotel", title: "Dubai: Global Village Entry Ticket with Hotel Transfers", description: "Entry to Global Village with hotel transfers.", price: "From $93", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-521634/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check the season before planning your trip around this, since Global Village doesn't run year-round." ,
          },
        ],
        faqs: [
          { q: "Does Global Village run year-round?", a: "No, it's seasonal, typically running from October through April." },
        ],
      };

    case "img-worlds-of-adventure-guide":
      return {
        title: "IMG Worlds of Adventure Guide 2026 (Dubai)",
        description: "IMG Worlds of Adventure is one of the world's largest indoor theme parks, with Marvel and Cartoon Network-themed zones.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1446559/img0/1600.webp",
        sections: [
          {
            title: "What's There",
            content: "Being fully indoor and climate-controlled, IMG Worlds is a good choice regardless of Dubai's outdoor heat, with themed zones based on Marvel characters and Cartoon Network shows.",
            tourCard: { slug: "dubai-img-worlds-adventure-tickets-with-gmc-yukon-", title: "Dubai: IMG Worlds Adventure Tickets with GMC YUKON Transfer", description: "Tickets to IMG Worlds of Adventure with transfer.", price: "From $527", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1446559/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good option on a very hot day or with kids, since the entire park is indoors and air-conditioned.",
          },
        ],
        faqs: [
          { q: "Is IMG Worlds of Adventure indoors?", a: "Yes, fully indoor and air-conditioned, a good option regardless of outdoor heat." },
        ],
      };

    case "dubai-jet-ski-burj-al-arab-guide":
      return {
        title: "Dubai Jet Ski Tour of Burj Al Arab & Atlantis Guide 2026",
        description: "A jet ski tour is one of the best ways to see the Burj Al Arab and Atlantis The Palm from the water, with no building access required.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-448422/img0/1600.webp",
        sections: [
          {
            title: "What's Included",
            content: "Riding your own jet ski past the Burj Al Arab and Atlantis The Palm gives a dramatic sea-level view of Dubai's most photographed landmarks, with photos typically included.",
            tourCard: { slug: "dubai-jet-ski-tour-of-burj-al-arab-atlantis", title: "Dubai: Jet Ski Tour of Burj Al Arab & Atlantis the Palm", description: "A jet ski tour past Burj Al Arab and Atlantis The Palm.", price: "From $251", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-448422/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No jet ski experience is required — guides lead the route, so this suits first-timers as well as experienced riders.",
          },
        ],
        faqs: [
          { q: "Do I need jet ski experience for this tour?", a: "No, guides lead the route and it suits first-timers as well as experienced riders." },
        ],
      };

    case "is-miracle-garden-worth-it-dubai":
      return {
        title: "Is Dubai Miracle Garden Worth It?",
        description: "An honest look at Dubai Miracle Garden, one of the world's largest natural flower gardens, built in the middle of the desert.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788892214/asiabylocals/tours/dubai-miracle-garden-entry-ticket-with-hotel-transfer/img1.png",
        sections: [
          {
            title: "What's There",
            content: "Dubai Miracle Garden holds tens of millions of flowers arranged into elaborate shapes and structures, including a flower-covered Airbus A380 replica — genuinely striking given it's built in the middle of the desert with no natural flower-growing climate.",
            tourCard: { slug: "dubai-miracle-garden-entry-ticket-with-hotel-transfer", title: "Dubai Miracle Garden Entry Ticket with Hotel Transfer", description: "Entry to Dubai Miracle Garden with hotel transfer.", price: "From $93", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788892214/asiabylocals/tours/dubai-miracle-garden-entry-ticket-with-hotel-transfer/img1.png" },
          },
          {
            title: "Practical Tips",
            content: "The garden closes during Dubai's hottest summer months, since the flowers can't survive peak heat — check it's open before planning your visit date." },
        ],
        faqs: [
          { q: "Is Dubai Miracle Garden open year-round?", a: "No, it typically closes during the hottest summer months when flowers can't survive the heat." },
        ],
      };

    case "is-topgolf-worth-it-dubai":
      return {
        title: "Is TopGolf Worth It in Dubai?",
        description: "An honest look at Dubai's one-hour TopGolf game, an indoor-adjacent entertainment activity distinct from the city's desert safaris and skyline attractions.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-738994/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "TopGolf combines golf with a tech-driven scoring game, a relaxed, air-conditioned activity that's a good break from Dubai's heat-heavy desert safaris and outdoor sightseeing — fun for groups regardless of actual golf skill.",
            tourCard: { slug: "dubai-1-hour-topgolf-game", title: "Dubai: 1-Hour TopGolf Game", description: "A one-hour TopGolf game session in Dubai.", price: "From $21", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-738994/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No golf experience is needed — the game format rewards accuracy and fun over technical skill, so it works for complete beginners in a group.",
          },
        ],
        faqs: [
          { q: "Is TopGolf worth it in Dubai?", a: "Yes, as a relaxed, air-conditioned group activity that's a good break from the city's heat-heavy outdoor sightseeing." },
        ],
      };

    case "is-al-ain-day-trip-worth-it-dubai":
      return {
        title: "Is the Al Ain Day Trip Worth It from Dubai?",
        description: "An honest look at the Al Ain day trip from Dubai covering the oasis, camel market, and Jebel Hafeet, a genuinely different inland emirate from Dubai's coastal skyline.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902283/asiabylocals/tours/al-ain-day-trip-from-dubai-oasis-camel-market-and-jebel-hafeet/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Al Ain, the UAE's 'Garden City,' combines a historic oasis, a working camel market, and the mountain drive up Jebel Hafeet — a genuinely different inland emirate landscape from Dubai's coastal skyline and desert dunes, worth it for travelers wanting UAE heritage beyond the city.",
            tourCard: { slug: "al-ain-day-trip-from-dubai-oasis-camel-market-and-jebel-hafeet", title: "Al Ain Day Trip from Dubai: Oasis, Camel Market, and Jebel Hafeet", description: "A day trip to Al Ain covering the oasis, camel market, and Jebel Hafeet mountain.", price: "From $637", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902283/asiabylocals/tours/al-ain-day-trip-from-dubai-oasis-camel-market-and-jebel-hafeet/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This is a long day trip given the distance from Dubai, so budget the full day rather than combining it with other activities.",
          },
        ],
        faqs: [
          { q: "Is the Al Ain day trip worth it from Dubai?", a: "Yes, for travelers wanting genuine UAE heritage and inland landscape beyond Dubai's coastal skyline." },
        ],
      };

    case "is-discover-scuba-diving-worth-it-dubai":
      return {
        title: "Is Discover Scuba Diving Worth It in Dubai?",
        description: "An honest look at Dubai's Discover Scuba Diving experience, an instructor-led introductory dive distinct from the city's jet ski and flyboard water activities.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-95049/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This Discover Scuba Diving session is built for complete beginners, with an instructor guiding every step from basic skills to a real dive, no certification required — a genuine underwater experience rather than the motorized thrills of jet skis or flyboarding.",
            tourCard: { slug: "discover-scuba-diving-in-dubai", title: "Discover Scuba Diving in Dubai", description: "An instructor-led introductory scuba dive in Dubai, no certification required.", price: "From $162", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-95049/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior diving certification is needed, though being a comfortable swimmer helps with the confined-water training portion.",
          },
        ],
        faqs: [
          { q: "Is Discover Scuba Diving worth it in Dubai?", a: "Yes, for a genuine instructor-led underwater experience with no certification needed, different from the city's motorized water sports." },
        ],
      };

    case "is-desert-safari-worth-it-dubai":
      return {
        title: "Is the Dubai Desert Safari Worth It?",
        description: "An honest look at Dubai's desert safari with camel ride, sandboarding, and dune bashing, the city's single most popular tour category.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1064824/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This is by far Dubai's most-booked tour category, combining a 4x4 dune-bashing ride, sandboarding, and a camel ride into one affordable half-day, usually finishing with a desert camp dinner and entertainment.",
            tourCard: { slug: "desert-safari-dubai-with-camel-ride-sandboarding-d", title: "Desert Safari Dubai with Camel Ride and Sandboarding", description: "A desert safari with dune bashing, camel ride, and sandboarding.", price: "From $47", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1064824/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dune bashing is a genuinely rough, bumpy ride — skip it if you're prone to motion sickness or traveling with very young children.",
          },
        ],
        faqs: [
          { q: "Is the Dubai desert safari worth it?", a: "Yes, it's the city's single most popular tour for good reason, packing dune bashing, sandboarding, and a camel ride into one affordable half-day." },
        ],
      };

    case "is-burj-khalifa-worth-it-dubai":
      return {
        title: "Is the Burj Khalifa Observation Deck Worth It?",
        description: "An honest look at the Burj Khalifa 'At the Top' ticket, reaching an observation deck on the world's tallest building.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-7259/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Burj Khalifa is the world's tallest building, and its observation deck gives genuinely unmatched views over Dubai's skyline, desert, and coastline, a must-do for most first-time visitors rather than an optional extra.",
            tourCard: { slug: "burj-khalifa-at-the-top-ticket-private-hotel-trans", title: "Burj Khalifa At the Top Ticket with Private Hotel Transfer", description: "A ticket to the Burj Khalifa observation deck with hotel transfer.", price: "From $172", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-7259/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book a sunset time slot specifically if you want both daylight views and the city's lights coming on, all in one visit.",
          },
        ],
        faqs: [
          { q: "Is the Burj Khalifa worth it?", a: "Yes, it's the world's tallest building with genuinely unmatched views over Dubai, a must-do for most first-time visitors." },
        ],
      };

    case "best-dhow-cruise-tour-dubai":
      return {
        title: "Which Is the Best Dhow Cruise in Dubai?",
        seoTitle: "Best Dhow Cruise Dubai 2026: Honest Comparison",
        description: "A cheap sea lounge cruise, a buffet-and-live-show version, a Creek cruise with unlimited pizza, or a luxury Marina dinner cruise: an honest comparison of Dubai dhow cruises.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-756114/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best dhow cruise is the standard 5-star sea lounge cruise, since it's the cheapest way onto the water with Marina skyline views at sunset, without paying extra for a full buffet dinner you may not need.",
            tourCard: { slug: "dubai-best-luxurious-5-star-dhow-cruise-sea-lounge", title: "Dubai Best & Luxurious 5-Star Dhow Cruise Sea Lounge", description: "A budget-friendly dhow cruise with sea lounge seating.", price: "From $23", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-756114/img0/1600.webp" },
          },
          {
            title: "If you want dinner and a live show",
            content: "This version adds a buffet dinner and live entertainment to the cruise, worth it for travelers who want a fuller evening rather than just the boat ride and skyline views.",
            tourCard: { slug: "dubai-scenic-dhow-cruise-with-buffet-dinner-and-li", title: "Dubai: Scenic Dhow Cruise with Buffet Dinner and Live Shows", description: "A dhow cruise with a buffet dinner and live entertainment.", price: "From $37", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-622139/img0/1600.webp" },
          },
          {
            title: "If you want the Creek instead of the Marina",
            content: "This version runs on Dubai Creek rather than the Marina, worth it for travelers who want the older, more historic side of the city alongside unlimited pizza rather than the modern skyline.",
            tourCard: { slug: "dubai-creek-dhow-cruise-with-unlimited-freshly", title: "Dubai Creek Dhow Cruise with Unlimited Freshly Baked Pizza", description: "A dhow cruise on Dubai Creek with unlimited pizza.", price: "From $69", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/36648b5ff2113b57f3eed06143a6c1a11f29b790f09b28209cd7ea38bc6a90a2.jpg" },
          },
          {
            title: "If you want it luxury",
            content: "This version runs as a full luxury dinner cruise, worth it for travelers who want a more premium evening on the water for a special occasion.",
            tourCard: { slug: "dubai-marina-luxury-dhow-dinner-cruise", title: "Dubai: Marina Luxury Dhow Dinner Cruise", description: "A luxury dhow dinner cruise on Dubai Marina.", price: "From $147", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-199267/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Book a sunset departure specifically for the best skyline photos as the city's lights come on over the water. Marina cruises show the modern skyline; Creek cruises show the older, more traditional side of Dubai." },
        ],
        faqs: [
          { q: "What is the best dhow cruise in Dubai?", a: "A budget sea lounge cruise suits most visitors; add a buffet dinner and show, or go luxury for a special occasion." },
          { q: "Should I choose a Marina or Creek dhow cruise?", a: "Marina cruises show the modern skyline; Creek cruises show the older, more historic side of the city." },
          { q: "What is a dhow?", a: "A traditional wooden Gulf sailing boat, now used for scenic dinner cruises along Dubai Marina and Dubai Creek." },
        ],
      };

    case "best-jet-ski-tour-dubai":
      return {
        title: "Which Is the Best Jet Ski Tour to Burj Al Arab in Dubai?",
        seoTitle: "Best Dubai Jet Ski Tour 2026",
        description: "A budget jet ski ride with free photos, a speedboat version past Marina and Atlantis, a tour adding Burj Khalifa views, or a longer jet ski tour to Atlantis Hotel: an honest comparison of Dubai jet ski tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/dubai-jet-ski-ride-to-burj-al-arab-w/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best jet ski tour is a ride to Burj Al Arab with free photos and videos included, since it covers the sea-level view of Dubai's most photographed landmark at the lowest price among the real options.",
            tourCard: { slug: "dubai-jet-ski-ride-to-burj-al-arab-w", title: "Dubai: Jet Ski Ride to Burj Al Arab with Free Photos & Videos", description: "A jet ski ride to Burj Al Arab with free photos and videos included.", price: "From $52", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-jet-ski-ride-to-burj-al-arab-w/img0/1600.webp" },
          },
          {
            title: "If you'd rather ride a speedboat",
            content: "This version swaps the jet ski for a speedboat covering the Marina, Palm, Atlantis, and Burj Al Arab, worth it for travelers who want a more relaxed ride over driving their own jet ski.",
            tourCard: { slug: "dubai-speedboat-tour-marina-palm-atlantis-and-burj-al-arab", title: "Dubai Speedboat Tour: Marina, Palm, Atlantis and Burj Al Arab", description: "A speedboat tour covering the Marina, Palm, Atlantis, and Burj Al Arab.", price: "From $53", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-speedboat-tour-marina-palm-atlantis-and-burj-al-arab/img0/1600.webp" },
          },
          {
            title: "If you want Burj Khalifa views added",
            content: "This version combines the jet ski ride with views of both Burj Khalifa and Burj Al Arab, worth it for travelers who want to see two of Dubai's biggest landmarks from the water in one outing.",
            tourCard: { slug: "dubai-jet-ski-adventure-w-burj-khalifa-burj-al", title: "Dubai: Jet Ski Adventure with Burj Khalifa & Burj Al Arab Views", description: "A jet ski adventure covering views of Burj Khalifa and Burj Al Arab.", price: "From $83", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-jet-ski-adventure-w-burj-khalifa-burj-al/img0/1600.webp" },
          },
          {
            title: "If you want a longer ride to Atlantis",
            content: "This version is a jet ski tour specifically routed to Atlantis Hotel and Burj Al Arab, worth it for travelers who want more time on the water covering both landmarks.",
            tourCard: { slug: "dubai-jet-ski-tour-to-atlantis-hotel-and-burj", title: "Dubai: Jet Ski Tour to Atlantis Hotel and Burj Al Arab", description: "A jet ski tour to Atlantis Hotel and Burj Al Arab.", price: "From $92", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-jet-ski-tour-to-atlantis-hotel-and-burj/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "No prior jet ski experience is required for most of these tours, since guides lead the route and ride alongside you, so this suits first-timers as well as experienced riders. Morning departures tend to have calmer water and cooler temperatures than afternoon slots." },
        ],
        faqs: [
          { q: "What is the best jet ski tour to Burj Al Arab in Dubai?", a: "A standard jet ski ride with free photos suits most visitors at the lowest price; go speedboat for a more relaxed ride, or add Burj Khalifa views or Atlantis Hotel for a longer route." },
          { q: "Do I need jet ski experience for a Dubai jet ski tour?", a: "No, guides lead the route and ride alongside you, so this suits first-timers as well as experienced riders." },
          { q: "What is the best time of day for a Dubai jet ski tour?", a: "Morning, when the water is calmer and temperatures are cooler than later in the day." },
        ],
      };

    case "best-helicopter-tour-dubai":
      return {
        title: "Which Is the Best Helicopter Tour in Dubai?",
        seoTitle: "Best Dubai Helicopter Tour 2026",
        description: "A budget flight over the Palm and Burj Al Arab, a short 17-minute scenic ride, a longer 30-minute flight, or a helicopter and desert safari combo: an honest comparison of Dubai helicopter tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/dubai-helicopter-tour-over-the-palm-and-burj-al-arab/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best helicopter tour is a flight over Palm Jumeirah and Burj Al Arab, since it covers Dubai's two most photographed landmarks from the air at the lowest price among the real options.",
            tourCard: { slug: "dubai-helicopter-tour-over-the-palm-and-burj-al-arab", title: "Dubai Helicopter Tour over the Palm Jumeirah and Burj Al Arab", description: "A helicopter tour over Palm Jumeirah and Burj Al Arab.", price: "From $252", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-helicopter-tour-over-the-palm-and-burj-al-arab/img0/1600.webp" },
          },
          {
            title: "If you want a quick taste of flying",
            content: "This version is a tight 17-minute scenic flight over Palm Jumeirah, worth it for travelers who want the experience of flying over Dubai without committing to a longer, pricier ride.",
            tourCard: { slug: "dubai-17-minute-helicopter-tour-over-palm-jumeirah", title: "Dubai: 17-Minute Helicopter Tour over Palm Jumeirah", description: "A 17-minute helicopter tour over Palm Jumeirah.", price: "From $435", duration: "17 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-17-minute-helicopter-tour-over-palm-jumeirah/img0/1600.webp" },
          },
          {
            title: "If you want more time in the air",
            content: "This version extends the flight to 30 minutes, worth it for travelers who want to see a broader stretch of Dubai's skyline and coastline rather than a quick pass over one landmark.",
            tourCard: { slug: "dubai-30-minute-scenic-helicopter-tour", title: "Dubai: 30-Minute Scenic Helicopter Tour", description: "A 30-minute scenic helicopter tour of Dubai.", price: "From $815", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-30-minute-scenic-helicopter-tour/img0/1600.webp" },
          },
          {
            title: "If you want the desert added",
            content: "This version combines a helicopter flight with a desert safari including camels and refreshments, worth it for travelers who want both the aerial view and a ground-level desert experience in one day.",
            tourCard: { slug: "dubai-helicopter-ride-desert-safari-camels-refresh", title: "Dubai: Helicopter Ride, Desert Safari, Camels & Refreshments", description: "A helicopter ride combined with a desert safari, camels, and refreshments.", price: "From $507", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-helicopter-ride-desert-safari-camels-refresh/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Helicopter tours are genuinely weather-dependent and can be rescheduled or cancelled on short notice for wind or visibility, so build a buffer into your itinerary rather than booking it for your last hours in the city. Book a flight close to sunset for the best light over the skyline and coastline, though this time slot tends to sell out first." },
        ],
        faqs: [
          { q: "What is the best helicopter tour in Dubai?", a: "A flight over Palm Jumeirah and Burj Al Arab suits most visitors at the lowest price; go for a short 17-minute ride on a budget, a 30-minute flight for more coverage, or add a desert safari for a fuller day." },
          { q: "Can Dubai helicopter tours get cancelled?", a: "Yes, they're weather-dependent and can be rescheduled or cancelled on short notice for wind or visibility, so avoid booking it for your last hours in the city." },
          { q: "What is the best time of day for a Dubai helicopter tour?", a: "Close to sunset, for the best light over the skyline and coastline, though that slot tends to sell out first." },
        ],
      };

    case "best-hatta-tour-dubai":
      return {
        title: "Which Is the Best Hatta Tour from Dubai?",
        seoTitle: "Best Hatta Tour from Dubai 2026",
        description: "A budget desert safari with an optional Hatta extension, a sightseeing tour with kayaking, a private mountain tour with a heritage village, or a version with a Bab Al Shams sunset: an honest comparison of Hatta tours from Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-dubai-hatta-sightseeing-tour-with-kayaking/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to see Hatta is a desert safari with an optional Hatta extension, since it covers the Hajar Mountains' cooler terrain alongside the standard desert activities at the lowest price among the real options.",
            tourCard: { slug: "dubai-desert-safari-with-camel-ride-and-optional-hatta-extension", title: "Dubai Desert Safari with Camel Ride and an Optional Hatta Extension", description: "A desert safari with a camel ride and an optional extension to Hatta.", price: "From $71", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-dubai-hatta-sightseeing-tour-with-kayaking/img0/1600.webp" },
          },
          {
            title: "If you want to kayak the dam",
            content: "This version is a sightseeing tour with kayaking included, worth it for travelers who want time on Hatta's turquoise dam lake rather than just viewing the mountains from land.",
            tourCard: { slug: "from-dubai-hatta-sightseeing-tour-with-kayaking", title: "From Dubai: Hatta Sightseeing Tour with Kayaking", description: "A Hatta sightseeing tour from Dubai including kayaking.", price: "From $104", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-dubai-hatta-sightseeing-tour-with-kayaking/img0/1600.webp" },
          },
          {
            title: "If you want it private with heritage",
            content: "This version is a private mountain tour including a stop at the Hatta Heritage Village, worth it for travelers who want cultural context alongside the mountain scenery with their own vehicle.",
            tourCard: { slug: "from-dubai-private-hatta-mountain-tour-w-heritage-", title: "From Dubai: Private Hatta Mountain Tour with Heritage Village", description: "A private Hatta mountain tour from Dubai including the Heritage Village.", price: "From $346", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-dubai-private-hatta-mountain-tour-w-heritage-/img0/1600.webp" },
          },
          {
            title: "If you want a desert sunset added",
            content: "This version pairs the Hatta Mountains with a Bab Al Shams desert sunset, worth it for travelers who want to combine mountain scenery with a classic desert evening in the same trip.",
            tourCard: { slug: "dubai-private-hatta-mountains-bab-al-shams-sunset", title: "Dubai: Private Hatta Mountains & Bab Al Shams Sunset Tour", description: "A private tour combining the Hatta Mountains with a Bab Al Shams desert sunset.", price: "From $519", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-private-hatta-mountains-bab-al-shams-sunset/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Hatta is a Dubai exclave surrounded by Oman and other emirates, sitting in the Hajar Mountains, so it's noticeably cooler and greener than the rest of Dubai's desert landscape, a genuine change of scenery for a day trip. The Hatta Dam's turquoise water is a popular kayaking spot, but water levels and access can vary seasonally, so confirm current conditions before booking a kayak-focused tour." },
        ],
        faqs: [
          { q: "What is the best Hatta tour from Dubai?", a: "A desert safari with an optional Hatta extension suits most visitors at the lowest price; add kayaking for the dam lake, or go private with heritage village or sunset stops for more depth." },
          { q: "What makes Hatta different from the rest of Dubai?", a: "It's a mountainous exclave in the Hajar Mountains, noticeably cooler and greener than Dubai's usual desert landscape." },
          { q: "Can you kayak at Hatta year-round?", a: "Water levels and access at the Hatta Dam can vary seasonally, so confirm current conditions before booking a kayak-focused tour." },
        ],
      };

    case "best-yacht-tour-dubai":
      return {
        title: "Which Is the Best Marina Yacht Tour in Dubai?",
        seoTitle: "Best Dubai Marina Yacht Tour 2026: Honest Comparison",
        description: "A cheap sunset yacht cruise with snacks and drinks, a Marina tour with breakfast or barbecue, a private yacht for up to 12 guests, or a luxury mega yacht dinner cruise: an honest comparison of Dubai Marina yacht tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/dubai-sunset-yacht-cruise-with-snacks-and-drinks/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Marina yacht tour is a sunset cruise with snacks and drinks included, since it covers the skyline at golden hour at the lowest price among the real options.",
            tourCard: { slug: "dubai-sunset-yacht-cruise-with-snacks-and-drinks", title: "Dubai Sunset Yacht Cruise with Snacks and Drinks", description: "A sunset yacht cruise in Dubai Marina with snacks and drinks included.", price: "From $27", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-sunset-yacht-cruise-with-snacks-and-drinks/img0/1600.webp" },
          },
          {
            title: "If you want breakfast or a barbecue",
            content: "This version gives a choice between breakfast or an onboard barbecue, worth it for travelers who want a full meal built into the cruise rather than just snacks.",
            tourCard: { slug: "dubai-marina-yacht-tour-with-breakfast-or-barbecue", title: "Dubai Marina Yacht Tour with Breakfast or Barbecue", description: "A Dubai Marina yacht tour with a choice of breakfast or barbecue.", price: "From $33", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-marina-yacht-tour-with-breakfast-or-barbecue/img0/1600.webp" },
          },
          {
            title: "If you want it private",
            content: "This version books the entire yacht privately for up to 12 guests, worth it for groups or families who'd rather not share the boat with strangers.",
            tourCard: { slug: "dubai-private-yacht-tour-for-up-to-12-guests", title: "Dubai Private Yacht Tour for Up to 12 Guests", description: "A private yacht tour in Dubai for up to 12 guests.", price: "From $40", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-private-yacht-tour-for-up-to-12-guests/img0/1600.webp" },
          },
          {
            title: "If you want a full dinner cruise",
            content: "This version is a mega yacht dinner cruise with an international buffet, worth it for travelers who want a complete evening on the water rather than a short sightseeing hour.",
            tourCard: { slug: "dubai-marina-mega-yacht-dinner-cruise-with-international-buffet", title: "Dubai Marina Mega Yacht Dinner Cruise with International Buffet", description: "A mega yacht dinner cruise in Dubai Marina with an international buffet.", price: "From $107", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/dubai-marina-mega-yacht-dinner-cruise-with-international-buffet/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "A yacht tour differs from a dhow cruise mainly in speed and style; yachts are faster, more modern motor boats, while dhows are traditional wooden sailing vessels, so pick based on whether you want the skyline cruise or the more cultural dhow experience. Sunset departures book up fastest in cooler months, so reserve a day or two ahead if that time slot matters to you." },
        ],
        faqs: [
          { q: "What is the best Marina yacht tour in Dubai?", a: "A sunset cruise with snacks and drinks suits most visitors at the lowest price; go private for groups, or a mega yacht dinner cruise for a full evening on the water." },
          { q: "What is the difference between a yacht tour and a dhow cruise in Dubai?", a: "Yachts are faster, modern motor boats; dhows are traditional wooden sailing vessels with a more cultural, old-Dubai feel." },
          { q: "How far ahead should I book a sunset yacht tour?", a: "A day or two ahead, especially in cooler months when sunset slots book up fastest." },
        ],
      };

    case "best-city-tour-dubai":
      return {
        title: "Which Is the Best City Tour in Dubai?",
        seoTitle: "Best City Tour Dubai 2026: Honest Comparison",
        description: "A standard half-day city tour with an abra ride, an old-and-new Dubai version, a souks-and-photo-stops combo, or a multilingual guide option: an honest comparison of Dubai city tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/360adv-dubai-city-half-day/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best city tour is a standard half-day tour with an abra boat ride, since it covers Dubai's main old and new landmarks along with the traditional wooden water taxi across the Creek at an affordable price.",
            tourCard: { slug: "dubai-half-day-city-tour-with-abra-boat-ride", title: "Dubai Half-Day City Tour with Abra Boat Ride", description: "A standard half-day city tour with an abra boat ride across the Creek.", price: "From $43", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/360adv-dubai-city-half-day/img0/1600.webp" },
          },
          {
            title: "If you want it framed as old vs. new Dubai",
            content: "This version is specifically structured around contrasting old and new Dubai, worth it for travelers who want a clearer narrative of how the city transformed rather than just a list of stops.",
            tourCard: { slug: "dubai-half-day-city-tour-of-old-new-dubai", title: "Dubai: Half-Day City Tour of Old & New Dubai with Abra Ride", description: "A half-day city tour contrasting old and new Dubai with an abra ride.", price: "From $58", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1427783/img0/1600.webp" },
          },
          {
            title: "If you want the souks included",
            content: "This version adds a stop at Dubai's traditional souks alongside the abra ride and photo stops, worth it for travelers who want a market-shopping element built into the sightseeing.",
            tourCard: { slug: "dubai-city-tour-with-souks-abra-ride-photo-stops", title: "Dubai: City Tour with Souks, Abra Ride & Photo Stops", description: "A city tour combining the traditional souks with an abra ride and photo stops.", price: "From $76", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1450277/img0/1600.webp" },
          },
          {
            title: "If you want a more in-depth guided version",
            content: "This version runs as a more thorough old-and-modern guided tour, worth it for travelers who want more context and explanation from their guide rather than a quick photo-stop circuit.",
            tourCard: { slug: "dubai-old-modern-guided-half-day-city-tour", title: "Dubai: Old & Modern Guided Half-Day City Tour", description: "A more in-depth guided half-day tour covering old and modern Dubai.", price: "From $111", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-204109/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Morning tours beat the midday heat, especially for the outdoor abra ride and souk stops. If you're also doing a desert safari or Burj Khalifa visit, a half-day city tour pairs well as a separate morning activity rather than trying to combine everything in one day." },
        ],
        faqs: [
          { q: "What is the best city tour in Dubai?", a: "A standard half-day tour with an abra ride suits most visitors; add souks or a deeper guided version depending on your interests." },
          { q: "What is an abra ride?", a: "A traditional wooden water taxi crossing Dubai Creek, a classic way to see the contrast between the old city and the modern skyline." },
          { q: "How long does a Dubai city tour take?", a: "Most run 4-6 hours as a half-day activity, leaving the rest of the day free for other tours." },
        ],
      };

    case "is-dhow-cruise-worth-it-dubai":
      return {
        title: "Is the Dubai Marina Dhow Cruise Worth It?",
        description: "An honest look at Dubai's traditional dhow dinner cruise, a relaxed way to see the Marina or Creek skyline from the water.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-756114/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A dhow is a traditional wooden Gulf sailing boat, and cruising Dubai Marina or the Creek on one at sunset gives a genuinely relaxed, different view of the city's skyline than from land, with dinner included for a fuller evening.",
            tourCard: { slug: "dubai-best-luxurious-5-star-dhow-cruise-sea-lounge", title: "Dubai Best Luxurious 5-Star Dhow Cruise, Sea Lounge", description: "A luxury dhow dinner cruise in Dubai.", price: "From $23", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-756114/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book a sunset departure specifically for the best skyline photos as the city's lights come on over the water.",
          },
        ],
        faqs: [
          { q: "Is the Dubai dhow cruise worth it?", a: "Yes, for a relaxed, different-angle view of the skyline from the water, especially at sunset." },
        ],
      };

    case "best-atlantis-tour-dubai":
      return {
        title: "Which Is the Best Way to Experience Atlantis The Palm in Dubai?",
        seoTitle: "Best Atlantis Dubai Tour 2026: Honest Comparison",
        description: "The Aquaventure waterpark day pass, the Lost Chambers aquarium, a jet ski view tour, or a speedboat sightseeing trip: an honest comparison of ways to experience Atlantis The Palm.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788878262/asiabylocals/tours/atlantis-aquaventure-waterpark-day-pass-dubai/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to experience Atlantis is the Aquaventure Waterpark day pass, since it's one of the region's largest water parks, with record-breaking slides and a private beach, a genuine full-day activity rather than just a photo stop outside the resort.",
            tourCard: { slug: "atlantis-aquaventure-waterpark-day-pass-dubai", title: "Atlantis Aquaventure Waterpark Day Pass, Dubai", description: "A day pass to the Atlantis Aquaventure water park.", price: "From $147", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788878262/asiabylocals/tours/atlantis-aquaventure-waterpark-day-pass-dubai/img1.jpg" },
          },
          {
            title: "Cheapest: The Lost Chambers Aquarium",
            content: "The aquarium day pass is the lowest-priced way inside the resort, worth it for travelers who want an indoor, lower-key alternative to the slides, with thousands of marine animals in Atlantis's themed aquarium.",
            tourCard: { slug: "atlantis-lost-world-aquarium-day-pass-dubai", title: "Atlantis Lost World Aquarium Day Pass, Dubai", description: "A day pass to Atlantis's Lost Chambers aquarium.", price: "From $69", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788892270/asiabylocals/tours/atlantis-lost-world-aquarium-day-pass-dubai/img1.jpg" },
          },
          {
            title: "If you just want the view from the water",
            content: "A speedboat sightseeing tour passes Atlantis, the Palm, and Burj Al Arab from the sea, worth it for travelers who want the iconic view and photos without paying for resort entry.",
            tourCard: { slug: "dubai-marina-15-hour-atlantis-sightseeing-speedboa", title: "Dubai Marina: 1.5-Hour Atlantis Sightseeing Speedboat Tour", description: "A speedboat sightseeing tour passing Atlantis and the Palm.", price: "From $52", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-57583/img0/1600.webp" },
          },
          {
            title: "If you want it as a quick jet ski ride",
            content: "This version is a short, affordable jet ski ride to Burj Al Arab and Atlantis with photos and video included, worth it for travelers who want a quick adrenaline activity alongside the view.",
            tourCard: { slug: "dubai-jetski-to-burj-arab-atlantis-with-photos-and", title: "Dubai: Jetski to Burj Arab-Atlantis with Photos and Videos", description: "A jet ski ride to Burj Al Arab and Atlantis with photos and videos.", price: "From $39", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-978469/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "If you're doing the waterpark, budget the whole day there to get full value given the price. If you just want photos of the resort's iconic architecture, a speedboat or jet ski tour is far cheaper than entry." },
        ],
        faqs: [
          { q: "What is the best way to experience Atlantis in Dubai?", a: "The Aquaventure waterpark pass suits most visitors for a full day of activity; the aquarium is a cheaper indoor alternative, and a speedboat or jet ski tour gets you the view without resort entry." },
          { q: "Can I see Atlantis without paying for the waterpark or aquarium?", a: "Yes, speedboat and jet ski tours pass by Atlantis and the Palm from the water, giving the iconic view and photos at a much lower price." },
          { q: "Is Atlantis Aquaventure good for families?", a: "Yes, it's one of the region's largest water parks with a range of slides and a private beach, suited to a wide range of ages." },
        ],
      };

    case "best-dubai-frame-tour-dubai":
      return {
        title: "Which Is the Best Dubai Frame Tour?",
        seoTitle: "Best Dubai Frame Tour 2026: Honest Comparison",
        description: "A cheap combo with Old Town and the Blue Mosque, a version with the Museum of the Future, a Miracle Garden and Global Village combo, or a pairing with The View at the Palm: an honest comparison of Dubai Frame tours.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788867971/asiabylocals/tours/dubai-frame-tickets-with-old-town-creek-and-blue-mosque-tour/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Dubai Frame tour pairs the entry ticket with Old Dubai, the Creek, and the Blue Mosque, since the Frame itself is a relatively quick visit, mostly the elevator ride and the glass-floor sky bridge, and this version makes the most of the trip by adding nearby old-city sightseeing.",
            tourCard: { slug: "dubai-frame-tickets-with-old-town-creek-and-blue-mosque-tour", title: "Dubai Frame Tickets with Old Town, Creek and Blue Mosque Tour", description: "Dubai Frame entry tickets combined with Old Town, the Creek, and the Blue Mosque.", price: "From $35", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788867971/asiabylocals/tours/dubai-frame-tickets-with-old-town-creek-and-blue-mosque-tour/img1.jpg" },
          },
          {
            title: "If you want it with the Museum of the Future",
            content: "This version pairs the Frame with Burj Al Arab views and the Museum of the Future, worth it for travelers who want to cover two of Dubai's most photographed modern landmarks in one booking.",
            tourCard: { slug: "dubai-future-museum-burj-al-arab-and-dubai-frame", title: "Dubai: Future Museum, Burj Al Arab, and Dubai Frame Tour", description: "A tour combining the Museum of the Future, Burj Al Arab, and the Dubai Frame.", price: "From $65", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-539600/img0/1600.webp" },
          },
          {
            title: "If you want gardens added",
            content: "This version combines the Frame with Miracle Garden and Global Village options, worth it for travelers who want a broader sampler of Dubai's attractions rather than a single stop.",
            tourCard: { slug: "dubai-miracle-garden-global-village-dubai-frame-op", title: "Dubai: Miracle Garden, Global Village, & Dubai Frame Options", description: "A tour combining Miracle Garden, Global Village, and the Dubai Frame.", price: "From $91", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-540443/img0/1600.webp" },
          },
          {
            title: "If you want it paired with The View at the Palm",
            content: "This version combines the Frame with The View at the Palm, Dubai's other major observation deck, worth it for travelers who want two different skyline perspectives in one day.",
            tourCard: { slug: "dubai-dubai-frame-and-the-view-at-the-palm", title: "Dubai: Dubai Frame and The View at The Palm with Transfer", description: "A tour combining the Dubai Frame and The View at the Palm.", price: "From $392", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1483831/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "The Frame sits between Old and New Dubai, framing both skylines in one view, so pairing it with Old Dubai sightseeing makes efficient use of the location. Afternoon visits catch better light for photos from the glass-floor bridge." },
        ],
        faqs: [
          { q: "What is the best Dubai Frame tour?", a: "A combo with Old Dubai and the Blue Mosque suits most visitors; add the Museum of the Future or gardens for a fuller day." },
          { q: "How long does a Dubai Frame visit take?", a: "The Frame itself is a relatively quick visit, mostly the elevator ride and glass-floor bridge, so most tours pair it with other nearby sights." },
          { q: "What makes the Dubai Frame special?", a: "It frames both Old and New Dubai's skylines in a single view from its elevated glass-floor bridge." },
        ],
      };

    case "is-atlantis-aquaventure-worth-it-dubai":
      return {
        title: "Is Atlantis Aquaventure Worth It in Dubai?",
        description: "An honest look at Atlantis Aquaventure, one of the region's largest water parks, with record-breaking slides and a private beach.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-651147/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Aquaventure is one of the region's largest water parks, with record-breaking slides and a private beach attached to the Atlantis resort, a genuine full-day theme-park alternative to Dubai's malls and desert tours, especially good for families.",
            tourCard: { slug: "dubai-atlantis-aquaventure-tickets-with-hotel-tran", title: "Dubai Atlantis Aquaventure Tickets with Hotel Transfer", description: "Entry tickets to Atlantis Aquaventure water park with hotel transfer.", price: "From $461", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-651147/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The price is steep but includes a full day of access — budget the whole day here rather than treating it as a quick stop to get full value.",
          },
        ],
        faqs: [
          { q: "Is Atlantis Aquaventure worth it in Dubai?", a: "Yes, especially for families, as one of the region's largest water parks with record-breaking slides and a private beach." },
        ],
      };

    case "is-abu-dhabi-day-trip-worth-it-dubai":
      return {
        title: "Is the Abu Dhabi Day Trip Worth It from Dubai?",
        description: "An honest look at the Abu Dhabi day trip with the Grand Mosque and a theme park, reaching the UAE capital's biggest landmarks in one day.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788892174/asiabylocals/tours/abu-dhabi-day-trip-from-dubai-with-grand-mosque-and-a-theme-park/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Abu Dhabi's Sheikh Zayed Grand Mosque is one of the most architecturally significant mosques in the world, and pairing it with a theme park stop gives a genuine mix of culture and entertainment in a single day trip from Dubai.",
            tourCard: { slug: "abu-dhabi-day-trip-from-dubai-with-grand-mosque-and-a-theme-park", title: "Abu Dhabi Day Trip from Dubai with Grand Mosque and a Theme Park", description: "A day trip to Abu Dhabi covering the Grand Mosque and a theme park.", price: "From $124", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788892174/asiabylocals/tours/abu-dhabi-day-trip-from-dubai-with-grand-mosque-and-a-theme-park/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly for the Grand Mosque visit — full-length clothing is required and robes are available to borrow if needed." ,
          },
        ],
        faqs: [
          { q: "Is an Abu Dhabi day trip worth it from Dubai?", a: "Yes, for one of the world's most architecturally significant mosques paired with genuine entertainment, all in a single day." },
        ],
      };

    case "is-hot-air-balloon-worth-it-dubai":
      return {
        title: "Is the Dubai Sunrise Hot Air Balloon Tour Worth It?",
        description: "An honest look at the sunrise hot air balloon tour over the Dubai desert.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/25663a730df9eab6d7617ac8f8a3fd1cffa4a502b88fd719b90d83df5e9fdaeb.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Floating silently over the desert dunes at sunrise gives a genuinely different perspective than any ground-based safari, and the calm, gentle flight contrasts sharply with the adrenaline-focused dune bashing most desert tours emphasize.",
            tourCard: { slug: "dubai-sunrise-hot-air-balloon-tour-over-the-desert", title: "Dubai Sunrise Hot Air Balloon Tour over the Desert", description: "A sunrise hot air balloon tour over the Dubai desert.", price: "From $364", duration: "4 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/25663a730df9eab6d7617ac8f8a3fd1cffa4a502b88fd719b90d83df5e9fdaeb.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This requires a genuinely early pre-dawn start to catch the right wind conditions and sunrise timing — plan your night before accordingly.",
          },
        ],
        faqs: [
          { q: "Is the Dubai hot air balloon tour worth it?", a: "Yes, floating silently over the dunes at sunrise gives a genuinely different, calmer perspective than ground-based desert safaris." },
        ],
      };

    case "is-museum-of-the-future-tour-worth-it-dubai":
      return {
        title: "Is the Skip-the-Line Museum of the Future Private Tour Worth It?",
        description: "An honest look at the private skip-the-line tour of Dubai's Museum of the Future.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0f654dd34bfc99fa22892ece19460b9a99e1bfe6162916dc5b432d38985534c2.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "The Museum of the Future is one of Dubai's most popular attractions with genuinely long queues, so skip-the-line access with a private guide saves real time and adds context to its immersive, speculative exhibits.",
            tourCard: { slug: "skip-the-line-museum-of-the-future-dubai-private", title: "Skip-the-Line Museum of the Future Private Tour", description: "A private skip-the-line tour of the Museum of the Future in Dubai.", price: "From $467", duration: "2 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0f654dd34bfc99fa22892ece19460b9a99e1bfe6162916dc5b432d38985534c2.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This is priced as a premium private experience specifically to avoid the museum's famously long public queues.",
          },
        ],
        faqs: [
          { q: "Is the Museum of the Future private tour worth it in Dubai?", a: "Yes, skip-the-line access saves real time at one of Dubai's most popular, longest-queued attractions." },
        ],
      };

    case "is-flying-dress-experience-worth-it-dubai":
      return {
        title: "Is the Flying Dress Experience Worth It in Dubai?",
        description: "An honest look at the flying dress photoshoot experience in Dubai, a dramatic desert or city backdrop photo session.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/349fc3e15f4e08a1f81184c1986cf872af003291c8efbc18da3975f3e3469280.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Wearing a dramatic, oversized flowing dress for a professionally shot photoshoot against Dubai's desert or skyline backdrop gives genuinely striking, shareable photos that are hard to replicate with a standard tourist snapshot.",
            tourCard: { slug: "the-ultimate-flying-dress-experience-in-dubai", title: "The Ultimate Flying Dress Experience in Dubai", description: "A flying dress photoshoot experience in Dubai.", price: "From $478", duration: "3 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/349fc3e15f4e08a1f81184c1986cf872af003291c8efbc18da3975f3e3469280.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "This is priced as a genuine premium photoshoot experience, so it suits travelers specifically wanting professional, shareable photos as a souvenir.",
          },
        ],
        faqs: [
          { q: "Is the flying dress experience worth it in Dubai?", a: "Yes, for genuinely striking, shareable photos against Dubai's desert or skyline backdrop, hard to replicate with a standard snapshot." },
        ],
      };

    case "is-hatta-bab-al-shams-tour-worth-it-dubai":
      return {
        title: "Is the Hatta Mountains & Bab Al Shams Sunset Tour Worth It?",
        description: "An honest look at the private tour combining Hatta's mountains with a Bab Al Shams desert sunset.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3350822e23da1ba6688c8deee6a09a39247856f741de02213b2f973d920d0b64.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing Hatta's rugged mountain scenery, genuinely different from Dubai's urban skyline, with a sunset stop at the desert resort area of Bab Al Shams gives this day two distinct, photogenic landscapes without needing separate trips.",
            tourCard: { slug: "dubai-private-hatta-mountains-bab-al-shams-sunset", title: "Dubai Private Hatta Mountains & Bab Al Shams Sunset Tour", description: "A private tour combining Hatta's mountains with a Bab Al Shams desert sunset.", price: "From $519", duration: "10 hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/3350822e23da1ba6688c8deee6a09a39247856f741de02213b2f973d920d0b64.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A full day commitment, so plan for significant drive time between the mountains and the desert sunset stop.",
          },
        ],
        faqs: [
          { q: "Is the Hatta Mountains and Bab Al Shams tour worth it from Dubai?", a: "Yes, it combines two genuinely distinct, photogenic landscapes — mountains and desert — without needing separate trips." },
        ],
      };

    case "is-museum-of-illusions-worth-it-dubai":
      return {
        title: "Is the Museum of Illusions Worth It in Dubai?",
        description: "An honest look at the Museum of Illusions in Dubai, an interactive optical-illusion attraction.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788894531/asiabylocals/tours/museum-of-illusions-dubai-entry-ticket/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a genuinely fun, air-conditioned indoor break from Dubai's heat and outdoor sightseeing, with interactive rooms built for photos — a good pick specifically for families and kids, less essential for travelers short on time who want only the city's headline sights.",
            tourCard: { slug: "museum-of-illusions-dubai-entry-ticket", title: "Museum of Illusions Dubai Entry Ticket", description: "Entry ticket to the Museum of Illusions in Dubai.", price: "From $32", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788894531/asiabylocals/tours/museum-of-illusions-dubai-entry-ticket/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good midday break during the hottest part of the day, since it's entirely indoors and air-conditioned.",
          },
        ],
        faqs: [
          { q: "Is the Museum of Illusions worth it in Dubai?", a: "Yes, especially for families and kids wanting a fun indoor break from the heat — less essential if you're tight on time for headline sights." },
        ],
      };

    case "is-old-city-abra-ride-tour-worth-it-dubai":
      return {
        title: "Is the Dubai Old City Walking Tour with Abra Ride Worth It?",
        description: "An honest look at the Dubai Old City walking tour paired with a traditional abra boat ride across the Creek.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-531518/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Walking through Old Dubai's souks and historic Al Fahidi district before crossing the Creek on a traditional wooden abra boat gives genuine contrast to the city's modern skyline, and the abra ride itself is one of the cheapest, most authentic experiences in Dubai.",
            tourCard: { slug: "dubai-old-city-walking-tour-with-abra-ride", title: "Dubai: Old City Walking Tour with Abra Ride", description: "A walking tour of Old Dubai with a traditional abra boat ride.", price: "From $33", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-531518/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable shoes for the souk walking portion, and bring cash for the markets if you want to shop for spices or textiles.",
          },
        ],
        faqs: [
          { q: "Is the Old City walking tour with abra ride worth it in Dubai?", a: "Yes, it's a genuine, affordable contrast to Dubai's modern skyline, and the abra ride itself is one of the city's most authentic experiences." },
        ],
      };

    case "is-camel-farm-tour-worth-it-dubai":
      return {
        title: "Is the Guided Camel Farm Tour and Milk Tasting Worth It in Dubai?",
        description: "An honest look at the guided camel farm tour with camel milk tasting at Camelicious in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1258559/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Visiting a working camel farm and tasting fresh camel milk gives genuine insight into a real local industry, distinct from the brief camel-ride photo-op most desert safaris offer — worth it specifically for travelers curious about how camel milk and dairy products are actually produced.",
            tourCard: { slug: "dubai-guided-camel-farm-tourcamel-milk-tasting-cam", title: "Dubai: Guided Camel Farm Tour+Camel Milk Tasting-Camelicious", description: "A guided tour of a working camel farm with camel milk tasting.", price: "From $47", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1258559/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Try the flavored camel milk products if offered — they're genuinely different from the plain milk and a good way to see the dairy's range.",
          },
        ],
        faqs: [
          { q: "Is the camel farm tour worth it in Dubai?", a: "Yes, for genuine insight into a real working dairy industry, distinct from the brief camel-ride photo stop on most desert safaris." },
        ],
      };

    case "is-marina-yacht-breakfast-bbq-tour-worth-it-dubai":
      return {
        title: "Is the Dubai Marina Yacht Tour with Breakfast or Barbecue Worth It?",
        description: "An honest look at the Dubai Marina yacht tour with an onboard breakfast or barbecue option.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788878405/asiabylocals/tours/dubai-marina-yacht-tour-with-breakfast-or-barbecue/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Bundling a meal into a Marina yacht cruise is a genuinely good value way to combine sightseeing with food in one booking, seeing the Marina skyline, JBR, and the Palm from the water while eating rather than arranging the two separately.",
            tourCard: { slug: "dubai-marina-yacht-tour-with-breakfast-or-barbecue", title: "Dubai Marina Yacht Tour with Breakfast or Barbecue", description: "A Dubai Marina yacht tour with an onboard breakfast or barbecue.", price: "From $33", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788878405/asiabylocals/tours/dubai-marina-yacht-tour-with-breakfast-or-barbecue/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Pick the breakfast option for a relaxed morning cruise, or the barbecue option for a longer, more social evening on the water.",
          },
        ],
        faqs: [
          { q: "Is the Marina yacht tour with breakfast or barbecue worth it in Dubai?", a: "Yes, it's a good-value way to combine Marina sightseeing with a meal in one booking rather than arranging them separately." },
        ],
      };

    case "is-tanoura-dance-dinner-cruise-worth-it-dubai":
      return {
        title: "Is the Dinner Cruise with Tanoura Dance Show Worth It in Dubai?",
        description: "An honest look at the dinner cruise with Tanoura dance show in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1226439/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Tanoura dance is a genuine, visually striking spinning-skirt folk performance distinct from the belly-dance shows most dinner cruises feature — worth it specifically if you want a cruise with a different, less generic entertainment act, at a notably lower price than many Marina dinner cruises.",
            tourCard: { slug: "dubai-dinner-cruise-with-tanoura-dance-show", title: "Dubai: Dinner Cruise with Tanoura Dance Show", description: "A dinner cruise featuring a traditional Tanoura dance performance.", price: "From $28", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1226439/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm the exact cruise route and creek vs. marina departure point with your operator before booking — budget cruises at this price point vary on this detail.",
          },
        ],
        faqs: [
          { q: "Is the dinner cruise with Tanoura dance show worth it in Dubai?", a: "Yes, for a budget-friendly cruise with a genuinely different folk performance than the usual belly-dance act." },
        ],
      };

    case "is-queen-elizabeth-2-heritage-tour-worth-it-dubai":
      return {
        title: "Is the Queen Elizabeth 2 Heritage Tour Worth It in Dubai?",
        description: "An honest look at the Queen Elizabeth 2 heritage tour in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1367357/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The QE2 is a permanently docked former ocean liner turned into a floating heritage hotel and museum in Dubai's port — worth it for travelers interested in maritime history and classic ocean-liner design, a genuinely different attraction from the city's modern skyline sights.",
            tourCard: { slug: "dubai-queen-elizabeth-2-heritage-tour-with-entry-t", title: "Dubai: Queen Elizabeth 2 Heritage Tour with Entry Ticket", description: "A heritage tour and entry ticket for the QE2 ocean liner in Dubai.", price: "From $41", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1367357/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The ship is docked at Mina Rashid port — check transport options there in advance since it's away from the main downtown sightseeing areas.",
          },
        ],
        faqs: [
          { q: "Is the Queen Elizabeth 2 heritage tour worth it in Dubai?", a: "Yes, if you're interested in maritime or ocean-liner history — it's a genuinely different kind of attraction from Dubai's usual modern sights." },
        ],
      };

    case "is-chillout-ice-lounge-worth-it-dubai":
      return {
        title: "Is the Chillout Ice Lounge Worth It in Dubai?",
        description: "An honest look at the Chillout Ice Lounge entry ticket in Dubai.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e967e41cd8022066711acdbf1082bee8f098f6d505e89c5f83e7a8fd8155007d.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "An entire lounge built from ice, with ice furniture and sculptures kept well below freezing, included hot drinks and chocolate to go with the provided cold-weather gear — worth it as a short, novel break from Dubai's heat rather than a full afternoon activity.",
            tourCard: { slug: "dubai-chillout-ice-lounge-entry-ticket-hot", title: "Dubai: Chillout Ice Lounge Entry Ticket + Hot Drinks/Choco", description: "Entry ticket to the Chillout Ice Lounge with hot drinks and chocolate.", price: "From $36", duration: "1 hour", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/e967e41cd8022066711acdbf1082bee8f098f6d505e89c5f83e7a8fd8155007d.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Dress in layers you can remove easily afterward — the temperature contrast stepping back outside into Dubai's heat is significant.",
          },
        ],
        faqs: [
          { q: "Is the Chillout Ice Lounge worth it in Dubai?", a: "Yes, as a quick, novel break from the heat, though it's a short visit rather than a half-day activity." },
        ],
      };

    case "is-al-marmoom-oasis-high-tea-worth-it-dubai":
      return {
        title: "Is the Al Marmoom Oasis Desert Afternoon High Tea Worth It in Dubai?",
        description: "An honest look at the Al Marmoom Oasis desert afternoon high tea experience in Dubai.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Set at the Al Marmoom conservation reserve rather than the busier commercial desert camps, this pairs a quieter oasis desert setting with a proper afternoon high tea spread — worth it for travelers wanting a calmer, more scenic desert experience during daylight rather than the typical evening dune-bashing-and-BBQ format.",
            tourCard: { slug: "al-marmoom-oasis-desert-afternoon-high-tea", title: "Al Marmoom Oasis Desert Afternoon High Tea", description: "An afternoon high tea experience at the Al Marmoom desert oasis.", price: "From $56", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Go for the late-afternoon slot if offered, so the high tea runs into softer light over the oasis rather than full midday sun.",
          },
        ],
        faqs: [
          { q: "Is the Al Marmoom Oasis high tea worth it in Dubai?", a: "Yes, for a calmer, more scenic alternative to the typical evening desert safari with dune bashing and a BBQ." },
        ],
      };

    case "is-storm-coaster-worth-it-dubai":
      return {
        title: "Is the Dubai Storm Coaster Worth It?",
        description: "An honest look at The Storm Coaster ride ticket in Dubai.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This high-speed coaster ride gives a quick adrenaline hit that's genuinely different from Dubai's usual sightseeing pace, worth it specifically for thrill-seekers wanting a short, intense activity between calmer cultural or shopping stops.",
            tourCard: { slug: "dubai-the-storm-coaster", title: "Dubai: The Storm Coaster", description: "A ride ticket for The Storm Coaster in Dubai.", price: "From $32", duration: "2 minutes", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Secure loose items like phones and sunglasses before the ride — it moves fast and loose belongings can be lost.",
          },
        ],
        faqs: [
          { q: "Is the Storm Coaster worth it in Dubai?", a: "Yes, for thrill-seekers wanting a short, intense adrenaline hit between calmer sightseeing activities." },
        ],
      };

    case "is-aya-universe-worth-it-dubai":
      return {
        title: "Is AYA Universe Worth It in Dubai?",
        description: "An honest look at the AYA Universe entry ticket in Dubai.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "AYA Universe is an immersive, visually striking indoor attraction built for photos and a different kind of sensory experience than Dubai's outdoor landmarks, worth it specifically for travelers wanting a modern, Instagram-friendly break from the heat.",
            tourCard: { slug: "aya-universe-dubai-entry-ticket", title: "AYA Universe Dubai Entry Ticket", description: "An entry ticket to AYA Universe in Dubai.", price: "From $48", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "A good midday break during the hottest part of the day, since it's entirely indoor and air-conditioned.",
          },
        ],
        faqs: [
          { q: "Is AYA Universe worth it in Dubai?", a: "Yes, for a modern, visually striking indoor break from the heat and Dubai's usual outdoor sightseeing." },
        ],
      };

    case "is-jetski-burj-arab-worth-it-dubai":
      return {
        title: "Is the Jetski to Burj Al Arab and Atlantis Tour Worth It in Dubai?",
        description: "An honest look at the jetski tour to Burj Al Arab and Atlantis in Dubai, with photos and videos included.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding a jetski past Burj Al Arab and Atlantis gives a genuinely different, active angle on Dubai's coastal landmarks than a standard boat cruise, worth it specifically for travelers wanting adrenaline alongside the skyline views, with photos and videos included to prove it.",
            tourCard: { slug: "dubai-jetski-to-burj-arab-atlantis-with-photos-and", title: "Dubai: Jetski to Burj Arab-Atlantis with Photos and Videos", description: "A jetski tour past Burj Al Arab and Atlantis, with photos and videos included.", price: "From $39", duration: "30 minutes", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a change of clothes, since you'll get wet, and confirm whether a driving license or brief training is required beforehand.",
          },
        ],
        faqs: [
          { q: "Is the jetski to Burj Al Arab and Atlantis tour worth it in Dubai?", a: "Yes, for travelers wanting an active, adrenaline-filled way to see the coastal landmarks, with photos and videos included." },
        ],
      };

    case "is-house-of-hype-worth-it-dubai":
      return {
        title: "Is the House of Hype Dubai Mall Entry Ticket Worth It?",
        description: "An honest look at the House of Hype entry ticket at Dubai Mall.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "House of Hype is an interactive, streetwear-and-pop-culture-themed attraction inside Dubai Mall, worth it specifically for younger travelers and social-media-minded visitors wanting a trendy, photogenic indoor stop while already at the mall.",
            tourCard: { slug: "house-of-hype-dubai-mall-entry-ticket", title: "House of Hype Dubai Mall Entry Ticket", description: "An entry ticket to House of Hype inside Dubai Mall.", price: "From $47", duration: "Flexible", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788902350/asiabylocals/tours/al-marmoom-oasis-desert-afternoon-high-tea/img1.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Pair it with other Dubai Mall attractions on the same trip to make the most of being in the building already.",
          },
        ],
        faqs: [
          { q: "Is House of Hype worth it in Dubai?", a: "Yes, specifically for younger or social-media-minded travelers wanting a trendy, photogenic stop while already at Dubai Mall." },
        ],
      };

    case "is-ferrari-rental-worth-it-dubai":
      return {
        title: "Is the Ferrari 12Cilindri 1-Day Rental Worth It in Dubai?",
        description: "An honest look at the Ferrari 12Cilindri 1-day rental with no deposit required in Dubai.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f73a3923c55c80e0fd9997de0c5b2729c7d474404423a888ce9977d16cd2d143.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Dubai's wide, well-maintained roads are genuinely one of the best places to drive a supercar for a day, and a no-deposit rental removes the usual friction of a self-drive luxury rental, worth it for travelers wanting the experience itself rather than a photo op.",
            tourCard: { slug: "dubai-ferrari-12cilindri-1-day-rental-no-deposit", title: "Dubai: Ferrari 12Cilindri 1-Day Rental, No Deposit Required", description: "A 1-day Ferrari 12Cilindri rental in Dubai with no deposit required.", price: "From $10828", duration: "1 day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/f73a3923c55c80e0fd9997de0c5b2729c7d474404423a888ce9977d16cd2d143.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Confirm the mileage allowance and insurance terms before driving off, since supercar rentals often cap daily mileage.",
          },
        ],
        faqs: [
          { q: "Is the Ferrari rental worth it in Dubai?", a: "Yes, for travelers wanting the actual driving experience on Dubai's excellent roads, not just a photo with the car." },
        ],
      };

    case "is-zerzura-buggy-dinner-worth-it-dubai":
      return {
        title: "Is the Zerzura Buggy Experience and Private Dinner Worth It from Dubai?",
        description: "An honest look at the Zerzura buggy experience with private dinner from Dubai.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d6cc2815d8256dfe994cb86480971452c822d7611a1811e6fee38439e19ec960.jpeg",
        sections: [
          {
            title: "The Short Answer",
            content: "Driving a buggy through the desert dunes followed by a private dinner setup gives a more active, intimate version of the standard desert safari, worth it for travelers wanting hands-on dune driving rather than riding as a passenger in a 4x4.",
            tourCard: { slug: "from-dubai-zerzura-buggy-experience-private-dinner", title: "From Dubai: Zerzura Buggy Experience + Private Dinner", description: "A desert buggy experience with a private dinner setup from Dubai.", price: "From $1204", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/d6cc2815d8256dfe994cb86480971452c822d7611a1811e6fee38439e19ec960.jpeg" },
          },
          {
            title: "Practical Tips",
            content: "Ask whether a driving license is required to pilot the buggy yourself versus riding as a passenger.",
          },
        ],
        faqs: [
          { q: "Is the Zerzura buggy experience and private dinner worth it from Dubai?", a: "Yes, for travelers wanting hands-on dune driving rather than just riding along in a standard desert safari." },
        ],
      };

    case "is-russian-bathhouse-worth-it-dubai":
      return {
        title: "Is the Private VIP Authentic Russian Bathhouse Experience Worth It in Dubai?",
        description: "An honest look at the private VIP authentic Russian bathhouse experience in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1214829/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Dubai has a genuine authentic Russian bathhouse (banya) scene given its large Russian-speaking expat community, and a private VIP session gives real steam, platza treatment and plunge pool rituals rather than a generic spa package, worth it for travelers curious about the tradition.",
            tourCard: { slug: "dubai-private-vip-authentic-russian-bathhouse-expe", title: "Dubai: Private VIP Authentic Russian Bathhouse Experience", description: "A private VIP authentic Russian bathhouse experience in Dubai.", price: "From $1841", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1214829/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask about the platza (oak leaf) treatment specifically, since it's the signature part of an authentic banya session.",
          },
        ],
        faqs: [
          { q: "Is the Russian bathhouse experience worth it in Dubai?", a: "Yes, for travelers curious about an authentic banya tradition that's genuinely well-established in Dubai, not a generic spa package." },
        ],
      };

    case "is-donut-ride-water-sports-worth-it-dubai":
      return {
        title: "Is the Donut Ride Water Sports Adventure Worth It in Dubai?",
        description: "An honest look at the donut ride water sports adventure with transfers in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1061797/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Getting towed on an inflatable donut behind a speedboat is a genuinely fun, low-skill water activity that works for groups and families alike, worth it for travelers wanting a quick adrenaline burst on the water without the commitment of jetskiing or diving.",
            tourCard: { slug: "dubai-donut-ride-water-sports-adventure-with-trans", title: "Dubai: Donut Ride Water Sports Adventure with Transfers", description: "A donut ride water sports adventure with hotel transfers in Dubai.", price: "From $2296", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1061797/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Secure loose items and sunglasses before the ride, since the donut tow can be a genuinely bumpy, splashy experience.",
          },
        ],
        faqs: [
          { q: "Is the donut ride water sports adventure worth it in Dubai?", a: "Yes, for a quick, low-skill, genuinely fun water activity that works well for groups and families." },
        ],
      };

    case "is-burj-khalifa-proposal-vow-renewal-worth-it-dubai":
      return {
        title: "Is the Burj Khalifa Proposal, Anniversary & Vow Renewal Package Worth It?",
        description: "An honest look at the Burj Khalifa proposal, anniversary, and vow renewal package in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-414565/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Arranging a proposal, anniversary celebration, or vow renewal at the top of the world's tallest building gives a genuinely dramatic backdrop that no other venue in Dubai can match, worth it for couples wanting the moment to feel unmistakably special rather than just photogenic.",
            tourCard: { slug: "dubai-burj-khalifa-proposal-anniversary-vow-renewa", title: "Dubai: Burj Khalifa Proposal, Anniversary & Vow Renewal", description: "A proposal, anniversary, or vow renewal package at the top of Burj Khalifa.", price: "From $6676", duration: "6.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-414565/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book well in advance and confirm exactly what's included, since packages at this price point vary widely on photography, decor, and timing flexibility.",
          },
        ],
        faqs: [
          { q: "Is the Burj Khalifa proposal and vow renewal package worth it?", a: "Yes, for couples wanting an unmistakably dramatic, unforgettable setting rather than just a photogenic city backdrop." },
        ],
      };

    case "is-virtual-swiss-alps-tour-worth-it-dubai":
      return {
        title: "Is the Virtual Swiss Alps Tour Interactive Experience Worth It in Dubai?",
        description: "An honest look at the Virtual Swiss Alps interactive video tour experience in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1462999/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "An interactive virtual experience transporting visitors to the Swiss Alps is a genuinely novel indoor activity distinct from anything else in Dubai's usual desert-and-skyline lineup, worth it for travelers wanting a quick, air-conditioned diversion with a different kind of visual spectacle.",
            tourCard: { slug: "virtual-swiss-alps-tour-interactive-video-experien", title: "Virtual Swiss Alps Tour: Interactive Video Experience", description: "An interactive virtual video experience simulating a tour of the Swiss Alps.", price: "From $1615", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1462999/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Treat this as a novelty indoor activity rather than a substitute for Dubai's outdoor desert experiences — it's a different kind of attraction entirely.",
          },
        ],
        faqs: [
          { q: "Is the Virtual Swiss Alps tour worth it in Dubai?", a: "Yes, for travelers wanting a genuinely novel, air-conditioned diversion distinct from the usual desert-and-skyline activities." },
        ],
      };

    case "is-nest-by-sonara-luxury-desert-worth-it-dubai":
      return {
        title: "Is The Nest by Sonara Luxury Overnight Desert Experience Worth It?",
        description: "An honest look at The Nest by Sonara luxury overnight desert experience in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1099758/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "An 18-hour luxury overnight stay in the desert with high-end accommodation goes well beyond a standard desert safari's few hours, worth it for travelers wanting a genuinely immersive, upscale desert night rather than a quick dinner-and-dune-bashing stop.",
            tourCard: { slug: "the-nest-by-sonara-luxury-overnight-desert-experie", title: "The Nest by Sonara: Luxury Overnight Desert Experience Dubai", description: "An 18-hour luxury overnight desert experience in Dubai.", price: "From $1995", duration: "18 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1099758/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack warm layers for the overnight stay, since desert temperatures drop sharply after dark even in warmer months.",
          },
        ],
        faqs: [
          { q: "Is The Nest by Sonara luxury overnight desert experience worth it?", a: "Yes, for travelers wanting a genuinely immersive, upscale desert night, well beyond a standard few-hour safari." },
        ],
      };

    case "is-platinum-conservation-drive-al-maha-worth-it-dubai":
      return {
        title: "Is the Platinum Conservation Drive and Breakfast at Al Maha Worth It?",
        description: "An honest look at the Platinum Conservation Drive and breakfast at Al Maha in Dubai.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-32154/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A guided conservation drive through the protected Al Maha reserve followed by breakfast gives genuine access to desert wildlife and landscape conservation work that standard dune-bashing safaris don't cover, worth it for travelers with a real interest in the desert's ecology.",
            tourCard: { slug: "dubai-platinum-conservation-drive-and-breakfast-at", title: "DUBAI: Platinum Conservation Drive and Breakfast at Al Maha", description: "A conservation drive through the Al Maha reserve with breakfast included.", price: "From $1105", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-32154/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go early morning, since wildlife sightings and the desert light are both best in the first hours after sunrise.",
          },
        ],
        faqs: [
          { q: "Is the Platinum Conservation Drive and Al Maha breakfast worth it?", a: "Yes, for travelers with a genuine interest in desert ecology and conservation, beyond standard dune-bashing safaris." },
        ],
      };

    case "is-floating-sky-dining-worth-it-dubai":
      return {
        title: "Is Floating Sky Dining Worth It in Dubai?",
        description: "An honest look at Dubai's floating sky dining experience with hotel transfers, an elevated dinner table suspended above the ground.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1389564/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Dining at a table genuinely suspended in the air over the city skyline is a real novelty experience distinct from Dubai's usual rooftop restaurants, worth it specifically for travelers wanting a dramatic, photo-worthy evening rather than just a nice view from a fixed terrace.",
            tourCard: { slug: "dubai-floating-sky-dining-with-hotel-transfers", title: "Dubai: Floating Sky Dining with Hotel Transfers", description: "A floating sky dining experience suspended above the ground with hotel transfers included.", price: "From $1183", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1389564/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is priced as a genuine once-in-a-trip splurge, so it's worth it specifically for a special occasion rather than a casual dinner out.",
          },
        ],
        faqs: [
          { q: "Is floating sky dining worth it in Dubai?", a: "Yes, for a genuinely dramatic, once-in-a-trip novelty experience, distinct from Dubai's usual rooftop restaurant dining." },
        ],
      };

    case "is-skyline-pool-palm-observatory-worth-it-dubai":
      return {
        title: "Is the Skyline Pool Experience & Palm Observatory Worth It in Dubai?",
        description: "An honest look at Dubai's hosted skyline pool experience paired with the Palm Observatory, combining a rooftop pool day with panoramic views.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1249566/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining a hosted rooftop pool experience with access to the Palm Observatory's panoramic views gives a genuinely relaxed, resort-style day with real sightseeing value built in, worth it for travelers wanting a poolside break that still delivers skyline views.",
            tourCard: { slug: "dubai-hosted-skyline-pool-experience-palm-observat", title: "Dubai: Hosted Skyline Pool Experience & Palm Observatory", description: "A hosted skyline pool experience combined with Palm Observatory access in Dubai.", price: "From $761", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1249566/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring sun protection and plan to stay the full session, since the genuine value here comes from relaxing poolside rather than rushing through for photos.",
          },
        ],
        faqs: [
          { q: "Is the skyline pool experience and Palm Observatory worth it in Dubai?", a: "Yes, for a genuinely relaxed resort-style day that still delivers real panoramic skyline views, rather than choosing between a pool day or sightseeing." },
        ],
      };

    case "is-umm-al-quwain-horseback-worth-it-dubai":
      return {
        title: "Is the Umm Al Quwain Beach Horseback Ride Worth It from Dubai?",
        description: "An honest look at the exclusive beach horseback ride in Umm Al Quwain, a quieter emirate outside Dubai's usual sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1260396/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding a horse along Umm Al Quwain's quiet coastline gives a genuinely different, much less crowded beach experience than anything along Dubai's own Marina or JBR beaches, worth it for travelers wanting a real escape from the city's density.",
            tourCard: { slug: "umm-al-quwain-exclusive-beach-horseback-ride", title: "Umm Al Quwain: Exclusive Beach Horseback Ride", description: "An exclusive beach horseback ride in Umm Al Quwain, outside Dubai.", price: "From $738", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1260396/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior riding experience is strictly required, but confirm skill level expectations with the operator beforehand since this runs along open beach rather than a controlled arena.",
          },
        ],
        faqs: [
          { q: "Is the Umm Al Quwain beach horseback ride worth it from Dubai?", a: "Yes, for a genuinely quieter, much less crowded beach experience than Dubai's own Marina or JBR beaches." },
        ],
      };

    case "is-arte-museum-worth-it-dubai":
      return {
        title: "Is ARTE MUSEUM Worth It in Dubai?",
        description: "An honest look at ARTE MUSEUM in Dubai, an immersive digital art experience with transfers included.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1478320/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "ARTE MUSEUM's large-scale projected digital art installations give a genuinely immersive, photogenic experience distinct from Dubai's traditional museums, worth it for travelers wanting a modern, visually striking indoor activity, especially during the hottest parts of the day.",
            tourCard: { slug: "dubai-arte-museum-tickets-with-private-gmc-yukon-t", title: "Dubai: ARTE MUSEUM Tickets with Private GMC Yukon Transfer", description: "Tickets to ARTE MUSEUM's immersive digital art installations with private transfer.", price: "From $550", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1478320/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A genuinely good midday option when outdoor desert or beach activities are at their hottest and least comfortable.",
          },
        ],
        faqs: [
          { q: "Is ARTE MUSEUM worth it in Dubai?", a: "Yes, for a genuinely immersive, modern digital art experience, and a good indoor option during the hottest parts of the day." },
        ],
      };

    case "is-dinosaurs-odyssey-vr-worth-it-dubai":
      return {
        title: "Is Dinosaurs Odyssey VR & Fossil Museum Worth It in Dubai?",
        description: "An honest look at Dubai's Dinosaurs Odyssey VR and fossil museum experience, a family-friendly indoor attraction.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/uae-1481089/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining a real fossil museum collection with an immersive VR dinosaur experience gives genuinely engaging content for both kids and adults, worth it specifically for families looking for an indoor activity that's more substantial than a typical theme-park attraction.",
            tourCard: { slug: "dubai-dinosaurs-odyssey-vr-fossil-museum-with-gmc-", title: "Dubai: Dinosaurs Odyssey VR & Fossil Museum with GMC YUKON", description: "A VR dinosaur experience paired with a fossil museum, with transfer included.", price: "From $550", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/uae-1481089/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A genuinely good family pick for a hot afternoon, combining real educational content with the VR novelty kids will enjoy.",
          },
        ],
        faqs: [
          { q: "Is Dinosaurs Odyssey VR and the fossil museum worth it in Dubai?", a: "Yes, for families wanting a genuinely engaging indoor activity combining real fossils with an immersive VR dinosaur experience." },
        ],
      };

    case "is-lamborghini-experience-worth-it-dubai":
      return {
        title: "Is the Dubai Lamborghini Experience Worth It?",
        description: "An honest look at Dubai's $2,185 Lamborghini driving experience through the city.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Worth it specifically if driving a Lamborghini through Dubai's skyline is on your bucket list — this isn't a guided tour so much as a self-drive experience, with the city's backdrop as the appeal.",
            tourCard: { slug: "experience-dubai-in-a-lamborghini", title: "Experience Dubai in a Lamborghini", description: "A self-drive Lamborghini experience through Dubai.", price: "From $2,185", duration: "A few hours", image: IMG },
          },
          {
            title: "What You Actually Get",
            content: "You get behind the wheel of a Lamborghini for a set duration, driving routes that typically pass Dubai's most photogenic skyline and waterfront spots — a self-drive thrill rather than a chauffeured sightseeing tour.",
          },
          {
            title: "Who It's For",
            content: "Best for car enthusiasts with a valid license who want the driving experience itself, not travelers looking for a guided city tour.",
          },
          {
            title: "Practical Tips",
            content: "Check license, age, and deposit requirements in advance — supercar rentals in Dubai often have stricter requirements than standard car hire.",
          },
        ],
        faqs: [
          { q: "Is the Dubai Lamborghini experience worth it?", a: "Yes, for car enthusiasts wanting a self-drive supercar thrill through the city, though it's a driving experience rather than a guided tour." },
        ],
      };

    case "is-wonder-bus-amphibious-tour-worth-it-dubai":
      return {
        title: "Is the Dubai Wonder Bus Amphibious Tour Worth It?",
        description: "An honest look at Dubai's $1,472 combo tour pairing a hot air balloon ride with the amphibious Wonder Bus.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely different way to see Dubai Creek — the Wonder Bus drives on land then rolls straight into the water as a boat, covering both the city streets and the creek in one vehicle, paired here with a hot air balloon ride for a sky-sea-land combo.",
            tourCard: { slug: "dubai-balloon-ride-and-wonder-bus-tour-sky-sea", title: "Dubai: Balloon Ride and Wonder Bus Tour, Sky, Sea &land Tour", description: "A combo tour pairing a hot air balloon ride with the amphibious Wonder Bus.", price: "From $1,472", duration: "Half day", image: IMG },
          },
          {
            title: "What You Actually Get",
            content: "The Wonder Bus is a genuine amphibious vehicle — it drives through the city then transitions into Dubai Creek as a boat, no transfer needed — combined here with a separate hot air balloon flight for a sky, sea, and land experience in one booking.",
          },
          {
            title: "Who It's For",
            content: "Best for travelers who like novelty transport experiences and want a varied day rather than a single-activity booking.",
          },
          {
            title: "Practical Tips",
            content: "The balloon flight typically runs early morning, so expect an early start if this combo is on your itinerary.",
          },
        ],
        faqs: [
          { q: "Is the Dubai Wonder Bus tour worth it?", a: "Yes, for the novelty of an amphibious vehicle covering both city streets and Dubai Creek, especially combined with a balloon flight." },
        ],
      };

    case "is-fishing-charter-no-fish-no-pay-worth-it-dubai":
      return {
        title: "Is Dubai's \"No Fish, No Pay\" Fishing Charter Worth It?",
        description: "An honest look at Dubai's $1,151 fishing charter with a no-fish-no-pay guarantee.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if deep sea fishing appeals and you want the risk taken out of it — this charter's guarantee means you only pay if the trip actually lands fish, a meaningful difference from standard fishing charters where you pay regardless of the catch.",
            tourCard: { slug: "dubais-best-fishing-charter-no-fish-no-pay", title: "Dubai's BEST Fishing Charter – No Fish, No Pay!", description: "A deep sea fishing charter with a no-fish-no-pay guarantee.", price: "From $1,151", duration: "Half day", image: IMG },
          },
          {
            title: "What You Actually Get",
            content: "A full fishing charter with captain and crew in the waters off Dubai, with the operator's guarantee removing the usual gamble of paying full price for a trip that comes back empty-handed.",
          },
          {
            title: "Who It's For",
            content: "Best for serious anglers who want an actual fishing trip rather than a scenic boat ride — this is about the catch, not the skyline views.",
          },
          {
            title: "Practical Tips",
            content: "Ask what counts toward the guarantee (species, size, number of fish) before booking, since guarantees like this usually have specific conditions attached.",
          },
        ],
        faqs: [
          { q: "Is the no-fish-no-pay fishing charter worth it in Dubai?", a: "Yes, for anglers wanting a genuine fishing trip with the financial risk removed if the trip comes back empty." },
        ],
      };

    case "is-ras-al-khaimah-day-trip-worth-it-dubai":
      return {
        title: "Is the Ras Al Khaimah Day Trip from Dubai Worth It?",
        description: "An honest look at the $1,082 private SUV sightseeing day trip from Dubai to Ras Al Khaimah.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to see a quieter, more mountainous side of the UAE — Ras Al Khaimah offers dramatic Hajar Mountains scenery that Dubai's flat desert and skyline don't have, reached by private SUV for flexible stops along the way.",
            tourCard: { slug: "from-dubai-ras-al-khaimah-private-suv-sightseeing-", title: "From Dubai: Ras Al Khaimah Private SUV Sightseeing Tour", description: "A private SUV sightseeing day trip from Dubai to Ras Al Khaimah.", price: "From $1,082", duration: "Full day", image: IMG },
          },
          {
            title: "What You Actually See",
            content: "Ras Al Khaimah is built around the Hajar Mountains, home to the UAE's highest peak and the Jebel Jais zipline, offering mountain and valley scenery that's a genuine contrast to Dubai's cityscape and dunes.",
          },
          {
            title: "Who It's For",
            content: "Best for travelers who've already covered Dubai's main sights and want a change of scenery — less essential if your trip is short and city-focused.",
          },
          {
            title: "Practical Tips",
            content: "It's roughly an hour or more each way from Dubai, so this works best as a full-day trip rather than a quick half-day add-on.",
          },
        ],
        faqs: [
          { q: "Is the Ras Al Khaimah day trip worth it from Dubai?", a: "Yes, for travelers wanting mountain scenery genuinely different from Dubai's desert and skyline, especially with a flexible private SUV." },
        ],
      };

    case "is-michelin-dinner-desert-safari-worth-it-dubai":
      return {
        title: "Is the Dubai Luxury Safari with Michelin-Curated Dinner Worth It?",
        description: "An honest look at Dubai's $899 luxury desert safari with a Michelin-curated 4-course dinner.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to upgrade the standard BBQ-buffet desert camp dinner — this pairs the usual dune-bashing safari experience with a proper Michelin-curated 4-course meal instead of a basic camp buffet.",
            tourCard: { slug: "dubai-luxury-safari-with-michelin-curated-4-course", title: "Dubai: Luxury Safari with Michelin-Curated 4-Course Dinner", description: "A luxury desert safari with a Michelin-curated 4-course dinner.", price: "From $899", duration: "Half day", image: IMG },
          },
          {
            title: "What You Actually Get",
            content: "The dune-bashing and desert camp elements are the same as a standard safari, but dinner is elevated to a proper 4-course meal curated by Michelin-connected chefs rather than a standard buffet spread.",
          },
          {
            title: "Who It's For",
            content: "Best for travelers who want the classic desert safari experience but find standard camp buffets underwhelming and are willing to pay more for the food quality.",
          },
          {
            title: "Practical Tips",
            content: "Confirm dietary requirements in advance — a curated multi-course menu is less flexible to adjust on the spot than a buffet.",
          },
        ],
        faqs: [
          { q: "Is the Michelin-curated dinner desert safari worth it in Dubai?", a: "Yes, for travelers who want the standard desert safari experience with a genuinely elevated dinner instead of a basic buffet." },
        ],
      };

    case "is-loco-bear-experience-worth-it-dubai":
      return {
        title: "Is the Dubai Loco Bear Experience Worth It?",
        description: "An honest look at Dubai's Loco Bear experience with private GMC Yukon transfer.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Worth it specifically for travelers looking for a quirky, non-standard Dubai activity — the Loco Bear experience is a distinct attraction outside the usual desert safari and skyline sightseeing circuit, with private GMC Yukon transfer included.",
            tourCard: { slug: "dubai-loco-bear-experience-with-private-gmc-yukon-", title: "Dubai: Loco Bear Experience with Private GMC Yukon Transfer", description: "The Loco Bear experience in Dubai with private GMC Yukon transfer.", price: "From $610", duration: "A few hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Check exactly what the experience involves before booking, since it's a niche attraction distinct from Dubai's mainstream sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the Loco Bear experience worth it in Dubai?", a: "Yes, for travelers seeking a quirky, non-standard activity outside the usual desert safari and skyline sightseeing circuit." },
        ],
      };

    case "is-clay-dine-couples-family-worth-it-dubai":
      return {
        title: "Is the Dubai Couples & Family Clay & Dine Activity Worth It?",
        description: "An honest look at Dubai's 'Only in Dubai' luxury clay and dine activity for couples and families.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a relaxed, creative activity paired with a meal — this combines pottery or clay work with dining, giving couples and families a hands-on, low-key alternative to Dubai's usual high-adrenaline desert and skyline activities.",
            tourCard: { slug: "only-in-dubai-couples-family-activity-luxury-clay-", title: "Only in Dubai: Couples & Family Activity -Luxury Clay & Dine", description: "A luxury clay and dine activity for couples and families in Dubai.", price: "From $592", duration: "A few hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "A good pick for a slower-paced day between more active desert or adventure bookings elsewhere in your Dubai itinerary.",
          },
        ],
        faqs: [
          { q: "Is the clay and dine activity worth it in Dubai?", a: "Yes, for couples and families wanting a relaxed, creative alternative to Dubai's usual high-adrenaline activities." },
        ],
      };

    case "is-cabriolet-convertible-tour-worth-it-dubai":
      return {
        title: "Is the Dubai Cabriolet Tour in a Convertible Mustang or Camaro Worth It?",
        description: "An honest look at Dubai's cabriolet city tour in a convertible Mustang or Camaro.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want the open-air thrill of a convertible sports car for your city sightseeing — this tour covers Dubai's skyline in a Mustang or Camaro with the top down, a step up in style from a standard sedan or SUV city tour.",
            tourCard: { slug: "dubai-cabriolet-tour-in-a-convertible-mustang-or-c", title: "Dubai: Cabriolet Tour in a convertible Mustang or Camaro", description: "A cabriolet city tour of Dubai in a convertible Mustang or Camaro.", price: "From $580", duration: "A few hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Book an early morning or evening slot to avoid the harshest midday sun with the top down.",
          },
        ],
        faqs: [
          { q: "Is the cabriolet convertible tour worth it in Dubai?", a: "Yes, for travelers wanting the open-air thrill of a sports car for their city sightseeing, a stylish step up from a standard sedan tour." },
        ],
      };

    case "is-elite-tour-sky-pool-shopping-worth-it-dubai":
      return {
        title: "Is the Dubai Elite Tour with Sky Pool, Shopping, and Hotel Pickup Worth It?",
        description: "An honest look at Dubai's elite tour combining a sky pool, shopping, and hotel pickup.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely varied, upscale day — this bundles a sky pool experience with a shopping stop and hotel pickup, giving a mix of relaxation and retail rather than a pure sightseeing itinerary.",
            tourCard: { slug: "dubai-elite-tour-with-sky-pool-shopping-and-hotel", title: "Dubai: Elite Tour with Sky Pool, Shopping, and Hotel Pickup", description: "An elite tour combining a sky pool experience with shopping and hotel pickup in Dubai.", price: "From $500", duration: "Full day", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit specifically for the sky pool portion, and set aside a shopping budget if that's a priority for you.",
          },
        ],
        faqs: [
          { q: "Is the elite tour with sky pool and shopping worth it in Dubai?", a: "Yes, for travelers wanting a varied, upscale day mixing relaxation and retail rather than pure sightseeing." },
        ],
      };

    case "is-dinner-in-the-sky-worth-it-dubai":
      return {
        title: "Is the Dubai Dinner in the Sky Experience Worth It?",
        description: "An honest look at Dubai's Dinner in the Sky experience, dining suspended high above the ground.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely unique dining memory rather than just a meal with a view — this suspends your table (and you) dozens of meters in the air by crane, a distinctive experience you can't easily replicate elsewhere.",
            tourCard: { slug: "dubai-dinner-in-the-sky-experience", title: "Dubai: Dinner in the Sky Experience", description: "A dining experience suspended high above the ground by crane in Dubai.", price: "From $371", duration: "A few hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "This isn't suited to anyone with a fear of heights — the table is genuinely suspended in open air with no enclosed cabin.",
          },
        ],
        faqs: [
          { q: "Is the Dinner in the Sky experience worth it in Dubai?", a: "Yes, for travelers wanting a genuinely unique, memorable dining experience, though it's not suited to those with a fear of heights." },
        ],
      };

    case "is-mleiha-dinner-dunes-worth-it-dubai":
      return {
        title: "Is the Private Dinner in the Dunes in Mleiha Worth It from Dubai?",
        description: "An honest look at the private dinner in the dunes at Mleiha, away from Dubai's standard desert camps.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely quieter, more intimate desert evening — Mleiha is less commercialized than Dubai's main desert safari zones, with real archaeological and geological significance, giving a private dinner here more authenticity than a standard tourist camp.",
            tourCard: { slug: "from-dubai-private-dinner-in-the-dunes-in-mleiha", title: "From Dubai: Private Dinner in the Dunes in Mleiha", description: "A private dinner in the dunes at Mleiha from Dubai.", price: "From $425", duration: "A few hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Mleiha is roughly an hour from Dubai, so factor in the drive time when planning your evening schedule.",
          },
        ],
        faqs: [
          { q: "Is the private dinner in the dunes at Mleiha worth it from Dubai?", a: "Yes, for travelers wanting a genuinely quieter, more authentic desert evening than Dubai's standard commercial camps." },
        ],
      };

    case "is-efoil-experience-worth-it-dubai":
      return {
        title: "Is the Dubai Electric Hydrofoil or eFoil Surfboard Experience Worth It?",
        description: "An honest look at Dubai's electric hydrofoil (eFoil) surfboard experience.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely futuristic water sport — an eFoil is an electric-powered hydrofoil board that lifts above the water's surface, giving a smooth, almost-flying sensation unlike standard surfing or jet skiing.",
            tourCard: { slug: "dubai-electric-hydrofoil-or-efoil-surfboard-experi", title: "Dubai: Electric Hydrofoil or eFoil Surfboard Experience", description: "An electric hydrofoil (eFoil) surfboard experience in Dubai.", price: "From $415", duration: "A few hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "No prior surfing experience is required — instructors typically run a short training session before you head out.",
          },
        ],
        faqs: [
          { q: "Is the eFoil experience worth it in Dubai?", a: "Yes, for travelers wanting a genuinely futuristic water sport distinct from standard surfing or jet skiing." },
        ],
      };

    case "is-sunseeker-omakase-dinner-cruise-worth-it-dubai":
      return {
        title: "Is the Dubai Sunseeker Superyacht Omakase Dinner Cruise Worth It?",
        description: "An honest look at Dubai's Sunseeker superyacht cruise featuring an omakase-style dinner.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want premium Japanese dining paired with a luxury yacht cruise — omakase puts the chef in control of a curated multi-course menu, a genuinely elevated dining format aboard a proper Sunseeker superyacht.",
            tourCard: { slug: "dubai-sunseeker-superyacht-omakase-dinner-cruise", title: "Dubai Sunseeker Superyacht Omakase Dinner Cruise", description: "A Sunseeker superyacht cruise in Dubai featuring an omakase-style dinner.", price: "From $355", duration: "A few hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Mention any dietary restrictions in advance, since omakase menus are chef-curated and harder to adjust on the spot than an à la carte meal.",
          },
        ],
        faqs: [
          { q: "Is the Sunseeker superyacht omakase dinner cruise worth it in Dubai?", a: "Yes, for travelers wanting premium Japanese dining paired with a luxury yacht setting." },
        ],
      };

    case "is-fairmont-the-palm-day-pass-worth-it-dubai":
      return {
        title: "Is the Fairmont The Palm Day Pass with GMC Yukon Transfer Worth It in Dubai?",
        description: "An honest look at the half-day Fairmont The Palm day pass with private GMC Yukon transfer in Dubai.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want resort-quality pools and beach access without booking a room — a day pass at Fairmont The Palm gets you the same facilities as overnight guests, and the private transfer removes the hassle of getting to Palm Jumeirah on your own.",
            tourCard: { slug: "dubai-fairmont-the-palm-day-pass-with-gmc-yukon", title: "Dubai: Fairmont The Palm Day Pass with GMC Yukon Transfer", description: "A half-day Fairmont The Palm day pass with private GMC Yukon transfer in Dubai.", price: "From $576", duration: "6 hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Confirm exactly which pools, beach areas, and food credits are included in your specific pass before booking, since resort day pass inclusions vary by date and season.",
          },
        ],
        faqs: [
          { q: "Is the Fairmont The Palm day pass worth it in Dubai?", a: "Yes, for travelers wanting resort-quality pool and beach access on Palm Jumeirah without booking an overnight stay." },
        ],
      };

    case "is-private-deep-sea-fishing-catch-grilled-worth-it-dubai":
      return {
        title: "Is the Private Deep Sea Fishing Trip with Your Catch Grilled Worth It in Dubai?",
        description: "An honest look at the private deep sea fishing trip off the Dubai coast, with your catch grilled afterward.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuine fishing trip rather than a scenic boat ride — having the whole vessel, crew, and rods to your group means real casting time in the Gulf, and finishing with your own catch grilled makes the day feel complete.",
            tourCard: { slug: "dubai-private-deep-sea-fishing-trip-with-your-catch-grilled", title: "Dubai: Private Deep Sea Fishing Trip with Your Catch Grilled", description: "A private deep sea fishing trip off the Dubai coast, with your catch grilled afterward.", price: "From $566", duration: "Flexible", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Catches aren't guaranteed on any fishing trip, so go in treating the boat time and crew experience as the main value, with the grilled catch as a bonus.",
          },
        ],
        faqs: [
          { q: "Is the private deep sea fishing trip with catch grilled worth it in Dubai?", a: "Yes, for travelers wanting a genuine fishing experience with the full boat and crew to themselves, finished off with their own catch grilled." },
        ],
      };

    case "is-jet-car-experience-worth-it-dubai":
      return {
        title: "Is the Jet Car Experience Worth It in Dubai?",
        description: "An honest look at Dubai's 20-minute jet car experience at Umm Suqeim.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, as a short, high-adrenaline novelty rather than a full day on the water — a jet car combines the speed of a jet ski with a seated, car-like ride, and 20 minutes is enough to feel the thrill without a major time or cost commitment.",
            tourCard: { slug: "dubai-jet-car-experience-with-private-transfers", title: "Dubai: Jet Car Experience with Private Transfers", description: "A 20-minute jet car experience at Umm Suqeim in Dubai with private transfers.", price: "From $484", duration: "20 minutes", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Treat this as a quick adrenaline add-on to your day rather than a standalone outing, given the short time on the water." },
        ],
        faqs: [
          { q: "Is the jet car experience worth it in Dubai?", a: "Yes, as a short, high-adrenaline novelty on the water, best added onto a fuller day rather than booked alone." },
        ],
      };

    case "is-speedboat-scuba-diving-worth-it-dubai":
      return {
        title: "Is the Speedboat Scuba Diving on UAE's Largest Diving Boat Worth It in Dubai?",
        description: "An honest look at the half-day speedboat scuba diving trip on the UAE's largest diving boat from Dubai.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if boat size and stability matter to your diving comfort — operating from the UAE's largest diving boat gives genuinely more space and smoother conditions than smaller charter boats, worth it for divers who value comfort between dive sites.",
            tourCard: { slug: "dubai-speedboat-scuba-diving-on-uaes-largest-divin", title: "Dubai: Speedboat Scuba Diving on UAE's Largest Diving Boat", description: "A half-day speedboat scuba diving trip on the UAE's largest diving boat from Dubai.", price: "From $507", duration: "4 hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Confirm your certification level in advance, since dive site selection depends on your experience and credentials.",
          },
        ],
        faqs: [
          { q: "Is the speedboat scuba diving trip worth it in Dubai?", a: "Yes, for divers wanting genuine comfort and space aboard the UAE's largest diving boat." },
        ],
      };

    case "is-family-friendly-citytour-worth-it-dubai":
      return {
        title: "Is the Family Friendly Citytour with Sightseeing Highlights Worth It in Dubai?",
        description: "An honest look at the half-day family-friendly Dubai city tour with sightseeing highlights and a Dubai Frame entry ticket.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you're traveling with kids and want a pace suited to the whole family — this tour is specifically structured as family-friendly, pairing city highlights with a complimentary Dubai Frame entry ticket included in the price.",
            tourCard: { slug: "dubai-family-friendly-citytour-with-sightseeing-hi", title: "Dubai: Family Friendly Citytour with Sightseeing Highlights", description: "A half-day family-friendly Dubai city tour with sightseeing highlights and a Dubai Frame entry ticket.", price: "From $553", duration: "5 hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "The Dubai Frame entry ticket is included, so budget time in your schedule to actually use it rather than skipping past.",
          },
        ],
        faqs: [
          { q: "Is the family friendly city tour worth it in Dubai?", a: "Yes, for families wanting a kid-paced sightseeing day that includes a Dubai Frame entry ticket." },
        ],
      };

    case "is-sonara-camp-sunset-dinner-worth-it-dubai":
      return {
        title: "Is the Sonara Camp Sunset and Dinner, Shows, and Activities Experience Worth It in Dubai?",
        description: "An honest look at the half-day Sonara Camp desert sunset experience with a 3-course dinner, shows, and activities in Dubai.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely elevated desert evening beyond a standard safari camp — a 3-course Mediterranean and Middle Eastern dinner paired with shows and activities gives Sonara Camp real variety over a basic BBQ-and-show desert dinner.",
            tourCard: { slug: "dubai-sonara-camp-sunset-and-dinner-shows-and-acti", title: "Dubai: Sonara Camp Sunset and Dinner, Shows, and Activities", description: "A half-day Sonara Camp desert sunset experience with a 3-course dinner, shows, and activities in Dubai.", price: "From $567", duration: "5.5 hours", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Arrive in time for sunset specifically — the desert light at that hour is a genuine highlight of the Sonara Camp experience.",
          },
        ],
        faqs: [
          { q: "Is the Sonara Camp sunset and dinner experience worth it in Dubai?", a: "Yes, for travelers wanting an elevated desert dinner evening with genuine variety over a standard BBQ safari camp." },
        ],
      };

    case "is-new-years-eve-megayacht-cruise-worth-it-dubai":
      return {
        title: "Is the Dubai New Year's Eve Megayacht Cruise with Dinner and Fireworks Worth It?",
        description: "An honest look at the New Year's Eve megayacht cruise with dinner, watching fireworks over the Burj Khalifa, Atlantis, and Palm from the water.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely unique vantage point on Dubai's most oversubscribed night — watching fireworks set off simultaneously over the Burj Khalifa, Atlantis, and the Palm from a megayacht gives perspective that land-based viewing spots simply can't match.",
            tourCard: { slug: "dubai-new-years-eve-megayacht-cruise-with-dinner-and-fireworks", title: "Dubai New Year's Eve Megayacht Cruise with Dinner and Fireworks", description: "A New Year's Eve megayacht cruise with dinner, watching fireworks over the Burj Khalifa, Atlantis, and Palm from the water.", price: "From $532", duration: "Flexible", image: IMG },
          },
          {
            title: "Practical Tips",
            content: "Book well in advance — this is genuinely one of the most oversubscribed nights of the year in Dubai, and yacht capacity sells out early.",
          },
        ],
        faqs: [
          { q: "Is the New Year's Eve megayacht cruise worth it in Dubai?", a: "Yes, for a genuinely unique vantage point watching fireworks over the Burj Khalifa, Atlantis, and Palm simultaneously from the water." },
        ],
      };

    default:
      return null;
  }
}
