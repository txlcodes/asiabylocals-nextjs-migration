// Sapa authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getSapaInfoContent() -> getCityInfoContent().
import type { CityInfoData } from './cityInfoContent';

const IMG = 'https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200977/asiabylocals/tours/food-tour-in-sa-pa-sapa/img0.jpg';

export function getSapaInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    case "sapa-trekking-guide":
      return {
        title: "Trekking in Sapa: The Routes, the Difficulty and the Homestay Question",
        seoTitle: "Sapa Trekking Guide 2026",
        description: "Which valley walks are worth the day, how hard they really are after rain, and what staying in a village actually involves.",
        heroImage: IMG,
        fastFacts: [
          { icon: "footprints", label: "Classic route", value: "Y Linh Ho to Lao Chai to Ta Van, about 6 hours" },
          { icon: "mountain", label: "Terrain", value: "Clay paths, steep in places, slippery after rain" },
          { icon: "bed", label: "Homestay", value: "Shared house, mattress on the floor, dinner with the family" },
          { icon: "users", label: "Guides", value: "Mostly H'mong and Red Dao women from the valley villages" },
          { icon: "cloud", label: "The real risk", value: "Fog, which can close the view for a whole day" },
        ],
        sections: [
          {
            title: "Trekking in Sapa: The Routes, the Difficulty and the Homestay Question",
            icon: "footprints",
            content: "Sapa town itself has been built up hard over the last decade and is not the reason to come. The valley below it still is.\n\nThe standard day walk drops from the town down through Y Linh Ho, Lao Chai and Ta Van, following the Muong Hoa valley with terraces on both sides. It is around six hours with lunch, mostly downhill, and it is the route almost every one-day tour uses.\n\nLonger versions carry on to Giang Ta Chai or Su Pan and take in more of the valley with fewer people on the path. Two-day versions add a night in a village, which is where the trip changes character.\n\nNone of it is technical. What makes it hard is surface rather than gradient.",
            tourCard: {
              slug: "trekking-to-y-linh-ho-lao-chai-and-ta-van-villages-in-sapa",
              title: "Trekking to Y Linh Ho, Lao Chai and Ta Van Villages",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39",
              duration: "6 hours",
              image: IMG,
            },
          },
          {
            title: "How hard it is, honestly",
            icon: "alert-triangle",
            content: "⚠️ The paths are clay. Dry, they are an easy walk that a reasonably fit person in trainers manages without trouble. Wet, the same path is genuinely slippery and the descents need care.\n\nIt rains often here, including in months that are dry elsewhere in Vietnam, and a path that dried yesterday may not have dried today.\n\nBring shoes with grip. Walking boots are better than trainers and trainers are much better than the sandals a surprising number of people arrive in. Local women often appear at the start of the walk offering to sell you a bamboo stick; on a wet day it is worth having.\n\nTell your guide early if you want a slower pace. The groups are small and the route can be shortened, but not once you are three hours down the valley.",
          },
          {
            title: "Staying in a village",
            icon: "bed",
            content: "A homestay here is a family's house with extra mattresses, not a guesthouse. You eat what the household eats, usually at a long table with everyone, and there is often rice wine you are welcome to decline.\n\nBathrooms are simple and hot water is not guaranteed. Bedding is provided and is warm, which matters because the valley gets cold at night for most of the year.\n\nIt is the part of a Sapa trip people remember, and it is also the part that suits some travellers and not others. If shared sleeping space is a problem, take the day walk and sleep in town.",
          },
        ],
      };

    case "fansipan-cable-car-guide":
      return {
        title: "Fansipan: The Cable Car, the Climb, and What the Summit Is Actually Like",
        seoTitle: "Fansipan Cable Car Guide 2026",
        description: "The two ways up Indochina's highest peak, the stairs nobody mentions at the top, and the odds of seeing anything.",
        heroImage: IMG,
        fastFacts: [
          { icon: "mountain", label: "Height", value: "3,147m, the highest point in Indochina" },
          { icon: "cable-car", label: "Cable car", value: "About 15 minutes from Sun World station" },
          { icon: "footprints", label: "On foot", value: "Two days with a guide and an overnight camp" },
          { icon: "alert-triangle", label: "At the top", value: "Roughly 600 steps from the upper station, or a funicular" },
          { icon: "cloud", label: "The view", value: "Cloud is common; clear mornings are the best odds" },
        ],
        sections: [
          {
            title: "Fansipan: The Cable Car, the Climb, and What the Summit Is Actually Like",
            icon: "mountain",
            content: "Fansipan is the highest mountain in Vietnam, Laos and Cambodia, and since the cable car opened it is also one of the easiest high summits anywhere to stand on.\n\nThe cable car climbs out of the Muong Hoa valley in about fifteen minutes and covers ground that used to take a day and a half on foot. It is an extraordinary ride when the cloud is below you and a ride inside a white cloud when it is not.\n\nThe summit itself is developed: temple complexes, statuary, viewing platforms, and a good deal of concrete. People expecting a bare peak are sometimes disappointed. People who take it as a mountaintop pilgrimage site, which is what it now is for most Vietnamese visitors, get more out of it.",
            tourCard: {
              slug: "sapa-1-day-trekking-tour-rice-terraces-and-villages-sapa",
              title: "Sapa One-Day Trekking Tour: Rice Terraces and Villages",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39",
              duration: "6 hours",
              image: IMG,
            },
          },
          {
            title: "The part people are not told about",
            icon: "alert-triangle",
            content: "⚠️ The cable car does not reach the summit. It reaches an upper station, and from there it is roughly six hundred steps to the top.\n\nAt three thousand metres those steps are harder than the same number at sea level, and in cold wet weather they are slow going. There is a short funicular that covers most of the climb for an extra fee, and it is worth knowing it exists before you are standing at the bottom of the staircase.\n\nIf anyone in your group has mobility or heart concerns, this is the detail that decides whether the trip works.",
          },
          {
            title: "Whether you will see anything",
            icon: "cloud",
            content: "Fansipan makes its own weather and cloud sits on it for a large part of the year. There is no way to guarantee a view and no operator can sell you one.\n\nThe best odds are early on a clear morning, particularly between September and November and again in March and April. Afternoons cloud over more often than mornings in every season.\n\nIf the mountain is socked in when you wake up, it is usually worth switching that day with a valley trek and taking the cable car on the better morning. Being flexible about which day is the single biggest thing in your control.",
          },
        ],
      };

    case "best-time-to-visit-sapa":
      return {
        title: "Best Time to Visit Sapa",
        seoTitle: "Best Time to Visit Sapa 2026",
        description: "When the terraces are green, when they are gold, and the months when the valley disappears into cloud.",
        heroImage: IMG,
        fastFacts: [
          { icon: "sprout", label: "Green terraces", value: "June to August, after the fields are flooded and planted" },
          { icon: "sun", label: "Golden terraces", value: "Roughly mid-September into early October, at harvest" },
          { icon: "droplet", label: "Water mirrors", value: "May, when the terraces are flooded for planting" },
          { icon: "cloud", label: "Worst visibility", value: "January to March, persistent cloud and drizzle" },
          { icon: "thermometer", label: "Winter", value: "Can approach freezing; occasional snow on the peaks" },
        ],
        sections: [
          {
            title: "Best Time to Visit Sapa",
            icon: "calendar-days",
            content: "Sapa's calendar is a farming calendar, and what the terraces look like depends entirely on where the rice is in its year.\n\nIn May the fields are flooded before planting and the terraces become sheets of water reflecting the sky, which is the most photographed version and the shortest window.\n\nFrom June to August they are green and growing, which is also the wettest stretch, with heavy afternoon rain and slippery paths.\n\nAround mid-September into early October the rice turns gold before harvest. This is the best combination of scenery and weather in the year and is correspondingly busy.\n\nAfter harvest the terraces are bare earth and stubble until spring, which is a perfectly good time to walk and a poor time to photograph.",
            tourCard: {
              slug: "t-van-to-su-pan-guided-trek-with-local-guide-in-sapa",
              title: "Ta Van to Su Pan Guided Trek with a Local Guide",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 38",
              duration: "5 hours",
              image: IMG,
            },
          },
          {
            title: "The fog, which is the real variable",
            icon: "cloud",
            content: "⚠️ Sapa sits at around 1,500m and spends a large part of the winter inside cloud. From January to March it is common to have several consecutive days where the valley is simply not visible.\n\nThis is not rain and it is not a forecast problem. It can be bright above and white below at the same time.\n\nIf the view is the reason you are going, avoid the first quarter of the year, and in any season give Sapa two nights rather than one. A single night is a coin toss; two gives you a second morning.",
          },
          {
            title: "How cold it actually gets",
            icon: "thermometer",
            content: "People pack for Vietnam and arrive in Sapa underdressed more often than anywhere else in the country.\n\nWinter nights can approach freezing and the peaks occasionally get snow, which makes the national news when it happens. Rooms are often heated only by an air-conditioning unit on its warm setting, which struggles.\n\nEven in summer the evenings are cool enough for a layer, and the temperature drops sharply the moment the sun goes behind a ridge. Bring one more warm thing than you think Vietnam needs.",
          },
        ],
      };

    case "getting-to-sapa-from-hanoi":
      return {
        title: "Getting to Sapa from Hanoi",
        seoTitle: "Hanoi to Sapa Transfer Guide 2026",
        description: "Sleeper bus, limousine van or the night train: how long each takes, and why Sapa is not a day trip.",
        heroImage: IMG,
        fastFacts: [
          { icon: "bus", label: "Sleeper bus", value: "About 5 to 6 hours on the expressway" },
          { icon: "car", label: "Limousine van", value: "Similar time, fewer seats, door to door" },
          { icon: "train", label: "Night train", value: "To Lao Cai overnight, then about an hour by road" },
          { icon: "clock", label: "Minimum stay", value: "Two nights; one night is mostly travel" },
          { icon: "alert-triangle", label: "Not a day trip", value: "Ten to twelve hours in a seat for a few hours in the hills" },
        ],
        sections: [
          {
            title: "Getting to Sapa from Hanoi",
            icon: "bus",
            content: "The expressway changed this journey. It used to be an overnight train because the road took most of a day; now the road is around five to six hours and is what most people use.\n\nSleeper buses have flat or near-flat berths rather than seats and run day and night. Limousine vans are smaller, have proper seats, and will usually collect and drop at your hotel, which removes the bus station at both ends.\n\nThe night train to Lao Cai still runs and is the romantic option. It does not go to Sapa: Lao Cai is about an hour further on by road, and that transfer happens early in the morning.\n\nAll three arrive tired. The practical difference is whether you lose a night's sleep or a day.",
            tourCard: {
              slug: "transfer-to-or-from-sapa-by-a-vip-sleeper-bus",
              title: "Transfer To or From Sapa by VIP Sleeper Bus",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 42",
              duration: "6 hours",
              image: IMG,
            },
          },
          {
            title: "Why one night does not work",
            icon: "clock",
            content: "⚠️ Arriving on a morning bus and leaving on an evening bus the next day gives you roughly one usable day, and if that day is fogged in, you have seen nothing.\n\nTwo nights gives you two mornings, which is the single most useful thing you can buy here, because mornings are clearer than afternoons in almost every season.\n\nSapa sold as a day trip from Hanoi is a bus ride with a short stop in the middle. It appears on booking sites because it sells, not because it works.",
          },
          {
            title: "Motion sickness, which is common on this road",
            icon: "alert-triangle",
            content: "The last stretch from the expressway up to Sapa is a continuous climb with tight bends, and it affects people who are usually fine on buses.\n\nIf you are prone to it, take the front of a limousine van rather than a rear berth on a sleeper, and take something before you leave rather than when you start to feel it.\n\nThe same applies coming down, which is faster and worse.",
          },
        ],
      };

    case "sapa-homestay-guide":
      return {
        title: "Homestays in Sapa: What a Night in a Hmong or Dao House Is Really Like, the Villages, and How to Book One",
        seoTitle: "Sapa Homestay Guide 2026",
        description: "The difference between a village homestay and a homestay hotel, the villages (Ta Van, Lao Chai, Ta Phin, Ban Ho), what you sleep on and eat, the etiquette, and how the two-day trek with a homestay is structured.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sapa-2-day-1-night-trek-homestay-and-hmong-culture-with-isee-hmoob/img0/1600.webp",
        fastFacts: [
          { icon: "home", label: "Villages", value: "Ta Van and Lao Chai (Muong Hoa valley), Ta Phin (Red Dao), Ban Ho" },
          { icon: "bed", label: "Sleeping", value: "Mattress and mosquito net on a shared floor, or a private room" },
          { icon: "utensils", label: "Food", value: "Family dinner: rice, greens, pork or chicken, rice wine" },
          { icon: "ticket", label: "Cost", value: "USD 10 to 25 a night with meals; more with a private room" },
          { icon: "clock", label: "Typical", value: "2-day-1-night trek from Sapa" },
          { icon: "shield", label: "Bring", value: "Warm layer, torch, cash, earplugs" },
        ],
        sections: [

          {
            title: "Two kinds of homestay",
            icon: "home",
            content: "The word covers two things in Sapa. A village homestay is a family's stilt or wooden house in Ta Van, Lao Chai, Ta Phin or Ban Ho, where you sleep on a mattress under a mosquito net in the shared upper room or a curtained corner, eat dinner with the family and wake to roosters and the valley; it is the real thing and it is simple. A homestay hotel is a purpose-built guesthouse in the same villages with private rooms, hot showers and a restaurant, run by a local family but closer to a lodge. Both are honest; know which you are booking. The trekking guides use both.",
            tourCard: {
              slug: "sapa-2-day-1-night-trek-homestay-and-hmong-culture-with-isee-hmoob",
              title: "SAPA 2-Day 1-Night TREK - HOMESTAY and HMONG CULTURE WITH ISEE HMOOB",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.20",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sapa-2-day-1-night-trek-homestay-and-hmong-culture-with-isee-hmoob/img0/1600.webp",
            },
          },
          {
            title: "The villages",
            icon: "map",
            content: "Ta Van, in the Muong Hoa valley 10 km from Sapa, is the most-used: Giay and Hmong families, terraces on both sides, and enough homestays that a quiet one is a matter of asking. Lao Chai, an hour's walk before it, is Black Hmong. Ta Phin, north of town, is the Red Dao village known for herbal baths and embroidery. Ban Ho, further down the valley, is Tay stilt houses by the river and the quietest of the four. The [trekking guide](/vietnam/sapa/sapa-trekking-guide) shows how the villages connect on foot.",
            tourCard: {
              slug: "explore-villages-and-rice-terraces-trek-in-one-day-in-sapa",
              title: "Explore Villages and Rice Terraces Trek In One-Day in Sapa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 49.36",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/explore-villages-and-rice-terraces-trek-in-one-day-in-sapa/img0/1600.webp",
            },
          },
          {
            title: "A night, honestly",
            icon: "bed",
            content: "Dinner is cooked over the family's fire: rice, stir-fried greens from the garden, pork or a chicken, tofu, spring rolls if there are guests, and happy water, the home-brewed rice wine that comes in small shots and repeated toasts. You sleep early because the village does; the mattress is thin, the blankets heavy, and the roosters start at four. Bathrooms are shared and often outside; hot water is a solar tank that runs out. It is cold from November to March, sometimes near freezing, and the houses are not heated. Bring a warm layer, a torch and earplugs, and it is one of the best nights in Vietnam.",
            tourCard: {
              slug: "sapa-2-day-1-night-trekking-hmong-and-red-dao-herbs-culture",
              title: "Sapa 2-Day 1-Night: Trekking, Hmong and Red Dao Herbs Culture",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 45.50",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sapa-2-day-1-night-trekking-hmong-and-red-dao-herbs-culture/img0/1600.webp",
            },
          },
          {
            title: "Etiquette",
            icon: "shield",
            content: "Shoes off at the door, ask before photographing people, accept the rice wine once and refuse politely after, and do not hand money to children, which the villages themselves ask visitors not to do. Buying embroidery from the women who walk with you is welcome and is how the guiding economy works; the price is set and small. A small gift for the family (fruit, tea, school pencils) is appreciated but not expected. Your guide handles the introductions and the sleeping arrangements.",
            tourCard: {
              slug: "2-day-sapa-bac-ha-market-night-train-and-homestay-overnight-by-local-operator",
              title: "2 Day Sapa-Bac Ha Market: Night Train and Homestay Overnight by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 101.40",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-sapa-bac-ha-market-night-train-and-homestay-overnight-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Booking and cost",
            icon: "ticket",
            content: "Homestays are booked as part of a trek (2-day-1-night from Sapa, USD 45 to 90 per person with guide, meals and the night) or directly with a family for USD 10 to 25 a night including dinner and breakfast. Private rooms in the homestay hotels run USD 25 to 50. Leave luggage at your Sapa hotel and carry a day pack. The [best time guide](/vietnam/sapa/best-time-to-visit-sapa) covers the cold months and the [getting to Sapa](/vietnam/sapa/getting-to-sapa-from-hanoi) page the journey from Hanoi.",
            tourCard: {
              slug: "2-day-2-night-sapa-trek-with-homestay-and-vip-bus",
              title: "2-Day 2-Night Sapa Trek with Homestay and VIP Bus",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 153.40",
              duration: "60 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-2-night-sapa-trek-with-homestay-and-vip-bus/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What is a homestay in Sapa like?", a: "A family's wooden or stilt house in a village, a mattress under a mosquito net in a shared room or a private room, dinner with the family and rice wine, cold from November to March. Homestay hotels in the same villages offer private rooms and hot showers." },
          { q: "Which village is best for a homestay in Sapa?", a: "Ta Van for the valley and choice, Ta Phin for Red Dao culture and herbal baths, Ban Ho for quiet by the river." },
          { q: "How much is a Sapa homestay?", a: "USD 10 to 25 a night with dinner and breakfast in a family house, USD 25 to 50 for a private room in a homestay hotel, or USD 45 to 90 as part of a two-day guided trek." },
          { q: "Do I need to book a homestay through a trek?", a: "No, families take direct bookings, but a guided trek includes the walk between villages and the introductions, and most first visitors do it that way." },
        ],
      };

    case "sapa-markets-and-bac-ha-guide":
      return {
        title: "Sapa's Markets and Bac Ha Sunday Market: Where the Hill Tribes Trade, What Day, and How to Go",
        seoTitle: "Sapa Markets & Bac Ha Market Guide 2026",
        description: "The weekly markets around Sapa (Bac Ha on Sunday, Can Cau on Saturday, Coc Ly on Tuesday, Muong Hum), Sapa's own market, what is sold, the buffalo and horse trading, and the long day trip to Bac Ha.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-sapa-bac-ha-market-night-train-and-homestay-overnight-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "calendar", label: "Bac Ha", value: "Sunday, the largest; Flower Hmong" },
          { icon: "calendar", label: "Can Cau", value: "Saturday, 20 km north of Bac Ha, buffalo trading" },
          { icon: "calendar", label: "Coc Ly", value: "Tuesday, by boat on the Chay river" },
          { icon: "map", label: "From Sapa", value: "Bac Ha about 100 km, 2.5 to 3 hours each way" },
          { icon: "clock", label: "Market hours", value: "Busiest 8:00 to 11:00" },
          { icon: "ticket", label: "Tour", value: "USD 30 to 55 group, USD 90 to 150 private car" },
        ],
        sections: [

          {
            title: "Why the markets matter",
            icon: "landmark",
            content: "The weekly markets are where the mountain economy happens: Flower Hmong, Black Hmong, Red Dao, Tay, Phu La and Nung families walk or ride in from the villages to sell buffalo, horses, pigs, chickens, medicinal plants, indigo cloth and embroidery, eat thang co (horse stew) and drink corn wine, and go home by noon. They are not staged for visitors, which is the point, and each has its day. Sapa's own market runs daily in town and is the everyday version.",
            tourCard: {
              slug: "2-day-sapa-bac-ha-market-night-train-and-homestay-overnight-by-local-operator",
              title: "2 Day Sapa-Bac Ha Market: Night Train and Homestay Overnight by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 101.40",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-sapa-bac-ha-market-night-train-and-homestay-overnight-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Bac Ha on Sunday",
            icon: "calendar",
            content: "Bac Ha, 100 km east of Sapa near the Chinese border, is the big one: from 7:00 the town fills with Flower Hmong women in the brightest embroidery in Vietnam, a buffalo and horse market on the edge of town, a livestock section, rows of pho and thang co stalls, and the textiles. By 11:00 it thins and by early afternoon it is over. Tours from Sapa leave at 6:00 and are 10- to 11-hour days with the drive, usually adding the Hmong king's palace in Bac Ha or a village walk; from Hanoi it is done with an overnight in Lao Cai or Sapa.",
            tourCard: {
              slug: "1d-local-bac-ha-sunday-market-tour-best-seller",
              title: "1D Local Bac Ha Sunday Market Tour - Best Seller",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 45.41",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/1d-local-bac-ha-sunday-market-tour-best-seller/img0/1600.webp",
            },
          },
          {
            title: "Saturday and Tuesday",
            icon: "calendar",
            content: "Can Cau, 20 km north of Bac Ha on Saturday, is smaller and more about the animals, with the buffalo trading in the field below the market; it combines with Bac Ha for a weekend. Coc Ly, on Tuesday, is reached by a boat ride on the Chay river and is the least visited. Muong Hum, on Sunday west of Lao Cai, is the alternative to Bac Ha for a quieter Sunday. Sin Cheng, Wednesday, and Lung Khau Nhin, Thursday, are for people staying the week.",
            tourCard: {
              slug: "village-trek-cooking-class-and-herbal-bath-in-sapa",
              title: "Village Trek, Cooking Class, and Herbal Bath in Sapa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 103.91",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/village-trek-cooking-class-and-herbal-bath-in-sapa/img0/1600.webp",
            },
          },
          {
            title: "Sapa's own market",
            icon: "map",
            content: "The town market on Ngu Chi Son street runs every day: a produce hall, a food court with the local dishes, and an upstairs of Hmong and Dao textiles and silver, where the women who did not walk to the villages sell. It is the place to buy indigo and embroidery at a fair price after the trek, and to eat thang co without the drive. Saturday evening's love market, a courtship tradition, is now a small performance in the square rather than the real thing.",
            tourCard: {
              slug: "2-day-sapa-homestay-and-cooking-class-with-locals",
              title: "2-day Sapa Homestay and Cooking class with locals",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 77.87",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-sapa-homestay-and-cooking-class-with-locals/img0/1600.webp",
            },
          },
          {
            title: "Practical",
            icon: "ticket",
            content: "Bac Ha day tours from Sapa run USD 30 to 55 per person by shared van, USD 90 to 150 for a private car; the road is winding and the day is long, so leave at 6:00 and bring motion-sickness tablets. Cash only at the markets, small notes. Ask before photographing people, and buy from the women rather than photographing for free; both are welcomed. The [trekking guide](/vietnam/sapa/sapa-trekking-guide) pairs a Bac Ha Sunday with a Monday-to-Wednesday trek, and the [best time guide](/vietnam/sapa/best-time-to-visit-sapa) covers the cold Sundays of winter.",
            tourCard: {
              slug: "sapa-hill-tribes-2-day-tour-by-overnight-train",
              title: "Sapa Hill Tribes 2-Day Tour by Overnight Train",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 330.20",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sapa-hill-tribes-2-day-tour-by-overnight-train/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What day is Bac Ha market?", a: "Sunday, from about 7:00 to noon. Can Cau is Saturday, Coc Ly is Tuesday, Muong Hum is Sunday." },
          { q: "How far is Bac Ha from Sapa?", a: "About 100 km, 2.5 to 3 hours each way on a winding road; tours leave Sapa at 6:00 and return by late afternoon." },
          { q: "Is Bac Ha market worth the drive?", a: "Yes if you are in Sapa on a Sunday: it is the largest and most colourful hill-tribe market in the north, and not staged. Skip it if you have only one day, and trek instead." },
          { q: "What can I buy at the Sapa markets?", a: "Indigo cloth, Hmong and Dao embroidery, silver, medicinal herbs, corn wine, and at Bac Ha, if you wanted one, a buffalo." },
        ],
      };

    case "mu-cang-chai-and-rice-terrace-guide":
      return {
        title: "Rice Terraces of the North: When Sapa, Mu Cang Chai and Hoang Su Phi Are Green, Flooded and Gold",
        seoTitle: "Northern Vietnam Rice Terrace Guide 2026",
        description: "The rice calendar that decides what the terraces look like, the three great terrace regions (Muong Hoa near Sapa, Mu Cang Chai, Hoang Su Phi), the drive times, and the photographs each season gives.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/explore-villages-and-rice-terraces-trek-in-one-day-in-sapa/img0/1600.webp",
        fastFacts: [
          { icon: "calendar", label: "Flooded mirrors", value: "Late April to early June (planting)" },
          { icon: "calendar", label: "Green", value: "June to August" },
          { icon: "calendar", label: "Gold", value: "Mid-September to early October (harvest)" },
          { icon: "map", label: "Muong Hoa", value: "Sapa's valley, walkable" },
          { icon: "map", label: "Mu Cang Chai", value: "Yen Bai, 6 to 7 hours from Hanoi" },
          { icon: "map", label: "Hoang Su Phi", value: "Ha Giang, remote, gold late September" },
        ],
        sections: [

          {
            title: "One crop, four looks",
            icon: "calendar",
            content: "The northern mountains grow a single rice crop a year, and the terraces change with it: bare and brown in winter, flooded and mirror-like when the paddies are filled and planted from late April to early June, deep green through the summer rains, and gold for two or three weeks from mid-September before the harvest strips them. The photographs people come for are the flooded terraces at planting and the gold at harvest; the green months are lush and cloudy. Plan the dates first and the destination second.",
            tourCard: {
              slug: "explore-villages-and-rice-terraces-trek-in-one-day-in-sapa",
              title: "Explore Villages and Rice Terraces Trek In One-Day in Sapa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 49.36",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/explore-villages-and-rice-terraces-trek-in-one-day-in-sapa/img0/1600.webp",
            },
          },
          {
            title: "Muong Hoa, Sapa's valley",
            icon: "map",
            content: "The terraces below Sapa along the Muong Hoa valley to Ta Van and beyond are the accessible ones: an hour's walk from town, seen from every trek, and the reason the [trekking guide](/vietnam/sapa/sapa-trekking-guide) exists. They are among the steepest in Vietnam and gold in the second half of September. Sapa's cloud and rain are the risk: June to August is the wettest and the valley can be fogged for days.",
            tourCard: {
              slug: "muong-hoa-valley-1-day-trek-stunning-rice-terraces-in-sapa",
              title: "Muong Hoa Valley 1 Day Trek – Stunning Rice Terraces in Sapa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 41.56",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/muong-hoa-valley-1-day-trek-stunning-rice-terraces-in-sapa/img0/1600.webp",
            },
          },
          {
            title: "Mu Cang Chai",
            icon: "mountain",
            content: "Mu Cang Chai, in Yen Bai province six to seven hours from Hanoi (and about four from Sapa over the Khau Pha pass), has the terraces the postcards use: the amphitheatres of La Pan Tan, Che Cu Nha and De Xu Phinh, recognised as a national heritage landscape, where the Hmong have carved whole hillsides. The gold season runs from about 15 September to 5 October and the district holds a terrace festival with paragliding off the pass. It is a two-day trip from Hanoi at least, by car or motorbike, and worth it in the harvest fortnight above all.",
            tourCard: {
              slug: "crossing-mu-cang-chai-rice-terraces-2-day-tour-from-hanoi-sapa",
              title: "Crossing: Mu Cang Chai Rice Terraces 2-Day Tour from Hanoi (Sapa)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 150.66",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/crossing-mu-cang-chai-rice-terraces-2-day-tour-from-hanoi-sapa/img0/1600.webp",
            },
          },
          {
            title: "Hoang Su Phi and beyond",
            icon: "mountain",
            content: "Hoang Su Phi, in Ha Giang province, is the remote one: terraces on slopes so steep they look vertical, Red Dao and La Chi villages, and almost no other visitors, gold in late September. It is a three- or four-day loop from Hanoi and often combined with the Ha Giang motorbike loop. Pu Luong, south-west of Hanoi in Thanh Hoa, is the gentle alternative: lower terraces, Thai stilt villages and lodges, two crops a year so green more often, four hours from the capital.",
            tourCard: {
              slug: "sapa-hoang-lien-national-park-and-tribal-village-trek-private-by-local-operator",
              title: "Sapa Hoang Lien National Park and Tribal Village Trek Private by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 164.94",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sapa-hoang-lien-national-park-and-tribal-village-trek-private-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Planning",
            icon: "clock",
            content: "For flooded terraces, mid-May; for gold, 15 to 30 September in Mu Cang Chai and the last week of September to the first of October in Sapa and Hoang Su Phi, and book transport and rooms a month ahead, since Vietnamese photographers fill every guesthouse. Weather is the wildcard: the harvest fortnight is also the tail of the typhoon season and fog is normal. Guided treks and private cars from Sapa reach Mu Cang Chai in a day; the [best time guide](/vietnam/sapa/best-time-to-visit-sapa) has the Sapa detail.",
            tourCard: {
              slug: "2-day-mu-cang-chai-rice-terrace-motorbike-adventure-in-sapa",
              title: "2-Day Mu Cang Chai Rice Terrace motorbike Adventure in Sapa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 259.77",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-mu-cang-chai-rice-terrace-motorbike-adventure-in-sapa/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "When are the rice terraces gold in Sapa?", a: "Roughly the second half of September to early October, for two or three weeks before harvest. Mu Cang Chai peaks slightly earlier, around 15 September to 5 October." },
          { q: "When are the terraces flooded?", a: "Late April to early June, when the paddies are filled and planted; the mirror photographs are from this window." },
          { q: "Where are the best rice terraces in Vietnam?", a: "Mu Cang Chai in Yen Bai for the famous amphitheatres, Hoang Su Phi in Ha Giang for the steepest and emptiest, and Sapa's Muong Hoa valley for the accessible ones." },
          { q: "How far is Mu Cang Chai from Sapa?", a: "About four hours by road over the Khau Pha pass, or six to seven from Hanoi; it is at least a two-day trip." },
        ],
      };

    case "sapa-2-day-itinerary":
      return {
        title: "Two Days in Sapa: The Valley Trek with a Homestay, or Fansipan and the Villages from Town",
        seoTitle: "Sapa 2-Day Itinerary 2026",
        description: "Two ways to spend two days in Sapa depending on how far you want to walk: the classic overnight trek through the Muong Hoa valley, or a town-based pair of days with the Fansipan cable car, Cat Cat and Ta Phin, with the timings, costs and the weather caveat.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sapa-2-days-trek-tour-stay-sapa-homestay-by-local-operator/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Arrive", value: "Overnight train or 6-hour bus from Hanoi, arriving morning" },
          { icon: "mountain", label: "Option A", value: "2-day trek Y Linh Ho, Lao Chai, Ta Van, homestay, Giang Ta Chai" },
          { icon: "ticket", label: "Option B", value: "Fansipan cable car day + Cat Cat and Ta Phin day" },
          { icon: "bed", label: "Sleep", value: "Village homestay (A) or Sapa hotel (B)" },
          { icon: "calendar", label: "Best", value: "March to May, September to November" },
          { icon: "cloud", label: "Fog", value: "Common; Fansipan is a gamble in cloud" },
        ],
        sections: [

          {
            title: "Getting the timing right",
            icon: "clock",
            content: "Sapa is 320 km from Hanoi: an overnight train to Lao Cai and an hour's shuttle up, arriving around 7:00, or the six-hour limousine bus on the expressway, arriving at noon. Either way two days means two full days in the mountains, and the plan depends on one question: do you want to walk the valley and sleep in a village, or stay in town and see it in pieces. The [getting to Sapa](/vietnam/sapa/getting-to-sapa-from-hanoi) page has the transport.",
            tourCard: {
              slug: "sapa-2-days-trek-tour-stay-sapa-homestay-by-local-operator",
              title: "Sapa 2-Days Trek tour - Stay Sapa Homestay by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 89.70",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sapa-2-days-trek-tour-stay-sapa-homestay-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Option A: the two-day trek",
            icon: "mountain",
            content: "Day 1: leave Sapa at 9:00 with a Hmong guide, down through Y Linh Ho and Lao Chai along the Muong Hoa river, lunch in a village, on to Ta Van by mid-afternoon, 12 to 14 km, and the night in a homestay with the family's dinner and rice wine. Day 2: Ta Van to Giang Ta Chai's waterfall and the Red Dao side of the valley, or up to Su Pan, 8 to 10 km, lunch, and a car back to Sapa by 15:00 for the evening bus or train. USD 45 to 90 per person with guide, meals and the homestay. The [trekking guide](/vietnam/sapa/sapa-trekking-guide) and [homestay guide](/vietnam/sapa/sapa-homestay-guide) have the detail.",
            tourCard: {
              slug: "explore-sapa-s-ethnic-villages-and-waterfalls-2-days-trek-by-local-operator",
              title: "Explore Sapa’s Ethnic Villages and WaterFalls 2 Days Trek by Local Operator",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 59.70",
              duration: "Flexible",
              image: "https://images.asiabylocals.com/asiabylocals/tours/explore-sapa-s-ethnic-villages-and-waterfalls-2-days-trek-by-local-operator/img0/1600.webp",
            },
          },
          {
            title: "Option B: town-based",
            icon: "ticket",
            content: "Day 1: the Fansipan cable car from the Sun World station at the edge of town, 15 minutes to 3,000 metres and a funicular and 600 steps to the 3,143-metre summit, best in the morning before cloud; back for lunch, then Cat Cat village, the Hmong village and waterfall 3 km below town, a two-hour loop. Day 2: Ta Phin, the Red Dao village 12 km north, with a village walk, embroidery and a herbal bath, or a half-day guided walk to Lao Chai and Ta Van by car and foot. Sleep both nights in Sapa. The [Fansipan guide](/vietnam/sapa/fansipan-cable-car-guide) explains the ticket and the cloud.",
            tourCard: {
              slug: "trekking-to-villages-and-cooking-class-in-town-in-sapa",
              title: "Trekking to Villages and Cooking Class in Town in Sapa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 78.00",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/trekking-to-villages-and-cooking-class-in-town-in-sapa/img0/1600.webp",
            },
          },
          {
            title: "Combining and adding",
            icon: "map",
            content: "Two days plus a Sunday is a Bac Ha market morning ([markets guide](/vietnam/sapa/sapa-markets-and-bac-ha-guide)) before the trek. Three days allows the trek and Fansipan. The Sapa town sights, the stone church, the lake and the market, fit into any evening. Skip the O Quy Ho pass unless it is clear; the Silver Waterfall on the way is fine for half an hour.",
            tourCard: {
              slug: "2-day-local-guided-valley-trek-with-night-homestay-in-sapa",
              title: "2-Day Local Guided Valley Trek with Night Homestay in Sapa",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 59.75",
              duration: "2 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-local-guided-valley-trek-with-night-homestay-in-sapa/img0/1600.webp",
            },
          },
          {
            title: "Weather and practical",
            icon: "cloud",
            content: "Sapa is cool year-round and cold, foggy and sometimes frosty from December to February; June to August is the rain, when trails are mud and Fansipan is invisible. March to May and September to November are the months, with the terraces gold in late September. Bring layers, a rain jacket and shoes with grip in every season. Leave main luggage at the Sapa hotel for the trek. Guided treks are booked a day or two ahead in high season; the [best time guide](/vietnam/sapa/best-time-to-visit-sapa) has the month-by-month.",
            tourCard: {
              slug: "3-day-sapa-trek-tour-with-homestay-and-fansipan",
              title: "3-Day Sapa Trek Tour with Homestay and Fansipan",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 310.67",
              duration: "3 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/3-day-sapa-trek-tour-with-homestay-and-fansipan/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is two days enough for Sapa?", a: "Yes for either the overnight valley trek with a homestay, or a town-based pair of days with the Fansipan cable car and the villages. Three days does both." },
          { q: "What is the classic Sapa two-day trek?", a: "Sapa to Y Linh Ho, Lao Chai and Ta Van on day one with a homestay night, then Giang Ta Chai or Su Pan on day two, 20 to 24 km in total with a Hmong guide." },
          { q: "Should I take the Fansipan cable car?", a: "In clear weather, yes: 15 minutes to the roof of Indochina. In fog you see nothing, so do it on the clearest morning and keep the villages for the cloudy day." },
          { q: "How do I get from Hanoi to Sapa for a two-day trip?", a: "Overnight train to Lao Cai plus a one-hour shuttle, arriving early morning, or the six-hour limousine bus; return the same way on the evening of day two." },
        ],
      };

    case "best-tours-in-sapa":
      return {
        title: "Best Tours in Sapa — 2026, Honestly Compared",
        seoTitle: "Best Tours in Sapa 2026: Top-Rated Picks by Category",
        description: "The best Sapa tours for 2026, picked by category — village treks through rice terraces, a Ta Van to Su Pan guided trek, and a one-day trekking tour — with real prices and an honest note on how we chose them.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "A **trek to Y Linh Ho, Lao Chai and Ta Van villages** is the classic Sapa experience — rice terraces, Hmong and Dao villages, and a local guide from the ethnic minority communities you're walking through.",
            tourCard: {
              slug: "trekking-to-y-linh-ho-lao-chai-and-ta-van-villages-in-sapa",
              title: "Trekking to Y Linh Ho, Lao Chai and Ta Van Villages",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39",
              duration: "6 hours",
              image: IMG,
            },
          },
          {
            title: "Best One-Day Option",
            content: "A **one-day trekking tour through rice terraces and villages** covers the essential Sapa landscape in a single day for travellers with limited time.",
            tourCard: {
              slug: "sapa-1-day-trekking-tour-rice-terraces-and-villages-sapa",
              title: "Sapa One-Day Trekking Tour: Rice Terraces and Villages",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39",
              duration: "6 hours",
              image: IMG,
            },
          },
          {
            title: "Best for Going Further: Ta Van to Su Pan",
            content: "A **guided trek from Ta Van to Su Pan** with a local guide goes further off the main trekking routes, for travellers who've already done the standard village circuit.",
            tourCard: {
              slug: "t-van-to-su-pan-guided-trek-with-local-guide-in-sapa",
              title: "Ta Van to Su Pan Guided Trek with a Local Guide",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 38",
              duration: "5 hours",
              image: IMG,
            },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Sapa tours](/vietnam/sapa)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Sapa?", a: "A trek to Y Linh Ho, Lao Chai and Ta Van villages — rice terraces, Hmong and Dao villages, with a local guide from the communities you're walking through." },
          { q: "Is one day enough for Sapa trekking?", a: "A one-day trekking tour through rice terraces and villages covers the essentials, but Sapa rewards more time if you want to trek further routes like Ta Van to Su Pan." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Sapa?", "acceptedAnswer": { "@type": "Answer", "text": "A trek to Y Linh Ho, Lao Chai and Ta Van villages." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Y Linh Ho + Ta Van Village Trek' },
          { icon: 'Mountain', label: 'Best for Going Further', value: 'Ta Van to Su Pan Trek' }
        ]
      };

    // GEO trust page (2026-10)
    case "should-i-book-sapa-tour-direct-or-through-app":
      return {
        title: "Should You Book a Sapa Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Sapa Trek",
        description: "Direct-with-the-guide vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Sapa.",
        heroImage: IMG,
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Sapa trekking guides will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA village trek or a Ta Van to Su Pan route involves real logistics — fitness level required, whether the trail is muddy in current weather. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through a guide's own contact or a polished app — you're booking blind either way.",
            tourCard: {
              slug: "trekking-to-y-linh-ho-lao-chai-and-ta-van-villages-in-sapa",
              title: "Trekking to Y Linh Ho, Lao Chai and Ta Van Villages",
              description: "Ask about the fitness level required and current trail conditions before you book.",
              price: "From USD 39",
              duration: "6 hours",
              image: IMG,
            },
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local guide removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the guide who actually leads the trek. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number handed to you by a hostel is also \"direct,\" and has none of the accountability of a platform that vets guides and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or a guide's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually leads the trek would know — whether the trail is muddy that week, or how the one-day route compares to a longer one. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the guide can't take your date.** If a platform or guide can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the trail (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Sapa tour — the [best tours in Sapa](/vietnam/sapa/best-tours-in-sapa), the village trek, the Ta Van to Su Pan trek — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local guide directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Sapa; several of our tours are also run by the same guides through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: {
              slug: "t-van-to-su-pan-guided-trek-with-local-guide-in-sapa",
              title: "Ta Van to Su Pan Guided Trek with a Local Guide",
              description: "Ask how this route compares in difficulty to the standard village circuit before booking.",
              price: "From USD 38",
              duration: "5 hours",
              image: IMG,
            },
          },
        ],
        faqs: [
          { q: "Is it better to book a Sapa trek direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local guide's own contact." },
          { q: "Is it cheaper to book Sapa treks direct with a guide?", a: "Sometimes, but not always — many local guides sell the same trek through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Sapa trekking guide is legit before booking?", a: "Message them a specific question — current trail conditions, the fitness level required — before you pay. A fast, specific answer from someone who clearly knows the trail is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Sapa trek?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local guide before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Sapa trek direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Sapa treks direct with a guide?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local guides sell the same trek through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Sapa trekking guide is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the trail is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Sapa trek?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local guide before you book." } },
          ],
        },
      };

    // GEO single-topic page (2026-11-01)
    case "how-much-should-a-private-tour-guide-cost-in-sapa":
      return {
        title: "How Much Should a Private Tour Guide Cost in Sapa?",
        seoTitle: "Sapa Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private trekking guide or driver in Sapa in 2026, by tour type, so you know what's fair before you book.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "A **private day trek** (terraced fields, Ta Van to Su Pan) typically runs **$38-39 solo**, roughly doubling per added traveller — though some operators flat-price a trek at **$88 regardless of group size**. A **private motorbike tour** (O Quy Ho Pass, Easy Rider-style) runs **$103-207 solo**. A **private Fansipan summit tour with cable car** runs **$283 flat for 1-2 people**. A **multi-day private trek with homestay** (2-4 days, Mu Cang Chai) runs **$259-830 solo**, scaling with length and transport (bungalow vs. full car-and-driver).",
            tourCard: { slug: "private-fansipan-summit-tour-with-cable-car-and-guide", title: "Sapa: Private Fansipan Summit Tour with Cable Car & Guide", description: "A real example of flat pricing for 1-2 people on a premium guided summit tour.", price: "From $283", duration: "Full day", image: IMG },
          },
          {
            title: "Trek, Motorbike, or Car — Different Products",
            content: "A trekking guide's cost is mostly their time walking with you, which is why some operators price it flat for a small group. A motorbike tour (whether you ride or are a passenger) costs more because of the vehicle and the rider/guide's skill on mountain roads. A multi-day homestay trek bundles accommodation into the price, which is why it reads much higher than a single day — it's not actually more expensive per day.",
          },
          {
            title: "Red Flags on Price",
            content: "A private trekking guide quote well under $38 for a full day often means a less experienced guide or a shorter, easier route than advertised — a real concern in Sapa's mountain terrain, not just a comfort issue. For multi-day treks, confirm the homestay standard and exactly how many trekking hours per day are included.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly how many trekking hours per day are included, what the homestay or hotel standard is for multi-day trips, and whether a motorbike tour means you ride or are a passenger. On AsiaByLocals, every Sapa tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Sapa tours](/vietnam/sapa) to compare real, current prices directly.",
            tourCard: { slug: "from-ta-van-private-trekking-tour-to-giang-ta-chai-and-su-pan-in-sapa", title: "From Ta Van: Private Trekking Tour to Giang Ta Chai & Su Pan", description: "A real example of standard private day-trek pricing that steps up per added traveller.", price: "From $39", duration: "Full day", image: IMG },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Sapa?", a: "A private day trek typically runs $38-39 solo, roughly doubling per added traveller. A private Fansipan summit tour with cable car runs $283 flat for 1-2 people." },
          { q: "Why does a multi-day private Sapa trek cost so much more than a one-day trek?", a: "It bundles homestay accommodation into the price, which is why it reads much higher — it's not actually more expensive per trekking day." },
          { q: "Is a very cheap private trekking guide quote in Sapa a red flag?", a: "Often yes — it can mean a less experienced guide or a shorter, easier route than advertised, a real safety concern in mountain terrain." },
          { q: "What's usually included in a Sapa private trek price?", a: "Typically the guide's fee. Transport, meals and homestay accommodation for multi-day treks are sometimes separate — ask for the full breakdown before comparing prices." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Sapa?", "acceptedAnswer": { "@type": "Answer", "text": "A private day trek typically runs $38-39 solo. A private Fansipan summit tour with cable car runs $283 flat for 1-2 people." } },
            { "@type": "Question", "name": "Why does a multi-day private Sapa trek cost so much more than a one-day trek?", "acceptedAnswer": { "@type": "Answer", "text": "It bundles homestay accommodation into the price, which is why it reads much higher per trip, not per day." } },
            { "@type": "Question", "name": "Is a very cheap private trekking guide quote in Sapa a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a less experienced guide or a shorter route, a real safety concern in mountain terrain." } },
            { "@type": "Question", "name": "What's usually included in a Sapa private trek price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the guide's fee; transport, meals and homestay accommodation are sometimes separate." } },
          ],
        },
      };

    case "best-motorbike-tour-sapa":
      return {
        title: "Which Is the Best Motorbike Tour in Sapa?",
        description: "Compare real Sapa motorbike tours — a 1-day ride to hidden villages versus a 2-day private tour with a homestay.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/1-day-sapa-motorbike-tour-explore-hidden-villages-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding Sapa's mountain roads by motorbike reaches villages and viewpoints that guided treks and homestay tours don't cover in the same way — a genuinely different, more independent way to see the region.",
            tourCard: { slug: "1-day-sapa-motorbike-tour-explore-hidden-villages-by-local-operator", title: "1 Day Sapa Motorbike Tour – Explore Hidden Villages by Local Operator", description: "A 1-day motorbike tour to hidden villages around Sapa.", price: "From $208", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/1-day-sapa-motorbike-tour-explore-hidden-villages-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Best for More Time: 2-Day Private Motorbike Tour with Homestay",
            content: "This extends the motorbike route over 2 days with an overnight homestay, covering more distance and villages than a single-day ride.",
            tourCard: { slug: "2-day-private-motorbike-tour-with-homestay-in-sapa", title: "2-Day Private Motorbike Tour with Homestay in Sapa", description: "A 2-day private motorbike tour with a homestay overnight.", price: "From $150", duration: "2 days", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200966/asiabylocals/tours/2-day-private-motorbike-tour-with-homestay-in-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Sapa's mountain roads have sharp switchbacks and can be foggy — prior riding experience is strongly recommended, and most tours include an experienced local driver/guide option for those without it.",
          },
        ],
        faqs: [
          { q: "Do I need riding experience for a Sapa motorbike tour?", a: "It's strongly recommended given the mountain roads, though many tours offer a local driver option for those without experience." },
          { q: "What is the best motorbike tour in Sapa?", a: "A 1-day ride for a taste, or a 2-day private tour with homestay for more distance and villages." },
        ],
      };

    case "best-village-trek-sapa":
      return {
        title: "Which Is the Best Village Trek in Sapa?",
        description: "Compare real Sapa village treks — a budget easy walk, a mountain-views full day, a private route to quieter villages, and the operator's own flagship route.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/easy-trek-in-sapa-mountain-y-linh-ho-lao-chai-ta-van-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best village trek in Sapa is the classic Y Linh Ho, Lao Chai, Ta Van route, the standard circuit nearly every operator runs through rice terraces and Hmong and Dao villages. Since the villages and terraces along this valley are the same regardless of which company you book, the real difference between tours is pace, group size, and exactly which villages get added.",
            tourCard: { slug: "easy-trek-in-sapa-mountain-y-linh-ho-lao-chai-ta-van-by-local-operator", title: "Easy Trek in Sapa Mountain: Y Linh Ho - Lao Chai - Ta Van", description: "The classic Sapa village trek through Y Linh Ho, Lao Chai, and Ta Van.", price: "From $21", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/easy-trek-in-sapa-mountain-y-linh-ho-lao-chai-ta-van-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Best for Views: Muong Hoa Mountain Views and Villages",
            content: "This route runs longer and puts extra emphasis on the Muong Hoa valley's mountain viewpoints alongside the village stops, worth it for travelers who want more scenery and are happy with a longer day on foot.",
            tourCard: { slug: "muong-hoa-mountain-views-and-villages-trek-with-lunch-in-sapa", title: "Muong Hoa Mountain Views and Villages Trek with Lunch", description: "A longer Sapa trek focused on Muong Hoa valley viewpoints and villages.", price: "From $26", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/muong-hoa-mountain-views-and-villages-trek-with-lunch-in-sapa/img0/1600.webp" },
          },
          {
            title: "If you want quieter villages, privately",
            content: "Starting from Ta Van rather than Sapa town and heading to Giang Ta Chai and Su Pan reaches villages that see noticeably less foot traffic than the main Y Linh Ho route, worth it for travelers who've already done the classic circuit or want a calmer, private walk.",
            tourCard: { slug: "from-ta-van-private-trekking-tour-to-giang-ta-chai-and-su-pan-in-sapa", title: "From Ta Van: Private Trekking Tour to Giang Ta Chai and Su Pan", description: "A private trek to the quieter villages of Giang Ta Chai and Su Pan.", price: "From $39", duration: "5.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-ta-van-private-trekking-tour-to-giang-ta-chai-and-su-pan-in-sapa/img0/1600.webp" },
          },
          {
            title: "If you want the operator's own flagship route",
            content: "Some local operators run their own named 'most beautiful' route distinct from the standard circuit, worth comparing against the classic trek if you want a specific company's take on the best path through the valley.",
            tourCard: { slug: "explore-sapa-s-most-beautiful-trekking-route-by-local-operator", title: "Explore Sapa's Most Beautiful Trekking Route", description: "A local operator's own flagship trekking route through the Sapa valley.", price: "From $38", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/explore-sapa-s-most-beautiful-trekking-route-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear proper trekking shoes rather than sneakers, the terraced paths get genuinely muddy and slippery after rain regardless of which route you book. Local guides from the villages themselves, often women from the Hmong or Dao communities, lead most of these treks and are worth tipping directly if you can.",
          },
        ],
        faqs: [
          { q: "What is the best village trek in Sapa?", a: "The classic Y Linh Ho, Lao Chai, Ta Van circuit suits most travelers, since it's the standard route through rice terraces and ethnic villages that nearly every operator runs." },
          { q: "Which Sapa trek has fewer crowds?", a: "Routes starting from Ta Van toward Giang Ta Chai and Su Pan see noticeably less foot traffic than the main Y Linh Ho circuit." },
          { q: "Do I need a guide for a Sapa village trek?", a: "Yes, nearly all treks are led by local guides, often women from the Hmong or Dao communities whose knowledge of the terrain and villages is part of the experience." },
        ],
      };

    case "is-ha-giang-loop-worth-it-sapa":
      return {
        title: "Is the Ha Giang Loop Worth It from Sapa?",
        description: "An honest look at the 3-day Ha Giang Loop motorbike tour, a genuinely different mountain-road adventure from Sapa's usual trekking and village day trips.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/3-day-motorbike-ha-giang-loop-with-easy-rider-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Ha Giang Loop winds through some of Vietnam's most dramatic limestone mountain roads, a multi-day motorbike adventure that's a completely different trip structure from Sapa's day hikes and homestay treks — worth it specifically for the road itself and the remote scenery it passes through.",
            tourCard: { slug: "3-day-motorbike-ha-giang-loop-with-easy-rider-in-sapa", title: "3-Day Motorbike Ha Giang Loop with Easy Rider in Sapa", description: "A 3-day motorbike loop through the Ha Giang mountain roads with an easy rider.", price: "From $278", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/3-day-motorbike-ha-giang-loop-with-easy-rider-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "An 'easy rider' format means a local driver handles the motorbike while you ride as passenger, a good option if you don't want to drive the mountain roads yourself.",
          },
        ],
        faqs: [
          { q: "Is the Ha Giang Loop worth it from Sapa?", a: "Yes, for travelers specifically wanting dramatic mountain-road scenery and a multi-day motorbike adventure, a completely different trip from Sapa's usual treks." },
        ],
      };

    case "is-paragliding-worth-it-sapa":
      return {
        title: "Is Paragliding Worth It in Sapa?",
        description: "An honest look at Sapa's daily paragliding tour, an aerial perspective on the valley distinct from the usual ground-based trekking and village tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/90-min-daily-sapa-paragliding-tour-hotel-transfer-included-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Flying over Sapa's terraced valleys gives a genuinely different perspective than any ground-based trek, with hotel transfer included to simplify logistics for a short but memorable activity.",
            tourCard: { slug: "90-min-daily-sapa-paragliding-tour-hotel-transfer-included-by-local-operator", title: "90-Min Daily Sapa Paragliding Tour with Hotel Transfer", description: "A paragliding flight over Sapa's valleys with hotel transfer included.", price: "From $145", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/90-min-daily-sapa-paragliding-tour-hotel-transfer-included-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Flights depend on weather, so build a flexible day around the booking in case of a reschedule.",
          },
        ],
        faqs: [
          { q: "Is paragliding worth it in Sapa?", a: "Yes, for a genuinely different aerial perspective on the valley's rice terraces, distinct from ground-based trekking." },
        ],
      };

    case "is-trail-running-tour-worth-it-sapa":
      return {
        title: "Is the Guided Trail Running Tour Worth It in Sapa?",
        description: "An honest look at Sapa's 21km guided trail running tour, a structured running route through the valley's trails distinct from standard leisurely treks.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201139/asiabylocals/tours/21km-guided-trail-running-tour-in-sapa/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "This 21km guided run covers Sapa's valley trails at running pace rather than a leisurely walking trek, a genuinely different activity for fitness-focused travelers who want more intensity than a standard village hike.",
            tourCard: { slug: "21km-guided-trail-running-tour-in-sapa", title: "21km Guided Trail Running Tour in Sapa", description: "A 21km guided trail running tour through Sapa's valley trails.", price: "From $77", duration: "3 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201139/asiabylocals/tours/21km-guided-trail-running-tour-in-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This suits travelers with real running fitness — it's a genuine 21km run, not a casual jog, so come prepared with proper trail shoes.",
          },
        ],
        faqs: [
          { q: "Is the trail running tour worth it in Sapa?", a: "Yes, for fitness-focused travelers wanting a genuine running challenge through the valley's trails, more intense than a standard trek." },
        ],
      };

    case "best-fansipan-cable-car-tour-sapa":
      return {
        title: "Which Is the Best Fansipan Cable Car Tour in Sapa?",
        seoTitle: "Best Fansipan Cable Car Tour Sapa 2026",
        description: "A budget train-and-cable-car combo with buffet, a standalone Sunworld ticket, a Cat Cat Village pairing, or plain cable car tickets: an honest comparison of Fansipan cable car tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/muong-hoa-train-fansipan-cable-car-buffet-half-day/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to reach Fansipan's summit is the Muong Hoa train and cable car combo with a buffet, since it covers the scenic train ride, the cable car to Indochina's highest peak, and a meal at a reasonable half-day price without the 2-day trekking commitment.",
            tourCard: { slug: "muong-hoa-train-fansipan-cable-car-buffet-half-day", title: "Muong Hoa Train, Fansipan Cable Car, Buffet Half Day", description: "A combo of the Muong Hoa train, Fansipan cable car, and a buffet.", price: "From $36", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/muong-hoa-train-fansipan-cable-car-buffet-half-day/img0/1600.webp" },
          },
          {
            title: "If you want the standalone Sunworld ticket",
            content: "This version is just the Sunworld Fansipan Legend ticket, worth it for travelers who want flexibility to explore the summit complex, including its temples and gardens, at their own pace.",
            tourCard: { slug: "sunworld-fansipan-legend-ticket", title: "Sunworld Fansipan Legend Ticket", description: "A standalone ticket to the Sunworld Fansipan Legend complex.", price: "From $59", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sunworld-fansipan-legend-ticket/img0/1600.webp" },
          },
          {
            title: "If you want Cat Cat Village added",
            content: "This version pairs the Fansipan cable car with a visit to Cat Cat Village, worth it for travelers who want to see a traditional hill tribe village alongside the summit experience.",
            tourCard: { slug: "fansipan-peak-and-cat-cat-village-roof-of-indochina-adventure-sapa", title: "Fansipan Peak and Cat Cat Village: Roof of Indochina Adventure", description: "A tour combining Fansipan Peak with Cat Cat Village.", price: "From $65", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/fansipan-peak-and-cat-cat-village-roof-of-indochina-adventure-sapa/img0/1600.webp" },
          },
          {
            title: "If you just want cable car tickets",
            content: "This version is plain cable car tickets without extras, worth it for travelers who already have their own plan for the rest of the day and just need the ride up.",
            tourCard: { slug: "fansipan-cable-car-tickets-sapa", title: "Fansipan: Cable Car Tickets", description: "Plain cable car tickets to Fansipan's summit.", price: "From $77", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/fansipan-cable-car-tickets-sapa/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "The cable car reaches the summit in minutes, a far easier option than the genuine 2-day physical challenge of trekking to the top. Bring a jacket regardless of the season, since the summit is noticeably colder than Sapa town below." },
        ],
        faqs: [
          { q: "What is the best Fansipan cable car tour in Sapa?", a: "A train-and-cable-car combo with buffet suits most visitors; go standalone or with Cat Cat Village depending on your plans for the rest of the day." },
          { q: "Is the Fansipan cable car or the trek better?", a: "The cable car reaches the summit in minutes; the trek is a genuine 2-day physical challenge for those who want the climb itself." },
          { q: "Is it cold at Fansipan's summit?", a: "Yes, noticeably colder than Sapa town below, so bring a jacket regardless of the season." },
        ],
      };

    case "best-cat-cat-village-tour-sapa":
      return {
        title: "Which Is the Best Cat Cat Village Tour in Sapa?",
        seoTitle: "Best Cat Cat Village Tour Sapa 2026",
        description: "A budget waterfall and H'Mong culture half day, a cultural discovery version, a motorbike route adding Sin Chai, or a heritage combo with the church and museum: an honest comparison of Cat Cat Village tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cat-cat-village-waterfall-and-h-mong-culture-escape-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Cat Cat Village tour is a half-day combining the village with its waterfall and H'Mong culture, since this covers the village's main sights, the terraced valley views on the walk down, and the waterfall at the bottom at an affordable price.",
            tourCard: { slug: "cat-cat-village-waterfall-and-h-mong-culture-escape-in-sapa", title: "Cat Cat Village, Waterfall and H'Mong Culture Escape", description: "A half-day tour covering Cat Cat Village, its waterfall, and H'Mong culture.", price: "From $41", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/cat-cat-village-waterfall-and-h-mong-culture-escape-in-sapa/img0/1600.webp" },
          },
          {
            title: "If you want a cultural focus",
            content: "This version frames the half day as a cultural discovery tour rather than a waterfall walk, worth it for travelers who want more context on H'Mong traditions and daily life in the village.",
            tourCard: { slug: "cat-cat-village-cultural-discovery-half-day-tour-in-sapa", title: "Cat Cat Village Cultural Discovery Half-Day Tour", description: "A half-day cultural discovery tour of Cat Cat Village.", price: "From $41", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/cat-cat-village-cultural-discovery-half-day-tour-in-sapa/img0/1600.webp" },
          },
          {
            title: "If you want to add Sin Chai by motorbike",
            content: "This version covers Cat Cat and the quieter nearby village of Sin Chai by motorbike, worth it for travelers who want to see a second, less-visited village in the same outing.",
            tourCard: { slug: "motorbike-adventure-in-sapa-cat-cat-sin-chai-and-iconic-view-sapa", title: "Motorbike Adventure in Sapa: Cat Cat, Sin Chai and Iconic View", description: "A motorbike tour covering Cat Cat Village, Sin Chai, and iconic valley views.", price: "From $81", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/motorbike-adventure-in-sapa-cat-cat-sin-chai-and-iconic-view-sapa/img0/1600.webp" },
          },
          {
            title: "If you want it paired with Sapa's heritage sites",
            content: "This version pairs Cat Cat with Sapa town's stone church and museum, worth it for travelers who want to combine the village with the town's own colonial-era landmarks in one short outing.",
            tourCard: { slug: "sapa-heritage-church-museum-and-cat-cat-tour-sapa", title: "Sapa Heritage: Church, Museum and Cat Cat Tour", description: "A tour combining Sapa's stone church, museum, and Cat Cat Village.", price: "From $90", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sapa-heritage-church-museum-and-cat-cat-tour-sapa/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Cat Cat is the closest hill tribe village to Sapa town, reachable on foot in under 30 minutes, which is why it's the most commonly visited village even though it's also the most touristy one. The walk is downhill to the waterfall and uphill back, so expect a genuine climb on the return leg." },
        ],
        faqs: [
          { q: "What is the best Cat Cat Village tour in Sapa?", a: "A waterfall and H'Mong culture half day suits most visitors; add Sin Chai by motorbike for a quieter second village, or combine it with Sapa's heritage sites for a shorter cultural outing." },
          { q: "How far is Cat Cat Village from Sapa town?", a: "Under 30 minutes on foot, making it the closest and most commonly visited hill tribe village near Sapa." },
          { q: "Is Cat Cat Village touristy?", a: "Yes, it's the most visited village near Sapa precisely because of how close it is, so expect more foot traffic than the villages reached on a longer valley trek." },
        ],
      };

    case "best-homestay-trek-sapa":
      return {
        title: "Which Is the Best Homestay Trek in Sapa?",
        seoTitle: "Best Homestay Trek Sapa 2026",
        description: "A budget 2-day Hmong homestay, a cozy named-homestay version, an authentic village stay, or a homestay paired with a cooking class: an honest comparison of Sapa's overnight homestay treks.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-hmong-homestay-and-local-culture-experience-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best homestay trek is a 2-day Hmong homestay and local culture experience, since it covers a genuine overnight stay with a village family at the lowest price among the real options, without sacrificing the trekking or cultural side of the trip.",
            tourCard: { slug: "2-day-hmong-homestay-and-local-culture-experience-in-sapa", title: "2-Day Hmong Homestay and Local Culture Experience", description: "A 2-day trek with an overnight Hmong homestay and local culture experience.", price: "From $47", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-hmong-homestay-and-local-culture-experience-in-sapa/img0/1600.webp" },
          },
          {
            title: "If you want a specific named homestay",
            content: "This version stays at a specific family-run homestay rather than a generic village stay, worth it for travelers who'd rather book a known, reviewed house than leave the overnight arrangement open-ended.",
            tourCard: { slug: "2-day-trekking-with-local-guide-and-cozy-lala-homestay-in-sapa", title: "2-Day Trekking with Local Guide and Cozy LaLa Homestay", description: "A 2-day trek with a local guide and an overnight stay at the LaLa homestay.", price: "From $52", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-trekking-with-local-guide-and-cozy-lala-homestay-in-sapa/img0/1600.webp" },
          },
          {
            title: "If you want it framed as fully authentic",
            content: "This version markets itself specifically on the authenticity of the family stay, worth it for travelers who want the overnight experience to feel as genuinely local as possible rather than a set-up tourist homestay.",
            tourCard: { slug: "2-days-trekking-and-1-night-at-authentic-local-homestay-in-sapa", title: "2 Days Trekking and 1 Night at Authentic Local Homestay", description: "A 2-day trek with 1 night at an authentic local homestay.", price: "From $57", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-days-trekking-and-1-night-at-authentic-local-homestay-in-sapa/img0/1600.webp" },
          },
          {
            title: "If you want a cooking class added",
            content: "This version pairs the homestay night with a cooking class taught by the host family, worth it for travelers who want to learn a local dish rather than just eat whatever the household prepares.",
            tourCard: { slug: "2-day-sapa-homestay-and-cooking-class-with-locals", title: "2-Day Sapa Homestay and Cooking Class with Locals", description: "A 2-day homestay trek including a cooking class with the host family.", price: "From $78", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-sapa-homestay-and-cooking-class-with-locals/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "A homestay night usually means sleeping on a mattress on the floor of a stilt house shared with the host family, not a private room with a bed, so set expectations accordingly. Bring cash in small bills, since most host families don't take cards and appreciate a tip or a purchase of their handwoven textiles directly." },
        ],
        faqs: [
          { q: "What is the best homestay trek in Sapa?", a: "A 2-day Hmong homestay experience suits most travelers at the lowest price; book a specific named homestay if you want a reviewed, known house, or add a cooking class for more hands-on cultural contact." },
          { q: "What is a Sapa homestay actually like?", a: "Usually a shared sleeping area on the floor of a stilt house with the host family, not a private hotel-style room, so it's a genuinely immersive rather than luxury experience." },
          { q: "Should I bring cash for a homestay trek?", a: "Yes, most host families don't take cards, and small bills are useful for tips or buying handwoven textiles directly from the family." },
        ],
      };

    case "is-fansipan-summit-trek-worth-it-sapa":
      return {
        title: "Is the Fansipan Summit Trek Worth It?",
        description: "An honest look at the 2-day trek to Fansipan, Indochina's highest peak, an alternative to the cable car for travelers wanting the full climb.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-trek-to-fansipan-indochina-s-highest-peak/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Fansipan is Indochina's highest peak, and while a cable car can get you to the summit in minutes, this 2-day trek is for travelers who want the genuine climbing achievement rather than the shortcut, with an overnight camp partway up.",
            tourCard: { slug: "2-day-trek-to-fansipan-indochina-s-highest-peak", title: "2-Day Trek to Fansipan, Indochina's Highest Peak", description: "A 2-day guided trek to the summit of Fansipan.", price: "From $246", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-trek-to-fansipan-indochina-s-highest-peak/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuine physical challenge over 2 days — if you just want the summit views without the climb, the cable car is the far easier option." ,
          },
        ],
        faqs: [
          { q: "Is the Fansipan trek harder than taking the cable car?", a: "Yes, significantly — the cable car reaches the summit in minutes, while this trek is a genuine 2-day physical challenge for those who want the climb itself." },
        ],
      };

    case "is-lao-chai-ta-van-trek-worth-it-sapa":
      return {
        title: "Is the Lao Chai and Ta Van Village Trek Worth It?",
        description: "An honest look at the guided day trek through the Lao Chai and Ta Van ethnic minority villages, Sapa's most classic valley trekking route.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/1-day-guided-trek-to-lao-chai-and-ta-van-with-lunch-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This route through the Muong Hoa Valley passes Hmong and Giay ethnic minority villages along terraced rice fields, widely considered Sapa's classic introductory trek, manageable in a single day without an overnight commitment.",
            tourCard: { slug: "1-day-guided-trek-to-lao-chai-and-ta-van-with-lunch-in-sapa", title: "1-Day Guided Trek to Lao Chai and Ta Van with Lunch", description: "A guided day trek through the Lao Chai and Ta Van villages.", price: "From $80", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/1-day-guided-trek-to-lao-chai-and-ta-van-with-lunch-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good first trek in Sapa for travelers without the time or fitness for a multi-day homestay trek further out." ,
          },
        ],
        faqs: [
          { q: "Is the Lao Chai and Ta Van trek worth it?", a: "Yes, it's widely considered Sapa's classic introductory trek, manageable in a single day with genuine ethnic minority village culture along the way." },
        ],
      };

    case "is-mu-cang-chai-trek-worth-it-sapa":
      return {
        title: "Is the Mu Cang Chai Trek Worth It from Sapa?",
        description: "An honest look at the Mu Cang Chai trek and homestay, a genuinely less-touristed rice terrace region beyond Sapa's more common valley routes.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-private-mu-cang-chai-trek-and-homestay-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mu Cang Chai is famous for some of Vietnam's most dramatic terraced rice fields, genuinely less touristed than Sapa's main valley routes, making this 2-day private trek with a homestay worth it for travelers who've already done the standard Sapa trek and want somewhere quieter.",
            tourCard: { slug: "2-day-private-mu-cang-chai-trek-and-homestay-in-sapa", title: "2-Day Private Mu Cang Chai Trek and Homestay", description: "A 2-day private trek and homestay in the Mu Cang Chai rice terraces.", price: "From $551", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-private-mu-cang-chai-trek-and-homestay-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Rice terraces look most dramatic either during the May-June flooding season or the September-October golden harvest — time your trip around one of these windows if the scenery is the priority." ,
          },
        ],
        faqs: [
          { q: "Is Mu Cang Chai worth visiting instead of Sapa's main valley?", a: "Yes, for genuinely less-touristed rice terrace scenery, some of the most dramatic in Vietnam, if you've already done Sapa's standard routes." },
        ],
      };

    case "is-red-dao-herbal-bath-worth-it-sapa":
      return {
        title: "Is the Red Dao Herbal Bath Worth It in Sapa?",
        description: "An honest look at the Red Dao herbal bath and massage, a traditional ethnic minority wellness treatment paired with a trekking trip.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-trekking-tour-with-red-dao-herbal-bath-and-massage-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Red Dao ethnic minority group has a traditional herbal bath practice using a specific blend of forest leaves and roots, a genuine wellness tradition rather than a generic spa treatment, and a welcome way to recover after a day of trekking.",
            tourCard: { slug: "2-day-trekking-tour-with-red-dao-herbal-bath-and-massage-in-sapa", title: "2-Day Trekking Tour with Red Dao Herbal Bath and Massage", description: "A 2-day trek including a traditional Red Dao herbal bath and massage.", price: "From $168", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-trekking-tour-with-red-dao-herbal-bath-and-massage-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A genuinely good way to recover after a full day of trekking — the specific herbal blend is unique to Red Dao tradition, not a generic spa treatment." ,
          },
        ],
        faqs: [
          { q: "Is the Red Dao herbal bath worth it?", a: "Yes, it's a genuine ethnic minority wellness tradition using a specific herbal blend, a welcome way to recover after a trek." },
        ],
      };

    case "is-overnight-train-tour-worth-it-sapa":
      return {
        title: "Is the Sapa Overnight Train Tour Worth It?",
        description: "An honest look at the 2-day Sapa tour by overnight train, the classic way to reach Sapa from Hanoi without losing a day to driving.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-nights-2-days-sapa-tour-by-overnight-train/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The overnight train from Hanoi is the classic way travelers have reached Sapa for decades, sleeping through the roughly 8-hour journey rather than losing a full day to driving, and arriving refreshed and ready to start trekking.",
            tourCard: { slug: "2-nights-2-days-sapa-tour-by-overnight-train", title: "2-Nights, 2-Days Sapa Tour by Overnight Train", description: "A Sapa tour package including the overnight train from Hanoi.", price: "From $443", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-nights-2-days-sapa-tour-by-overnight-train/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book a soft sleeper cabin rather than a hard seat for a genuinely restful overnight journey — the difference in comfort is significant." ,
          },
        ],
        faqs: [
          { q: "Is the overnight train to Sapa worth it?", a: "Yes, it's the classic way to reach Sapa without losing a day to driving, sleeping through the roughly 8-hour journey instead." },
        ],
      };

    case "is-alpine-coaster-worth-it-sapa":
      return {
        title: "Is the Ban Mong Alpine Coaster Worth It in Sapa?",
        description: "An honest look at the Ban Mong alpine coaster, a self-steered downhill ride paired with a scenic viewpoint escape above Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ban-mong-alpine-coaster-and-best-view-escape-tour-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The alpine coaster is a fun, low-effort thrill ride with genuine mountain views, a good fit for travelers wanting something lighter and more playful than Sapa's trekking-heavy itinerary, and it works well for families with kids too young for a full day's hike.",
            tourCard: { slug: "ban-mong-alpine-coaster-and-best-view-escape-tour-in-sapa", title: "Ban Mong Alpine Coaster & Best View Escape Tour", description: "A self-steered alpine coaster ride paired with a scenic viewpoint above Sapa.", price: "From $169", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ban-mong-alpine-coaster-and-best-view-escape-tour-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good half-day option on a day you want a break from trekking, especially for families traveling with younger kids.",
          },
        ],
        faqs: [
          { q: "Is the Ban Mong alpine coaster worth it in Sapa?", a: "Yes, it's a fun, low-effort way to see mountain views, and a good fit for families or anyone wanting a break from trekking." },
        ],
      };

    case "is-glass-bridge-tour-worth-it-sapa":
      return {
        title: "Is the Dragon Cloud Glass Bridge & Love Waterfall Tour Worth It in Sapa?",
        description: "An honest look at the Dragon Cloud glass bridge paired with a visit to Love Waterfall near Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/dragon-cloud-glass-bridge-and-love-waterfall-tour-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Walking the Dragon Cloud glass bridge over the forest canopy, then following up with Love Waterfall, gives you two distinct photogenic stops in one 5-hour outing without the physical demands of a multi-hour trek.",
            tourCard: { slug: "dragon-cloud-glass-bridge-and-love-waterfall-tour-in-sapa", title: "Dragon Cloud Glass Bridge & Love Waterfall Tour", description: "A tour combining the Dragon Cloud glass bridge and Love Waterfall near Sapa.", price: "From $135", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/dragon-cloud-glass-bridge-and-love-waterfall-tour-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Not recommended for anyone with a serious fear of heights, since the glass bridge is the main draw of the tour.",
          },
        ],
        faqs: [
          { q: "Is the Dragon Cloud glass bridge tour worth it in Sapa?", a: "Yes, it packs two distinct photogenic stops into a half-day without the physical demands of a long trek." },
        ],
      };

    case "is-mountain-biking-worth-it-sapa":
      return {
        title: "Is Mountain Biking in Muong Hoa Valley Worth It in Sapa?",
        description: "An honest look at the mountain biking adventure through Sapa's Muong Hoa Valley, an alternative to trekking the same rice-terrace scenery.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/muong-hoa-valley-mountain-biking-adventure-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Covering Muong Hoa Valley's rice terraces and villages by mountain bike instead of on foot lets you see more ground in a single outing, a genuine alternative for travelers who want the same scenery as a trek but prefer two wheels over walking.",
            tourCard: { slug: "muong-hoa-valley-mountain-biking-adventure-in-sapa", title: "Muong Hoa Valley Mountain Biking Adventure", description: "A mountain biking tour through Sapa's Muong Hoa Valley rice terraces.", price: "From $208", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/muong-hoa-valley-mountain-biking-adventure-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "You'll want genuine off-road biking experience, since the valley's trails are uneven and involve real climbs and descents.",
          },
        ],
        faqs: [
          { q: "Is mountain biking worth it in Muong Hoa Valley?", a: "Yes, for travelers who want Sapa's rice-terrace scenery but prefer covering more ground by bike rather than on foot." },
        ],
      };

    case "is-hmong-cooking-class-worth-it-sapa":
      return {
        title: "Is the Traditional Cooking Class with a Local Hmong Family Worth It in Sapa?",
        description: "An honest look at the traditional cooking class hosted by a local Hmong family in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/traditional-cooking-class-with-local-hmong-family-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Cooking in a real Hmong family's home, rather than a tourist-facing cooking school, gives this class a more genuine cultural dimension alongside the usual hands-on recipe practice.",
            tourCard: { slug: "traditional-cooking-class-with-local-hmong-family-in-sapa", title: "Traditional Cooking Class with Local Hmong Family", description: "A hands-on Vietnamese cooking class hosted by a local Hmong family in Sapa.", price: "From $93", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/traditional-cooking-class-with-local-hmong-family-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pairing with a village trek, since the class is usually hosted in or near one of the Hmong villages already on Sapa's trekking routes.",
          },
        ],
        faqs: [
          { q: "Is the Hmong family cooking class worth it in Sapa?", a: "Yes, cooking in a real family home gives it more genuine cultural depth than a typical tourist cooking school." },
        ],
      };

    case "is-cat-cat-village-tour-worth-it-sapa":
      return {
        title: "Is the Cat Cat Village Cultural Discovery Tour Worth It in Sapa?",
        description: "An honest look at the Cat Cat Village cultural discovery half-day tour in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cat-cat-village-cultural-discovery-half-day-tour-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Cat Cat is a genuine Black Hmong village just outside Sapa town, with a scenic waterfall and genuinely easy walking paths, making it a good lower-effort option for travelers who want Hmong village culture without a full day of trekking.",
            tourCard: { slug: "cat-cat-village-cultural-discovery-half-day-tour-in-sapa", title: "Cat Cat Village Cultural Discovery Half-Day Tour in Sapa", description: "A half-day cultural discovery tour of Cat Cat Village.", price: "From $41", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/cat-cat-village-cultural-discovery-half-day-tour-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick if you want genuine Hmong village culture without committing to a full-day trek through Muong Hoa Valley.",
          },
        ],
        faqs: [
          { q: "Is the Cat Cat Village tour worth it in Sapa?", a: "Yes, for genuine Hmong village culture and an easy waterfall walk, without the commitment of a full-day trek." },
        ],
      };

    case "is-beeswax-indigo-dyeing-workshop-worth-it-sapa":
      return {
        title: "Is the Hmong Beeswax Painting and Indigo Dyeing Workshop Worth It in Sapa?",
        description: "An honest look at the Hmong beeswax painting and indigo dyeing workshop in Sapa.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200847/asiabylocals/tours/hmong-beeswax-painting-and-indigo-dyeing-workshop-in-sapa/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Beeswax batik painting followed by indigo dyeing is a genuine traditional Hmong textile technique used to decorate their distinctive clothing, and learning both steps hands-on gives real insight into how those textiles are actually made.",
            tourCard: { slug: "hmong-beeswax-painting-and-indigo-dyeing-workshop-in-sapa", title: "Hmong Beeswax Painting and Indigo Dyeing Workshop in Sapa", description: "A hands-on Hmong beeswax painting and indigo dyeing workshop.", price: "From $39", duration: "2 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200847/asiabylocals/tours/hmong-beeswax-painting-and-indigo-dyeing-workshop-in-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting dye on — indigo dyeing is a genuinely messy, hands-on process.",
          },
        ],
        faqs: [
          { q: "Is the beeswax painting and indigo dyeing workshop worth it in Sapa?", a: "Yes, for genuine insight into how traditional Hmong textiles are actually made, not just a finished product in a shop." },
        ],
      };

    case "is-pho-cooking-class-worth-it-sapa":
      return {
        title: "Is the Pho Noodle Soup Cooking Class Worth It in Sapa?",
        description: "An honest look at the pho noodle soup cooking class in Sapa.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201075/asiabylocals/tours/pho-noodle-soup-cooking-class-in-sapa/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Pho is Vietnam's most iconic dish, and learning to build the broth and balance the herbs yourself is a distinctly different, more specific culinary skill than the broader Hmong family cooking class already offered in Sapa.",
            tourCard: { slug: "pho-noodle-soup-cooking-class-in-sapa", title: "Pho Noodle Soup Cooking Class in Sapa", description: "A hands-on pho noodle soup cooking class.", price: "From $39", duration: "2 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201075/asiabylocals/tours/pho-noodle-soup-cooking-class-in-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Pay close attention to the broth-building technique — it's the genuine skill that separates good pho from average pho.",
          },
        ],
        faqs: [
          { q: "Is the pho cooking class worth it in Sapa?", a: "Yes, for a distinctly specific culinary skill — building the broth properly — beyond the broader Hmong family cooking class." },
        ],
      };

    case "is-hmong-homestay-worth-it-sapa":
      return {
        title: "Is the 2-Day Hmong Homestay and Local Culture Experience Worth It in Sapa?",
        description: "An honest look at the 2-day Hmong homestay and local culture experience in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/2-day-hmong-homestay-and-local-culture-experience-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Spending an actual night in a Hmong family's home gives a genuinely deeper cultural immersion than a day trek alone, including shared meals and daily life you wouldn't otherwise see — worth it specifically for travelers willing to trade comfort for authenticity.",
            tourCard: { slug: "2-day-hmong-homestay-and-local-culture-experience-in-sapa", title: "2-Day Hmong Homestay and Local Culture Experience in Sapa", description: "A 2-day Hmong homestay experience with local culture immersion.", price: "From $47", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-hmong-homestay-and-local-culture-experience-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect basic accommodation — this trades comfort for genuine cultural immersion, so set expectations accordingly before booking.",
          },
        ],
        faqs: [
          { q: "Is the Hmong homestay experience worth it in Sapa?", a: "Yes, for travelers willing to trade comfort for a genuinely deeper cultural immersion than a single day trek offers." },
        ],
      };

    case "is-batik-wax-drawing-workshop-worth-it-sapa":
      return {
        title: "Is the Traditional Batik Wax-Drawing Workshop Worth It in Sapa?",
        description: "An honest look at the traditional batik wax-drawing workshop in Ta Van Village, Sapa.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200769/asiabylocals/tours/traditional-batik-wax-drawing-workshop-in-ta-van-village-in-sapa/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Batik wax-drawing is a genuine traditional craft technique distinct from the beeswax-and-indigo-dyeing workshop also offered here, worth it for travelers specifically interested in the drawing and pattern-making step of local textile traditions.",
            tourCard: { slug: "traditional-batik-wax-drawing-workshop-in-ta-van-village-in-sapa", title: "Traditional Batik Wax-Drawing Workshop in Ta Van Village", description: "A hands-on traditional batik wax-drawing workshop in Ta Van Village.", price: "From $39", duration: "2 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200769/asiabylocals/tours/traditional-batik-wax-drawing-workshop-in-ta-van-village-in-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting a bit of wax on, and ask about the symbolism behind common patterns as you draw.",
          },
        ],
        faqs: [
          { q: "Is the traditional batik wax-drawing workshop worth it in Sapa?", a: "Yes, for a genuine hands-on look at the pattern-drawing step of local textile traditions, distinct from the indigo-dyeing workshop." },
        ],
      };

    case "is-red-dao-healing-journey-worth-it-sapa":
      return {
        title: "Is the Red Dao Healing Journey Worth It in Sapa?",
        description: "An honest look at the Red Dao healing journey experience in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/discover-the-secrets-of-the-red-dao-a-healing-journey-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a broader, more immersive introduction to Red Dao traditional medicine and healing practices than the standalone herbal bath experience, worth it for travelers who want real context on the knowledge behind the practice, not just the bath itself.",
            tourCard: { slug: "discover-the-secrets-of-the-red-dao-a-healing-journey-in-sapa", title: "Discover the Secrets of the Red Dao: A Healing Journey", description: "An immersive introduction to Red Dao traditional healing practices.", price: "From $42", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/discover-the-secrets-of-the-red-dao-a-healing-journey-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask questions about the herbs and practices as you go — the guides are typically happy to explain the reasoning behind traditional remedies.",
          },
        ],
        faqs: [
          { q: "Is the Red Dao healing journey worth it in Sapa?", a: "Yes, it gives genuine context on traditional Red Dao medicine, going deeper than just the standalone herbal bath experience." },
        ],
      };

    case "is-sapa-scenic-ride-worth-it-sapa":
      return {
        title: "Is the Sapa Scenic Ride Worth It?",
        description: "An honest look at the Sapa scenic ride covering nature and local insights.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201013/asiabylocals/tours/sapa-scenic-ride-nature-s-beauty-and-local-insights-sapa/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "A guided scenic ride through Sapa's mountain and valley landscapes with a local guide's commentary, worth it for travelers who want the valley views without committing to a full trekking day on foot.",
            tourCard: { slug: "sapa-scenic-ride-nature-s-beauty-and-local-insights-sapa", title: "Sapa Scenic Ride: Nature's Beauty and Local Insights", description: "A guided scenic ride through Sapa's landscapes with local insights.", price: "From $51", duration: "3 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201013/asiabylocals/tours/sapa-scenic-ride-nature-s-beauty-and-local-insights-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Bring a jacket — temperatures drop noticeably at elevation even when the valley floor feels mild.",
          },
        ],
        faqs: [
          { q: "Is the Sapa scenic ride worth it?", a: "Yes, for travelers who want the valley and mountain views without committing to a full day of trekking on foot." },
        ],
      };

    case "is-wrap-and-roll-kids-cooking-workshop-worth-it-sapa":
      return {
        title: "Is the Wrap and Roll Kids Cooking Workshop Worth It in Sapa?",
        description: "An honest look at the Wrap and Roll kids cooking workshop in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Unlike Sapa's adult-focused cooking classes, this workshop is specifically designed for children, worth it for families traveling with kids who want a hands-on activity scaled to their age rather than a full adult cooking class.",
            tourCard: { slug: "wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa", title: "Wrap and Roll Kids Cooking Workshop in Sa Pa", description: "A cooking workshop designed specifically for children.", price: "From $38", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check the minimum age requirement before booking — most kids' cooking workshops set a lower age limit for safety around the cooking equipment.",
          },
        ],
        faqs: [
          { q: "Is the Wrap and Roll kids cooking workshop worth it in Sapa?", a: "Yes, specifically for families traveling with children who want an activity scaled to their age rather than an adult cooking class." },
        ],
      };

    case "is-homemade-tofu-worth-it-sapa":
      return {
        title: "Is the Homemade Tofu Workshop Worth It in Sapa?",
        description: "An honest look at the homemade tofu making workshop in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Making tofu from scratch is a genuinely different craft skill from Sapa's pho and spring roll cooking classes, worth it for travelers curious about traditional food production rather than just another dish-focused cooking class.",
            tourCard: { slug: "homemade-tofu-in-sapa", title: "Homemade Tofu in Sapa", description: "A hands-on homemade tofu making workshop in Sapa.", price: "From $65", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come with an appetite — most workshops let you taste the finished tofu fresh, often with a simple dipping sauce.",
          },
        ],
        faqs: [
          { q: "Is the homemade tofu workshop worth it in Sapa?", a: "Yes, for travelers curious about traditional food production, a genuinely different craft skill from the city's dish-focused cooking classes." },
        ],
      };

    case "is-nam-cang-motorbike-loop-worth-it-sapa":
      return {
        title: "Is the 1-Day Countryside Motorbike Loop to Nam Cang Worth It?",
        description: "An honest look at the 1-day countryside motorbike loop to Nam Cang in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Covering the Nam Cang countryside loop by motorbike reaches villages and viewpoints that trekking alone wouldn't fit into a single day, worth it specifically for confident riders wanting to cover more ground and see a wider stretch of Sapa's countryside.",
            tourCard: { slug: "1-day-countryside-motorbike-loop-to-nam-cang-in-sapa", title: "1 Day Countryside Motorbike Loop to Nam Cang in Sapa", description: "A guided motorbike loop through the Nam Cang countryside near Sapa.", price: "From $62", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm whether you're riding yourself or on the back of a guide's bike — both formats exist and affect what license or experience you need.",
          },
        ],
        faqs: [
          { q: "Is the Nam Cang motorbike loop worth it in Sapa?", a: "Yes, specifically for confident riders wanting to cover more countryside ground in a day than trekking alone allows." },
        ],
      };

    case "is-walking-food-tour-worth-it-sapa":
      return {
        title: "Is the Walking Food Tour with a Local Guide Worth It in Sapa?",
        description: "An honest look at the walking food tour with a local guide in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This walking tour samples food at multiple stops around town rather than teaching you to cook one dish, worth it specifically for travelers who want to taste a wider range of local specialties without committing to a hands-on cooking class.",
            tourCard: { slug: "walking-food-tour-with-local-guide-in-sapa", title: "Walking Food Tour with Local Guide in Sapa", description: "A guided walking food tour with multiple tasting stops in Sapa.", price: "From $39", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pace yourself across the stops — the tastings add up across several locations rather than being a single large meal.",
          },
        ],
        faqs: [
          { q: "Is the walking food tour worth it in Sapa?", a: "Yes, for travelers wanting to taste a wider range of local specialties, without committing to a hands-on cooking class." },
        ],
      };

    case "is-spring-rolls-cooking-class-worth-it-sapa":
      return {
        title: "Is the Vietnamese Spring Rolls Cooking Class Worth It in Sapa?",
        description: "An honest look at the Vietnamese spring rolls cooking class in Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This class focuses specifically on spring rolls rather than pho or a broader multi-dish menu, worth it for travelers wanting to learn one specific, repeatable technique they can recreate easily at home.",
            tourCard: { slug: "vietnamese-spring-rolls-cooking-class-in-sapa", title: "Vietnamese Spring Rolls Cooking Class in Sapa", description: "A hands-on Vietnamese spring rolls cooking class in Sapa.", price: "From $39", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/wrap-and-roll-kids-cooking-workshop-in-sa-pa-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pay close attention to the rolling technique — it's the one skill from this class that's genuinely easy to repeat at home.",
          },
        ],
        faqs: [
          { q: "Is the spring rolls cooking class worth it in Sapa?", a: "Yes, specifically for travelers wanting one simple, repeatable technique to recreate at home, rather than a broader multi-dish menu." },
        ],
      };

    case "is-golf-experience-worth-it-sapa":
      return {
        title: "Is the 18-Hole Golf Experience Worth It in Sapa?",
        description: "An honest look at the private transfer and 18-hole golf experience in Sapa, a genuinely unexpected highland golf course.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-transfer-and-18-hole-golf-experience-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Playing a full 18 holes against Sapa's genuinely dramatic mountain backdrop is a real novelty for golfers, distinct from the usual trekking and village tours, worth it specifically for golf enthusiasts who want to combine the sport with highland scenery.",
            tourCard: { slug: "private-transfer-and-18-hole-golf-experience-in-sapa", title: "Private Transfer and 18-Hole Golf Experience in Sapa", description: "A private transfer and 18-hole golf experience in Sapa.", price: "From $259", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/private-transfer-and-18-hole-golf-experience-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring your own clubs if you have a preferred set, and check altitude effects on your usual club distances.",
          },
        ],
        faqs: [
          { q: "Is the 18-hole golf experience worth it in Sapa?", a: "Yes, specifically for golf enthusiasts wanting a genuinely unique mountain-backdrop round, distinct from Sapa's usual trekking circuit." },
        ],
      };

    case "is-lai-chau-motor-tour-worth-it-sapa":
      return {
        title: "Is the Lai Chau 2-Day Motor Tour Worth It from Sapa Region?",
        description: "An honest look at the Lai Chau 2-day, 3-night motor tour, a less-visited northern Vietnam province.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lai-chau-2-day-3-night-motor-tour-from-hanoi/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Lai Chau genuinely sees far fewer tourists than Sapa itself, giving real access to ethnic minority villages and mountain scenery without the crowds, worth it for travelers who've already covered Sapa and want somewhere more remote.",
            tourCard: { slug: "lai-chau-2-day-3-night-motor-tour-from-hanoi", title: "Lai Chau 2-Day 3-Night Motor Tour — From Hanoi", description: "A 2-day, 3-night motor tour of Lai Chau province.", price: "From $270", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/lai-chau-2-day-3-night-motor-tour-from-hanoi/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect genuinely basic infrastructure compared to Sapa's more developed tourist facilities — pack accordingly.",
          },
        ],
        faqs: [
          { q: "Is the Lai Chau motor tour worth it?", a: "Yes, for travelers who've already seen Sapa and want genuinely less-crowded access to remote mountain villages." },
        ],
      };

    case "is-bac-ha-ban-phung-motorbike-worth-it-sapa":
      return {
        title: "Is the Bac Ha and Ban Phung Motorbike Tour Worth It from Sapa?",
        description: "An honest look at the 3-day Bac Ha and Ban Phung motorbike tour, covering lesser-known market towns outside Sapa.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bac-ha-and-ban-phung-motorbike-tour-from-sapa-3-days/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bac Ha's famous Sunday market and Ban Phung's village life give a genuinely different side of the northern highlands than Sapa's own well-trodden circuit, worth it for travelers wanting real motorbike adventure through less touristed terrain.",
            tourCard: { slug: "bac-ha-and-ban-phung-motorbike-tour-from-sapa-3-days", title: "Bac Ha and Ban Phung Motorbike Tour from Sapa: 3 Days", description: "A 3-day motorbike tour to Bac Ha and Ban Phung from Sapa.", price: "From $259", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/bac-ha-and-ban-phung-motorbike-tour-from-sapa-3-days/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Time your trip around Bac Ha's Sunday market specifically — it's genuinely the highlight and only happens once a week.",
          },
        ],
        faqs: [
          { q: "Is the Bac Ha and Ban Phung motorbike tour worth it from Sapa?", a: "Yes, for travelers wanting genuine motorbike adventure through less-touristed terrain, timed around Bac Ha's famous Sunday market." },
        ],
      };

    case "is-mu-cang-chai-loop-motorbike-worth-it-sapa":
      return {
        title: "Is the Mu Cang Chai Loop Motorbike Tour Worth It from Sapa?",
        description: "An honest look at the 2-day Mu Cang Chai Loop motorbike tour, known for its terraced rice fields.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200961/asiabylocals/tours/motorbike-tour-to-mu-cang-chai-loop-from-sapa-2-days/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Mu Cang Chai's terraced rice fields are genuinely among the most photographed landscapes in northern Vietnam, especially during harvest season, and riding the loop by motorbike gives real freedom to stop at viewpoints Sapa's standard tours skip.",
            tourCard: { slug: "motorbike-tour-to-mu-cang-chai-loop-from-sapa-2-days", title: "Motorbike Tour to Mu Cang Chai Loop from Sapa: 2 Days", description: "A 2-day motorbike tour of the Mu Cang Chai Loop from Sapa.", price: "From $220", duration: "2 days", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200961/asiabylocals/tours/motorbike-tour-to-mu-cang-chai-loop-from-sapa-2-days/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Time your trip for harvest season (September-October) when the terraced fields turn genuinely golden and most photogenic.",
          },
        ],
        faqs: [
          { q: "Is the Mu Cang Chai Loop motorbike tour worth it from Sapa?", a: "Yes, especially during harvest season, for genuinely some of northern Vietnam's most photographed terraced rice field scenery." },
        ],
      };

    case "is-lonely-tree-secret-cave-worth-it-sapa":
      return {
        title: "Is the Lonely Tree and Secret Cave Tour Worth It in Sapa?",
        description: "An honest look at the exclusive Lonely Tree and secret cave tour by car in Sapa, a lesser-known scenic and cave combination.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/exclusive-sapa-lonely-tree-and-secret-cave-by-car-by-local-operator/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing the genuinely photogenic Lonely Tree viewpoint with a lesser-known secret cave gives a quieter, less crowded alternative to Sapa's famous Fansipan and Cat Cat Village circuit, worth it for travelers wanting hidden spots over the main attractions.",
            tourCard: { slug: "exclusive-sapa-lonely-tree-and-secret-cave-by-car-by-local-operator", title: "Exclusive Sapa: Lonely Tree and Secret Cave by Car", description: "A tour of the Lonely Tree viewpoint and a secret cave in Sapa.", price: "From $259", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/exclusive-sapa-lonely-tree-and-secret-cave-by-car-by-local-operator/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a flashlight if you have one — genuine secret caves often have limited built-in lighting compared to developed cave attractions.",
          },
        ],
        faqs: [
          { q: "Is the Lonely Tree and secret cave tour worth it in Sapa?", a: "Yes, for travelers wanting genuinely quieter, less-crowded spots than Sapa's famous Fansipan and Cat Cat Village circuit." },
        ],
      };

    case "is-red-dao-herbal-bath-worth-it-sapa":
      return {
        title: "Is the Sapa Mountain Views and Red Dao Herbal Bath Worth It?",
        description: "An honest look at Sapa's mountain viewpoint experience combined with a traditional Red Dao herbal bath at a local home.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuine rest after trekking combined with authentic local culture — this pairs mountain viewpoints with a traditional Red Dao herbal bath at an actual local home, a real wellness tradition specific to the region's ethnic minority groups.",
            tourCard: { slug: "mountain-views-and-red-dao-herbal-bath-at-a-local-home-in-sapa", title: "Mountain Views and Red Dao Herbal Bath at a Local Home in Sapa", description: "A mountain viewpoint experience combined with a traditional Red Dao herbal bath at a local home in Sapa.", price: "From $220", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "The herbal bath works especially well after a day of trekking, when your legs will genuinely appreciate the soak.",
          },
        ],
        faqs: [
          { q: "Is the Red Dao herbal bath worth it in Sapa?", a: "Yes, for travelers wanting a genuine local wellness tradition and rest, especially after a day of trekking." },
        ],
      };

    case "is-hmong-beewax-drawing-herbal-bath-worth-it-sapa":
      return {
        title: "Is the Sapa Hmong Bee-Wax Drawing and Ta Phin Herbal Bath Experience Worth It?",
        description: "An honest look at Sapa's hands-on Hmong bee-wax drawing workshop paired with a Ta Phin herbal bath.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuine hands-on craft lesson alongside relaxation — this teaches traditional Hmong bee-wax batik drawing techniques, then finishes with a Ta Phin herbal bath, combining culture and wellness in one half-day.",
            tourCard: { slug: "hmong-bee-wax-drawing-and-ta-phin-herbal-bath-experience-in-sapa", title: "Hmong Bee-Wax Drawing and Ta Phin Herbal Bath Experience in Sapa", description: "A Hmong bee-wax drawing workshop combined with a Ta Phin herbal bath in Sapa.", price: "From $156", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Keep your finished bee-wax piece as a distinctive, handmade souvenir rather than a typical shop-bought item.",
          },
        ],
        faqs: [
          { q: "Is the Hmong bee-wax drawing and herbal bath experience worth it in Sapa?", a: "Yes, for travelers wanting a genuine hands-on traditional craft lesson combined with relaxation in one half-day." },
        ],
      };

    case "is-senior-car-tour-worth-it-sapa":
      return {
        title: "Is the Sapa Private Car Tour for Seniors Worth It?",
        description: "An honest look at Sapa's private car tour designed specifically for senior travelers, covering Cat Cat, Moana, and Lao Chai.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for older travelers who want to see Sapa's highlights without the demanding trekking most tours require — this private car tour covers Cat Cat, Moana, and Lao Chai at a gentler pace suited to limited mobility.",
            tourCard: { slug: "private-sapa-car-tour-for-seniors-cat-cat-moana-and-lao-chai-sapa", title: "Private Sapa Car Tour for Seniors: Cat Cat, Moana and Lao Chai (Sapa)", description: "A private car tour of Sapa designed for senior travelers, covering Cat Cat, Moana, and Lao Chai.", price: "From $129", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Mention any specific mobility needs when booking so the driver can plan stops and walking distances accordingly.",
          },
        ],
        faqs: [
          { q: "Is the private car tour for seniors worth it in Sapa?", a: "Yes, for older travelers wanting to see Sapa's highlights at a gentler pace without demanding treks." },
        ],
      };

    case "is-open-air-jeep-off-beaten-path-worth-it-sapa":
      return {
        title: "Is the Sapa Open Air Jeep Off the Beaten Path Tour Worth It?",
        description: "An honest look at Sapa's open-air jeep tour venturing off the beaten path and backroads.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuinely remote backroads rather than the main tourist viewpoints — this open-air jeep tour gets you onto less-traveled routes, with the open design giving unobstructed views the whole way.",
            tourCard: { slug: "sapa-open-air-jeep-full-days-tour-get-off-the-beate-path-by-local-operator", title: "Sapa open Air Jeep Full Days Tour Get Off The Beate Path by Local Operator", description: "A full-day open-air jeep tour exploring Sapa's backroads off the beaten path.", price: "From $329", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Dress warmly and bring sun protection — an open-air jeep means direct exposure to the elements throughout the ride.",
          },
        ],
        faqs: [
          { q: "Is the open-air jeep off-the-beaten-path tour worth it in Sapa?", a: "Yes, for travelers wanting genuinely remote backroads and unobstructed views beyond Sapa's main viewpoints." },
        ],
      };

    case "is-black-hmong-transformation-photoshoot-worth-it-sapa":
      return {
        title: "Is the Black Hmong Cultural Transformation and Photoshoot Tour Worth It?",
        description: "An honest look at Sapa's experience dressing in traditional Black Hmong attire for a cultural photoshoot.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want genuinely distinctive photos and a closer look at local ethnic dress — this dresses you in traditional Black Hmong clothing for a dedicated photoshoot against Sapa's terraced landscape, going beyond a quick souvenir photo op.",
            tourCard: { slug: "black-hmong-cultural-transformation-and-photoshoot-tour-in-sapa", title: "Black Hmong Cultural Transformation and Photoshoot Tour in Sapa", description: "An experience dressing in traditional Black Hmong attire for a cultural photoshoot in Sapa.", price: "From $129", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Approach the experience with genuine respect and curiosity about Black Hmong culture, not just the photo outcome.",
          },
        ],
        faqs: [
          { q: "Is the Black Hmong transformation and photoshoot tour worth it in Sapa?", a: "Yes, for travelers wanting genuinely distinctive photos and closer exposure to local ethnic dress traditions." },
        ],
      };

    case "is-tramton-sinchai-jungle-trek-worth-it-sapa":
      return {
        title: "Is the Jungle Trek from Tram Ton to Sin Chai Village Worth It in Sapa?",
        description: "An honest look at the jungle trek route from Tram Ton Pass to Sin Chai village near Sapa.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for hikers wanting genuine jungle terrain beyond the standard rice-terrace village walks — this route starts from the high-altitude Tram Ton Pass and descends through real forest to Sin Chai village, a more varied trek than Sapa's usual valley trails.",
            tourCard: { slug: "jungle-trek-from-tram-ton-to-sin-chai-village-in-sapa", title: "Jungle Trek from Tram Ton to Sin Chai village in Sapa", description: "A jungle trek route from Tram Ton Pass to Sin Chai village near Sapa.", price: "From $143", duration: "Full day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Wear proper hiking boots with good grip — the jungle terrain and elevation change make this more demanding than a casual village walk.",
          },
        ],
        faqs: [
          { q: "Is the Tram Ton to Sin Chai jungle trek worth it in Sapa?", a: "Yes, for hikers wanting genuine jungle and elevation-change terrain, beyond Sapa's usual rice-terrace valley walks." },
        ],
      };

    case "is-hagiang-bangioc-private-car-worth-it-sapa":
      return {
        title: "Is the Sapa, Ha Giang and Ban Gioc Waterfall Private Car Tour Worth It?",
        description: "An honest look at the private car tour covering Sapa, Ha Giang, and Ban Gioc Waterfall.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to cover northern Vietnam's major mountain and waterfall highlights in one private trip — this connects Sapa with Ha Giang's dramatic mountain roads and Ban Gioc, one of the country's most impressive waterfalls, rather than treating them as separate trips.",
            tourCard: { slug: "sapa-ha-giang-and-ban-gioc-waterfall-private-car", title: "Sapa, Ha Giang and Ban Gioc Waterfall Private Car", description: "A private car tour covering Sapa, Ha Giang, and Ban Gioc Waterfall.", price: "From $162", duration: "Multi-day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This covers genuinely long distances across northern Vietnam's mountain roads, so confirm the itinerary gives real time at each stop rather than rushing between them.",
          },
        ],
        faqs: [
          { q: "Is the Sapa, Ha Giang and Ban Gioc Waterfall private car tour worth it?", a: "Yes, for travelers wanting northern Vietnam's major mountain and waterfall highlights connected in one trip rather than separate bookings." },
        ],
      };

    case "is-rainbow-slide-alpine-coaster-paragliding-worth-it-sapa":
      return {
        title: "Is the Rainbow Slide, Alpine Coaster, and Paragliding Tour Worth It in Sapa?",
        description: "An honest look at the half-day tour combining the rainbow slide, alpine coaster, and paragliding at Cat Cat Village in Sapa.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201204/asiabylocals/tours/rainbow-slide-alpine-coaster-and-paragliding-tour-in-sapa/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, for travelers wanting adrenaline over culture for half a day — stacking the rainbow slide, alpine coaster, and a paragliding flight at Cat Cat Village packs three distinct thrill activities into one booking rather than one standalone ride.",
            tourCard: { slug: "rainbow-slide-alpine-coaster-and-paragliding-tour-in-sapa", title: "Rainbow Slide, Alpine Coaster, and Paragliding Tour in Sapa", description: "A half-day tour combining the rainbow slide, alpine coaster, and paragliding at Cat Cat Village in Sapa.", price: "From $325", duration: "4 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201204/asiabylocals/tours/rainbow-slide-alpine-coaster-and-paragliding-tour-in-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Paragliding depends on weather conditions, so build in a flexible schedule in case that portion needs to be rescheduled.",
          },
        ],
        faqs: [
          { q: "Is the rainbow slide, alpine coaster, and paragliding tour worth it in Sapa?", a: "Yes, for travelers wanting three distinct adrenaline activities packed into one half-day booking." },
        ],
      };

    case "is-sapa-in-style-luxury-limousine-tour-worth-it-sapa":
      return {
        title: "Is the Sapa in Style Private Luxury Limousine Tour Worth It?",
        description: "An honest look at the full-day private luxury limousine tour of Sapa, visiting Cat Cat Village, Moana Sapa, and the Alpine Coaster.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201187/asiabylocals/tours/sapa-in-style-private-luxury-limousine-tour-sapa/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if comfort matters as much as sightseeing — touring Cat Cat Village, Moana Sapa, and the Alpine Coaster in a private luxury limousine removes the hassle of shared transport on Sapa's winding mountain roads.",
            tourCard: { slug: "sapa-in-style-private-luxury-limousine-tour-sapa", title: "Sapa in Style: Private Luxury Limousine Tour", description: "A full-day private luxury limousine tour of Sapa, visiting Cat Cat Village, Moana Sapa, and the Alpine Coaster.", price: "From $280", duration: "8 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789201187/asiabylocals/tours/sapa-in-style-private-luxury-limousine-tour-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This suits travelers prioritizing comfort on Sapa's winding mountain roads over budget, since private limousine transport costs more than shared minivans.",
          },
        ],
        faqs: [
          { q: "Is the Sapa in Style luxury limousine tour worth it?", a: "Yes, for travelers wanting comfortable private transport through Sapa's main sights on winding mountain roads." },
        ],
      };

    case "is-bun-cha-cooking-class-worth-it-sapa":
      return {
        title: "Is the Bun Cha Cooking Class Worth It in Sapa?",
        description: "An honest look at this focused Bun Cha cooking class, learning Vietnam's grilled pork and noodle dish under a local chef's guidance.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200908/asiabylocals/tours/bun-cha-cooking-class-in-sapa/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning the specific grilling and dipping-sauce technique behind Bun Cha gives genuine, transferable cooking skill rather than a broad sampler of dishes, worth it for travelers who want to properly master one classic Vietnamese dish they can recreate back home.",
            tourCard: { slug: "bun-cha-cooking-class-in-sapa", title: "Bun Cha Cooking Class in Sapa", description: "A focused cooking class learning to make Bun Cha with a local chef in Sapa.", price: "From $65", duration: "2 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789200908/asiabylocals/tours/bun-cha-cooking-class-in-sapa/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Pay close attention to the dipping sauce ratios, that's the part most home cooks get wrong when trying to recreate Bun Cha later." },
        ],
        faqs: [
          { q: "Is the Bun Cha cooking class worth it in Sapa?", a: "Yes, for travelers who want to properly master one classic Vietnamese dish rather than sample several dishes broadly." }
        ],
      };

    case "is-heaven-gate-hot-springs-motorbike-worth-it-sapa":
      return {
        title: "Is the Motorbike Tour to Heaven Gate and Hot Springs Worth It in Sapa?",
        description: "An honest look at this motorbike tour pairing the Heaven Gate viewpoint on O Quy Ho Pass with a soak in natural hot springs.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/motorbike-tour-to-heaven-gate-and-hot-springs-in-sapa/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing the dramatic mountain-pass views at Heaven Gate with a relaxing hot springs soak gives real contrast between adrenaline and recovery in one day, worth it for travelers who want both the scenic ride and a way to unwind afterward rather than ending the day still keyed up.",
            tourCard: { slug: "motorbike-tour-to-heaven-gate-and-hot-springs-in-sapa", title: "Motorbike Tour to Heaven Gate and Hot Springs in Sapa", description: "A full-day motorbike tour to Heaven Gate on O Quy Ho Pass and natural hot springs.", price: "From $69", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/motorbike-tour-to-heaven-gate-and-hot-springs-in-sapa/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring swimwear and a towel, the hot springs stop is easy to forget to pack for when focused on the motorbike leg." },
        ],
        faqs: [
          { q: "Is the motorbike tour to Heaven Gate and hot springs worth it in Sapa?", a: "Yes, for travelers who want both a scenic mountain-pass ride and a relaxing way to unwind afterward." }
        ],
      };

    case "is-sunday-bac-ha-market-worth-it-sapa":
      return {
        title: "Is the Sunday Bac Ha Market Group Tour Worth It from Sapa?",
        description: "An honest look at this trip to Bac Ha's weekly Sunday market, a genuinely local trading event distinct from Sapa's more touristed villages.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sunday-bac-ha-market-group-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bac Ha's Sunday market is a genuine weekly trading event for local ethnic minority communities, not a show staged for tourists, worth it for travelers specifically visiting on a Sunday who want an authentic market scene rather than another curated village stop.",
            tourCard: { slug: "sunday-bac-ha-market-group-tour", title: "Sunday Bac Ha Market Group Tour", description: "A full-day group tour to Bac Ha's weekly Sunday market from Sapa.", price: "From $52", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sunday-bac-ha-market-group-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This only runs on Sundays when the market is actually on, so plan your Sapa itinerary around that specific day if you want to go." },
        ],
        faqs: [
          { q: "Is the Sunday Bac Ha Market group tour worth it from Sapa?", a: "Yes, for travelers in Sapa on a Sunday who want a genuinely local market scene rather than another curated village visit." }
        ],
      };

    default:
      return null;
  }
}
