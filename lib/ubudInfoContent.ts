// Ubud authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getUbudInfoContent() -> getCityInfoContent().
//
// Prices are given as ranges in rupiah with a rough dollar figure, because
// entry fees here change every year or two and a precise number dates the
// page. Tour cards are added once the Bali import has landed and the slugs
// exist; a card pointing at a slug that 404s is worse than no card.
import type { CityInfoData } from './cityInfoContent';

const IMG = '/bali-hero.webp';

export function getUbudInfoContent(slug: string): CityInfoData | null {
  switch (slug) {

    case "mount-batur-sunrise-guide":
      return {
        title: "Mount Batur Sunrise Trek from Ubud: Start Time, the Cold, and Whether to Hike or Jeep",
        seoTitle: "Mount Batur Sunrise Trek Guide 2026",
        description: "What a 2am pickup actually looks like, how hard the climb is, why the summit is cold in the tropics, and the jeep option for anyone who does not want to walk.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-hike-jeep-tour-all-inclusive/img0/1600.webp",
        fastFacts: [
          { icon: "mountain", label: "Height", value: "1,717 m; the trail climbs about 700 m" },
          { icon: "clock", label: "Pickup from Ubud", value: "Around 2:00 to 2:30am" },
          { icon: "footprints", label: "Walking time", value: "About 2 hours up, 1.5 down" },
          { icon: "thermometer", label: "Summit temperature", value: "Often 8 to 12°C before sunrise" },
          { icon: "shield", label: "Guides", value: "Local rule: guided only, through the village association" },
        ],
        sections: [
          {
            title: "Mount Batur Sunrise Trek from Ubud: Start Time, the Cold, and Whether to Hike or Jeep",
            icon: "mountain",
            content: "Batur is an active volcano inside a much older caldera, and the sunrise trek up it is the most booked thing in the Ubud area. It works because the summit faces east across Lake Batur to Mount Agung, and on a clear morning the sun comes up behind Agung's cone with Lombok's Rinjani showing further out.\n\nThe day starts at about two in the morning. Ubud to the trailhead at Toya Bungkah is roughly an hour and a quarter, the walk begins around 3:30 or 4:00 by torchlight, and you want to be on top by about 5:30 for a sunrise that lands between 6:00 and 6:30 depending on the month.\n\nThe climb itself is not technical. It is a steady uphill on volcanic sand and loose rock, and the final stretch to the rim is steep enough that most people use their hands in places. Reasonably fit adults do it without trouble; the ones who struggle are those who did not sleep and those who came in sandals.",
            tourCard: {
              slug: "mount-batur-sunrise-hike-jeep-tour-all-inclusive",
              title: "Mount Batur Sunrise Hike/Jeep Tour All Inclusive",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 44.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-hike-jeep-tour-all-inclusive/img0/1600.webp",
            },
          },
          {
            title: "Why you need a guide, and what that buys",
            icon: "shield",
            content: "Trekking on Batur is organised by the local village association, and in practice you cannot walk up alone: the trailhead is staffed and independent hikers are turned back or made to hire a guide on the spot. Every tour, ours included, works through this system.\n\nWhat you get for it is a guide who knows the route in the dark, carries a torch for you if yours dies, sets a pace that gets you up in time, and cooks eggs in the steam vents near the top, which is a small thing that everyone remembers.\n\nThe trek fee is bundled into the tour price. If someone quotes you a price that seems to exclude it, ask, because a surprise fee at 4am in the dark is not a negotiation you want to have.",
            tourCard: {
              slug: "sunrise-mount-batur-guided-hike-with-breakfast",
              title: "Sunrise Mount Batur Guided Hike with Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 35.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sunrise-mount-batur-guided-hike-with-breakfast/img0/1600.webp",
            },
          },
          {
            title: "The cold, and what to bring",
            icon: "thermometer",
            content: "This is the part people get wrong. Ubud at midnight is warm. The summit of Batur before sunrise is regularly 8 to 12°C with wind, and you will stand still in it for forty minutes waiting for the light. Nearly everyone who is miserable up there is miserable because they dressed for Bali.\n\nBring a proper warm layer and a windproof one, long trousers, closed shoes with grip, and a headtorch rather than a phone torch. Guides carry spare jackets, but not enough for a full group.\n\nAfter sunrise the temperature climbs quickly and the walk down is in full sun by 7:30, so the layers come off again. A litre of water is the right amount; there is nowhere to refill.",
            tourCard: {
              slug: "mount-batur-sunrise-guided-hike-and-natural-hot-spring",
              title: "Mount Batur Sunrise Guided Hike and Natural Hot Spring",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 47.00",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-guided-hike-and-natural-hot-spring/img0/1600.webp",
            },
          },
          {
            title: "The jeep alternative",
            icon: "car",
            content: "Four-wheel-drive jeeps now run to a viewpoint on the flank of the volcano for the same sunrise, and this is the honest answer for anyone with knees, small children, or no interest in a two-hour climb in the dark. The view is lower than the summit but faces the same way and the black lava field is more dramatic from the jeep track than from the rim.\n\nPickup is later, usually around 3:00 to 3:30am, and the whole outing is shorter.\n\nBoth versions typically finish at the hot springs on the lake shore, which is where the morning becomes worth it for the people who did not enjoy the cold.",
            tourCard: {
              slug: "mount-batur-sunrise-trek-with-guide-and-breakfast",
              title: "Mount Batur Sunrise Trek With Guide and Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 35.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-trek-with-guide-and-breakfast/img0/1600.webp",
            },
          },
          {
            title: "Season and cloud",
            icon: "cloud",
            content: "The dry months from April to October give the highest chance of a clear sunrise. In the wet season, November to March, the summit is often inside cloud at dawn and the view is a white wall. Tours run anyway; the operator cannot control the weather and does not refund for it.\n\nIf you have flexible dates in the wet season, book the trek for the first clear-looking morning rather than a fixed day, and keep the jeep option as a fallback.",
            tourCard: {
              slug: "mount-batur-shared-jeep-sunrise-and-hot-spring-tour",
              title: "Mount Batur Shared Jeep Sunrise and Hot Spring Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27.00",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-shared-jeep-sunrise-and-hot-spring-tour/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How hard is the Mount Batur trek?", a: "It is a steady two-hour uphill on loose volcanic ground with a steep final section. Anyone of average fitness can do it; the people who find it hard are usually those who came without sleep or in the wrong shoes." },
          { q: "What time does a Mount Batur trek start from Ubud?", a: "Pickup is around 2:00 to 2:30am. The trailhead is about an hour and a quarter away and the walk begins around 3:30 to 4:00 so you reach the summit before a 6:00 to 6:30 sunrise." },
          { q: "Can I climb Mount Batur without a guide?", a: "In practice no. The trail is managed by the local village association and independent hikers are stopped at the trailhead. Every tour, including ours, works through that system and the fee is included." },
          { q: "How cold is the summit of Mount Batur?", a: "Regularly 8 to 12°C before sunrise, with wind. Bring a warm layer and a windproof one; dressing for Bali's lowland heat is the single most common mistake." },
          { q: "Is there an easier way to see the Batur sunrise?", a: "Yes. Jeep tours drive to a viewpoint on the volcano's flank for the same sunrise with no hiking. Pickup is later and the outing is shorter." },
        ],
      };

    case "tegallalang-rice-terrace-guide":
      return {
        title: "Tegallalang Rice Terraces: When to Go, the Swings, and Why Jatiluwih Might Be Better",
        seoTitle: "Tegallalang Rice Terraces Guide 2026",
        description: "The hour that makes Tegallalang worth it, how the swings and 'donation' stops work, and the larger, quieter terraces an hour further out.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tegalalang-rice-terrace-instagram-tour-and-jungle-swing-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "From central Ubud", value: "About 20 to 30 minutes north" },
          { icon: "clock", label: "Best hours", value: "Before 8:30am, or after 4pm" },
          { icon: "ticket", label: "Entry", value: "A small fee at the main viewpoint plus optional 'donation' gates on the walk" },
          { icon: "sun", label: "Greenest", value: "Roughly February to April and September to October, between plantings" },
          { icon: "camera", label: "Swings", value: "Privately run, priced separately, wait times on busy days" },
        ],
        sections: [
          {
            title: "Tegallalang Rice Terraces: When to Go, the Swings, and Why Jatiluwih Might Be Better",
            icon: "map",
            content: "Tegallalang is the terraced valley twenty minutes north of Ubud that appears on every Bali poster. The terraces are real, working paddies fed by the subak irrigation system, and the view from the road above them is genuinely beautiful in the right light.\n\nWhat the posters leave out is that the road above them is also lined, end to end, with cafes, swings, photo platforms and souvenir stalls, and that by mid-morning the viewpoint is shoulder to shoulder.\n\nThe terraces have not changed. The way to see them well has: go early, walk down into them, and treat the road as somewhere to leave rather than somewhere to stay.",
            tourCard: {
              slug: "tegalalang-rice-terrace-instagram-tour-and-jungle-swing-in-ubud",
              title: "Tegalalang Rice Terrace Instagram Tour and Jungle Swing in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tegalalang-rice-terrace-instagram-tour-and-jungle-swing-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "The hour that matters",
            icon: "clock",
            content: "Before about 8:30am the valley belongs to farmers and a handful of visitors. The light comes in low from the east, the paddies are wet from the night and mirror the sky, and it is cool enough to walk the paths down through the terraces and up the far side without misery.\n\nBy ten the tour coaches from the south of the island have arrived and the swings are running. By noon the light is flat and hard.\n\nLate afternoon, after four, is the second good window. Fewer people, warm light from the west, and the cafes are useful for once.",
            tourCard: {
              slug: "jatiluwih-rice-terraces-1-hour-electric-bike-tour",
              title: "Jatiluwih Rice Terraces 1-Hour Electric Bike Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.00",
              duration: "1 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/jatiluwih-rice-terraces-1-hour-electric-bike-tour/img0/1600.webp",
            },
          },
          {
            title: "Swings, gates and 'donations'",
            icon: "ticket",
            content: "There is a modest entry fee at the main viewpoint, collected in a booth. Expect it to be tens of thousands of rupiah, not hundreds; the exact figure changes.\n\nAs you walk the paths through the terraces you will meet informal gates where a farmer asks for a donation to cross their land. These are not scams exactly, but they are not official either. A few thousand rupiah at each is normal and expected; you are walking through someone's field.\n\nThe swings are separate businesses. Each has its own price, usually with a photo package, and on a busy day you will queue. If a swing photo is the point of the trip, come at opening time. If it is not, the terraces are better without one.",
            tourCard: {
              slug: "day-trip-to-rice-terraces-swings-waterfall-and-temples-in-ubud",
              title: "Day Trip to Rice Terraces, Swings, Waterfall and Temples in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 95.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/day-trip-to-rice-terraces-swings-waterfall-and-temples-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Jatiluwih: the bigger, quieter alternative",
            icon: "mountain",
            content: "Jatiluwih, about an hour and a half west of Ubud on the slopes of Mount Batukaru, is the terrace landscape that Tegallalang is a postcard of. It is many times larger, UNESCO-listed as part of Bali's subak system, and it has walking routes of one to three hours through the paddies with almost no one on them.\n\nThere is a proper entry fee, and it is worth every rupiah. It does mean a half day rather than an hour, so it suits a north-Ubud loop with a temple and a waterfall rather than a quick stop.\n\nIf you only have time for one, and you want to walk rather than photograph, go to Jatiluwih.",
            tourCard: {
              slug: "bali-pulina-tour-with-swing-and-tegalalang-rice-terrace",
              title: "Bali Pulina Tour with Swing and Tegalalang Rice Terrace",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 12.00",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/bali-pulina-tour-with-swing-and-tegalalang-rice-terrace/img0/1600.webp",
            },
          },
          {
            title: "When the terraces are green",
            icon: "sun",
            content: "Rice is planted and harvested on a rolling schedule, so at any moment some terraces are brilliant green, some are golden and ready to cut, and some are brown mud between crops. There is no month when the whole valley is uniformly green, whatever the photographs imply.\n\nThe best odds for lush terraces are a month or two after planting, which in Tegallalang tends to fall around February to April and again around September to October. Straight after harvest, expect stubble and water.",
            tourCard: {
              slug: "tirta-empul-kanto-lampo-waterfall-rice-terraces-and-swing-in-ubud",
              title: "Tirta Empul, Kanto Lampo Waterfall, Rice Terraces and Swing in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 92.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-kanto-lampo-waterfall-rice-terraces-and-swing-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What time should I visit Tegallalang?", a: "Before 8:30am or after 4pm. From about ten until three the viewpoint road is crowded and the light is flat." },
          { q: "How much does Tegallalang cost?", a: "A small entry fee at the main viewpoint, in the tens of thousands of rupiah, plus small informal donations at gates on the walking paths through the terraces. Swings are priced separately by their owners." },
          { q: "Is Jatiluwih better than Tegallalang?", a: "For walking and for scale, yes. Jatiluwih is far larger, UNESCO-listed and almost empty, but it is about an hour and a half from Ubud, so it is a half day rather than a quick stop." },
          { q: "When are the rice terraces green?", a: "A month or two after planting, which tends to be around February to April and September to October. Terraces are on a rolling cycle, so some sections are always brown or golden." },
        ],
      };

    case "ubud-monkey-forest-guide":
      return {
        title: "Ubud Monkey Forest: How to Visit Without Losing Your Sunglasses",
        seoTitle: "Ubud Monkey Forest Guide 2026",
        description: "What the sanctuary actually is, the rules that keep you out of trouble with the macaques, and the best hour to walk it.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sacred-monkey-forest-sanctuary-ticket-and-guided-tour-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "Where", value: "Padangtegal, at the south end of central Ubud" },
          { icon: "clock", label: "Hours", value: "Morning to late afternoon, daily" },
          { icon: "users", label: "Residents", value: "Over a thousand long-tailed macaques in several troops" },
          { icon: "landmark", label: "Temples", value: "Three, dating to the 14th century; the site is sacred ground" },
          { icon: "alert", label: "Rule one", value: "No food, no loose items, no eye contact with a monkey that is staring at you" },
        ],
        sections: [
          {
            title: "Ubud Monkey Forest: How to Visit Without Losing Your Sunglasses",
            icon: "users",
            content: "The Sacred Monkey Forest Sanctuary is a patch of old forest at the bottom of Monkey Forest Road, owned and run by the village of Padangtegal, with three Hindu temples inside it and something over a thousand long-tailed macaques who have never known a day without tourists.\n\nIt is genuinely worth an hour. The forest is tall and cool, the paths are paved and shaded, the temple of the dead at the far end is atmospheric, and watching a troop of macaques go about its politics at close range is better than any zoo.\n\nIt is also where more visitors lose a pair of sunglasses, a water bottle or a phone than anywhere else in Bali, and every one of those losses was avoidable.",
            tourCard: {
              slug: "sacred-monkey-forest-sanctuary-ticket-and-guided-tour-in-ubud",
              title: "Sacred Monkey Forest Sanctuary Ticket and Guided Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 23.00",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sacred-monkey-forest-sanctuary-ticket-and-guided-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "The rules, and why they exist",
            icon: "alert",
            content: "Do not bring food in. Not in your bag, not in your pocket. The monkeys know what a rustling packet sounds like and they will go into a bag to get it.\n\nDo not carry anything loose: sunglasses on your head, a hat, a water bottle in a side pocket, a phone held out for a photo at arm's length. Put things away and zip the bag.\n\nDo not touch, feed or stare down a monkey. A macaque that stares at you with its mouth slightly open is threatening you; look away and walk on. Do not run, scream or grab at one that has taken something; the staff have bananas and will trade for it.\n\nMost of all, do not put a child on your shoulders with a monkey nearby. The monkey sees a platform.",
            tourCard: {
              slug: "zip-line-sacred-temple-and-monkey-forest-tour-in-ubud",
              title: "Zip-Line, Sacred Temple, and Monkey Forest Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 72.50",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/zip-line-sacred-temple-and-monkey-forest-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "When to go",
            icon: "clock",
            content: "Opening time is the best hour. The troops are active and feeding, the light through the canopy is good, and the paths are empty. Mid-morning to mid-afternoon is busy and the monkeys are lethargic in the heat; late afternoon picks up again.\n\nAllow about an hour to walk the loop and see the three temples. Longer if you like watching primates, which most people find they do once they are in front of them.",
            tourCard: {
              slug: "bali-adventure-atv-ride-and-sacred-monkey-forest-experience-ubud",
              title: "Bali Adventure: ATV Ride and Sacred Monkey Forest Experience (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 126.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/bali-adventure-atv-ride-and-sacred-monkey-forest-experience-ubud/img0/1600.webp",
            },
          },
          {
            title: "The temples",
            icon: "landmark",
            content: "The forest is a temple complex before it is a monkey attraction. Pura Dalem Agung Padangtegal, the temple of the dead, is the main one and the most striking, with Rangda figures guarding it. There is a bathing temple by the stream and a cremation temple.\n\nThey are working temples and locals come to pray. Sarongs are available if you want to enter the inner courtyards, though most visitors see them from the paths. Dress with the shoulders and knees covered as a courtesy, as you would at any temple on the island.",
            tourCard: {
              slug: "bali-s-hidden-gems-temples-waterfalls-and-monkey-trails-ubud",
              title: "Bali\u2019s Hidden Gems: Temples, Waterfalls and Monkey Trails (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 141.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/bali-s-hidden-gems-temples-waterfalls-and-monkey-trails-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is the Ubud Monkey Forest safe?", a: "Yes if you follow the rules: no food, nothing loose, no touching or staring. Bites happen almost only when someone feeds a monkey or grabs at one that has taken something." },
          { q: "How long do you need at the Monkey Forest?", a: "About an hour for the loop and the three temples. Opening time is the best hour for both the light and the monkeys' activity." },
          { q: "Can you bring a bag into the Monkey Forest?", a: "Yes, but zipped and with nothing dangling. No food inside it at all. Sunglasses go in the bag, not on your head." },
          { q: "Do you need a sarong for the Monkey Forest?", a: "Not for the paths. Sarongs are available if you want to enter the temple courtyards. Covering shoulders and knees is the polite default." },
        ],
      };

    case "ubud-waterfalls-guide":
      return {
        title: "Waterfalls Around Ubud: Which Ones, In What Order, and the Cave That Only Works Before 11",
        seoTitle: "Ubud Waterfalls Guide 2026",
        description: "Tegenungan, Tibumana, Kanto Lampo, Tukad Cepung and Sekumpul compared honestly, with the timing that makes each one worth the drive.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tibumana-tukad-cepung-kanto-lampo-and-tegenungan-tour-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "Closest", value: "Tegenungan, about 30 minutes; the busiest by far" },
          { icon: "camera", label: "Best light", value: "Tukad Cepung's cave beams, roughly 9 to 11am" },
          { icon: "mountain", label: "Biggest", value: "Sekumpul, 2 hours north, a real hike" },
          { icon: "ticket", label: "Entry", value: "Each has its own fee, tens of thousands of rupiah; sarong sometimes required" },
          { icon: "umbrella", label: "Wet season", value: "Fuller falls, browner water, slippery steps" },
        ],
        sections: [
          {
            title: "Waterfalls Around Ubud: Which Ones, In What Order, and the Cave That Only Works Before 11",
            icon: "map",
            content: "Ubud sits on a plateau cut by river gorges, so there are waterfalls in every direction and a whole industry of tours that string three or four of them together. They are not interchangeable. Some are ten minutes from the car, some are a hard hike; some are at their best in a specific hour and disappointing outside it.\n\nThis is a comparison of the ones people actually ask about, ordered by how a day is best built around them.",
            tourCard: {
              slug: "tibumana-tukad-cepung-kanto-lampo-and-tegenungan-tour-in-ubud",
              title: "Tibumana, Tukad Cepung, Kanto Lampo, and Tegenungan Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 68.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tibumana-tukad-cepung-kanto-lampo-and-tegenungan-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Tegenungan: closest, busiest, and fine",
            icon: "map",
            content: "Tegenungan is about half an hour south of Ubud, a wide, powerful single drop into a pool you can swim in, reached by a paved staircase past cafes and a swing. Because it is the nearest, it is on every itinerary and by ten in the morning it is heaving.\n\nIt is a perfectly good waterfall. It is not a peaceful one. Go at opening time or make it the last stop of the day, and expect to share the pool.",
            tourCard: {
              slug: "besakih-temple-tukad-cepung-waterfall-penglipuran-in-ubud",
              title: "Besakih temple, Tukad Cepung waterfall, Penglipuran in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 46.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/besakih-temple-tukad-cepung-waterfall-penglipuran-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Tibumana and Kanto Lampo: the pair worth the morning",
            icon: "camera",
            content: "Tibumana, east of Ubud towards Bangli, is the pretty one: a single slender fall into a green pool inside a fern-lined bowl, a ten-minute walk from the car. Early it is close to perfect.\n\nKanto Lampo, nearby, is a cascade over stepped black rock that you wade into and climb; it is the one in the photos of people standing in the water with the fall behind them. There is usually a queue for that exact spot on a busy day and a local photographer who has the angle.\n\nThe two are close enough to do together in a morning and they suit different moods, so most tours pair them.",
            tourCard: {
              slug: "tirta-empul-kanto-lampo-waterfall-rice-terraces-and-swing-in-ubud",
              title: "Tirta Empul, Kanto Lampo Waterfall, Rice Terraces and Swing in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 92.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-kanto-lampo-waterfall-rice-terraces-and-swing-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Tukad Cepung: the cave, and the hour it works",
            icon: "sun",
            content: "Tukad Cepung is a waterfall inside a slot canyon, reached by wading up a shallow river through a narrow cave. When the sun is high enough to come down through the opening, beams of light cut through the mist and it looks like nothing else on the island.\n\nThat window is roughly nine to eleven in the morning and it depends on the sun being out. Before nine the light has not reached the canyon; after eleven it has passed over; on a cloudy day there are no beams at all. It is the most timing-sensitive stop in Bali, and a tour that puts it in the afternoon has not been there.",
            tourCard: {
              slug: "tirta-empul-kanto-lampo-waterfall-rice-terraces-and-swings-in-ubud",
              title: "Tirta Empul, Kanto Lampo Waterfall, Rice Terraces and Swings in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 95.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-kanto-lampo-waterfall-rice-terraces-and-swings-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Sekumpul: the big one, and a real hike",
            icon: "mountain",
            content: "Sekumpul is in the north, around two hours from Ubud, and it is a different scale: a set of tall falls pouring out of jungle cliffs into a gorge. Reaching the base is a proper walk, with several hundred steps down and back up and a river crossing, and local guides accompany you.\n\nIt is the best waterfall on the island and it costs a full day. Combine it with the northern temples or Munduk rather than trying to squeeze it into an Ubud loop, and do not attempt it in flip-flops.",
            tourCard: {
              slug: "mount-batur-sunrise-hike-and-tibumana-waterfall",
              title: "Mount Batur Sunrise Hike and Tibumana Waterfall",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 35.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-hike-and-tibumana-waterfall/img0/1600.webp",
            },
          },
          {
            title: "Wet season and safety",
            icon: "umbrella",
            content: "From November to March the falls are fuller and louder, which is good, and the water is browner and the steps are slick, which is not. After heavy rain some of the canyon falls, Tukad Cepung especially, are closed for flash-flood risk. A local operator will know that morning; a printed itinerary will not.\n\nWear shoes that can get wet and that grip. Every serious injury at these places is a slip on wet rock, not the water itself.",
            tourCard: {
              slug: "rice-terrace-waterfall-and-elephant-cave-in-ubud",
              title: "Rice Terrace, Waterfall, and Elephant Cave in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 75.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/rice-terrace-waterfall-and-elephant-cave-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Which waterfall near Ubud is best?", a: "For a quick stop, Tibumana. For the famous photo, Kanto Lampo. For light beams, Tukad Cepung between 9 and 11am. For sheer scale, Sekumpul, which is a two-hour drive and a real hike." },
          { q: "What time should I visit Tukad Cepung?", a: "Between about nine and eleven in the morning on a sunny day. That is the only window when sunlight reaches the canyon floor and creates the light beams." },
          { q: "Can you swim at Ubud's waterfalls?", a: "At most of them, yes. Tegenungan and Tibumana have swimmable pools. After heavy rain some canyon falls are closed for flash-flood risk." },
          { q: "How many waterfalls can you see in a day from Ubud?", a: "Three comfortably, four if they are close together. Tibumana, Kanto Lampo and Tukad Cepung form a natural morning loop east of Ubud." },
        ],
      };

    case "best-time-to-visit-ubud":
      return {
        title: "Best Time to Visit Ubud: Dry Season, Wet Season, and the One Day the Whole Island Stops",
        seoTitle: "Best Time to Visit Ubud 2026",
        description: "Month by month honestly, including Nyepi, the Balinese day of silence, when the airport closes and nobody may leave the house.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/temple-visit-with-palm-reader-and-fortune-telling-option-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "sun", label: "Dry season", value: "April to October" },
          { icon: "umbrella", label: "Wet season", value: "November to March; afternoon storms, not all-day rain" },
          { icon: "users", label: "Peak crowds", value: "July, August, and the Christmas fortnight" },
          { icon: "moon", label: "Nyepi", value: "One day in March: airport shut, streets empty, lights off" },
          { icon: "thermometer", label: "Ubud vs coast", value: "A few degrees cooler and noticeably wetter than the beaches" },
        ],
        sections: [
          {
            title: "Best Time to Visit Ubud: Dry Season, Wet Season, and the One Day the Whole Island Stops",
            icon: "sun",
            content: "Ubud is inland and a few hundred metres up, which makes it cooler than the coast and gives it more rain. The year splits into a dry season from roughly April to October and a wet season from November to March, and neither is a bad time to come. They are different.\n\nWhat matters more than the month is one specific day that generic guides routinely forget to mention, and it can wreck a short trip.",
            tourCard: {
              slug: "temple-visit-with-palm-reader-and-fortune-telling-option-in-ubud",
              title: "Temple Visit with Palm Reader and Fortune Telling Option in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 68.00",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/temple-visit-with-palm-reader-and-fortune-telling-option-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Nyepi: the day of silence",
            icon: "moon",
            content: "Nyepi is the Balinese New Year, and it falls on the day after the new moon in March, so the date moves every year. For twenty-four hours from six in the morning, the entire island observes silence. No one may leave their home or hotel. No lights, no traffic, no work, no noise. The airport closes to all flights. Streets are patrolled by village wardens, and tourists are confined to their hotel grounds along with everyone else.\n\nIt is a remarkable thing to be on the island for, and the night before, when giant ogoh-ogoh demon effigies are paraded and burned, is one of the best spectacles in Bali. But if your flight lands on Nyepi, it will not land. If you planned a Batur trek that morning, it is cancelled. Check the date before you book anything in March.",
            tourCard: {
              slug: "ujung-water-palace-candidasa-and-sidemen-village-tour",
              title: "Ujung Water Palace, Candidasa and Sidemen Village Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 68.00",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ujung-water-palace-candidasa-and-sidemen-village-tour/img0/1600.webp",
            },
          },
          {
            title: "Dry season, April to October",
            icon: "sun",
            content: "Reliable sun, lower humidity, and the best odds for a clear Batur sunrise and light beams at Tukad Cepung. May, June and September are the sweet spot: dry, but before or after the July and August peak when prices rise and the popular sites are crowded from mid-morning.\n\nAugust is also the month of the Galungan and Kuningan cycle in some years, when villages decorate with penjor bamboo poles and temple ceremonies are constant; the dates follow a 210-day calendar so they move.",
            tourCard: {
              slug: "exclusive-private-snorkeling-at-4-best-spots-in-ubud",
              title: "Exclusive Private Snorkeling at 4 Best Spots in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 122.50",
              duration: "3.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/exclusive-private-snorkeling-at-4-best-spots-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Wet season, November to March",
            icon: "umbrella",
            content: "Wet season in Ubud usually means a bright morning, cloud building through midday, and a heavy storm in the afternoon that clears by evening. Days of unbroken rain do happen, mostly in January and February, but they are not the norm.\n\nEverything is greener, the waterfalls are full, the terraces are at their most lush after planting, and outside the Christmas fortnight prices and crowds are at their lowest. Plan sunrise and outdoor things for the morning and keep afternoons flexible. Batur is a gamble on cloud.",
            tourCard: {
              slug: "sidemen-tour-waterfall-with-optional-koli-koli-bali-visit-ubud",
              title: "Sidemen Tour Waterfall with Optional Koli Koli Bali Visit (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 52.50",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sidemen-tour-waterfall-with-optional-koli-koli-bali-visit-ubud/img0/1600.webp",
            },
          },
          {
            title: "Ubud versus the beaches",
            icon: "thermometer",
            content: "If you are splitting time between Ubud and the south coast, note that Ubud is measurably wetter. A wet-season afternoon that is a passing shower in Uluwatu can be an hour of solid rain in Ubud. In the dry season the difference is small.\n\nTemperatures in Ubud sit a few degrees below the coast, which after a week of beach heat is a relief rather than a drawback.",
            tourCard: {
              slug: "sidemen-valley-open-top-jeep-tour-with-waterfall-visit",
              title: "Sidemen Valley Open-Top Jeep Tour with Waterfall Visit",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 92.00",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sidemen-valley-open-top-jeep-tour-with-waterfall-visit/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What is the best month to visit Ubud?", a: "May, June or September: dry, clear mornings for Batur and the waterfalls, and lighter crowds than July and August." },
          { q: "What is Nyepi and does it affect tourists?", a: "The Balinese day of silence, one day in March on a moving date. The airport closes, no one may leave their hotel, and lights and noise are forbidden for 24 hours. It affects everyone on the island, tourists included. Check the date before booking a March trip." },
          { q: "Is Ubud worth visiting in the rainy season?", a: "Yes. Rain usually comes as an afternoon storm, mornings are often bright, the landscape is at its greenest and prices are lower. Sunrise activities are a gamble on cloud." },
          { q: "Is Ubud cooler than the beach areas?", a: "By a few degrees, yes, because it is inland and higher. It is also wetter, especially in the wet season." },
        ],
      };

    case "ubud-temples-guide":
      return {
        title: "Temples Around Ubud: Tirta Empul's Purification Ritual, Goa Gajah, Gunung Kawi and How to Behave",
        seoTitle: "Ubud Temples Guide 2026",
        description: "What the water purification at Tirta Empul involves and who it is for, the two older sites nearby, and the sarong and ceremony etiquette that keeps you welcome.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "droplet", label: "Tirta Empul", value: "Holy spring; the purification is a real ritual, not a photo stop" },
          { icon: "landmark", label: "Goa Gajah", value: "The Elephant Cave, 11th century, close to Ubud" },
          { icon: "footprints", label: "Gunung Kawi", value: "Rock-cut shrines at the bottom of about 300 steps" },
          { icon: "shirt", label: "Dress", value: "Sarong and sash at every temple; provided at the gate" },
          { icon: "alert", label: "Menstruation", value: "Women who are menstruating are asked not to enter temples; this is observed" },
        ],
        sections: [
          {
            title: "Temples Around Ubud: Tirta Empul's Purification Ritual, Goa Gajah, Gunung Kawi and How to Behave",
            icon: "landmark",
            content: "The temples north-east of Ubud along the Pakerisan river are among the oldest on the island and they sit close enough together to see in a morning. They are also working places of worship where ceremonies happen around visitors, not for them, and the difference between a good visit and an awkward one is mostly about knowing the etiquette.",
            tourCard: {
              slug: "half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud",
              title: "Half-Day Tirta Empul Purification and Gunung Kawi Temple in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 69.50",
              duration: "6.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Tirta Empul and the purification",
            icon: "droplet",
            content: "Tirta Empul is built around a spring that Balinese Hindus have considered holy for a thousand years. The central courtyard has two long pools fed by a row of carved spouts, and the melukat purification ritual involves entering the water in a sarong, praying, and bowing under each spout in turn, except the ones reserved for the dead.\n\nVisitors are permitted to take part and many do. If you do, do it properly: use the changing rooms, wear the green sarong provided for the water, follow the sequence from left to right, skip the spouts a local guide tells you to skip, and do not treat it as a swim. If you would rather watch, the walkways around the pools are fine for that.\n\nThe temple is busiest between ten and two. Early morning is calm and the light on the water is good.",
            tourCard: {
              slug: "tirta-empul-temple-tour-and-sacred-purification-ritual-in-ubud",
              title: "Tirta Empul Temple Tour and Sacred Purification Ritual in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 26.50",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-temple-tour-and-sacred-purification-ritual-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Goa Gajah and Gunung Kawi",
            icon: "footprints",
            content: "Goa Gajah, the Elephant Cave, is a few minutes from central Ubud: a small meditation cave with a carved demon mouth as its entrance, bathing pools excavated in the 1950s, and a shaded ravine behind. It is quick, and better than its size suggests.\n\nGunung Kawi is further up the same river: ten shrines carved into the cliff face on both sides of a gorge in the 11th century, reached by a long staircase down through rice terraces. It is the most impressive of the three and the least visited, because of the steps. Budget the climb back up in the heat.",
            tourCard: {
              slug: "east-bali-lempuyang-temple-tirta-gangga-and-taman-ujung-ubud",
              title: "East Bali: Lempuyang Temple, Tirta Gangga, and Taman Ujung (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 80.50",
              duration: "Flexible",
              image: "https://images.asiabylocals.com/asiabylocals/tours/east-bali-lempuyang-temple-tirta-gangga-and-taman-ujung-ubud/img0/1600.webp",
            },
          },
          {
            title: "Etiquette that actually matters",
            icon: "shirt",
            content: "Wear a sarong and sash at every temple; they are provided at the entrance and included in the fee. Cover shoulders. Do not climb on structures, sit on shrines, or stand higher than a priest during a ceremony. Do not step over offerings on the ground.\n\nIf a ceremony is in progress, you may usually watch from the side; do not walk through it or between the priest and the congregation. Ask before photographing people praying.\n\nWomen who are menstruating are asked not to enter temple grounds. This is a genuine rule here, not a formality, and it is respected quietly rather than policed.",
            tourCard: {
              slug: "tirta-empul-purification-ritual-and-temple-tour-in-ubud",
              title: "Tirta Empul: Purification Ritual and Temple Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 19.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-purification-ritual-and-temple-tour-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can tourists do the purification ritual at Tirta Empul?", a: "Yes, and many do. Use the changing rooms, wear the sarong provided for the water, follow the spouts left to right and skip the ones reserved for the dead. Treat it as a ritual rather than a swim." },
          { q: "Do I need a sarong for temples in Ubud?", a: "Yes, at every temple. Sarongs and sashes are provided at the gate and included in the entry fee. Shoulders should be covered too." },
          { q: "Which temple near Ubud is the most impressive?", a: "Gunung Kawi, for its rock-cut shrines in a river gorge. It involves roughly three hundred steps each way, which is why it is the least crowded." },
          { q: "How long does the Tirta Empul visit take?", a: "About an hour without the purification, an hour and a half to two hours with it, including changing. Early morning is quietest." },
        ],
      };

    case "day-trips-from-ubud":
      return {
        title: "Day Trips from Ubud: East Bali's Gates and Water Palaces, Sidemen, the North, and Nusa Penida",
        seoTitle: "Day Trips from Ubud 2026",
        description: "Which directions pay off from Ubud, the real drive times, the Lempuyang queue, and why Nusa Penida from Ubud is a long day.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sidemen-trekking-a-walk-from-a-different-perspective-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "compass", label: "East", value: "Lempuyang gates, Tirta Gangga, Sidemen: 1.5 to 2 hours each way" },
          { icon: "mountain", label: "North", value: "Batur, Kintamani, Jatiluwih, Munduk lakes" },
          { icon: "ship", label: "Nusa Penida", value: "Sanur boat 45 minutes, but Ubud to Sanur first; a 12-hour day" },
          { icon: "clock", label: "Lempuyang queue", value: "Commonly 1 to 3 hours for the gate photo on a busy day" },
          { icon: "car", label: "Driver", value: "A private car for 8 to 10 hours is the normal way to do any of these" },
        ],
        sections: [
          {
            title: "Day Trips from Ubud: East Bali's Gates and Water Palaces, Sidemen, the North, and Nusa Penida",
            icon: "compass",
            content: "Ubud is roughly central on the island, which makes it a good base for day trips in every direction except the far south. The trade-off is that Bali's roads are slow: thirty kilometres is an hour, and most of the day trips below involve three to four hours in the car in total. Choose one direction per day and do it properly.",
            tourCard: {
              slug: "sidemen-trekking-a-walk-from-a-different-perspective-ubud",
              title: "Sidemen Trekking: A Walk from a Different Perspective (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27.50",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sidemen-trekking-a-walk-from-a-different-perspective-ubud/img0/1600.webp",
            },
          },
          {
            title: "East: Lempuyang, Tirta Gangga and Sidemen",
            icon: "map",
            content: "The east is the classic Ubud day trip. Lempuyang temple's split gate, with Mount Agung framed between the halves, is the most photographed spot in Bali, and the photograph is produced by a man with a phone and a piece of glass under the lens to create the reflection. There is no lake. Expect to queue for that photo, often an hour or more by mid-morning; a 6am departure from Ubud is how you avoid it.\n\nTirta Gangga, the water palace with its stepping stones across carp pools, is twenty minutes away and far calmer. Sidemen valley, between the two and Ubud, has terraces as fine as Tegallalang's with almost nobody in them, and is the place to stop for lunch.\n\nThe whole loop is a ten-hour day with an early start.",
            tourCard: {
              slug: "east-bali-lempuyang-temple-tirta-gangga-and-taman-ujung-ubud",
              title: "East Bali: Lempuyang Temple, Tirta Gangga, and Taman Ujung (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 80.50",
              duration: "Flexible",
              image: "https://images.asiabylocals.com/asiabylocals/tours/east-bali-lempuyang-temple-tirta-gangga-and-taman-ujung-ubud/img0/1600.webp",
            },
          },
          {
            title: "North: Kintamani, Jatiluwih and the lakes",
            icon: "mountain",
            content: "North is the volcano and the highlands. The Kintamani rim road looks down on Batur and its lake and is where the sunrise trekkers eat breakfast. From there a loop west takes in the Jatiluwih terraces, the lake temple at Ulun Danu Beratan, and the twin lakes and waterfalls around Munduk.\n\nIt is a long loop, the roads are winding, and the highlands are cool and often cloudy by afternoon. Start early and do not try to combine it with the east.",
            tourCard: {
              slug: "tegalalang-rice-terrace-instagram-tour-and-jungle-swing-in-ubud",
              title: "Tegalalang Rice Terrace Instagram Tour and Jungle Swing in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tegalalang-rice-terrace-instagram-tour-and-jungle-swing-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Nusa Penida from Ubud",
            icon: "ship",
            content: "Nusa Penida is reachable as a day trip from Ubud, but be honest about what it involves: an hour to Sanur, a 45-minute fast boat, a full day on rough island roads to Kelingking, Broken Beach and Angel's Billabong, the boat back, and an hour home. Twelve hours, most of it moving.\n\nIt is worth it once. If you are also staying on the south coast, do Penida from there instead and save two hours. If you are staying only in Ubud and have the time, a night on the island is a far better version of the trip.",
            tourCard: {
              slug: "ujung-water-palace-candidasa-and-sidemen-village-tour",
              title: "Ujung Water Palace, Candidasa and Sidemen Village Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 68.00",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ujung-water-palace-candidasa-and-sidemen-village-tour/img0/1600.webp",
            },
          },
          {
            title: "How the day works with a driver",
            icon: "car",
            content: "The normal way to do any of these is a private car with a driver for eight to ten hours. Drivers know which sites have queues that morning, where the road is closed for a ceremony, and which warung to stop at. The tours listed on this site for these routes are exactly that: a driver, a car, and a route, with a guide added where the site needs one.",
            tourCard: {
              slug: "private-car-charter-with-english-speaking-driver-in-ubud",
              title: "Private Car Charter With English Speaking Driver in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 53.50",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-car-charter-with-english-speaking-driver-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How far is Lempuyang temple from Ubud?", a: "About an hour and a half to two hours each way. Leave by 6am to reach the gate before the photo queue builds; by mid-morning the wait is commonly an hour or more." },
          { q: "Is there a lake at Lempuyang temple?", a: "No. The famous reflection is made by holding glass under the camera lens. Knowing that beforehand saves the disappointment on arrival." },
          { q: "Can you do Nusa Penida as a day trip from Ubud?", a: "Yes, but it is about twelve hours door to door: an hour to Sanur, a 45-minute boat, a full day on the island, and the return. From the south coast it is two hours shorter." },
          { q: "What is the best day trip from Ubud?", a: "For scenery and calm, Sidemen valley with Tirta Gangga. For the famous photo, Lempuyang with an early start. For volcano views, the Kintamani rim." },
        ],
      };

    case "getting-around-ubud":
      return {
        title: "Getting Around Ubud: Drivers, Scooters, and Why Ride-Hailing Apps Behave Differently Here",
        seoTitle: "Getting Around Ubud 2026",
        description: "What a private driver day costs and covers, the scooter licence problem, and the local transport arrangement that catches app users out.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/quad-ride-waterfalls-and-authentic-cooking-class-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "car", label: "Private driver", value: "Roughly USD 40 to 60 for an 8 to 10 hour day, fuel included" },
          { icon: "bike", label: "Scooter", value: "Cheap to rent; an international licence with a motorcycle category is legally required" },
          { icon: "phone", label: "Apps", value: "Work for drop-offs; pickups inside central Ubud are often refused or redirected" },
          { icon: "footprints", label: "Centre", value: "Walkable, but pavements are narrow and traffic is constant" },
          { icon: "plane", label: "Airport", value: "About 1.5 hours; longer in evening traffic" },
        ],
        sections: [
          {
            title: "Getting Around Ubud: Drivers, Scooters, and Why Ride-Hailing Apps Behave Differently Here",
            icon: "car",
            content: "Ubud's centre is a handful of streets you can walk. Everything worth seeing outside it, which is most things, needs a vehicle, and the choice is a private driver, a scooter, or a ride-hailing app. Each has a catch worth knowing before you arrive.",
            tourCard: {
              slug: "quad-ride-waterfalls-and-authentic-cooking-class-in-ubud",
              title: "Quad ride, waterfalls and Authentic Cooking Class in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 67.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/quad-ride-waterfalls-and-authentic-cooking-class-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "A driver for the day",
            icon: "car",
            content: "The standard arrangement in Ubud is a car with a driver for a day, typically eight to ten hours, at a flat rate that usually works out around forty to sixty US dollars, fuel and parking included. That covers any of the day trips on this site and is, per person for two or more, the cheapest and least stressful way to see the island.\n\nA good driver is half guide: they know which waterfall is closed after last night's rain and which temple has a ceremony this morning. The tours we list for the Ubud area are built on this model, with a named operator behind the car rather than a stranger flagged down on the street.",
            tourCard: {
              slug: "private-car-charter-with-english-speaking-driver-in-ubud",
              title: "Private Car Charter With English Speaking Driver in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 53.50",
              duration: "6 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-car-charter-with-english-speaking-driver-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Scooters: the licence problem",
            icon: "bike",
            content: "Scooter rental is everywhere and costs very little per day. Two things to know.\n\nFirst, to ride legally you need an international driving permit that includes a motorcycle category, and police checkpoints around Ubud do stop foreigners and fine those without one. Your home car licence is not enough.\n\nSecond, travel insurance almost universally excludes motorcycle accidents unless you are licensed for the vehicle. An accident without the licence is uninsured. Ubud's roads are narrow, potholed and shared with trucks, and scooter injuries are the most common serious problem for visitors on the island. Ride if you are an experienced rider with the right licence; otherwise take a driver.",
            tourCard: {
              slug: "private-hot-air-balloon-ride-in-ubud",
              title: "Private Hot-Air Balloon Ride in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 203.50",
              duration: "10 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/private-hot-air-balloon-ride-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Ride-hailing apps in Ubud",
            icon: "phone",
            content: "The Indonesian ride apps work across Bali, and they will happily drop you in Ubud. Getting picked up inside central Ubud is another matter: the local driver cooperatives have long resisted the apps on their patch, and drivers will often decline a pickup in the centre, ask you to walk to the edge of town, or quote a price above the app's.\n\nThis is a known arrangement rather than a scam, and it is why so many visitors end up with a driver's card in their pocket by day two. For an airport transfer or a day out, book it in advance. For a short hop across town, walk or ask your accommodation to call someone.",
            tourCard: {
              slug: "mount-batur-sunrise-atv-ride-and-rafting-adventure",
              title: "Mount Batur Sunrise ATV Ride and Rafting Adventure",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 34.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-atv-ride-and-rafting-adventure/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How much does a private driver cost in Ubud?", a: "Roughly forty to sixty US dollars for an eight to ten hour day, fuel and parking included, for the car rather than per person. Longer routes to the far east or north cost a little more." },
          { q: "Do I need a licence to rent a scooter in Ubud?", a: "Legally, yes: an international driving permit with a motorcycle category. Police checkpoints do fine foreigners without one, and travel insurance generally will not cover an accident on an unlicensed rider." },
          { q: "Do Grab and Gojek work in Ubud?", a: "For drop-offs, yes. For pickups inside central Ubud, drivers often decline or ask you to walk to the edge of town because of the local driver cooperatives. Book transfers in advance." },
          { q: "How far is Ubud from the airport?", a: "About an hour and a half, and more in evening traffic. A pre-booked car is the reliable option." },
        ],
      };

    case "lempuyang-gate-of-heaven-guide":
      return {
        title: "Lempuyang Temple and the Gate of Heaven from Ubud: The Queue, the Mirror Trick, and How to Beat Both",
        seoTitle: "Lempuyang Gate of Heaven Guide 2026",
        description: "What the famous reflection photo really is, how long the queue runs, when Agung is clear, and what else to do in east Bali once you have your picture.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lempuyang-temple-gate-of-heaven-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "From Ubud", value: "About 2 hours each way, Karangasem" },
          { icon: "clock", label: "Leave Ubud", value: "5:00am to be near the front of the queue" },
          { icon: "users", label: "Queue", value: "1 to 3 hours from mid-morning" },
          { icon: "ticket", label: "Entry", value: "Donation plus shuttle, tens of thousands of rupiah" },
          { icon: "mountain", label: "The view", value: "Mount Agung, 3,031 m, framed in the split gate" },
          { icon: "shield", label: "Dress", value: "Sarong and sash, provided at the entrance" },
        ],
        sections: [
          {
            title: "The Gate of Heaven: what you are looking at",
            icon: "landmark",
            content: "Pura Penataran Agung Lempuyang is the lowest of seven temples that climb Mount Lempuyang in Karangasem, east Bali. Its candi bentar, the split gate, faces west towards Mount Agung, and on a clear morning the volcano sits exactly between the two halves. That framing is the photograph, and the photograph is the reason a temple that was quiet ten years ago now has a queue.\n\nThe temple itself is a working one, and the higher six take a few hours of stairs through forest to reach; almost nobody who comes for the gate goes further, and the priests are used to that. Treat the courtyard as a temple, not a set: sarong on, quiet, no climbing on the walls, and no entry for anyone menstruating or in mourning, which is the rule at every temple on Bali.",
            tourCard: {
              slug: "lempuyang-temple-gate-of-heaven-ubud",
              title: "Lempuyang Temple: Gate of Heaven (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 104.90",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/lempuyang-temple-gate-of-heaven-ubud/img0/1600.webp",
            },
          },
          {
            title: "The reflection is a piece of glass",
            icon: "camera",
            content: "The mirror-still lake under the gate does not exist. A photographer at the front of the queue holds a small sheet of glass under the lens of your phone, tilts it, and the gate reflects in it. It is a neat trick, it takes ten seconds, and the tip is voluntary. Knowing this in advance saves the disappointment that a surprising number of people feel on arrival, and it also means you can decide whether the queue is worth it for a photo that is, in the end, a mirror trick with a real volcano behind it.\n\nIf you want a photograph of the gate with the mountain and nobody in it, the first fifteen minutes after opening, around 7:00, are the only window.",
            tourCard: {
              slug: "half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud",
              title: "Half-Day Tirta Empul Purification and Gunung Kawi Temple in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 69.42",
              duration: "6.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "The queue, honestly",
            icon: "clock",
            content: "You take a number at the desk in the lower car park, ride the shuttle up, and wait your turn at the gate; each group gets about a minute with the photographer. By 9:00 on a dry-season morning the wait is an hour, by eleven it can be three, and there is little shade. Tours from Ubud leave at 5:00 for a reason.\n\nThe alternative is not to fight it: go for the temple and the walk, or go late afternoon in the wet season when the queue thins and the light is soft, accepting that Agung may be in cloud.",
            tourCard: {
              slug: "east-bali-lempuyang-temple-tirta-gangga-and-taman-ujung-ubud",
              title: "East Bali: Lempuyang Temple, Tirta Gangga, and Taman Ujung (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 80.11",
              duration: "Flexible",
              image: "https://images.asiabylocals.com/asiabylocals/tours/east-bali-lempuyang-temple-tirta-gangga-and-taman-ujung-ubud/img0/1600.webp",
            },
          },
          {
            title: "When Agung is actually clear",
            icon: "sun",
            content: "Agung is most often visible from about 6:30 to 9:00 in the dry season, April to October. Cloud builds around the summit from late morning almost every day, and in the wet season it can be hidden for days at a time. Nobody can promise the view, and an operator who does is guessing. If the mountain matters more than the gate, ask your driver on the morning; from the coast road near Amlapura you can see whether the top is out before you commit to the queue.",
            tourCard: {
              slug: "mount-agung-sunrise-trekking-tour-via-besakih-temple-in-ubud",
              title: "Mount Agung Sunrise Trekking Tour via Besakih Temple in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 74.39",
              duration: "12 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-agung-sunrise-trekking-tour-via-besakih-temple-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "The rest of an east Bali day",
            icon: "map",
            content: "Lempuyang is two hours from Ubud, so it anchors a full day rather than a stop. The standard loop continues to Tirta Gangga, the water palace built by the last raja of Karangasem in 1946, with its stepping stones across a carp pond, then to Taman Ujung, the same family's earlier palace on the coast, and back by the Sidemen valley, where the terraces are as good as Tegallalang without the swings. Some tours add a lunch stop at a rice-field warung near Sidemen, which is the better of the options.\n\nFor the other side of Ubud's day trips, see the [day trips from Ubud guide](/indonesia/ubud/day-trips-from-ubud) and the [temples guide](/indonesia/ubud/ubud-temples-guide), which covers Tirta Empul and the closer sites.",
            tourCard: {
              slug: "sidemen-trekking-a-walk-from-a-different-perspective-ubud",
              title: "Sidemen Trekking: A Walk from a Different Perspective (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27.47",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sidemen-trekking-a-walk-from-a-different-perspective-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is the Gate of Heaven reflection real?", a: "No. A photographer holds a piece of glass under your phone to create the mirror effect. There is no water at the gate. The volcano behind it is real." },
          { q: "How long is the queue at Lempuyang?", a: "Fifteen minutes at opening around 7:00, an hour by 9:00, and two to three hours by late morning in the dry season. Leave Ubud at 5:00 to be near the front." },
          { q: "How far is Lempuyang from Ubud?", a: "Roughly two hours each way by car, so it is a full-day trip usually combined with Tirta Gangga, Taman Ujung and the Sidemen valley." },
          { q: "What should I wear to Lempuyang?", a: "A sarong and sash, which are provided at the entrance, over clothes that cover the knees and shoulders. It is a working temple and the dress rule is applied." },
        ],
      };

    case "tirta-empul-purification-guide":
      return {
        title: "Tirta Empul from Ubud: The Purification Ritual, What to Wear, and When It Is Quiet",
        seoTitle: "Tirta Empul Purification Guide 2026",
        description: "How the melukat ritual works spout by spout, what you need to bring, the days when the pools are full of worshippers, and what to combine it with nearby.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "From Ubud", value: "About 30 minutes north-east, Tampaksiring" },
          { icon: "landmark", label: "Founded", value: "962 AD, around a sacred spring" },
          { icon: "droplet", label: "The pools", value: "Two, fed by around 30 spouts; two spouts are not used" },
          { icon: "ticket", label: "Entry", value: "Tens of thousands of rupiah, sarong included" },
          { icon: "clock", label: "Quiet", value: "Before 9:00, or late afternoon" },
          { icon: "shield", label: "Bring", value: "A change of clothes and a towel" },
        ],
        sections: [
          {
            title: "What Tirta Empul is",
            icon: "landmark",
            content: "Tirta Empul is a water temple on the Pakerisan river at Tampaksiring, founded in 962 AD during the Warmadewa dynasty around a spring the Balinese believe was created by the god Indra. The spring feeds a bathing pool with a row of carved spouts, and for a thousand years people have come to wash under them for melukat, a purification. It is one of the six most important temples on Bali and it is busy with worshippers every day, which is part of the experience rather than a problem.\n\nThe complex has three courtyards: the outer one with the market and changing rooms, the middle one with the pools, and the inner one with the shrines, which is for prayer only.",
            tourCard: {
              slug: "half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud",
              title: "Half-Day Tirta Empul Purification and Gunung Kawi Temple in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 69.42",
              duration: "6.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "How the ritual works",
            icon: "droplet",
            content: "You change into a sarong and a separate bathing sarong, make an offering at the small shrine by the pool, then enter the water at the left and move along the spouts in order, bowing under each, letting the water run over your head three times. Two spouts near the right-hand end are reserved for the rites of the dead and are not used; guides point them out and there is usually a sign. Then the second pool, then you change and, if you wish, go into the inner courtyard to pray.\n\nGo with a guide the first time. The order matters to the people around you, and a guide who explains why the offering goes where it does makes the difference between a ritual and a queue for a shower.",
            tourCard: {
              slug: "tirta-empul-temple-tour-and-sacred-purification-ritual-in-ubud",
              title: "Tirta Empul Temple Tour and Sacred Purification Ritual in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 26.32",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-temple-tour-and-sacred-purification-ritual-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Dress, and what to bring",
            icon: "shield",
            content: "A sarong is included in the entry price and a bathing sarong is rented at the pool, but bring your own towel and a full change of clothes; the water is spring-cold and you will be wet through. Swimwear is worn under the sarong, not on its own. Lockers exist and are cheap. Phones are allowed at the pool, and it is fine to photograph the temple, but not to photograph people mid-prayer at close range.\n\nWomen who are menstruating are asked not to enter the pools, which is the rule at every Balinese temple and is not negotiable here.",
            tourCard: {
              slug: "tirta-empul-purification-ritual-and-temple-tour-in-ubud",
              title: "Tirta Empul: Purification Ritual and Temple Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 19.07",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-purification-ritual-and-temple-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "When it is quiet, and when it is full",
            icon: "clock",
            content: "Before 9:00 on an ordinary weekday the pools have a few dozen people. Late morning brings the tour groups. On the full moon, the new moon, Galungan and Kuningan, and the days before Nyepi, the temple fills with Balinese families in white, and the pools become a slow procession; it is the most moving time to see it and the worst time to bathe quickly. If you want the ritual without the crowd, 7:30 on a weekday. If you want to see it as the Balinese use it, come on a holy day and wait.\n\nOur [best time to visit Ubud guide](/indonesia/ubud/best-time-to-visit-ubud) lists the ceremony calendar for the year.",
            tourCard: {
              slug: "full-day-ulun-danu-beratan-temple-and-gitgit-waterfall-in-ubud",
              title: "Full Day Ulun Danu Beratan Temple and Gitgit Waterfall in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 78.57",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-ulun-danu-beratan-temple-and-gitgit-waterfall-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Nearby",
            icon: "map",
            content: "Gunung Kawi, ten minutes south, is a row of 11th-century shrines cut into the rock face of the Pakerisan gorge, reached down about 300 steps through rice terraces, and it is the quieter, older neighbour that most Tirta Empul visitors skip. The Tegallalang terraces are fifteen minutes west. The presidential palace built by Sukarno stands on the hill above the springs; it is not open, but the view of it from the temple explains why the site was chosen. A morning that does Tirta Empul early, Gunung Kawi second and Tegallalang before eleven is one of the best half-days out of Ubud; see the [temples guide](/indonesia/ubud/ubud-temples-guide) and the [Tegallalang guide](/indonesia/ubud/tegallalang-rice-terrace-guide).",
            tourCard: {
              slug: "tirta-empul-temple-purification-ritual-with-guide-in-ubud",
              title: "Tirta Empul Temple Purification Ritual with Guide in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 41.96",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-temple-purification-ritual-with-guide-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Can tourists do the purification ritual at Tirta Empul?", a: "Yes. Visitors are welcome in the pools if they follow the order, wear a sarong, make the small offering first and skip the two spouts reserved for funeral rites. A guide makes the first time straightforward." },
          { q: "What should I bring to Tirta Empul?", a: "A towel and a full change of clothes. Sarongs are provided, a bathing sarong is rented at the pool, and lockers are available." },
          { q: "What time should I go to Tirta Empul?", a: "Before 9:00 for a quiet pool. From late morning the tour groups arrive, and on full-moon and holy days the pools are full of local worshippers all day." },
          { q: "Is Tirta Empul near Tegallalang?", a: "Yes, about fifteen minutes apart. Gunung Kawi is ten minutes from Tirta Empul. The three make a natural half-day from Ubud." },
        ],
      };

    case "tukad-cepung-waterfall-guide":
      return {
        title: "Tukad Cepung Waterfall: The Light Beams, the Timing, and the Walk Through the Canyon",
        seoTitle: "Tukad Cepung Waterfall Guide 2026",
        description: "Why the photographs show beams of light, the two-hour window when they happen, the walk in, and what to pair it with in Bangli.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tibumana-tukad-cepung-kanto-lampo-and-tegenungan-tour-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "From Ubud", value: "45 minutes east, Tembuku, Bangli" },
          { icon: "sun", label: "Light beams", value: "Roughly 10:00 to noon on a clear day" },
          { icon: "footprints", label: "Walk in", value: "10 minutes down steps, then along the stream" },
          { icon: "ticket", label: "Entry", value: "Tens of thousands of rupiah, plus parking" },
          { icon: "umbrella", label: "Wet season", value: "Higher flow, brown water after rain" },
          { icon: "shield", label: "Footwear", value: "Sandals that can get wet" },
        ],
        sections: [
          {
            title: "What makes Tukad Cepung different",
            icon: "sun",
            content: "Most waterfalls are seen from the front. Tukad Cepung falls inside a cleft in the rock, and you stand at the bottom of a narrow canyon looking up at water coming over a rim with sky above it. When the sun is high enough to clear the canyon walls, its rays cut through the spray in visible beams, and that is the picture the place is known for.\n\nThe beams are real, but they are a two-hour event. Before ten the canyon is in shade; after noon the sun has moved past the gap. On an overcast day there are no beams at all, only a pretty fall in a green slot, which is still worth the walk but is not the photograph.",
            tourCard: {
              slug: "tibumana-tukad-cepung-kanto-lampo-and-tegenungan-tour-in-ubud",
              title: "Tibumana, Tukad Cepung, Kanto Lampo, and Tegenungan Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 67.90",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tibumana-tukad-cepung-kanto-lampo-and-tegenungan-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Timing it",
            icon: "clock",
            content: "Aim to be at the fall between 10:00 and 11:30 in the dry season, April to October. Tours from Ubud that put Tukad Cepung first, leaving at 8:30, get it right; tours that put it after Tegallalang and a coffee stop arrive at one and miss the light. Ask the operator what order the day runs in. If you are driving yourself, park at the top, allow ten minutes down and fifteen back up, and add time for the queue at the fall on a weekend, since everyone wants the same spot at the same hour.",
            tourCard: {
              slug: "mount-batur-sunrise-hike-and-tibumana-waterfall",
              title: "Mount Batur Sunrise Hike and Tibumana Waterfall",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 35.24",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-hike-and-tibumana-waterfall/img0/1600.webp",
            },
          },
          {
            title: "The walk",
            icon: "footprints",
            content: "From the car park a path of stone steps drops into the gorge, then the route follows the stream bed upstream for a few minutes, wading through ankle-deep water and ducking under a rock ledge, before the canyon opens at the fall. It is easy for anyone who can manage steps, but it is wet from the knee down, the rocks are slippery, and flip-flops are the wrong shoe; strap sandals or old trainers are right. After heavy rain the stream rises and the walk closes for the day; the operator will swap in another fall.",
            tourCard: {
              slug: "campuhan-ridge-walk-temple-and-waterfalls-tour-in-ubud",
              title: "Campuhan Ridge Walk, Temple, and Waterfalls Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 68.65",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/campuhan-ridge-walk-temple-and-waterfalls-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Pairing it",
            icon: "map",
            content: "Tukad Cepung sits in Bangli among a cluster of falls that are usually done as one day: Tibumana, fifteen minutes away, with a single clean curtain into a swimming pool; Kanto Lampo, where the water fans across a stepped rock face; and Goa Rang Reng, a smaller cascade on a rock slab. Penglipuran village, the traditional bamboo-roofed village, is twenty minutes north, and Kintamani's caldera viewpoint is forty minutes beyond that. A day of Tukad Cepung at ten, Tibumana for a swim, lunch in Bangli and Penglipuran in the afternoon is a full one.\n\nThe [Ubud waterfalls guide](/indonesia/ubud/ubud-waterfalls-guide) ranks all of them by what they are good for.",
            tourCard: {
              slug: "besakih-temple-tukad-cepung-waterfall-penglipuran-in-ubud",
              title: "Besakih temple, Tukad Cepung waterfall, Penglipuran in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 45.77",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/besakih-temple-tukad-cepung-waterfall-penglipuran-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What time do the light beams appear at Tukad Cepung?", a: "Roughly 10:00 to noon on a clear day, when the sun is high enough to clear the canyon walls. Outside that window, or under cloud, there are no beams." },
          { q: "How hard is the walk to Tukad Cepung?", a: "Easy but wet: ten minutes down stone steps, then a few minutes wading upstream through ankle-deep water and under a ledge. Wear sandals that can get wet." },
          { q: "Can you swim at Tukad Cepung?", a: "You can stand under the fall and paddle, but the pool is shallow and rocky. For swimming, Tibumana fifteen minutes away is the better fall." },
          { q: "How far is Tukad Cepung from Ubud?", a: "About 45 minutes by car, east into Bangli. It is usually combined with Tibumana and Kanto Lampo, and sometimes Penglipuran village." },
        ],
      };

    case "ubud-atv-and-rafting-guide":
      return {
        title: "ATV and White-Water Rafting Around Ubud: Which River, How Muddy, and Who Should Not",
        seoTitle: "Ubud ATV & Rafting Guide 2026",
        description: "The Ayung against the Telaga Waja, what an ATV track around Payangan is really like, age and health limits, and how the combined days are structured.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/atv-quad-bike-and-white-water-rafting-adventure-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "droplet", label: "Ayung river", value: "Class II-III, about 12 km, 2 hours on the water" },
          { icon: "droplet", label: "Telaga Waja", value: "Class III-IV, steeper, in the east" },
          { icon: "car", label: "ATV ride", value: "1.5 to 2 hours on the machine, mostly mud" },
          { icon: "users", label: "Minimum ages", value: "Vary by operator; children ride as passengers" },
          { icon: "umbrella", label: "Season", value: "Wet season is the bigger ride, rivers cancel if too high" },
          { icon: "shield", label: "Bring", value: "Clothes you can throw away, a change, no jewellery" },
        ],
        sections: [
          {
            title: "The two rivers",
            icon: "droplet",
            content: "The Ayung runs below Payangan on the west side of Ubud and is the river most rafting days use: about twelve kilometres of class II to III water through a gorge with waterfalls coming in from the sides, two hours in the raft, nothing that frightens a beginner. The Telaga Waja in Karangasem, an hour and a half east, is narrower and steeper, class III to IV, with a weir drop near the end, and operators who want a livelier run use it.\n\nBoth rise fast after rain. In the wet season, November to March, the Ayung is quick and brown and the Telaga Waja can be closed for the day; in the dry season the Ayung is gentle enough for children of about seven and up. The guide reads the river on the morning and will not launch on a flood.",
            tourCard: {
              slug: "atv-quad-bike-and-white-water-rafting-adventure-in-ubud",
              title: "ATV Quad Bike and White Water Rafting Adventure in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 30.51",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/atv-quad-bike-and-white-water-rafting-adventure-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "What an ATV day is really like",
            icon: "car",
            content: "The tracks are in the villages north of Ubud around Payangan, Tegallalang and Bongkasa: a loop of plantation lanes, a river bed, a section of village road, and a stretch of deep, red mud that is the part everyone remembers. Rides are 1.5 to 2 hours on the machine, on single or tandem quads with a guide in front and often a second at the back. Some tracks include a tunnel or a waterfall crossing.\n\nYou will be filthy. Operators lend boots and helmets and have showers at the end; wear clothes you do not mind ruining, leave watches and rings in the locker, and put your phone in the dry bag or the camera guide's hands. Contact lenses are better than glasses.",
            tourCard: {
              slug: "river-cave-tubing-adventure-and-gorilla-atv-quad-bike-in-ubud",
              title: "River Cave Tubing Adventure and Gorilla ATV Quad Bike in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 29.76",
              duration: "40 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/river-cave-tubing-adventure-and-gorilla-atv-quad-bike-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Who should not",
            icon: "shield",
            content: "Rafting: anyone pregnant, anyone with a heart or back condition, and children under about seven on the Ayung; the operator's own limit is on the option. ATV: driving age is usually 16 or 18 depending on the operator, younger children ride as passengers with a parent or a guide, and pregnancy and back injuries rule it out. Both are outdoors for hours, so the very sunburnt and the badly hungover have worse days than they expected. Bali's heat matters less than it sounds; the river and the mud are cool.",
            tourCard: {
              slug: "atv-quad-bike-and-ayung-river-rafting-with-lunch-in-ubud",
              title: "ATV Quad Bike and Ayung River Rafting with Lunch in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 30.51",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/atv-quad-bike-and-ayung-river-rafting-with-lunch-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Combined days",
            icon: "clock",
            content: "The common package is ATV in the morning and rafting after lunch, from around 8:00 to 3:00, with lunch at the rafting base. It is a long day and the order matters: mud first, then the river rinses it off. Hotel pickup from Ubud is usually included and from the south is priced separately. A single activity is a half-day. For the gentler outdoor option, the [Campuhan ridge walk](/indonesia/ubud/campuhan-ridge-walk-guide) costs nothing and takes an hour; for the volcano, see the [Mount Batur guide](/indonesia/ubud/mount-batur-sunrise-guide).",
            tourCard: {
              slug: "atv-quad-biking-and-water-rafting-adventure-tour-in-ubud",
              title: "ATV Quad Biking and Water Rafting Adventure Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 119.85",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/atv-quad-biking-and-water-rafting-adventure-tour-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Which river is better for rafting near Ubud?", a: "The Ayung for most people: class II-III, two hours, fine for beginners and children from about seven. The Telaga Waja in the east is class III-IV and better for a livelier run." },
          { q: "How dirty do you get on a Bali ATV ride?", a: "Completely. Most tracks include deep mud. Operators provide boots, helmets and showers; wear clothes you can throw away and bring a change." },
          { q: "Can children do ATV in Ubud?", a: "As passengers with a parent or guide, yes, from around five or six on most tracks. Driving age is usually 16 or 18 depending on the operator." },
          { q: "Is rafting in Bali safe in the wet season?", a: "Yes when it runs. Rivers rise after rain and operators cancel on a flood; a wet-season Ayung is faster and browner but still a class II-III river with guides in every raft." },
        ],
      };

    case "ubud-cooking-class-guide":
      return {
        title: "Balinese Cooking Classes in Ubud: What You Cook, the Market Visit, and How to Choose One",
        seoTitle: "Ubud Cooking Class Guide 2026",
        description: "The dishes a real Balinese class teaches, why base genep is the point, what the market visit is for, and the difference between a compound kitchen and a school.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/balinese-cooking-class-for-couples-with-market-visit-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Length", value: "3 to 5 hours, morning classes start with the market" },
          { icon: "utensils", label: "The base", value: "Base genep, the spice paste under everything" },
          { icon: "leaf", label: "Vegetarian", value: "Standard on request; most dishes adapt" },
          { icon: "users", label: "Group size", value: "Usually 6 to 12; private classes available" },
          { icon: "map", label: "Where", value: "Family compounds around Ubud, or a purpose-built kitchen" },
          { icon: "ticket", label: "Includes", value: "All ingredients and the meal you cook" },
        ],
        sections: [
          {
            title: "What you actually cook",
            icon: "utensils",
            content: "Every Balinese class starts with base genep, the spice paste of shallots, garlic, galangal, turmeric, ginger, chillies, candlenut, coriander seed and shrimp paste, pounded in a stone mortar until it is smooth. Once you have it, most of the cuisine is variations on it: sate lilit, minced fish or chicken mixed with the paste and coconut, pressed round lemongrass stalks and grilled; pepes ikan, fish in the paste steamed in banana leaf; lawar, the chopped salad of long beans, coconut and spice, which in its traditional form includes raw blood and in classes usually does not; and the yellow rice, nasi kuning, with turmeric and coconut milk.\n\nA good class makes six to eight dishes and you eat all of them at the end. If the menu is mostly fried rice and satay, it is a tourist menu, not a Balinese one.",
            tourCard: {
              slug: "balinese-cooking-class-for-couples-with-market-visit-in-ubud",
              title: "Balinese Cooking Class for Couples with Market Visit in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 137.80",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/balinese-cooking-class-for-couples-with-market-visit-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "The market visit",
            icon: "map",
            content: "Morning classes begin at Ubud's market, or one of the village markets, around 8:00, and it is not decoration: the instructor buys the day's ingredients and explains what they are. You see turmeric root rather than powder, salam leaf, torch ginger flower, the small hot chillies and the big mild ones, and the fresh grated coconut that goes into almost everything. Afternoon classes skip the market and cost a little less. If you have never seen the raw ingredients, the market is the half of the class that stays with you.",
            tourCard: {
              slug: "ubud-balinese-cooking-class-9-dishes-and-local-market-ubud",
              title: "Ubud Balinese Cooking Class: 9 Dishes and Local Market (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 22.88",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ubud-balinese-cooking-class-9-dishes-and-local-market-ubud/img0/1600.webp",
            },
          },
          {
            title: "Compound or school",
            icon: "home",
            content: "Classes run in two settings. A family compound is a home: you cook in the household kitchen or an open pavilion, the grandmother may be pounding the paste beside you, and the class is as much about how a Balinese household eats as about recipes. A purpose-built cooking school has individual stations, aprons, printed recipes and better English; it is more efficient and less personal. Neither is wrong. Families with children and people who want to actually learn the techniques often prefer the school; people who want the afternoon in a village prefer the compound. The listing says which it is.",
            tourCard: {
              slug: "balinese-cooking-class-with-market-tour-in-ubud",
              title: "Balinese Cooking Class with Market Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 114.43",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/balinese-cooking-class-with-market-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Choosing one",
            icon: "users",
            content: "Look for a class that names the dishes, states the group size and says who teaches. Vegetarian and vegan versions are normal in Ubud and worth confirming when you book rather than on the day. Halal is easy since most classes use chicken and fish. Morning classes are cooler and include the market; afternoon classes fit around a sunrise trek. Most run 3 to 5 hours and end with lunch or an early dinner. Pair a morning class with the [Monkey Forest](/indonesia/ubud/ubud-monkey-forest-guide) in the late afternoon, or a night one with a dance performance in town.",
            tourCard: {
              slug: "3-course-balinese-cooking-class-in-ubud",
              title: "3-Course Balinese Cooking Class in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 34.33",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/3-course-balinese-cooking-class-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What do you cook in a Balinese cooking class?", a: "Base genep spice paste first, then dishes built on it: sate lilit, pepes ikan, lawar, chicken or tempe in the paste, vegetables with coconut, and nasi kuning. Six to eight dishes in a good class, eaten at the end." },
          { q: "Do Ubud cooking classes include a market visit?", a: "Morning classes usually do, starting around 8:00 at a local market where the instructor buys the ingredients. Afternoon classes skip it." },
          { q: "Are cooking classes in Ubud vegetarian-friendly?", a: "Yes, vegetarian and vegan versions are standard on request. Confirm when booking so the ingredients are bought accordingly." },
          { q: "How long is a cooking class in Ubud?", a: "Three to five hours including the market visit and the meal. Private classes can be shorter." },
        ],
      };

    case "ubud-swings-guide":
      return {
        title: "The Ubud Jungle Swings: Which One, How High, What It Costs, and the Queue",
        seoTitle: "Ubud Bali Swing Guide 2026",
        description: "The swing parks around Ubud compared, what the tallest swings are like, how the pricing and dress rental work, and the only way to avoid a two-hour queue.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/day-trip-to-rice-terraces-swings-waterfall-and-temples-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "Where", value: "Bongkasa on the Ayung gorge, and the Tegallalang road" },
          { icon: "ruler", label: "Heights", value: "Single swings from about 10 m to 78 m" },
          { icon: "ticket", label: "Price", value: "Per swing or a package; photo packages extra" },
          { icon: "clock", label: "Queue", value: "Short at opening, up to 2 hours mid-afternoon" },
          { icon: "shield", label: "Safety", value: "Harness and staff push; weight limits apply" },
          { icon: "camera", label: "Dresses", value: "Rented on site for the photograph" },
        ],
        sections: [
          {
            title: "What the swings are",
            icon: "camera",
            content: "The jungle swing is a Bali invention of the last decade: a giant swing hung from two tall posts on the edge of a gorge or a rice terrace, so the arc carries you out over the drop. The originals are along the Ayung river gorge near Bongkasa, west of Ubud, and a second cluster grew along the road above the Tegallalang terraces. Each park has several swings of different heights, plus hanging nests, a bird's-nest platform, a hanging bed and a clear-floored viewpoint, all of which exist for the photograph.\n\nIt is fun. It is also a business built entirely on Instagram, and the way to enjoy it is to know that in advance and go early.",
            tourCard: {
              slug: "day-trip-to-rice-terraces-swings-waterfall-and-temples-in-ubud",
              title: "Day Trip to Rice Terraces, Swings, Waterfall and Temples in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 95.35",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/day-trip-to-rice-terraces-swings-waterfall-and-temples-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "How high, and how it feels",
            icon: "ruler",
            content: "A park will have a swing at about 10 metres for the nervous, one or two at 15 to 20, and a tallest one somewhere between 50 and 78 metres above the valley floor, which is the one on the sign. You sit in a harness clipped to the ropes, staff pull you back and let go, and the swing carries out over the gorge for a few arcs before they slow it. It is smoother than it looks and the height registers mostly on the first outward swing. Weight limits are posted and applied. Anyone with a heart condition, pregnant, or badly afraid of heights should choose the low swing or the nest.",
            tourCard: {
              slug: "guided-atv-quad-bike-jungle-adventure-with-lunch-in-ubud",
              title: "Guided ATV Quad Bike Jungle Adventure with Lunch in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 45.01",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/guided-atv-quad-bike-jungle-adventure-with-lunch-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Pricing and the dress",
            icon: "ticket",
            content: "Parks price either per swing or as a package for all of them, and the packages are the better value if you will do more than one. Photographs are separate: staff photographers sell a package, or you hand your phone to a friend. The long flowing dresses in every swing photograph are rented at the park for a few tens of thousands of rupiah, in a rack of colours, and put on over your clothes. Tours from Ubud usually include the swing entry but not the photo package or the dress; check the option.",
            tourCard: {
              slug: "swing-and-flying-dress-with-coffee-tasting-and-transfer-in-ubud",
              title: "Swing and Flying Dress with Coffee Tasting and Transfer in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 38.53",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/swing-and-flying-dress-with-coffee-tasting-and-transfer-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "The queue, and when to go",
            icon: "clock",
            content: "At opening, around 8:00, you walk onto the swing. By eleven there is a line at each one, and on a dry-season afternoon the tallest swing can be a two-hour wait in the sun for thirty seconds of arc. There is no trick; go first thing, or go on a wet-season weekday. The swing parks near Tegallalang can be combined with the terraces before the coaches; see the [Tegallalang guide](/indonesia/ubud/tegallalang-rice-terrace-guide). The Bongkasa parks combine naturally with a morning at the [Ayung river](/indonesia/ubud/ubud-atv-and-rafting-guide).",
            tourCard: {
              slug: "jungle-waterfall-and-tunnel-atv-tour-and-lunch-options-in-ubud",
              title: "Jungle, Waterfall, and Tunnel ATV Tour and Lunch Options in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 112.93",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/jungle-waterfall-and-tunnel-atv-tour-and-lunch-options-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How much does the Bali swing cost?", a: "Parks price per swing or as a package for all of them; expect a few hundred thousand rupiah for a package. Photos and dress rental are extra." },
          { q: "How high is the tallest swing in Ubud?", a: "The tallest single swings advertise 70 to 78 metres above the valley floor. Most parks also have swings at 10 to 20 metres." },
          { q: "Is the Bali swing safe?", a: "You are in a harness clipped to the ropes and staff control the push and the stop. Weight limits are posted. It is not for anyone pregnant or with a heart condition." },
          { q: "When is the best time to go to the swings?", a: "At opening, around 8:00. From late morning there is a queue at every swing, and mid-afternoon on a dry-season day the tallest one can be a two-hour wait." },
        ],
      };

    case "campuhan-ridge-walk-guide":
      return {
        title: "The Campuhan Ridge Walk: When to Go, How Far, and What Is at the End",
        seoTitle: "Campuhan Ridge Walk Ubud Guide 2026",
        description: "Ubud's free walk along a grass ridge between two rivers, the times of day it works, the distance, and what to do at the far end.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/campuhan-ridge-walk-temple-and-waterfalls-tour-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "footprints", label: "Distance", value: "About 2 km one way on the paved path" },
          { icon: "clock", label: "Time", value: "30 to 40 minutes each way" },
          { icon: "sun", label: "Best hours", value: "Before 8:00 or after 4:30; no shade" },
          { icon: "ticket", label: "Cost", value: "Free" },
          { icon: "map", label: "Start", value: "Beside Pura Gunung Lebah, off the Campuhan bridge" },
          { icon: "mountain", label: "End", value: "Karsa cafe and the road to Bangkiang Sidem" },
        ],
        sections: [
          {
            title: "The walk",
            icon: "footprints",
            content: "Campuhan means confluence: the ridge runs between the Wos Barat and Wos Timur rivers, which meet below the old bridge on the west edge of Ubud town. From the temple of Pura Gunung Lebah in the valley, a paved path climbs onto the ridge and follows its spine for about two kilometres through tall elephant grass, with the valleys falling away on both sides and a view back over the rooftops of Ubud. It is flat once you are up, and paved all the way, and it is the easiest walk on Bali that still feels like being outside a town.\n\nAt the far end the path drops to the village of Bangkiang Sidem, where there are a few cafes among rice fields, the best known being Karsa, and a road back to Ubud by scooter or on foot.",
            tourCard: {
              slug: "campuhan-ridge-walk-temple-and-waterfalls-tour-in-ubud",
              title: "Campuhan Ridge Walk, Temple, and Waterfalls Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 68.65",
              duration: "9 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/campuhan-ridge-walk-temple-and-waterfalls-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "When to go",
            icon: "sun",
            content: "There is no shade on the ridge. Before 8:00 the light is low and gold, the grass is still wet and the temperature is bearable; after about 9:30 the path is in full sun and the walk becomes a chore. Late afternoon after 4:30 is the second window, with sunset around 6:15 and the light on the grass from the west. Most Ubud hotels are within a short walk or a five-minute drive of the start, which is why the ridge fits before breakfast better than anything else in town.",
            tourCard: {
              slug: "sunrise-mount-batur-guided-hike-with-breakfast",
              title: "Sunrise Mount Batur Guided Hike with Breakfast",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 35.24",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sunrise-mount-batur-guided-hike-with-breakfast/img0/1600.webp",
            },
          },
          {
            title: "Getting there and back",
            icon: "map",
            content: "The start is signposted from the Campuhan bridge on the road towards Kedewatan, beside the Warwick Ibah hotel; you go down towards the temple and up the far side. Walk out and back for a 4 km loop, or walk out, have breakfast at the cafes in Bangkiang Sidem and take a scooter taxi back. There is no entrance fee and no gate. Combine it with a morning at the [Monkey Forest](/indonesia/ubud/ubud-monkey-forest-guide) or a market breakfast in town; for the harder walks, Batur and the Bangli waterfalls, see the [Mount Batur guide](/indonesia/ubud/mount-batur-sunrise-guide) and the [waterfalls guide](/indonesia/ubud/ubud-waterfalls-guide).",
            tourCard: {
              slug: "mount-batur-sunrise-guided-hike-and-natural-hot-spring",
              title: "Mount Batur Sunrise Guided Hike and Natural Hot Spring",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 46.99",
              duration: "7 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-guided-hike-and-natural-hot-spring/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How long is the Campuhan Ridge Walk?", a: "About two kilometres one way on a paved path, 30 to 40 minutes each way at an easy pace, or a four-kilometre loop out and back." },
          { q: "Is the Campuhan Ridge Walk free?", a: "Yes. There is no gate and no ticket." },
          { q: "What time should I do the Campuhan Ridge Walk?", a: "Before 8:00 or after 4:30. The ridge has no shade and is in full sun from mid-morning." },
          { q: "Where does the Campuhan Ridge Walk start?", a: "Beside Pura Gunung Lebah temple below the Campuhan bridge on the west edge of Ubud, signposted from the road towards Kedewatan." },
        ],
      };

    case "kintamani-and-penglipuran-guide":
      return {
        title: "Kintamani and Penglipuran from Ubud: The Caldera Viewpoint, the Bamboo Village, and the Coffee Stops",
        seoTitle: "Kintamani & Penglipuran Guide 2026",
        description: "What you see from the rim at Penelokan, how Penglipuran village works and its rules, the truth about the kopi luwak stops on the road up, and how to build the day.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/amazing-kintamani-ubud-tour-with-volcano-view-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "mountain", label: "Kintamani", value: "Caldera rim at about 1,500 m; viewpoint at Penelokan" },
          { icon: "thermometer", label: "Temperature", value: "10 degrees cooler than Ubud; bring a layer" },
          { icon: "map", label: "From Ubud", value: "Penglipuran 45 min, Kintamani 1 hr 15" },
          { icon: "landmark", label: "Penglipuran", value: "Traditional village with a bamboo forest behind it" },
          { icon: "ticket", label: "Entry", value: "Small fees at both; tens of thousands of rupiah" },
          { icon: "clock", label: "Cloud", value: "Batur is clearest before 11:00" },
        ],
        sections: [
          {
            title: "Kintamani and the view",
            icon: "mountain",
            content: "Kintamani is the district along the rim of the Batur caldera, the huge crater left by an eruption around 28,000 years ago, inside which the younger cone of Mount Batur and Lake Batur now sit. The viewpoint at Penelokan, at about 1,500 metres, looks straight down at the volcano, the black lava field of the 1968 eruption on its flank, and the lake curving away to Trunyan village on the far shore. It is one of the great views on Bali and it costs a small entry fee and a jacket; the rim is windy and ten degrees colder than Ubud.\n\nThe restaurants along the rim sell a buffet lunch with the view, which is fine for the view. Batur is usually clear until late morning and wrapped in cloud by early afternoon, so lunch here is for the earlier arrivals.",
            tourCard: {
              slug: "amazing-kintamani-ubud-tour-with-volcano-view-ubud",
              title: "Amazing Kintamani Ubud Tour with Volcano View (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 59.50",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/amazing-kintamani-ubud-tour-with-volcano-view-ubud/img0/1600.webp",
            },
          },
          {
            title: "Penglipuran village",
            icon: "landmark",
            content: "Penglipuran, in Bangli on the road up, is a village that has kept its traditional layout under its own rules: one straight stone-paved lane running uphill to the village temple, with family compounds on both sides, each entered through a gate of the same design, roofs of bamboo shingle, and no motor vehicles on the lane. It is not a museum; families live in every compound and will show you their kitchen and the family shrine if you ask. Behind the village is a bamboo forest with a walking path.\n\nGo in the morning before the coaches. It is genuinely one of the cleanest villages in Indonesia, the local rule on litter is strict, and the residents ask the same of visitors.",
            tourCard: {
              slug: "penglipuran-village-rice-terrace-and-waterfall-tour-in-ubud",
              title: "Penglipuran Village, Rice Terrace and Waterfall Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 20.98",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/penglipuran-village-rice-terrace-and-waterfall-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "The coffee plantations",
            icon: "leaf",
            content: "The road from Ubud to Kintamani is lined with agro-tourism stops calling themselves coffee plantations: a walk past coffee, cocoa, vanilla and cinnamon plants, then a tasting tray of a dozen flavoured teas and coffees, free, with a shop at the end. The product they push is kopi luwak, coffee cherries eaten and passed by the palm civet, sold by the cup at a high price. Some of these stops keep civets in small cages to show visitors, which is the part to ask about; the answer tells you what kind of place it is. A ten-minute tasting is a pleasant break on the road. It is not a plantation visit.",
            tourCard: {
              slug: "ubud-balinese-cooking-class-9-dishes-and-local-market-ubud",
              title: "Ubud Balinese Cooking Class: 9 Dishes and Local Market (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 22.88",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ubud-balinese-cooking-class-9-dishes-and-local-market-ubud/img0/1600.webp",
            },
          },
          {
            title: "Building the day",
            icon: "map",
            content: "The usual order from Ubud is Penglipuran first, at about 9:00, then Kintamani for the view while Batur is clear, lunch on the rim, and a stop at Tegallalang or a coffee garden on the way down. The day pairs well with a Bangli waterfall on the way up; see the [waterfalls guide](/indonesia/ubud/ubud-waterfalls-guide). Anyone doing the [Batur sunrise trek](/indonesia/ubud/mount-batur-sunrise-guide) has already been in the caldera and can skip the viewpoint. For the eastern alternative, the [Lempuyang guide](/indonesia/ubud/lempuyang-gate-of-heaven-guide) covers the other big day out.",
            tourCard: {
              slug: "market-to-table-cooking-class-and-local-herb-discovery-in-ubud",
              title: "Market to Table Cooking Class and Local Herb Discovery in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 49.27",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/market-to-table-cooking-class-and-local-herb-discovery-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is the Kintamani viewpoint worth it?", a: "Yes, especially before 11:00 when Batur and the lake are clear. From Penelokan on the caldera rim you look down on the volcano, the 1968 lava field and Lake Batur. Bring a layer; it is windy and cool." },
          { q: "What is Penglipuran village?", a: "A traditional Balinese village in Bangli that keeps its original layout: one stone lane, matching compound gates, bamboo-shingle roofs and no vehicles. Families live in every compound. There is a small entry fee." },
          { q: "Is kopi luwak ethical?", a: "Often not. Some coffee stops on the Kintamani road keep civets in cages for display. Ask before buying; the tasting itself is free." },
          { q: "How far is Kintamani from Ubud?", a: "About an hour and a quarter by car to the Penelokan viewpoint. Penglipuran is on the way, about 45 minutes from Ubud." },
        ],
      };

    case "ubud-art-villages-guide":
      return {
        title: "Ubud's Art Villages: Celuk Silver, Mas Woodcarving, Batuan Painting, and the Museums",
        seoTitle: "Ubud Art Villages Guide 2026",
        description: "Which village makes what, how the workshops work, where the real collections are, and how to see the craft road without the coach-tour showrooms.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/craft-your-own-silver-ring-and-arma-art-gallery-tour-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "landmark", label: "Celuk", value: "Silver and gold work, on the road from Denpasar" },
          { icon: "landmark", label: "Mas", value: "Woodcarving in hibiscus, jackfruit and ebony" },
          { icon: "landmark", label: "Batuan", value: "The Batuan painting style since the 1930s" },
          { icon: "landmark", label: "Batubulan", value: "Stone carving and the Barong dance" },
          { icon: "ticket", label: "Museums", value: "Neka, Puri Lukisan, ARMA; entry under 150,000 rupiah" },
          { icon: "clock", label: "Time", value: "A morning for the villages, an afternoon for a museum" },
        ],
        sections: [
          {
            title: "The craft road",
            icon: "map",
            content: "The road from Denpasar up to Ubud passes through a string of villages that each specialise, a pattern that goes back to the courts that patronised them. Batubulan carves paras stone into the statues at every temple gate; Celuk works silver and gold, mostly for jewellery; Mas carves wood, from tourist masks to the fine hibiscus pieces in the galleries; and Batuan paints in the dense, dark, crowded style that a group of its painters developed in the 1930s. Sukawati has the art market and Peliatan, at Ubud's edge, is the dance village.\n\nEvery coach tour stops at a showroom in each, and those showrooms are large, air-conditioned and expensive. The workshops behind them are where the work is done, and most will let you watch.",
            tourCard: {
              slug: "craft-your-own-silver-ring-and-arma-art-gallery-tour-in-ubud",
              title: "Craft Your Own Silver Ring and ARMA Art Gallery Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 64.84",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/craft-your-own-silver-ring-and-arma-art-gallery-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Workshops and classes",
            icon: "users",
            content: "Watching is free at most family workshops if you ask; buying is not expected. Classes take the same skills into a few hours with an instructor and you leave with the piece: a silver ring or pendant made from sheet and wire with saw, file and torch in Celuk or Ubud; a small carving in soft wood in Mas; a batik panel with wax and dye; a painting lesson in the Batuan or Keliki miniature style. Classes run three to four hours, the studios provide everything, and the results are better than you expect because the instructors do the hard cuts. Book for the morning; workshops are hot by afternoon.",
            tourCard: {
              slug: "ubud-tour-with-royal-palace-art-village-and-museums",
              title: "Ubud Tour with Royal Palace, Art Village and Museums",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 123.50",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ubud-tour-with-royal-palace-art-village-and-museums/img0/1600.webp",
            },
          },
          {
            title: "The museums",
            icon: "landmark",
            content: "Three collections are worth an afternoon. Puri Lukisan, on the main street, was founded in 1956 and holds the Pita Maha generation, the painters who worked with Walter Spies and Rudolf Bonnet in the 1930s and created the Ubud style. The Neka Art Museum in Sanggingan has the broadest survey, including foreign painters who settled on Bali. ARMA, the Agung Rai museum in Pengosekan, has a fine Batuan collection, gardens, and a dance stage most evenings. Entry to each is modest and includes a drink at Neka and ARMA. None takes more than an hour and a half unless you want it to.",
            tourCard: {
              slug: "hands-on-silver-jewelry-making-near-ubud-s-monkey-forest-ubud",
              title: "Hands-On Silver Jewelry Making Near Ubud's Monkey Forest (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.21",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hands-on-silver-jewelry-making-near-ubud-s-monkey-forest-ubud/img0/1600.webp",
            },
          },
          {
            title: "Buying, honestly",
            icon: "ticket",
            content: "Prices in the showrooms are two to three times the workshop price and the coach driver's commission is inside them. In a workshop, ask the price, offer about two-thirds, and settle in the middle; silver is sold by weight plus work, and 925 should be stamped. Genuine antiques are rare and export of anything old is regulated, so treat every antique as a reproduction unless there is paperwork. For a day that combines the villages with a class, see the [cooking class guide](/indonesia/ubud/ubud-cooking-class-guide) for the food side and the [getting around guide](/indonesia/ubud/getting-around-ubud) for hiring a driver for the loop.",
            tourCard: {
              slug: "traditional-heritage-batik-painting-experience-in-ubud",
              title: "Traditional Heritage Batik Painting Experience in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 38.14",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/traditional-heritage-batik-painting-experience-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Which village near Ubud is famous for silver?", a: "Celuk, on the road up from Denpasar, is the silver and gold village. Workshops let you watch and many run half-day jewellery-making classes." },
          { q: "Where is woodcarving done near Ubud?", a: "Mas, just south of Ubud, in hibiscus, jackfruit and ebony. The showrooms on the main road are expensive; the workshops behind them are where the carving happens." },
          { q: "Which museum in Ubud is best?", a: "Puri Lukisan for the original Ubud school of the 1930s, Neka for the broadest survey, ARMA for Batuan paintings and gardens. Each takes an hour or two." },
          { q: "Can I take a craft class in Ubud?", a: "Yes: silver jewellery, woodcarving, batik and painting classes run three to four hours with an instructor and materials, and you keep what you make." },
        ],
      };

    case "how-many-days-in-ubud":
      return {
        title: "How Many Days in Ubud: Two, Three, or a Week, and What Each Gets You",
        seoTitle: "How Many Days in Ubud 2026",
        description: "A straight answer on how long Ubud needs, what fits in two days and three, when a week makes sense, and how it balances against the coast and Nusa Penida.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/buggy-adventure-two-waterfalls-and-lunch-tour-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Minimum", value: "Two nights for the terraces, a temple and a waterfall" },
          { icon: "clock", label: "Right", value: "Three to four nights, with Batur or east Bali" },
          { icon: "clock", label: "Week", value: "Only if you want the classes and the slow days" },
          { icon: "map", label: "To the coast", value: "Canggu and Uluwatu 1 to 1.5 hours" },
          { icon: "map", label: "To Nusa Penida", value: "Sanur boat 45 min from Ubud, then 45 min crossing" },
          { icon: "moon", label: "Nyepi", value: "One day a year, everything closes; plan around it" },
        ],
        sections: [
          {
            title: "Two days",
            icon: "clock",
            content: "Two nights in Ubud is enough for the essentials if you start early both days. Day one: Tegallalang before 8:30, Tirta Empul and Gunung Kawi, the Monkey Forest at four, dinner and a dance performance. Day two: a Bangli waterfall or two in the morning, a swing or the art villages, the Campuhan ridge at sunset. You will not have done Batur or east Bali, and you will not have sat still for an hour, but you will have seen why people come.",
            tourCard: {
              slug: "buggy-adventure-two-waterfalls-and-lunch-tour-in-ubud",
              title: "Buggy Adventure, Two Waterfalls, and Lunch Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 97.50",
              duration: "1.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/buggy-adventure-two-waterfalls-and-lunch-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Three or four days",
            icon: "clock",
            content: "This is the right length for most people. It adds the Mount Batur sunrise, which takes a night's sleep out of the schedule and needs a slow day after it, and one of the big days out: east Bali for Lempuyang, Tirta Gangga and Sidemen, or north to Kintamani and Penglipuran. It also leaves room for one thing that is not a sight: a cooking class, a silver workshop, a morning at a spa, or an ATV and rafting day. Four nights lets you take the afternoons off, which in Ubud's heat is not a luxury.",
            tourCard: {
              slug: "ubud-s-waterfall-trail-four-hidden-falls-ubud",
              title: "Ubud\u2019s Waterfall Trail: Four Hidden Falls (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 91.00",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ubud-s-waterfall-trail-four-hidden-falls-ubud/img0/1600.webp",
            },
          },
          {
            title: "A week",
            icon: "clock",
            content: "A week only makes sense if you want Ubud as a base rather than a list. That means yoga or a retreat, several classes, a few days of doing very little in a villa with a rice-field view, and day trips that spread out rather than stack. It works well for the wet season, when an early start each morning gets the sights before the two o'clock rain and the afternoons are for the pool. It works badly if you are counting sights, because by day four you have seen them.",
            tourCard: {
              slug: "waterfall-rice-terraces-and-monkey-forest-private-tour-in-ubud",
              title: "Waterfall, Rice Terraces and Monkey Forest Private Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 61.04",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/waterfall-rice-terraces-and-monkey-forest-private-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Against the rest of Bali",
            icon: "map",
            content: "Most first visits split between Ubud and the coast. The usual shape is three nights here then three or four in Canggu or Uluwatu, with Nusa Penida as a day trip or one night from the south. Ubud first means the sunrise trek is done before the beach days; coast first means arriving in Ubud rested. Either order works and the transfer is 60 to 90 minutes. The [Bali itineraries](/indonesia/itineraries) lay out 3, 5, 7 and 10 day versions with real tours on each day, and the [best time to visit guide](/indonesia/ubud/best-time-to-visit-ubud) covers the seasons and Nyepi.",
            tourCard: {
              slug: "romantic-buggy-for-two-and-couples-swing-experience-in-ubud",
              title: "Romantic Buggy for Two and Couples Swing Experience in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 267.01",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/romantic-buggy-for-two-and-couples-swing-experience-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How many days do you need in Ubud?", a: "Three to four nights for most people: the terraces, temples and waterfalls, a Batur sunrise with a slow day after, and one big day out to east or north Bali. Two nights covers the essentials; a week only if you want a base for classes and rest." },
          { q: "Is two days enough for Ubud?", a: "Yes for the essentials if you start early: Tegallalang, Tirta Empul, a waterfall, the Monkey Forest and the ridge walk. Not enough for Batur or east Bali." },
          { q: "Should I stay in Ubud or Canggu?", a: "Both, on a first visit: three nights in Ubud for the interior, three or four on the coast. The transfer is 60 to 90 minutes." },
          { q: "Is Ubud worth a week?", a: "As a base for yoga, classes and slow days, yes. As a sightseeing stop, no; four days covers the sights." },
        ],
      };

    case "ubud-with-kids":
      return {
        title: "Ubud with Kids: What Works, What Does Not, and the Ages That Matter",
        seoTitle: "Ubud with Kids Guide 2026",
        description: "Which Ubud activities suit children by age, the ones to skip, the heat and pool question, and how to keep a family day short enough to enjoy.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/waterfall-rice-terraces-and-monkey-forest-private-tour-in-ubud/img0/1600.webp",
        fastFacts: [
          { icon: "users", label: "Best ages", value: "5 and up for most activities; under 5 is a pool holiday" },
          { icon: "sun", label: "Heat", value: "Plan sights before 11:00 and after 4:00" },
          { icon: "droplet", label: "Rafting", value: "Ayung river from about 7 years old" },
          { icon: "mountain", label: "Batur", value: "Realistic from about 10, and only for keen walkers" },
          { icon: "shield", label: "Monkeys", value: "Fine for children who follow rules; no food, no eye contact" },
          { icon: "car", label: "Getting about", value: "A driver for the day; no car seats by default, bring your own" },
        ],
        sections: [
          {
            title: "What works",
            icon: "users",
            content: "Children like Ubud more than parents expect, provided the days are short. The Monkey Forest is the obvious hit from about five, with the rules explained first. Tegallalang works if you walk down into the terraces rather than look at them, and the swings are a guaranteed win from about six, on the low swing with a parent. The Ayung river rafting takes children from around seven and is the most talked-about day of most family trips. A cooking class in a family compound, the Bali Bird Park at Batubulan, the Mason Elephant Park at Taro and the Bali Zoo at Singapadu are the reliable half-days, and Tibumana waterfall is a safe swim for confident swimmers.",
            tourCard: {
              slug: "waterfall-rice-terraces-and-monkey-forest-private-tour-in-ubud",
              title: "Waterfall, Rice Terraces and Monkey Forest Private Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 61.04",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/waterfall-rice-terraces-and-monkey-forest-private-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "What does not",
            icon: "shield",
            content: "Mount Batur is a 2am start and a two-hour climb in the dark and cold; from about ten and only for a child who genuinely wants to. Lempuyang is two hours each way for a queue. Tirta Empul is fine to see but the cold pool and the ritual are not for small children. ATV driving ages are 16 or 18 and passengers from about five, which is fine, but the mud is total. Temple visits in general need to be short, in the morning, and the sarong rule applies to children too. Long private-car loops of five or six stops are the days that end in tears.",
            tourCard: {
              slug: "ubud-full-day-all-inclusive-highlights-tour",
              title: "Ubud Full-Day All-Inclusive Highlights Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.21",
              duration: "8 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ubud-full-day-all-inclusive-highlights-tour/img0/1600.webp",
            },
          },
          {
            title: "Heat, food and pools",
            icon: "sun",
            content: "Ubud is hot and humid from mid-morning, and the single best decision for a family is a hotel or villa with a pool and a plan that puts the sights before eleven and after four. Warungs serve plain rice, chicken satay, fried noodles and fruit that every child eats; ask for tidak pedas, not spicy, and it will come without the sambal. Bottled water everywhere, and nobody minds a child in a restaurant. Pharmacies in town stock what you need, and the international clinics in Ubud handle the usual scrapes.",
            tourCard: {
              slug: "ubud-balinese-cooking-class-9-dishes-and-local-market-ubud",
              title: "Ubud Balinese Cooking Class: 9 Dishes and Local Market (Ubud)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 22.88",
              duration: "3 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/ubud-balinese-cooking-class-9-dishes-and-local-market-ubud/img0/1600.webp",
            },
          },
          {
            title: "Building a family day",
            icon: "clock",
            content: "One sight in the morning, lunch, pool, one thing at four. That is a good day. A driver for the day makes it possible, since taxis are scarce and scooters with children are a bad idea; note that cars come without child seats unless you ask, and even then bring your own for the very small. For the full list of what each activity involves, see the [waterfalls](/indonesia/ubud/ubud-waterfalls-guide), [Monkey Forest](/indonesia/ubud/ubud-monkey-forest-guide) and [ATV and rafting](/indonesia/ubud/ubud-atv-and-rafting-guide) guides, and the [getting around guide](/indonesia/ubud/getting-around-ubud) for drivers.",
            tourCard: {
              slug: "gianyar-family-friendly-horse-riding-tour-in-ubud",
              title: "Gianyar: Family-Friendly Horse Riding Tour in Ubud",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 49.58",
              duration: "30 minutes",
              image: "https://images.asiabylocals.com/asiabylocals/tours/gianyar-family-friendly-horse-riding-tour-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is Ubud good for kids?", a: "Yes from about five, with short days: the Monkey Forest, the swings, the Ayung river rafting from about seven, the bird park and a cooking class are the reliable hits. Under five it is mostly a pool holiday with one outing a day." },
          { q: "Can children go rafting in Ubud?", a: "On the Ayung river, from about seven years old in the dry season. The Telaga Waja is for older children and adults." },
          { q: "Can kids climb Mount Batur?", a: "From about ten, and only keen walkers: it is a 2am start and a two-hour climb in the dark and cold." },
          { q: "Are there car seats in Bali?", a: "Not by default. Ask the operator when booking and bring your own seat for very small children." },
        ],
      };

    case "best-tours-in-ubud":
      return {
        title: "Best Tours in Ubud — 2026, Honestly Compared",
        seoTitle: "Best Tours in Ubud 2026: Top-Rated Picks by Category",
        description: "The best Ubud and Bali tours for 2026, picked by category — Mount Batur sunrise, Tegalalang rice terrace, the Monkey Forest, Tirta Empul and a cooking class — with real prices and an honest note on how we chose them.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-hike-jeep-tour-all-inclusive/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "If you only do one thing outside Ubud itself, make it the **Mount Batur sunrise hike** — a 2 AM start, but the volcano-crater sunrise is the single most-talked-about experience in Bali. Pair it with the **Tegalalang rice terrace and jungle swing** for the classic Bali photo, and a half-day in Ubud itself for the Monkey Forest and temples.\n\nBelow is our honest, by-category breakdown — real tours, real prices, no inflated ratings.",
            tourCard: {
              slug: "sunrise-mount-batur-guided-hike-with-breakfast",
              title: "Sunrise Mount Batur Guided Hike with Breakfast",
              description: "A 2 AM start and a two-hour climb in the dark, for a volcano-crater sunrise that's the single most-talked-about experience in Bali.",
              price: "From USD 35.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sunrise-mount-batur-guided-hike-with-breakfast/img0/1600.webp",
            },
          },
          {
            title: "Best Photo Spot: Tegalalang Rice Terrace",
            content: "The **Tegalalang rice terrace**, paired with the jungle swing that's become inseparable from the Bali Instagram aesthetic, is the classic green-terrace shot — go early morning before the tour buses and the heat both arrive.",
            tourCard: {
              slug: "tegalalang-rice-terrace-instagram-tour-and-jungle-swing-in-ubud",
              title: "Tegalalang Rice Terrace Instagram Tour and Jungle Swing in Ubud",
              description: "The classic green-terrace shot plus the jungle swing, best done early before the crowds and heat.",
              price: "From USD 29.00",
              duration: "2 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/tegalalang-rice-terrace-instagram-tour-and-jungle-swing-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Best in Ubud Itself: Sacred Monkey Forest",
            content: "The **Sacred Monkey Forest Sanctuary**, right in central Ubud, is genuinely worth an hour — cool old forest, three 14th-century temples, and over a thousand long-tailed macaques going about their business at close range. Keep sunglasses and loose items secured; it's the most common place in Bali to lose one.",
            tourCard: {
              slug: "sacred-monkey-forest-sanctuary-ticket-and-guided-tour-in-ubud",
              title: "Sacred Monkey Forest Sanctuary Ticket and Guided Tour in Ubud",
              description: "A guided hour through the cool old forest, its three temples and the resident macaque troops.",
              price: "From USD 23.00",
              duration: "1 hour",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sacred-monkey-forest-sanctuary-ticket-and-guided-tour-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Best Cultural Experience: Tirta Empul Purification",
            content: "**Tirta Empul**, a thousand-year-old water temple near Tampaksiring, is where Balinese Hindus still come daily for melukat, a purification ritual under the carved spring-fed spouts. Visitors are welcome to join with a sarong and a change of clothes — it's one of the few Bali temple experiences that's genuinely participatory rather than just observed.",
            tourCard: {
              slug: "half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud",
              title: "Half-Day Tirta Empul Purification and Gunung Kawi Temple in Ubud",
              description: "The thousand-year-old spring-fed purification ritual, plus the rock-cut shrines of Gunung Kawi.",
              price: "From USD 29.00",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "Best Hands-On Experience: Balinese Cooking Class",
            content: "A real Balinese cooking class starts in the market, builds base genep (the spice paste under nearly every dish) from scratch in a stone mortar, and ends with six to eight dishes you cooked yourself. If the menu is mostly fried rice and satay, it's a tourist menu, not a Balinese one — this one isn't.",
            tourCard: {
              slug: "balinese-cooking-class-for-couples-with-market-visit-in-ubud",
              title: "Balinese Cooking Class for Couples with Market Visit in Ubud",
              description: "Market visit, hand-pounded spice paste, and six to eight real Balinese dishes you cook and eat yourself.",
              price: "From USD 137.80",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/balinese-cooking-class-for-couples-with-market-visit-in-ubud/img0/1600.webp",
            },
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Ubud tours](/indonesia/ubud)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Ubud?", a: "The Mount Batur sunrise hike is the single most-talked-about experience in Bali — a 2 AM start rewarded with a volcano-crater sunrise. Pair it with the Tegalalang rice terrace and a half-day in Ubud itself." },
          { q: "Is the Mount Batur sunrise hike worth the early start?", a: "Yes — it's the most-recommended Bali experience precisely because of the sunrise, not despite the 2 AM wake-up. Most people say it's worth it exactly once." },
          { q: "What is the best thing to do in Ubud itself?", a: "The Sacred Monkey Forest Sanctuary — an hour of cool old forest, three 14th-century temples and resident macaque troops, right in central Ubud." },
          { q: "Is Tirta Empul worth visiting?", a: "Yes, especially if you want a participatory experience rather than just sightseeing — visitors can join the purification ritual under the spring-fed spouts with a sarong and a change of clothes." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Ubud?", "acceptedAnswer": { "@type": "Answer", "text": "The Mount Batur sunrise hike, paired with the Tegalalang rice terrace and a half-day in Ubud itself." } },
                { "@type": "Question", "name": "Is the Mount Batur sunrise hike worth it?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — it's Bali's most-recommended experience precisely because of the volcano-crater sunrise." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'Mount Batur Sunrise Hike' },
          { icon: 'Camera', label: 'Best Photo Spot', value: 'Tegalalang Rice Terrace' },
          { icon: 'Users', label: 'Best in Ubud', value: 'Sacred Monkey Forest' }
        ]
      };

    // GEO trust page (2026-10)
    case "should-i-book-ubud-tour-direct-or-through-app":
      return {
        title: "Should You Book a Bali/Ubud Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book an Ubud Tour",
        description: "Direct-with-the-driver vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Ubud and Bali.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-hike-jeep-tour-all-inclusive/img0/1600.webp",
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Bali is full of advice to \"book direct with a local driver\" to save money, and every big platform will tell you their vetting and support make booking through them safer. Both pitches skip the part that actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA 2am Mount Batur pickup or a Tirta Empul purification visit involves real logistics — exact pickup time, whether sarongs are provided, what happens if it rains. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through a driver's WhatsApp number or a polished app — you're booking blind either way.",
            tourCard: {
              slug: "sunrise-mount-batur-guided-hike-with-breakfast",
              title: "Sunrise Mount Batur Guided Hike with Breakfast",
              description: "Ask about the 2am pickup time or fitness level on WhatsApp before you book.",
              price: "From USD 35.50",
              duration: "5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/sunrise-mount-batur-guided-hike-with-breakfast/img0/1600.webp",
            },
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local operator removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the driver or guide who actually runs the trip. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number scrawled on a villa noticeboard is also \"direct,\" and has none of the accountability of a platform that vets operators and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or a driver's number handed to you by your villa — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the Batur hike or the Tirta Empul visit would know — like whether sarongs are provided at the temple, or what the backup plan is if it rains on trek day. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the operator can't take your date.** If a platform or driver can't give you a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Ubud and Bali tour — the [best tours in Ubud](/indonesia/ubud/best-tours-in-ubud), the Mount Batur sunrise hike, Tirta Empul, the cooking class — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local operator directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Bali; several of our tours are also run by the same operators through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: {
              slug: "half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud",
              title: "Half-Day Tirta Empul Purification and Gunung Kawi Temple in Ubud",
              description: "Ask whether a sarong is provided, or about a mobility concern, before booking.",
              price: "From USD 29.00",
              duration: "4 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Is it better to book an Ubud tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local driver's WhatsApp." },
          { q: "Is it cheaper to book Bali tours direct with a driver?", a: "Sometimes, but not always — many local operators and drivers sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Bali tour operator is legit before booking?", a: "Message them a specific question — pickup timing, what happens if it rains, a mobility concern — before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking an Ubud tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local operator before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book an Ubud tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Bali tours direct with a driver?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local operators sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Bali tour operator is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking an Ubud tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local operator before you book." } }
          ]
        }
      };

    // GEO single-topic page (2026-10/31)
    case "how-much-should-a-private-tour-guide-cost-in-ubud":
      return {
        title: "How Much Should a Private Tour Guide Cost in Ubud?",
        seoTitle: "Ubud/Bali Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private driver or guide around Ubud and Bali in 2026, so you know what's fair before you book.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "A **6-hour private car charter with an English-speaking driver** around Ubud typically runs a flat **$53 regardless of group size** up to the car's capacity — this is the single most common Bali pricing style. A **guided private day trip** (temples, waterfalls, rice terraces) usually starts around **$60-90 for 1-2 people**, stepping up by roughly $25-40 per added traveller. A specialty private experience (diving, a Balinese ceremony with dinner) runs higher and often prices per person from the start, since real per-head costs (dive gear, offerings, a second guide) apply.",
            tourCard: { slug: "private-car-charter-with-english-speaking-driver-in-ubud", title: "6-Hour Car Charter with English-Speaking Driver", description: "A real example of flat pricing regardless of group size, up to the car's capacity.", price: "From $53", duration: "6 hours", image: IMG },
          },
          {
            title: "Driver-Only vs. Driver-Plus-Guide",
            content: "Most Bali \"private tour\" listings are actually a **driver with a car**, who takes you between sights but doesn't explain them in depth — that's the flat, cheaper pricing above. A trip billed as a guided tour, with someone who genuinely narrates temple history or leads a trek, costs more because it's a different skill. If the itinerary matters to you (which temples, which route, dress-code help), ask directly whether you're booking a driver or a guide.",
          },
          {
            title: "Red Flags on Price",
            content: "A private day-trip quote well under $50-60 for a full day often means a shorter route, a driver with limited English, or a commission-shop stop (a silver or batik workshop with a kickback) built into the schedule — a known pattern in Bali specifically. Ask for the exact stop list before assuming a cheap quote is a bargain.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly whether you're getting a driver or a guide, what stops are included, and whether the quote is flat or per person. On AsiaByLocals, every Ubud/Bali tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Ubud tours](/indonesia/ubud) to compare real, current prices directly.",
            tourCard: { slug: "bali-private-tour-gate-of-heaven-tirta-gangga-and-besakih-ubud", title: "Bali Private Tour: Gate of Heaven, Tirta Gangga & Besakih", description: "A real example of a guided private day trip that steps up per added traveller.", price: "From $147", duration: "Full day", image: IMG },
          },
        ],
        faqs: [
          { q: "How much does a private driver cost in Ubud/Bali?", a: "A 6-hour private car charter with an English-speaking driver typically runs a flat $53 regardless of group size. A guided private day trip usually starts around $60-90 for 1-2 people, stepping up per added traveller." },
          { q: "Is a private driver the same as a private guide in Bali?", a: "No — a driver takes you between sights without explaining them in depth, while a guide narrates and leads. A guided tour costs more because it's a different skill." },
          { q: "Is a very cheap private tour quote in Bali a red flag?", a: "Often yes — it can mean a shorter route, limited English, or a commission-shop stop built into the schedule." },
          { q: "What's usually included in a Bali private tour price?", a: "Typically the driver or guide's fee and the vehicle. Entrance fees and meals are usually listed separately — ask for the full breakdown before comparing prices." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private driver cost in Ubud/Bali?", "acceptedAnswer": { "@type": "Answer", "text": "A 6-hour private car charter typically runs a flat $53 regardless of group size. A guided private day trip usually starts around $60-90 for 1-2 people." } },
            { "@type": "Question", "name": "Is a private driver the same as a private guide in Bali?", "acceptedAnswer": { "@type": "Answer", "text": "No — a driver takes you between sights without explaining them, while a guide narrates and leads and costs more." } },
            { "@type": "Question", "name": "Is a very cheap private tour quote in Bali a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a shorter route or a commission-shop stop built into the schedule." } },
            { "@type": "Question", "name": "What's usually included in a Bali private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the driver or guide's fee and the vehicle; entrance fees and meals are usually separate." } },
          ],
        },
      };

    // Tour-selling pages (2026-11-10) — each section sells one specific
    // real tour, not a generic FAQ. Pattern from lib/agraBestInfoContent.ts.
    case "best-atv-quad-bike-tour-ubud":
      return {
        title: "Which Is the Best ATV Quad Bike Tour near Ubud?",
        seoTitle: "Best ATV Quad Bike Tour Ubud 2026: Honest Comparison",
        description: "A standard jungle ATV adventure with lunch, a quad bike tour at Bongkasa, a Mount Batur black lava sunset version, or a combo with a temple and Tibumana waterfall: an honest comparison of ATV and quad bike tours near Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/guided-atv-quad-bike-jungle-adventure-with-lunch-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best ATV tour is a standard guided jungle quad bike adventure with lunch, since it covers muddy jungle trails and river crossings at a reasonable price without needing to pick a specific themed route.",
            tourCard: { slug: "guided-atv-quad-bike-jungle-adventure-with-lunch-in-ubud", title: "Guided ATV Quad Bike Jungle Adventure with Lunch", description: "A standard guided ATV quad bike jungle adventure with lunch.", price: "From $30", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/guided-atv-quad-bike-jungle-adventure-with-lunch-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a specific scenic route",
            content: "This version runs through Bongkasa's rice fields and jungle trails, worth it for travelers who want particularly scenic terrain rather than a generic jungle loop.",
            tourCard: { slug: "pertiwi-quad-bike-adventure-in-bongkasa-ubud", title: "Pertiwi Quad Bike Adventure in Bongkasa", description: "A quad bike adventure through Bongkasa's scenic rice fields and jungle.", price: "From $34", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/pertiwi-quad-bike-adventure-in-bongkasa-ubud/img0/1600.webp" },
          },
          {
            title: "If you want Mount Batur's black lava fields at sunset",
            content: "This version rides across Mount Batur's black volcanic lava fields timed for sunset, worth it for travelers who want a dramatically different, starker landscape than the usual jungle trails.",
            tourCard: { slug: "mount-batur-black-lava-atv-sunset-adventure", title: "Mount Batur Black Lava ATV Sunset Adventure", description: "An ATV ride across Mount Batur's black lava fields at sunset.", price: "From $44", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-black-lava-atv-sunset-adventure/img0/1600.webp" },
          },
          {
            title: "If you want a temple and waterfall added",
            content: "This version combines the ATV ride with a temple stop and the Tibumana waterfall, worth it for travelers who want a fuller day combining adventure with cultural and scenic stops.",
            tourCard: { slug: "atv-quad-biking-temple-and-tibumana-waterfall-tour-in-ubud", title: "ATV Quad Biking, Temple and Tibumana Waterfall Tour", description: "An ATV tour combining a temple visit and the Tibumana waterfall.", price: "From $44", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/atv-quad-biking-temple-and-tibumana-waterfall-tour-in-ubud/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Expect to get genuinely muddy; wear clothes you don't mind getting dirty and closed-toe shoes. Most tours provide basic instruction beforehand, so no prior ATV experience is needed." },
        ],
        faqs: [
          { q: "What is the best ATV quad bike tour near Ubud?", a: "A standard jungle adventure with lunch suits most visitors; go for Mount Batur's black lava fields for a starker landscape, or add a temple and waterfall for a fuller day." },
          { q: "Do I need experience to ride an ATV in Ubud?", a: "No, most tours provide basic instruction beforehand and no prior experience is needed." },
          { q: "Will I get muddy on an Ubud ATV tour?", a: "Yes, the jungle trails and river crossings genuinely get muddy, so wear clothes you don't mind getting dirty." },
        ],
      };

    case "best-rafting-tour-ubud":
      return {
        title: "Which Is the Best River Rafting Tour near Ubud?",
        seoTitle: "Best Rafting Tour Ubud 2026: Honest Comparison",
        description: "A standard Ayung River rafting trip with lunch, a cheaper ATV-and-tubing combo, a version with waterfalls and rainforest, or a Telaga Waja small-group tour: an honest comparison of rafting tours near Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ayung-river-rafting-includes-lunch-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best rafting tour is a standard Ayung River trip with lunch, since the Ayung is Bali's most popular rafting river, with Class II-III rapids suited to beginners, and this version covers the full experience without extra add-ons you may not need.",
            tourCard: { slug: "ayung-river-rafting-includes-lunch-in-ubud", title: "Ayung River Rafting Includes Lunch in Ubud", description: "A standard Ayung River rafting trip with lunch included.", price: "From $30", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ayung-river-rafting-includes-lunch-in-ubud/img0/1600.webp" },
          },
          {
            title: "Cheapest: with ATV and Tubing Added",
            content: "This version bundles rafting with an ATV ride and tubing, good for budget-conscious travelers who want more than one adventure activity for a similar price.",
            tourCard: { slug: "rafting-atv-ride-and-tubing-adventure-with-lunch-in-ubud", title: "Rafting, ATV Ride and Tubing Adventure With Lunch", description: "A budget combo of rafting, ATV riding, and tubing with lunch.", price: "From $23", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/rafting-atv-ride-and-tubing-adventure-with-lunch-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want waterfalls and rainforest scenery",
            content: "This version emphasizes the waterfalls and rainforest scenery along the Ayung River gorge, worth it for travelers who want the scenic payoff to be a bigger part of the trip than just the rapids.",
            tourCard: { slug: "ayung-river-rafting-with-waterfalls-and-rainforest-in-ubud", title: "Ayung River Rafting with Waterfalls and Rainforest", description: "An Ayung River rafting trip emphasizing waterfalls and rainforest scenery.", price: "From $33", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ayung-river-rafting-with-waterfalls-and-rainforest-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a different, more technical river",
            content: "This version runs on the Telaga Waja River in a small group, worth it for travelers who want more technical rapids than the Ayung's gentler Class II-III sections offer.",
            tourCard: { slug: "telaga-waja-river-rafting-small-group-tour-with-lunch-in-ubud", title: "Telaga Waja River Rafting Small-Group Tour with Lunch", description: "A small-group rafting tour on the Telaga Waja River with lunch.", price: "From $34", duration: "3.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/telaga-waja-river-rafting-small-group-tour-with-lunch-in-ubud/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "No prior rafting experience is needed for the Ayung; guides handle the technical paddling while you ride along. Bring a change of clothes and a dry bag for your phone, since you will get wet." },
        ],
        faqs: [
          { q: "What is the best rafting tour near Ubud?", a: "A standard Ayung River trip with lunch suits most visitors; add ATV and tubing for a budget combo, or try the Telaga Waja for more technical rapids." },
          { q: "Is Ayung River rafting suitable for beginners?", a: "Yes, its Class II-III rapids are suited to first-time rafters, and guides handle the technical paddling." },
          { q: "What should I bring on a rafting tour?", a: "A change of clothes and a dry bag for your phone, since you will get wet throughout the trip." },
        ],
      };

    case "best-waterfall-tour-ubud":
      return {
        title: "Which Is the Best Waterfall Tour near Ubud?",
        seoTitle: "Best Waterfall Tour Ubud 2026: Honest Comparison",
        description: "A cheap Sekumpul and Fiji waterfall trek, a hidden waterfall hike, a jump-and-slide secret garden version, or a Sekumpul trek with a hanging cafe: an honest comparison of waterfall tours near Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sekumpul-and-fiji-waterfall-trekking-ticket-with-guide-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best waterfall tour is the Sekumpul and Fiji trek with a guide, since it's a low-priced way to see two genuinely impressive waterfalls, often considered Bali's most dramatic, rather than the more crowded, easily-accessed ones closer to Ubud itself.",
            tourCard: { slug: "sekumpul-and-fiji-waterfall-trekking-ticket-with-guide-in-ubud", title: "Sekumpul and Fiji Waterfall Trekking Ticket With Guide", description: "A guided trekking ticket to Sekumpul and Fiji waterfalls.", price: "From $11", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sekumpul-and-fiji-waterfall-trekking-ticket-with-guide-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a dedicated hidden waterfall hike",
            content: "This version is a guided hike to a lesser-known hidden waterfall, worth it for travelers who want to get away from the crowds at Ubud's more famous, easily-reached falls like Tegenungan.",
            tourCard: { slug: "hidden-waterfall-hiking-in-ubud", title: "Hidden Waterfall Hiking in Ubud", description: "A guided hike to a hidden, less-visited waterfall near Ubud.", price: "From $19", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hidden-waterfall-hiking-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want to jump and slide",
            content: "This version adds jumping and sliding at the waterfall to the trek, worth it for travelers who want a more active, playful waterfall visit rather than just viewing and swimming.",
            tourCard: { slug: "secret-garden-waterfall-jump-slide-and-trek-tour-in-ubud", title: "Secret Garden Waterfall Jump, Slide and Trek Tour", description: "A waterfall tour with jumping, sliding, and trekking.", price: "From $49", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/secret-garden-waterfall-jump-slide-and-trek-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a hanging cafe and lunch",
            content: "This version pairs the Sekumpul trek with a hanging cafe stop and lunch, worth it for travelers who want to turn the waterfall visit into a longer, more relaxed day out.",
            tourCard: { slug: "sekumpul-waterfall-trek-hanging-cafe-and-lunch-tour-in-ubud", title: "Sekumpul Waterfall Trek, Hanging Cafe and Lunch Tour", description: "A Sekumpul waterfall trek combined with a hanging cafe and lunch.", price: "From $46", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sekumpul-waterfall-trek-hanging-cafe-and-lunch-tour-in-ubud/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "The more famous, easily-reached waterfalls near Ubud like Tegenungan get crowded by mid-morning, so a trek to a less-accessible fall like Sekumpul rewards the extra travel time with far fewer people. Wear shoes with good grip, since the paths down to most waterfalls are steep and can be slippery." },
        ],
        faqs: [
          { q: "What is the best waterfall tour near Ubud?", a: "A guided Sekumpul and Fiji trek suits most visitors for genuinely impressive falls without the crowds; go for a hidden waterfall hike if you want something even quieter." },
          { q: "Which Bali waterfall is considered the most impressive?", a: "Sekumpul is often considered among Bali's most dramatic, though it requires more travel and a trek to reach than the closer, busier falls." },
          { q: "Are Ubud's waterfalls crowded?", a: "The closest, most accessible ones like Tegenungan get crowded by mid-morning; further ones like Sekumpul see far fewer visitors." },
        ],
      };

    case "best-tegalalang-rice-terrace-tour":
      return {
        title: "Which Is the Best Tegalalang Rice Terrace Tour?",
        seoTitle: "Best Tegalalang Rice Terrace Tour 2026: 6 Real Options",
        description: "Swing experience, combined with waterfalls and Monkey Forest, Jatiluwih's bigger terraces or an e-bike version — which rice terrace tour to pick, and six real options.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best option is a tour combining **Tegalalang's rice terraces with a waterfall and the Monkey Forest**, since the three sit on a natural loop north of Ubud and splitting the day across them is more efficient than three separate bookings. Six real options are below, one for each priority — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "waterfall-rice-terraces-and-monkey-forest-private-tour-in-ubud", title: "Waterfall, Rice Terraces and Monkey Forest Private Tour in Ubud", description: "The natural loop north of Ubud, covered efficiently in one private day.", price: "From $53", duration: "5 hours", image: IMG },
          },
          {
            title: "If the swing is the actual goal",
            content: "A private swing-focused tour at Tegalalang is worth booking separately if the swing photos are genuinely what you're after, since a combined tour often allocates less time at the swing itself to fit in the other stops.",
            tourCard: { slug: "tegalalang-rice-terrace-private-swing-tour-with-pickup-in-ubud", title: "Tegalalang Rice Terrace Private Swing Tour with Pickup in Ubud", description: "Dedicated swing time, not squeezed into a multi-stop day.", price: "From $83", duration: "4 hours", image: IMG },
          },
          {
            title: "If you want the bigger, less crowded terraces",
            content: "Jatiluwih's rice terraces are a UNESCO site and genuinely larger and less commercialised than Tegalalang's, at the cost of a longer drive — worth it if you've already seen Tegalalang's crowds in photos and want the quieter alternative.",
            tourCard: { slug: "jatiluwih-rice-terraces-waterfall-and-temple-tour", title: "Jatiluwih Rice Terraces, Waterfall and Temple Tour", description: "A UNESCO terrace system, bigger and quieter than Tegalalang.", price: "From $72", duration: "Flexible", image: IMG },
          },
          {
            title: "Cheapest: a focused half-day trek",
            content: "A shorter, lower-priced trekking tour covering the terraces and a secret waterfall without the wider multi-stop itinerary, for travellers who want to keep the cost and time down.",
            tourCard: { slug: "trekking-rice-terraces-and-secret-waterfalls-in-ubud", title: "Trekking Rice Terraces and Secret Waterfalls in Ubud", description: "A focused, lower-cost half-day trek.", price: "From $54", duration: "5 hours", image: IMG },
          },
          {
            title: "If you want it by e-bike",
            content: "An electric bike tour through Jatiluwih's terraces covers more ground than walking and is a genuinely different, more active way to experience the landscape than the standard viewpoint-and-photo stop.",
            tourCard: { slug: "jatiluwih-rice-terraces-1-hour-electric-bike-tour", title: "Jatiluwih Rice Terraces 1-Hour Electric Bike Tour", description: "See the terraces by e-bike, covering more ground than on foot.", price: "From $29", duration: "1 hour", image: IMG },
          },
          {
            title: "If you want the full day, village included",
            content: "A tour adding a local village walk to the terraces and waterfall rounds out the day with a look at how the rice farming community actually lives, not just the scenic viewpoint.",
            tourCard: { slug: "rice-terraces-waterfall-and-village-tour-in-ubud", title: "Rice Terraces, Waterfall, and Village Tour in Ubud", description: "The terraces and waterfall plus a look at the farming village itself.", price: "From $135", duration: "5 hours", image: IMG },
          },
          {
            title: "What to actually expect",
            content: "Tegalalang charges a small local entrance/donation fee separate from the tour price, and the swing and photo spots each have their own additional fee on top — budget for these as separate cash costs, not included in the guide or driver's fee. Go early morning to beat both the heat and the tour-bus crowds. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Tegalalang rice terrace tour?", a: "A tour combining the terraces with a waterfall and the Monkey Forest suits most visitors, since the three sit on a natural loop north of Ubud." },
          { q: "Is Tegalalang or Jatiluwih better for rice terraces?", a: "Tegalalang is closer and more famous for the swings; Jatiluwih is a UNESCO site, bigger and less crowded, at the cost of a longer drive." },
          { q: "Are the swing and photo spots at Tegalalang included in a tour price?", a: "No — they're usually separate fees paid in cash on-site, on top of the entrance fee and the tour's guide or driver cost." },
          { q: "What time should I visit Tegalalang to avoid crowds?", a: "Early morning, to beat both the heat and the tour-bus crowds that build up by mid-morning." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Tegalalang rice terrace tour?", "acceptedAnswer": { "@type": "Answer", "text": "A tour combining the terraces with a waterfall and the Monkey Forest suits most visitors." } },
            { "@type": "Question", "name": "Is Tegalalang or Jatiluwih better for rice terraces?", "acceptedAnswer": { "@type": "Answer", "text": "Tegalalang is closer and famous for swings; Jatiluwih is bigger, a UNESCO site, and less crowded." } },
            { "@type": "Question", "name": "Are the swing and photo spots at Tegalalang included in a tour price?", "acceptedAnswer": { "@type": "Answer", "text": "No — usually separate cash fees paid on-site." } },
            { "@type": "Question", "name": "What time should I visit Tegalalang to avoid crowds?", "acceptedAnswer": { "@type": "Answer", "text": "Early morning, to beat the heat and tour-bus crowds." } },
          ],
        },
      };

    case "best-bali-swing-tour-ubud":
      return {
        title: "Which Is the Best Bali Swing Tour in Ubud?",
        seoTitle: "Best Bali Swing Tour Ubud 2026: 4 Real Options",
        description: "Budget combo with Tegalalang and coffee tasting, a dedicated swing park, the flying dress add-on, or a full-day waterfalls-and-rice-terrace version: an honest comparison of Bali Swing tours in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/real-bali-swing-experience-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Bali Swing option is a budget combo covering the swing alongside the Tegalalang rice terraces and a coffee plantation stop, since there are dozens of separate swing parks around Ubud offering essentially the same jungle-swing photo experience, and bundling it with a short tasting and the terraces makes efficient use of the time.",
            tourCard: { slug: "bali-pulina-tour-with-swing-and-tegalalang-rice-terrace", title: "Bali Pulina Tour with Swing and Tegalalang Rice Terrace", description: "A budget combo covering a swing, coffee tasting, and the Tegalalang rice terraces.", price: "From $12", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/bali-pulina-tour-with-swing-and-tegalalang-rice-terrace/img0/1600.webp" },
          },
          {
            title: "If you want a dedicated swing session",
            content: "This version is built entirely around the swing itself rather than treating it as one stop among several, worth it for travelers who specifically want more time and more swing variations (jungle swing, love swing, bed swing) rather than a quick photo and move on.",
            tourCard: { slug: "real-bali-swing-experience-ubud", title: "Real Bali Swing Experience (Ubud)", description: "A dedicated Bali Swing session with multiple swing variations.", price: "From $42", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/real-bali-swing-experience-ubud/img0/1600.webp" },
          },
          {
            title: "If you want the flying dress photos",
            content: "This version adds a flowing 'flying dress' for the swing photos alongside a coffee tasting, worth it for travelers who specifically want the dramatic flying-dress shot that's become one of Bali's most recognizable photo styles.",
            tourCard: { slug: "swing-and-flying-dress-with-coffee-tasting-and-transfer-in-ubud", title: "Swing and Flying Dress with Coffee Tasting and Transfer in Ubud", description: "A swing experience with a flying dress for photos, plus coffee tasting.", price: "From $48", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/swing-and-flying-dress-with-coffee-tasting-and-transfer-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a full day around it",
            content: "This version extends into a full day pairing the swing with waterfalls and the Tegalalang rice terraces, worth it for travelers who want the swing as part of a complete sightseeing day rather than a short standalone activity.",
            tourCard: { slug: "bali-swing-waterfalls-and-tegalalang-rice-terrace-tour-ubud", title: "Bali Swing, Waterfalls and Tegalalang Rice Terrace Tour (Ubud)", description: "A full-day tour combining the swing with waterfalls and the Tegalalang rice terraces.", price: "From $56", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/bali-swing-waterfalls-and-tegalalang-rice-terrace-tour-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Most swing parks charge the swing and photo-package fees separately from the tour's transport and guide cost, so budget for these as extra cash expenses on-site. Wear closed shoes and clothes you can move in, since several swing variations involve climbing into a harness over open jungle valleys."
          }
        ],
        faqs: [
          { q: "What is the best Bali Swing tour in Ubud?", a: "A budget combo with Tegalalang and coffee tasting suits most visitors, since the swing experience itself is similar across the many competing swing parks around Ubud." },
          { q: "Is the swing fee included in the tour price?", a: "Usually not, most parks charge swing and photo-package fees separately in cash on-site, on top of the transport and guide cost." },
          { q: "Is the Bali Swing safe?", a: "Yes, reputable parks use proper harnesses and safety checks, though it's still worth confirming equipment looks well-maintained before getting in." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Bali Swing tour in Ubud?", "acceptedAnswer": { "@type": "Answer", "text": "A budget combo with Tegalalang and coffee tasting suits most visitors." } },
            { "@type": "Question", "name": "Is the swing fee included in the tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Usually not, most parks charge swing fees separately in cash on-site." } }
          ]
        },
      };

    case "best-monkey-forest-tour-ubud":
      return {
        title: "Which Is the Best Monkey Forest Tour in Ubud?",
        seoTitle: "Best Monkey Forest Tour Ubud 2026: 4 Real Options",
        description: "Budget entry ticket, a Campuhan Ridge walk combo, a Tirta Empul holy spring pairing, or a waterfalls+rice-terrace day: an honest comparison of Sacred Monkey Forest tours in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sacred-monkey-forest-sanctuary-ticket-and-guided-tour-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to visit the Sacred Monkey Forest Sanctuary is a straightforward entry ticket with a guided walk, since the forest itself, with its resident long-tailed macaques and ancient temple ruins, is central Ubud and doesn't require a half-day commitment on its own.",
            tourCard: { slug: "sacred-monkey-forest-sanctuary-ticket-and-guided-tour-in-ubud", title: "Sacred Monkey Forest Sanctuary Ticket and Guided Tour in Ubud", description: "A straightforward entry ticket and guided walk through the Sacred Monkey Forest.", price: "From $22", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/sacred-monkey-forest-sanctuary-ticket-and-guided-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a scenic walk added",
            content: "This version pairs the forest with a walk along Campuhan Ridge, Ubud's well-known green valley walking trail, worth it for travelers who want a genuine nature walk alongside the forest visit rather than just the forest alone.",
            tourCard: { slug: "walking-tour-with-campuhan-ridge-and-monkey-forest-in-ubud", title: "Walking Tour with Campuhan Ridge and Monkey Forest in Ubud", description: "The Monkey Forest paired with a walk along Campuhan Ridge.", price: "From $59", duration: "4.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/walking-tour-with-campuhan-ridge-and-monkey-forest-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want the holy spring added",
            content: "This private version pairs the Monkey Forest with Tirta Empul, Bali's famous holy spring water temple, and a waterfall, worth it for travelers who want a spiritual and cultural dimension to the day rather than just wildlife and scenery.",
            tourCard: { slug: "private-monkey-forest-tirta-empul-and-waterfall-tour-in-ubud", title: "Private Monkey Forest, Tirta Empul and Waterfall Tour in Ubud", description: "The Monkey Forest paired with the Tirta Empul holy spring and a waterfall.", price: "From $60", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-monkey-forest-tirta-empul-and-waterfall-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a fuller day of nature",
            content: "This version combines the forest with a waterfall and the Tegalalang rice terraces in one private day, worth it for travelers who want the Monkey Forest as part of a complete Ubud sightseeing circuit.",
            tourCard: { slug: "waterfall-rice-terraces-and-monkey-forest-private-tour-in-ubud", title: "Waterfall, Rice Terraces and Monkey Forest Private Tour in Ubud", description: "A full day combining the Monkey Forest with a waterfall and the Tegalalang rice terraces.", price: "From $53", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/waterfall-rice-terraces-and-monkey-forest-private-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Keep food, sunglasses, and loose items secured, the macaques are genuinely bold and will grab anything that looks interesting, including items in open bags or hands. Don't make direct prolonged eye contact or bare your teeth at the monkeys, both can be read as a threat and provoke a reaction."
          }
        ],
        faqs: [
          { q: "What is the best Monkey Forest tour in Ubud?", a: "A straightforward entry ticket with a guided walk suits most visitors, since the forest sits centrally in Ubud and doesn't need a half-day commitment on its own." },
          { q: "Is it safe to visit the Sacred Monkey Forest?", a: "Yes, but keep food and loose items secured since the macaques are bold and will grab anything accessible, and avoid prolonged direct eye contact with them." },
          { q: "Can the Monkey Forest be combined with other Ubud sights?", a: "Yes, it's commonly paired with Campuhan Ridge, the Tirta Empul holy spring, waterfalls, or the Tegalalang rice terraces in half-day or full-day combo tours." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Monkey Forest tour in Ubud?", "acceptedAnswer": { "@type": "Answer", "text": "A straightforward entry ticket with a guided walk suits most visitors." } },
            { "@type": "Question", "name": "Is it safe to visit the Sacred Monkey Forest?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, but keep food and loose items secured since the macaques are bold." } }
          ]
        },
      };

    case "best-tirta-empul-tour-ubud":
      return {
        title: "Which Is the Best Tirta Empul Tour in Ubud?",
        seoTitle: "Best Tirta Empul Tour Ubud 2026: 4 Real Options",
        description: "Budget purification ritual, a coffee tasting combo, a Gunung Kawi temple pairing, or a full-day waterfalls-and-swing version: an honest comparison of Tirta Empul holy spring tours in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-purification-ritual-and-temple-tour-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to experience Tirta Empul is a straightforward purification ritual and temple tour, since the holy spring's sacred bathing pools, where locals and visitors alike perform the melukat purification ritual, are the main draw and don't need a half-day commitment to appreciate properly.",
            tourCard: { slug: "tirta-empul-purification-ritual-and-temple-tour-in-ubud", title: "Tirta Empul: Purification Ritual and Temple Tour in Ubud", description: "A straightforward purification ritual and temple tour at Tirta Empul.", price: "From $19", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-purification-ritual-and-temple-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want coffee added",
            content: "This version pairs the purification ritual with a Balinese coffee tasting stop, worth it for travelers who want a short cultural add-on without extending the day too far.",
            tourCard: { slug: "tirta-empul-purification-and-coffee-tour-in-ubud", title: "Tirta Empul Purification and Coffee Tour in Ubud", description: "The Tirta Empul purification ritual paired with a coffee tasting.", price: "From $54", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-purification-and-coffee-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want another ancient temple added",
            content: "This half-day version pairs Tirta Empul with Gunung Kawi, an 11th-century temple complex carved directly into a river valley cliff face, worth it for travelers who want a deeper historical and architectural dimension to the day.",
            tourCard: { slug: "half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud", title: "Half-Day Tirta Empul Purification and Gunung Kawi Temple in Ubud", description: "Tirta Empul paired with the ancient Gunung Kawi temple complex.", price: "From $57", duration: "6.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/half-day-tirta-empul-purification-and-gunung-kawi-temple-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a full day of activities",
            content: "This version combines Tirta Empul with the Kanto Lampo Waterfall, rice terraces, and a jungle swing, worth it for travelers who want the holy spring as one stop within a complete day of Ubud's main attractions.",
            tourCard: { slug: "tirta-empul-kanto-lampo-waterfall-rice-terraces-and-swing-in-ubud", title: "Tirta Empul, Kanto Lampo Waterfall, Rice Terraces and Swing in Ubud", description: "A full-day tour combining Tirta Empul with a waterfall, rice terraces, and a swing.", price: "From $90", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-kanto-lampo-waterfall-rice-terraces-and-swing-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a sarong and a change of clothes if you plan to actually enter the purification pools, you'll get genuinely wet, and a sarong is required for entry to the temple grounds regardless. The purification ritual follows a specific order of spouts, so if you want to participate properly rather than just observe, ask a guide to walk you through the sequence."
          }
        ],
        faqs: [
          { q: "What is the best Tirta Empul tour in Ubud?", a: "A straightforward purification ritual and temple tour suits most visitors, since the holy spring's bathing pools are the main draw and don't need a half-day commitment." },
          { q: "Do I need to bring anything to Tirta Empul?", a: "A sarong is required for temple entry, and bring a change of clothes if you plan to actually enter the purification pools, since you'll get genuinely wet." },
          { q: "Can Tirta Empul be combined with other temples?", a: "Yes, it's commonly paired with Gunung Kawi, an 11th-century temple carved into a cliff face, or combined with waterfalls and rice terraces in full-day tours." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Tirta Empul tour in Ubud?", "acceptedAnswer": { "@type": "Answer", "text": "A straightforward purification ritual and temple tour suits most visitors." } },
            { "@type": "Question", "name": "Do I need to bring anything to Tirta Empul?", "acceptedAnswer": { "@type": "Answer", "text": "A sarong is required for entry, and a change of clothes if entering the purification pools." } }
          ]
        },
      };

    case "best-lempuyang-temple-tour-ubud":
      return {
        title: "Which Is the Best Lempuyang Temple (Gate of Heaven) Tour from Ubud?",
        seoTitle: "Best Lempuyang Temple Tour Ubud 2026",
        description: "A budget 2-day combo with Mount Batur sunrise, a private East Bali day tour, a focused Gate of Heaven visit, or a version with a professional photographer: an honest comparison of Lempuyang Temple tours from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lempuyang-temple-gate-of-heaven-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to see Lempuyang Temple is a private East Bali day tour, since it covers the famous Gate of Heaven photo spot alongside other East Bali highlights at an affordable price in a single day.",
            tourCard: { slug: "east-bali-private-tour-with-lempuyang-temple-2", title: "East Bali Private Tour with Lempuyang Temple", description: "A private East Bali day tour including Lempuyang Temple.", price: "From $68", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/east-bali-private-tour-with-lempuyang-temple-2/img0/1600.webp" },
          },
          {
            title: "If you want it combined with Mount Batur",
            content: "This version pairs a Mount Batur sunrise hike with Lempuyang Temple over 2 days, worth it for travelers who want both of East Bali's iconic sunrise and photo experiences in one trip.",
            tourCard: { slug: "2-day-tour-with-mount-batur-sunrise-and-lempuyang-temple", title: "2-Day Tour with Mount Batur Sunrise and Lempuyang Temple", description: "A 2-day tour combining a Mount Batur sunrise hike and Lempuyang Temple.", price: "From $61", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/2-day-tour-with-mount-batur-sunrise-and-lempuyang-temple/img0/1600.webp" },
          },
          {
            title: "If you want it focused purely on the gate",
            content: "This version is a dedicated visit to Lempuyang's Gate of Heaven without extra East Bali stops, worth it for travelers who specifically want the famous mirrored photo and nothing else bundled in.",
            tourCard: { slug: "lempuyang-temple-gate-of-heaven-ubud", title: "Lempuyang Temple: Gate of Heaven", description: "A dedicated tour to Lempuyang Temple's famous Gate of Heaven.", price: "From $103", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/lempuyang-temple-gate-of-heaven-ubud/img0/1600.webp" },
          },
          {
            title: "If you want professional photos",
            content: "This version includes a professional photographer at the Gate of Heaven, worth it for travelers who want polished, well-composed shots rather than relying on a phone or a stranger's help at the mirror photo spot.",
            tourCard: { slug: "discover-lempuyang-gate-of-heaven-professional-photographer-ubud", title: "Discover: Lempuyang Gate of Heaven Professional Photographer", description: "A Lempuyang Temple tour including a professional photographer at the Gate of Heaven.", price: "From $271", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/discover-lempuyang-gate-of-heaven-professional-photographer-ubud/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "The famous \"Gate of Heaven\" photo, which appears to show the temple gate perfectly mirrored above a lake, is actually created with a mirror or phone held beneath the camera lens, since there's no real lake there; your guide or the on-site photo staff will know the trick. Expect a queue at peak times for the photo spot, since it's one of Bali's most Instagrammed locations, and the real temple sits a genuine uphill walk beyond the gate itself." },
        ],
        faqs: [
          { q: "What is the best Lempuyang Temple tour from Ubud?", a: "A private East Bali day tour suits most visitors at an affordable price; combine it with Mount Batur sunrise for a 2-day trip, or add a professional photographer for better photos." },
          { q: "Is the Lempuyang 'lake reflection' photo real?", a: "No, there's no lake there; the mirrored effect is created with a mirror or phone held beneath the camera lens, a trick your guide or on-site staff will know." },
          { q: "Is there a queue for the Gate of Heaven photo?", a: "Yes, often, since it's one of Bali's most photographed spots; arriving early in the day tends to mean a shorter wait." },
        ],
      };

    case "best-ulun-danu-beratan-temple-tour-ubud":
      return {
        title: "Which Is the Best Ulun Danu Beratan Temple Tour from Ubud?",
        seoTitle: "Best Ulun Danu Beratan Temple Tour Ubud 2026",
        description: "A budget full-day combo with Gitgit Waterfall, a Handara Gate and botanical garden version, a North Bali waterfall pairing, or a private Jatiluwih rice terrace day: an honest comparison of Ulun Danu Beratan Temple tours from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/full-day-ulun-danu-beratan-temple-and-gitgit-waterfall-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best way to see Ulun Danu Beratan Temple is a full-day combo with Gitgit Waterfall, since it covers the famous floating lake temple alongside a scenic waterfall stop at the lowest price among the real options.",
            tourCard: { slug: "full-day-ulun-danu-beratan-temple-and-gitgit-waterfall-in-ubud", title: "Full Day Ulun Danu Beratan Temple and Gitgit Waterfall", description: "A full-day tour combining Ulun Danu Beratan Temple and Gitgit Waterfall.", price: "From $65", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/full-day-ulun-danu-beratan-temple-and-gitgit-waterfall-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want the famous gate photo too",
            content: "This version pairs the temple with Handara Gate, Bali's famous split entrance photo spot, and the Bedugul Botanical Garden, worth it for travelers who want three of North Bali's signature photo stops in one outing.",
            tourCard: { slug: "ulun-danu-and-handara-gate-with-bedugul-botanical-garden", title: "Ulun Danu and Handara Gate with Bedugul Botanical Garden", description: "A tour combining Ulun Danu Temple, Handara Gate, and the Bedugul Botanical Garden.", price: "From $76", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/ulun-danu-and-handara-gate-with-bedugul-botanical-garden/img0/1600.webp" },
          },
          {
            title: "If you want another waterfall added",
            content: "This version swaps Gitgit for Banyumala Waterfall, a less-visited cascade in North Bali, worth it for travelers who've already seen Gitgit or want a quieter waterfall stop.",
            tourCard: { slug: "north-bali-banyumala-waterfall-and-ulun-danu-beratan-temple-ubud", title: "North Bali: Banyumala Waterfall and Ulun Danu Beratan Temple", description: "A North Bali tour combining Banyumala Waterfall and Ulun Danu Beratan Temple.", price: "From $79", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/north-bali-banyumala-waterfall-and-ulun-danu-beratan-temple-ubud/img0/1600.webp" },
          },
          {
            title: "If you want it private with rice terraces",
            content: "This version runs privately and adds Jatiluwih's UNESCO-listed rice terraces alongside Handara Gate, worth it for travelers who want their own pace through North Bali's biggest highlights.",
            tourCard: { slug: "ulun-danu-handara-gate-and-jatiluwih-private-tour", title: "Ulun Danu, Handara Gate and Jatiluwih Private Tour", description: "A private tour combining Ulun Danu Temple, Handara Gate, and Jatiluwih rice terraces.", price: "From $81", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/ulun-danu-handara-gate-and-jatiluwih-private-tour/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Ulun Danu Beratan sits on Lake Bratan at a cooler, higher elevation than Ubud, so bring a light jacket since mornings especially can feel noticeably chillier than the lowlands. The temple's reflection in the lake is most striking in the early morning before wind picks up ripples on the water's surface." },
        ],
        faqs: [
          { q: "What is the best Ulun Danu Beratan Temple tour from Ubud?", a: "A full-day combo with Gitgit Waterfall suits most visitors at the lowest price; add Handara Gate for the famous photo spot, or go private with Jatiluwih rice terraces for a fuller North Bali day." },
          { q: "Is it cold at Ulun Danu Beratan Temple?", a: "Yes, noticeably cooler than Ubud given the higher lake elevation, so bring a light jacket." },
          { q: "What is the best time of day for the temple's reflection photo?", a: "Early morning, before wind picks up ripples on the lake's surface." },
        ],
      };

    case "best-mount-batur-sunrise-tour":
      return {
        title: "Which Is the Best Mount Batur Sunrise Tour?",
        seoTitle: "Best Mount Batur Sunrise Tour 2026: 6 Real Options",
        description: "Trek with breakfast, a jeep alternative, combined with hot springs or a canoe trip — which Mount Batur sunrise tour to pick, and six real options for every fitness level.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best option is the **standard sunrise trek with breakfast at the summit**, since reaching 1,717 metres on foot before dawn and eating breakfast as the sun comes up over the crater is the experience people actually picture when they book this. Six real options are below, one for each kind of traveller — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "mount-batur-sunrise-trekking-and-breakfast-tour", title: "Mount Batur Sunrise Trekking and Breakfast Tour", description: "The classic hike to the summit, with breakfast as the sun comes up.", price: "From $53", duration: "8 hours", image: IMG },
          },
          {
            title: "If hiking isn't for you: the jeep alternative",
            content: "A sunrise jeep tour reaches a viewpoint without the 2-3 hour pre-dawn climb, genuinely opening the experience up to anyone who can't or doesn't want to hike in the dark — the view is still the same sunrise over the same crater.",
            tourCard: { slug: "mount-batur-sunrise-jeep-with-optional-experiences", title: "Mount Batur Sunrise Jeep with Optional Experiences", description: "The same sunrise, without the pre-dawn climb.", price: "From $25", duration: "4 hours", image: IMG },
          },
          {
            title: "If you want the hot springs after",
            content: "Adding natural hot springs after the trek genuinely helps with the muscle soreness from the pre-dawn climb, and it's a relaxing, scenic way to end what's otherwise an exhausting early morning.",
            tourCard: { slug: "mount-batur-shared-sunrise-jeep-and-natural-hot-springs", title: "Mount Batur Shared Sunrise Jeep and Natural Hot Springs", description: "The sunrise jeep experience, with hot springs to recover after.", price: "From $25", duration: "5 hours", image: IMG },
          },
          {
            title: "If you want the canoe on Lake Batur",
            content: "Pairing the trek with a canoe trip on Lake Batur at the base of the volcano adds a genuinely different activity to the morning, worth it if trekking alone feels like not enough for the early start.",
            tourCard: { slug: "mount-batur-sunrise-trek-and-lake-batur-canoe-tour", title: "Mount Batur Sunrise Trek and Lake Batur Canoe Tour", description: "The trek plus a canoe trip on the lake below the volcano.", price: "From $35", duration: "5 hours", image: IMG },
          },
          {
            title: "If you want it private",
            content: "A private jeep tour means your own schedule and pace rather than a shared group's — worth it if you want flexibility on timing or stops, including the hot springs, without waiting on others.",
            tourCard: { slug: "private-jeep-tour-mount-batur-sunrise-and-hot-springs", title: "(private) jeep tour mount batur sunrise and hot springs", description: "Your own pace and timing, not a shared group schedule.", price: "From $83", duration: "4 hours", image: IMG },
          },
          {
            title: "If one morning isn't enough",
            content: "A 2-day tour pairing the Batur sunrise with Lempuyang Temple spreads the early starts across two days rather than cramming the volcano and the temple's \"Gates of Heaven\" into one exhausting trip.",
            tourCard: { slug: "2-day-tour-with-mount-batur-sunrise-and-lempuyang-temple", title: "2-Day Tour with Mount Batur Sunrise and Lempuyang Temple", description: "The volcano and the famous temple gates, spread across two days.", price: "From $61", duration: "2 days", image: IMG },
          },
          {
            title: "What time you actually need to leave",
            content: "Pickup for the trekking version is typically 2-3am, since the climb takes 2-3 hours and needs to finish before sunrise, which shifts with the season. Bring a headlamp, warm layers (it's genuinely cold at altitude before dawn) and proper shoes — this is a real hike on volcanic scree, not a paved path. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Mount Batur sunrise tour?", a: "The standard sunrise trek with breakfast at the summit suits most visitors — the classic experience of hiking to 1,717 metres before dawn." },
          { q: "Is there a way to see the Mount Batur sunrise without hiking?", a: "Yes — a sunrise jeep tour reaches a viewpoint without the pre-dawn climb, opening the experience to anyone who can't or doesn't want to hike." },
          { q: "What time does a Mount Batur sunrise trek start?", a: "Pickup is typically 2-3am, since the 2-3 hour climb needs to finish before sunrise, which shifts by season." },
          { q: "What should I bring for a Mount Batur sunrise hike?", a: "A headlamp, warm layers for the cold pre-dawn altitude, and proper shoes — it's a real hike on volcanic scree, not a paved path." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Mount Batur sunrise tour?", "acceptedAnswer": { "@type": "Answer", "text": "The standard sunrise trek with breakfast at the summit suits most visitors." } },
            { "@type": "Question", "name": "Is there a way to see the Mount Batur sunrise without hiking?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — a sunrise jeep tour reaches a viewpoint without the pre-dawn climb." } },
            { "@type": "Question", "name": "What time does a Mount Batur sunrise trek start?", "acceptedAnswer": { "@type": "Answer", "text": "Pickup is typically 2-3am, depending on the season." } },
            { "@type": "Question", "name": "What should I bring for a Mount Batur sunrise hike?", "acceptedAnswer": { "@type": "Answer", "text": "A headlamp, warm layers and proper shoes — it's a real hike on volcanic scree." } },
          ],
        },
      };

    case "best-balinese-cooking-class-ubud":
      return {
        title: "Which Is the Best Balinese Cooking Class in Ubud?",
        seoTitle: "Best Balinese Cooking Class Ubud 2026: 6 Real Options",
        description: "Market tour included, an evening dinner version, a couples option or a garden-harvest class — which Ubud cooking class to pick, and six real options for every budget.",
        heroImage: IMG,
        sections: [
          {
            title: "The Short Answer",
            content: "For most visitors the best option is a **cooking class with a market tour included**, since shopping for the actual ingredients first — fresh turmeric, galangal, palm sugar — gives real context to the dishes you then cook, rather than starting with pre-measured ingredients already laid out. Six real options are below, one for each priority — every one is a live listing you can message about before you pay: WhatsApp +91 84495 38716 or email, and a person answers.",
            tourCard: { slug: "balinese-cooking-class-with-market-tour-in-ubud", title: "Balinese Cooking Class with Market Tour in Ubud", description: "Shop for real ingredients first, then cook with context.", price: "From $64", duration: "3 hours", image: IMG },
          },
          {
            title: "Cheapest: a focused 3-course class",
            content: "A shorter, lower-priced class covering three core dishes without the market trip or extra add-ons — good if cost matters more than the full experience.",
            tourCard: { slug: "3-course-balinese-cooking-class-in-ubud", title: "3-Course Balinese Cooking Class in Ubud", description: "A focused, lower-cost class covering the essentials.", price: "From $34", duration: "2 hours", image: IMG },
          },
          {
            title: "If you want the evening dinner version",
            content: "An evening class that ends with the dinner you've cooked, rather than a lunchtime tasting, turns the activity into your actual evening meal — efficient if you'd be eating out anyway.",
            tourCard: { slug: "evening-balinese-cooking-class-with-dinner-in-ubud", title: "Evening Balinese Cooking Class with Dinner in Ubud", description: "Cook your own dinner as the evening's meal, not a separate tasting.", price: "From $102", duration: "2.5 hours", image: IMG },
          },
          {
            title: "If you're doing it as a couple",
            content: "A class designed specifically for couples with its own market visit is worth knowing about if a shared, more intimate version of the experience matters more than a larger group class.",
            tourCard: { slug: "balinese-cooking-class-for-couples-with-market-visit-in-ubud", title: "Balinese Cooking Class for Couples with Market Visit in Ubud", description: "A more intimate version designed for two.", price: "From $138", duration: "4 hours", image: IMG },
          },
          {
            title: "If you want to harvest your own ingredients",
            content: "A class that starts with harvesting vegetables and herbs from a garden before cooking goes a step beyond the market version — you're not just buying the ingredients, you're pulling them from the ground yourself.",
            tourCard: { slug: "balinese-cooking-class-with-garden-harvest-in-ubud", title: "Balinese Cooking Class with Garden Harvest in Ubud", description: "Harvest your own vegetables and herbs before cooking.", price: "From $98", duration: "6 hours", image: IMG },
          },
          {
            title: "If you want it combined with fireflies",
            content: "Pairing the cooking class with an evening firefly spotting trip adds a genuinely magical, low-cost extra to the night, worth it if you're already booking an evening class.",
            tourCard: { slug: "balinese-cooking-class-with-dinner-and-fireflies-in-ubud", title: "Balinese Cooking Class with Dinner and Fireflies in Ubud", description: "Dinner from the class, followed by firefly spotting.", price: "From $98", duration: "5 hours", image: IMG },
          },
          {
            title: "What you'll actually cook",
            content: "Most classes cover a similar core: a sambal made fresh, a chicken or tofu curry (base paste ground by hand, not a jar), and a vegetable dish like gado-gado or urap, plus a dessert like black rice pudding. Vegetarian and vegan adjustments are usually available if you ask when booking, not something every listing states upfront. On AsiaByLocals, every option above can be questioned on WhatsApp or email before you pay, and we confirm with the operator and refund in full if they can't take your date.",
          },
        ],
        faqs: [
          { q: "What is the best Balinese cooking class in Ubud?", a: "A class with a market tour included suits most visitors, since shopping for real ingredients first gives context before you cook." },
          { q: "What dishes do you actually cook in a Balinese cooking class?", a: "Most cover a hand-ground sambal, a chicken or tofu curry, a vegetable dish like gado-gado, and a dessert like black rice pudding." },
          { q: "Can I get a vegetarian or vegan Balinese cooking class?", a: "Usually yes — ask when booking, since it's not always stated upfront in the listing." },
          { q: "Is a couples-specific cooking class worth the extra cost?", a: "Worth it if a more intimate, shared experience matters more to you than a standard group class." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Balinese cooking class in Ubud?", "acceptedAnswer": { "@type": "Answer", "text": "A class with a market tour included suits most visitors." } },
            { "@type": "Question", "name": "What dishes do you actually cook in a Balinese cooking class?", "acceptedAnswer": { "@type": "Answer", "text": "Most cover a hand-ground sambal, a curry, a vegetable dish and a dessert like black rice pudding." } },
            { "@type": "Question", "name": "Can I get a vegetarian or vegan Balinese cooking class?", "acceptedAnswer": { "@type": "Answer", "text": "Usually yes — ask when booking." } },
            { "@type": "Question", "name": "Is a couples-specific cooking class worth the extra cost?", "acceptedAnswer": { "@type": "Answer", "text": "Worth it if a more intimate experience matters more than a standard group class." } },
          ],
        },
      };

    case "is-silver-jewelry-class-worth-it-ubud":
      return {
        title: "Is a Bali Silver Jewelry Making Class Worth It in Ubud?",
        description: "An honest look at Ubud's silver jewelry making class, tied to the nearby silver-making village of Celuk.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/bali-silver-jewelry-making-class-stone-and-gold-plated-option-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This hands-on class teaches traditional Balinese silversmithing, with a stone or gold-plated finishing option, letting you leave with a wearable piece you made yourself — a genuinely different cultural activity from the usual rice terrace and waterfall circuit.",
            tourCard: { slug: "bali-silver-jewelry-making-class-stone-and-gold-plated-option-ubud", title: "Bali Silver Jewelry Making Class (Stone and Gold-Plated Option) (Ubud)", description: "A hands-on silver jewelry making class with finishing options.", price: "From $49", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/bali-silver-jewelry-making-class-stone-and-gold-plated-option-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bali's silversmithing tradition is centered on the village of Celuk — worth asking your operator whether the class takes place there or in a workshop closer to Ubud.",
          },
        ],
        faqs: [
          { q: "Is the silver jewelry class worth it in Ubud?", a: "Yes, for a hands-on cultural activity with a wearable souvenir you make yourself." },
        ],
      };

    case "is-coffee-plantation-tour-worth-it-ubud":
      return {
        title: "Is a Coffee Cultivation and Tasting Class Worth It in Ubud?",
        description: "An honest look at Ubud's coffee cultivation, processing, and tasting class, including Bali's distinctive luwak coffee.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/coffee-cultivation-processing-and-tasting-class-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This class walks through coffee cultivation and processing from plant to cup, usually including a tasting of multiple varieties, and often Bali's famous (and controversial) luwak coffee — a low-key, affordable cultural stop that works well between bigger activities.",
            tourCard: { slug: "coffee-cultivation-processing-and-tasting-class-in-ubud", title: "Coffee Cultivation, Processing and Tasting Class in Ubud", description: "A class covering coffee cultivation, processing, and tasting.", price: "From $30", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/coffee-cultivation-processing-and-tasting-class-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "If animal welfare matters to you, ask specifically how the luwak coffee is sourced — ethical operators use only wild-collected civet droppings, not caged animals." },
        ],
        faqs: [
          { q: "What is luwak coffee?", a: "Coffee made from beans that have passed through the digestive tract of the civet (luwak), a Bali specialty." },
          { q: "Is luwak coffee ethical?", a: "It depends on the operator — ask whether beans are wild-collected rather than from caged civets." },
        ],
      };

    case "is-hidden-canyon-tour-worth-it-ubud":
      return {
        title: "Is the Hidden Canyon Beji Guwang Tour Worth It in Ubud?",
        description: "An honest look at the Hidden Canyon Beji Guwang guided tour, a canyoning experience distinct from Ubud's usual waterfall visits.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hidden-canyon-beji-guwang-guided-tour-with-meals-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hidden Canyon Beji Guwang is a narrow, dramatically carved river canyon you walk and wade through with a guide — a genuinely different adventure from simply viewing a waterfall, requiring some scrambling over rocks and through water.",
            tourCard: { slug: "hidden-canyon-beji-guwang-guided-tour-with-meals-in-ubud", title: "Hidden Canyon Beji Guwang Guided Tour with Meals in Ubud", description: "A guided canyon tour through Hidden Canyon Beji Guwang with meals.", price: "From $68", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/hidden-canyon-beji-guwang-guided-tour-with-meals-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear shoes with good grip that you don't mind getting wet — the canyon floor involves wading and some rock-scrambling throughout." },
        ],
        faqs: [
          { q: "Is the Hidden Canyon tour difficult?", a: "It involves wading through water and scrambling over rocks, so moderate fitness and non-slip footwear help." },
        ],
      };

    case "is-kintamani-downhill-cycling-worth-it-ubud":
      return {
        title: "Is Kintamani Downhill Cycling Worth It from Ubud?",
        description: "An honest look at the Kintamani downhill cycling tour, riding from the Mount Batur highlands down through rice fields and villages.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/kintamani-downhill-cycling-small-group-and-private/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This ride starts high in the cool Kintamani highlands near Mount Batur and coasts mostly downhill through rice terraces and village roads — a scenic, relatively low-effort way to see rural Bali up close, suited to most fitness levels.",
            tourCard: { slug: "kintamani-downhill-cycling-small-group-and-private", title: "Kintamani Downhill Cycling: Small Group and Private", description: "A downhill cycling tour from the Kintamani highlands.", price: "From $26", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/kintamani-downhill-cycling-small-group-and-private/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The ride is mostly downhill, so this suits beginners and families better than a typical cycling tour — no serious fitness required." },
        ],
        faqs: [
          { q: "Is Kintamani downhill cycling difficult?", a: "No, it's mostly downhill and suited to most fitness levels, including families." },
        ],
      };

    case "is-beach-horse-riding-worth-it-ubud":
      return {
        title: "Is Beach Horse Riding Worth It Near Ubud?",
        description: "An honest look at Gianyar's beach horse riding experience, a coastal activity distinct from Ubud's inland rice-terrace and temple circuit.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/gianyar-bali-horse-riding-at-the-beach-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This short horseback ride along a Gianyar-area beach is a quick break from Ubud's inland rice-terrace and temple sights, bringing the coast into an otherwise jungle-and-countryside-focused Ubud itinerary.",
            tourCard: { slug: "gianyar-bali-horse-riding-at-the-beach-ubud", title: "Gianyar: Bali Horse Riding at the Beach (Ubud)", description: "A beach horse riding experience near Ubud.", price: "From $45", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/gianyar-bali-horse-riding-at-the-beach-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "At just 30 minutes, this works best as a short add-on alongside another coastal activity rather than a standalone excursion." },
        ],
        faqs: [
          { q: "Is beach horse riding worth it near Ubud?", a: "Yes, as a short, easy add-on that brings the coast into an otherwise inland-focused Ubud itinerary." },
        ],
      };

    case "is-cultural-dance-performance-worth-it-ubud":
      return {
        title: "Is the ARMA Cultural Dance Performance Worth It in Ubud?",
        description: "An honest look at the ARMA cultural dance performance tickets in Ubud, a dedicated evening cultural show distinct from the city's workshops and nature activities.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/arma-cultural-dance-performance-tickets-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This short traditional Balinese dance performance at ARMA (Agung Rai Museum of Art) is an inexpensive, dedicated way to see real Balinese dance and music, a good evening add-on after a day of waterfalls or workshops rather than a full day's activity.",
            tourCard: { slug: "arma-cultural-dance-performance-tickets-in-ubud", title: "ARMA Cultural Dance Performance Tickets in Ubud", description: "Tickets to a traditional Balinese cultural dance performance at ARMA.", price: "From $11", duration: "45 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/arma-cultural-dance-performance-tickets-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Shows typically run in the evening, so this pairs well as a cultural nightcap after a full day of sightseeing.",
          },
        ],
        faqs: [
          { q: "Is the ARMA cultural dance performance worth it in Ubud?", a: "Yes, as an inexpensive, authentic evening cultural activity, best paired with a full day of other sightseeing." },
        ],
      };

    case "is-ayung-river-rafting-worth-it-ubud":
      return {
        title: "Is Ayung River Rafting Worth It in Ubud?",
        description: "An honest look at Ayung River white water rafting, Bali's most popular rafting route through jungle gorges near Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ayung-river-rafting-includes-lunch-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Ayung River is Bali's most popular rafting route, winding through jungle gorges and past waterfalls close enough to touch, a genuinely active, adrenaline-focused activity distinct from Ubud's usual temple and rice terrace sightseeing.",
            tourCard: { slug: "ayung-river-rafting-includes-lunch-in-ubud", title: "Ayung River Rafting Includes Lunch in Ubud", description: "A white water rafting trip down the Ayung River with lunch included.", price: "From $30", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ayung-river-rafting-includes-lunch-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior rafting experience is needed — the rapids are grade 2, manageable for beginners while still genuinely fun.",
          },
        ],
        faqs: [
          { q: "Is Ayung River rafting worth it in Ubud?", a: "Yes, it's Bali's most popular rafting route, with manageable rapids suitable for beginners through genuinely scenic jungle gorges." },
        ],
      };

    case "is-bali-swing-worth-it-ubud":
      return {
        title: "Is the Bali Swing Worth It in Ubud?",
        description: "An honest look at the Bali Swing, a giant jungle-set swing experience built almost entirely around dramatic photo opportunities.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/aloha-swing-bali-jungle-views-bali-swing-and-photo-experience-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Bali Swing is built almost entirely around the photo and video it produces, swinging out over jungle views on a giant rope swing — it's a genuinely fun few minutes rather than a deep cultural or natural experience, so set expectations accordingly.",
            tourCard: { slug: "aloha-swing-bali-jungle-views-bali-swing-and-photo-experience-ubud", title: "Aloha Swing: Bali Jungle Views, Swing & Photo Experience", description: "A giant jungle swing experience with photo package included.", price: "From $53", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/aloha-swing-bali-jungle-views-bali-swing-and-photo-experience-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go in with the right expectations — this is a short, fun photo-op activity, not a half-day of substance, so pair it with something else nearby." ,
          },
        ],
        faqs: [
          { q: "Is the Bali Swing worth it?", a: "Yes, for a fun, genuinely photogenic few minutes — just know it's a quick photo-op activity, not a substantial cultural experience." },
        ],
      };

    case "is-arma-museum-worth-it-ubud":
      return {
        title: "Is the ARMA Museum Worth It in Ubud?",
        description: "An honest look at the Agung Rai Museum of Art, Ubud's most significant collection of traditional and modern Balinese and Indonesian paintings.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/agung-rai-museum-of-art-arma-admission-ticket-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "ARMA holds one of the most significant collections of traditional and modern Balinese and Indonesian art anywhere, set within a genuinely peaceful garden compound, a worthwhile quieter alternative for travelers who've had enough of Ubud's busier attractions.",
            tourCard: { slug: "agung-rai-museum-of-art-arma-admission-ticket-in-ubud", title: "Agung Rai Museum of Art (ARMA) Admission Ticket in Ubud", description: "Admission to the ARMA museum of Balinese and Indonesian art.", price: "From $11", duration: "45 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/agung-rai-museum-of-art-arma-admission-ticket-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good quiet morning activity before the crowds build at Ubud's more popular temple and rice terrace sights." ,
          },
        ],
        faqs: [
          { q: "Is the ARMA museum worth visiting in Ubud?", a: "Yes, for a genuinely significant collection of Balinese and Indonesian art in a peaceful garden setting, away from the busier crowds." },
        ],
      };

    case "is-batik-workshop-worth-it-ubud":
      return {
        title: "Is the Batik Workshop Worth It in Ubud?",
        description: "An honest look at the authentic Balinese batik workshop at a hidden Ubud atelier, a hands-on introduction to the traditional wax-resist dyeing craft.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/authentic-balinese-batik-at-a-hidden-ubud-atelier-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Batik is a traditional wax-resist dyeing technique found across Indonesia, and this workshop at a small, hidden Ubud atelier teaches the hands-on process rather than just selling finished pieces, making it a genuinely different craft activity from Ubud's more common cooking classes.",
            tourCard: { slug: "authentic-balinese-batik-at-a-hidden-ubud-atelier-ubud", title: "Authentic Balinese Batik at a Hidden Ubud Atelier", description: "A hands-on batik dyeing workshop at a small Ubud atelier.", price: "From $45", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/authentic-balinese-batik-at-a-hidden-ubud-atelier-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "You take home the piece you make yourself, a more meaningful souvenir than shop-bought batik textiles." ,
          },
        ],
        faqs: [
          { q: "Is the batik workshop worth it in Ubud?", a: "Yes, for a genuinely different hands-on craft activity and a more meaningful souvenir than buying finished batik pieces." },
        ],
      };

    case "is-atv-jungle-ride-worth-it-ubud":
      return {
        title: "Is the ATV Jungle Ride Worth It in Ubud?",
        description: "An honest look at the ATV quad bike adventure through jungle, river, and rice fields, one of Ubud's most popular adrenaline activities.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/atv-quad-bike-adventure-through-jungle-river-and-rice-fields-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "ATV riding through Ubud's jungle trails, river crossings, and rice fields is one of the area's single most popular adventure activities, giving a genuinely muddy, active alternative to the area's usual temple and waterfall sightseeing pace.",
            tourCard: { slug: "atv-quad-bike-adventure-through-jungle-river-and-rice-fields-in-ubud", title: "ATV Quad Bike Adventure Through Jungle, River and Rice Fields", description: "An ATV quad bike ride through Ubud's jungle, river, and rice field terrain.", price: "From $83", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/atv-quad-bike-adventure-through-jungle-river-and-rice-fields-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect to get genuinely muddy — wear clothes you don't mind ruining and bring a change for afterward.",
          },
        ],
        faqs: [
          { q: "Is the ATV jungle ride worth it in Ubud?", a: "Yes, it's one of the area's most popular adventure activities, for a genuinely active, muddy alternative to temple sightseeing." },
        ],
      };

    case "best-blue-lagoon-snorkeling-tour-ubud":
      return {
        title: "Which Is the Best Blue Lagoon Snorkeling Tour near Ubud?",
        seoTitle: "Best Blue Lagoon Snorkeling Tour Ubud 2026",
        description: "A cheap Tanjung Jepun combo, a budget version with waterfall and lunch, a full-day option with a waterfall and temple, or the standard snorkeling trip with lunch and transport: an honest comparison of Blue Lagoon snorkeling tours near Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/blue-lagoon-and-tanjung-jepun-snorkeling-tour-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Blue Lagoon tour pairs it with Tanjung Jepun, a second clear-water spot nearby, since this version covers two snorkeling sites in one affordable trip to the island's east coast.",
            tourCard: { slug: "blue-lagoon-and-tanjung-jepun-snorkeling-tour-in-ubud", title: "Blue Lagoon and Tanjung Jepun Snorkeling Tour", description: "A snorkeling tour covering both the Blue Lagoon and Tanjung Jepun.", price: "From $20", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/blue-lagoon-and-tanjung-jepun-snorkeling-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want a waterfall added with lunch",
            content: "This version adds a waterfall stop alongside the snorkeling, with lunch included, worth it for travelers who want a mix of water activities in one trip to the east coast.",
            tourCard: { slug: "blue-lagoon-snorkeling-and-waterfall-tour-with-lunch-in-ubud", title: "Blue Lagoon Snorkeling and Waterfall Tour with Lunch", description: "A snorkeling trip combining the Blue Lagoon and a waterfall, with lunch included.", price: "From $26", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/blue-lagoon-snorkeling-and-waterfall-tour-with-lunch-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want the standard version with transport included",
            content: "This version is the straightforward snorkeling trip with lunch and transport handled, worth it for travelers who want a dependable, well-organized day without extra add-on stops.",
            tourCard: { slug: "blue-lagoon-snorkeling-with-lunch-and-transport-in-ubud", title: "Blue Lagoon Snorkeling with Lunch and Transport", description: "A snorkeling trip to the Blue Lagoon with lunch and transport included.", price: "From $113", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/blue-lagoon-snorkeling-with-lunch-and-transport-in-ubud/img0/1600.webp" },
          },
          {
            title: "If you want the full day with a temple and waterfall",
            content: "This version combines the Blue Lagoon with an optional waterfall and temple stop over a longer day, worth it for travelers who want to make the long drive east count for as many stops as possible.",
            tourCard: { slug: "blue-lagoon-snorkeling-with-option-waterfall-and-temple-in-ubud", title: "Blue Lagoon Snorkeling with Option Waterfall and Temple", description: "A full-day Blue Lagoon snorkeling trip with an optional waterfall and temple stop.", price: "From $91", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/blue-lagoon-snorkeling-with-option-waterfall-and-temple-in-ubud/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "This is a genuinely long drive from Ubud to the island's east coast, so factor in real travel time on both ends of the day regardless of which version you book." },
        ],
        faqs: [
          { q: "What is the best Blue Lagoon snorkeling tour near Ubud?", a: "A Tanjung Jepun combo suits most visitors for two spots in one trip; the standard version with transport works well for a dependable, well-organized day." },
          { q: "How far is the Blue Lagoon from Ubud?", a: "It's a long drive to the island's east coast near Amed, so expect significant travel time on both ends." },
          { q: "Is the Blue Lagoon's water genuinely clear?", a: "Yes, it's a sheltered cove known for genuinely clear water, distinct from Bali's more common beach and river activities." },
        ],
      };

    case "is-blue-lagoon-snorkeling-worth-it-ubud":
      return {
        title: "Is Blue Lagoon Snorkeling Worth It near Ubud?",
        description: "An honest look at the Blue Lagoon snorkeling trip near Amed, a clear-water cove distinct from Bali's more common beach and river rafting activities.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/blue-lagoon-snorkeling-with-lunch-and-transport-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Blue Lagoon near Amed is a sheltered, genuinely clear-water cove with easy shore access, making it a dependable snorkeling spot distinct from Bali's more common beach days and river rafting activities, with lunch and transport included for a full day out.",
            tourCard: { slug: "blue-lagoon-snorkeling-with-lunch-and-transport-in-ubud", title: "Blue Lagoon Snorkeling with Lunch and Transport", description: "A snorkeling trip to the Blue Lagoon with lunch and transport included.", price: "From $113", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/blue-lagoon-snorkeling-with-lunch-and-transport-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuinely long drive from Ubud to the island's east coast — factor in real travel time on both ends of the day.",
          },
        ],
        faqs: [
          { q: "Is Blue Lagoon snorkeling worth it?", a: "Yes, for a dependable, genuinely clear-water cove, though it's a long drive from Ubud to reach the island's east coast." },
        ],
      };

    case "is-lempuyang-temple-tour-worth-it-ubud":
      return {
        title: "Is the Lempuyang Temple Tour Worth It from Ubud?",
        description: "An honest look at the Lempuyang Temple and East Bali tour, home to the famous 'Gate of Heaven' photo spot and panoramic Mount Agung views.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lempuyang-temple-and-east-bali-customizable-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Lempuyang Temple is home to the famous 'Gate of Heaven' mirrored photo spot, which has become genuinely iconic on social media, and the climb up to the temple itself also offers panoramic views of Mount Agung on a clear day, giving substance beyond just the photo.",
            tourCard: { slug: "lempuyang-temple-and-east-bali-customizable-tour", title: "Lempuyang Temple and East Bali Customizable Tour", description: "A customizable tour to Lempuyang Temple and East Bali.", price: "From $132", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/lempuyang-temple-and-east-bali-customizable-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go in with realistic expectations about the mirrored photo effect — it's created with a handheld mirror below the camera lens, not a literal reflecting pool.",
          },
        ],
        faqs: [
          { q: "Is Lempuyang Temple worth visiting from Ubud?", a: "Yes, for the iconic Gate of Heaven photo plus genuine Mount Agung views from the temple climb, though the mirror effect is staged, not a natural reflection." },
        ],
      };

    case "is-tulamben-wreck-diving-worth-it-ubud":
      return {
        title: "Is Tulamben WWII Wreck Diving Worth It near Ubud?",
        description: "An honest look at discover scuba diving at Tulamben's USAT Liberty wreck, one of the most accessible wreck dives in the world.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/discover-scuba-diving-and-wwii-liberty-wreck-at-tulamben-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The USAT Liberty, a sunken WWII cargo ship at Tulamben, is one of the most accessible wreck dives in the world, reachable close to shore at a shallow enough depth for an introductory dive, a genuinely different activity from Ubud's temple and rice terrace sightseeing.",
            tourCard: { slug: "discover-scuba-diving-and-wwii-liberty-wreck-at-tulamben-in-ubud", title: "Discover Scuba Diving and WWII Liberty Wreck at Tulamben", description: "An introductory scuba dive at the Tulamben USAT Liberty wreck.", price: "From $143", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/discover-scuba-diving-and-wwii-liberty-wreck-at-tulamben-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior diving certification is needed for a discover scuba session — a basic safety briefing and instructor supervision are included.",
          },
        ],
        faqs: [
          { q: "Is Tulamben wreck diving worth it?", a: "Yes, it's one of the most accessible wreck dives in the world, shallow and close enough to shore for an introductory dive with no certification needed." },
        ],
      };

    case "is-campuhan-ridge-walk-worth-it-ubud":
      return {
        title: "Is the Campuhan Ridge Walk Worth It in Ubud?",
        description: "An honest look at the half-day Campuhan Ridge and Ubud Palace tour, a free, scenic walking route through Ubud's hilly rice-field outskirts.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/half-day-campuhan-ridge-and-ubud-palace-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Campuhan Ridge is a well-known, genuinely scenic walking trail through grassy hills just outside central Ubud, and pairing it with a visit to Ubud Palace gives a good mix of nature and heritage sites within the town itself, no long drive required.",
            tourCard: { slug: "half-day-campuhan-ridge-and-ubud-palace-tour", title: "Half-Day Campuhan Ridge and Ubud Palace Tour", description: "A half-day tour combining the Campuhan Ridge walk with Ubud Palace.", price: "From $39", duration: "7 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/half-day-campuhan-ridge-and-ubud-palace-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go in the early morning for cooler temperatures and softer light over the ridge's grassy hills.",
          },
        ],
        faqs: [
          { q: "Is the Campuhan Ridge Walk worth it in Ubud?", a: "Yes, for a genuinely scenic walk and Ubud Palace visit without needing a long drive out of town." },
        ],
      };

    case "is-goa-gajah-elephant-cave-worth-it-ubud":
      return {
        title: "Is the Goa Gajah Elephant Cave Worth It in Ubud?",
        description: "An honest look at the Elephant Cave and Pakerisan UNESCO guided tour, a compact ancient cave temple site close to central Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/elephant-cave-and-pakerisan-unesco-guided-tour-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Goa Gajah, the Elephant Cave, is an ancient rock-cut sanctuary with a carved demon-face entrance, part of the UNESCO-listed Pakerisan watershed, and it's quick and close enough to central Ubud to pair easily with other half-day sightseeing without a long drive.",
            tourCard: { slug: "elephant-cave-and-pakerisan-unesco-guided-tour-in-ubud", title: "Elephant Cave and Pakerisan UNESCO Guided Tour", description: "A guided tour of the Goa Gajah Elephant Cave and Pakerisan UNESCO site.", price: "From $25", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/elephant-cave-and-pakerisan-unesco-guided-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a quick stop at 2 hours — a good add-on to pair with another half-day activity rather than a destination on its own.",
          },
        ],
        faqs: [
          { q: "Is the Elephant Cave worth visiting in Ubud?", a: "Yes, it's a quick, close UNESCO-listed ancient cave temple, a good add-on alongside other half-day Ubud sightseeing." },
        ],
      };

    case "is-mount-batur-sunrise-trek-worth-it-ubud":
      return {
        title: "Is the Mount Batur Sunrise Trek Worth It from Ubud?",
        description: "An honest look at the Mount Batur sunrise hike, Bali's single most popular trek, climbing an active volcano to watch dawn break over the caldera lake.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-hike-1-717-masl/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mount Batur is genuinely Bali's single most popular trek, a pre-dawn climb up an active volcano to watch sunrise break over its caldera lake and the Agung volcano beyond, manageable for most reasonably fit travellers without technical climbing experience.",
            tourCard: { slug: "mount-batur-sunrise-hike-1-717-masl", title: "Mount Batur Sunrise Hike, 1,717 MASL", description: "A guided pre-dawn hike up Mount Batur for sunrise.", price: "From $68", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mount-batur-sunrise-hike-1-717-masl/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The pre-dawn start is genuinely early, usually around 2-3am pickup — get what sleep you can beforehand rather than treating this as a leisurely morning activity.",
          },
        ],
        faqs: [
          { q: "Is the Mount Batur sunrise trek worth it?", a: "Yes, it's genuinely Bali's single most popular trek, manageable for most reasonably fit travellers without technical climbing experience." },
        ],
      };

    case "is-tirta-empul-purification-worth-it-ubud":
      return {
        title: "Is the Tirta Empul Purification Ritual Worth It in Ubud?",
        description: "An honest look at the Tirta Empul sacred water purification ritual, one of Bali's most significant Hindu temples and a genuine participatory ceremony rather than a sightseeing stop.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-sacred-water-purification-ritual-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Tirta Empul is one of Bali's most significant Hindu temples, built around a sacred spring, and the purification ritual has you actually participate, moving through a row of spouts in traditional dress, rather than just observing from the side — a genuinely different kind of temple visit from passive sightseeing.",
            tourCard: { slug: "tirta-empul-sacred-water-purification-ritual-in-ubud", title: "Tirta Empul Sacred Water Purification Ritual", description: "A guided purification ritual at the sacred Tirta Empul spring temple.", price: "From $45", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/tirta-empul-sacred-water-purification-ritual-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a change of clothes and a sarong — you'll get genuinely wet during the purification itself, not just observe it from dry ground.",
          },
        ],
        faqs: [
          { q: "Is the Tirta Empul purification ritual worth it?", a: "Yes, for actually participating in the ritual yourself rather than just observing, a genuinely different kind of temple visit from passive sightseeing." },
        ],
      };

    case "is-monkey-forest-worth-it-ubud":
      return {
        title: "Is the Ubud Monkey Forest Worth It?",
        description: "An honest look at the Ubud Monkey Forest, a sacred forest sanctuary home to hundreds of free-roaming long-tailed macaques alongside ancient temples.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789444605/tours/ubud/tours/ubud_1789444604821_0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "The Monkey Forest is a sacred sanctuary home to several hundred free-roaming long-tailed macaques, with ancient temples and a dense forest canopy woven through the whole site, genuinely close enough to central Ubud to pair with other sightseeing the same day.",
            tourCard: { slug: "ubud-monkey-forests-temple-waterfall-and-rice-terr", title: "Ubud Monkey Forest, Temple, Waterfall and Rice Terrace", description: "A tour combining the Monkey Forest with a temple, waterfall, and rice terrace.", price: "From $70", duration: "10 hours", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1789444605/tours/ubud/tours/ubud_1789444604821_0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Keep food, sunglasses, and loose items secured — the macaques are genuinely bold and will grab anything accessible.",
          },
        ],
        faqs: [
          { q: "Is the Ubud Monkey Forest worth visiting?", a: "Yes, for genuine free-roaming macaques among ancient temples and dense forest, close enough to central Ubud to pair with other sightseeing." },
        ],
      };

    case "is-gunung-kawi-temple-worth-it-ubud":
      return {
        title: "Is the Gunung Kawi Temple Worth It near Ubud?",
        description: "An honest look at Gunung Kawi, a UNESCO-listed ancient temple complex with royal shrines carved directly into river-gorge rock faces.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/gunung-kawi-temple-and-pakerisan-unesco-guided-tour-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Gunung Kawi is an 11th-century complex of royal shrines carved directly into the rock faces of a river gorge, part of the UNESCO-listed Pakerisan watershed and genuinely different from the Hindu temple visits most Ubud itineraries otherwise cover.",
            tourCard: { slug: "gunung-kawi-temple-and-pakerisan-unesco-guided-tour-in-ubud", title: "Gunung Kawi Temple and Pakerisan UNESCO Guided Tour", description: "A guided tour of the ancient Gunung Kawi rock-cut shrines.", price: "From $24", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/gunung-kawi-temple-and-pakerisan-unesco-guided-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "There are genuine steps down into the gorge to reach the shrines — manageable for most fitness levels but not a flat walk.",
          },
        ],
        faqs: [
          { q: "Is Gunung Kawi worth visiting near Ubud?", a: "Yes, for genuinely ancient royal shrines carved into a river gorge, a UNESCO-listed site distinct from the area's usual temple visits." },
        ],
      };

    case "is-yoga-healing-worth-it-ubud":
      return {
        title: "Is a Yoga and Healing Session Worth It in Ubud?",
        description: "An honest look at Ubud's yoga and healing meditation sessions, reflecting the town's well-known reputation as a wellness and spiritual retreat destination.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ubud-yoga-and-healing-meditation/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ubud has a genuine, well-earned reputation as a wellness and spiritual retreat destination, and a standalone yoga and healing meditation session gives a taste of that reputation without committing to a multi-day retreat program, a good lower-key break between days of temple and rice terrace sightseeing.",
            tourCard: { slug: "ubud-yoga-and-healing-meditation", title: "Ubud Yoga and Healing Meditation", description: "A yoga and healing meditation session in Ubud.", price: "From $34", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ubud-yoga-and-healing-meditation/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good lower-key activity to pair with a rest day between more physically demanding sightseeing or trekking days.",
          },
        ],
        faqs: [
          { q: "Is a yoga and healing session worth it in Ubud?", a: "Yes, for a genuine taste of the town's well-earned wellness reputation without committing to a multi-day retreat program." },
        ],
      };

    case "is-mount-agung-sunrise-trek-worth-it-ubud":
      return {
        title: "Is the Mount Agung Sunrise Trek Worth It from Ubud?",
        description: "An honest look at the Mount Agung sunrise trek, Bali's highest and most sacred volcano, distinct from the more commonly climbed Mount Batur.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-agung-sunrise-trekking-with-breakfast-all-inclusive-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mount Agung is Bali's highest and most spiritually significant volcano, a genuinely tougher and less crowded climb than the popular Mount Batur, making it the right call for travelers who already have decent hiking fitness and want a more serious challenge.",
            tourCard: { slug: "mount-agung-sunrise-trekking-with-breakfast-all-inclusive-in-ubud", title: "Mount Agung Sunrise Trekking with Breakfast", description: "An all-inclusive sunrise trek up Mount Agung, Bali's highest volcano, with breakfast.", price: "From $242", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mount-agung-sunrise-trekking-with-breakfast-all-inclusive-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is genuinely more demanding than Mount Batur — come with real hiking fitness and expect a longer, steeper climb.",
          },
        ],
        faqs: [
          { q: "Is the Mount Agung sunrise trek worth it from Ubud?", a: "Yes, for hikers wanting a tougher, less crowded, and more spiritually significant climb than the popular Mount Batur." },
        ],
      };

    case "is-palm-reading-worth-it-ubud":
      return {
        title: "Is the Balinese Palm Reading Experience Worth It in Ubud?",
        description: "An honest look at the palm reading experience with a traditional Balinese palm reader in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/palm-reading-experience-with-a-balinese-palm-reader-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "At just 40 minutes and a modest price, a session with a traditional Balinese palm reader is a low-commitment, culturally curious activity, fitting neatly in Ubud's reputation as a spiritual and wellness-focused town.",
            tourCard: { slug: "palm-reading-experience-with-a-balinese-palm-reader-in-ubud", title: "Palm Reading Experience with a Balinese Palm Reader", description: "A traditional Balinese palm reading experience in Ubud.", price: "From $68", duration: "40 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/palm-reading-experience-with-a-balinese-palm-reader-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go in with a curious, open mindset rather than expecting rigorous predictions — this is a cultural experience first.",
          },
        ],
        faqs: [
          { q: "Is the Balinese palm reading experience worth it in Ubud?", a: "Yes, as a low-commitment, culturally curious activity that fits well with Ubud's spiritual and wellness-focused reputation." },
        ],
      };

    case "is-silver-jewelry-making-worth-it-ubud":
      return {
        title: "Is the Silver Jewelry Making Class Worth It in Ubud?",
        description: "An honest look at the silver jewelry making class in Ubud, a hands-on craft lesson with pool access included.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/ubud-silver-jewelry-making-class-with-pool-access/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bali has a genuine silversmithing tradition, and this hands-on class lets you make a real piece of jewelry to take home, with pool access thrown in making it a relaxed, well-rounded half-day activity.",
            tourCard: { slug: "ubud-silver-jewelry-making-class-with-pool-access", title: "Ubud Silver Jewelry Making Class with Pool Access", description: "A hands-on silver jewelry making class in Ubud with pool access included.", price: "From $58", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/ubud-silver-jewelry-making-class-with-pool-access/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit to make use of the included pool access afterward, a nice way to extend the visit.",
          },
        ],
        faqs: [
          { q: "Is the silver jewelry making class worth it in Ubud?", a: "Yes, you leave with a genuine handmade piece, and the included pool access makes it a well-rounded half-day activity." },
        ],
      };

    case "is-trunyan-village-tour-worth-it-ubud":
      return {
        title: "Is the Trunyan Village & Lake Batur Photography Tour Worth It?",
        description: "An honest look at the Trunyan Village and Lake Batur photography tour, visiting a traditional Bali Aga village with a unique open-air burial custom.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/trunyan-village-and-lake-batur-photography-tour-guide/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Trunyan is a genuinely distinct Bali Aga village known for its unusual open-air burial custom under a fragrant taru menyan tree, reachable only by boat across Lake Batur, giving this photography tour a culturally unique angle you won't find elsewhere in Bali.",
            tourCard: { slug: "trunyan-village-and-lake-batur-photography-tour-guide", title: "Trunyan Village & Lake Batur Photography Tour", description: "A guided photography tour to Trunyan Village and Lake Batur.", price: "From $114", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/trunyan-village-and-lake-batur-photography-tour-guide/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Approach the burial site with respect — it's an active cultural and spiritual practice, not a staged tourist attraction.",
          },
        ],
        faqs: [
          { q: "Is the Trunyan Village tour worth it?", a: "Yes, it offers a culturally unique angle on Bali Aga traditions you won't find elsewhere, reachable only by boat across Lake Batur." },
        ],
      };

    case "is-lovina-dolphin-watching-worth-it-ubud":
      return {
        title: "Is the Lovina Dolphin Watching and Snorkeling Tour Worth It from Ubud?",
        description: "An honest look at the Lovina dolphin watching and snorkeling day tour from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/lovina-dolphin-watching-and-snorkeling-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Lovina on Bali's north coast has a genuine wild dolphin population, and an early-morning boat trip there plus snorkeling afterward gives a full day's worth of wildlife and water activity, distinct from Ubud's temple-and-rice-terrace itinerary — worth it specifically if you have a full day to spare and genuinely want to see dolphins in the wild.",
            tourCard: { slug: "lovina-dolphin-watching-and-snorkeling-tour", title: "Lovina Dolphin Watching and Snorkeling Tour", description: "A day tour to Lovina for dolphin watching and snorkeling.", price: "From $22", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/lovina-dolphin-watching-and-snorkeling-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Set expectations realistically — dolphin sightings are common but not guaranteed, since these are wild animals, not a performance show.",
          },
        ],
        faqs: [
          { q: "Is the Lovina dolphin watching tour worth it from Ubud?", a: "Yes, if you have a full day to spare and genuinely want to see wild dolphins — sightings are common but never guaranteed." },
        ],
      };

    case "is-melukat-purification-ceremony-worth-it-ubud":
      return {
        title: "Is the Traditional Balinese Melukat Purification Ceremony Worth It in Ubud?",
        description: "An honest look at the traditional Balinese Melukat purification ceremony in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/traditional-balinese-melukat-purification-ceremony-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Melukat is a genuine personal purification ritual using holy spring water, distinct from the larger, more tourist-visited Tirta Empul site — this version focuses on a smaller, more intimate ceremony guided by a priest, worth it specifically for travelers wanting a more personal spiritual experience rather than a photo-stop temple visit.",
            tourCard: { slug: "traditional-balinese-melukat-purification-ceremony-in-ubud", title: "Traditional Balinese Melukat Purification Ceremony in Ubud", description: "A traditional Balinese Melukat purification ceremony guided by a priest.", price: "From $35", duration: "40 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/traditional-balinese-melukat-purification-ceremony-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a change of clothes since the ritual involves holy water, and approach it with genuine respect rather than treating it purely as a photo opportunity.",
          },
        ],
        faqs: [
          { q: "Is the Melukat purification ceremony worth it in Ubud?", a: "Yes, for a more personal, intimate spiritual ritual than the larger, more touristed Tirta Empul site." },
        ],
      };

    case "is-river-tubing-adventure-worth-it-ubud":
      return {
        title: "Is the White Water River Tubing Adventure Worth It in Ubud?",
        description: "An honest look at the white water river tubing adventure with a guide in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/white-water-river-tubing-adventure-with-guide-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "River tubing down rapids on an inflatable tube is a more relaxed, lower-commitment alternative to full white-water rafting, giving a genuine adrenaline hit without needing a full-size raft crew or extensive paddling skill.",
            tourCard: { slug: "white-water-river-tubing-adventure-with-guide-in-ubud", title: "White Water River Tubing Adventure with Guide in Ubud", description: "A guided white water river tubing adventure in Ubud.", price: "From $38", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/white-water-river-tubing-adventure-with-guide-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "You'll get genuinely soaked — bring a change of clothes and secure any valuables in a dry bag beforehand.",
          },
        ],
        faqs: [
          { q: "Is the river tubing adventure worth it in Ubud?", a: "Yes, as a more relaxed, lower-commitment alternative to full white-water rafting, with a genuine adrenaline hit." },
        ],
      };

    case "is-still-life-painting-workshop-worth-it-ubud":
      return {
        title: "Is the Still Life Painting Workshop at BK Creative Hub Worth It in Ubud?",
        description: "An honest look at the still life painting workshop at BK Creative Hub in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ubud has a genuine arts-village heritage, and a guided still life painting session gives a hands-on creative outlet distinct from the city's silver-jewelry and batik craft workshops — a good fit for travelers who specifically want to paint rather than make a wearable souvenir.",
            tourCard: { slug: "still-life-painting-workshop-at-bk-creative-hub-in-ubud", title: "Still Life Painting Workshop at BK Creative Hub in Ubud", description: "A guided still life painting workshop at BK Creative Hub.", price: "From $37", duration: "1.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior painting experience is needed — the guided format is built for beginners wanting a relaxed creative session.",
          },
        ],
        faqs: [
          { q: "Is the still life painting workshop worth it in Ubud?", a: "Yes, for a relaxed, beginner-friendly creative outlet distinct from the city's jewelry and batik craft workshops." },
        ],
      };

    case "is-wood-carving-experience-worth-it-ubud":
      return {
        title: "Is the Ubud Wood Carving Experience Worth It?",
        description: "An honest look at the wood carving experience in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Ubud has a genuine tradition of Balinese wood carving, and this hands-on workshop teaches real technique rather than just selling a finished piece, worth it for travelers wanting a tangible craft skill and souvenir distinct from the city's silver-jewelry and batik options.",
            tourCard: { slug: "ubud-wood-carving-experience-ubud", title: "Ubud Wood Carving Experience", description: "A hands-on traditional Balinese wood carving workshop in Ubud.", price: "From $38", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Your finished carving needs time to cure before travel — ask the workshop how best to pack it for your trip home.",
          },
        ],
        faqs: [
          { q: "Is the wood carving experience worth it in Ubud?", a: "Yes, for a genuine hands-on craft skill and a tangible souvenir, distinct from the city's jewelry and batik workshops." },
        ],
      };

    case "is-macrame-workshop-worth-it-ubud":
      return {
        title: "Is the Macramé Bag Making Workshop at BK Creative Hub Worth It?",
        description: "An honest look at the macramé bag making workshop at BK Creative Hub in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Macramé knotting is a genuinely different textile craft from Ubud's usual batik and wood-carving workshops, worth it specifically for travelers wanting a practical, usable souvenir — a finished bag — rather than purely decorative artwork.",
            tourCard: { slug: "macram-bag-making-workshop-at-bk-creative-hub-in-ubud", title: "Macramé Bag Making Workshop at BK Creative Hub in Ubud", description: "A hands-on macramé bag making workshop at BK Creative Hub in Ubud.", price: "From $42", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior crafting experience is needed — the knotting technique is taught step by step for complete beginners.",
          },
        ],
        faqs: [
          { q: "Is the macramé bag making workshop worth it in Ubud?", a: "Yes, for a practical, usable souvenir you can actually carry, rather than purely decorative craft artwork." },
        ],
      };

    case "is-keliki-painting-experience-worth-it-ubud":
      return {
        title: "Is the Threads of Tradition Keliki Painting Experience Worth It in Ubud?",
        description: "An honest look at the miniature Keliki painting experience near Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Keliki painting is a genuine, highly detailed miniature Balinese art style named after the village where it originated, worth it specifically for travelers wanting a traditional cultural craft rather than the more generic still-life painting session offered elsewhere in Ubud.",
            tourCard: { slug: "threads-of-tradition-a-miniature-keliki-painting-experience-in-ubud", title: "Threads of Tradition: A Miniature Keliki Painting Experience in Ubud", description: "A miniature Keliki painting experience near Ubud.", price: "From $38", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect fine, detailed brushwork — this is a slower, more meticulous style than a loose, quick painting session.",
          },
        ],
        faqs: [
          { q: "Is the Keliki painting experience worth it in Ubud?", a: "Yes, specifically for travelers wanting a traditional, culturally rooted Balinese art style rather than a generic painting session." },
        ],
      };

    case "is-gianyar-night-market-food-tour-worth-it-ubud":
      return {
        title: "Is the Gianyar Night Market Food Tour Worth It from Ubud?",
        description: "An honest look at the Gianyar night market food tour with 17+ tastings from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Gianyar's night market is a genuinely local food scene rarely visited by tourists, and this tour's 17-plus tastings cover far more ground than a single restaurant meal, worth it specifically for travelers wanting an authentic, high-volume food experience after dark.",
            tourCard: { slug: "gianyar-night-market-food-tour-with-up-to-17-tastings-in-ubud", title: "Gianyar Night Market Food Tour with up to 17+ Tastings in Ubud", description: "A night market food tour in Gianyar with up to 17 tastings.", price: "From $42", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/still-life-painting-workshop-at-bk-creative-hub-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pace yourself across the stops — with 17-plus tastings, this is meant to be a grazing experience, not a single large meal.",
          },
        ],
        faqs: [
          { q: "Is the Gianyar night market food tour worth it from Ubud?", a: "Yes, for an authentic, high-volume local food experience covering far more ground than a single restaurant meal." },
        ],
      };

    case "is-mount-rinjani-trek-worth-it-ubud":
      return {
        title: "Is the Mount Rinjani 3D/2N Trek Worth It from Ubud?",
        description: "An honest look at the Mount Rinjani 3-day, 2-night trek to the summit, lake and hot spring from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-rinjani-trekking-3d-2n-to-summit-lake-and-hot-spring-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mount Rinjani on Lombok is Indonesia's second-highest volcano, and a multi-day trek to its crater lake and hot spring gives a genuinely serious mountaineering experience far beyond Bali's sunrise treks on Batur or Agung, worth it for fit travelers wanting a real multi-day wilderness challenge.",
            tourCard: { slug: "mount-rinjani-trekking-3d-2n-to-summit-lake-and-hot-spring-in-ubud", title: "Mount Rinjani Trekking 3D/2N To Summit, Lake and Hot Spring in Ubud", description: "A 3-day, 2-night trek to Mount Rinjani's summit, crater lake and hot spring.", price: "From $288", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/mount-rinjani-trekking-3d-2n-to-summit-lake-and-hot-spring-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Train for multi-day hiking with elevation gain beforehand, and pack real cold-weather layers for the summit push.",
          },
        ],
        faqs: [
          { q: "Is the Mount Rinjani trek worth it from Ubud?", a: "Yes, for fit travelers wanting a genuinely serious multi-day mountain trek, far beyond Bali's shorter sunrise climbs on Batur or Agung." },
        ],
      };

    case "is-padi-open-water-course-worth-it-ubud":
      return {
        title: "Is the 3-Day PADI Open Water Diver Course Worth It from Ubud?",
        description: "An honest look at the 3-day PADI Open Water diver certification course from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/3-day-padi-open-water-diver-course-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Getting a real PADI Open Water certification during your Bali trip gives you a credential usable at dive destinations worldwide, and Bali's waters are genuinely good for training, worth it for travelers who want to start diving seriously rather than just a one-off discover-scuba session.",
            tourCard: { slug: "3-day-padi-open-water-diver-course-in-ubud", title: "3-Day PADI Open Water Diver Course in Ubud", description: "A 3-day PADI Open Water diver certification course based from Ubud.", price: "From $553", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/3-day-padi-open-water-diver-course-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Block out the full 3 days with no other plans, since the course involves genuine classroom time alongside the pool and ocean dives.",
          },
        ],
        faqs: [
          { q: "Is the PADI Open Water course worth it from Ubud?", a: "Yes, for travelers wanting a real, globally usable diving certification rather than just a one-off discover-scuba experience." },
        ],
      };

    case "is-mount-batur-dirt-bike-worth-it-ubud":
      return {
        title: "Is the Mount Batur Dirt Bike Adventure Worth It from Ubud?",
        description: "An honest look at the Mountain Batur dirt bike adventure with lunch from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mountain-batur-dirt-bike-adventure-and-lunch-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Riding a dirt bike across Mount Batur's volcanic terrain gives a genuinely more active, adrenaline-focused experience than the standard sunrise hike, worth it for travelers who want to engage with the volcano's landscape physically rather than walking it before dawn.",
            tourCard: { slug: "mountain-batur-dirt-bike-adventure-and-lunch-ubud", title: "Mountain Batur Dirt Bike Adventure and Lunch (Ubud)", description: "A dirt bike adventure across Mount Batur's volcanic terrain with lunch.", price: "From $376", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/mountain-batur-dirt-bike-adventure-and-lunch-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm riding experience requirements with the operator beforehand, since this covers genuine off-road volcanic terrain.",
          },
        ],
        faqs: [
          { q: "Is the Mount Batur dirt bike adventure worth it from Ubud?", a: "Yes, for travelers wanting a genuinely more active, adrenaline-focused way to engage with the volcano than the standard sunrise hike." },
        ],
      };

    case "is-tabanan-jeep-village-workshop-worth-it-ubud":
      return {
        title: "Is the Tabanan Private Jeep and Balinese Village Workshop Worth It?",
        description: "An honest look at the Tabanan private jeep, Balinese village workshop and lunch tour from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/tabanan-private-jeep-balinese-village-workshop-and-lunch-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Exploring Tabanan's rice-growing countryside by open jeep with a stop at a genuine village craft workshop gives a more active, hands-on day than a standard temple-and-rice-terrace circuit, worth it for travelers wanting real rural immersion alongside the scenery.",
            tourCard: { slug: "tabanan-private-jeep-balinese-village-workshop-and-lunch-in-ubud", title: "Tabanan: Private Jeep, Balinese Village Workshop and Lunch in Ubud", description: "A private jeep tour of Tabanan with a Balinese village workshop and lunch.", price: "From $301", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/tabanan-private-jeep-balinese-village-workshop-and-lunch-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask what craft the village workshop covers before booking, since it can vary between operators and seasons.",
          },
        ],
        faqs: [
          { q: "Is the Tabanan jeep and village workshop tour worth it from Ubud?", a: "Yes, for travelers wanting real rural immersion and hands-on craft experience alongside Tabanan's rice-growing scenery." },
        ],
      };

    case "is-romantic-candlelit-river-dinner-worth-it-ubud":
      return {
        title: "Is the Romantic Candlelit Dinner by the River Worth It in Ubud?",
        description: "An honest look at the romantic candlelit dinner by the river in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/romantic-candlelit-dinner-by-the-river-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A candlelit table set up directly beside Ubud's riverside jungle gives a genuinely dramatic, private setting for couples, worth it specifically for special occasions where travelers want the moment to feel memorable rather than just a nice restaurant meal.",
            tourCard: { slug: "romantic-candlelit-dinner-by-the-river-in-ubud", title: "Romantic Candlelit Dinner by the River in Ubud", description: "A romantic candlelit dinner setup by the river in Ubud.", price: "From $567", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/romantic-candlelit-dinner-by-the-river-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book for early evening, since the riverside jungle setting depends on good light before it gets fully dark for photos.",
          },
        ],
        faqs: [
          { q: "Is the romantic candlelit river dinner worth it in Ubud?", a: "Yes, for special-occasion travelers wanting a genuinely dramatic, private setting rather than a standard restaurant meal." },
        ],
      };

    case "is-lempuyang-professional-photographer-worth-it-ubud":
      return {
        title: "Is the Lempuyang Gate of Heaven with Professional Photographer Worth It?",
        description: "An honest look at the Lempuyang Gate of Heaven tour with a professional photographer from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/discover-lempuyang-gate-of-heaven-professional-photographer-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Bringing a professional photographer to Bali's most photographed temple gate gets a genuinely better result than handing your phone to a stranger in the queue, worth it for travelers who specifically want quality images of the iconic reflection shot.",
            tourCard: { slug: "discover-lempuyang-gate-of-heaven-professional-photographer-ubud", title: "Discover: Lempuyang Gate of Heaven Professional Photographer (Ubud)", description: "A tour to Lempuyang's Gate of Heaven with a professional photographer.", price: "From $271", duration: "9 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/discover-lempuyang-gate-of-heaven-professional-photographer-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go with an early departure to beat the queue, since the gate photo can take an hour or more to reach by mid-morning.",
          },
        ],
        faqs: [
          { q: "Is the Lempuyang tour with a professional photographer worth it?", a: "Yes, for travelers specifically wanting quality images of the iconic gate reflection shot, better than relying on a stranger in the queue." },
        ],
      };

    case "is-west-bali-national-park-menjangan-worth-it-ubud":
      return {
        title: "Is the West Bali National Park Hike & Menjangan Island Snorkeling Worth It?",
        description: "An honest look at the West Bali National Park hike and Menjangan Island snorkeling tour from Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/west-bali-national-park-hike-and-menjangan-island-snorkeling-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "West Bali National Park's forest hike paired with Menjangan Island's genuinely clear-water snorkeling gives a combination of jungle and reef scenery far from Bali's more crowded southern beaches, worth it for travelers wanting a nature-focused day away from the usual circuit.",
            tourCard: { slug: "west-bali-national-park-hike-and-menjangan-island-snorkeling-ubud", title: "West Bali: National Park Hike and Menjangan Island Snorkeling (Ubud)", description: "A hike through West Bali National Park with Menjangan Island snorkeling.", price: "From $226", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/west-bali-national-park-hike-and-menjangan-island-snorkeling-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "It's a long drive from Ubud to West Bali, so confirm total travel time before booking if you're short on days.",
          },
        ],
        faqs: [
          { q: "Is the West Bali National Park and Menjangan Island tour worth it from Ubud?", a: "Yes, for travelers wanting genuine jungle and reef scenery away from Bali's more crowded southern beaches." },
        ],
      };

    case "is-mount-rinjani-2d1n-sembalun-worth-it-ubud":
      return {
        title: "Is the Mount Rinjani 2D/1N Trek to Sembalun Views Worth It?",
        description: "An honest look at the 2-day, 1-night Mount Rinjani trek to Sembalun views.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-rinjani-2d-1n-trekking-to-sembalun-views-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This shorter 2D/1N Rinjani trek reaches the Sembalun crater-rim views without committing to the full 3D/2N summit expedition, worth it for travelers who want genuine Rinjani scenery but can't spare the extra day for the summit push.",
            tourCard: { slug: "mount-rinjani-2d-1n-trekking-to-sembalun-views-in-ubud", title: "Mount Rinjani: 2D/1N Trekking To Sembalun Views in Ubud", description: "A 2-day, 1-night trek to Mount Rinjani's Sembalun crater-rim views.", price: "From $247", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/mount-rinjani-2d-1n-trekking-to-sembalun-views-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack warm layers for the overnight camp, since Rinjani's elevation gets genuinely cold after dark.",
          },
        ],
        faqs: [
          { q: "Is the 2D/1N Mount Rinjani trek to Sembalun views worth it?", a: "Yes, for travelers wanting genuine Rinjani crater-rim scenery without committing to the longer 3D/2N summit expedition." },
        ],
      };

    case "is-trunyan-cemetery-boat-worth-it-ubud":
      return {
        title: "Is the Trunyan Cemetery Paddling Boat Tour Worth It from Ubud?",
        description: "An honest look at the Trunyan Cemetery paddling boat tour, visiting Bali's unusual above-ground burial village.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/trunyan-cemetery-paddling-boat-tour-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Trunyan's genuinely unusual burial tradition, where bodies are laid above ground rather than cremated or buried, gives real cultural insight unlike anywhere else in Bali, worth it for travelers with a respectful interest in local customs beyond typical temple sightseeing.",
            tourCard: { slug: "trunyan-cemetery-paddling-boat-tour-in-ubud", title: "Trunyan Cemetery Paddling Boat Tour in Ubud", description: "A paddling boat tour to the Trunyan Cemetery burial village from Ubud.", price: "From $159", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/trunyan-cemetery-paddling-boat-tour-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Approach this with genuine respect — it's an active cultural site tied to real local beliefs, not a curiosity attraction." },
        ],
        faqs: [
          { q: "Is the Trunyan Cemetery paddling boat tour worth it from Ubud?", a: "Yes, for travelers with a genuine, respectful interest in Bali's unusual burial traditions, offering insight unlike anywhere else on the island." }
        ],
      };

    case "is-floating-sound-bath-worth-it-ubud":
      return {
        title: "Is the Svara Nadi Floating Sound Bath Worth It in Ubud?",
        description: "An honest look at the Svara Nadi floating sound bath experience in Sanggraloka, Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/svara-nadi-floating-sound-bath-in-sanggraloka-ubud-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Floating in water while a sound bath plays gives a genuinely different, deeply relaxing wellness experience than a standard massage or yoga class, worth it for travelers specifically seeking Ubud's wellness scene at its most immersive.",
            tourCard: { slug: "svara-nadi-floating-sound-bath-in-sanggraloka-ubud-ubud", title: "Svara Nadi Floating Sound Bath in Sanggraloka Ubud", description: "A floating sound bath wellness experience in Sanggraloka, Ubud.", price: "From $159", duration: "1 hour", image: "https://images.asiabylocals.com/asiabylocals/tours/svara-nadi-floating-sound-bath-in-sanggraloka-ubud-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come with an open mind and no tight schedule afterward — genuine sound bath relaxation can leave you drowsy." },
        ],
        faqs: [
          { q: "Is the Svara Nadi floating sound bath worth it in Ubud?", a: "Yes, for travelers specifically seeking Ubud's wellness scene at its most immersive, genuinely different from a standard massage or yoga class." }
        ],
      };

    case "is-leather-journal-workshop-worth-it-ubud":
      return {
        title: "Is the Create Your Own Leather Journal Workshop Worth It in Ubud?",
        description: "An honest look at Ubud's hands-on leather journal-making workshop.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/create-your-own-leather-journal-a5-size-in-ubud-ubud/img0/1600.webp",
        sections: [
          {
                title: "The Short Answer", content: "Making a real A5 leather journal from scratch gives a genuinely practical, long-lasting souvenir, worth it for travelers wanting a hands-on craft activity with an everyday-useful result rather than a purely decorative piece.",
            tourCard: { slug: "create-your-own-leather-journal-a5-size-in-ubud-ubud", title: "Create Your Own Leather Journal (A5 Size) in Ubud", description: "A hands-on workshop making an A5-size leather journal in Ubud.", price: "From $182", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/create-your-own-leather-journal-a5-size-in-ubud-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior leatherworking experience is needed — instructors genuinely guide beginners through every step." },
        ],
        faqs: [
          { q: "Is the leather journal workshop worth it in Ubud?", a: "Yes, for a genuinely practical, long-lasting souvenir you make yourself, rather than a purely decorative craft piece." }
        ],
      };

    case "is-cretya-infinity-pool-worth-it-ubud":
      return {
        title: "Is the Cretya Infinity Pool, Hidden Waterfall and Water Temple Tour Worth It in Ubud?",
        description: "An honest look at the combined Cretya infinity pool, hidden waterfall, and water temple tour in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/cretya-infinity-pool-hidden-waterfall-and-water-temple-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining a genuinely photogenic infinity pool with a hidden waterfall and a water temple gives a well-rounded mix of relaxation, nature, and culture in one trip, worth it for travelers wanting variety beyond a single attraction visit.",
            tourCard: { slug: "cretya-infinity-pool-hidden-waterfall-and-water-temple-in-ubud", title: "Cretya Infinity Pool, Hidden Waterfall and Water Temple in Ubud", description: "A combined tour of the Cretya infinity pool, a hidden waterfall, and a water temple in Ubud.", price: "From $158", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/cretya-infinity-pool-hidden-waterfall-and-water-temple-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit specifically for the infinity pool portion, and modest wear for the water temple visit." },
        ],
        faqs: [
          { q: "Is the Cretya infinity pool, waterfall and water temple tour worth it in Ubud?", a: "Yes, for travelers wanting a genuinely well-rounded mix of relaxation, nature, and culture in a single trip." }
        ],
      };

    case "is-sangeh-monkey-forest-waterfall-atv-worth-it-ubud":
      return {
        title: "Is the Sangeh Monkey Forest, Waterfall and ATV Tour Worth It in Ubud?",
        description: "An honest look at the combined Sangeh Monkey Forest, waterfall, and ATV tour with lunch in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sangeh-monkey-forest-waterfall-and-atv-tour-with-lunch-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Sangeh's monkey forest is genuinely less crowded than Ubud's own Sacred Monkey Forest, and pairing it with a waterfall stop and ATV ride gives a well-rounded, active day, worth it for travelers wanting wildlife, nature, and adventure in one trip.",
            tourCard: { slug: "sangeh-monkey-forest-waterfall-and-atv-tour-with-lunch-in-ubud", title: "Sangeh Monkey Forest, Waterfall and ATV Tour with Lunch in Ubud", description: "A combined tour of Sangeh Monkey Forest, a waterfall, and an ATV ride with lunch in Ubud.", price: "From $189", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sangeh-monkey-forest-waterfall-and-atv-tour-with-lunch-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Keep food and loose items secured around the monkeys, since they're genuinely bold about grabbing anything within reach." },
        ],
        faqs: [
          { q: "Is the Sangeh Monkey Forest, waterfall and ATV tour worth it in Ubud?", a: "Yes, for travelers wanting genuinely less-crowded wildlife viewing combined with nature and adventure in one well-rounded day." }
        ],
      };

    case "is-leather-wallet-craft-experience-worth-it-ubud":
      return {
        title: "Is the Ubud Leather Wallet Craft Experience Worth It?",
        description: "An honest look at Ubud's hands-on leather wallet-making craft experience.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuine souvenir you made yourself rather than another bought item — this hands-on workshop walks you through crafting your own leather wallet from start to finish, a distinctive alternative to Ubud's usual cooking or painting classes.",
            tourCard: { slug: "make-a-leather-wallet-your-way-ubud-craft-experience-ubud", title: "Make a Leather Wallet, Your Way – Ubud Craft Experience (Ubud)", description: "A hands-on workshop crafting your own leather wallet in Ubud.", price: "From $163", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Expect genuine hands-on time with tools and materials — this is a real craft lesson, not a watch-and-buy demonstration.",
          },
        ],
        faqs: [
          { q: "Is the leather wallet craft experience worth it in Ubud?", a: "Yes, for travelers wanting a genuine hands-on souvenir they made themselves, distinct from Ubud's usual cooking or art classes." },
        ],
      };

    case "is-spiritual-healing-session-worth-it-ubud":
      return {
        title: "Is the Ubud Spiritual Healing Session Worth It?",
        description: "An honest look at Ubud's spiritual healing session with pickup and transfer included.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Worth it specifically for travelers genuinely interested in Balinese spiritual practices — this is a one-on-one healing session with a local practitioner, with pickup and transfer handled, rather than a generic spa treatment marketed as spiritual.",
            tourCard: { slug: "spiritual-healing-session-with-pickup-and-transfer-in-ubud", title: "Spiritual Healing Session with Pickup and Transfer in Ubud", description: "A spiritual healing session with a local practitioner in Ubud, including pickup and transfer.", price: "From $271", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Go in with an open mind and clear expectations — this is a genuine cultural and spiritual practice, not a spa massage, so it suits a different kind of traveler.",
          },
        ],
        faqs: [
          { q: "Is the spiritual healing session worth it in Ubud?", a: "Yes, for travelers with genuine interest in Balinese spiritual practices, though it's not a spa treatment and suits a specific mindset." },
        ],
      };

    case "is-cow-feeding-harvest-cooking-worth-it-ubud":
      return {
        title: "Is the Ubud Family Private Cooking with Harvest and Cow Feeding Worth It?",
        description: "An honest look at Ubud's family cooking class that includes harvesting ingredients and feeding cows on a working farm.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, especially for families with kids — this goes beyond a standard cooking class by adding hands-on harvesting of your own ingredients and feeding cows on an actual working farm, a genuinely immersive alternative to a market-and-kitchen-only cooking class.",
            tourCard: { slug: "family-private-cooking-with-harvest-and-cow-feeding-in-ubud", title: "Family Private Cooking with Harvest and Cow Feeding in Ubud", description: "A private family cooking class including ingredient harvesting and cow feeding in Ubud.", price: "From $204", duration: "Half day", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/9af855c76466d7cdb6e6e9493abe310cf589ecb43f6c4fa3a2239147d9e82c94.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Kids who enjoy animals and getting hands-on will get the most out of this compared to a standard restaurant-style cooking demo.",
          },
        ],
        faqs: [
          { q: "Is the cow feeding and harvest cooking class worth it in Ubud?", a: "Yes, especially for families, as a more immersive alternative to a standard market-and-kitchen cooking class." },
        ],
      };

    case "is-aura-chakras-purification-worth-it-ubud":
      return {
        title: "Is the Ubud Palm Reading, Aura Chakras & Purification Session Worth It?",
        description: "An honest look at Ubud's combined palm reading, aura and chakra reading, and purification and blessing session.",
        heroImage: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Worth it for travelers curious about Balinese spiritual readings specifically — this bundles palm reading, aura and chakra assessment, and a purification and blessing ceremony into one session, going further into mystical practice than the standalone palm reading experiences Ubud is known for.",
            tourCard: { slug: "palm-reading-aura-chakras-purification-and-blessing-in-ubud", title: "Palm Reading, Aura Chakras, Purification and Blessing in Ubud", description: "A combined palm reading, aura/chakra reading, and purification blessing session in Ubud.", price: "From $191", duration: "A few hours", image: "https://cdn.getyourguide.com/image/format=auto,quality=90/tour_img/0a8efd7bac6be42a58bcae8f9afdabb4897549a8407ee6f6c487b3b795422d60.jpg" },
          },
          {
            title: "Practical Tips",
            content: "This works best as a genuine spiritual experience rather than pure entertainment — approach it with sincerity for the most meaningful outcome.",
          },
        ],
        faqs: [
          { q: "Is the aura, chakras and purification session worth it in Ubud?", a: "Yes, for travelers with genuine curiosity about Balinese spiritual readings, offering more depth than a standalone palm reading." },
        ],
      };

    case "is-rice-terrace-unesco-motorcycle-photo-worth-it-ubud":
      return {
        title: "Is the Rice Terrace UNESCO Motorcycle Tour Photo Experience Worth It in Ubud?",
        description: "An honest look at the full-day motorcycle tour through Ubud's UNESCO rice terraces, built around photo stops.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/rice-terrace-unesco-motorcycle-tour-photo-experience-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want to actually ride through Bali's UNESCO-listed rice terraces rather than just view them from a car park — full riding gear is included, and the route is built specifically around scenic photo stops rather than just transit between sights.",
            tourCard: { slug: "rice-terrace-unesco-motorcycle-tour-photo-experience-in-ubud", title: "Rice Terrace UNESCO Motorcycle Tour — Photo Experience in Ubud", description: "A full-day motorcycle tour through Ubud's UNESCO rice terraces built around photo stops.", price: "From $301", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/rice-terrace-unesco-motorcycle-tour-photo-experience-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Confirm your license and riding experience level match what the operator requires before booking, since this is a genuine riding tour, not a passenger ride.",
          },
        ],
        faqs: [
          { q: "Is the rice terrace UNESCO motorcycle photo tour worth it in Ubud?", a: "Yes, for travelers wanting to actually ride through Bali's UNESCO rice terraces with a route built around scenic photo stops." },
        ],
      };

    case "is-private-balinese-ceremony-dinner-massage-worth-it-ubud":
      return {
        title: "Is the Private Balinese Ceremony with Dinner and Massage Worth It in Ubud?",
        description: "An honest look at the full-day private Balinese ceremony experience paired with dinner and a massage in Ubud.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/private-balinese-ceremony-with-dinner-and-massage-in-ubud/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Yes, if you want a genuine spiritual and relaxation combination rather than just sightseeing — participating in a real Balinese ceremony in Tabanan Regency, followed by dinner and a massage, makes for a meaningful, well-rounded full day.",
            tourCard: { slug: "private-balinese-ceremony-with-dinner-and-massage-in-ubud", title: "Private Balinese Ceremony with Dinner and Massage in Ubud", description: "A full-day private Balinese ceremony experience paired with dinner and a massage in Ubud.", price: "From $265", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/private-balinese-ceremony-with-dinner-and-massage-in-ubud/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Dress modestly and respectfully for the ceremony portion — a sarong and sash are typically required at Balinese religious sites.",
          },
        ],
        faqs: [
          { q: "Is the private Balinese ceremony with dinner and massage worth it in Ubud?", a: "Yes, for travelers wanting a genuine spiritual experience paired with a relaxing dinner and massage in one full day." },
        ],
      };

    default:
      return null;
  }
}
