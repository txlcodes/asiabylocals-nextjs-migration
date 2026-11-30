// Ha Long Bay authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getHaLongInfoContent() -> getCityInfoContent().
//
// Every tourCard slug is taken from the live tour list for this city.
import type { CityInfoData } from './cityInfoContent';

const IMG = 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200549/asiabylocals/tours/halong-dragon-pearl-cave-artistic-live-performance-and-dinner-ha-long-bay/img0.jpg';

export function getHaLongInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    case "ha-long-bay-day-trip-or-overnight-cruise":
      return {
        title: "Ha Long Bay: Day Cruise or Overnight, and How to Decide",
        seoTitle: "Ha Long Bay Day Trip vs Overnight Cruise 2026",
        description: "The single decision that shapes the whole trip, what each one actually gives you, and who should pick which.",
        heroImage: IMG,
        fastFacts: [
          { icon: "clock", label: "Day cruise", value: "About 6 hours on the water, 12 hours door to door from Hanoi" },
          { icon: "moon", label: "Overnight", value: "One night aboard, roughly 24 hours" },
          { icon: "map", label: "From Hanoi", value: "Around 2.5 hours each way on the expressway" },
          { icon: "sun", label: "Best light", value: "Early morning and the hour before sunset" },
          { icon: "ship", label: "Star ratings", value: "Self-declared by each operator, not an official grade" },
        ],
        sections: [
          {
            title: "Ha Long Bay: Day Cruise or Overnight, and How to Decide",
            icon: "ship",
            content: "This is the only decision that really matters, and most people make it on price when they should make it on time of day.\n\nA day cruise puts you on the water between roughly midday and late afternoon. That is the busiest window, the light is flat and hard, and every other day boat is doing the same loop at the same time. You see the bay. You do not get it to yourself at any point.\n\nAn overnight cruise buys you the two hours either side of that: the boat is anchored for sunset, the day fleet has gone, and you are back on deck before the next day's boats arrive. The karsts at dawn with mist sitting between them is the image people come for, and it is not available on a day trip.\n\nIf you have one full day and are returning to Hanoi the same night, take the day cruise and accept what it is. If you can give it a night, give it a night. The difference is larger than the price gap suggests.",
            tourCard: {
              slug: "ha-long-bay-day-cruise-swimming-meal-kayaking",
              title: "Ha Long Bay Day Cruise with Swimming, a Meal and Kayaking",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 53",
              duration: "1 day",
              image: IMG,
            },
          },
          {
            title: "What a day actually looks like",
            icon: "clock",
            content: "The day is longer than the cruise. From Hanoi the drive is around two and a half hours each way on the expressway, so a six-hour cruise is a twelve-hour day door to door, and most of that is a coach seat.\n\nA typical day cruise runs a cave, a kayak or bamboo-boat stop, a swim if the season allows, and lunch on board. That is a comfortable amount for the time. Anything promising four or five stops in the same window is moving you between them, not letting you be in them.\n\nOvernight boats do the same first afternoon, then add sunset on deck, dinner, squid fishing for whoever stays up, and a morning activity before the run back to the harbour. Two-night boats go further out and are the only ones that reach the quieter water in any real sense.",
          },
          {
            title: "The three bays, which are not the same place",
            icon: "map",
            content: "Ha Long Bay, Bai Tu Long Bay and Lan Ha Bay sit next to each other and are sold interchangeably, which they are not.\n\nHa Long Bay proper is the famous one and the busiest. The main caves and the postcard viewpoints are here, and so is the traffic.\n\nBai Tu Long is north-east of it, fewer boats are licensed for it, and the itineraries are quieter for the same scenery.\n\nLan Ha is south, off Cat Ba Island, and has the beaches. If you want to swim rather than look, this is the one.\n\nOperators use whichever name sells, so read the itinerary rather than the title. A cruise called a Ha Long cruise may spend most of its time in Lan Ha, which is usually a good thing.",
          },
          {
            title: "Weather, and the days boats do not sail",
            icon: "cloud",
            content: "⚠️ The harbour authority can suspend all sailings in bad weather, and when it does, no operator can override it. This is most likely between July and September, which is typhoon season in the Gulf of Tonkin.\n\nIf that happens your cruise is cancelled rather than delayed, and you get the money back rather than the trip. Build a spare day into the end of a Vietnam itinerary if Ha Long matters to you, and do not put it on the day before an international flight.\n\nOctober to April is the reliable window. The trade-off is that winter water is too cold for most people to swim, and January and February can be grey and drizzly in a way that photographs badly but is atmospheric in person.\n\nMay and June are hot and clear and the water is warm, which is the best combination if you can take the heat.",
          },
        ],
      };

    case "choosing-a-ha-long-bay-cruise":
      return {
        title: "Choosing a Ha Long Bay Cruise: What the Star Ratings Actually Mean",
        seoTitle: "How to Choose a Ha Long Bay Cruise 2026",
        description: "Why a 5-star cruise is not a 5-star anything, which differences are worth paying for, and which are marketing.",
        heroImage: IMG,
        fastFacts: [
          { icon: "ship", label: "Star ratings", value: "Set by the operator, not by any authority" },
          { icon: "users", label: "Boat size", value: "Ranges from about 10 cabins to over 50" },
          { icon: "bed", label: "Worth paying for", value: "A private balcony and a smaller boat" },
          { icon: "utensils", label: "Usually included", value: "All meals on board" },
          { icon: "wallet", label: "Rarely included", value: "Drinks, kayaking extras, tips" },
        ],
        sections: [
          {
            title: "Choosing a Ha Long Bay Cruise: What the Star Ratings Actually Mean",
            icon: "ship",
            content: "Every boat in the bay calls itself five-star, and a fair number call themselves six-star, which is not a category that exists anywhere. There is no independent body grading these boats. The number is chosen by the company selling the cabin.\n\nThat does not make it useless. It correlates loosely with cabin size, whether there is a balcony, and how good the food is. It tells you nothing reliable about the crew, the route, or how many other boats you will be moored beside.\n\nThe things that genuinely change the experience are the number of cabins and whether your cabin opens onto the outside. A twenty-cabin boat unloads twenty cabins' worth of people onto the same small beach at the same time. A ten-cabin boat does not.",
            tourCard: {
              slug: "ha-long-and-lan-ha-bay-day-tour-by-hera-luxury-cruise",
              title: "Ha Long and Lan Ha Bay Day Tour by Hera Luxury Cruise",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 93",
              duration: "7.5 hours",
              image: IMG,
            },
          },
          {
            title: "What is included, and what is not",
            icon: "utensils",
            content: "Meals on board are almost always included and are usually the high point of the food you eat in the region — set menus, seafood-heavy, served at a fixed time.\n\nDrinks are almost never included, and boat bar prices are what you would expect from a bar you cannot leave. Buying a couple of bottles of water before you board is normal and nobody minds.\n\nKayaking is sometimes included and sometimes an on-the-day extra. Cave entrance fees are usually inside the price. Transfers from Hanoi are often a separate line, and shared transfers stop at several hotels, which adds an hour nobody counts.\n\nTips for the crew are expected rather than required, and are collected at the end.",
          },
          {
            title: "Cabins, and the balcony question",
            icon: "bed",
            content: "A private balcony is the one upgrade most people say afterwards was worth it, because the whole point of an overnight is the hours when you are moored and everyone else has gone inside.\n\nLower cabins are cheaper and quieter in swell but have small windows. Upper cabins have the view and the engine noise. Boats with a top sun deck give you the view anyway, so a balcony matters less on a small boat than a large one.\n\nAir conditioning on most boats runs on the generator, and on some it is switched off overnight. If you are travelling in June or July, ask.",
          },
        ],
      };

    case "getting-to-ha-long-bay-from-hanoi":
      return {
        title: "Getting to Ha Long Bay from Hanoi",
        seoTitle: "Hanoi to Ha Long Bay Transfer Guide 2026",
        description: "How long it really takes, the difference between a shared and a private transfer, and the pickup window nobody warns you about.",
        heroImage: IMG,
        fastFacts: [
          { icon: "car", label: "Drive time", value: "About 2.5 hours on the expressway" },
          { icon: "clock", label: "Shared transfer", value: "Add an hour for the hotel pickup loop" },
          { icon: "sunrise", label: "Pickup", value: "Usually between 7.30am and 8.30am" },
          { icon: "map", label: "Main departure", value: "Tuan Chau harbour for Ha Long Bay" },
          { icon: "ship", label: "For Lan Ha", value: "Boats often leave from Got Pier, closer to Cat Ba" },
        ],
        sections: [
          {
            title: "Getting to Ha Long Bay from Hanoi",
            icon: "car",
            content: "The expressway cut this journey roughly in half and it is now around two and a half hours of actual driving. That is the number operators quote, and on the road itself it is accurate.\n\nWhat is not in the number is the pickup. A shared transfer collects from several hotels across Hanoi before it leaves the city, which reliably adds an hour, and if your hotel is first on the loop you spend that hour on the minibus.\n\nIf you are in the Old Quarter you will usually be collected early in that window. If you are further out you may be last, which is better.\n\nA private transfer removes the loop entirely and is the single best value upgrade on a Ha Long day trip, particularly for two or more people where the per-head difference narrows.",
            tourCard: {
              slug: "2-day-ha-long-bay-cruise-and-ninh-binh-unesco-tour",
              title: "2-Day Ha Long Bay Cruise and Ninh Binh UNESCO Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 147",
              duration: "2 days",
              image: IMG,
            },
          },
          {
            title: "Which harbour you leave from",
            icon: "anchor",
            content: "Most Ha Long Bay boats leave from Tuan Chau, a marina on an island joined to the mainland by a causeway. It is large, busy, and the boarding process at peak times takes a while.\n\nBoats working Lan Ha Bay frequently leave from Got Pier instead, which is further along the coast and about half an hour more driving. Your itinerary will say which.\n\nThis matters if you are making your own way there: the two are not close together, and arriving at the wrong one is not recoverable in the time available.",
          },
          {
            title: "Combining it with Ninh Binh",
            icon: "map",
            content: "Ninh Binh sits south of Hanoi and Ha Long sits east, so the two-in-one tours are not a straight line. They work by taking you out to Ninh Binh, back through or around Hanoi, and on to the coast, which is a lot of road.\n\nDone over two days with a night on the boat, that is a reasonable trip and a common one. Done as a single day it is not, and anybody selling it as one is selling you a coach tour with two brief stops.\n\nThe reason people pair them is that Ninh Binh's limestone is the same geology as Ha Long's, seen from a rowing boat on a river instead of a cruise on the sea. Doing both back to back is more repetitive than it sounds on paper.",
          },
        ],
      };

    case "best-time-to-visit-ha-long-bay":
      return {
        title: "Best Time to Visit Ha Long Bay",
        seoTitle: "Best Time to Visit Ha Long Bay 2026",
        description: "Month by month: when the water is warm, when the mist is at its best, and the months when sailings get cancelled.",
        heroImage: IMG,
        fastFacts: [
          { icon: "sun", label: "Warmest water", value: "May to August" },
          { icon: "cloud", label: "Most atmospheric", value: "January to March, misty and grey" },
          { icon: "alert-triangle", label: "Cancellation risk", value: "July to September, typhoon season" },
          { icon: "users", label: "Busiest", value: "Vietnamese holidays in late April and early September" },
          { icon: "thermometer", label: "Winter", value: "Can drop to around 15°C; too cold to swim" },
        ],
        sections: [
          {
            title: "Best Time to Visit Ha Long Bay",
            icon: "calendar-days",
            content: "There is no month that is bad for the scenery and several that are bad for the plan, which is a useful way to think about it.\n\nOctober and November are the closest thing to a sweet spot: the summer heat has gone, the sea is still warm enough to swim, and the sky is usually clear. April and May are the other good window, warming up and generally dry.\n\nJune to August is hot, the water is at its best, and the storm risk is climbing. December to March is cool to cold, frequently grey, and the bay sits under mist that is genuinely beautiful and photographs as a flat white sky.\n\nPick October or April if you want the postcard. Pick February if you want the bay half empty and do not mind a jumper.",
            tourCard: {
              slug: "1-day-ha-long-bay-deluxe-cruise",
              title: "One-Day Ha Long Bay Deluxe Cruise",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 93",
              duration: "1 day",
              image: IMG,
            },
          },
          {
            title: "The months sailings get cancelled",
            icon: "alert-triangle",
            content: "⚠️ Between July and September the Gulf of Tonkin gets typhoons, and when one is approaching the harbour authority stops all boats. This is not a decision your operator makes and not one money changes.\n\nWhen it happens, the cruise is cancelled and refunded. What it costs you is the day, and if the day was your only one, the trip.\n\nThe practical answer is to book Ha Long early in your Vietnam itinerary rather than late, so a lost day can be moved. Putting it immediately before an international departure is the one arrangement that cannot absorb a cancellation.",
          },
          {
            title: "Crowds and the domestic holidays",
            icon: "users",
            content: "The bay is busiest when Vietnam itself is on holiday, which is not the same as the Western peak.\n\nThe last week of April and the first days of May, and the first days of September, fill every boat in the bay and push prices up sharply. Tet, the lunar new year, empties the business districts and fills the coast.\n\nOutside those, midweek is noticeably quieter than the weekend, and a Tuesday departure in a shoulder month is about as good as it gets.",
          },
        ],
      };

    case "best-ha-long-bay-day-cruise":
      return {
        title: "Which Is the Best Ha Long Bay Day Cruise?",
        seoTitle: "Best Ha Long Bay Day Cruise 2026: 4 Real Options",
        description: "Budget kayak-and-lunch cruise, 5-star premium with jacuzzi, a quieter Lan Ha Bay route, or VIP with hotel pickup: an honest comparison of Ha Long Bay day cruises.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-day-trip-cruise-with-kayaking-and-lunch/img0/1600.webp",
        fastFacts: [
          { icon: "ship", label: "Standard route", value: "Cave, kayak, swim stop and buffet lunch on board" },
          { icon: "clock", label: "Typical length", value: "6 hours on the water, plus 2-4 hours of transfer from Hanoi" },
          { icon: "users", label: "Real decision", value: "Boat class and whether you want Ha Long or the quieter Lan Ha Bay" },
          { icon: "alert-triangle", label: "Watch for", value: "Dozens of near-identical listings; price and boat class vary more than stops" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "ship",
            content: "For most travelers the best Ha Long Bay day cruise is the standard route covering a cave, kayaking, a swim stop, and a buffet lunch on board, since nearly every operator visits the same core stops. With dozens of near-identical listings at similar prices, the real decision is about boat class, extras like a jacuzzi, and whether you'd rather sail the quieter Lan Ha Bay instead of the more crowded main bay.",
            tourCard: { slug: "ha-long-bay-day-trip-cruise-with-kayaking-and-lunch", title: "Ha Long Bay Day Trip Cruise with Kayaking and Lunch", description: "The standard Ha Long Bay day cruise with kayaking, a cave stop, and lunch.", price: "From $50", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-day-trip-cruise-with-kayaking-and-lunch/img0/1600.webp" },
          },
          {
            title: "If you want more comfort for a similar price",
            icon: "sparkles",
            content: "A premium-class day cruise adds a buffet, a jacuzzi, and more cave stops, often at a price close to the budget standard, worth comparing before booking the cheapest-looking listing.",
            tourCard: { slug: "premium-halong-day-cruise-buffet-jacuzzi-and-caves", title: "Premium Halong Day Cruise - Buffet, Jacuzzi and Caves", description: "A premium-class Ha Long Bay day cruise with a jacuzzi and buffet included.", price: "From $52", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/premium-halong-day-cruise-buffet-jacuzzi-and-caves/img0/1600.webp" },
          },
          {
            title: "If you want fewer boats around you",
            icon: "users",
            content: "Sailing Lan Ha Bay instead of the main Ha Long Bay route genuinely cuts down on crowding, since most tourist traffic concentrates in Ha Long itself, worth it for travelers who've seen crowded cruise photos and want a calmer day on the water.",
            tourCard: { slug: "full-day-boat-trip-kayak-in-lan-ha-and-ha-long-bay-avoid-crowds-by-local-operator", title: "Full Day Boat Trip: Kayak in Lan Ha and Ha Long Bay, Avoid Crowds", description: "A day cruise covering the quieter Lan Ha Bay alongside Ha Long Bay.", price: "From $58", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-boat-trip-kayak-in-lan-ha-and-ha-long-bay-avoid-crowds-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want hotel pickup handled end to end",
            icon: "map",
            content: "A VIP day trip bundles hotel pickup and drop-off with the cruise itself, worth it for travelers who'd rather not arrange their own transfer to the harbor on top of booking the boat.",
            tourCard: { slug: "ha-long-bay-vip-day-trip-with-hotel-pickup", title: "Ha Long Bay VIP Day Trip with Hotel Pickup", description: "A VIP Ha Long Bay day cruise with hotel pickup and drop-off included.", price: "From $58", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-vip-day-trip-with-hotel-pickup/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            icon: "alert-triangle",
            content: "A day cruise from Hanoi means 2 to 4 hours of transfer each way on top of the time on the water, so the full day runs 10 to 12 hours door to door, not just the 6 hours listed for the boat itself. If a short day matters more than seeing everything, an overnight cruise avoids the same-day round trip but adds a night's cost; see our [Lan Ha Bay and Cat Ba guide](/vietnam/ha-long/lan-ha-bay-and-cat-ba-guide) for the quieter multi-day alternative.",
          },
        ],
        faqs: [
          { q: "What does a standard Ha Long Bay day cruise include?", a: "A cave visit, kayaking, a swim stop, and a buffet lunch on board, which is the core format shared by nearly every operator's day cruise." },
          { q: "Is Lan Ha Bay better than Ha Long Bay for a day cruise?", a: "Lan Ha Bay is genuinely less crowded since most tourist boat traffic concentrates in the main Ha Long Bay, worth it for travelers who want a calmer day on similar karst scenery." },
          { q: "How long is a Ha Long Bay day cruise including transfer from Hanoi?", a: "The boat portion is usually around 6 hours, but with 2 to 4 hours of transfer each way, the full door-to-door day runs 10 to 12 hours." },
        ],
      };

    case "best-overnight-cruise-ha-long-bay":
      return {
        title: "Which Is the Best Overnight Cruise in Ha Long Bay?",
        seoTitle: "Best Overnight Cruise Ha Long Bay 2026: Honest Comparison",
        description: "A budget 1-or-2-day 5-star cruise, a 6-star yacht luxury escape, a 2-day kayak-caves-sunset cruise, or a Cat Ba Island and Lan Ha Bay combo: an honest comparison of overnight cruises in Ha Long Bay.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-1-or-2-day-5-star-cruise/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best overnight cruise is a flexible 1-or-2-day 5-star option, since it lets you decide the length after booking and avoids the long same-day round trip from Hanoi that a day cruise requires, sleeping on board instead.",
            tourCard: { slug: "ha-long-bay-1-or-2-day-5-star-cruise", title: "Ha Long Bay 1 or 2-Day 5-Star Cruise", description: "A flexible 1-or-2-day 5-star overnight cruise in Ha Long Bay.", price: "From $70", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-1-or-2-day-5-star-cruise/img0/1600.webp" },
          },
          {
            title: "If you want it luxury",
            content: "This version runs on a 6-star yacht with a choice of 2-day-1-night or 3-day-2-night itineraries, worth it for travelers who want a genuinely premium onboard experience rather than a standard cabin cruise.",
            tourCard: { slug: "halong-bay-luxury-escape-2-day-1-night-or-3-day-2-night-on-a-6-star-yacht", title: "Halong Bay Luxury Escape: 2-Day 1-Night or 3-Day 2-Night on a 6-Star Yacht", description: "A luxury overnight cruise on a 6-star yacht with flexible itinerary length.", price: "From $103", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/halong-bay-luxury-escape-2-day-1-night-or-3-day-2-night-on-a-6-star-yacht/img0/1600.webp" },
          },
          {
            title: "If kayaking and sunset matter most",
            content: "This version builds the 2-day-1-night itinerary specifically around kayaking, cave visits, and a sunset, worth it for travelers who want those three experiences guaranteed rather than left to chance.",
            tourCard: { slug: "ha-long-bay-2-day-1-night-cruise-kayak-caves-and-sunset", title: "Ha Long Bay 2-Day 1-Night Cruise – Kayak, Caves and Sunset", description: "A 2-day-1-night cruise centered on kayaking, caves, and sunset.", price: "From $130", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-2-day-1-night-cruise-kayak-caves-and-sunset/img0/1600.webp" },
          },
          {
            title: "If you want Cat Ba Island included",
            content: "This version adds a Cat Ba Island adventure to the Lan Ha Bay cruise, worth it for travelers who want time on land exploring the island alongside the boat portion of the trip.",
            tourCard: { slug: "2-day-cat-ba-island-adventure-and-lan-ha-bay-cruise", title: "2-Day Cat Ba Island Adventure and Lan Ha Bay Cruise", description: "A 2-day trip combining a Cat Ba Island adventure with a Lan Ha Bay cruise.", price: "From $156", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-cat-ba-island-adventure-and-lan-ha-bay-cruise/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "An overnight cruise avoids the 10-12 hour door-to-door day a same-day round trip from Hanoi requires, since you sleep on board instead of driving back the same night. Book a cabin with a window or balcony if seeing the karst scenery from your room matters to you, since not all cabins on a given boat have one." },
        ],
        faqs: [
          { q: "What is the best overnight cruise in Ha Long Bay?", a: "A flexible 1-or-2-day 5-star cruise suits most visitors; go 6-star for luxury, or add Cat Ba Island if you want time on land too." },
          { q: "Is an overnight cruise better than a day cruise in Ha Long Bay?", a: "It avoids the long same-day round trip from Hanoi and lets you see the bay at sunset and sunrise, though it costs more and takes longer overall." },
          { q: "Do all cabins have a window or balcony?", a: "Not always; book specifically for one if seeing the karst scenery from your room matters to you." },
        ],
      };

    case "best-ninh-binh-ha-long-bay-combo-tour":
      return {
        title: "Which Is the Best Ninh Binh and Ha Long Bay Combo Tour?",
        seoTitle: "Best Ninh Binh Ha Long Bay Combo Tour 2026",
        description: "A budget 2-day Hanoi-Ninh Binh-Ha Long combo, a UNESCO-focused version, an all-inclusive package, or a 5-star cruise with a Ninh Binh drop: an honest comparison of Ninh Binh and Ha Long Bay combo tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-days-hanoi-ninh-binh-landscapes-and-ha-long-bay-cruise-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Ninh Binh and Ha Long Bay combo is a 2-day trip covering Hanoi, Ninh Binh's landscapes, and a Ha Long Bay cruise, since it links both of northern Vietnam's signature landscapes in one efficient package at the lowest price among the real options.",
            tourCard: { slug: "2-days-hanoi-ninh-binh-landscapes-and-ha-long-bay-cruise-by-local-operator", title: "2-Days Hanoi: Ninh Binh Landscapes and Ha Long Bay Cruise", description: "A 2-day combo tour covering Hanoi, Ninh Binh landscapes, and a Ha Long Bay cruise.", price: "From $143", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-days-hanoi-ninh-binh-landscapes-and-ha-long-bay-cruise-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want UNESCO sites specifically",
            content: "This version is framed around the UNESCO-listed landscapes of both Ninh Binh and Ha Long Bay, worth it for travelers who want the heritage angle made explicit in the itinerary.",
            tourCard: { slug: "2-day-ha-long-bay-cruise-and-ninh-binh-unesco-tour", title: "2-Day Ha Long Bay Cruise and Ninh Binh UNESCO Tour", description: "A 2-day tour combining a Ha Long Bay cruise with Ninh Binh's UNESCO-listed landscapes.", price: "From $147", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-ha-long-bay-cruise-and-ninh-binh-unesco-tour/img0/1600.webp" },
          },
          {
            title: "If you want everything handled",
            content: "This version is marketed as fully all-inclusive, worth it for travelers who want meals, transport, and the cruise all bundled into a single upfront price with no surprises.",
            tourCard: { slug: "2-day-ninh-binh-and-ha-long-bay-all-inclusive", title: "2-Day Ninh Binh and Ha Long Bay: All-Inclusive", description: "An all-inclusive 2-day combo tour covering Ninh Binh and Ha Long Bay.", price: "From $178", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-ninh-binh-and-ha-long-bay-all-inclusive/img0/1600.webp" },
          },
          {
            title: "If you want a 5-star cruise",
            content: "This version is a 5-star Ha Long cruise with a Ninh Binh component included, worth it for travelers who want a more premium overnight boat experience alongside the land tour.",
            tourCard: { slug: "2-day-ninh-binh-and-5-star-ha-long-cruise", title: "2-Day Ninh Binh and 5-Star Ha Long Cruise", description: "A 2-day combo tour with a 5-star Ha Long Bay cruise and Ninh Binh.", price: "From $189", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-ninh-binh-and-5-star-ha-long-cruise/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Ninh Binh is often called \"Ha Long Bay on land\" for its dramatic limestone karst scenery, so pairing both in one trip lets you compare the same geology on water and on land within a short itinerary. Most combos run the land portion first and the boat cruise second, or vice versa, so confirm the order with your operator if you have a preference for which half of the trip comes first." },
        ],
        faqs: [
          { q: "What is the best Ninh Binh and Ha Long Bay combo tour?", a: "A 2-day trip covering Hanoi, Ninh Binh, and a Ha Long Bay cruise suits most travelers at the lowest price; go all-inclusive for simplicity, or book a 5-star cruise for a more premium boat experience." },
          { q: "Why is Ninh Binh called 'Ha Long Bay on land'?", a: "Because of its dramatic limestone karst scenery, similar geology to Ha Long Bay but set among rice paddies and rivers rather than the sea." },
          { q: "Does the combo tour visit Ninh Binh or Ha Long Bay first?", a: "It varies by operator, so confirm the itinerary order with your tour if you have a preference for which half comes first." },
        ],
      };

    case "best-bai-tu-long-bay-tour":
      return {
        title: "Which Is the Best Bai Tu Long Bay Cruise?",
        seoTitle: "Best Bai Tu Long Bay Cruise 2026: Honest Comparison",
        description: "A budget day cruise with kayaking and lunch, a flexible 1-or-2-day combo with Ha Long, a peaceful 2-day luxury cruise, or a 5-star overnight: an honest comparison of Bai Tu Long Bay cruises.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-and-bai-tu-long-bay-cruise-with-kayaking-and-buffet-lunch-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Bai Tu Long Bay cruise is a day trip combining it with Ha Long Bay, kayaking, and a buffet lunch, since it covers the quieter bay's scenery alongside the more famous one at the lowest price among the real options.",
            tourCard: { slug: "ha-long-and-bai-tu-long-bay-cruise-with-kayaking-and-buffet-lunch-by-local-operator", title: "Ha Long and Bai Tu Long Bay Cruise with Kayaking and Buffet Lunch", description: "A day cruise combining Ha Long and Bai Tu Long Bay with kayaking and lunch.", price: "From $55", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-and-bai-tu-long-bay-cruise-with-kayaking-and-buffet-lunch-by-local-operator/img0/1600.webp" },
          },
          {
            title: "If you want flexible length",
            content: "This version lets you choose a 1-or-2-day cruise covering both Ha Long and Bai Tu Long Bay, worth it for travelers who want to decide the trip length without committing upfront.",
            tourCard: { slug: "ha-long-and-bai-tu-long-bay-1-or-2-day-cruise", title: "Ha Long and Bai Tu Long Bay 1 or 2-Day Cruise", description: "A flexible 1-or-2-day cruise covering Ha Long and Bai Tu Long Bay.", price: "From $70", duration: "1-2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-and-bai-tu-long-bay-1-or-2-day-cruise/img0/1600.webp" },
          },
          {
            title: "If you want it peaceful and overnight",
            content: "This version is a 2-day-1-night cruise marketed specifically on Bai Tu Long's calmer, less-crowded waters compared to the main Ha Long Bay, worth it for travelers who want a genuinely quieter overnight experience.",
            tourCard: { slug: "2-day-1-night-peaceful-in-bai-tu-long-bay-with-luxury-cruise-in-ha-long", title: "2-Day 1-Night Peaceful in Bai Tu Long Bay with Luxury Cruise", description: "A peaceful 2-day-1-night luxury cruise focused on Bai Tu Long Bay.", price: "From $216", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-1-night-peaceful-in-bai-tu-long-bay-with-luxury-cruise-in-ha-long/img0/1600.webp" },
          },
          {
            title: "If you want a 5-star overnight",
            content: "This version runs as a 2-day 5-star cruise covering both Halong and Bai Tu Long Bay, worth it for travelers who want a more premium onboard experience across both bays.",
            tourCard: { slug: "2-day-halong-and-bai-tu-long-bay-5-star-cruise", title: "2-Day Halong and Bai Tu Long Bay 5-Star Cruise", description: "A 2-day 5-star cruise covering Halong and Bai Tu Long Bay.", price: "From $228", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-halong-and-bai-tu-long-bay-5-star-cruise/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Bai Tu Long Bay sits adjacent to Ha Long Bay but sees far fewer tour boats, so it's the better choice if crowding at the main bay's famous viewpoints bothers you. Most cruises here combine both bays rather than visiting Bai Tu Long exclusively, since the longer multi-day itineraries naturally cover ground in both directions." },
        ],
        faqs: [
          { q: "What is the best Bai Tu Long Bay cruise?", a: "A day cruise combining it with Ha Long Bay, kayaking, and lunch suits most visitors at the lowest price; go for a peaceful overnight cruise if you specifically want Bai Tu Long's quieter waters." },
          { q: "Is Bai Tu Long Bay less crowded than Ha Long Bay?", a: "Yes, it sees far fewer tour boats than the main Ha Long Bay, making it the better choice for travelers who want to avoid crowds at famous viewpoints." },
          { q: "Can I visit Bai Tu Long Bay without Ha Long Bay?", a: "Most cruises combine both bays rather than visiting Bai Tu Long exclusively, especially on longer multi-day itineraries." },
        ],
      };

    case "lan-ha-bay-and-cat-ba-guide":
      return {
        title: "Lan Ha Bay and Cat Ba: The Quieter Ha Long, the Cruises That Go There, Kayaking, and How to Reach the Island",
        seoTitle: "Lan Ha Bay & Cat Ba Guide 2026",
        description: "Why the newer cruises sail Lan Ha instead of Ha Long, what the bay offers (kayaking through arches, floating villages, empty beaches), Cat Ba island's national park and the ferry and bus logistics from Hanoi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cat-ba-island-2-days-lan-ha-bay-hiking-biking-kayaking-ha-long/img0/1600.webp",
        fastFacts: [
          { icon: "ship", label: "Lan Ha", value: "South of Cat Ba island, same karst, far fewer boats" },
          { icon: "map", label: "Cruise port", value: "Got pier (Hai Phong) or Cat Ba's Ben Beo" },
          { icon: "clock", label: "From Hanoi", value: "2.5 hours to Got pier by expressway and shuttle" },
          { icon: "droplet", label: "Kayaking", value: "Dark Cave and Light Cave, Ba Trai Dao beaches" },
          { icon: "leaf", label: "Cat Ba park", value: "Langur reserve, Ngu Lam trek, 2 hours" },
          { icon: "calendar", label: "Best", value: "March to May, September to November" },
        ],
        sections: [

          {
            title: "The quieter bay",
            icon: "ship",
            content: "Lan Ha Bay is the southern continuation of Ha Long's karst, wrapped around Cat Ba island and administered by Hai Phong rather than Quang Ninh, which is why it stayed outside the tourist boat routes for years. It has the same limestone towers, some 400 of them, with more beaches, floating fishing villages, and, at last count, a tenth of the boats. Most of the overnight cruises launched since about 2018 sail here from the Got pier, and the day trips from Cat Ba town cover it by fast boat. If you want the bay without the traffic jam at Sung Sot cave, this is it.",
            tourCard: {
              slug: "cat-ba-island-2-days-lan-ha-bay-hiking-biking-kayaking-ha-long",
              title: "Cat Ba Island: 2 Days Lan Ha Bay - hiking, biking, kayaking (Ha Long)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 208.00",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/cat-ba-island-2-days-lan-ha-bay-hiking-biking-kayaking-ha-long/img0/1600.webp",
            },
          },
          {
            title: "What a Lan Ha cruise does",
            icon: "droplet",
            content: "A 2-day-1-night cruise from Got pier: boarding at noon, lunch, kayaking through the Dark Cave and Light Cave arch into a hidden lagoon, a swim at Ba Trai Dao (three peaches) beach, sunset on deck, and the next morning a visit to the Viet Hai fishing village by bicycle or a cave, back at the pier by 11:00. The three-day version reaches the outer islands and Bai Tu Long. Prices track the boat; the [choosing a cruise guide](/vietnam/ha-long/choosing-a-ha-long-bay-cruise) applies exactly to Lan Ha too.",
            tourCard: {
              slug: "cat-ba-island-lan-ha-bay-full-day-with-luxury-cruise-ha-long",
              title: "Cat Ba Island: Lan Ha Bay Full-Day with Luxury Cruise (Ha Long)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 49.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/cat-ba-island-lan-ha-bay-full-day-with-luxury-cruise-ha-long/img0/1600.webp",
            },
          },
          {
            title: "Cat Ba island",
            icon: "leaf",
            content: "Cat Ba is the largest island in the bay, half of it a national park protecting the Cat Ba langur, one of the rarest primates on earth, with about 70 left. The Ngu Lam peak trek is two hours from the park gate to a viewpoint over the karst; Cannon Fort above the town has the bay panorama and wartime tunnels; Cat Co beaches below the town are small and swimmable in summer. Cat Ba town itself is a strip of hotels and seafood restaurants and the base for budget day trips on the bay by fast boat, USD 25 to 45.",
            tourCard: {
              slug: "cat-ba-island-lan-ha-bay-boat-tour-lunch-beach-kayaking-ha-long",
              title: "Cat Ba Island: Lan Ha Bay boat tour - lunch, beach, kayaking (Ha Long)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 49.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/cat-ba-island-lan-ha-bay-boat-tour-lunch-beach-kayaking-ha-long/img0/1600.webp",
            },
          },
          {
            title: "Getting there",
            icon: "map",
            content: "From Hanoi: the expressway to Hai Phong then the Got pier (2.5 hours by limousine bus or cruise shuttle), where the cruises board and the car ferry crosses to Cat Ba in 15 minutes; Cat Ba town is a further 40 minutes across the island by bus. Direct bus-and-ferry packages from Hanoi to Cat Ba town take about four hours. From Ha Long city, a fast boat or the Tuan Chau ferry. The [getting to Ha Long guide](/vietnam/ha-long/getting-to-ha-long-bay-from-hanoi) covers the Ha Long side.",
            tourCard: {
              slug: "cat-ba-island-lan-ha-bay-fishing-tour-with-local-fishermen-ha-long",
              title: "Cat Ba Island: Lan Ha Bay Fishing Tour with local fishermen (Ha Long)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 68.00",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/cat-ba-island-lan-ha-bay-fishing-tour-with-local-fishermen-ha-long/img0/1600.webp",
            },
          },
          {
            title: "When",
            icon: "calendar",
            content: "March to May and September to November are the months: clear, warm, calm. Summer is hot with domestic crowds on Cat Ba's beaches and typhoon closures from July to September. December to February is cool and misty, atmospheric on the water and cold at night on deck. The langurs are not on the visitor trails; the trek is for the forest and the view.",
            tourCard: {
              slug: "ha-long-bay-to-lan-ha-bay-cat-ba-island-day-tour",
              title: "Ha Long Bay to Lan Ha Bay - Cat Ba Island Day Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 63.50",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-to-lan-ha-bay-cat-ba-island-day-tour/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What is the difference between Lan Ha Bay and Ha Long Bay?", a: "Same karst landscape; Lan Ha is the southern part around Cat Ba island, with more beaches and far fewer boats. Most newer overnight cruises sail Lan Ha." },
          { q: "How do I get to Lan Ha Bay from Hanoi?", a: "Expressway to Hai Phong and the Got pier, about 2.5 hours, where cruises board and the ferry crosses to Cat Ba." },
          { q: "Is Cat Ba island worth visiting?", a: "Yes for a day or two: the national park trek, Cannon Fort's view, small beaches in summer and budget day trips on Lan Ha by fast boat." },
          { q: "When is the best time for Lan Ha Bay?", a: "March to May and September to November: clear and calm. Cruises stop for typhoons from July to September." },
        ],
      };

    case "ha-long-bay-caves-and-islands-guide":
      return {
        title: "Ha Long Bay's Caves and Islands: Sung Sot, Thien Cung, Ti Top, Luon Cave, and What Each Cruise Route Sees",
        seoTitle: "Ha Long Bay Caves & Islands Guide 2026",
        description: "The named stops that fill every Ha Long itinerary, what is at each, which are crowded, the kayaking spots, the Cua Van floating village, and how routes 1 and 2 differ.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-luxury-cruise-sung-sot-cave-luon-cave-and-ti-top-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "landmark", label: "Sung Sot", value: "Surprise Cave, the largest, on route 2, always busy" },
          { icon: "landmark", label: "Thien Cung", value: "Heaven Palace cave, route 1, day-trip standard" },
          { icon: "mountain", label: "Ti Top", value: "Island with a beach and 400 steps to the viewpoint" },
          { icon: "droplet", label: "Luon", value: "Kayak or bamboo boat through an arch into a lagoon" },
          { icon: "ship", label: "Cua Van", value: "Floating fishing village, rowed by locals" },
          { icon: "map", label: "Routes", value: "1 (day, Thien Cung, Dau Go) and 2 (overnight, Sung Sot, Ti Top, Luon)" },
        ],
        sections: [

          {
            title: "How the bay is organised",
            icon: "map",
            content: "Ha Long's 1,600 islands are toured on fixed routes set by the management board, and every boat follows one: route 1 is the day-trip loop from Tuan Chau past the Kissing Rocks to Thien Cung and Dau Go caves; route 2 is the overnight loop to Sung Sot cave, Ti Top island and Luon cave, sleeping at anchor near Cua Van; routes 3 and 4 push to Bai Tu Long. Knowing the route tells you what you will see. The [day trip or overnight guide](/vietnam/ha-long/ha-long-bay-day-trip-or-overnight-cruise) explains which to pick.",
            tourCard: {
              slug: "ha-long-bay-luxury-cruise-sung-sot-cave-luon-cave-and-ti-top-by-local-operator",
              title: "Ha Long Bay Luxury Cruise: Sung Sot Cave, Luon Cave and Ti Top by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 148.50",
              duration: "7.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-luxury-cruise-sung-sot-cave-luon-cave-and-ti-top-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "The caves",
            icon: "landmark",
            content: "Sung Sot (Surprise) cave on Bo Hon island is the largest, three chambers on a paved 500-metre loop with lit formations and a window over the bay; every overnight boat visits and the path is a queue between 9:00 and 11:00. Thien Cung (Heaven Palace) is the day-trip cave, smaller, heavily lit, on Dau Go island beside the older Dau Go cave. Me Cung and Trinh Nu are quieter caves on some routes. Luon cave is not a cave to walk but an arch to paddle through into a lagoon ringed by cliffs, and it is the best 40 minutes on the bay.",
            tourCard: {
              slug: "halong-bay-titop-island-sung-sot-and-luon-caves",
              title: "Halong Bay, Titop Island, Sung Sot and Luon Caves",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 74.50",
              duration: "12 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/halong-bay-titop-island-sung-sot-and-luon-caves/img0/1600.webp",
            },
          },
          {
            title: "Islands and beaches",
            icon: "mountain",
            content: "Ti Top island, named for the Soviet cosmonaut who visited with Ho Chi Minh in 1962, has the bay's most-used beach and 400 steps to a viewpoint that gives the classic photograph; the beach is packed in summer afternoons. Soi Sim is the quieter alternative some boats use. The Kissing Rocks (Trong Mai), two chicken-shaped stacks, are the bay's symbol and a boat-side photo stop. Ban Sen and the Bai Tu Long islands are the reward of the three-day routes.",
            tourCard: {
              slug: "ha-noi-ha-long-bay-day-trip-titop-sung-sot-luon-cave-by-local-operator",
              title: "Ha Noi: Ha Long Bay Day Trip, Titop, Sung Sot, Luon Cave by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.50",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ha-noi-ha-long-bay-day-trip-titop-sung-sot-luon-cave-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Cua Van and the villages",
            icon: "ship",
            content: "The floating fishing villages, Cua Van, Vung Vieng and Ba Hang, were moved ashore in 2014 for environmental reasons; a few families remain as a cultural stop, rowing visitors through the anchorage in bamboo boats and showing the floating school and the pearl farms. It is a gentle half hour and a reminder that people lived on this water for generations. Tips to the rowers are expected.",
            tourCard: {
              slug: "ha-long-bay-full-day-cruise-buffet-kayak-and-sung-sot-cave-by-local-operator",
              title: "Ha Long Bay: Full-Day Cruise - Buffet, Kayak and Sung Sot Cave by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 30.00",
              duration: "12 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-full-day-cruise-buffet-kayak-and-sung-sot-cave-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "calendar",
            content: "Cave entries and the Ti Top landing are included in the bay's sightseeing fee, which cruises bundle. Wear shoes with grip in the caves; the paths are wet. The Sung Sot queue is worst mid-morning and thinnest at the first 7:30 landing, which the better cruises take. Kayaking runs unless the bay is rough; the [best time guide](/vietnam/ha-long/best-time-to-visit-ha-long-bay) has the seasons, and the [choosing a cruise](/vietnam/ha-long/choosing-a-ha-long-bay-cruise) page which boats do the early landings.",
            tourCard: {
              slug: "halong-bay-sung-sot-titop-island-and-luon-cave",
              title: "Halong Bay, Sung Sot, Titop Island and Luon Cave",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 53.00",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/halong-bay-sung-sot-titop-island-and-luon-cave/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Which cave is best in Ha Long Bay?", a: "Sung Sot for scale, on the overnight route; Luon cave for the kayak through the arch into the lagoon, which is the best stop on the bay." },
          { q: "What is Ti Top island?", a: "An island with the bay's main beach and 400 steps to a viewpoint, on the overnight route; named for cosmonaut Gherman Titov's 1962 visit." },
          { q: "Are the floating villages still inhabited?", a: "Mostly not: residents were moved ashore in 2014, and a few families remain at Cua Van and Vung Vieng as a cultural stop with bamboo-boat rides." },
          { q: "Do day trips see Sung Sot cave?", a: "Usually not: day trips follow route 1 to Thien Cung and Dau Go caves. Sung Sot, Ti Top and Luon are on the overnight route 2." },
        ],
      };

    case "ha-long-bay-with-kids":
      return {
        title: "Ha Long Bay with Kids: Which Cruise, Cabin and Route Work for Families, and What to Skip",
        seoTitle: "Ha Long Bay with Kids 2026",
        description: "Whether to do a day trip or an overnight with children, the family cabins and connecting rooms, kayaking and swimming ages, the cave steps, seasickness, and the boats that welcome families.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-2-day-1-night-or-3-day-2-night-with-a-6-star-cruise/img0/1600.webp",
        fastFacts: [
          { icon: "users", label: "Best ages", value: "5 and up for overnight; day trip from 3" },
          { icon: "ship", label: "Format", value: "2-day-1-night on a mid-range or family cruise" },
          { icon: "droplet", label: "Kayaking", value: "Double kayaks, children from about 6 with an adult" },
          { icon: "mountain", label: "Ti Top steps", value: "400 steps; skip with toddlers" },
          { icon: "bed", label: "Cabins", value: "Family cabins or connecting rooms on larger boats" },
          { icon: "calendar", label: "Season", value: "April to June and September to October" },
        ],
        sections: [

          {
            title: "Day or night",
            icon: "ship",
            content: "With children under five, a day trip from Hanoi (12 hours door to door, six on the water) is long but avoids the cabin question. From about five upwards the overnight is the better day: a cabin with a window on the water, kayaking, a swim, the sunset deck and the cave next morning, and the children remember it. Choose a 2-day-1-night; three days is too long for most families. The [day trip or overnight guide](/vietnam/ha-long/ha-long-bay-day-trip-or-overnight-cruise) has the general case.",
            tourCard: {
              slug: "ha-long-bay-2-day-1-night-or-3-day-2-night-with-a-6-star-cruise",
              title: "Ha Long Bay 2-Day 1-Night or 3-Day 2-Night With A 6-Star Cruise",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 335.50",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-2-day-1-night-or-3-day-2-night-with-a-6-star-cruise/img0/1600.webp",
            },
          },
          {
            title: "Choosing the boat",
            icon: "bed",
            content: "Larger mid-range and premium cruises (20 to 40 cabins) have family cabins or connecting rooms, children's rates, and staff used to families; the small boutique boats with eight cabins are quieter and often adults-oriented. Look for a sundeck with rails, a swimming platform, a kayaking policy that allows children in doubles, and a cabin with a bathtub rather than a shower if the children are small. The [choosing a cruise guide](/vietnam/ha-long/choosing-a-ha-long-bay-cruise) covers the classes; ask the operator directly about the cabin layout before booking.",
            tourCard: {
              slug: "halong-bay-cruise-cave-titop-island-and-kayak-bamboo-boat-ha-long",
              title: "Halong Bay Cruise: Cave, Titop Island and Kayak/Bamboo Boat (Ha Long)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 118.50",
              duration: "13 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/halong-bay-cruise-cave-titop-island-and-kayak-bamboo-boat-ha-long/img0/1600.webp",
            },
          },
          {
            title: "Activities by age",
            icon: "droplet",
            content: "Kayaking in doubles works from about six with an adult; younger children ride in the bamboo rowing boats through Luon cave instead. Swimming from the boat is for confident swimmers with life jackets, which are provided. Ti Top's 400 steps are fine for school-age children and not for toddlers; the beach at the bottom is the alternative. Sung Sot cave is a paved 500-metre loop with steps, manageable from about four. Cooking demonstrations, squid fishing at night and tai chi at dawn keep the older ones busy.",
            tourCard: {
              slug: "ha-long-bay-cruise-with-lunch-and-activities",
              title: "Ha Long Bay Cruise with Lunch and Activities",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 109.50",
              duration: "Full day",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-bay-cruise-with-lunch-and-activities/img0/1600.webp",
            },
          },
          {
            title: "Comfort and safety",
            icon: "shield",
            content: "The bay is sheltered and seasickness is rare, but the sea can be choppy on the transfer tender in wind. Life jackets are mandatory on tenders and kayaks. Cabins have air conditioning; bring a light jacket for the deck from November to March. Food on cruises is buffet or set menu with plain options (rice, noodles, fruit) that children eat; tell the operator about allergies. The shuttle from Hanoi is 2.5 hours each way with a stop, which is the hardest part of the trip for small children.",
            tourCard: {
              slug: "lan-ha-bay-2-3-day-cruise-with-private-cabin-with-balcony-ha-long",
              title: "Lan Ha Bay: 2–3 Day Cruise with Private Cabin with Balcony (Ha Long)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 351.00",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/lan-ha-bay-2-3-day-cruise-with-private-cabin-with-balcony-ha-long/img0/1600.webp",
            },
          },
          {
            title: "When",
            icon: "calendar",
            content: "April to June and September to October are warm enough to swim and calm enough to kayak. July and August are hot and are the typhoon months, when cruises cancel at short notice; December to February is cool and misty, no swimming, but atmospheric. The [best time guide](/vietnam/ha-long/best-time-to-visit-ha-long-bay) has the detail. Book family cabins two to four weeks ahead in high season.",
            tourCard: {
              slug: "otis-ha-long-bay-luxury-cruise-buffet-and-stylish-deck",
              title: "Otis Ha Long Bay Luxury Cruise, Buffet and Stylish Deck",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 73.00",
              duration: "Flexible",
              image: "https://images.asiabylocals.com/asiabylocals/tours/otis-ha-long-bay-luxury-cruise-buffet-and-stylish-deck/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Ha Long Bay suitable for children?", a: "Yes from about five for an overnight cruise and from three for a day trip. Choose a larger cruise with family cabins and a swimming platform." },
          { q: "Can kids kayak in Ha Long Bay?", a: "From about six in a double kayak with an adult, life jackets provided. Younger children use the bamboo rowing boats." },
          { q: "Which is better with kids, a day trip or an overnight cruise?", a: "Overnight from about five: kayaking, swimming, the sunset and the cave next morning. A day trip is 12 hours door to door with six on the water." },
          { q: "When is the best time to take children to Ha Long Bay?", a: "April to June and September to October, warm enough to swim and calm for kayaking; avoid the typhoon months of July to September." },
        ],
      };

    case "bai-tu-long-bay-guide":
      return {
        title: "Bai Tu Long Bay: The Empty Corner of Ha Long, the Three-Day Cruises, Vung Vieng, and Who It Suits",
        seoTitle: "Bai Tu Long Bay Guide 2026",
        description: "What lies north-east of the crowded Ha Long routes: the same karst with almost no boats, the two-night cruises that go there, Vung Vieng village and Thien Canh Son cave, and the trade-off against Lan Ha.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bai-tu-long-bay-cruise-with-vung-vieng-fishing-village-in-ha-long/img0/1600.webp",
        fastFacts: [
          { icon: "ship", label: "Where", value: "North-east of Ha Long Bay, Quang Ninh province" },
          { icon: "clock", label: "Cruise", value: "2-day-1-night or 3-day-2-night from Ha Long" },
          { icon: "landmark", label: "Stops", value: "Thien Canh Son cave, Vung Vieng village, Cong Do, Cap La" },
          { icon: "users", label: "Boats", value: "A handful of operators licensed for the routes" },
          { icon: "droplet", label: "Kayaking", value: "Cong Dam lagoons, quiet water" },
          { icon: "calendar", label: "Best", value: "March to May, September to November" },
        ],
        sections: [

          {
            title: "The quiet bay",
            icon: "ship",
            content: "Bai Tu Long is the north-eastern third of the Ha Long world heritage area, the same drowned-karst landscape stretching towards the Chinese border, and it is where the bay is still empty: a national park of islands with a handful of licensed cruise operators, no day-trip traffic, and anchorages where yours is the only boat. It costs a longer sail from Ha Long and a night more on the water, which is exactly what keeps it quiet.",
            tourCard: {
              slug: "bai-tu-long-bay-cruise-with-vung-vieng-fishing-village-in-ha-long",
              title: "Bai Tu Long Bay Cruise with Vung Vieng fishing Village in Ha Long",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 260.50",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/bai-tu-long-bay-cruise-with-vung-vieng-fishing-village-in-ha-long/img0/1600.webp",
            },
          },
          {
            title: "What a cruise does",
            icon: "landmark",
            content: "Boats board at Ha Long (Tuan Chau or Hon Gai) and sail north-east for three hours past the busy routes, then two days of the bay to yourselves: kayaking the Cong Dam lagoons, Thien Canh Son cave with its view from the mouth, the Vung Vieng floating village rowed by former fishing families, a swim at Cap La or Ban Chan beach, squid fishing from the deck at night, and the return on the second or third morning. The two-night version reaches furthest; the one-night version gives a taste with a long sail each way.",
            tourCard: {
              slug: "ha-long-and-bai-tu-long-bay-cruise-with-kayaking-and-buffet-lunch-by-local-operator",
              title: "Ha Long and Bai Tu Long Bay Cruise with Kayaking and Buffet Lunch by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 55.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ha-long-and-bai-tu-long-bay-cruise-with-kayaking-and-buffet-lunch-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Bai Tu Long or Lan Ha",
            icon: "map",
            content: "Both are the answer to the crowded core routes. Lan Ha, off Cat Ba, is closer to Hanoi, has more beaches and more boats to choose from, and works as a one-night cruise; the [Lan Ha guide](/vietnam/ha-long/lan-ha-bay-and-cat-ba-guide) covers it. Bai Tu Long is emptier still, wilder, and best over two nights; it suits people who want the bay as a landscape rather than as activities, and photographers. If you have one night, Lan Ha; two nights and a wish for silence, Bai Tu Long.",
            tourCard: {
              slug: "deluxe-bai-tu-long-bay-2-day-cruise-with-meals-in-ha-long",
              title: "Deluxe Bai Tu Long Bay 2-Day Cruise with Meals in Ha Long",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 439.50",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/deluxe-bai-tu-long-bay-2-day-cruise-with-meals-in-ha-long/img0/1600.webp",
            },
          },
          {
            title: "Boats and cost",
            icon: "users",
            content: "Fewer operators run Bai Tu Long, mostly mid-range and premium wooden junks and small ships with 10 to 30 cabins; prices run above the equivalent Ha Long boat because of the longer sailing. The [choosing a cruise guide](/vietnam/ha-long/choosing-a-ha-long-bay-cruise) framework applies: cabin class, deck, kayaking policy, early landings. Book three to six weeks ahead in high season; the licensed boats are few.",
            tourCard: {
              slug: "bhaya-cruises-2-day-halong-bay-tour-ha-long",
              title: "Bhaya Cruises 2-Day Halong Bay Tour (Ha Long)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 221.00",
              duration: "22 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/bhaya-cruises-2-day-halong-bay-tour-ha-long/img0/1600.webp",
            },
          },
          {
            title: "When",
            icon: "calendar",
            content: "March to May and September to November for calm, clear water. Summer brings heat and the typhoon closures; the north-east monsoon from December to February makes Bai Tu Long colder and mistier than the sheltered core, and the long sail rougher. The [best time guide](/vietnam/ha-long/best-time-to-visit-ha-long-bay) has the months, and the [getting to Ha Long](/vietnam/ha-long/getting-to-ha-long-bay-from-hanoi) page the transfer.",
            tourCard: {
              slug: "la-regina-4-star-cruise-bai-tu-long-bay-in-ha-long",
              title: "La Regina 4 star cruise - Bai Tu Long Bay in Ha Long",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 156.00",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/la-regina-4-star-cruise-bai-tu-long-bay-in-ha-long/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What is Bai Tu Long Bay?", a: "The north-eastern part of the Ha Long heritage area: the same karst islands with almost no boats, visited by a few licensed two- and three-day cruises." },
          { q: "Is Bai Tu Long better than Ha Long Bay?", a: "Quieter and wilder, with the same landscape; it needs a longer sail and ideally two nights. The core Ha Long routes have the famous caves and the crowds." },
          { q: "How long is a Bai Tu Long cruise?", a: "Two days and one night at minimum; three days and two nights to reach the far islands. Boats leave from Ha Long, not Cat Ba." },
          { q: "Should I choose Bai Tu Long or Lan Ha?", a: "One night and closer to Hanoi: Lan Ha. Two nights and a wish for empty water: Bai Tu Long." },
        ],
      };

    case "is-hop-on-hop-off-bus-worth-it-ha-long":
      return {
        title: "Is the Hop-On Hop-Off Bus Tour Worth It in Ha Long?",
        description: "An honest look at Ha Long's city sightseeing hop-on hop-off bus tour, a land-based city option distinct from the bay's usual cruise and kayaking tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/city-sightseeing-hop-on-hop-off-bus-tour-in-ha-long/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This flexible hop-on hop-off bus covers Ha Long city's land-based sights, a good complement to a bay cruise for travelers who want to see the city itself rather than only the karst islands and water.",
            tourCard: { slug: "city-sightseeing-hop-on-hop-off-bus-tour-in-ha-long", title: "City Sightseeing Hop-On Hop-Off Bus Tour in Ha Long", description: "A flexible hop-on hop-off bus tour of Ha Long city's sights.", price: "From $25", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/city-sightseeing-hop-on-hop-off-bus-tour-in-ha-long/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Most visitors come to Ha Long specifically for a bay cruise, so treat this as a flexible add-on for extra city time rather than the main reason to visit.",
          },
        ],
        faqs: [
          { q: "Is the hop-on hop-off bus worth it in Ha Long?", a: "Yes, as a flexible way to see the city's land-based sights, best as a complement to a bay cruise rather than the main activity." },
        ],
      };

    case "is-overnight-cruise-worth-it-ha-long":
      return {
        title: "Is an Overnight Ha Long Bay Cruise Worth It?",
        description: "An honest look at the classic 2-day, 1-night Ha Long Bay cruise, the standard way to see the bay's limestone karsts beyond a rushed day trip.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200651/asiabylocals/tours/2-day-1-night-ha-long-bay-by-amanda-cruise/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Ha Long Bay's thousands of limestone karsts are genuinely best seen over an overnight stay, with sunrise and sunset light on the water that a single rushed day trip from Hanoi can't capture, plus time for kayaking and cave visits without feeling hurried.",
            tourCard: { slug: "2-day-1-night-ha-long-bay-by-amanda-cruise", title: "2-Day, 1-Night Ha Long Bay by Amanda Cruise", description: "A classic overnight Ha Long Bay cruise.", price: "From $291", duration: "2 days", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200651/asiabylocals/tours/2-day-1-night-ha-long-bay-by-amanda-cruise/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Dozens of cruise operators run near-identical overnight itineraries at different price points — the boat and cabin quality is what actually varies, not the bay itself.",
          },
        ],
        faqs: [
          { q: "Is an overnight Ha Long Bay cruise worth it?", a: "Yes, for sunrise and sunset light over the limestone karsts and unhurried time for kayaking and caves that a single day trip can't offer." },
        ],
      };

    case "is-lan-ha-bay-cruise-worth-it-ha-long":
      return {
        title: "Is a Lan Ha Bay Cruise Worth It?",
        description: "An honest look at cruising Lan Ha Bay, a quieter neighboring bay to Ha Long with the same limestone karst scenery and far fewer boats.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-1-night-ha-long-and-lan-ha-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Lan Ha Bay sits right next to Ha Long Bay with the same dramatic limestone karst scenery, but sees genuinely fewer boats and tourists, making it the better pick for travelers who've heard Ha Long Bay itself can get crowded.",
            tourCard: { slug: "2-day-1-night-ha-long-and-lan-ha-tour", title: "2-Day, 1-Night Ha Long and Lan Ha Tour", description: "An overnight cruise combining Ha Long Bay and the quieter Lan Ha Bay.", price: "From $247", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-1-night-ha-long-and-lan-ha-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Many cruises combine both bays in one itinerary, so you don't have to choose — ask your operator about the specific route before booking.",
          },
        ],
        faqs: [
          { q: "Is Lan Ha Bay worth visiting instead of Ha Long Bay?", a: "It's a good complement rather than a replacement — the same dramatic scenery with genuinely fewer boats and crowds." },
        ],
      };

    case "is-bai-tu-long-bay-cruise-worth-it-ha-long":
      return {
        title: "Is a Bai Tu Long Bay Cruise Worth It?",
        description: "An honest look at cruising Bai Tu Long Bay, the most remote and least-visited of the three bays in the Ha Long area.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-1-night-bai-tu-long-bay-cruise-with-activities-in-ha-long/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Of the three bays in the area, Bai Tu Long is the most remote and least-visited, genuinely further off the main tourist route than Ha Long or even Lan Ha Bay, with the same karst scenery but a noticeably more peaceful, uncrowded feel.",
            tourCard: { slug: "2-day-1-night-bai-tu-long-bay-cruise-with-activities-in-ha-long", title: "2-Day, 1-Night Bai Tu Long Bay Cruise with Activities", description: "An overnight cruise through the remote Bai Tu Long Bay.", price: "From $221", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-1-night-bai-tu-long-bay-cruise-with-activities-in-ha-long/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Worth it specifically for travelers who've already done a standard Ha Long Bay cruise and want a genuinely quieter version of the same scenery.",
          },
        ],
        faqs: [
          { q: "Is Bai Tu Long Bay worth visiting?", a: "Yes, it's the most remote and least-visited of the area's three bays, with the same karst scenery and a noticeably more peaceful feel." },
        ],
      };

    case "is-day-cruise-worth-it-ha-long":
      return {
        title: "Is a 1-Day Ha Long Bay Cruise Worth It?",
        description: "An honest look at the 1-day luxury Ha Long Bay cruise, for travelers without time for an overnight stay on the water.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/1-day-ha-long-bay-luxury-cruise-with-buffet/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A single-day cruise covers the bay's main limestone karst scenery, caves, and a buffet lunch without the time commitment of an overnight stay, a reasonable option for travelers with limited time even though it misses the sunrise and sunset light an overnight cruise captures.",
            tourCard: { slug: "1-day-ha-long-bay-luxury-cruise-with-buffet", title: "1-Day Ha Long Bay Luxury Cruise with Buffet", description: "A full-day Ha Long Bay cruise with a buffet lunch included.", price: "From $98", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/1-day-ha-long-bay-luxury-cruise-with-buffet/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "If your schedule genuinely allows it, an overnight cruise gives a meaningfully fuller experience — this is the right call specifically when time is the limiting factor.",
          },
        ],
        faqs: [
          { q: "Is a 1-day Ha Long Bay cruise worth it?", a: "Yes, specifically for travelers without time for an overnight stay — it covers the main scenery and caves, just without the sunrise and sunset light." },
        ],
      };

    case "is-cat-ba-island-tour-worth-it-ha-long":
      return {
        title: "Is the Cat Ba Island Tour Worth It from Ha Long?",
        description: "An honest look at the Cat Ba Island adventure combined with a Lan Ha Bay cruise, pairing island hiking and beaches with the karst-studded water.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-cat-ba-island-adventure-and-lan-ha-bay-cruise/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Cat Ba is the largest island in the Ha Long Bay area, with genuine hiking trails, national park, and beaches beyond just boat-based sightseeing, pairing land-based activity with a Lan Ha Bay cruise for a more varied 2-day trip than a cruise-only itinerary.",
            tourCard: { slug: "2-day-cat-ba-island-adventure-and-lan-ha-bay-cruise", title: "2-Day Cat Ba Island Adventure and Lan Ha Bay Cruise", description: "A 2-day trip combining Cat Ba Island activities with a Lan Ha Bay cruise.", price: "From $156", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-cat-ba-island-adventure-and-lan-ha-bay-cruise/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Good for travelers who want more than pure boat time — the island's national park and beaches add genuine variety to the standard cruise itinerary.",
          },
        ],
        faqs: [
          { q: "Is Cat Ba Island worth adding to a Ha Long Bay trip?", a: "Yes, for genuine land-based hiking and beaches beyond pure boat sightseeing, adding variety to a standard cruise-only itinerary." },
        ],
      };

    case "is-ninh-binh-ha-long-combo-worth-it":
      return {
        title: "Is the Ninh Binh and Ha Long Bay Combo Tour Worth It?",
        description: "An honest look at the 2-day Ninh Binh and Ha Long Bay all-inclusive tour, pairing limestone karst scenery on land with the bay's cruise on water.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-ninh-binh-and-ha-long-bay-all-inclusive/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ninh Binh is often called 'Ha Long Bay on land', with the same dramatic limestone karst scenery but reached by small boat through rice paddies rather than open sea, and pairing both in one 2-day trip gives the complete karst-landscape picture from two genuinely different angles.",
            tourCard: { slug: "2-day-ninh-binh-and-ha-long-bay-all-inclusive", title: "2-Day Ninh Binh and Ha Long Bay All-Inclusive", description: "A 2-day combination tour of Ninh Binh and Ha Long Bay.", price: "From $178", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-ninh-binh-and-ha-long-bay-all-inclusive/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good efficient pairing if you're short on time and want to see Vietnam's karst landscapes both on land and at sea in a single short trip.",
          },
        ],
        faqs: [
          { q: "Is the Ninh Binh and Ha Long Bay combo worth it?", a: "Yes, for seeing the same limestone karst landscape from two genuinely different angles, land and sea, in one efficient trip." },
        ],
      };

    case "is-yen-tu-mountain-tour-worth-it-ha-long":
      return {
        title: "Is the Yen Tu Mountain Tour Worth It from Ha Long?",
        description: "An honest look at the Yen Tu Mountain UNESCO cultural heritage day tour, a significant Buddhist pilgrimage site genuinely different from the bay's boat-based sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/yen-tu-mountain-unesco-cultural-heritage-day-tour-in-ha-long/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yen Tu is one of Vietnamese Buddhism's most significant pilgrimage mountains, where a 13th-century king founded the Truc Lam Zen tradition, and climbing to its summit pagoda (by cable car or on foot) gives a genuinely different, land-based cultural day distinct from the bay's boat-based cruising and kayaking.",
            tourCard: { slug: "yen-tu-mountain-unesco-cultural-heritage-day-tour-in-ha-long", title: "Yen Tu Mountain UNESCO Cultural Heritage Day Tour", description: "A day tour to the Yen Tu Mountain Buddhist pilgrimage site.", price: "From $362", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/yen-tu-mountain-unesco-cultural-heritage-day-tour-in-ha-long/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A cable car option exists if you'd rather skip the steep hike to the summit pagoda — worth asking about if stairs and climbing are a concern.",
          },
        ],
        faqs: [
          { q: "Is Yen Tu Mountain worth visiting from Ha Long?", a: "Yes, for a genuinely different land-based cultural day at one of Vietnamese Buddhism's most significant pilgrimage sites, distinct from the bay's boat-based sightseeing." },
        ],
      };

    case "is-ngu-lam-peak-trek-worth-it-ha-long":
      return {
        title: "Is the Ngu Lam Peak Trek and Trung Trang Cave Worth It from Ha Long?",
        description: "An honest look at the half-day trek to Ngu Lam Peak and Trung Trang Cave on Cat Ba Island, a land-based alternative to Ha Long's boat cruises.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/halfday-trek-to-ngu-lam-peak-and-trung-trang-cave-in-ha-long/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nearly every Ha Long activity is boat-based, so this hiking trip to a Cat Ba Island peak and cave gives a genuine land perspective on the limestone karst scenery — a good complement to a day or overnight cruise rather than a replacement for it.",
            tourCard: { slug: "halfday-trek-to-ngu-lam-peak-and-trung-trang-cave-in-ha-long", title: "Halfday Trek to Ngu Lam peak and Trung Trang cave in Ha Long", description: "A half-day trek to Ngu Lam Peak and Trung Trang Cave on Cat Ba Island.", price: "From $30", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/halfday-trek-to-ngu-lam-peak-and-trung-trang-cave-in-ha-long/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pair this with a Cat Ba or Lan Ha Bay cruise rather than treating it as a standalone Ha Long trip, since it's based on Cat Ba Island.",
          },
        ],
        faqs: [
          { q: "Is the Ngu Lam Peak trek worth it from Ha Long?", a: "Yes, for a genuine land-based perspective on the karst scenery, best paired with a boat cruise rather than as a standalone trip." },
        ],
      };

    case "is-poseidon-night-cruise-worth-it-ha-long":
      return {
        title: "Is the Poseidon DJ and Night Cruise Worth It in Ha Long?",
        description: "An honest look at the Poseidon DJ and night cruise experience, a nightlife-focused alternative to Ha Long's daytime sightseeing cruises.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/poseidon-dj-and-night-cruise-experience-in-ha-long/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a genuinely different product from the sightseeing-focused day and overnight cruises — a short, DJ-led party cruise for travelers wanting nightlife over scenery and quiet, rather than the standard cave-and-kayak itinerary.",
            tourCard: { slug: "poseidon-dj-and-night-cruise-experience-in-ha-long", title: "Poseidon DJ and Night Cruise Experience in Ha Long", description: "A DJ-led night cruise experience in Ha Long Bay.", price: "From $36", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/poseidon-dj-and-night-cruise-experience-in-ha-long/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "If scenery and quiet are your priority, a standard sightseeing cruise is the better fit — this one is specifically for a nightlife atmosphere.",
          },
        ],
        faqs: [
          { q: "Is the Poseidon night cruise worth it in Ha Long?", a: "Yes if you want nightlife over scenery — it's a genuinely different, DJ-led party format from the standard sightseeing cruises." },
        ],
      };

    case "is-monkey-island-tour-worth-it-ha-long":
      return {
        title: "Is the Lan Ha and Monkey Island Boat Trip Worth It from Ha Long?",
        description: "An honest look at the Lan Ha and Monkey Island full-day boat trip, a wildlife-focused stop distinct from the standard Ha Long cruise itinerary.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lan-ha-and-monkey-island-full-day-boat-trip/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Monkey Island adds a genuine wildlife-watching stop to the standard Lan Ha Bay cruise format, giving the day a distinct highlight beyond caves and kayaking — a good pick if you specifically want an animal encounter alongside the scenery.",
            tourCard: { slug: "lan-ha-and-monkey-island-full-day-boat-trip", title: "Lan Ha and Monkey Island Full Day Boat Trip", description: "A full-day boat trip to Lan Ha Bay and Monkey Island.", price: "From $41", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/lan-ha-and-monkey-island-full-day-boat-trip/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Keep a respectful distance from the monkeys and don't feed them directly — follow your guide's instructions around the wild (not tame) animals.",
          },
        ],
        faqs: [
          { q: "Is the Monkey Island boat trip worth it?", a: "Yes for a genuine wildlife-watching highlight added to the standard Lan Ha Bay cruise format." },
        ],
      };

    case "is-cat-ba-trekking-overnight-worth-it-ha-long":
      return {
        title: "Is the 2-Day Cat Ba Trekking and Lan Ha Bay Adventure Worth It from Hanoi?",
        description: "An honest look at the 2-day, 1-night Cat Ba trekking and Lan Ha Bay adventure, combining hiking and an overnight cruise.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining genuine Cat Ba Island trekking with an overnight Lan Ha Bay cruise gives a fuller, more active 2-day experience than a standard overnight cruise alone, for travelers who want real hiking distance alongside the boat portion.",
            tourCard: { slug: "from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure", title: "From Hanoi 2-Day 1-Night: Cat Ba Trekking and Lan Ha Bay Adventure", description: "A 2-day, 1-night trip combining Cat Ba Island trekking and a Lan Ha Bay cruise.", price: "From $192", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come with reasonable fitness for the trekking portion — this is a more physically active 2 days than a standard overnight cruise.",
          },
        ],
        faqs: [
          { q: "Is the Cat Ba trekking and Lan Ha Bay combo worth it?", a: "Yes for travelers wanting genuine hiking distance alongside the boat portion, a more active alternative to a standard overnight cruise." },
        ],
      };

    case "is-tam-coc-ebike-tour-worth-it-ha-long":
      return {
        title: "Is the Tam Coc E-Bike and Dungj Valley Tour Worth It?",
        description: "An honest look at the Tam Coc e-bike and Dungj Valley tour, a Ninh Binh region day trip.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Covering Tam Coc's rice-field valleys and limestone karsts by e-bike gives a genuinely different, land-based landscape than Ha Long's boat-based bay scenery, worth it specifically for travelers wanting variety beyond another cruise.",
            tourCard: { slug: "tam-coc-e-bike-and-dundj-valley-tour", title: "Tam Coc E-Bike and Dundj Valley Tour", description: "An e-bike tour through Tam Coc and Dungj Valley.", price: "From $52", duration: "7.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear sun protection and comfortable clothing — this is an active e-bike route through open countryside with limited shade.",
          },
        ],
        faqs: [
          { q: "Is the Tam Coc e-bike tour worth it?", a: "Yes, for travelers wanting genuine landscape variety beyond another Ha Long Bay boat cruise." },
        ],
      };

    case "is-ha-giang-loop-3-day-worth-it-ha-long":
      return {
        title: "Is the Ha Giang Loop 3-Day, 2-Night Tour Worth It?",
        description: "An honest look at the Ha Giang Loop 3-day, 2-night tour beyond the classic route.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ha Giang's mountain passes give a completely different kind of Vietnamese scenery than Ha Long's limestone bay, worth it specifically for travelers with extra days wanting dramatic highland roads and remote villages rather than more boat time.",
            tourCard: { slug: "ha-giang-loop-3-day-2-night-beyond-the-classic-route-in-ha-long", title: "Ha Giang Loop 3-Day 2-Night – Beyond the Classic Route", description: "A 3-day, 2-night Ha Giang Loop tour beyond the classic route.", price: "From $66", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm whether you're riding yourself or on the back of a guide's motorbike, since the mountain roads require real riding experience either way.",
          },
        ],
        faqs: [
          { q: "Is the Ha Giang Loop 3-day tour worth it?", a: "Yes, specifically for travelers with extra days wanting dramatic mountain scenery and remote villages, a completely different trip from Ha Long Bay's limestone karsts." },
        ],
      };

    case "is-dinner-cruise-buffet-live-music-worth-it-ha-long":
      return {
        title: "Is the Dinner Cruise with Buffet and Live Music Worth It in Ha Long?",
        description: "An honest look at the dinner cruise with buffet and live music in Ha Long.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This cruise focuses on a proper buffet dinner with live music rather than the DJ-led party format of the Poseidon night cruise, worth it specifically for travelers wanting a relaxed evening meal on the water rather than a nightlife atmosphere.",
            tourCard: { slug: "dinner-cruise-with-buffet-and-live-music-in-ha-long", title: "Dinner Cruise with Buffet and Live Music in Ha Long", description: "A dinner cruise with a buffet meal and live music in Ha Long.", price: "From $70", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "If you want a party atmosphere with a DJ, the Poseidon night cruise is the better fit instead — this one is built around a relaxed dinner.",
          },
        ],
        faqs: [
          { q: "Is the dinner cruise with buffet and live music worth it in Ha Long?", a: "Yes, specifically for travelers wanting a relaxed evening meal on the water, distinct from the DJ-led party format of the Poseidon night cruise." },
        ],
      };

    case "is-halong-sky-paragliding-worth-it-ha-long":
      return {
        title: "Is the Halong Sky Tour Powered Paragliding Worth It?",
        description: "An honest look at the Halong Sky Tour powered paragliding experience.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A powered paragliding flight gives a genuinely different aerial view of Ha Long Bay's limestone karsts than any boat cruise, worth it specifically for travelers wanting an adrenaline activity with a real bay-view payoff.",
            tourCard: { slug: "halong-sky-tour-powered-paragliding-ha-long", title: "Halong Sky Tour: Powered Paragliding", description: "A powered paragliding flight over Ha Long Bay.", price: "From $117", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/from-hanoi-2-day-1-night-cat-ba-trekking-and-lan-ha-bay-adventure/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book earlier in the day when winds tend to be calmer and more consistent for flying.",
          },
        ],
        faqs: [
          { q: "Is the Halong Sky powered paragliding tour worth it?", a: "Yes, for a genuinely different aerial view of the bay's limestone karsts, with more adrenaline than any boat cruise." },
        ],
      };

    case "is-sunset-bbq-fishing-locals-worth-it-ha-long":
      return {
        title: "Is the Ha Long Sunset BBQ Fishing Tour with Locals Worth It?",
        description: "An honest look at Ha Long's sunset BBQ fishing tour aboard a boat with local fishermen.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuinely local, hands-on evening rather than a big-ship buffet cruise — this puts you on a boat with actual local fishermen for sunset fishing, followed by a BBQ of what's caught, a far more intimate experience than the standard Halong cruise crowd.",
            tourCard: { slug: "sunset-bbq-fishing-tour-with-locals-by-boat-cruise-in-ha-long", title: "Sunset BBQ Fishing tour with Locals by Boat Cruise in Ha Long", description: "A sunset fishing tour with local fishermen followed by a BBQ in Ha Long.", price: "From $142", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Go in with realistic expectations on the catch — like any fishing trip, what ends up on the grill depends on the day.",
          },
        ],
        faqs: [
          { q: "Is the sunset BBQ fishing tour with locals worth it in Ha Long?", a: "Yes, for travelers wanting a genuinely intimate, local experience distinct from the big-ship cruise crowd." },
        ],
      };

    case "is-bioluminescent-plankton-kayak-worth-it-ha-long":
      return {
        title: "Is the Lan Ha Bay Sunset & Bioluminescent Plankton Kayak Tour Worth It?",
        description: "An honest look at Lan Ha Bay's sunset kayak tour featuring bioluminescent plankton.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if the conditions line up — kayaking through water that glows with bioluminescent plankton after dark is a genuinely rare natural phenomenon, paired here with a sunset paddle beforehand, a distinctive evening beyond a standard cruise dinner.",
            tourCard: { slug: "lan-ha-bay-sunset-bioluminescent-plankton-kayak-tour-ha-long", title: "Lan Ha Bay: Sunset + Bioluminescent Plankton Kayak Tour (Ha Long)", description: "A sunset kayak tour in Lan Ha Bay featuring bioluminescent plankton after dark.", price: "From $125", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bioluminescence is seasonal and weather-dependent, so ask the operator about recent sightings before booking if this is your main draw.",
          },
        ],
        faqs: [
          { q: "Is the bioluminescent plankton kayak tour worth it in Lan Ha Bay?", a: "Yes, when conditions cooperate, for a genuinely rare natural phenomenon beyond a standard sunset cruise." },
        ],
      };

    case "is-jacuzzi-buffet-cruise-worth-it-ha-long":
      return {
        title: "Is the Ha Long Bay Day Tour with Apollo Cruise, Jacuzzi, and Buffet Worth It?",
        description: "An honest look at Ha Long Bay's day cruise featuring an onboard jacuzzi and buffet.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if onboard comfort matters as much as the scenery — this day cruise includes a genuine jacuzzi and buffet spread, a more indulgent, relaxation-focused version of the standard sightseeing-only day cruise.",
            tourCard: { slug: "ha-long-bay-day-tour-apollo-cruise-jacuzzi-buffet", title: "Ha Long Bay Day Tour - Apollo Cruise, Jacuzzi, Buffet", description: "A day cruise in Ha Long Bay featuring an onboard jacuzzi and buffet.", price: "From $99", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit for the jacuzzi, and pace your buffet eating if you also plan to use the pool afterward.",
          },
        ],
        faqs: [
          { q: "Is the jacuzzi and buffet cruise worth it in Ha Long Bay?", a: "Yes, for travelers wanting a more indulgent, comfort-focused day cruise beyond standard sightseeing." },
        ],
      };

    case "is-catba-national-park-museum-cruise-worth-it-ha-long":
      return {
        title: "Is the Cat Ba National Park Museum, Cave and Sunset Cruise Worth It?",
        description: "An honest look at the Cat Ba National Park museum, cave, and sunset cruise combination tour.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want the ecological and historical context behind Cat Ba before the scenic payoff — this pairs the national park's museum and cave with a sunset cruise, giving substance alongside the standard scenic boat ride.",
            tourCard: { slug: "cat-ba-national-park-museum-cave-and-sunset-cruise", title: "Cat Ba National Park Museum, Cave and Sunset Cruise", description: "A combination tour of Cat Ba National Park's museum, a cave, and a sunset cruise.", price: "From $101", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "The museum stop gives useful context on Cat Ba's wildlife and geology that makes the later cave and cruise portions more meaningful.",
          },
        ],
        faqs: [
          { q: "Is the Cat Ba National Park museum, cave and sunset cruise worth it?", a: "Yes, for travelers wanting ecological and historical context alongside the standard scenic cruise." },
        ],
      };

    case "is-inland-city-tour-worth-it-ha-long":
      return {
        title: "Is the Ha Long Inland City Tour Worth It?",
        description: "An honest look at Ha Long's inland city tour, away from the famous bay itself.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Worth it specifically if you've already done the bay cruise and have extra time — this tour covers Ha Long city itself rather than the famous karsts and water, a different, less-visited side of the destination.",
            tourCard: { slug: "h-long-inland-city-tour-in-ha-long", title: "Hạ Long: Inland City Tour in Ha Long", description: "An inland city tour of Ha Long, away from the bay itself.", price: "From $155", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Treat this as a secondary activity after your main bay cruise, not a replacement for it — the bay is still Ha Long's primary draw.",
          },
        ],
        faqs: [
          { q: "Is the Ha Long inland city tour worth it?", a: "Yes, as a secondary activity for travelers with extra time after the main bay cruise, offering a different, less-visited side of the destination." },
        ],
      };

    case "is-catamaran-trampoline-waterslide-worth-it-ha-long":
      return {
        title: "Is the Halong Catamaran 5-Star Day Cruise with Trampoline & Water Slide Worth It?",
        description: "An honest look at Ha Long's catamaran day cruise featuring an onboard trampoline and water slide.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, especially for families with kids — this catamaran cruise includes an actual onboard trampoline and water slide, turning the standard scenic bay cruise into a more active, playful day rather than purely sightseeing.",
            tourCard: { slug: "halong-catamaran-5-day-cruise-trampoline-water-slide", title: "Halong Catamaran 5* Day Cruise, Trampoline, Water Slide", description: "A 5-star catamaran day cruise in Ha Long Bay with an onboard trampoline and water slide.", price: "From $88", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring swimwear specifically for the trampoline and water slide, since this is a far more active cruise than a standard sightseeing-only option.",
          },
        ],
        faqs: [
          { q: "Is the catamaran cruise with trampoline and water slide worth it in Ha Long Bay?", a: "Yes, especially for families wanting an active, playful day on the water rather than purely scenic sightseeing." },
        ],
      };

    case "is-caobang-motorbike-easyrider-worth-it-ha-long":
      return {
        title: "Is the Cao Bang Group Motorbike Tour with EasyRider Worth It from Hanoi?",
        description: "An honest look at the 2-day Cao Bang motorbike group tour with an EasyRider guide.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuinely remote mountain scenery beyond the Ha Long Bay and Sapa circuit — Cao Bang is a less-visited northern province, and riding pillion with an EasyRider guide gets you there without needing your own motorbike license or experience.",
            tourCard: { slug: "from-ha-noi-caobang-group-tour-2d-motorbike-with-easyrider-in-ha-long", title: "From Ha Noi: CaoBang Group Tour 2D -Motorbike with EasyRider in Ha Long", description: "A 2-day Cao Bang motorbike group tour from Hanoi with an EasyRider guide.", price: "From $182", duration: "2 days", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Dress warmly and pack layers, since Cao Bang's mountain roads can get genuinely cool even when Hanoi is hot.",
          },
        ],
        faqs: [
          { q: "Is the Cao Bang motorbike tour with EasyRider worth it?", a: "Yes, for travelers wanting genuinely remote mountain scenery, with the EasyRider handling the riding so no license or experience is needed." },
        ],
      };

    case "is-halong-port-hanoi-city-visit-worth-it-ha-long":
      return {
        title: "Is the Private Tour to Visit Hanoi City from Ha Long Cruise Port Worth It?",
        description: "An honest look at the private Hanoi city tour arranged directly from the Ha Long cruise port.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you're disembarking a cruise at Ha Long and want to see Hanoi before flying out — this handles the transfer and city sightseeing directly from the cruise port, a convenient way to fit in the capital without a separate overnight stay.",
            tourCard: { slug: "from-halong-cruise-port-private-tour-visit-hanoi-city-ha-long", title: "From HaLong cruise Port: Private tour visit Hanoi city (Ha Long)", description: "A private tour from Ha Long cruise port to visit Hanoi city.", price: "From $494", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Confirm your flight or onward travel timing in advance, since the drive between Ha Long and Hanoi takes a few hours each way.",
          },
        ],
        faqs: [
          { q: "Is the Hanoi city visit from Ha Long cruise port worth it?", a: "Yes, for cruise passengers wanting to fit in Hanoi sightseeing before departing, without arranging a separate overnight stay." },
        ],
      };

    case "is-tamchuc-pagoda-cruise-golden-pagoda-worth-it-ha-long":
      return {
        title: "Is the Tam Chuc Biggest Pagoda + Cruise Ship or Golden Pagoda Tour Worth It?",
        description: "An honest look at the Tam Chuc Pagoda tour, Vietnam's largest pagoda complex, with a cruise ship or golden pagoda option.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for travelers wanting a genuinely massive, less internationally known Buddhist site — Tam Chuc is Vietnam's largest pagoda complex, with options to explore it via cruise ship on the surrounding lake or focus on its striking golden pagoda structure.",
            tourCard: { slug: "tam-chuc-biggest-pagoda-cruise-ship-or-golden-pagoda-in-ha-long", title: "Tam Chuc BIGGEST Pagoda +Cruise Ship or Golden Pagoda in Ha Long", description: "A tour of Tam Chuc Pagoda, Vietnam's largest pagoda complex, with a cruise ship or golden pagoda option.", price: "From $198", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Confirm which specific option (cruise ship or golden pagoda) is included before booking, since the two give different experiences of the complex.",
          },
        ],
        faqs: [
          { q: "Is the Tam Chuc Pagoda tour worth it?", a: "Yes, for travelers wanting to see Vietnam's largest pagoda complex, with a choice of a scenic cruise or the striking golden pagoda structure." },
        ],
      };

    case "is-halong-legends-markets-pearl-show-worth-it-ha-long":
      return {
        title: "Is the Shore Excursion: Halong Legends, Markets and Sacred Pearl Show Worth It?",
        description: "An honest look at the full-day shore excursion covering Long Tien Pagoda, Quang Ninh Museum, and the Sacred Pearl Show in Ha Long Bay.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200555/asiabylocals/tours/shore-excursion-halong-legends-markets-and-sacred-pearl-show-ha-long-bay/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuine cultural and historical context alongside Halong's scenery — visiting Long Tien Pagoda and the Quang Ninh Museum before the Sacred Pearl Show gives real variety beyond the usual bay cruise itinerary.",
            tourCard: { slug: "shore-excursion-halong-legends-markets-and-sacred-pearl-show-ha-long-bay", title: "Shore Excursion: Halong Legends, Markets and Sacred Pearl Show", description: "A full-day shore excursion covering Long Tien Pagoda, Quang Ninh Museum, and the Sacred Pearl Show in Ha Long Bay.", price: "From $321", duration: "8 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200555/asiabylocals/tours/shore-excursion-halong-legends-markets-and-sacred-pearl-show-ha-long-bay/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This suits cruise shore excursion passengers specifically wanting cultural sites alongside the bay's natural scenery, not another boat trip.",
          },
        ],
        faqs: [
          { q: "Is the Halong Legends, Markets and Sacred Pearl Show shore excursion worth it?", a: "Yes, for cruise passengers wanting genuine cultural and historical context beyond the usual bay cruise itinerary." },
        ],
      };

    case "is-water-puppet-show-dinner-cruise-worth-it-ha-long":
      return {
        title: "Is the Water Puppet Show and Dinner Cruise Worth It in Ha Long?",
        description: "An honest look at the half-day Golden Dragon Water Puppet Theater show paired with a dinner cruise in Ha Long.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/water-puppet-show-and-dinner-cruise-in-ha-long/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want traditional Vietnamese performing arts paired with a relaxing evening on the water — the Golden Dragon Water Puppet Theater is a genuine cultural tradition, and finishing with a dinner cruise gives this half-day a well-rounded evening structure.",
            tourCard: { slug: "water-puppet-show-and-dinner-cruise-in-ha-long", title: "Water Puppet Show and Dinner Cruise in Ha Long", description: "A half-day Golden Dragon Water Puppet Theater show paired with a dinner cruise in Ha Long.", price: "From $100", duration: "4.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/water-puppet-show-and-dinner-cruise-in-ha-long/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Water puppetry performances are in Vietnamese, but the visual storytelling and craftsmanship come through regardless of language.",
          },
        ],
        faqs: [
          { q: "Is the water puppet show and dinner cruise worth it in Ha Long?", a: "Yes, for travelers wanting genuine traditional Vietnamese performing arts paired with a relaxing evening dinner cruise." },
        ],
      };

    default:
      return null;
  }
}
