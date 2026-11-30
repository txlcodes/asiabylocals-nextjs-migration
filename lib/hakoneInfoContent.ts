// Hakone & Mt. Fuji authority pages (2026-09). Same CityInfoData shape as
// cityInfoContent.ts. Reached via getHakoneInfoContent() -> getCityInfoContent().
//
// Hakone and the Fuji Five Lakes are treated as one destination here because
// that is how they are actually sold and travelled: nearly every operator we
// list runs across both, and the searches that matter are about Mt Fuji.
import type { CityInfoData } from './cityInfoContent';

const CARD_0 = {
    slug: "mount-fuji-sunrise-summit-climb-2-days",
    title: "Mount Fuji Sunrise Summit Climb Over Two Days with Tokyo Transfers",
    description: 'Bookable directly through AsiaByLocals, with a verified local operator.',
    price: 'From USD 525',
    duration: "2 days / 1 night",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271570/asiabylocals/tours/mount-fuji-sunrise-summit-2day-guided-climb/img0.png",
  };

const CARD_1 = {
    slug: "hakone-caldera-fuji-lakes-day-tour",
    title: "Hakone Caldera and Fuji Lakes Day Tour: Hakone Shrine, Ropeway and Lake Ashi Cruise",
    description: 'Bookable directly through AsiaByLocals, with a verified local operator.',
    price: 'From USD 58.6',
    duration: "1 day",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788270636/asiabylocals/tours/hakone-mt-fuji-ropeway-lake-ashi-cruise-day-tour/img0.jpg",
  };

const CARD_2 = {
    slug: "hakone-loop-guided-day-tour-tozan-ropeway",
    title: "The Hakone Loop with a Local Guide: Tozan Railway, Owakudani Ropeway and Lake Ashinoko",
    description: 'Bookable directly through AsiaByLocals, with a verified local operator.',
    price: 'From USD 526',
    duration: "Public transport version ~8 hours (9:30 AM - 5:30 PM); private transport version ~11 hours (8:00 AM - 7:00 PM)",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271747/asiabylocals/tours/hakone-explorer-guided-day-tour/img0.webp",
  };

const CARD_3 = {
    slug: "hakone-private-day-tour-licensed-guide",
    title: "Private Hakone Day with a Government-Licensed Guide: Owakudani, Lake Ashinoko and the Lakeside Torii",
    description: 'Bookable directly through AsiaByLocals, with a verified local operator.',
    price: 'From USD 398.14',
    duration: "1 day",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788270648/asiabylocals/tours/hakone-customised-private-day-tour-licensed-guide/img0.png",
  };

const CARD_4 = {
    slug: "mount-fuji-signature-private-day-tour-kawaguchiko",
    title: "Mount Fuji Signature Private Day Tour from Kawaguchiko",
    description: 'Bookable directly through AsiaByLocals, with a verified local operator.',
    price: 'From USD 488',
    duration: "6 hours",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271475/asiabylocals/tours/kawaguchiko-fuji-signature-private-day-tour/img0.jpg",
  };

const CARD_5 = {
    slug: "hakone-day-tour-from-tokyo-lake-ashi-owakudani",
    title: "Hakone in a Day from Tokyo: Lake Ashi Cruise, Owakudani Ropeway, Museum and Onsen",
    description: 'Bookable directly through AsiaByLocals, with a verified local operator.',
    price: 'From USD 840',
    duration: "About 11 hours door-to-door",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271623/asiabylocals/tours/hakone-private-day-tour-onsen-open-air-museum/img0.jpg",
  };

const CARD_YOSEGI = {
    slug: "hakone-yosegi-zaiku-marquetry-workshop",
    title: "Yosegi Zaiku Marquetry Workshop in Hakone",
    description: "A top-rated Hakone experience, bookable directly through AsiaByLocals.",
    price: "From USD 108",
    duration: "2.5 hours",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788270678/asiabylocals/tours/hakone-yosegi-zaiku-marquetry-craft-workshop/img0.jpg",
};

const CARD_TWOSIDES = {
    slug: "mount-fuji-chureito-pagoda-oshino-hakkai-day-tour",
    title: "Mount Fuji Two Sides Day Tour: Chureito Pagoda and Oshino Hakkai",
    description: "A top-rated Mount Fuji experience, bookable directly through AsiaByLocals.",
    price: "From USD 59",
    duration: "10 hours",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788270624/asiabylocals/tours/hakone-mt-fuji-arakurayama-oshino-hakkai-day-tour/img0.jpg",
};

const CARD_KAWA = {
    slug: "kawaguchiko-to-hakone-private-guided-transfer",
    title: "Kawaguchiko to Hakone Private Guided Transfer",
    description: "A top-rated Mount Fuji experience, bookable directly through AsiaByLocals.",
    price: "From USD 451",
    duration: "4 hours",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271488/asiabylocals/tours/kawaguchiko-to-hakone-guided-transfer-tour/img0.jpg",
};

const CARD_FIVELAKES = {
    slug: "fuji-five-lakes-private-car-tour",
    title: "Fuji Five Lakes by Private Car with a Local Guide",
    description: "A top-rated Mount Fuji experience, bookable directly through AsiaByLocals.",
    price: "From USD 541",
    duration: "8 hours",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271529/asiabylocals/tours/fuji-five-lakes-private-car-tour-english-guide/img0.png",
};

const CARD_AOKI = {
    slug: "aokigahara-lava-forest-guided-nature-walk",
    title: "Aokigahara Lava Forest Guided Nature Walk Beneath Mount Fuji",
    description: "A top-rated Mount Fuji experience, bookable directly through AsiaByLocals.",
    price: "From USD 300",
    duration: "From 3 hours",
    image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271685/asiabylocals/tours/aokigahara-forest-guided-hiking-tour/img0.webp",
};

export function getHakoneInfoContent(slug: string): CityInfoData | null {
  switch (slug) {
    case "climbing-mount-fuji-guide":
      return {
        title: "Climbing Mount Fuji: Routes, Season, Permits and What It Actually Takes",
        seoTitle: "Climbing Mount Fuji: Complete Guide",
        description: "Which of Fuji's four routes to climb, when the season opens, the new climbing fees and daily caps, altitude sickness, huts, and how to time sunrise properly.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271570/asiabylocals/tours/mount-fuji-sunrise-summit-2day-guided-climb/img0.png",
        fastFacts: [
          { icon: "mountain", label: "Summit height", value: "3,776 m (Kengamine, the true high point on the crater rim)" },
          { icon: "mountain", label: "Official season", value: "Roughly early July to early September; exact opening dates differ by route and are announced each year" },
          { icon: "mountain", label: "Routes", value: "Four: Yoshida, Subashiri, Gotemba, Fujinomiya" },
          { icon: "mountain", label: "Typical time", value: "5-7 hours up, 3-5 hours down on Yoshida, excluding hut rest" },
          { icon: "mountain", label: "Fifth-station altitude", value: "About 1,450 m (Gotemba) to about 2,400 m (Fujinomiya) - altitude sickness starts here, not at the top" },
          { icon: "mountain", label: "Fees and caps", value: "Yamanashi introduced a climbing fee and a daily entry cap on the Yoshida route; Shizuoka has since applied fees to its three routes. Amounts have changed year to year - check the official prefectural site before you book" },
        ],
        sections: [
          {
            title: "Climbing Mount Fuji: Routes, Season, Permits and What It Actually Takes",
            icon: "mountain",
            content: "Mount Fuji is 3,776 metres high, which makes it a serious mountain by any measure, and it is also a walk-up with no technical climbing at all, which is why roughly two hundred thousand people a year get to the top. Those two facts sit awkwardly together and they explain almost every problem climbers run into: people arrive treating it as a long staircase and discover that a long staircase at nearly four thousand metres, in weather that changes by the hour, is a different proposition entirely.\n\nThe mountain is an active stratovolcano. Its last eruption, in 1707, is known as the Hoei eruption; it blew a crater into the southeast flank that you can still see from the Gotemba side and dropped ash on Edo, a hundred kilometres away. It has been quiet since, but it is monitored, not retired. In 2013 UNESCO inscribed it as a World Heritage Site under the cultural criteria rather than the natural ones, recognising the mountain's role in Japanese religion, pilgrimage and art rather than its geology. Fuji has been climbed as an act of worship for centuries, and the summit shrine, the stone huts and the counting of stations up the slope are all inherited from that tradition.\n\nThe official climbing season runs roughly from early July to early September. Outside it, the huts are shuttered, the toilets are closed, the buses to the fifth stations mostly stop, and the mountain becomes a genuine winter mountaineering objective on hard ice with severe wind. Prefectural authorities strongly discourage off-season attempts, and people die on Fuji in the shoulder months most years. This guide assumes you are climbing in season.",
            tourCard: CARD_0,
          },
          {
            title: "The four routes, and how to pick one",
            icon: "mountain",
            content: "The Yoshida route on the Yamanashi side is the one most people mean when they say they climbed Fuji. It starts from the Fuji Subaru Line 5th Station at around 2,300 metres, has by far the highest concentration of mountain huts, the most first aid provision, and separate ascent and descent trails for much of its length. It is also the busiest, and in peak season the final switchbacks above the eighth station can back up into a slow-moving queue before dawn. If it is your first big mountain, or you are climbing without a guide, this is the sensible choice, and it is the easiest to reach from Tokyo.\n\nSubashiri starts lower on the east side and spends its first few hours in forest, which is a real pleasure after the bare cinder of the other routes, then breaks out above the treeline and merges with the Yoshida trail high up, around the eighth station. It is quieter than Yoshida but shares its crowded upper section. Its descent includes a long run of soft volcanic sand that is much faster than a rocky path once you trust it.\n\nGotemba is the longest and starts the lowest, at roughly 1,450 metres, which means the most vertical gain and the fewest huts. Its reward is solitude and the Osunabashiri, the Great Sand Run, a descent through deep ash where you can cover ground startlingly fast. The Prince Route, a variant that starts higher at Fujinomiya's fifth station and traverses across to join Gotemba, is a common way to get Gotemba's quiet descent without its punishing ascent. Fujinomiya on the Shizuoka side is the shortest in distance and the steepest in gradient, starting from the highest fifth station at around 2,400 metres. Short does not mean easy: it is a single narrow trail used in both directions, rockier underfoot, and the high start gives your body the least time to adjust.",
          },
          {
            title: "Permits, fees and the daily cap",
            icon: "mountain",
            content: "For most of its modern history Fuji was free to climb, with a voluntary conservation donation collected at the fifth station. That changed after years of overcrowding and a rising accident count. Yamanashi Prefecture introduced a mandatory climbing fee on the Yoshida route along with a daily cap on the number of climbers and a gate that closes overnight to stop people starting a night ascent without a hut booking. Shizuoka Prefecture subsequently brought in fees for the Subashiri, Gotemba and Fujinomiya routes.\n\nFor the 2026 season the system has converged. A mandatory entry fee of **\u00a54,000** now applies uniformly across all four trails \u2014 Yoshida, Subashiri, Gotemba and Fujinomiya \u2014 payable online at registration or in cash at the trailhead gate.\n\nThe two prefectures still differ in how they control numbers. **Yoshida**, in Yamanashi, has a hard **daily cap of 4,000 climbers** and you reserve a slot online in advance. The three **Shizuoka** trails have no daily cap, but they require you to download the prefecture's **FUJI NAVI** app, complete a short mandatory e-learning safety course and register your climbing dates before you go.\n\nThe rule that catches people out on every trail is the gate. **Between 2pm and 3am the gates are closed to anyone without a mountain hut reservation.** This exists specifically to stop overnight \u201cbullet climbing\u201d, and it is enforced. If your plan is to start in the afternoon and walk through the night to catch sunrise, you need a hut booking to be allowed past the gate at all.\n\nFees and caps have been revised between seasons before, so check the official prefectural sites when you book rather than trusting any figure that is a year old \u2014 including this one.\n\nThere is a separate, older payment you will still be asked for at the trailhead in some seasons: a conservation contribution, historically around a thousand yen, which funds trail maintenance and rescue. It is worth paying regardless of whether it is framed as voluntary.",
          },
          {
            title: "Altitude is the thing that actually stops people",
            icon: "mountain",
            content: "The single most common reason people turn back is not fitness. It is altitude sickness, and the mistake that causes it is made at the bottom, not the top. Bus passengers are lifted from near sea level to a fifth station at 2,300 to 2,400 metres in about two hours, then start walking immediately. That is a rapid gain by any standard, and it is why headache, nausea and dizziness are so common above the seventh station.\n\nThe standard mitigation is dull and effective: spend at least an hour, ideally two, at the fifth station before you start walking. Eat something. Drink steadily, well before you feel thirsty. Then climb deliberately slowly, slower than feels natural, and treat any pace that leaves you breathing hard as too fast. Sleeping a few hours in a hut at the seventh or eighth station gives your body a further several hours at altitude and is the best acclimatisation available on a one-night climb.\n\nCanned oxygen is sold everywhere on the mountain. It relieves symptoms briefly, but it does not acclimatise you and it is not a fix. The only reliable treatment for altitude sickness is descent, and descending a few hundred metres usually resolves it quickly. If your headache is not responding to rest and fluids, or if anyone in your group becomes confused or unsteady on their feet, go down. The summit will be there next year.",
          },
          {
            title: "Huts, and why bullet climbing is a bad idea",
            icon: "mountain",
            content: "Mountain huts run from roughly the fifth station to the ninth, thickest on the Yoshida route. What you are buying is a place in a communal sleeping platform, usually a mattress space in a row with a shared blanket, plus a hot meal, typically curry rice, and a slot to leave at an ungodly hour. They are not comfortable, they are not private, and they are close to essential if you want a decent chance at the summit sunrise without wrecking yourself. Book weeks ahead for weekends.\n\nBullet climbing means climbing straight through the night from the fifth station to the summit without a hut rest, timed to hit the top at dawn. It is popular because it saves a night's cost, and it is the single behaviour the prefectural authorities have campaigned hardest against. You are ascending 1,400 vertical metres, in the dark, in the cold, with no sleep and no acclimatisation stop, and the accident and rescue statistics reflect it. The overnight gate closure on the Yoshida route exists specifically to stop it.\n\nIf your schedule genuinely cannot accommodate a hut night, the safer alternative is a full daylight climb: start early in the morning, summit in the early afternoon, descend, and accept that you will not see the sunrise from the top. You will see Fuji's shadow and a great deal more of the mountain than you would in the dark.",
          },
          {
            title: "Goraiko, Ohachi-meguri and Kengamine",
            icon: "mountain",
            content: "Goraiko is the word for the sunrise seen from the summit, and it carries religious weight; the term comes from the arrival of a divine presence. In practice it means standing on a cold, wind-scoured rim, in a crowd, waiting for the sun to come up over the Pacific and the cloud sea below. It is genuinely worth the effort, and it is genuinely miserable if you are underdressed. It can be near freezing at the top in August with wind on top of that.\n\nOhachi-meguri is the walk around the crater rim, ohachi meaning the bowl. The circuit takes roughly an hour to ninety minutes and takes you past the summit shrine, the old weather station buildings, and the highest point. Almost everyone skips it because they are cold and tired at dawn, which is a shame, because the crater itself is the most interesting thing on the mountain and looks nothing like the smooth cone you see from below.\n\nKengamine, on the southwest of the rim, is the true 3,776-metre high point and carries the summit marker. If you arrive at the top of the Yoshida trail, you are on the rim but not at the highest point, and reaching Kengamine means walking part of the circuit including a short steep pull. If summiting Japan's highest point matters to you as a fact rather than an experience, plan the extra time for it.",
          },
          {
            title: "What to carry, and what the weather does",
            icon: "mountain",
            content: "Layers, in this order of importance: a genuinely windproof and waterproof shell, an insulating mid layer, gloves, and a hat. The mountain generates its own weather, cloud rolls in with little warning, and the temperature difference between the fifth station on a summer afternoon and the summit before dawn can be twenty degrees or more before you account for wind chill. Cotton is the wrong choice at every layer.\n\nBoots or trail shoes with real grip and ankle support, already broken in. The descent trails on Yoshida and Gotemba are deep loose ash, and gaiters keep it out of your shoes; many climbers improvise with the plastic bags sold at the fifth station. A headtorch with fresh batteries is mandatory for any night section, and holding a phone light does not count. Bring cash in small denominations. Huts, toilets and summit vending all take coins and notes, card acceptance is patchy, and prices climb with the altitude, which is fair given everything is carried or tractored up.\n\nCarry your own rubbish down. There are no bins on the mountain, and the litter problem on Fuji was severe enough to complicate its World Heritage bid. The toilets are composting or chemical and ask for a small fee per use, again in coins. Finally, watch the typhoon forecast in late August and early September; a route can close at short notice, and the honest answer to bad weather on Fuji is to not be on it.",
          },
          {
            title: "Getting to the trailheads",
            icon: "mountain",
            content: "For Yoshida, the usual approach is to Kawaguchiko or Fujisan Station, by the Fuji Excursion limited express from Shinjuku or a highway bus, then a connecting bus up the Fuji Subaru Line toll road to the 5th Station. Private cars are barred from the toll road during much of the climbing season, so almost everyone shuttles up from a car park lower down regardless.\n\nFujinomiya's fifth station is reached from Shin-Fuji or Mishima on the Tokaido Shinkansen by bus, which makes it the natural route if you are coming from Kyoto or Osaka rather than Tokyo. Gotemba and Subashiri are served by buses from Gotemba Station, which is also on the Odakyu network from Shinjuku, so it combines cleanly with a Hakone leg either side of the climb.\n\nA sensible itinerary is to sleep near the base the night before, at Kawaguchiko or Fujiyoshida for Yoshida, rather than travelling from Tokyo on the morning of the climb. It removes the pre-dawn logistics from the hardest day of the trip and gives you a decent chance at seeing the mountain from below, which you will not do from halfway up it.",
          },
        ],
        faqs: [
          { q: "Do I need to be fit to climb Mount Fuji?", a: "You need to be able to walk uphill for six hours or so with a small pack, and downhill for four. That is a moderate rather than an elite standard, and plenty of unremarkably fit people in their sixties do it. Fitness helps far less than pacing and acclimatisation do, and very fit people who charge up from the fifth station get altitude sickness more often than slow walkers." },
          { q: "Can I climb Fuji outside the July to September season?", a: "It is not illegal but it is a completely different undertaking. Huts and toilets are shut, buses to the fifth stations largely stop, and the upper mountain carries hard ice and severe wind, requiring crampons, an ice axe and the skills to use them. Prefectural authorities discourage it, ask off-season climbers to file a plan, and there are fatalities most years. If you are not already an experienced winter mountaineer, do not." },
          { q: "How much does it cost to climb Mount Fuji?", a: "Budget for the prefectural climbing fee, transport to the fifth station, a hut night with dinner, food and drinks bought on the mountain at altitude-inflated prices, and coins for the toilets. The hut is usually the largest single item. Fee amounts have been revised between seasons, so confirm the current figure on the official Yamanashi or Shizuoka page rather than relying on a published total." },
          { q: "Which route is best for a first climb?", a: "Yoshida, for practical reasons rather than scenic ones: the most huts, the best first aid coverage, separate up and down trails, the easiest access from Tokyo, and other people around if something goes wrong. Accept that you will be sharing it. If crowds are the thing you most want to avoid and you have hill experience, Subashiri up and Gotemba's sand run down is the connoisseur's version." },
          { q: "Do I need a guide?", a: "No. The trails are marked, staffed and busy in season, and most climbers go independently. A guide is worth it if you want the hut and fee logistics handled, if you are climbing with children or older relatives, or if you want someone qualified to make the turn-back call for you, which is the decision people get wrong." },
          { q: "Will I definitely see the sunrise from the summit?", a: "No. Cloud, rain and wind on the summit are common even in August, and there are mornings when the top is inside the cloud and there is nothing to see. Plan the climb for the mountain rather than for the photograph, and if you have flexible dates, watch the forecast and pick your night." },
          { q: "Is there a bag drop at the fifth station?", a: "Coin lockers and paid luggage storage are generally available at the Fuji Subaru Line 5th Station and at Kawaguchiko Station, and using them is strongly advised. Nothing you do not need on the mountain should go up the mountain with you." },
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: "Do I need to be fit to climb Mount Fuji?",
              acceptedAnswer: { '@type': 'Answer', text: "You need to be able to walk uphill for six hours or so with a small pack, and downhill for four. That is a moderate rather than an elite standard, and plenty of unremarkably fit people in their sixties do it. Fitness helps far less than pacing and acclimatisation do, and very fit people who charge up from the fifth station get altitude sickness more often than slow walkers." },
            },
            {
              '@type': 'Question',
              name: "Can I climb Fuji outside the July to September season?",
              acceptedAnswer: { '@type': 'Answer', text: "It is not illegal but it is a completely different undertaking. Huts and toilets are shut, buses to the fifth stations largely stop, and the upper mountain carries hard ice and severe wind, requiring crampons, an ice axe and the skills to use them. Prefectural authorities discourage it, ask off-season climbers to file a plan, and there are fatalities most years. If you are not already an experienced winter mountaineer, do not." },
            },
            {
              '@type': 'Question',
              name: "How much does it cost to climb Mount Fuji?",
              acceptedAnswer: { '@type': 'Answer', text: "Budget for the prefectural climbing fee, transport to the fifth station, a hut night with dinner, food and drinks bought on the mountain at altitude-inflated prices, and coins for the toilets. The hut is usually the largest single item. Fee amounts have been revised between seasons, so confirm the current figure on the official Yamanashi or Shizuoka page rather than relying on a published total." },
            },
            {
              '@type': 'Question',
              name: "Which route is best for a first climb?",
              acceptedAnswer: { '@type': 'Answer', text: "Yoshida, for practical reasons rather than scenic ones: the most huts, the best first aid coverage, separate up and down trails, the easiest access from Tokyo, and other people around if something goes wrong. Accept that you will be sharing it. If crowds are the thing you most want to avoid and you have hill experience, Subashiri up and Gotemba's sand run down is the connoisseur's version." },
            },
            {
              '@type': 'Question',
              name: "Do I need a guide?",
              acceptedAnswer: { '@type': 'Answer', text: "No. The trails are marked, staffed and busy in season, and most climbers go independently. A guide is worth it if you want the hut and fee logistics handled, if you are climbing with children or older relatives, or if you want someone qualified to make the turn-back call for you, which is the decision people get wrong." },
            },
            {
              '@type': 'Question',
              name: "Will I definitely see the sunrise from the summit?",
              acceptedAnswer: { '@type': 'Answer', text: "No. Cloud, rain and wind on the summit are common even in August, and there are mornings when the top is inside the cloud and there is nothing to see. Plan the climb for the mountain rather than for the photograph, and if you have flexible dates, watch the forecast and pick your night." },
            },
            {
              '@type': 'Question',
              name: "Is there a bag drop at the fifth station?",
              acceptedAnswer: { '@type': 'Answer', text: "Coin lockers and paid luggage storage are generally available at the Fuji Subaru Line 5th Station and at Kawaguchiko Station, and using them is strongly advised. Nothing you do not need on the mountain should go up the mountain with you." },
            },
          ],
        },
      };

    case "best-time-to-visit-hakone":
      return {
        title: "The Best Time to Visit Hakone, Season by Season (Including When Fuji Is Actually Visible)",
        seoTitle: "Best Time to Visit Hakone: Season Guide",
        description: "Hakone month by month: hydrangea season on the Tozan railway, autumn colour, why winter gives the best odds of seeing Mount Fuji, and when to avoid the crowds.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788270636/asiabylocals/tours/hakone-mt-fuji-ropeway-lake-ashi-cruise-day-tour/img0.jpg",
        fastFacts: [
          { icon: "calendar-days", label: "Best odds of seeing Fuji", value: "December to February, in the early morning - dry, clear winter air" },
          { icon: "calendar-days", label: "Worst odds of seeing Fuji", value: "June to August, when humidity and afternoon cloud usually hide it" },
          { icon: "calendar-days", label: "Hydrangeas", value: "Along the Hakone Tozan Railway, roughly mid-June to early July" },
          { icon: "calendar-days", label: "Autumn colour", value: "Roughly early to late November, arriving earlier at higher elevations around Lake Ashi and Gora" },
          { icon: "calendar-days", label: "Busiest periods", value: "Golden Week in early May, mid-August Obon, autumn weekends in November, and New Year" },
          { icon: "calendar-days", label: "Altitude effect", value: "Lake Ashi sits over 700 m up and Owakudani higher again - expect noticeably colder and windier conditions than central Tokyo" },
        ],
        sections: [
          {
            title: "The Best Time to Visit Hakone, Season by Season (Including When Fuji Is Actually Visible)",
            icon: "calendar-days",
            content: "Hakone has two separate calendars and they do not agree. One is the calendar of the landscape: hydrangeas along the mountain railway in June, pampas grass at Sengokuhara in autumn, maples turning through November. The other is the calendar of Mount Fuji's visibility, which runs almost exactly opposite to it, peaking in the cold dry months when the gardens are bare.\n\nMost visitors plan around cherry blossom or autumn leaves and are surprised to find the mountain absent for their entire stay. Fuji is visible from the Hakone side on something like half the days in December and January and on a small minority of days in July and August. The reason is straightforward atmospheric physics: summer air over the Kanto plain is humid and hazy, and the mountain generates its own cap of cloud through the warm afternoon. Winter air is dry, cold and clear, and the mountain is snow-covered on top of it, which is also when it looks the way people imagine it.\n\nThat trade-off is the single most useful thing to understand before booking. Whatever season you choose, the same rule applies within the day: Fuji is most often clear in the first two or three hours after sunrise and clouds over as the day warms. If seeing the mountain matters to you, stay overnight in the area and be outside early. Day-trippers arriving from Tokyo at eleven in the morning are arriving at the wrong time of day.",
            tourCard: CARD_1,
          },
          {
            title: "Winter: the season for seeing the mountain",
            icon: "calendar-days",
            content: "December through February is when Hakone delivers what most people came for, which is Fuji itself. The winter monsoon pattern brings dry continental air over the Kanto region, and on a clear cold morning the mountain stands out from Lake Ashi with the definition of a photograph. It is also capped with snow, which is the form in which it appears in almost every painting and print you have seen of it.\n\nThe cost is that the region is cold and comparatively bare. Lake Ashi sits above seven hundred metres and Owakudani higher still, so temperatures run well below Tokyo's, wind on the lake is biting, and the ropeway occasionally suspends service in high winds. Gardens are dormant, and some of the smaller museums and outdoor attractions cut their hours. Against that, the onsen are at their best; sitting in an outdoor rotenburo with cold air on your face and steam coming off the water is a fundamentally winter pleasure.\n\nJanuary brings the Hakone Ekiden, the university relay race run over two days on 2 and 3 January along the road from Tokyo to Lake Ashi and back. It is a national television event, the roads along the route are lined with spectators, and accommodation around Hakone-Yumoto and Motohakone is difficult and expensive across the New Year period. If you are not there for the race, avoid those dates.",
          },
          {
            title: "Spring: blossom, then Golden Week",
            icon: "calendar-days",
            content: "Cherry blossom reaches Hakone slightly later than Tokyo because of the altitude, and it does not arrive everywhere at once; lower Hakone-Yumoto colours before Gora and the lake. Late March into mid-April is the general window, but it swings by a week or more with the year, and the higher parts of the caldera can still be cold enough for the mountain railway to run past bare branches while Tokyo is already finished blooming.\n\nLate April into May is arguably the best all-round period. The weather is mild, the new leaves on the Tozan railway line are a very particular green, the azaleas around the Onshi Hakone Park and various hillside gardens come out in May, and Fuji visibility, while past its winter peak, is still reasonable in the mornings before the humid season sets in.\n\nThe exception is Golden Week, the cluster of national holidays from late April to the first week of May, when Hakone is one of the most heavily visited places in Japan. The loop transport runs at capacity, boat and ropeway queues run to an hour or more, ryokan rates jump, and the road through Hakone-Yumoto can sit in traffic. If your dates are flexible, take the week before or the week after and you will have a materially different experience of the same place.",
          },
          {
            title: "June: hydrangeas and the rainy season",
            icon: "calendar-days",
            content: "The tsuyu rainy season typically covers June and part of July. It rains, though not usually all day; the pattern is more often grey with heavy bursts. Fuji visibility is close to its annual low, and if the mountain is your priority this is the wrong month. The ropeway can be a slow ride through white cloud with nothing to see out of the window.\n\nWhat June has instead is the ajisai, the hydrangeas, which grow in banks along the Hakone Tozan Railway between Hakone-Yumoto and Gora and are at their best from roughly mid-June into early July. The railway leans into it; trains run with illumination on the flowers in the evening during the season, and reserved seating on the special evening services sells ahead. The plants like the wet, and rain is genuinely the right weather for looking at them, which is a rare thing to be able to say.\n\nJune is also a sensible month for anyone whose real interest is the onsen and the museums rather than the views. Midweek crowds are lighter than in spring or autumn, indoor attractions like the Pola Museum and the Venetian Glass Museum are unaffected by weather, and a wet afternoon is an excellent excuse to spend four hours in hot water.",
          },
          {
            title: "Summer: hot, hazy, and the reason to be here anyway",
            icon: "calendar-days",
            content: "July and August in Hakone are humid and warm, though the altitude keeps it several degrees cooler than Tokyo, which is exactly why the region became a summer retreat for the capital's wealthy in the Meiji era. The greenery is at its fullest, the lake is pleasant, and the higher parts of the caldera are a real relief from the city's heat.\n\nFuji is mostly invisible. This is the frustrating irony of the region: the two months when the mountain is open to climbers are the two months when you are least likely to see it from a distance. Climbers on the summit at dawn are usually above the haze looking down at it. Visitors on the lake shore are underneath it looking at grey.\n\nAugust brings Obon in the middle of the month, when much of Japan travels and Hakone fills accordingly, and the Lake Ashi fireworks displays that run on set dates through the summer. It is also the tail end of typhoon season by late August into September; a passing system can shut the ropeway, suspend the boats and, in serious cases, damage the mountain railway, as happened when Typhoon Hagibis hit in 2019 and the Tozan line was out of service for months.",
          },
          {
            title: "Autumn: the best-looking and most crowded season",
            icon: "calendar-days",
            content: "Autumn colour typically peaks in Hakone through November, arriving first at the higher elevations around Owakudani and Lake Ashi and working down towards Hakone-Yumoto over several weeks. Because of that elevation spread, a visit in mid-November will usually find colour somewhere in the caldera even if it has passed or not yet arrived at a particular spot. The maples around the Gora area and the museum gardens are the reliable performers.\n\nSengokuhara's susuki grassland, a hillside of pampas grass, turns silver-gold in October and November and photographs unusually well in low afternoon light. It is a short bus ride from the standard loop and one of the few genuinely distinctive autumn sights in the region that is not a maple.\n\nAutumn weekends are the single busiest normal-season period in Hakone outside Golden Week. Ryokan book out well in advance for November Saturdays, and the loop transport queues meaningfully lengthen. October is quieter than November, is usually settled once the typhoon season eases, and has better Fuji odds as the air begins to dry out. If you want autumn without the crush, aim for a weekday in late October.",
          },
          {
            title: "How to read Fuji's daily rhythm",
            icon: "calendar-days",
            content: "Whatever the month, the mountain follows a daily pattern worth planning around. The clearest views come in the first two or three hours after sunrise. As the ground warms, moist air rises up the cone, condenses, and forms a cap of cloud that often persists through the afternoon. By late afternoon it can clear again briefly around sunset, which is when the alpenglow shots are taken.\n\nThe practical consequence is that a day trip from Tokyo, which typically puts you on the lake between midday and mid-afternoon, is the worst possible timing for the view in any season. Staying a night in Hakone or on the Kawaguchiko side and being outside by seven in the morning changes your odds substantially, and costs nothing but a rearranged itinerary.\n\nBefore committing to a particular morning, it is worth checking one of the live webcams pointed at the mountain from the Fuji Five Lakes side; several run continuously and will tell you within seconds whether the mountain is out. Regional forecasts also report visibility. A clear cold day after a cold front has passed through is the classic setup.",
          },
          {
            title: "Choosing your season by what you actually want",
            icon: "calendar-days",
            content: "If the mountain is the point, go in December, January or February, stay overnight, and be at Lake Ashi or on the ropeway early. Accept cold, wind and a shorter day, and get an onsen out of it in the season when hot water is most welcome.\n\nIf the landscape is the point, go in late April, early May or November, and treat any Fuji sighting as a bonus rather than a plan. Avoid Golden Week and November Saturdays if you can move your dates by even a few days.\n\nIf you want the region cheap and quiet, June and early July on a weekday are the softest period of the year, with the hydrangeas as compensation. And if you are combining Hakone with climbing Fuji, you are locked into July or August by the climbing season, so plan the Hakone leg around museums, onsen and the historical Tokaido sites rather than around the view, and you will not be disappointed by what the weather does.",
          },
        ],
        faqs: [
          { q: "What month gives the best chance of seeing Mount Fuji?", a: "December and January, in the early morning. Winter air over the Kanto plain is dry and clear, and the mountain is snow-capped. Summer, especially July and August, gives the worst odds despite being the climbing season, because humidity and afternoon cloud usually hide it." },
          { q: "Is Hakone worth visiting if Fuji is not visible?", a: "Yes, and this is worth internalising before you go. The caldera landscape, the sulphur vents at Owakudani, the Open-Air Museum, the Edo-period checkpoint and cedar avenue, the lake, and the hot springs all stand on their own. The view of Fuji is the thing you cannot book, so build a trip that does not depend on it." },
          { q: "When is the hydrangea season on the Hakone Tozan Railway?", a: "Roughly mid-June to early July, overlapping with the rainy season. The railway runs illuminated evening services during the peak, and reserved seats on those trains are sold in advance and go quickly." },
          { q: "How busy is Hakone during Golden Week?", a: "Very. It is among the most visited destinations in Japan during the late April to early May holiday cluster. Expect long queues for the boats and ropeway, higher ryokan rates, and road traffic around Hakone-Yumoto. Shifting your dates by a week in either direction transforms the visit." },
          { q: "Does it snow in Hakone?", a: "Yes, occasionally, mostly in January and February. It rarely lasts long at lower elevations but can settle around Lake Ashi and the higher parts of the caldera, and heavy snow or high wind can suspend the ropeway. Roads are cleared but a snowy day is a good day to prioritise the onsen over the loop." },
          { q: "How cold does it get compared with Tokyo?", a: "Noticeably colder. Lake Ashi is over seven hundred metres above sea level and Owakudani higher again, with wind exposure on both. A jacket that is adequate in Tokyo in November is likely to be thin on the ropeway. In summer, the same altitude works in your favour." },
          { q: "Is there a bad month to visit Hakone?", a: "Late August into September carries the highest typhoon risk, which can close the ropeway and boats and, in the worst cases, damage the railway. Otherwise there is no dead month, only trade-offs between crowds, colour and how likely you are to see the mountain." },
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: "What month gives the best chance of seeing Mount Fuji?",
              acceptedAnswer: { '@type': 'Answer', text: "December and January, in the early morning. Winter air over the Kanto plain is dry and clear, and the mountain is snow-capped. Summer, especially July and August, gives the worst odds despite being the climbing season, because humidity and afternoon cloud usually hide it." },
            },
            {
              '@type': 'Question',
              name: "Is Hakone worth visiting if Fuji is not visible?",
              acceptedAnswer: { '@type': 'Answer', text: "Yes, and this is worth internalising before you go. The caldera landscape, the sulphur vents at Owakudani, the Open-Air Museum, the Edo-period checkpoint and cedar avenue, the lake, and the hot springs all stand on their own. The view of Fuji is the thing you cannot book, so build a trip that does not depend on it." },
            },
            {
              '@type': 'Question',
              name: "When is the hydrangea season on the Hakone Tozan Railway?",
              acceptedAnswer: { '@type': 'Answer', text: "Roughly mid-June to early July, overlapping with the rainy season. The railway runs illuminated evening services during the peak, and reserved seats on those trains are sold in advance and go quickly." },
            },
            {
              '@type': 'Question',
              name: "How busy is Hakone during Golden Week?",
              acceptedAnswer: { '@type': 'Answer', text: "Very. It is among the most visited destinations in Japan during the late April to early May holiday cluster. Expect long queues for the boats and ropeway, higher ryokan rates, and road traffic around Hakone-Yumoto. Shifting your dates by a week in either direction transforms the visit." },
            },
            {
              '@type': 'Question',
              name: "Does it snow in Hakone?",
              acceptedAnswer: { '@type': 'Answer', text: "Yes, occasionally, mostly in January and February. It rarely lasts long at lower elevations but can settle around Lake Ashi and the higher parts of the caldera, and heavy snow or high wind can suspend the ropeway. Roads are cleared but a snowy day is a good day to prioritise the onsen over the loop." },
            },
            {
              '@type': 'Question',
              name: "How cold does it get compared with Tokyo?",
              acceptedAnswer: { '@type': 'Answer', text: "Noticeably colder. Lake Ashi is over seven hundred metres above sea level and Owakudani higher again, with wind exposure on both. A jacket that is adequate in Tokyo in November is likely to be thin on the ropeway. In summer, the same altitude works in your favour." },
            },
            {
              '@type': 'Question',
              name: "Is there a bad month to visit Hakone?",
              acceptedAnswer: { '@type': 'Answer', text: "Late August into September carries the highest typhoon risk, which can close the ropeway and boats and, in the worst cases, damage the railway. Otherwise there is no dead month, only trade-offs between crowds, colour and how likely you are to see the mountain." },
            },
          ],
        },
      };

    case "getting-around-hakone":
      return {
        title: "Getting Around Hakone: The Free Pass, the Round Course, and How the Loop Actually Works",
        seoTitle: "Getting Around Hakone: Free Pass & Loop",
        description: "How the Hakone Round Course fits together - switchback railway, cable car, ropeway, boat and bus - what the Free Pass covers, and which direction to go.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271747/asiabylocals/tours/hakone-explorer-guided-day-tour/img0.webp",
        fastFacts: [
          { icon: "train-front", label: "The pass", value: "Hakone Free Pass (Odakyu), sold in 2-day and 3-day versions, from Shinjuku or from Odawara at a lower price" },
          { icon: "train-front", label: "What it covers", value: "Tozan railway, cable car, ropeway, Lake Ashi sightseeing boats, Hakone Tozan and Odakyu buses in the designated area, plus discounts at many museums" },
          { icon: "train-front", label: "What it does not cover", value: "The Romancecar limited express surcharge, which is bought separately with a seat reservation" },
          { icon: "train-front", label: "Access from Tokyo", value: "Odakyu Romancecar, Shinjuku to Hakone-Yumoto, roughly 85-95 minutes; or Shinkansen to Odawara in around 35 minutes from Tokyo Station, then the Tozan line" },
          { icon: "train-front", label: "Full loop time", value: "Around 4 hours of pure travel, so a realistic day with stops is 7-9 hours" },
          { icon: "train-front", label: "Weather risk", value: "The ropeway suspends in high wind, and Owakudani closes on volcanic activity warnings - substitute buses run the section when it does" },
        ],
        sections: [
          {
            title: "Getting Around Hakone: The Free Pass, the Round Course, and How the Loop Actually Works",
            icon: "train-front",
            content: "Hakone's transport is not a network so much as a single designed circuit. Because the region sits inside a collapsed caldera, with a steep wall on the Odawara side and a lake in the middle, the route in was built as a sequence of increasingly specialised vehicles: a mountain railway that switchbacks up a slope too steep for a normal train, a funicular where even that gives up, a ropeway over an active sulphur field where no ground transport is possible at all, boats across the crater lake, and a bus back around the rim.\n\nThat sequence is marketed as the Hakone Round Course, and it is the standard way people see the region. It is not a tourist gimmick bolted onto ordinary transport; each leg exists because the terrain made the previous mode impossible. Understanding this makes the day make sense, and makes it obvious why nobody drives the loop.\n\nThe ticket that ties it together is the Hakone Free Pass, sold by Odakyu, which covers the whole circuit plus most of the local bus network for a fixed price over two or three days. Almost every visitor should buy one. The exceptions are narrow: if you are going straight to one ryokan in Hakone-Yumoto, soaking, and coming home, the pass will not pay for itself.",
            tourCard: CARD_2,
          },
          {
            title: "The Round Course, leg by leg",
            icon: "train-front",
            content: "The conventional direction starts at Hakone-Yumoto, the gateway town at the bottom of the valley, and runs clockwise. The Hakone Tozan Railway climbs from Yumoto to Gora, gaining several hundred metres on a gradient steep enough that the line uses three switchbacks: the train stops, the driver and conductor swap ends, and it reverses up the next section. It is Japan's oldest mountain railway of its kind and the ride takes around forty minutes for a very short distance on the map. In June and early July the banks alongside are dense with hydrangeas.\n\nFrom Gora, the Hakone Tozan Cable Car, a funicular hauled on a cable rather than an aerial gondola, climbs a straight steep line to Sounzan in about ten minutes, with several stops along the way that serve residential Gora and a couple of museums. At Sounzan the ground genuinely runs out and the Hakone Ropeway takes over, running in two sections: up over the ridge and down into Owakudani, then on across to Togendai on the shore of Lake Ashi. The Owakudani leg is the one people remember, passing directly over the steaming vents.\n\nAt Togendai you board a Lake Ashi sightseeing boat, built as a mock galleon with a figurehead and gilded stern, to Hakone-machi or Moto-Hakone at the southern end. Those two ports are a walk apart along the shore and both sit near the historical sites: the reconstructed checkpoint, the cedar avenue, and the shrine with its torii in the water. From there a Hakone Tozan bus runs back down the old Tokaido road to Hakone-Yumoto in about forty minutes, closing the circle.",
          },
          {
            title: "Which direction to go, and why it matters",
            icon: "train-front",
            content: "The loop works in both directions and the pass does not care. The argument for clockwise, starting with the railway, is that the sequence builds; you finish at the lake and the historical sites in the afternoon light and return by bus, which is the least interesting leg and therefore the right one to do when you are tired.\n\nThe argument for anticlockwise is crowd management. On a busy day the great majority of visitors arrive at Hakone-Yumoto in mid-morning and set off clockwise together, which means the ropeway and the boats develop long queues in the middle of the day at the exact points where you would reach them. Running the loop backwards, by taking the bus straight from Yumoto to the lake first, puts you out of phase with that wave.\n\nThe other variable is Fuji. The best views on the circuit are from the ropeway between Owakudani and Togendai and from the lake looking north, and both are more likely to deliver early in the day. If the mountain is the priority, go anticlockwise and get to the lake in the morning. If the museums are the priority, go clockwise; they cluster around Gora and Miyanoshita on the railway side.",
          },
          {
            title: "Is the Hakone Free Pass worth it?",
            icon: "train-front",
            content: "For anyone doing the loop, yes, comfortably. Buying the ropeway, cable car, railway, boat and buses separately costs substantially more than the two-day pass, and the pass also removes the friction of buying six tickets at six counters, which on a busy day is worth something in itself. It comes as a two-day or three-day version and can be bought from Shinjuku, including the outbound and return journey on the Odakyu line, or from Odawara at a lower price if you are arriving by Shinkansen.\n\nThe pass does not include the Romancecar surcharge. The Romancecar is Odakyu's limited express, fully reserved, and the extra charge buys you a specific seat and a direct run to Hakone-Yumoto without changing. It is worth paying for on a weekend or holiday. If you skip it, the pass still covers ordinary Odakyu express trains, which require a change at Odawara and take somewhat longer.\n\nThe pass also carries discounts at a long list of local attractions, including the major museums and several day-use onsen. They are individually small but add up over two days, and the discount list is printed with the pass. A Japan Rail Pass, by contrast, is close to useless inside Hakone: the Odakyu line and the entire loop are private railways and are not covered. A JR pass gets you to Odawara and no further.",
          },
          {
            title: "When the ropeway is down",
            icon: "train-front",
            content: "The Hakone Ropeway is the most weather-sensitive link in the chain. High wind suspends it, and it can go down at short notice. Separately, Owakudani sits on an active geothermal field, and when volcanic gas levels rise or the alert level is raised, the Owakudani station and the walking trails there close; in 2015 the ropeway was suspended for an extended period and access was restricted for months.\n\nWhen this happens the operators run substitute buses along the road between Sounzan or Gora and Togendai, and the Free Pass covers them. You still complete the loop, you just do a section on tarmac instead of in the air, and you may not be able to stop at Owakudani for the eggs. This is not a disaster and it is not a reason to cancel a trip, but it is a reason to check the ropeway's operating status on the morning you travel rather than discovering it at Sounzan.\n\nIf Owakudani is closed and eating a black egg was on your list, kuro-tamago are usually sold at other points around the region, including at Togendai and some shops in Hakone-Yumoto, though buying one at the vent where it was boiled is the entire point of it.",
          },
          {
            title: "Buses, and getting to the places off the loop",
            icon: "train-front",
            content: "The loop covers the famous sights, but several of the best things in Hakone sit off it and are reached by bus. The Pola Museum of Art and the Hakone Venetian Glass Museum are in the Sengokuhara area, north of the ropeway line. The susuki grassland is the same direction. Various day-use onsen and the more secluded ryokan are scattered through valleys the loop does not enter.\n\nTwo main bus operators run in the area, Hakone Tozan Bus and Odakyu Hakone Highway Bus, and the Free Pass covers both within the designated zone. Routes are numbered and signed in English at the main stops, and the key hubs are Hakone-Yumoto, Gora, Togendai and Hakone-machi. Buses on the mountain roads are slower than the map suggests and can bunch in traffic on busy weekends, so allow more time than the timetable implies for any leg that involves the road between Yumoto and the lake.\n\nLuggage is the other thing worth planning. The Tozan railway carriages are small, the cable car and ropeway cabins more so, and hauling large suitcases around the circuit is genuinely unpleasant. Hakone-Yumoto station has coin lockers, which fill early on weekends, and there is a well-used luggage delivery service that will take your bags from the station to a participating ryokan in the region for an afternoon delivery, and back again. Use it.",
          },
          {
            title: "Should you drive?",
            icon: "train-front",
            content: "Generally, no. The loop is designed around the fact that its most interesting sections have no road, so driving means you cannot do the railway, the cable car, the ropeway or the boat as a circuit; you would have to park, do an out-and-back on each, and return to the car. The roads through Hakone are narrow and winding, parking at the popular sites is limited and fills on weekends, and traffic through Hakone-Yumoto backs up badly in peak season.\n\nDriving does make sense in two situations. One is if you are combining Hakone with the Fuji Five Lakes on the same trip, since the connection between the two regions is much more flexible by road than by public transport, which requires a bus and offers limited departures. The other is if you are staying at a remote ryokan on a poorly served bus route with several people and a lot of luggage.\n\nIf you do drive, park at your accommodation and do the loop on the pass anyway, buying it at Odawara rather than Shinjuku. The pass without the Tokyo travel legs is inexpensive and it is still the cheapest way to ride the circuit.",
          },
        ],
        faqs: [
          { q: "How long does the Hakone Round Course take?", a: "The moving parts alone total around four hours. With a stop at Owakudani, a museum, lunch, and time at the shrine and checkpoint, a realistic full day is seven to nine hours. It can be compressed into a long day trip from Tokyo, but staying a night is a much better experience and improves your odds of seeing Fuji." },
          { q: "Is the Hakone Free Pass covered by the Japan Rail Pass?", a: "No. The Odakyu line and the entire Hakone loop are private railways outside the JR network. A JR pass will get you to Odawara on the Shinkansen and no further into Hakone. Buy the Free Pass separately, from Odawara if you arrived that way." },
          { q: "Do I need to reserve the Romancecar?", a: "Yes, it is a fully reserved limited express and the surcharge is separate from the Free Pass. On weekends, holidays and in autumn it sells out, so book ahead. If you do not, you can still travel to Hakone-Yumoto on ordinary Odakyu trains with a change at Odawara, covered by the pass." },
          { q: "What happens if the ropeway is closed?", a: "Substitute buses run the section and are covered by the Free Pass, so you can still complete the loop by road. You may lose access to Owakudani itself if the closure is for volcanic activity. Check the ropeway's operating status on the morning you travel." },
          { q: "Can I do the loop in reverse?", a: "Yes, and on a busy day it is the better choice. Most visitors start clockwise from Hakone-Yumoto in mid-morning, so going anticlockwise puts you ahead of the crowd at the ropeway and the boats, and gets you to Lake Ashi earlier when Fuji is more likely to be visible." },
          { q: "What do I do with my luggage?", a: "Do not take large suitcases around the loop; the railway carriages, cable car and ropeway cabins are small. Use the coin lockers at Hakone-Yumoto, which fill early on weekends, or the local luggage delivery service that runs bags from the station to participating ryokan and back." },
          { q: "Is the two-day or three-day pass better?", a: "Two days suits the standard itinerary of a loop plus an onsen night. Three days is worth it if you plan to add the Sengokuhara museums, more of the historical Tokaido sites, or a slower pace with several onsen stops. The price difference between them is small relative to the total." },
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: "How long does the Hakone Round Course take?",
              acceptedAnswer: { '@type': 'Answer', text: "The moving parts alone total around four hours. With a stop at Owakudani, a museum, lunch, and time at the shrine and checkpoint, a realistic full day is seven to nine hours. It can be compressed into a long day trip from Tokyo, but staying a night is a much better experience and improves your odds of seeing Fuji." },
            },
            {
              '@type': 'Question',
              name: "Is the Hakone Free Pass covered by the Japan Rail Pass?",
              acceptedAnswer: { '@type': 'Answer', text: "No. The Odakyu line and the entire Hakone loop are private railways outside the JR network. A JR pass will get you to Odawara on the Shinkansen and no further into Hakone. Buy the Free Pass separately, from Odawara if you arrived that way." },
            },
            {
              '@type': 'Question',
              name: "Do I need to reserve the Romancecar?",
              acceptedAnswer: { '@type': 'Answer', text: "Yes, it is a fully reserved limited express and the surcharge is separate from the Free Pass. On weekends, holidays and in autumn it sells out, so book ahead. If you do not, you can still travel to Hakone-Yumoto on ordinary Odakyu trains with a change at Odawara, covered by the pass." },
            },
            {
              '@type': 'Question',
              name: "What happens if the ropeway is closed?",
              acceptedAnswer: { '@type': 'Answer', text: "Substitute buses run the section and are covered by the Free Pass, so you can still complete the loop by road. You may lose access to Owakudani itself if the closure is for volcanic activity. Check the ropeway's operating status on the morning you travel." },
            },
            {
              '@type': 'Question',
              name: "Can I do the loop in reverse?",
              acceptedAnswer: { '@type': 'Answer', text: "Yes, and on a busy day it is the better choice. Most visitors start clockwise from Hakone-Yumoto in mid-morning, so going anticlockwise puts you ahead of the crowd at the ropeway and the boats, and gets you to Lake Ashi earlier when Fuji is more likely to be visible." },
            },
            {
              '@type': 'Question',
              name: "What do I do with my luggage?",
              acceptedAnswer: { '@type': 'Answer', text: "Do not take large suitcases around the loop; the railway carriages, cable car and ropeway cabins are small. Use the coin lockers at Hakone-Yumoto, which fill early on weekends, or the local luggage delivery service that runs bags from the station to participating ryokan and back." },
            },
            {
              '@type': 'Question',
              name: "Is the two-day or three-day pass better?",
              acceptedAnswer: { '@type': 'Answer', text: "Two days suits the standard itinerary of a loop plus an onsen night. Three days is worth it if you plan to add the Sengokuhara museums, more of the historical Tokaido sites, or a slower pace with several onsen stops. The price difference between them is small relative to the total." },
            },
          ],
        },
      };

    case "hakone-onsen-guide":
      return {
        title: "Hakone Onsen Guide: Spring Types, Bathing Etiquette, Tattoo Rules and Day-Use vs Ryokan",
        seoTitle: "Hakone Onsen Guide: Etiquette & Tattoos",
        description: "How Hakone's hot springs differ by mineral content, the bathing rules that matter, what to do about tattoos, and choosing day-use baths or a ryokan night.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788270648/asiabylocals/tours/hakone-customised-private-day-tour-licensed-guide/img0.png",
        fastFacts: [
          { icon: "droplets", label: "Spring types", value: "Hakone has multiple distinct water chemistries, from clear simple springs to sulphur, chloride and sulphate waters" },
          { icon: "droplets", label: "Bathing basics", value: "Wash and rinse thoroughly at the seated showers before entering; the bath is for soaking, not cleaning" },
          { icon: "droplets", label: "No swimwear", value: "Traditional baths are nude and gender-separated. Swimsuit-friendly spa complexes exist but are a different kind of place" },
          { icon: "droplets", label: "The small towel", value: "Used for washing and modesty while walking; it never goes into the water. Most people rest it on their head or the rim" },
          { icon: "droplets", label: "Tattoos", value: "Policies vary by property. Many traditional baths refuse, some allow with cover stickers, and a private kashikiri bath sidesteps the question entirely" },
          { icon: "droplets", label: "Day-use", value: "Higaeri onsen let you bathe without staying overnight, typically for an entry fee, and many ryokan open their baths to day visitors during set hours" },
        ],
        sections: [
          {
            title: "Hakone Onsen Guide: Spring Types, Bathing Etiquette, Tattoo Rules and Day-Use vs Ryokan",
            icon: "droplets",
            content: "Hakone is one of the oldest and densest hot-spring regions in Japan, and the reason is the same geology that produced everything else here. The caldera sits over an active geothermal system, water percolates through volcanic rock, and it comes back up hot and loaded with dissolved minerals. What began as a handful of Edo-period spring towns strung along the road has grown into a region with a large number of distinct sources, and they are not interchangeable; two baths a few kilometres apart can differ in temperature, clarity, smell and mineral content.\n\nThis matters more than the marketing suggests. The milky sulphurous water at Owakudani and the higher spring areas is a different experience from the clear, near-odourless simple springs down in Hakone-Yumoto, and people develop preferences. Traditional Japanese bathing culture takes these differences seriously, with each spring type associated with particular effects, which is a claim best treated as tradition rather than medicine but which does reflect real chemical differences.\n\nThe practical questions for a visitor are three: what the rules are, what happens if you have tattoos, and whether to book a ryokan or just walk into a day-use bath. All three have clear answers, and none of them should stop you going.",
            tourCard: CARD_3,
          },
          {
            title: "Why Hakone has so many different waters",
            icon: "droplets",
            content: "The original Edo-period hot-spring settlements of Hakone were a small cluster along the Tokaido, serving travellers on the road, and they were counted as a fixed set of named springs. Development over the following centuries, including drilling to reach deeper sources, expanded that considerably, and the region is now described in terms of a much larger number of distinct spring areas, each with its own source characteristics.\n\nThe practical differences are visible and smellable. Sulphur waters, associated with the geothermal activity around Owakudani, are often cloudy white or grey and carry the characteristic egg smell; they are the ones people picture. Simple springs, common lower down around Hakone-Yumoto, are clear, mild and low in dissolved solids, which makes them gentle and suitable for long soaks. Chloride springs hold heat well and leave your skin feeling coated. Some sources are acidic enough to be hard on sensitive skin and on silver jewellery, which you should take off anyway.\n\nJapanese onsen are legally required to post an analysis of the water, and it is usually displayed near the changing room: source name, temperature at source, mineral composition and whether the water is circulated or free-flowing. Kakenagashi means the water flows through and out continuously rather than being recirculated and filtered, which is what enthusiasts look for. You will not understand the whole notice without Japanese, but the word is worth recognising.",
          },
          {
            title: "The etiquette that actually matters",
            icon: "droplets",
            content: "Wash before you get in. This is the rule everything else hangs off. There is a row of low seated showers with a stool and a bucket; you sit, soap, scrub and rinse completely, and only then step into the bath. The bath water is shared and is not changed between bathers, so entering it dirty or soapy is the one genuinely offensive thing you can do. Rinse the stool and the area when you finish.\n\nNo swimwear in a traditional bath. Baths are gender-separated and everyone is naked, which is a bigger hurdle in the imagination than in the room, where nobody is looking at you. You are given or can rent two towels: a large one that stays in the changing room and a small one you carry. The small towel does not go in the water. Fold it on your head, which is what most people do, or set it on the rim.\n\nLong hair goes up, off the water. Do not swim, splash, dunk your head, or take photographs; the changing room and bathing area are absolutely not places to have a phone out. Keep your voice down. If you have been drinking heavily, stay out; the combination of alcohol and hot water is a genuine cause of accidents, and most facilities post a warning about it. Get out and cool off if you start feeling light-headed, and drink water afterwards, because a long soak dehydrates you more than it feels like it does.",
          },
          {
            title: "Tattoos: the honest situation",
            icon: "droplets",
            content: "The prohibition on tattoos in Japanese bathing facilities has its roots in the association with organised crime, and although that association is close to meaningless for a foreign visitor with a small tattoo, the rules were written as blanket rules and many properties still enforce them as such. You will see signs. Staff do sometimes ask.\n\nIn practice there are three tiers. A large number of traditional public baths and older ryokan still refuse tattooed guests outright. A growing number, particularly those with international clientele, permit tattoos if they are covered with a skin-coloured patch or sticker, which are sold at convenience stores and sometimes at the facility; this works for small designs and not for a sleeve. And an increasing number, especially newer or foreign-facing places, simply allow them.\n\nThe reliable solution is a kashikiri buro, a private bath booked by the hour or included with certain rooms. Many Hakone ryokan offer them, some as a free amenity for guests and some for a supplement, and a room with its own private open-air bath removes the question entirely. It is also the answer for mixed-gender couples and families who want to bathe together, and for anyone who simply does not want to be naked in front of strangers. If tattoos are a factor, ask the property directly before booking rather than relying on a booking site listing, and ask specifically rather than in general terms.",
          },
          {
            title: "Day-use bathing without staying over",
            icon: "droplets",
            content: "Higaeri onsen means a day-trip bath, and Hakone has a great many. Some are dedicated day-use facilities with several pools, indoor and outdoor, at a set entry fee. Others are ryokan that open their baths to non-guests during a limited window, typically in the middle of the day between checkout and check-in, at a similar price. Both are easy to walk into and neither requires a reservation in most cases.\n\nThe practical advantages are obvious for anyone doing Hakone as a day trip: a bath after the loop, before the train back, costs an hour and turns the day into something better. Hakone-Yumoto, being the arrival town, has the highest concentration of day-use options within walking distance of the station, which makes it the natural place to do this on the way out.\n\nCheck two things before you commit. First, whether the price includes towel rental; some places charge a small extra fee and others expect you to bring your own, and buying a set on site is a common minor annoyance. Second, the last admission time, which is usually well before the closing time. Facilities also differ enormously in character: some are large modern complexes with restaurants and rest areas, others are small, old and plain in a way that is more atmospheric and less comfortable. Neither is better; decide which you want.",
          },
          {
            title: "Ryokan onsen: what you are actually paying for",
            icon: "droplets",
            content: "Staying at a ryokan with its own spring is the full version of the experience, and it is expensive because the price is not really for the room. A traditional ryokan rate is quoted per person and includes dinner and breakfast, usually a multi-course kaiseki dinner served either in a dining room or in your room, and that meal is a substantial part of what you are buying. Comparing a ryokan rate to a hotel room rate is comparing the wrong things.\n\nThe rhythm of a ryokan night has a shape: arrive in the afternoon, change into the yukata provided, bathe before dinner, eat a long dinner, bathe again later when the baths are quiet, sleep on a futon laid out on tatami, and bathe once more before breakfast. Many properties switch the men's and women's baths overnight so that guests staying the night get to use both, which is worth knowing so you do not walk into the wrong one in the morning.\n\nThe premium tier is a room with its own private open-air bath, which in Hakone often means a small stone or cypress tub on a balcony overlooking a wooded valley. It costs a good deal more and it solves the tattoo question, the privacy question and the timing question at once. Book Hakone ryokan well ahead for autumn weekends, New Year and Golden Week, when the good ones fill months out.",
          },
          {
            title: "Swimsuit spas and the other kind of bathing",
            icon: "droplets",
            content: "Hakone also has large mixed-gender spa complexes where swimwear is worn and the pools are themed, some of them famously filled with wine, coffee or green tea. These are amusement parks with hot water rather than onsen in the traditional sense, and they are genuinely good for families with children, for groups who want to be together, and for anyone unwilling to bathe nude.\n\nThey typically sit alongside a traditional bathing section on the same site, sold as a separate or combined ticket, so it is possible to do both in one visit: the water-park half with your family, then the quiet nude bath afterwards. Bring or rent swimwear; you will not be allowed into the themed pools without it, and you will not be allowed into the traditional section with it.\n\nWhichever kind you choose, the underlying advice is the same. Go more than once. The single most common mistake visitors make is treating the onsen as one item on a checklist, bathing once for twenty minutes and moving on. The pleasure of a hot-spring region is cumulative and the baths are best early in the morning and late at night, when the day visitors have gone and the water is quiet.",
          },
        ],
        faqs: [
          { q: "Can I go to an onsen in Hakone with tattoos?", a: "Sometimes. Policies vary by property: some refuse outright, some allow tattoos covered with skin-coloured patches, and some permit them freely. The dependable workaround is a private kashikiri bath, offered by many ryokan by the hour or as part of certain rooms. Contact the specific property before booking rather than trusting a general listing." },
          { q: "Do I have to be naked?", a: "In a traditional gender-separated onsen, yes; swimwear is not permitted in the bath. The alternatives are a private bath booked for your own use, or one of the swimsuit-required spa complexes, which are a different sort of place but perfectly enjoyable." },
          { q: "Can I visit an onsen without staying the night?", a: "Yes. Day-use bathing, higaeri onsen, is widespread in Hakone, both at dedicated facilities and at ryokan that open their baths to non-guests during set midday hours. Hakone-Yumoto has the most options within walking distance of the station. Check the last admission time and whether towel rental is included." },
          { q: "What do I do with the small towel?", a: "Use it for washing and to cover yourself while walking between the showers and the bath, then keep it out of the water. Most bathers fold it and rest it on their head or place it on the edge of the pool. The large towel stays in the changing room for drying off." },
          { q: "Is it safe to bathe if I have a medical condition?", a: "Hot bathing raises heart rate and lowers blood pressure, and facilities post cautions for people with heart conditions, high or low blood pressure, or who are pregnant. If any of that applies, ask a doctor first, keep soaks short, and get out at the first sign of dizziness. Never bathe after drinking alcohol." },
          { q: "How long should I stay in the water?", a: "Shorter than you would think. Ten to fifteen minutes at a time, then out to cool down, then back in, is the normal pattern, and the water in many Hakone baths is hot enough that longer is uncomfortable anyway. Drink water before and after; a long soak dehydrates you noticeably." },
          { q: "Are children allowed?", a: "Generally yes, and family bathing is normal in Japan, with young children accompanying a parent into the corresponding gender's bath. Some upmarket ryokan set a minimum age. The swimsuit spa complexes are the easiest option with children, and a private family bath is the other." },
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: "Can I go to an onsen in Hakone with tattoos?",
              acceptedAnswer: { '@type': 'Answer', text: "Sometimes. Policies vary by property: some refuse outright, some allow tattoos covered with skin-coloured patches, and some permit them freely. The dependable workaround is a private kashikiri bath, offered by many ryokan by the hour or as part of certain rooms. Contact the specific property before booking rather than trusting a general listing." },
            },
            {
              '@type': 'Question',
              name: "Do I have to be naked?",
              acceptedAnswer: { '@type': 'Answer', text: "In a traditional gender-separated onsen, yes; swimwear is not permitted in the bath. The alternatives are a private bath booked for your own use, or one of the swimsuit-required spa complexes, which are a different sort of place but perfectly enjoyable." },
            },
            {
              '@type': 'Question',
              name: "Can I visit an onsen without staying the night?",
              acceptedAnswer: { '@type': 'Answer', text: "Yes. Day-use bathing, higaeri onsen, is widespread in Hakone, both at dedicated facilities and at ryokan that open their baths to non-guests during set midday hours. Hakone-Yumoto has the most options within walking distance of the station. Check the last admission time and whether towel rental is included." },
            },
            {
              '@type': 'Question',
              name: "What do I do with the small towel?",
              acceptedAnswer: { '@type': 'Answer', text: "Use it for washing and to cover yourself while walking between the showers and the bath, then keep it out of the water. Most bathers fold it and rest it on their head or place it on the edge of the pool. The large towel stays in the changing room for drying off." },
            },
            {
              '@type': 'Question',
              name: "Is it safe to bathe if I have a medical condition?",
              acceptedAnswer: { '@type': 'Answer', text: "Hot bathing raises heart rate and lowers blood pressure, and facilities post cautions for people with heart conditions, high or low blood pressure, or who are pregnant. If any of that applies, ask a doctor first, keep soaks short, and get out at the first sign of dizziness. Never bathe after drinking alcohol." },
            },
            {
              '@type': 'Question',
              name: "How long should I stay in the water?",
              acceptedAnswer: { '@type': 'Answer', text: "Shorter than you would think. Ten to fifteen minutes at a time, then out to cool down, then back in, is the normal pattern, and the water in many Hakone baths is hot enough that longer is uncomfortable anyway. Drink water before and after; a long soak dehydrates you noticeably." },
            },
            {
              '@type': 'Question',
              name: "Are children allowed?",
              acceptedAnswer: { '@type': 'Answer', text: "Generally yes, and family bathing is normal in Japan, with young children accompanying a parent into the corresponding gender's bath. Some upmarket ryokan set a minimum age. The swimsuit spa complexes are the easiest option with children, and a private family bath is the other." },
            },
          ],
        },
      };

    case "mount-fuji-viewpoints":
      return {
        title: "Where to See Mount Fuji: The Viewpoints That Are Worth the Trip",
        seoTitle: "Best Mount Fuji Viewpoints & Photo Spots",
        description: "Chureito Pagoda, Kawaguchiko's reflected Fuji, Oshino Hakkai and Lake Ashi - which viewpoints deliver, when to go, and why winter beats summer.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271475/asiabylocals/tours/kawaguchiko-fuji-signature-private-day-tour/img0.jpg",
        fastFacts: [
          { icon: "camera", label: "Best months", value: "December to February for visibility; late March to mid-April adds cherry blossom and November adds autumn colour" },
          { icon: "camera", label: "Best time of day", value: "The first two or three hours after sunrise, before the cone builds its own cloud cap" },
          { icon: "camera", label: "The classic shot", value: "Chureito Pagoda in Arakurayama Sengen Park, above Fujiyoshida - roughly 400 steps up from the shrine" },
          { icon: "camera", label: "The reflection", value: "Sakasa Fuji, the inverted mirror image on still water, best on the north shore of Lake Kawaguchiko and at Lake Motosu on a windless morning" },
          { icon: "camera", label: "From Hakone", value: "Lake Ashi looking north, the Motohakone torii, and the ropeway leg between Owakudani and Togendai" },
          { icon: "camera", label: "Distance", value: "The Fuji Five Lakes sit at the mountain's foot; Hakone is roughly 40 km east, so Fuji reads smaller and more distant from there" },
        ],
        sections: [
          {
            title: "Where to See Mount Fuji: The Viewpoints That Are Worth the Trip",
            icon: "camera",
            content: "Fuji is a very large object visible from a very long way away, and yet a surprising number of people spend two days near it and never see it. The mountain sits behind haze for much of the summer, generates its own cloud cap through the afternoon, and rewards the specific and slightly unglamorous discipline of being outside early on a cold day.\n\nThe viewpoints below fall into two groups. On the north side, in Yamanashi, the Fuji Five Lakes give you the mountain reflected in water with a foreground of pagodas, shrines and villages, and this is where nearly every famous photograph of Fuji is taken. On the east, Hakone gives you the mountain across the caldera lake, more distant and less dominant, but paired with the torii of a shrine that turns it into a different kind of image.\n\nBefore any of them, absorb the one fact that changes results: Fuji is far more reliably visible in winter than in summer. Dry cold continental air in December, January and February clears the view, and the snow cap makes it look like the mountain of the prints. Summer, when the climbing routes are open, is the worst time to see it from below. Almost nobody plans around this, and it is the difference between a trip that works and one that does not.",
            tourCard: CARD_4,
          },
          {
            title: "Chureito Pagoda, the image everyone has seen",
            icon: "camera",
            content: "The five-storey pagoda on the hillside above Fujiyoshida, with Fuji rising behind it, is the most reproduced view of the mountain in existence, and it is on more Japan tourism posters than anything else in the country. It stands in Arakurayama Sengen Park, above Arakura Fuji Sengen Shrine, and reaching it means climbing a long flight of steps, around four hundred of them, from the shrine below. There is a longer, gentler switchback path for anyone who does not want the stairs.\n\nWhat is not obvious from the photographs is that the pagoda is modern. It was built in the 1960s as a peace memorial to local war dead, which is worth knowing partly because it is interesting and partly because the assumption that it is ancient leads people to expect a different kind of place. The viewing platform above it is where the shot is taken from, and in cherry blossom season and peak autumn it is genuinely crowded, with a queue for the best position.\n\nGo at dawn. The pagoda faces roughly towards the mountain in a way that works well in early light, and the crowds thin dramatically outside the middle of the day. Access is from Shimoyoshida Station on the Fujikyu line, a short walk from the shrine at the base of the steps. Late March into April for blossom and November for the maples are the two peak windows, and both are worth timing for if the dates work.",
          },
          {
            title: "Lake Kawaguchiko and the reflected mountain",
            icon: "camera",
            content: "Kawaguchiko is the most accessible of the Fuji Five Lakes and the base most visitors use. The mountain sits to the south, so the north shore is the side you want, and on a still morning the lake gives you Sakasa Fuji, the upside-down mountain reflected in the water. Wind ruins it, so this is strictly a first-light phenomenon before the surface picks up.\n\nOishi Park on the northwest shore is the reliable spot: an open lakeside stretch with a planted foreground that changes through the year, lavender in summer and kochia turning red in autumn, and an unobstructed line to the mountain. The northern shore road generally offers repeated openings, and walking a stretch of it at dawn will find you several compositions. The Kachi Kachi Yama ropeway climbs the eastern side of the lake to a viewpoint that gives you both the lake and the mountain in one frame, which no ground-level position does.\n\nThe reflection shot that appears on the reverse of the thousand-yen note is not from Kawaguchiko but from Lake Motosu, the westernmost and deepest of the five lakes, based on a photograph by Koyo Okada. Motosu is quieter, harder to reach and less developed than Kawaguchiko, and the walk along its northern shore to the spot is a rewarding detour for anyone who wants the mountain without a coach park attached.",
          },
          {
            title: "Oshino Hakkai and the water from the mountain",
            icon: "camera",
            content: "Oshino Hakkai is a small village between Kawaguchiko and Yamanakako built around eight ponds fed by snowmelt from Fuji that has percolated down through the mountain's porous lava layers over a very long period, commonly described as decades. The water arrives extraordinarily clear and cold, and the ponds are deep enough that you can see straight to the bottom past shoals of fish, with the mountain standing behind the thatched roofs.\n\nThe eight ponds were historically a purification site for pilgrims preparing to climb Fuji, which is the reason they exist as a set rather than as a curiosity, and they are included in the Fuji World Heritage listing as part of the mountain's cultural landscape. That religious function is easy to miss now, with the site surrounded by souvenir stalls and food stands, but the ponds themselves are unchanged and remain the reason to go.\n\nIt is very busy from mid-morning onwards, with tour coaches arriving in sequence. Go early, walk the ponds in twenty minutes, and you will have had an entirely different experience from the one most visitors have. Access is by bus from Kawaguchiko or Fujisan Station, and it slots naturally into a morning that also includes Chureito if you are moving efficiently.",
          },
          {
            title: "Lake Yamanakako and the rest of the Five Lakes",
            icon: "camera",
            content: "Yamanakako is the largest of the five lakes and the closest to the mountain, which changes the proportions: Fuji looms rather than sits on the horizon. It has a long open shoreline, a swan-boat and cycling culture around it, and fewer coach tours than Kawaguchiko. In winter it produces the diamond dust and frozen shoreline conditions that landscape photographers come for.\n\nThe other two, Saiko and Shojiko, are smaller and quieter, ringed by forest, and Saiko sits near the Aokigahara forest and a set of lava caves formed by the same eruptive history. Shojiko is the smallest and is often cited as offering the most classical composition of the five. Neither has much in the way of facilities, which is precisely their appeal.\n\nTwo phenomena are worth knowing about if your timing is flexible. Diamond Fuji is the sun setting or rising exactly on the summit, visible from specific points around the lakes on specific dates in the colder months, and it draws a serious crowd of photographers who know the calendar. Pearl Fuji is the same alignment with the full moon. Both are predictable, both are published in local guides, and both require being in an exact place on an exact day.",
          },
          {
            title: "Seeing Fuji from Hakone",
            icon: "camera",
            content: "Hakone gives you a more distant Fuji, around forty kilometres away, which means it appears smaller and is more easily lost in haze. What Hakone offers instead is composition: the mountain seen across Lake Ashi, framed by the caldera rim, often with a boat in the middle distance.\n\nThe Heiwa no Torii, the vermilion gate standing in the shallows below Hakone Shrine at Motohakone, is the region's signature image, with Fuji behind it when the mountain cooperates. The gate was erected in the twentieth century to mark the post-war peace treaty, and the shrine behind it dates to 757. There is usually a queue to photograph from the gate itself; the shoreline either side gives you the same mountain without the wait.\n\nThe other Hakone vantage points are the ropeway leg between Owakudani and Togendai, where the cabin descends towards the lake with the mountain directly ahead on a clear day, and the deck of a Lake Ashi sightseeing boat running north to south. Both are on the standard loop, so no detour is needed; the only thing you control is timing, and the answer is again to be there in the morning.",
          },
          {
            title: "Why winter beats summer, and how to check before you go",
            icon: "camera",
            content: "The counterintuitive rule is worth stating plainly: the two months when you can climb Fuji are the two months when you are least likely to see it. Summer air over the Kanto plain carries a great deal of moisture, which scatters light and produces the flat white haze that swallows a distant mountain even under a technically clear sky. On top of that, daytime heating drives moist air up the cone where it condenses into a cloud cap by late morning.\n\nWinter reverses all of it. The seasonal pattern brings dry, cold, stable air, visibility runs to tens of kilometres, and the mountain is snow-covered from roughly October or November through into spring. December and January mornings after a cold front has passed are as good as it gets. The cost is that you will be standing in wind at seven in the morning in near-freezing temperatures, which is the entire deal.\n\nBefore committing a morning to a viewpoint, check a live webcam. Several run continuously from the Fuji Five Lakes side and from Hakone, and thirty seconds will tell you whether the mountain is out. If it is not, do the indoor half of your itinerary and try again tomorrow at dawn, which is a much better plan than standing at a lake looking at grey and calling it bad luck.",
          },
        ],
        faqs: [
          { q: "What is the single best viewpoint for Mount Fuji?", a: "For the iconic image, Chureito Pagoda in Arakurayama Sengen Park above Fujiyoshida, ideally at dawn during cherry blossom or autumn colour. For the mountain reflected in water, the north shore of Lake Kawaguchiko on a windless morning. From Hakone, the Motohakone torii on Lake Ashi. All three depend entirely on the weather, not the spot." },
          { q: "Can you see Fuji from Hakone?", a: "Yes, on a clear day, from Lake Ashi, the shoreline near the Hakone Shrine torii, and the ropeway leg down to Togendai. Hakone is around forty kilometres from the mountain, so it appears smaller and more distant than from the Fuji Five Lakes and is more easily lost to haze." },
          { q: "Why can't I see Mount Fuji even though it is sunny?", a: "Summer humidity produces haze that hides a distant mountain under a blue sky, and daytime heating drives cloud formation around the cone by late morning. Clear sky and clear air are different things. Winter mornings give dry air and the best odds; any time of year, early morning beats afternoon." },
          { q: "How many steps are there to Chureito Pagoda?", a: "Around four hundred from the shrine at the base, in a single long flight. There is a longer switchback path for anyone who prefers a gentler gradient, and it is the better option with luggage, small children or limited mobility." },
          { q: "What is Sakasa Fuji?", a: "The inverted reflection of the mountain in still lake water. It needs a windless surface, so it is a dawn phenomenon that disappears as soon as a breeze picks up. Lake Kawaguchiko's north shore and Lake Motosu are the classic locations, the latter being the view depicted on the thousand-yen note." },
          { q: "Are the Fuji Five Lakes or Hakone better for viewing Fuji?", a: "The Fuji Five Lakes, without much argument. They sit at the mountain's foot, so it dominates the sky, and the famous compositions are all there. Hakone's strengths are the caldera scenery, the hot springs and the Tokaido history, with Fuji as a bonus when it appears." },
          { q: "What is Diamond Fuji?", a: "The sun rising or setting exactly on the summit, seen from specific vantage points on specific dates in the colder months. The alignment is predictable and published locally, and it draws crowds of photographers. Pearl Fuji is the same effect with the full moon." },
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: "What is the single best viewpoint for Mount Fuji?",
              acceptedAnswer: { '@type': 'Answer', text: "For the iconic image, Chureito Pagoda in Arakurayama Sengen Park above Fujiyoshida, ideally at dawn during cherry blossom or autumn colour. For the mountain reflected in water, the north shore of Lake Kawaguchiko on a windless morning. From Hakone, the Motohakone torii on Lake Ashi. All three depend entirely on the weather, not the spot." },
            },
            {
              '@type': 'Question',
              name: "Can you see Fuji from Hakone?",
              acceptedAnswer: { '@type': 'Answer', text: "Yes, on a clear day, from Lake Ashi, the shoreline near the Hakone Shrine torii, and the ropeway leg down to Togendai. Hakone is around forty kilometres from the mountain, so it appears smaller and more distant than from the Fuji Five Lakes and is more easily lost to haze." },
            },
            {
              '@type': 'Question',
              name: "Why can't I see Mount Fuji even though it is sunny?",
              acceptedAnswer: { '@type': 'Answer', text: "Summer humidity produces haze that hides a distant mountain under a blue sky, and daytime heating drives cloud formation around the cone by late morning. Clear sky and clear air are different things. Winter mornings give dry air and the best odds; any time of year, early morning beats afternoon." },
            },
            {
              '@type': 'Question',
              name: "How many steps are there to Chureito Pagoda?",
              acceptedAnswer: { '@type': 'Answer', text: "Around four hundred from the shrine at the base, in a single long flight. There is a longer switchback path for anyone who prefers a gentler gradient, and it is the better option with luggage, small children or limited mobility." },
            },
            {
              '@type': 'Question',
              name: "What is Sakasa Fuji?",
              acceptedAnswer: { '@type': 'Answer', text: "The inverted reflection of the mountain in still lake water. It needs a windless surface, so it is a dawn phenomenon that disappears as soon as a breeze picks up. Lake Kawaguchiko's north shore and Lake Motosu are the classic locations, the latter being the view depicted on the thousand-yen note." },
            },
            {
              '@type': 'Question',
              name: "Are the Fuji Five Lakes or Hakone better for viewing Fuji?",
              acceptedAnswer: { '@type': 'Answer', text: "The Fuji Five Lakes, without much argument. They sit at the mountain's foot, so it dominates the sky, and the famous compositions are all there. Hakone's strengths are the caldera scenery, the hot springs and the Tokaido history, with Fuji as a bonus when it appears." },
            },
            {
              '@type': 'Question',
              name: "What is Diamond Fuji?",
              acceptedAnswer: { '@type': 'Answer', text: "The sun rising or setting exactly on the summit, seen from specific vantage points on specific dates in the colder months. The alignment is predictable and published locally, and it draws crowds of photographers. Pearl Fuji is the same effect with the full moon." },
            },
          ],
        },
      };

    case "hakone-2-day-itinerary":
      return {
        title: "A Realistic 2-Day Hakone Itinerary, With an Onsen Night in the Middle",
        seoTitle: "Hakone 2-Day Itinerary That Actually Works",
        description: "A workable two-day Hakone plan from Tokyo: the loop, Owakudani, the Open-Air Museum, an onsen ryokan night, the Edo checkpoint and dawn on Lake Ashi.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271623/asiabylocals/tours/hakone-private-day-tour-onsen-open-air-museum/img0.jpg",
        fastFacts: [
          { icon: "map", label: "Getting there", value: "Odakyu Romancecar from Shinjuku to Hakone-Yumoto, around 85-95 minutes, reserved seat surcharge on top of the Free Pass" },
          { icon: "map", label: "Ticket", value: "A 2-day Hakone Free Pass covers the railway, cable car, ropeway, boats and area buses, and discounts most museums" },
          { icon: "map", label: "Where to sleep", value: "Gora or Sengokuhara for the loop and a dawn Fuji chance; Hakone-Yumoto for cheapest and best-connected" },
          { icon: "map", label: "Luggage", value: "Do not take suitcases round the loop. Use Hakone-Yumoto coin lockers or the local ryokan delivery service" },
          { icon: "map", label: "Booking ahead", value: "Ryokan and Romancecar seats for autumn weekends, Golden Week and New Year sell out well in advance" },
          { icon: "map", label: "Contingency", value: "Check the ropeway status in the morning - it suspends in high wind and Owakudani closes on volcanic warnings, with substitute buses covered by the pass" },
        ],
        sections: [
          {
            title: "A Realistic 2-Day Hakone Itinerary, With an Onsen Night in the Middle",
            icon: "map",
            content: "Two days is the right length for Hakone. One day forces you to run the loop without stopping and skips the reason most people come, which is a night in hot water. Three days is comfortable but starts to duplicate. The plan below assumes a start from Tokyo, a night in the region, and a return in the late afternoon of the second day.\n\nThe key structural decision is which way round the loop you go. Almost everyone arrives at Hakone-Yumoto mid-morning and travels clockwise, so the ropeway and the boats develop their worst queues in the early afternoon precisely where the crowd reaches them. This itinerary follows the conventional clockwise direction on day one because it sequences the sights better, but it starts early enough to stay ahead of the wave. If you cannot leave Tokyo early, reverse it: bus straight to the lake first, and come back over the ropeway.\n\nThe second structural decision is where to sleep. Staying up at Gora, Sengokuhara or near Lake Ashi puts you in position for a dawn look at Fuji on day two, which is the single highest-value hour of the trip. Staying down at Hakone-Yumoto is cheaper and better connected but leaves you an hour from the view.",
            tourCard: CARD_5,
          },
          {
            title: "Day one, morning: Shinjuku to Gora, the long way up",
            icon: "map",
            content: "Take an early Romancecar from Shinjuku, ideally before eight, and you will be at Hakone-Yumoto before ten. Buy or collect your Free Pass, put your luggage in a locker or hand it to the delivery service for your ryokan, and get onto the Hakone Tozan Railway.\n\nThe railway is the first attraction, not just transport. It climbs to Gora over about forty minutes on a gradient steep enough to need three switchbacks, where the train stops and the driver and conductor swap ends before it reverses up the next leg. Sit on the right coming up for the better valley views, and in June and early July expect the banks alongside to be dense with hydrangeas.\n\nGet off at Chokoku-no-Mori, one stop before Gora, for the Hakone Open-Air Museum. It opened in 1969 as Japan's first open-air sculpture park, sits on a hillside with the mountains behind it, and holds a significant collection of Picasso works in a dedicated pavilion alongside the outdoor pieces. Give it ninety minutes to two hours. It is the single best cultural stop in the region and it is genuinely good rather than merely convenient, and it has a foot bath fed by hot spring water where you can sit at the end of it.",
          },
          {
            title: "Day one, midday: the cable car, the ropeway and Owakudani",
            icon: "map",
            content: "From Gora take the Hakone Tozan Cable Car, a funicular hauled up a straight steep line to Sounzan in about ten minutes, then transfer to the Hakone Ropeway. The first leg climbs over the ridge and drops into Owakudani, and as the cabin comes over the top the whole vent field opens up below: bare yellow-grey ground, steam pouring out of fumaroles, and the smell of sulphur that gets into the cabin.\n\nOwakudani is the surviving active zone of a volcano whose last major eruption was around three thousand years ago, when part of the mountain collapsed and left this. Get out at the station and walk the accessible section. The thing to eat is kuro-tamago, black eggs, boiled in the sulphur pools; the shells turn black through a reaction between the sulphur compounds in the water and iron, and local tradition holds that each one adds seven years to your life. They are sold in bags of five, they taste like ordinary boiled eggs, and buying them where they are cooked is the point.\n\nThis area closes when volcanic activity rises, as it did for an extended period in 2015, so check before you plan a stop here. If it is shut, the substitute buses covered by the Free Pass will carry you across the section by road and you will lose the vent field but not the day.",
          },
          {
            title: "Day one, afternoon: down to Lake Ashi and the historical shore",
            icon: "map",
            content: "The second ropeway leg descends towards Togendai on the shore of Lake Ashi, and this is the best Fuji vantage point on the whole circuit; the mountain sits directly ahead as you come down. At Togendai board a sightseeing boat, built as an ornate mock galleon, and cross the lake to Hakone-machi or Moto-Hakone at the southern end. The crossing takes around half an hour. Stand outside on the deck, cold or not, because the views inside the cabin are not the same thing.\n\nThe southern shore is the historical half of Hakone and the part most day-trippers skip because they are running out of daylight. The Hakone Sekisho is a careful reconstruction of the Tokaido checkpoint where the shogunate controlled traffic on the road between Edo and Kyoto. Its inspectors were concerned above all with two categories, summarised in the old phrase about incoming guns and outgoing women: firearms entering the capital, and the wives of provincial lords, held in Edo as hostages against rebellion, attempting to leave. The site includes the guardhouse, the cells and a small museum.\n\nA short walk away is the Sugi Namiki, an avenue of cedars planted along the old road in 1618, and the stone-paved sections of the Hakone Hachiri, the mountain stretch of the Tokaido. Walking even a few hundred metres of it in the shade of the cedars gives you a clearer sense of the road than any display case. Finish at Hakone Shrine, founded in 757, whose vermilion torii stands in the shallows of the lake and is the region's most photographed object. Then take the bus back down the old road to your accommodation, or up to Gora if you are staying there.",
          },
          {
            title: "Day one, evening: the onsen night",
            icon: "map",
            content: "Check into your ryokan in the late afternoon, change into the yukata that will be laid out for you, and bathe before dinner. That order matters: the traditional ryokan rhythm is bath, dinner, bath again later when it is quiet, sleep, bath once more before breakfast, and following it is most of what makes a ryokan night different from a hotel.\n\nDinner at a traditional ryokan is usually a multi-course kaiseki meal, served at a set time either in a private dining room or in your room, built around seasonal ingredients and local specialities. It is a substantial part of what the per-person rate covers, which is why comparing ryokan prices to hotel room prices misleads. Turning up late for it causes real problems in the kitchen, so be back in time.\n\nWash thoroughly at the seated showers before entering any bath, keep the small towel out of the water, tie long hair up, and leave your phone in the changing room. If you have tattoos, check the property's policy in advance and consider booking a kashikiri, a private bath by the hour, which many Hakone ryokan offer and which also solves the problem for couples and families who want to bathe together. Many properties swap the men's and women's baths overnight so overnight guests can use both.",
          },
          {
            title: "Day two, early: dawn on the lake, then the museums",
            icon: "map",
            content: "Get up for sunrise. This is the highest-value hour of the trip and the one almost everyone sleeps through. Fuji is most often visible in the first two or three hours after dawn before the cone builds its own cloud cap, and if you are staying near the lake or up at Gora you are within reach of a view. Check a live webcam before you get dressed if you want to know whether it is worth it.\n\nAfter breakfast, take the bus over to the Sengokuhara side for the museums that sit off the main loop. The Pola Museum of Art is built largely underground in a beech forest to keep its profile low, and holds a strong collection of French Impressionist and modern Japanese work. The Hakone Venetian Glass Museum is a smaller, more decorative proposition with an outdoor glass installation that catches the light. Pick one rather than both unless you are very keen; the Pola is the stronger museum, the Glass Museum is the more photogenic.\n\nIn October and November, add the Sengokuhara susuki grassland, a hillside of pampas grass that turns silver-gold and photographs well in low afternoon light. It is a short bus hop and takes half an hour to walk.",
          },
          {
            title: "Day two, afternoon: a last bath, then back",
            icon: "map",
            content: "Work your way back down to Hakone-Yumoto by bus or railway with enough time to spare for one more bath. Hakone-Yumoto has the highest concentration of day-use onsen within walking distance of the station, and a soak between checking your luggage out of the locker and boarding the Romancecar is the correct way to end the trip. Check the last admission time, which is usually well before closing, and whether towel rental is included in the entry fee.\n\nHakone-Yumoto's main street is also where to buy anything you want to take home. Yosegi-zaiku, the local marquetry made from naturally different-coloured woods fitted into geometric patterns, is the regional craft and has been made here for around two centuries; the puzzle boxes that open through a sequence of hidden slides are the best-known form. There are workshops in the area where you can see it made, if you have an hour.\n\nBook a Romancecar seat back to Shinjuku rather than gambling on availability, particularly on a Sunday afternoon in autumn, when the returning day-trip traffic fills the trains. That puts you back in Tokyo in the early evening.",
          },
          {
            title: "Adapting the plan",
            icon: "map",
            content: "If you only have one day, do the loop anticlockwise: bus from Hakone-Yumoto directly to Moto-Hakone, see the shrine, checkpoint and cedars in the morning, take the boat north, ride the ropeway up to Owakudani, come down the cable car and the railway, and finish with a bath at Yumoto. You lose the Open-Air Museum and the dawn view, but you avoid the worst of the queues and you see the important things.\n\nIf you have three days, add the Fuji Five Lakes. There is a direct bus between Hakone and Kawaguchiko, which turns Hakone plus Fuji into one trip rather than two, and Kawaguchiko is where the mountain actually dominates the sky. That leg is worth planning around a winter morning at Chureito Pagoda or Oshino Hakkai.\n\nIf you are travelling in July or August, adjust your expectations rather than your route. Fuji is usually hidden by summer haze and afternoon cloud, so weight the itinerary towards the museums, the historical Tokaido sites and the onsen, which are unaffected by whether the mountain is out. And if a typhoon is forecast, or the ropeway is suspended in high wind, move the museums and the bathing forward and treat the loop as flexible; the pass covers substitute buses and nothing about this itinerary has to happen in the order written.",
          },
        ],
        faqs: [
          { q: "Is two days enough for Hakone?", a: "It is the right length for most people. One day means running the loop without stopping and skipping the onsen night, which is the main reason to come. Two days covers the full circuit, one or two museums, the historical sites on the lake, a ryokan night and a dawn attempt at Fuji." },
          { q: "Should I stay in Hakone-Yumoto or higher up?", a: "Hakone-Yumoto is cheapest, best connected and has the most day-use baths within walking distance. Gora, Sengokuhara and the Lake Ashi area put you closer to the loop and, more importantly, within reach of a dawn Fuji view on day two. If seeing the mountain matters, stay high." },
          { q: "Can I do this itinerary as a day trip from Tokyo?", a: "The loop alone, yes, on a long day with an early start. What you lose is the onsen night, the Open-Air Museum and any realistic chance of a clear Fuji view, since day-trippers arrive at the lake in the early afternoon when cloud has usually built. It is doable and it is a lesser trip." },
          { q: "Which direction should I do the loop?", a: "Clockwise from Hakone-Yumoto sequences the sights better and is what this plan follows, but it is the direction the crowd goes. If you cannot leave Tokyo early, go anticlockwise: bus straight to Moto-Hakone, then boat and ropeway back, and stay out of phase with the mid-morning wave." },
          { q: "What should I do if the ropeway is closed?", a: "Substitute buses run the section and the Free Pass covers them, so the loop still works by road. You may lose Owakudani itself if the closure is for volcanic activity. Check the operating status first thing in the morning and reorder your day around the museums if needed." },
          { q: "How much should I budget for a ryokan night?", a: "Ryokan rates are quoted per person and normally include a multi-course dinner and breakfast, so they look expensive next to hotel room rates but are not comparable. Rooms with a private open-air bath cost considerably more. Rates rise sharply for autumn weekends, Golden Week and New Year, all of which need booking months out." },
          { q: "What should I buy in Hakone?", a: "Yosegi-zaiku, the local wood marquetry made from naturally contrasting timbers, most famously as puzzle boxes that open through a hidden sequence of slides. It has been made in the region for roughly two centuries and the shops along the main street in Hakone-Yumoto are the easiest place to find it." },
        ],
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: "Is two days enough for Hakone?",
              acceptedAnswer: { '@type': 'Answer', text: "It is the right length for most people. One day means running the loop without stopping and skipping the onsen night, which is the main reason to come. Two days covers the full circuit, one or two museums, the historical sites on the lake, a ryokan night and a dawn attempt at Fuji." },
            },
            {
              '@type': 'Question',
              name: "Should I stay in Hakone-Yumoto or higher up?",
              acceptedAnswer: { '@type': 'Answer', text: "Hakone-Yumoto is cheapest, best connected and has the most day-use baths within walking distance. Gora, Sengokuhara and the Lake Ashi area put you closer to the loop and, more importantly, within reach of a dawn Fuji view on day two. If seeing the mountain matters, stay high." },
            },
            {
              '@type': 'Question',
              name: "Can I do this itinerary as a day trip from Tokyo?",
              acceptedAnswer: { '@type': 'Answer', text: "The loop alone, yes, on a long day with an early start. What you lose is the onsen night, the Open-Air Museum and any realistic chance of a clear Fuji view, since day-trippers arrive at the lake in the early afternoon when cloud has usually built. It is doable and it is a lesser trip." },
            },
            {
              '@type': 'Question',
              name: "Which direction should I do the loop?",
              acceptedAnswer: { '@type': 'Answer', text: "Clockwise from Hakone-Yumoto sequences the sights better and is what this plan follows, but it is the direction the crowd goes. If you cannot leave Tokyo early, go anticlockwise: bus straight to Moto-Hakone, then boat and ropeway back, and stay out of phase with the mid-morning wave." },
            },
            {
              '@type': 'Question',
              name: "What should I do if the ropeway is closed?",
              acceptedAnswer: { '@type': 'Answer', text: "Substitute buses run the section and the Free Pass covers them, so the loop still works by road. You may lose Owakudani itself if the closure is for volcanic activity. Check the operating status first thing in the morning and reorder your day around the museums if needed." },
            },
            {
              '@type': 'Question',
              name: "How much should I budget for a ryokan night?",
              acceptedAnswer: { '@type': 'Answer', text: "Ryokan rates are quoted per person and normally include a multi-course dinner and breakfast, so they look expensive next to hotel room rates but are not comparable. Rooms with a private open-air bath cost considerably more. Rates rise sharply for autumn weekends, Golden Week and New Year, all of which need booking months out." },
            },
            {
              '@type': 'Question',
              name: "What should I buy in Hakone?",
              acceptedAnswer: { '@type': 'Answer', text: "Yosegi-zaiku, the local wood marquetry made from naturally contrasting timbers, most famously as puzzle boxes that open through a hidden sequence of slides. It has been made in the region for roughly two centuries and the shops along the main street in Hakone-Yumoto are the easiest place to find it." },
            },
          ],
        },
      };

    case "chureito-pagoda-guide":
      return {
        title: "Chureito Pagoda: The Most Photographed View of Fuji, and the 398 Steps",
        seoTitle: "Chureito Pagoda Guide",
        description: "The pagoda-and-Fuji shot is real, and it is at the top of nearly four hundred steps. When to go, what the pagoda actually is, and the odds of seeing the mountain.",
        fastFacts: [
          { icon: "footprints", label: "The climb", value: "398 steps from the shrine car park to the viewing terrace" },
          { icon: "landmark", label: "What it is", value: "A war memorial peace pagoda, completed in 1963" },
          { icon: "flower", label: "Peak seasons", value: "Cherry blossom in April, red maples in November" },
          { icon: "cloud", label: "The catch", value: "Fuji is often hidden. Winter mornings give the best odds" },
        ],
        sections: [
          {
            title: "It Is a War Memorial, Not an Ancient Temple",
            icon: "landmark",
            content: "The five-storey pagoda in the photograph is the **Chureito**, and it is younger than most visitors assume — completed in **1963** as a peace memorial to the local war dead, part of the **Arakurayama Sengen Park** above Fujiyoshida.\n\nIt is not a centuries-old temple, and knowing that removes a small amount of the mystique and adds a different kind. The composition that made it famous — pagoda, cherry trees, Fuji behind — is a modern arrangement of a very old mountain, and it works because someone chose that hillside deliberately.\n\nThe shrine at the base, **Arakura Fuji Sengen Jinja**, is genuinely old and almost nobody stops there. It is worth two minutes on the way up.",
            tourCard: CARD_TWOSIDES,
          },
          {
            title: "The 398 Steps Are the Whole Problem",
            icon: "footprints",
            content: "From the car park you climb **398 steps** to reach the terrace where the photograph is taken. They are steep, they are continuous, and in summer heat or on ice they are the reason people turn back.\n\nThere is a longer, gentler switchback path alongside them for anyone who would rather not do the stairs, and it is signposted. It takes noticeably longer but it is far kinder on knees.\n\nBudget about fifteen minutes up at a moderate pace, more with stops. The terrace itself is small and it is a queue in season — people take turns at the one spot where the framing works. Be patient with it and be quick when it is your turn; everyone behind you wants the same shot.",
            tourCard: CARD_KAWA,
          },
          {
            title: "Your Odds of Actually Seeing Fuji",
            icon: "cloud",
            content: "This is the part the photographs never tell you. **Fuji is hidden by cloud far more often than it is visible**, and the difference is seasonal rather than random.\n\nThe mountain shows itself most reliably in the **colder, drier months — roughly November through February** — and least reliably through the humid summer. Early morning is better than afternoon in every season, because heating through the day builds cloud around the peak.\n\nSo the cruel arithmetic of Chureito is that the two most beautiful frames — cherry blossom in April, red maples in November — do not coincide with the best visibility. April in particular is a genuine gamble.\n\nIf the shot is the whole reason you are going, build in a second morning. If you get one clear window, take it immediately rather than waiting for better light.",
            tourCard: CARD_TWOSIDES,
          },
          {
            title: "Getting There and What Is Nearby",
            icon: "train",
            content: "The pagoda is above **Shimo-yoshida station** on the Fujikyu Railway line, about a ten-minute walk from the station to the base of the steps. From Tokyo the standard route is a bus or train to Kawaguchiko and back one stop, or a direct highway bus to Fujiyoshida.\n\nBecause it sits on the far side of Fuji from Hakone, it groups naturally with the **Fuji Five Lakes** rather than with Lake Ashi. A common structure is Chureito at first light, **Oshino Hakkai** spring ponds mid-morning, and **Lake Kawaguchiko** in the afternoon.\n\nOne thing to know: **Shimo-yoshida** itself has become a photo destination in its own right for the sloping shopping street that frames Fuji at the end of it. It is a residential street, not an attraction, and the town has had real problems with visitors standing in the road. Use the pavement.",
            tourCard: CARD_FIVELAKES,
          },
        ],
        faqs: [
          { q: "How many steps to Chureito Pagoda?", a: "398 steep steps from the car park to the viewing terrace, roughly fifteen minutes at a moderate pace. A longer, gentler switchback path runs alongside for anyone who would rather avoid the stairs." },
          { q: "Is Chureito Pagoda an old temple?", a: "No. It is a peace memorial to the local war dead, completed in 1963, in Arakurayama Sengen Park. The shrine at the base, Arakura Fuji Sengen Jinja, is genuinely old and largely ignored by visitors." },
          { q: "When is Mount Fuji most likely to be visible from Chureito?", a: "In the colder, drier months from about November to February, and in the early morning in any season. Summer humidity hides it frequently, and the famous April cherry blossom window is a visibility gamble." },
          { q: "How do I get to Chureito Pagoda?", a: "Shimo-yoshida station on the Fujikyu Railway, about ten minutes' walk to the base of the steps. It sits on the Fuji Five Lakes side of the mountain, so it pairs with Kawaguchiko and Oshino Hakkai rather than with Hakone." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How many steps to Chureito Pagoda?", acceptedAnswer: { "@type": "Answer", text: "398 steep steps from the car park to the viewing terrace, roughly fifteen minutes at a moderate pace. A longer, gentler switchback path runs alongside for anyone who would rather avoid the stairs." } },
            { "@type": "Question", name: "Is Chureito Pagoda an old temple?", acceptedAnswer: { "@type": "Answer", text: "No. It is a peace memorial to the local war dead, completed in 1963, in Arakurayama Sengen Park. The shrine at the base, Arakura Fuji Sengen Jinja, is genuinely old and largely ignored by visitors." } },
            { "@type": "Question", name: "When is Mount Fuji most likely to be visible from Chureito?", acceptedAnswer: { "@type": "Answer", text: "In the colder, drier months from about November to February, and in the early morning in any season. Summer humidity hides it frequently, and the famous April cherry blossom window is a visibility gamble." } },
            { "@type": "Question", name: "How do I get to Chureito Pagoda?", acceptedAnswer: { "@type": "Answer", text: "Shimo-yoshida station on the Fujikyu Railway, about ten minutes' walk to the base of the steps. It sits on the Fuji Five Lakes side of the mountain, so it pairs with Kawaguchiko and Oshino Hakkai rather than with Hakone." } },
          ],
        },
        heroImage: CARD_TWOSIDES.image,
      };

    case "kawaguchiko-guide":
      return {
        title: "Kawaguchiko: The Base Town for Mount Fuji",
        seoTitle: "Kawaguchiko Guide",
        description: "Which of the Fuji Five Lakes to actually stay at, why the north shore matters, and how Kawaguchiko compares with Hakone as a Fuji base.",
        fastFacts: [
          { icon: "waves", label: "What it is", value: "The most developed of the Fuji Five Lakes, and the usual base town" },
          { icon: "compass", label: "Key detail", value: "Fuji is south of the lake — the north shore has the views" },
          { icon: "train", label: "From Tokyo", value: "Direct highway bus from Shinjuku, or train via Otsuki" },
          { icon: "mountain", label: "Versus Hakone", value: "Kawaguchiko is closer to Fuji; Hakone has the better onsen tradition" },
        ],
        sections: [
          {
            title: "Stay on the North Shore",
            icon: "compass",
            content: "The single most useful piece of Kawaguchiko planning: **Mount Fuji is to the south of the lake.** That means the **north shore** is where the views are, and where the reflection shot — Fuji mirrored in still water — is taken from.\n\nHotels and ryokan on the north shore price accordingly, and a lake-view room facing the right way is a meaningfully different stay from one that is technically 'in Kawaguchiko'. When booking, check which direction the room faces rather than trusting the word 'lake view'.\n\nThe reflection itself needs a still morning. Wind on the lake kills it, and the water is calmest around dawn. If the reflection is why you came, that is a sunrise plan, not an afternoon one.",
            tourCard: CARD_KAWA,
          },
          {
            title: "Kawaguchiko or Hakone?",
            icon: "mountain",
            content: "Both are sold as 'the Mount Fuji trip' and they are not the same product.\n\n**Kawaguchiko** is closer, and Fuji dominates the view — the mountain fills the sky rather than appearing over a ridge. It is the right base for Chureito Pagoda, Oshino Hakkai, the Fuji Five Lakes and the fifth-station road in season. It is a lake resort town: functional, spread out, built around the view.\n\n**Hakone** is further from Fuji and sees it across Lake Ashi, weather permitting. What Hakone has instead is a much older **onsen** culture, the ropeway and volcanic valley at Owakudani, serious art museums, and a compact sightseeing loop you can do without a car.\n\nThe short version: **Kawaguchiko for the mountain, Hakone for the experience.** If you want both, they connect by bus in a couple of hours and doing one night in each is a common and sensible structure.",
            tourCard: CARD_2,
          },
          {
            title: "What to Actually Do Around the Lake",
            icon: "map-pin",
            content: "The **Kachi Kachi ropeway** climbs Mount Tenjo from the lakeshore for the standard elevated view of Fuji over the water. It is short, it is busy, and it delivers.\n\n**Oshino Hakkai**, twenty minutes away, is a set of eight spring-fed ponds filled with snowmelt filtered through the mountain's lava for decades. The water is extraordinarily clear. It is also small and extremely popular, so early is the answer again.\n\nSeasonally, the lake has set pieces worth timing for: **shibazakura** pink moss phlox in spring at the nearby Motosu site, lavender at Oishi Park in July, and **momiji** maple corridors in November lit at night. The Fuji Five Lakes area is unusually seasonal even by Japanese standards.\n\nFor quieter water, the western lakes — **Saiko**, **Shojiko**, **Motosuko** — are far less developed. Motosuko is the view printed on the ¥1,000 note.",
            tourCard: CARD_FIVELAKES,
          },
          {
            title: "Getting There, and the Aokigahara Question",
            icon: "train",
            content: "The easiest approach from Tokyo is the **direct highway bus from Shinjuku**, roughly two hours, which drops at Kawaguchiko station. By rail it is a change at Otsuki onto the Fujikyu line, which is slower and more scenic.\n\nWithin the area, buses loop the lakes and are the practical way around without a car. Timetables thin out considerably in the evening.\n\nOne note on **Aokigahara**, the forest on the flank of Fuji near Saiko. It is a genuine geological and ecological site — a forest grown on a lava flow, with ice caves and root systems that cannot penetrate the rock — and it also carries a reputation that has drawn a certain kind of visitor. If you go, go on the marked trails with a guide who is there for the geology, and treat it as the memorial landscape it is for local people rather than as a curiosity.",
            tourCard: CARD_AOKI,
          },
        ],
        faqs: [
          { q: "Which side of Lake Kawaguchiko has the Mount Fuji views?", a: "The north shore. Fuji lies to the south of the lake, so north-shore accommodation and viewpoints face the mountain — and that is where the reflection photographs are taken from, on still mornings." },
          { q: "Kawaguchiko or Hakone for Mount Fuji?", a: "Kawaguchiko is much closer and the mountain dominates the view, making it the better base for Chureito Pagoda, Oshino Hakkai and the Five Lakes. Hakone is further away but has the older onsen culture, the Owakudani ropeway and a compact sightseeing loop." },
          { q: "How do I get to Kawaguchiko from Tokyo?", a: "The direct highway bus from Shinjuku is easiest, about two hours to Kawaguchiko station. By rail, take a train to Otsuki and change to the Fujikyu line." },
          { q: "What is there to do in Kawaguchiko besides looking at Fuji?", a: "The Kachi Kachi ropeway up Mount Tenjo, the spring-fed ponds at Oshino Hakkai, seasonal set pieces like shibazakura in spring and lit maples in November, and the quieter western lakes — Saiko, Shojiko and Motosuko." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Which side of Lake Kawaguchiko has the Mount Fuji views?", acceptedAnswer: { "@type": "Answer", text: "The north shore. Fuji lies to the south of the lake, so north-shore accommodation and viewpoints face the mountain — and that is where the reflection photographs are taken from, on still mornings." } },
            { "@type": "Question", name: "Kawaguchiko or Hakone for Mount Fuji?", acceptedAnswer: { "@type": "Answer", text: "Kawaguchiko is much closer and the mountain dominates the view, making it the better base for Chureito Pagoda, Oshino Hakkai and the Five Lakes. Hakone is further away but has the older onsen culture, the Owakudani ropeway and a compact sightseeing loop." } },
            { "@type": "Question", name: "How do I get to Kawaguchiko from Tokyo?", acceptedAnswer: { "@type": "Answer", text: "The direct highway bus from Shinjuku is easiest, about two hours to Kawaguchiko station. By rail, take a train to Otsuki and change to the Fujikyu line." } },
            { "@type": "Question", name: "What is there to do in Kawaguchiko besides looking at Fuji?", acceptedAnswer: { "@type": "Answer", text: "The Kachi Kachi ropeway up Mount Tenjo, the spring-fed ponds at Oshino Hakkai, seasonal set pieces like shibazakura in spring and lit maples in November, and the quieter western lakes — Saiko, Shojiko and Motosuko." } },
          ],
        },
        heroImage: CARD_KAWA.image,
      };

    case "hakone-open-air-museum-guide":
      return {
        title: "The Hakone Open-Air Museum: Sculpture on a Mountainside",
        seoTitle: "Hakone Open-Air Museum Guide",
        description: "Japan's first open-air sculpture museum, a Picasso collection nobody expects, and a hot-spring footbath in the middle of it.",
        fastFacts: [
          { icon: "landmark", label: "Opened", value: "1969 — Japan's first open-air art museum" },
          { icon: "image", label: "Collection", value: "About a hundred sculptures outdoors, plus a dedicated Picasso pavilion" },
          { icon: "droplet", label: "Unexpected", value: "A natural hot-spring footbath on the grounds, fed from Hakone's own supply" },
          { icon: "clock", label: "Time needed", value: "Two hours minimum; it is a hillside, not a gallery floor" },
        ],
        sections: [
          {
            title: "The Landscape Is Half the Work",
            icon: "mountain",
            content: "Opened in **1969**, this was Japan's first open-air museum, and the idea behind it is that sculpture is diminished indoors. The collection is spread across a hillside with the Hakone mountains behind it, so the pieces are seen against sky, cloud and changing weather rather than a white wall.\n\nIt works. A Henry Moore reclining figure on a green slope in low autumn light is doing something a gallery cannot arrange. The museum owns one of the larger Moore collections outside Britain and rotates the display.\n\nThe practical consequence is that this is an outdoor visit. You are walking on paths and slopes for two hours or more, and the weather is part of the experience whether you wanted it to be or not. Hakone is wet — check the forecast and bring a layer.",
            tourCard: CARD_2,
          },
          {
            title: "The Picasso Pavilion Is the Surprise",
            icon: "image",
            content: "A dedicated indoor pavilion holds several hundred Picasso works — not the famous paintings, but **ceramics, prints, gold and silver plates, and glass**, much of it from his later decades and a good deal of it donated by his daughter Maya.\n\nMost visitors arrive for the sculpture park and have no idea it is there, which is why it stays comparatively quiet even when the grounds are busy. It is also the place to be when it rains.\n\nThe other indoor highlight is the **Symphonic Sculpture**, a tower of stained glass with a spiral staircase inside it. You climb through coloured light to a viewing platform over the whole valley. It is the single most photographed thing on the site and it deserves it.",
            tourCard: CARD_3,
          },
          {
            title: "There Is a Footbath in the Middle of It",
            icon: "droplet",
            content: "Roughly halfway round the grounds sits a long, shallow **hot-spring footbath**, fed from Hakone's own thermal supply, free with admission, with towels sold nearby for a small amount.\n\nIt is a genuinely good idea. You are two hours into walking a hillside, and sitting with your feet in hot water looking at a sculpture garden is the kind of detail that makes people remember a museum. Bring or buy a small towel — there are no dryers.\n\nThere is also a children's area with climbable woven structures, which makes this one of the few art museums that genuinely works for families rather than tolerating them.",
            tourCard: CARD_1,
          },
          {
            title: "Where It Sits in the Hakone Loop",
            icon: "route",
            content: "The museum has its **own station**, Chokoku-no-Mori, on the **Hakone Tozan Railway** — the mountain switchback line that climbs from Hakone-Yumoto. That makes it the easiest possible stop to fold into the standard Hakone loop.\n\nThe classic sequence is Tozan railway up, museum, continue by cable car and ropeway over **Owakudani**, boat across **Lake Ashi**, bus back. The museum is the natural morning stop before the ropeway section.\n\nIf you are doing that loop, the **Hakone Free Pass** covers the transport but not the museum admission, which is separate. Allow more time than you think: two hours here plus the loop legs is a full day, and rushing the hillside defeats the point of putting the art outside in the first place.",
            tourCard: CARD_2,
          },
        ],
        faqs: [
          { q: "How long do you need at the Hakone Open-Air Museum?", a: "At least two hours. It is a hillside site with paths and slopes rather than a gallery floor, and the sculpture is spread across the grounds." },
          { q: "Is there really a Picasso collection in Hakone?", a: "Yes — a dedicated indoor pavilion with several hundred works, mostly ceramics, prints and glass from his later decades, much of it donated by his daughter Maya. It is also the best place to be if it rains." },
          { q: "Is there a hot spring at the Open-Air Museum?", a: "There is a free hot-spring footbath on the grounds, included with admission and fed from Hakone's own thermal supply. Towels are sold nearby; there are no dryers." },
          { q: "How do I get to the Hakone Open-Air Museum?", a: "It has its own station, Chokoku-no-Mori, on the Hakone Tozan mountain railway from Hakone-Yumoto. The Hakone Free Pass covers the transport but not the museum admission." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How long do you need at the Hakone Open-Air Museum?", acceptedAnswer: { "@type": "Answer", text: "At least two hours. It is a hillside site with paths and slopes rather than a gallery floor, and the sculpture is spread across the grounds." } },
            { "@type": "Question", name: "Is there really a Picasso collection in Hakone?", acceptedAnswer: { "@type": "Answer", text: "Yes — a dedicated indoor pavilion with several hundred works, mostly ceramics, prints and glass from his later decades, much of it donated by his daughter Maya. It is also the best place to be if it rains." } },
            { "@type": "Question", name: "Is there a hot spring at the Open-Air Museum?", acceptedAnswer: { "@type": "Answer", text: "There is a free hot-spring footbath on the grounds, included with admission and fed from Hakone's own thermal supply. Towels are sold nearby; there are no dryers." } },
            { "@type": "Question", name: "How do I get to the Hakone Open-Air Museum?", acceptedAnswer: { "@type": "Answer", text: "It has its own station, Chokoku-no-Mori, on the Hakone Tozan mountain railway from Hakone-Yumoto. The Hakone Free Pass covers the transport but not the museum admission." } },
          ],
        },
        heroImage: CARD_2.image,
      };

    case "owakudani-black-eggs-guide":
      return {
        title: "Owakudani: The Volcanic Valley and the Black Eggs",
        seoTitle: "Owakudani Guide",
        description: "Sulphur vents at 1,000 metres, eggs boiled black in the springs, and the closures nobody warns you about until you are at the ropeway.",
        fastFacts: [
          { icon: "mountain", label: "What it is", value: "An active volcanic valley formed by an eruption around 3,000 years ago" },
          { icon: "egg", label: "Kuro-tamago", value: "Eggs boiled in the sulphur springs; the shells turn black" },
          { icon: "alert-triangle", label: "The catch", value: "Ropeway and walking paths close on gas readings, sometimes at short notice" },
          { icon: "cable-car", label: "Access", value: "The Hakone Ropeway, part of the standard Hakone loop" },
        ],
        sections: [
          {
            title: "Check Before You Go — It Closes",
            icon: "alert-triangle",
            content: "Owakudani sits on an **active volcano**, and that is not decorative. Hydrogen sulphide levels are monitored continuously, and when they rise the **ropeway suspends service** and the walking trails close.\n\nThis has happened repeatedly, including a multi-year closure of the walking paths after the 2015 volcanic activity. Sections reopen and re-close on the readings. It can change on the morning.\n\nSo: check the Hakone Ropeway's official status page the day you go, before you commit to the loop. When the ropeway is down, a replacement bus runs around the valley — you still complete the loop, you just do not get the crater view or the eggs.\n\nPeople with asthma, heart or respiratory conditions are advised against the valley floor even when it is open, and that advice is posted for a reason. The smell alone is substantial.",
            tourCard: CARD_2,
          },
          {
            title: "The Black Eggs, and the Seven Years",
            icon: "egg",
            content: "**Kuro-tamago** are ordinary eggs boiled in the sulphurous hot springs. Iron in the water reacts with the sulphur and coats the shell in black iron sulphide; the egg inside is a normal boiled egg and tastes like one.\n\nLocal tradition holds that **eating one adds seven years to your life**. They are sold in bags of five at the top station, which by that arithmetic is thirty-five years, and nobody has ever offered a satisfying explanation for the discount.\n\nIt is a tourist ritual and it is a good one — you eat them standing in the wind at a thousand metres with steam venting out of the hillside behind you. Bring cash; the shop is not always card-friendly, and the queue moves fast.",
            tourCard: CARD_1,
          },
          {
            title: "The View Is the Actual Reason",
            icon: "mountain",
            content: "On a clear day the ropeway crossing over Owakudani gives you the whole thing at once: a bare, steaming, yellow-grey valley directly below the cabin, and **Mount Fuji** on the horizon beyond it.\n\nThat combination — active volcanism in the foreground, Japan's most famous volcano in the background — is the single best view in Hakone and one of the better ones near Tokyo. It is also weather-dependent in the usual way: Fuji hides behind cloud far more often than not, and the odds are best in the cold, dry months.\n\nThe valley was formed by an eruption roughly three thousand years ago that collapsed the side of the older volcano. What you are looking at is the scar, still venting.",
            tourCard: CARD_3,
          },
          {
            title: "Where It Fits in the Day",
            icon: "route",
            content: "Owakudani is the high point, literally, of the **Hakone loop**: Tozan railway from Hakone-Yumoto, cable car up from Gora, **ropeway over Owakudani**, then down to Togendai for the **Lake Ashi** boat, and a bus back.\n\nThe loop runs in both directions and most people go clockwise, which puts Owakudani mid-morning. That is the right call — cloud tends to build over the day, so the Fuji view is more likely early.\n\nThe **Hakone Free Pass** covers every leg including the ropeway and the boat, and pays for itself if you do the full circuit. Allow the whole day. Trying to compress the loop into an afternoon is how people end up standing at a ropeway station watching the last cabin go without them.",
            tourCard: CARD_2,
          },
        ],
        faqs: [
          { q: "Is Owakudani open?", a: "It depends on the day. Owakudani is an active volcanic area and the ropeway and walking trails close when hydrogen sulphide readings rise, sometimes at short notice. Check the Hakone Ropeway's official status page before you set out; a replacement bus runs when the ropeway is suspended." },
          { q: "What are the black eggs at Owakudani?", a: "Kuro-tamago — ordinary eggs boiled in the sulphur springs, where iron in the water reacts with sulphur to coat the shell in black iron sulphide. The egg inside is a normal boiled egg. Tradition says each one adds seven years to your life." },
          { q: "Can you see Mount Fuji from Owakudani?", a: "On a clear day, yes — the ropeway crossing gives you the steaming valley below and Fuji on the horizon. Cloud hides the mountain often, and the odds are best in the cold, dry months and in the morning." },
          { q: "Is Owakudani safe to visit?", a: "It is monitored continuously and closed when gas levels rise. Visitors with asthma, heart or respiratory conditions are advised against the valley floor even when it is open." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Owakudani open?", acceptedAnswer: { "@type": "Answer", text: "It depends on the day. Owakudani is an active volcanic area and the ropeway and walking trails close when hydrogen sulphide readings rise, sometimes at short notice. Check the Hakone Ropeway's official status page before you set out; a replacement bus runs when the ropeway is suspended." } },
            { "@type": "Question", name: "What are the black eggs at Owakudani?", acceptedAnswer: { "@type": "Answer", text: "Kuro-tamago — ordinary eggs boiled in the sulphur springs, where iron in the water reacts with sulphur to coat the shell in black iron sulphide. The egg inside is a normal boiled egg. Tradition says each one adds seven years to your life." } },
            { "@type": "Question", name: "Can you see Mount Fuji from Owakudani?", acceptedAnswer: { "@type": "Answer", text: "On a clear day, yes — the ropeway crossing gives you the steaming valley below and Fuji on the horizon. Cloud hides the mountain often, and the odds are best in the cold, dry months and in the morning." } },
            { "@type": "Question", name: "Is Owakudani safe to visit?", acceptedAnswer: { "@type": "Answer", text: "It is monitored continuously and closed when gas levels rise. Visitors with asthma, heart or respiratory conditions are advised against the valley floor even when it is open." } },
          ],
        },
        heroImage: CARD_2.image,
      };

    case "hakone-yosegi-marquetry-guide":
      return {
        title: "Yosegi Zaiku: Hakone's Marquetry, and the Puzzle Boxes",
        seoTitle: "Hakone Yosegi Marquetry Guide",
        description: "Two hundred years of geometric wood inlay made from natural timber colours — and the trick boxes that need dozens of moves to open.",
        fastFacts: [
          { icon: "hammer", label: "Origin", value: "Developed in the Hakone-Odawara area in the early 1800s" },
          { icon: "palette", label: "The colours", value: "All natural — no dyes; the pattern comes from different tree species" },
          { icon: "puzzle", label: "Puzzle boxes", value: "Himitsu-bako, opened by a set sequence of sliding moves" },
          { icon: "clock", label: "Workshops", value: "Around 2-3 hours to make a small inlaid piece yourself" },
        ],
        sections: [
          {
            title: "The Colours Are Not Paint",
            icon: "palette",
            content: "The first thing to understand about **yosegi zaiku** is that every colour in the pattern is a different **species of wood**. Nothing is stained or dyed.\n\nPale cream is spindle tree, near-black is katsura or walnut, warm brown is camphor, red-brown is Japanese cherry, green comes from a particular aged wood. The craftsman builds the palette out of the forest.\n\nThe method is what makes the geometry possible. Thin sticks of these woods are glued into a bundle so that the cross-section forms a pattern, the bundle is planed into a block, and then paper-thin sheets — *zuku* — are shaved off the end. Every sheet carries the identical pattern, and those sheets are what get applied to boxes, trays and coasters.\n\nIt is closer to how you would make a stick of seaside rock than to how you would make a painting, and once you have seen it done the objects stop looking machine-made.",
            tourCard: CARD_YOSEGI,
          },
          {
            title: "The Puzzle Boxes",
            icon: "puzzle",
            content: "The famous Hakone object is the **himitsu-bako**, the secret or puzzle box. It looks like a plain inlaid box and it has no visible lid. Opening it requires sliding hidden panels in a fixed sequence.\n\nBoxes are graded by the number of moves — commonly 4, 7, 10, 12, 21, and upward into the dozens for collector pieces. A 4-step box is a souvenir a child can solve. A 21-step is a genuinely difficult object.\n\nThey were made here from the late nineteenth century, sold to travellers on the Tokaido road, and they are the reason Hakone marquetry is known outside Japan at all. If you buy one, buy it from a maker's shop in Hakone rather than an airport, and note the step count on the box before you leave the shop. People forget.",
            tourCard: CARD_YOSEGI,
          },
          {
            title: "Making One Yourself",
            icon: "hammer",
            content: "Several workshops around **Hatajuku**, the traditional centre of the craft between Hakone-Yumoto and the pass, run sessions where you assemble a small inlaid piece — a coaster, a small tray, a box lid — from pre-cut yosegi components.\n\nYou are not going to cut and glue a bundle from scratch in an afternoon; that is years of training. What you do is select the woods, lay out the geometry, and finish the piece, which is enough to understand why the material behaves the way it does.\n\nIt takes a couple of hours, you leave with the object, and it is one of the better wet-weather options in a region that gets a lot of rain. For a place whose other attractions are all outdoors and all weather-dependent, having a genuine indoor craft to fall back on is more useful than it sounds.",
            tourCard: CARD_YOSEGI,
          },
          {
            title: "Why Hakone Specifically",
            icon: "map-pin",
            content: "Hakone sits on the old **Tokaido**, the highway between Edo and Kyoto, and had a checkpoint at the pass that every traveller had to clear. That meant a steady flow of people with time to spare and money to spend on something small enough to carry.\n\nIt also sits in mixed mountain forest with an unusually wide range of tree species in a small area — exactly what a craft built on natural wood colour requires. The material and the market were in the same place.\n\nThat combination is why the craft is Hakone's and not somewhere else's, and it is designated a traditional craft of Kanagawa. Buying one here rather than in a Tokyo department store is the difference between a souvenir and a thing with a provenance.",
            tourCard: CARD_2,
          },
        ],
        faqs: [
          { q: "What is yosegi zaiku?", a: "A marquetry technique from the Hakone-Odawara area, developed in the early 1800s, in which geometric patterns are built from different natural wood species — no dyes. Sticks are glued into a patterned bundle and paper-thin sheets are shaved off the end and applied to boxes and trays." },
          { q: "How do Hakone puzzle boxes work?", a: "A himitsu-bako has no visible lid and opens only by sliding hidden panels in a fixed sequence. Boxes are graded by number of moves — 4, 7, 10, 12, 21 and upward. Note the step count when you buy one; people forget it." },
          { q: "Can I make yosegi marquetry myself in Hakone?", a: "Yes. Workshops around Hatajuku run two-to-three hour sessions where you assemble a small inlaid piece from pre-cut components and take it home. It is one of the better rainy-day options in Hakone." },
          { q: "Why is marquetry associated with Hakone?", a: "Hakone sat on the old Tokaido highway with a checkpoint every traveller had to clear, giving a steady market for small portable goods — and its mountain forest supplies an unusually wide range of tree species in one area, which is what a craft based on natural wood colour needs." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is yosegi zaiku?", acceptedAnswer: { "@type": "Answer", text: "A marquetry technique from the Hakone-Odawara area, developed in the early 1800s, in which geometric patterns are built from different natural wood species — no dyes. Sticks are glued into a patterned bundle and paper-thin sheets are shaved off the end and applied to boxes and trays." } },
            { "@type": "Question", name: "How do Hakone puzzle boxes work?", acceptedAnswer: { "@type": "Answer", text: "A himitsu-bako has no visible lid and opens only by sliding hidden panels in a fixed sequence. Boxes are graded by number of moves — 4, 7, 10, 12, 21 and upward. Note the step count when you buy one; people forget it." } },
            { "@type": "Question", name: "Can I make yosegi marquetry myself in Hakone?", acceptedAnswer: { "@type": "Answer", text: "Yes. Workshops around Hatajuku run two-to-three hour sessions where you assemble a small inlaid piece from pre-cut components and take it home. It is one of the better rainy-day options in Hakone." } },
            { "@type": "Question", name: "Why is marquetry associated with Hakone?", acceptedAnswer: { "@type": "Answer", text: "Hakone sat on the old Tokaido highway with a checkpoint every traveller had to clear, giving a steady market for small portable goods — and its mountain forest supplies an unusually wide range of tree species in one area, which is what a craft based on natural wood colour needs." } },
          ],
        },
        heroImage: CARD_YOSEGI.image,
      };
    case "where-to-stay-in-hakone":
      return {
        title: "Where to Stay in Hakone: Which Onsen Area, and Ryokan or Hotel",
        seoTitle: "Where to Stay in Hakone (2026)",
        description: "Hakone is not a town, it is a caldera with seven or more separate onsen villages. Which one to sleep in, and how a ryokan night actually works.",
        fastFacts: [
          { icon: "MapPin", label: "Best all-round base", value: "Hakone-Yumoto or Gora" },
          { icon: "Clock", label: "Ryokan check-in", value: "Usually 15:00, dinner around 18:00" },
          { icon: "Wallet", label: "Ryokan pricing", value: "Per person, with dinner and breakfast" },
          { icon: "AlertTriangle", label: "Tattoos", value: "Many baths refuse; private baths are the fix" },
        ],
        sections: [
          {
            title: "Hakone Is Not One Place",
            icon: "Star",
            content: "The single most common planning mistake is treating Hakone as a town with a centre. It is a volcanic caldera about ninety minutes from Tokyo, and the hot spring settlements inside it are scattered across the crater and its slopes, connected by a mountain railway, a cable car, a ropeway and a boat.\n\nThat matters because a hotel in one village can be an hour from a sight in another, and the transport stops earlier than you expect.\n\nThe practical shortlist:\n\n| Area | What it is | Suits |\n|---|---|---|\n| **Hakone-Yumoto** | The gateway town at the bottom, on the Odakyu line | First visits, one-night stays, no car |\n| **Gora** | Mid-mountain, junction of railway and cable car | The best all-round base |\n| **Sengokuhara** | Open plateau in the north, pampas grass | Quiet, Fuji views, more driving |\n| **Lake Ashi (Moto-Hakone / Togendai)** | The lakeshore, the shrine, the pirate boats | Scenery, but sleepy |\n| **Miyanoshita** | Historic hotels on the old road | Character and old-fashioned comfort |\n\n**If you are staying one night and have no car, stay in Hakone-Yumoto or Gora.** Everything else is a preference.",
          },
          {
            title: "How a Ryokan Night Actually Works",
            icon: "Info",
            content: "Booking a ryokan without knowing the shape of the evening is how people end up disappointed by the best accommodation experience in Japan.\n\n**It is priced per person, not per room**, and the rate almost always includes dinner and breakfast. Comparing it with a hotel room rate is comparing the wrong numbers.\n\n**Check-in is usually 15:00 and dinner is served at a set time**, often around 18:00 and rarely later than 19:00. That is the part that catches people out: a ryokan night is not compatible with a full day of sightseeing that ends at seven. Plan to arrive mid-afternoon, bathe, and be in the building for the evening.\n\n**Dinner is kaiseki** — a long sequence of small seasonal courses, often served in your room or a private dining room. It is the main event, not a meal you fit around other plans.\n\n**You will wear a yukata**, provided, around the building and to dinner. This is normal and expected.\n\n**Bathing comes before dinner** for most guests. You wash thoroughly at the seated stations first; the bath itself is for soaking, not cleaning. The small towel does not go in the water.\n\nOne night in a ryokan is worth it for almost everyone. Two nights in the same one is usually one too many, because the rhythm repeats exactly.",
          },
          {
            title: "The Tattoo Question",
            icon: "AlertTriangle",
            content: "This is the practical issue that most affects where you can stay, and it is worth resolving before booking rather than at a reception desk.\n\n**Many Japanese onsen and ryokan refuse guests with visible tattoos**, because of the historic association with organised crime. Policies vary and are tightening in some places and relaxing in others, but you cannot assume.\n\nThree workable solutions:\n\n**Book a room with a private bath.** Many Hakone ryokan offer rooms with their own open-air bath — a kashikiri or in-room rotenburo. This removes the question entirely and is the reason a lot of visitors pay the premium. It is also better for couples and for anyone uncomfortable bathing communally.\n\n**Book a private bath session.** Cheaper option: many properties rent a private bath by the hour to guests.\n\n**Ask directly before booking.** Some properties are explicitly tattoo-friendly and say so. Email and ask; you will get a straight answer.\n\nCover-up patches work at some properties and not others, and relying on them is a gamble at the door.\n\nIf you would rather do the bathing culture properly with someone alongside you, our [guided sento experience in Tokyo](/japan/tokyo/tokyo-sento-bathhouse-experience-tattoo-friendly) is at a bathhouse that accepts tattoos, with a guide who goes in with you and explains the etiquette.",
          },
          {
            title: "The Transport That Decides Your Day",
            icon: "Train",
            content: "Hakone's sights sit on a loop that most visitors do in one direction: the mountain railway up from Yumoto, the cable car to Sounzan, the ropeway over Owakudani, and the boat across Lake Ashi.\n\nTwo things about that loop change how you should book.\n\n**It closes earlier than a city.** The ropeway and boat finish in the late afternoon, earlier in winter. If your hotel is on the far side of the loop from where you spend the day, check the last departure rather than assuming.\n\n**Owakudani suspends the ropeway when volcanic gas readings rise.** This happens periodically and without much warning. A replacement bus runs, so the day still completes, but the crater crossing is the part people come for. Do not build a single-night trip entirely around it.\n\n**The Hakone Freepass** covers the railway, cable car, ropeway, boat and local buses for two or three days and almost always pays for itself if you are doing the loop. Buy it in Shinjuku before you travel.\n\nOur [Hakone day tours](/japan/hakone/hakone-day-tour-from-tokyo-lake-ashi-owakudani) run the loop with the transport arranged, which is the simplest option if you are coming from Tokyo for the day rather than staying.",
          },
          {
            title: "Or Should You Stay at All?",
            icon: "Calendar",
            content: "An honest question, because a lot of people should not.\n\n**Stay if:** you want a ryokan and an onsen evening, which is the actual reason to come; you want Hakone quiet, which it is before nine and after four; or you are continuing to Kyoto and want to break the journey.\n\n**Do not stay if:** you have a tight Japan itinerary and Hakone is a box to tick. The loop can be done as a long day trip from Tokyo, and our [full-day tours](/japan/hakone/hakone-private-day-trip-lake-ashi-owakudani) handle the transport. You will see the same sights and sleep in a city with better food.\n\n**Consider Kawaguchiko instead** if Fuji views are your priority rather than hot springs. It sits directly under the mountain on the north side and the views are better and more reliable than from inside the Hakone caldera, where Fuji is often hidden behind the crater rim.\n\n**Budget note.** Hakone is expensive by Japanese standards — ryokan rates with meals run well above city hotel prices, and the transport is not cheap either. One night done properly is a better use of money than two nights done cheaply.",
          },
        ],
        faqs: [
          { q: "Where is the best place to stay in Hakone?", a: "**Hakone-Yumoto** for a first visit without a car, or **Gora** for the best all-round position mid-mountain at the railway and cable car junction. Sengokuhara and Lake Ashi are quieter but need more travel." },
          { q: "How does ryokan pricing work?", a: "**Per person, not per room**, and the rate almost always includes kaiseki dinner and breakfast. Comparing it to a hotel room rate is comparing the wrong numbers." },
          { q: "What time is ryokan dinner?", a: "Usually a set time around **18:00, rarely later than 19:00**, with check-in from 15:00. A ryokan evening does not fit around a full day of sightseeing — plan to arrive mid-afternoon." },
          { q: "Can I stay in Hakone with tattoos?", a: "Many onsen and ryokan refuse visible tattoos. The reliable fix is **a room with its own private bath**, or booking a private bath session by the hour. Some properties are explicitly tattoo-friendly — email and ask before booking." },
          { q: "Is Hakone worth staying overnight?", a: "Yes if you want a ryokan and an onsen evening, which is the real reason to come. If Hakone is a box to tick on a tight itinerary, do it as a day trip from Tokyo instead." },
          { q: "Is the Hakone Freepass worth it?", a: "Almost always, if you are doing the loop. It covers the mountain railway, cable car, ropeway, boat and local buses for two or three days — buy it in Shinjuku before you travel." },
          { q: "Should I stay in Hakone or Kawaguchiko for Fuji views?", a: "**Kawaguchiko.** It sits directly under the mountain on the north side. Inside the Hakone caldera Fuji is frequently hidden behind the crater rim." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Where is the best place to stay in Hakone?", acceptedAnswer: { "@type": "Answer", text: "**Hakone-Yumoto** for a first visit without a car, or **Gora** for the best all-round position mid-mountain at the railway and cable car junction. Sengokuhara and Lake Ashi are quieter but need more travel." } },
            { "@type": "Question", name: "How does ryokan pricing work?", acceptedAnswer: { "@type": "Answer", text: "**Per person, not per room**, and the rate almost always includes kaiseki dinner and breakfast. Comparing it to a hotel room rate is comparing the wrong numbers." } },
            { "@type": "Question", name: "What time is ryokan dinner?", acceptedAnswer: { "@type": "Answer", text: "Usually a set time around **18:00, rarely later than 19:00**, with check-in from 15:00. A ryokan evening does not fit around a full day of sightseeing — plan to arrive mid-afternoon." } },
            { "@type": "Question", name: "Can I stay in Hakone with tattoos?", acceptedAnswer: { "@type": "Answer", text: "Many onsen and ryokan refuse visible tattoos. The reliable fix is **a room with its own private bath**, or booking a private bath session by the hour. Some properties are explicitly tattoo-friendly — email and ask before booking." } },
            { "@type": "Question", name: "Is Hakone worth staying overnight?", acceptedAnswer: { "@type": "Answer", text: "Yes if you want a ryokan and an onsen evening, which is the real reason to come. If Hakone is a box to tick on a tight itinerary, do it as a day trip from Tokyo instead." } },
            { "@type": "Question", name: "Is the Hakone Freepass worth it?", acceptedAnswer: { "@type": "Answer", text: "Almost always, if you are doing the loop. It covers the mountain railway, cable car, ropeway, boat and local buses for two or three days — buy it in Shinjuku before you travel." } },
            { "@type": "Question", name: "Should I stay in Hakone or Kawaguchiko for Fuji views?", acceptedAnswer: { "@type": "Answer", text: "**Kawaguchiko.** It sits directly under the mountain on the north side. Inside the Hakone caldera Fuji is frequently hidden behind the crater rim." } },
          ],
        },
        heroImage: CARD_2.image,
      };
    case "hakone-or-kawaguchiko-for-mount-fuji":
      return {
        title: "Hakone or Kawaguchiko: Which One Actually Gets You Mount Fuji",
        seoTitle: "Hakone vs Kawaguchiko for Mount Fuji (2026)",
        description: "They are marketed as interchangeable and they are not. One is a hot spring caldera where Fuji is often hidden; the other sits directly under the mountain.",
        fastFacts: [
          { icon: "Star", label: "For Fuji views", value: "Kawaguchiko, clearly" },
          { icon: "Star", label: "For onsen and a loop", value: "Hakone" },
          { icon: "Train", label: "From Shinjuku", value: "Both roughly 1h30 to 2h" },
          { icon: "AlertTriangle", label: "Visibility", value: "Best November to February, mornings" },
        ],
        sections: [
          {
            title: "The Short Answer",
            icon: "Star",
            content: "**If you want to see Mount Fuji, go to Kawaguchiko. If you want an onsen and a day of scenery, go to Hakone.**\n\nThis is not a close call, and the reason is geographic rather than a matter of taste.\n\n**Kawaguchiko** sits on the north side of Fuji, in the Fuji Five Lakes, with the mountain directly across the water and nothing in between. The classic images — Fuji reflected in the lake, Fuji behind the Chureito Pagoda, Fuji over a thatched village — are all taken here.\n\n**Hakone** is a volcanic caldera about forty kilometres south-east. Fuji is visible from parts of it, notably across Lake Ashi, but **the crater rim frequently gets in the way**, and even on a clear day the mountain is further off and smaller in the frame. What Hakone has instead is hot springs, a genuinely enjoyable transport loop, an open-air museum and a sulphur valley.\n\nThe two are marketed together because they are both day-trip distance from Tokyo, which has led an enormous number of visitors to book Hakone expecting Fuji and come back without a photograph.\n\nA third answer that is often the right one: **do neither as a rushed day trip and take a guided day that covers the north side properly** — our [two-sides day tour](/japan/hakone/mount-fuji-chureito-pagoda-oshino-hakkai-day-tour) covers Chureito Pagoda, Oshino Hakkai and Owakudani in one.",
            tourCard: CARD_TWOSIDES,
          },
          {
            title: "The Visibility Problem",
            icon: "AlertTriangle",
            content: "Whichever you choose, the mountain makes its own weather and is invisible a great deal of the time. Planning around that matters more than the choice of destination.\n\n**Winter is the reliable season.** From roughly November to February the air is dry and clear, and Fuji is visible on the majority of mornings. Summer is the worst — humid, hazy, and frequently cloud-covered all day even when the weather is fine.\n\n**Mornings beat afternoons, consistently.** Cloud builds through the day around the peak. A photograph at eight is far likelier than the same photograph at two.\n\n**No operator can guarantee it**, and the honest ones say so. Our own [shared coach day](/japan/tokyo/mount-fuji-shared-coach-day-tour-oishi-park-oshino-hakkai) states it plainly in the description, and so should anyone else's.\n\nThe practical consequence: if seeing Fuji is genuinely important to you, **build in a second chance**. Two attempts on different mornings beat one long day, and staying overnight at Kawaguchiko gives you a morning attempt that a day trip from Tokyo cannot.",
          },
          {
            title: "What Each One Is Actually Like",
            icon: "MapPin",
            content: "**Kawaguchiko** is a lake town with the mountain at the end of it. The things to do are mostly about looking: the Chureito Pagoda's five-storey silhouette with Fuji behind it, reached by 398 steps; Oishi Park on the north shore with seasonal flowerbeds in the foreground; Oshino Hakkai's spring-fed ponds, filled by snowmelt filtered through volcanic rock; and the Aokigahara lava forest, which is a geological walk rather than the thing the internet made it. There is a ropeway, a music box museum and a good deal of nothing else. That is fine — you came for a mountain.\n\n**Hakone** is a caldera with an itinerary. The standard loop uses four modes of transport in sequence — the Tozan mountain railway with its switchbacks, a cable car, a ropeway over the Owakudani sulphur valley, and a boat across Lake Ashi — and the loop itself is the attraction as much as any single stop. Add the Open-Air Museum, the Hakone Shrine's torii standing in the lake, and a hot spring town at the bottom.\n\n**The tell:** Kawaguchiko's activities point outward at one thing. Hakone's point inward at the caldera. Which you prefer says more about your trip than about the places.",
          },
          {
            title: "Getting There, and Doing Both",
            icon: "Train",
            content: "**To Kawaguchiko:** direct bus from Shinjuku in about two hours, or the Fuji Excursion train from Shinjuku in around two hours. The bus is cheaper, more frequent and drops you in the middle of town.\n\n**To Hakone:** Odakyu Romancecar from Shinjuku to Hakone-Yumoto in about ninety minutes. The [Hakone Freepass](/japan/hakone/getting-around-hakone) covers the loop and almost always pays for itself.\n\n**Doing both** is entirely possible and is a good two-day plan: a night at Kawaguchiko for the morning view, then across to Hakone for the loop and an onsen. There is a direct bus between them taking about an hour and a half, and we run a [private guided transfer](/japan/hakone/kawaguchiko-to-hakone-private-guided-transfer) that stops at the shrine and the springs on the way rather than driving straight through.\n\n**If you only have one day from Tokyo**, take a guided day rather than assembling it yourself. The transport between the Fuji viewpoints is the weak link — infrequent buses, long waits — and it is where independent day trips lose their afternoon. Our [shared coach day](/japan/tokyo/mount-fuji-shared-coach-day-tour-oishi-park-oshino-hakkai) covers four north-side stops for about sixty dollars, which is less than the transport alone would cost you.",
          },
          {
            title: "So Which One",
            icon: "Calendar",
            content: "**Go to Kawaguchiko if:** a photograph of Mount Fuji is the point; you are visiting between November and February; you can stay a night and get a morning; or you want the Chureito Pagoda shot specifically.\n\n**Go to Hakone if:** you want a ryokan and an onsen evening; you like the idea of a day built around a transport loop; you are travelling with someone who does not care about the mountain; or you are between Tokyo and Kyoto and want a stop that is not another city.\n\n**Go to neither if:** you have four days in Japan and have not seen Kyoto. Fuji is the most photographed mountain on earth and it will still be there next trip.\n\n**And be realistic about climbing it.** The official season is short — roughly July to early September — the huts book out months ahead, and the mountain above the fifth station is a serious high-altitude day, not a hike with a view. Outside the season it is genuinely dangerous and the prefectures actively discourage it. If you want the summit, our [two-day guided climbs](/japan/hakone/climbing-mount-fuji-guide) explain what is actually involved.\n\nFor most visitors the correct answer is: look at it from Kawaguchiko, bathe in Hakone, and leave the climb alone.",
          },
        ],
        faqs: [
          { q: "Is Hakone or Kawaguchiko better for Mount Fuji views?", a: "**Kawaguchiko, clearly.** It sits directly north of the mountain across a lake. Hakone is a caldera forty kilometres away where the crater rim frequently blocks the view and Fuji is smaller in the frame even on a clear day." },
          { q: "Can you see Mount Fuji from Hakone?", a: "Sometimes — notably across Lake Ashi — but it is unreliable and distant. A great many visitors book Hakone expecting Fuji and return without a photograph." },
          { q: "When is Fuji most likely to be visible?", a: "**November to February, in the morning.** The winter air is dry and clear; summer is hazy and often cloud-covered all day. Cloud builds around the peak as the day goes on." },
          { q: "Can I do both in one trip?", a: "Yes, and it makes a good two-day plan — a night at Kawaguchiko for the morning view, then Hakone for the loop and an onsen. A direct bus takes about ninety minutes, or take a guided transfer that stops on the way." },
          { q: "Is a one-day trip from Tokyo worth it?", a: "Yes, if you take a guided day. The weak link is transport between the Fuji viewpoints — infrequent buses and long waits — which is where independent day trips lose the afternoon." },
          { q: "Should I climb Mount Fuji instead?", a: "Only with real intent. The season is roughly **July to early September**, huts book out months ahead, and above the fifth station it is a serious altitude day rather than a scenic hike. Outside the season the prefectures actively discourage it." },
          { q: "Which is better for an onsen?", a: "**Hakone**, without question — it is a hot spring region with dozens of ryokan across several villages. Kawaguchiko has onsen but they are not the reason to go there." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is Hakone or Kawaguchiko better for Mount Fuji views?", acceptedAnswer: { "@type": "Answer", text: "**Kawaguchiko, clearly.** It sits directly north of the mountain across a lake. Hakone is a caldera forty kilometres away where the crater rim frequently blocks the view and Fuji is smaller in the frame even on a clear day." } },
            { "@type": "Question", name: "Can you see Mount Fuji from Hakone?", acceptedAnswer: { "@type": "Answer", text: "Sometimes — notably across Lake Ashi — but it is unreliable and distant. A great many visitors book Hakone expecting Fuji and return without a photograph." } },
            { "@type": "Question", name: "When is Fuji most likely to be visible?", acceptedAnswer: { "@type": "Answer", text: "**November to February, in the morning.** The winter air is dry and clear; summer is hazy and often cloud-covered all day. Cloud builds around the peak as the day goes on." } },
            { "@type": "Question", name: "Can I do both in one trip?", acceptedAnswer: { "@type": "Answer", text: "Yes, and it makes a good two-day plan — a night at Kawaguchiko for the morning view, then Hakone for the loop and an onsen. A direct bus takes about ninety minutes, or take a guided transfer that stops on the way." } },
            { "@type": "Question", name: "Is a one-day trip from Tokyo worth it?", acceptedAnswer: { "@type": "Answer", text: "Yes, if you take a guided day. The weak link is transport between the Fuji viewpoints — infrequent buses and long waits — which is where independent day trips lose the afternoon." } },
            { "@type": "Question", name: "Should I climb Mount Fuji instead?", acceptedAnswer: { "@type": "Answer", text: "Only with real intent. The season is roughly **July to early September**, huts book out months ahead, and above the fifth station it is a serious altitude day rather than a scenic hike. Outside the season the prefectures actively discourage it." } },
            { "@type": "Question", name: "Which is better for an onsen?", acceptedAnswer: { "@type": "Answer", text: "**Hakone**, without question — it is a hot spring region with dozens of ryokan across several villages. Kawaguchiko has onsen but they are not the reason to go there." } },
          ],
        },
        heroImage: CARD_TWOSIDES.image,
      };
    case "best-time-to-visit-mount-fuji":
      return {
        title: "Best Time to See Mount Fuji: Visibility by Month, the Snow Cap Calendar, Climbing Season, and the Days It Hides",
        seoTitle: "Best Time to Visit Mount Fuji (2026 Guide)",
        description: "Fuji is visible from the lakes on roughly half of days across a year and far fewer in summer. The month-by-month odds, when the snow cap is on, the July to September climbing window, cherry and autumn dates, and the hour of day that matters more than the month.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mt-yoshino-cherry-blossoms-and-nara-deer-day-trip/img0/1600.webp",
        fastFacts: [
          { icon: "sun", label: "Clearest months", value: "December to February, then October and November" },
          { icon: "cloud", label: "Worst", value: "June to August, cloud most afternoons" },
          { icon: "mountain", label: "Snow cap", value: "Roughly October to May" },
          { icon: "calendar", label: "Climbing season", value: "Early July to about 10 September" },
          { icon: "clock", label: "Best hour", value: "Dawn to 9:00, any month" },
          { icon: "flower", label: "Colour", value: "Cherry mid-April at Kawaguchiko; maples early November" },
        ],
        sections: [

          {
            title: "The visibility problem",
            icon: "cloud",
            content: "Mount Fuji makes its own weather. Warm moist air rising off the plain condenses on the cone from late morning, so the mountain that was sharp at 7:00 is a grey wall by noon, and in the humid months it may not appear at all. Counts from Fujiyoshida's daily observations put full visibility at roughly 80 percent of December and January days, around half in spring and autumn, and under a third from June to August. Any tour that promises the view is guessing; the honest ones schedule the viewpoints first thing and the indoor stops after.",
            tourCard: {
              slug: "mt-yoshino-cherry-blossoms-and-nara-deer-day-trip",
              title: "Mt. Yoshino Cherry Blossoms and Nara Deer Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 141.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-yoshino-cherry-blossoms-and-nara-deer-day-trip/img0/1600.webp",
            },
          },
          {
            title: "Month by month",
            icon: "calendar",
            content: "December to February: the clearest skies of the year, a full snow cap, cold (minus 5 at the lakes at dawn) and quiet; the best time to see the mountain if seeing it is the point. March and April: still good in the mornings, cherry blossom at Kawaguchiko and the Chureito pagoda in mid-April. May: fresh green, the cap shrinking, decent odds. June: the rainy season, the worst month. July and August: climbing season, the summit bare, humid haze on the plain, visibility poor from below; go up rather than look up. September: typhoons and the end of climbing, improving late in the month. October and November: crisp, the first snow returns around mid-October, maples in early November, and odds back above half.",
            tourCard: {
              slug: "japanese-alps-kamikochi-and-mount-fuji-tour-5-days",
              title: "Japanese Alps, Kamikochi and Mount Fuji Tour: 5 Days",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 1667.00",
              duration: "5 days",
              image: "https://images.asiabylocals.com/asiabylocals/tours/japanese-alps-kamikochi-and-mount-fuji-tour-5-days/img0/1600.webp",
            },
          },
          {
            title: "Snow cap and climbing",
            icon: "mountain",
            content: "The first snow on the summit is usually recorded in late September or October and the cap holds until May or early June; the classic white-topped photo is a winter to spring image. Climbing is the reverse: trails open in early July and close around 10 September, when the mountain huts shut and the upper trails are patrolled. Outside those dates the summit is an alpine climb with ice and no huts and the authorities discourage it. The [climbing guide](/japan/mount-fuji/climbing-mount-fuji-guide) covers the routes and the reservation and fee rules introduced from 2024.",
            tourCard: {
              slug: "mt-fuji-and-momiji-season-kamakura-big-buddha-and-lake-ashi-mount-fuji",
              title: "Mt. Fuji and Momiji Season: Kamakura, Big Buddha and Lake Ashi (Mount Fuji)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 207.00",
              duration: "11 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-and-momiji-season-kamakura-big-buddha-and-lake-ashi-mount-fuji/img0/1600.webp",
            },
          },
          {
            title: "Time of day",
            icon: "clock",
            content: "Whatever the month, the mountain is clearest at dawn and generally gone by 11:00 in the warm half of the year. Tours from Tokyo that arrive at Kawaguchiko at 11:00 are structurally late; the ones that leave at 6:30 or stay overnight at the lakes are the ones that see it. Sunset can clear the cloud again on dry days, and the red Fuji at dusk from the north shore of Kawaguchiko is the second-best hour. The [viewpoints guide](/japan/mount-fuji/mount-fuji-viewpoints) lists where to stand at each.",
            tourCard: {
              slug: "must-visit-mt-fuji-air-land-and-sea-day-tour",
              title: "Must-Visit Mt. Fuji Air, Land and Sea Day Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 132.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/must-visit-mt-fuji-air-land-and-sea-day-tour/img0/1600.webp",
            },
          },
          {
            title: "Crowds and holidays",
            icon: "users",
            content: "Cherry week in mid-April and the first week of May (Golden Week) fill the Chureito pagoda steps and the Kawaguchiko shore; the November maple corridor at the lake's north shore is busy for its two weekends. Winter is empty and clear. Weekends bring Tokyo day-trippers year-round; a weekday morning in February is as good as Fuji gets. The [Hakone or Kawaguchiko](/japan/hakone/hakone-or-kawaguchiko-for-mount-fuji) page settles which base to use.",
            tourCard: {
              slug: "mt-fuji-6-must-see-spots-oshino-and-lake-kawaguchi-from-tokyo-mount-fuji",
              title: "Mt Fuji 6 Must-See Spots: Oshino and Lake Kawaguchi From Tokyo (Mount Fuji)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 73.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-6-must-see-spots-oshino-and-lake-kawaguchi-from-tokyo-mount-fuji/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What is the best month to see Mount Fuji?", a: "December to February for clear skies and a full snow cap, then October and November. June to August has the worst visibility from below." },
          { q: "Can you see Mount Fuji in summer?", a: "Sometimes at dawn, rarely by midday. Summer is for climbing it, not viewing it." },
          { q: "When does Mount Fuji have snow?", a: "Roughly October to May. The summit is bare during the July to September climbing season." },
          { q: "What time of day is Mount Fuji clearest?", a: "Dawn to about 9:00 in every month; cloud builds from late morning. Sunset sometimes clears again on dry days." },
        ],
      };

    case "oshino-hakkai-guide":
      return {
        title: "Oshino Hakkai: The Eight Spring Ponds of Mount Fuji, What They Are, When to Go, and How to Avoid the Coach Hour",
        seoTitle: "Oshino Hakkai Guide 2026",
        description: "Oshino Hakkai is a village of eight ponds fed by Fuji's snowmelt, filtered through lava for decades, and it is on almost every Fuji day tour. What the ponds are, which are worth finding beyond the two by the car park, the thatched village, the food stalls, and the timing that makes it quiet.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-5th-station-hot-spring-and-oshino-hakkai-day-tour-mount-fuji/img0/1600.webp",
        fastFacts: [
          { icon: "droplet", label: "The ponds", value: "Eight, fed by snowmelt filtered 20 to 80 years through lava" },
          { icon: "ticket", label: "Entry", value: "Free; one pond inside a small paid museum garden" },
          { icon: "clock", label: "Time needed", value: "45 to 90 minutes" },
          { icon: "map", label: "Location", value: "Oshino village, 20 minutes from Kawaguchiko" },
          { icon: "users", label: "Quiet", value: "Before 9:30 or after 15:30" },
          { icon: "landmark", label: "Status", value: "Part of the Fuji World Heritage listing, 2013" },
        ],
        sections: [

          {
            title: "What Oshino Hakkai is",
            icon: "droplet",
            content: "Oshino was a lake until Fuji's lava flows and centuries of silt drained it, and the eight ponds are what remains: springs where snowmelt from the mountain, having sunk through the porous lava and travelled underground for decades, comes back to the surface at a constant 13 degrees, so clear that the carp in the deepest pond look suspended in air. The ponds were a stop on the old pilgrimage route to the summit, where climbers purified themselves, which is why they were included in the 2013 World Heritage listing of Fuji as a sacred mountain. On a clear morning the cone stands directly above the thatched roofs.",
            tourCard: {
              slug: "mt-fuji-5th-station-hot-spring-and-oshino-hakkai-day-tour-mount-fuji",
              title: "Mt. Fuji 5th Station, Hot Spring, and Oshino Hakkai Day Tour (Mount Fuji)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 82.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-5th-station-hot-spring-and-oshino-hakkai-day-tour-mount-fuji/img0/1600.webp",
            },
          },
          {
            title: "Which ponds",
            icon: "map",
            content: "Wakuike, the deepest and clearest, sits at the centre of the village beside the shops and is the one the coaches see; Nakaike beside it is a man-made pond inside a souvenir complex and not one of the eight, though most visitors photograph it as if it were. The other seven are spread across the village within a ten-minute walk: Sokonashi-ike and Okama-ike are tiny and quiet, Choshi-ike and Shobu-ike sit among the fields, and Deguchi-ike, the largest, is a five-minute walk apart from everything and usually empty. A map at the car park marks all eight; walk to at least three.",
            tourCard: {
              slug: "hakone-and-mt-fuji-day-trip-ropeway-owakudani-oshino-hakkai-mount-fuji",
              title: "Hakone and Mt. Fuji Day Trip: Ropeway, Owakudani, Oshino Hakkai (Mount Fuji)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 82.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hakone-and-mt-fuji-day-trip-ropeway-owakudani-oshino-hakkai-mount-fuji/img0/1600.webp",
            },
          },
          {
            title: "The village and the food",
            icon: "utensils",
            content: "The thatched houses around Wakuike hold stalls selling grilled dango, roasted sweet potato, freshly made tofu and soba boiled in the spring water, and the water itself, which people fill bottles from at the well by the pond. The Hannoki Bayashi folk museum, a small paid garden with an old farmhouse, contains one of the ponds and the best view of Fuji over the roofs. Lunch here is fine if simple; the tours that promise a full lunch usually mean a nearby restaurant.",
            tourCard: {
              slug: "mt-fuji-oshino-hakkai-chureito-pagoda-lake-kawaguchi",
              title: "Mt Fuji, Oshino Hakkai, Chureito Pagoda, Lake Kawaguchi",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-oshino-hakkai-chureito-pagoda-lake-kawaguchi/img0/1600.webp",
            },
          },
          {
            title: "Timing",
            icon: "clock",
            content: "Coach tours from Tokyo arrive between 10:30 and 14:00, and in those hours Wakuike's rail is three deep. Before 9:30 and after 15:30 the village is a village. Fuji is clearest at dawn, so the ideal is to sleep at Kawaguchiko, be at Oshino by 8:00, and move on to the pagoda or the lake by 10:00. Winter mornings are the emptiest and the sharpest; the [best time to visit](/japan/mount-fuji/best-time-to-visit-mount-fuji) page has the visibility odds.",
            tourCard: {
              slug: "mt-fuji-top-5-spots-day-tour-arakurayama-park-oshino-hakkai-mount-fuji",
              title: "Mt Fuji Top 5 Spots Day Tour: Arakurayama Park, Oshino Hakkai (Mount Fuji)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 111.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-top-5-spots-day-tour-arakurayama-park-oshino-hakkai-mount-fuji/img0/1600.webp",
            },
          },
          {
            title: "Getting there and combining",
            icon: "train",
            content: "From Kawaguchiko station the Fujikko-go bus reaches Oshino Hakkai in about 25 minutes; from Fujisan station (Fujiyoshida) the Oshino line is quicker; both are covered by the two-day bus passes. By car it is 20 minutes from either lake town and parking is a few hundred yen. Day tours from Tokyo pair it with Kawaguchiko's north shore, the [Chureito pagoda](/japan/mount-fuji/chureito-pagoda-guide) and often the Fuji Subaru line 5th station; a private car lets you put Oshino first, when it is empty and the mountain is out.",
            tourCard: {
              slug: "mt-fuji-tenjoyama-ropeway-oishi-park-oshino-hakkai",
              title: "Mt Fuji, Tenjoyama Ropeway, Oishi Park, Oshino Hakkai",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-tenjoyama-ropeway-oishi-park-oshino-hakkai/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "How many ponds are there at Oshino Hakkai?", a: "Eight, though the popular Nakaike beside the shops is a man-made pond and not one of them. Deguchi-ike, the largest, is a five-minute walk away and usually quiet." },
          { q: "Is Oshino Hakkai free?", a: "Yes. Only the small Hannoki Bayashi museum garden, which contains one pond and the best rooftop view of Fuji, charges a fee." },
          { q: "How long do you need at Oshino Hakkai?", a: "Forty-five minutes for the central ponds and stalls, ninety to walk to all eight." },
          { q: "When is Oshino Hakkai quiet?", a: "Before 9:30 and after 15:30. Coaches from Tokyo fill it from late morning to early afternoon." },
        ],
      };

    case "fuji-five-lakes-guide":
      return {
        title: "The Fuji Five Lakes: Kawaguchiko, Yamanakako, Saiko, Shojiko and Motosuko, and Which One You Should Actually Go To",
        seoTitle: "Fuji Five Lakes Guide 2026",
        description: "The five lakes on Fuji's north side are very different. Kawaguchiko has the town and the transport, Yamanakako the size and the swan boats, Saiko the caves and the reconstructed village, Shojiko the classic painting view, Motosuko the 1,000-yen note. How to choose, get between them, and what a lakes tour covers.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-6-stop-scenic-day-tour-kawaguchiko-and-lake-yamanaka-mount-fuji/img0/1600.webp",
        fastFacts: [
          { icon: "map", label: "Access hub", value: "Kawaguchiko station, 2 hours from Shinjuku" },
          { icon: "droplet", label: "Largest", value: "Yamanakako, 6.5 sq km" },
          { icon: "mountain", label: "Highest and deepest", value: "Motosuko, 900 m, 122 m deep" },
          { icon: "ticket", label: "Lake bus pass", value: "2-day passes cover Kawaguchiko, Saiko and Yamanakako lines" },
          { icon: "clock", label: "Lakes loop", value: "5 to 6 hours by car; a full day by bus" },
          { icon: "calendar", label: "Shibazakura", value: "Late April to May at Motosuko" },
        ],
        sections: [

          {
            title: "Five lakes, five characters",
            icon: "map",
            content: "All five lakes were formed by lava flows damming rivers on Fuji's northern flank, and they run in an arc from east to west. Yamanakako, the largest and highest of the four eastern lakes, is a resort lake of cycle paths, swan boats and campsites. Kawaguchiko is the one with a town, a station, the ropeway, the museums and most of the hotels, which makes it the base whether you like it or not. Saiko is quiet, wooded and ringed with lava caves. Shojiko is the smallest and gives the view Japanese painters used, with the cone rising over a lower ridge. Motosuko, deepest and clearest, is the view on the back of the 1,000-yen note, from its north-west shore.",
            tourCard: {
              slug: "mt-fuji-6-stop-scenic-day-tour-kawaguchiko-and-lake-yamanaka-mount-fuji",
              title: "Mt. Fuji 6-Stop Scenic Day Tour: Kawaguchiko and Lake Yamanaka (Mount Fuji)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-6-stop-scenic-day-tour-kawaguchiko-and-lake-yamanaka-mount-fuji/img0/1600.webp",
            },
          },
          {
            title: "Kawaguchiko",
            icon: "landmark",
            content: "Base here. The north shore promenade at Oishi park has lavender in late June and July and the classic reflection on still mornings; the Kachi Kachi ropeway climbs Mount Tenjo for the view over lake and cone; the maple corridor on the north shore is lit in November. The [Kawaguchiko guide](/japan/mount-fuji/kawaguchiko-guide) covers the town in detail, and the [Chureito pagoda](/japan/mount-fuji/chureito-pagoda-guide) is ten minutes away in Fujiyoshida. Everything else on this page is a trip out from here.",
            tourCard: {
              slug: "mt-fuji-oshino-hakkai-chureito-pagoda-lake-kawaguchi",
              title: "Mt Fuji, Oshino Hakkai, Chureito Pagoda, Lake Kawaguchi",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-oshino-hakkai-chureito-pagoda-lake-kawaguchi/img0/1600.webp",
            },
          },
          {
            title: "Yamanakako and Saiko",
            icon: "sun",
            content: "Yamanakako, twenty minutes east, is the lake for a half day outdoors: a flat 14 km cycle loop with the mountain on one side, a cluster of hot-spring bathhouses (Benifuji no Yu has open-air tubs facing Fuji), and the Hana no Miyako flower park. Saiko, fifteen minutes west of Kawaguchiko, has the Iyashi no Sato open-air museum, a reconstructed thatched village on the site of one destroyed by a 1966 landslide, with craft workshops and Fuji above; and the Narusawa ice cave and Fugaku wind cave, lava tubes with year-round ice, on the road to Motosuko.",
            tourCard: {
              slug: "mt-fuji-signature-6-scenic-spots-tour-and-lake-yamanaka",
              title: "Mt Fuji Signature 6 Scenic Spots Tour and Lake Yamanaka",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 90.50",
              duration: "11.5 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-signature-6-scenic-spots-tour-and-lake-yamanaka/img0/1600.webp",
            },
          },
          {
            title: "Shojiko and Motosuko",
            icon: "mountain",
            content: "Shojiko is a ten-minute detour from the Saiko road and there is nothing there but a shore, a couple of inns and the view called Kodaki Fuji, the mountain appearing to carry a smaller peak on its flank; it is the quietest spot on the whole circuit. Motosuko is the far west end, forty minutes from Kawaguchiko, and its north-west shore is where the banknote photograph was taken; in late April and May the Fuji Shibazakura festival covers the fields at its foot with pink moss phlox and draws the biggest crowds of the year. Neither lake is served well by bus; they are the case for a car or a private tour.",
            tourCard: {
              slug: "mt-fuji-and-arakura-park-and-lake-kawaguchi-and-oishi-park",
              title: "Mt Fuji and Arakura Park and Lake Kawaguchi and Oishi Park",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 62.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-and-arakura-park-and-lake-kawaguchi-and-oishi-park/img0/1600.webp",
            },
          },
          {
            title: "Getting around and tours",
            icon: "train",
            content: "Highway buses and the Fuji Excursion train reach Kawaguchiko from Shinjuku in about two hours. The lakes are then buses: the Kawaguchiko and Saiko sightseeing lines and the Fujikko-go to Yamanakako and Oshino, on two-day passes; Shojiko and Motosuko have a few services a day on the blue line. A hire car from Kawaguchiko station is the practical way to do all five in a day. Guided Five Lakes tours from Tokyo run 10 to 12 hours in a private car, USD 350 to 600 per group, and the good ones order the day by light: the west lakes early, Oshino and the pagoda mid-morning, Kawaguchiko last. The [Hakone or Kawaguchiko](/japan/hakone/hakone-or-kawaguchiko-for-mount-fuji) page decides the base.",
            tourCard: {
              slug: "mt-fuji-arakurayama-lake-kawaguchi-oshino-hakkai",
              title: "Mt Fuji, Arakurayama, Lake Kawaguchi, Oshino Hakkai",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-arakurayama-lake-kawaguchi-oshino-hakkai/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "Which of the Fuji Five Lakes is best?", a: "Kawaguchiko as a base for transport, hotels and the ropeway; Motosuko for the classic banknote view; Yamanakako for cycling and lakeside onsen; Saiko for caves and the thatched village." },
          { q: "Can you visit all five lakes in one day?", a: "By car or private tour, yes, in five to six hours of driving with stops. By bus, Shojiko and Motosuko are hard to fit; do three." },
          { q: "Which lake is on the 1,000-yen note?", a: "Motosuko, photographed from its north-west shore." },
          { q: "How do I get to the Fuji Five Lakes from Tokyo?", a: "Highway bus or the Fuji Excursion train from Shinjuku to Kawaguchiko in about two hours, then local buses or a hire car." },
        ],
      };

    case "mount-fuji-day-tour-routes":
      return {
        title: "How Mount Fuji Day Tours Are Routed: 5th Station, Kawaguchiko, Oshino Hakkai, Hakone, and What Each Combination Actually Delivers",
        seoTitle: "Mount Fuji Day Tour Routes Explained 2026",
        description: "Every Fuji day tour from Tokyo is a combination of the same six stops. What each stop is, how coach tours differ from private cars, why the order matters for seeing the mountain, the seasonal road closures, and how to pick the itinerary that matches what you want.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-oshino-hakkai-chureito-pagoda-lake-kawaguchi/img0/1600.webp",
        fastFacts: [
          { icon: "clock", label: "Length", value: "10 to 12 hours from Tokyo" },
          { icon: "map", label: "The stops", value: "5th station, Kawaguchiko, Oshino Hakkai, Chureito pagoda, Hakone, Gotemba outlets" },
          { icon: "ticket", label: "Coach", value: "USD 80 to 150 per person" },
          { icon: "ticket", label: "Private car", value: "USD 400 to 700 per group of up to 6" },
          { icon: "mountain", label: "5th station", value: "2,305 m; road closed in winter and to private cars in climbing season" },
          { icon: "sun", label: "Rule", value: "Viewpoints first, indoor stops after 11:00" },
        ],
        sections: [

          {
            title: "The six stops",
            icon: "map",
            content: "Fuji Subaru line 5th station: the highest point reachable by road on the north face, at 2,305 metres, above the treeline with the summit close and the lakes below, and a shop-and-shrine complex that is busier than you expect. Kawaguchiko: the lake town, with the north shore view, the ropeway and the museums. Oshino Hakkai: the eight spring ponds in a thatched village. The Chureito pagoda at Arakurayama Sengen shrine: 398 steps to the pagoda-and-Fuji frame. Hakone: the volcanic valley to the south-east, with Owakudani, the lake cruise and the ropeway. Gotemba premium outlets: a shopping stop with Fuji in the car park, the padding in cheap coach itineraries. Almost every tour is three or four of these.",
            tourCard: {
              slug: "mt-fuji-oshino-hakkai-chureito-pagoda-lake-kawaguchi",
              title: "Mt Fuji, Oshino Hakkai, Chureito Pagoda, Lake Kawaguchi",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-oshino-hakkai-chureito-pagoda-lake-kawaguchi/img0/1600.webp",
            },
          },
          {
            title: "Coach or private",
            icon: "users",
            content: "Coach tours, USD 80 to 150, run a fixed loop: typically 5th station, Kawaguchiko or Oshino, and either Hakone with a cruise or the outlets, with 45 minutes at each stop and a late-morning arrival at the mountain. They are efficient and cheap and they see Fuji at the hour it is most likely to be clouded. Private cars, USD 400 to 700 for up to six, leave Tokyo at 6:30 or 7:00, put the viewpoints first, skip the outlets, and stay flexible: if the mountain is out, they go to the lake; if it is not, they go to the caves or a soba lunch and try again at dusk. For two people the coach is the value; for four or more, the car costs the same per head and delivers a different day.",
            tourCard: {
              slug: "hakone-gotemba-oshino-hakkai-and-lake-yamanaka-tour",
              title: "Hakone, Gotemba, Oshino Hakkai and Lake Yamanaka Tour",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 97.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hakone-gotemba-oshino-hakkai-and-lake-yamanaka-tour/img0/1600.webp",
            },
          },
          {
            title: "Order and light",
            icon: "sun",
            content: "Fuji is clearest at dawn and clouds from late morning, so the order matters more than the stop list. The right day runs: pagoda or Oshino at 9:00, Kawaguchiko north shore by 10:30, then the 5th station (which is inside the cloud as often as below it, and where the shops and shrine work in any weather), lunch, and Hakone or a lakeside onsen in the afternoon. The [best time to visit](/japan/mount-fuji/best-time-to-visit-mount-fuji) page gives the odds by month; in winter the order can relax because the sky holds.",
            tourCard: {
              slug: "mt-fuji-arakurayama-lake-kawaguchi-oshino-hakkai",
              title: "Mt Fuji, Arakurayama, Lake Kawaguchi, Oshino Hakkai",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.50",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-arakurayama-lake-kawaguchi-oshino-hakkai/img0/1600.webp",
            },
          },
          {
            title: "Road and season rules",
            icon: "mountain",
            content: "The Subaru line to the 5th station closes to all traffic in heavy snow, generally from December or January to March or April, so winter tours substitute the lakes and the pagoda. During the climbing season, roughly mid-July to early September, private cars are banned from the road and the tour vehicle or a shuttle bus is used, which adds an hour; from 2024 the 5th station gate also charges climbers a fee and caps daily numbers. Golden Week and the November maple weekends jam the Chuo expressway; tours leave earlier or run in reverse. Typhoons in September cancel the day outright.",
            tourCard: {
              slug: "mt-fuji-and-momiji-season-kamakura-big-buddha-and-lake-ashi-mount-fuji",
              title: "Mt. Fuji and Momiji Season: Kamakura, Big Buddha and Lake Ashi (Mount Fuji)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 207.00",
              duration: "11 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-and-momiji-season-kamakura-big-buddha-and-lake-ashi-mount-fuji/img0/1600.webp",
            },
          },
          {
            title: "Picking an itinerary",
            icon: "calendar",
            content: "You want the mountain in the frame: pagoda, Oshino, Kawaguchiko, in a private car, early. You want to stand on Fuji: any tour with the 5th station, accepting the cloud risk. You want a second landscape: the Hakone combination, which trades the second lake stop for the ropeway and the pirate-ship cruise, with the mountain visible from the lake on clear days; the [Hakone or Kawaguchiko](/japan/hakone/hakone-or-kawaguchiko-for-mount-fuji) page explains the trade. You are on a budget with one day: the coach, sitting on the left side of the bus heading out, which faces the mountain. The [Tokyo day trip](/japan/tokyo/mount-fuji-day-trip-from-tokyo) page covers the train and bus alternative for doing it alone.",
            tourCard: {
              slug: "hakone-and-mt-fuji-day-trip-ropeway-owakudani-oshino-hakkai-mount-fuji",
              title: "Hakone and Mt. Fuji Day Trip: Ropeway, Owakudani, Oshino Hakkai (Mount Fuji)",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 82.00",
              duration: "10 hours",
              image: "https://images.asiabylocals.com/asiabylocals/tours/hakone-and-mt-fuji-day-trip-ropeway-owakudani-oshino-hakkai-mount-fuji/img0/1600.webp",
            },
          },
        ],
        faqs: [
          { q: "What do Mount Fuji day tours from Tokyo include?", a: "Three or four of six stops: the 5th station, Kawaguchiko, Oshino Hakkai, the Chureito pagoda, Hakone, and the Gotemba outlets, over 10 to 12 hours." },
          { q: "Is a private Mount Fuji tour worth it?", a: "For four or more people, yes: the cost per head matches a coach, and a private car leaves earlier, puts the viewpoints first and adapts to the cloud." },
          { q: "Can you go to the Fuji 5th station in winter?", a: "Usually not. The Subaru line closes in snow, typically December or January to March or April, and tours substitute the lakes." },
          { q: "Which side of the bus should I sit on for Mount Fuji?", a: "The left side heading out from Tokyo on the Chuo expressway faces the mountain." },
        ],
      };

    case "best-tours-in-hakone":
      return {
        title: "Best Tours in Hakone — 2026, Honestly Compared",
        seoTitle: "Best Tours in Hakone 2026: Top-Rated Picks by Category",
        description: "The best Hakone tours for 2026, picked by category — the Hakone Loop, a Fuji Lakes day tour, and a guided transfer to Kawaguchiko — with real prices and an honest note on how we chose them.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271747/asiabylocals/tours/hakone-explorer-guided-day-tour/img0.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The **Hakone Loop with a local guide** — the Tozan Railway, the Owakudani ropeway and a Lake Ashinoko cruise — is the single tour that covers everything the region is known for in one day, without the trial-and-error of linking up the public transit yourself.",
            tourCard: CARD_2,
          },
          {
            title: "Best Combined Day: Hakone & Fuji Lakes",
            content: "A **Hakone Caldera and Fuji Lakes day tour** — Hakone Shrine, the ropeway and a Lake Ashi cruise — is the best single day if you want both Hakone's caldera scenery and a shot at seeing Fuji itself, weather permitting.",
            tourCard: CARD_1,
          },
          {
            title: "Best Transfer: Kawaguchiko to Hakone",
            content: "A **private guided transfer from Kawaguchiko to Hakone** removes the logistics of linking Japan's two main Fuji-viewing bases, with stops built in along the way rather than a straight bus ride.",
            tourCard: CARD_KAWA,
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Hakone tours](/japan/hakone)."
          }
        ],
        faqs: [
          { q: "What is the best tour in Hakone?", a: "The Hakone Loop with a local guide — the Tozan Railway, Owakudani ropeway and a Lake Ashinoko cruise in one day, without piecing the public transit together yourself." },
          { q: "Can I see Mount Fuji from Hakone?", a: "Yes, weather permitting — a combined Hakone and Fuji Lakes day tour covers both the caldera scenery and a shot at seeing Fuji, though cloud cover is common outside the winter months." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour in Hakone?", "acceptedAnswer": { "@type": "Answer", "text": "The Hakone Loop with a local guide, covering the Tozan Railway, ropeway and a lake cruise in one day." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: 'The Hakone Loop' },
          { icon: 'Mountain', label: 'Best Fuji View', value: 'Hakone + Fuji Lakes Day Tour' }
        ]
      };

    case "best-lake-ashi-tour-hakone":
      return {
        title: "Which Is the Best Lake Ashi Tour in Hakone?",
        seoTitle: "Best Lake Ashi Tour Hakone 2026",
        description: "A budget caldera day combining the shrine, ropeway and pirate ship cruise, a bus tour adding Owakudani, an autumn shrine walk, or a private licensed-guide day: an honest comparison of Lake Ashi tours in Hakone.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/hakone-caldera-fuji-lakes-day-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Lake Ashi tour is the Hakone Caldera and Fuji Lakes day tour, since it covers Hakone Shrine, the ropeway and the Lake Ashi pirate ship cruise together at the lowest price among the real options.",
            tourCard: { slug: "hakone-caldera-fuji-lakes-day-tour", title: "Hakone Caldera and Fuji Lakes Day Tour: Hakone Shrine, Ropeway and Lake Ashi Cruise", description: "A day tour covering Hakone Shrine, the ropeway, and a Lake Ashi cruise.", price: "From $64", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/hakone-caldera-fuji-lakes-day-tour/img0/1600.webp" },
          },
          {
            title: "If you want Owakudani added by bus",
            content: "This version runs as a bus tour adding the volcanic Owakudani valley to the Lake Ashi cruise, worth it for travelers who want the sulfur vents and the lake in one organized day without driving themselves.",
            tourCard: { slug: "mt-fuji-hakone-owakudani-and-lake-ashi-bus-tour", title: "Mt. Fuji, Hakone, Owakudani and Lake Ashi Bus Tour", description: "A bus tour covering Mt. Fuji, Hakone, Owakudani, and Lake Ashi.", price: "From $83", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-hakone-owakudani-and-lake-ashi-bus-tour/img0/1600.webp" },
          },
          {
            title: "If autumn colors are the reason you're going",
            content: "This shorter version is timed specifically for autumn foliage season around the lake and Hakone Shrine's torii, worth it for travelers visiting in the right season who want a focused walk rather than a full-day bus loop.",
            tourCard: { slug: "lake-ashi-autumn-colors-and-hakone-shrine-walk", title: "Lake Ashi Autumn Colors and Hakone Shrine Walk", description: "A seasonal walk around Lake Ashi for autumn colors and Hakone Shrine.", price: "From $188", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/lake-ashi-autumn-colors-and-hakone-shrine-walk/img0/1600.webp" },
          },
          {
            title: "If you want a private licensed guide",
            content: "This version is a private day with a government-licensed guide covering Owakudani, the lake and the lakeside torii, worth it for travelers who want a dedicated guide rather than a shared bus tour.",
            tourCard: { slug: "hakone-private-day-tour-licensed-guide", title: "Private Hakone Day with a Government-Licensed Guide", description: "A private Hakone day with a government-licensed guide covering Owakudani, Lake Ashinoko, and the lakeside torii.", price: "From $450", duration: "1 day", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271747/asiabylocals/tours/hakone-explorer-guided-day-tour/img0.webp" },
          },
          { title: "Practical Tips", content: "The lake's famous floating torii gate belongs to Hakone Shrine and sits right at the water's edge, so most cruises time a photo stop there. Mount Fuji is only visible from the lake on clear days, most reliably in winter, so don't plan a tour around guaranteed Fuji views in summer or during rainy season." },
        ],
        faqs: [
          { q: "What is the best Lake Ashi tour in Hakone?", a: "A caldera day tour combining the shrine, ropeway and pirate ship cruise suits most visitors at the lowest price; add Owakudani by bus for more sights, or go private with a licensed guide for a dedicated day." },
          { q: "Can I see Mount Fuji from Lake Ashi?", a: "Only on clear days, most reliably in winter — cloud cover is common the rest of the year, so don't count on guaranteed views." },
          { q: "What is the floating torii gate on Lake Ashi?", a: "It belongs to Hakone Shrine and sits at the water's edge, and most lake cruises build in a photo stop there." },
        ],
      };

    // GEO trust page (2026-10)
    case "should-i-book-hakone-tour-direct-or-through-app":
      return {
        title: "Should You Book a Hakone Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Hakone Tour",
        description: "Direct-with-the-guide vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference in Hakone.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271747/asiabylocals/tours/hakone-explorer-guided-day-tour/img0.webp",
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Hakone guides will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA Hakone Loop day or a Fuji Lakes combo depends on weather for the Fuji view and on the ropeway's operating status at Owakudani. If nobody confirms those details until after you've paid, it doesn't matter whether you found the booking through a guide's own contact or a polished app — you're booking blind either way.",
            tourCard: CARD_2,
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local guide removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the guide who actually leads the loop. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found on a travel forum is also \"direct,\" and has none of the accountability of a platform that vets guides and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or a guide's own contact — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the Hakone Loop or the Kawaguchiko transfer would know — whether the Owakudani ropeway is running, or what the realistic chance of a clear Fuji view is that day. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the guide can't take your date.** If a platform or guide can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the route (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Hakone tour — the [best tours in Hakone](/japan/hakone/best-tours-in-hakone), the Hakone Loop, the Fuji Lakes day tour — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local guide directly and refund in full if they can't take your date. We're not claiming to be the cheapest option in Hakone; several of our tours are also run by the same guides through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: CARD_1,
          },
        ],
        faqs: [
          { q: "Is it better to book a Hakone tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local guide's own contact." },
          { q: "Is it cheaper to book Hakone tours direct with a guide?", a: "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Hakone tour guide is legit before booking?", a: "Message them a specific question — the Owakudani ropeway status, the chance of a clear Fuji view — before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Hakone tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local guide before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Hakone tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Hakone tours direct with a guide?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Hakone tour guide is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the route is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Hakone tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local guide before you book." } },
          ],
        },
      };

    case "best-tours-in-mount-fuji":
      return {
        title: "Best Tours in Mount Fuji — 2026, Honestly Compared",
        seoTitle: "Best Tours in Mount Fuji 2026: Top-Rated Picks by Category",
        description: "The best Mount Fuji tours for 2026, picked by category — a sunrise summit climb, a private Kawaguchiko day tour, and Chureito Pagoda — with real prices and an honest note on how we chose them.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271570/asiabylocals/tours/mount-fuji-sunrise-summit-2day-guided-climb/img0.png",
        sections: [
          {
            title: "The Short Answer",
            content: "For the serious version, the **two-day sunrise summit climb** with Tokyo transfers is the real Mount Fuji experience — not just viewing the mountain, but standing on top of it at dawn.",
            tourCard: CARD_0,
          },
          {
            title: "Best for Most Visitors: Private Kawaguchiko Day Tour",
            content: "If climbing isn't the goal, a **private day tour from Kawaguchiko** covers the lake-town side of Fuji — the classic viewpoints and photo spots — in a single, flexible day with your own guide and vehicle.",
            tourCard: CARD_4,
          },
          {
            title: "Best Photo Spot: Chureito Pagoda",
            content: "**Chureito Pagoda**, with Fuji rising behind it, is the single most reproduced view of the mountain in existence — go at dawn before the crowds build, and build in a second morning if clear visibility is the whole point of the trip.",
            tourCard: CARD_5,
          },
          {
            title: "How We Picked These (and Why There's No Price Table vs. Other Platforms)",
            content: "Every tour above is run by a verified local operator we've vetted directly. We deliberately left out a side-by-side price comparison against other booking platforms: several of these tours are sold on multiple platforms by the same operator, who sets their own rate — a price table there would mostly compare marketing margins, not quality.\n\nWe don't claim to be the cheapest. What we do differently is confirm every booking directly with the operator before it's treated as final, and refund in full if they can't take your date. If you'd rather browse the full catalogue yourself, see [all Mount Fuji tours](/japan/mount-fuji)."
          }
        ],
        faqs: [
          { q: "What is the best tour of Mount Fuji?", a: "For climbing it, the two-day sunrise summit climb with Tokyo transfers. For viewing it without climbing, a private Kawaguchiko day tour covering the classic lake-town viewpoints." },
          { q: "What is the best photo spot for Mount Fuji?", a: "Chureito Pagoda, with Fuji rising behind it — go at dawn before the crowds and before midday cloud typically builds around the peak." },
          { q: "Can I see Mount Fuji reliably?", a: "No — it's hidden by cloud more often than visible, most reliably seen November through February. Build in a second morning if a clear view matters to you." }
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "FAQPage",
              "mainEntity": [
                { "@type": "Question", "name": "What is the best tour of Mount Fuji?", "acceptedAnswer": { "@type": "Answer", "text": "A two-day sunrise summit climb for climbing it, or a private Kawaguchiko day tour for viewing it." } },
                { "@type": "Question", "name": "What is the best photo spot for Mount Fuji?", "acceptedAnswer": { "@type": "Answer", "text": "Chureito Pagoda, with Fuji rising behind it, best at dawn." } }
              ]
            }
          ]
        },
        fastFacts: [
          { icon: 'Star', label: 'Top Pick', value: '2-Day Sunrise Summit Climb' },
          { icon: 'Camera', label: 'Best Photo Spot', value: 'Chureito Pagoda' },
          { icon: 'Cloud', label: 'Best Visibility', value: 'November to February' }
        ]
      };

    // GEO trust page (2026-10)
    case "should-i-book-mount-fuji-tour-direct-or-through-app":
      return {
        title: "Should You Book a Mount Fuji Tour Direct or Through an App?",
        seoTitle: "Direct vs. App: How to Actually Book a Mount Fuji Tour",
        description: "Direct-with-the-guide vs. booking through an app matters less than whether a real person answers your specific question before you pay. Here's how to tell the difference for Mount Fuji.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271570/asiabylocals/tours/mount-fuji-sunrise-summit-2day-guided-climb/img0.png",
        sections: [
          {
            title: "The Real Question Isn't \"Direct or App\"",
            content: "Plenty of Mount Fuji guides will tell you to book direct to skip platform fees, and every big app will tell you their vetting and support make booking through them safer. Both miss what actually matters: **can you get a specific question answered by a real person before you pay?**\n\nA two-day summit climb or a Kawaguchiko day tour depends heavily on season and weather — the climbing season is officially limited, and Fuji is hidden by cloud more often than visible. If nobody confirms the realistic conditions for your dates before you pay, it doesn't matter whether you found the booking through a guide's own contact or a polished app — you're booking blind either way.",
            tourCard: CARD_0,
          },
          {
            title: "What \"Direct\" Actually Protects You From",
            content: "Booking direct with a verified local guide removes one real risk: a long reseller chain where your money and your question both pass through two or three middlemen before reaching the guide who actually leads the climb or tour. That's genuinely worth avoiding.\n\nIt does **not** automatically mean cheaper, and it does not automatically mean safer. A number found on a travel forum is also \"direct,\" and has none of the accountability of a platform that vets guides and keeps a payment record you can point to if something goes wrong.",
          },
          {
            title: "What to Actually Check Before You Book",
            content: "Whichever route you take — a well-known booking platform, a smaller local site, or a guide's own contact page — run the same three checks:\n\n1. **Message a specific question before paying.** Ask something only someone who actually runs the climb or the Kawaguchiko tour would know — whether the climbing season is open for your dates, or the realistic odds of a clear Fuji view that week. A vague or delayed answer is the clearest red flag there is.\n2. **Ask what happens if the guide can't take your date.** If a platform or guide can't give a straight answer on refunds before you've paid, that's not one to trust with your money.\n3. **Check who actually answers.** A reply from a real person who clearly knows the mountain's conditions (not a templated bot message) is the strongest signal that someone will also answer you *after* you've paid, not just before.",
          },
          {
            title: "How This Works With AsiaByLocals",
            content: "On AsiaByLocals, every Mount Fuji tour — the [best tours in Mount Fuji](/japan/mount-fuji/best-tours-in-mount-fuji), the two-day sunrise summit climb, the Kawaguchiko day tour — can be questioned on WhatsApp (+91 84495 38716) or email before you book. We confirm with the local guide directly and refund in full if they can't take your date. We're not claiming to be the cheapest option for Mount Fuji; several of our tours are also run by the same guides through other platforms. What we commit to is answering honestly, before you pay, by a real person — see our [full trust and licensing FAQ](/about-us) for how we're set up.",
            tourCard: CARD_4,
          },
        ],
        faqs: [
          { q: "Is it better to book a Mount Fuji tour direct or through an app?", a: "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay. Check that first, regardless of whether the booking page is a big app or a local guide's own contact." },
          { q: "Is it cheaper to book Mount Fuji tours direct with a guide?", a: "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price. Ask about the price and what's included rather than assuming direct is cheaper." },
          { q: "How do I know if a Mount Fuji tour guide is legit before booking?", a: "Message them a specific question — whether the climbing season is open, the realistic chance of a clear view — before you pay. A fast, specific answer from someone who clearly knows the mountain's conditions is the best signal." },
          { q: "Can I ask AsiaByLocals a question before booking a Mount Fuji tour?", a: "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person, not a bot, who will confirm with the local guide before you book." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is it better to book a Mount Fuji tour direct or through an app?", "acceptedAnswer": { "@type": "Answer", "text": "Neither label guarantees anything by itself. What matters is whether a real person answers a specific question before you pay." } },
            { "@type": "Question", "name": "Is it cheaper to book Mount Fuji tours direct with a guide?", "acceptedAnswer": { "@type": "Answer", "text": "Sometimes, but not always — many local guides sell the same tour through multiple platforms at their own set price." } },
            { "@type": "Question", "name": "How do I know if a Mount Fuji tour guide is legit before booking?", "acceptedAnswer": { "@type": "Answer", "text": "Message them a specific question before you pay. A fast, specific answer from someone who clearly knows the mountain's conditions is the best signal." } },
            { "@type": "Question", "name": "Can I ask AsiaByLocals a question before booking a Mount Fuji tour?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. WhatsApp +91 84495 38716 or email info@asiabylocals.com reaches a real person who will confirm with the local guide before you book." } },
          ],
        },
      };

    // GEO single-topic pages (2026-11-01)
    case "how-much-should-a-private-tour-guide-cost-in-hakone":
      return {
        title: "How Much Should a Private Tour Guide Cost in Hakone?",
        seoTitle: "Hakone Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private guide or car tour of Hakone from Tokyo in 2026, so you know what's fair before you book.",
        heroImage: CARD_1.image,
        sections: [
          {
            title: "The Short Answer",
            content: "A **private Hakone day trip from Tokyo** with a guide and driver (Lake Ashi cruise, Owakudani ropeway) typically runs **$720-920 flat for up to 5-6 people** in a standard car — a genuinely good deal once you're 3+ travellers, since the quoted price doesn't change by head count up to the car's seats. A **customised 6-hour private walking tour** without a vehicle runs cheaper, around **$400 flat**. Multi-day private tours bundling Hakone with Nikko, Kamakura or Fuji run into the thousands for the group, a different, longer commitment.",
            tourCard: { slug: "hakone-private-day-trip-lake-ashi-owakudani", title: "Private Hakone Day Trip from Tokyo: Lake Ashi Cruise, Owakudani Ropeway and the Old Tokaido Road", description: "A real example of flat pricing up to 6 people in one car.", price: "From $752", duration: "Full day", image: CARD_1.image },
          },
          {
            title: "Why Hakone Tours Price Flat So Often",
            content: "Hakone's private day tours are built around one car and one licensed guide for the whole day, so the quoted price is usually for the vehicle's full capacity (often 5-6 seats), not per person — this is why it reads as expensive solo but becomes very competitive once you have 3 or more travellers. A walking-only tour without a car is priced on guide time alone, which is why it's cheaper even though it covers less ground.",
          },
          {
            title: "Red Flags on Price",
            content: "A private Hakone day-trip quote well under $700 for a full day with a car and guide usually means a shared minivan tour mislabelled as private, a shorter route that skips the ropeway or cruise, or an unlicensed driver standing in as the \"guide.\" Confirm the exact stops and whether the guide is licensed before assuming a cheap quote is a bargain.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly how many seats the quoted price covers, and which stops (Lake Ashi cruise, Owakudani, the Old Tokaido Road) are actually included. On AsiaByLocals, every Hakone tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Hakone tours](/japan/hakone) to compare real, current prices directly.",
            tourCard: { slug: "hakone-customized-private-tour-in-1-day-with-licensed-guide-by-local-operator", title: "Hakone Customized Private Tour in 1 Day with Licensed Guide", description: "A real example of flat pricing for a walking-only private tour without a car.", price: "From $400", duration: "6 hours", image: CARD_1.image },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost in Hakone?", a: "A private Hakone day trip from Tokyo with a guide and driver typically runs $720-920 flat for up to 5-6 people in one car. A walking-only private tour runs around $400 flat." },
          { q: "Is a private Hakone car tour cheaper per person for a group?", a: "Yes — most quotes cover the car's full capacity (5-6 seats) at one flat price, so it becomes very competitive once you have 3 or more travellers." },
          { q: "Is a very cheap private Hakone tour quote a red flag?", a: "Often yes — it can mean a shared minivan mislabelled as private, a shortened route skipping the ropeway or cruise, or an unlicensed driver standing in as the guide." },
          { q: "What's usually included in a Hakone private tour price?", a: "Typically the guide and driver's fee and the vehicle. Ropeway, cruise and entrance tickets are sometimes separate — ask for the full breakdown before comparing prices." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost in Hakone?", "acceptedAnswer": { "@type": "Answer", "text": "A private Hakone day trip from Tokyo with a guide and driver typically runs $720-920 flat for up to 5-6 people in one car." } },
            { "@type": "Question", "name": "Is a private Hakone car tour cheaper per person for a group?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — most quotes cover the car's full capacity at one flat price." } },
            { "@type": "Question", "name": "Is a very cheap private Hakone tour quote a red flag?", "acceptedAnswer": { "@type": "Answer", "text": "Often yes — it can mean a shared minivan or a shortened route." } },
            { "@type": "Question", "name": "What's usually included in a Hakone private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the guide and driver's fee and the vehicle; entrance tickets are sometimes separate." } },
          ],
        },
      };

    case "how-much-should-a-private-tour-guide-cost-in-mount-fuji":
      return {
        title: "How Much Should a Private Tour Guide Cost for Mount Fuji?",
        seoTitle: "Mount Fuji Private Guide Prices 2026 — What's Reasonable",
        description: "Real price ranges for a private guide or car tour of Mount Fuji from Tokyo in 2026, so you know what's fair before you book.",
        heroImage: CARD_0.image,
        sections: [
          {
            title: "The Short Answer",
            content: "A **standard private Mount Fuji day tour from Tokyo** (5th Station, a lake viewpoint) runs surprisingly cheap at **$45 flat for 1-4 people** on some operators' basic packages, while a **fuller private tour with an English-speaking driver and guide** for the whole day runs **$330-420 flat for 1-4 people**. A **combined Mount Fuji and Hakone private day** runs **$1,000+ flat for a standard car**. A **multi-day private climb** (the 2-day Prince Route) prices per person from the start, at roughly **$1,700+ for up to 5 climbers**, since mountain-guide certification and safety equipment are genuine per-head costs.",
            tourCard: { slug: "mount-fuji-and-hakone-private-day-tour", title: "From Tokyo: Mount Fuji & Hakone Private Day Tour", description: "A real example of flat pricing for 1-4 people on a fuller private day tour.", price: "From $332", duration: "Full day", image: CARD_0.image },
          },
          {
            title: "Why the Price Range Is So Wide",
            content: "The cheapest Mount Fuji \"private tours\" are often a basic transfer-plus-photo-stop package, not a genuinely narrated guided day — the $45 flat rate reflects that. A fuller private day with an English-speaking guide who explains the mountain, the shrines and the lakes costs considerably more because it's a different, more involved product. A multi-day summit climb is different again: it's priced per climber because mountain-guide certification is the real cost, not a day-tour driver's time.",
          },
          {
            title: "Red Flags on Price",
            content: "A rock-bottom private tour quote is not automatically a scam here — some genuinely are basic transfer packages — but always confirm exactly what's included (which viewpoints, how much time at each, whether a guide narrates or just drives) before assuming a cheap and a fuller tour are the same product.",
          },
          {
            title: "How to Get a Fair Price",
            content: "Ask the operator directly whether you're booking a transfer-with-photo-stops or a fully narrated guided day, and what viewpoints are included. On AsiaByLocals, every Mount Fuji tour's price breakdown can be questioned on WhatsApp (+91 84495 38716) or email before you book, and a real person will explain honestly what drives the cost. See our [full trust FAQ](/about-us) for how that works, or browse [all Mount Fuji tours](/japan/mount-fuji) to compare real, current prices directly.",
            tourCard: { slug: "mount-fuji-private-tour-with-guide-and-pickup", title: "From Tokyo: Mount Fuji Private Tour with Guide & Pickup", description: "A real example of the cheaper, basic-package style of private Mount Fuji tour.", price: "From $45", duration: "Full day", image: CARD_0.image },
          },
        ],
        faqs: [
          { q: "How much does a private tour guide cost for Mount Fuji?", a: "A basic private day tour runs as low as $45 flat for 1-4 people, while a fuller private tour with an English-speaking guide runs $330-420 flat for 1-4 people." },
          { q: "Why is one Mount Fuji private tour so much cheaper than another?", a: "The cheapest options are often a basic transfer-plus-photo-stop package, not a fully narrated guided day — confirm what's actually included before comparing prices." },
          { q: "How much does a private Mount Fuji summit climb cost?", a: "A multi-day private climb (like the 2-day Prince Route) prices per person from the start, at roughly $1,700+ for up to 5 climbers, since mountain-guide certification is a real per-head cost." },
          { q: "What's usually included in a Mount Fuji private tour price?", a: "Typically the driver or guide's fee and transport. Entrance fees, meals and equipment for climbs are usually separate — ask for the full breakdown before comparing prices." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does a private tour guide cost for Mount Fuji?", "acceptedAnswer": { "@type": "Answer", "text": "A basic private day tour runs as low as $45 flat for 1-4 people, while a fuller guided private tour runs $330-420 flat for 1-4 people." } },
            { "@type": "Question", "name": "Why is one Mount Fuji private tour so much cheaper than another?", "acceptedAnswer": { "@type": "Answer", "text": "The cheapest options are often a basic transfer-plus-photo-stop package, not a fully narrated guided day." } },
            { "@type": "Question", "name": "How much does a private Mount Fuji summit climb cost?", "acceptedAnswer": { "@type": "Answer", "text": "A multi-day private climb prices per person, at roughly $1,700+ for up to 5 climbers." } },
            { "@type": "Question", "name": "What's usually included in a Mount Fuji private tour price?", "acceptedAnswer": { "@type": "Answer", "text": "Typically the driver or guide's fee and transport; entrance fees and climbing equipment are usually separate." } },
          ],
        },
      };

    case 'is-mount-fuji-summit-climb-worth-it':
      return {
        title: "Is the 2-Day Mount Fuji Summit Climb Worth It?",
        description: "An honest look at the 2-day Mount Fuji summit climb via the Fujinomiya Route, a serious mountaineering undertaking distinct from the standard scenic bus tours.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271539/asiabylocals/tours/mount-fuji-summit-climb-2day-fujinomiya-route/img0.jpg",
        sections: [
          {
            title: "The Short Answer",
            content: "Actually summiting Mount Fuji requires a genuine overnight climb, typically starting in the afternoon and reaching the top for sunrise — a completely different undertaking from the countless bus tours that only stop at the 5th Station for photos.",
            tourCard: { slug: "mount-fuji-summit-climb-fujinomiya-route-2-days", title: "Mount Fuji Summit Climb: Fujinomiya Route (2 Days)", description: "A 2-day guided summit climb of Mount Fuji via the Fujinomiya Route.", price: "From $1061", duration: "2 days / 1 night", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271539/asiabylocals/tours/mount-fuji-summit-climb-2day-fujinomiya-route/img0.jpg" },
          },
          {
            title: "Practical Tips",
            content: "Mount Fuji's official climbing season runs roughly July through early September — outside that window the trails and mountain huts are closed. Bring serious cold-weather gear even in summer, since the summit stays cold overnight." },
        ],
        faqs: [
          { q: "Is climbing Mount Fuji worth it?", a: "Yes, for travelers with genuine hiking fitness wanting to actually summit, a completely different experience from the standard 5th Station photo-stop bus tours." },
        ],
      };

    case 'is-forest-bathing-worth-it-hakone':
      return {
        title: "Is Shinrin-Yoku Forest Bathing Worth It in Hakone?",
        description: "An honest look at Hakone's introductory shinrin-yoku forest bathing session, a slow, mindful nature activity distinct from the area's cable car and museum sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/introductory-shinrin-yoku-forest-bathing-in-hakone/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Shinrin-yoku, or forest bathing, is a mindful, slow-paced walk through the forest focused on sensory awareness rather than covering distance — a genuinely different pace from Hakone's usual cable car, ropeway, and museum-hopping itineraries.",
            tourCard: { slug: "introductory-shinrin-yoku-forest-bathing-in-hakone", title: "Introductory Shinrin-Yoku Forest Bathing in Hakone", description: "An introductory shinrin-yoku forest bathing session in Hakone.", price: "From $286", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/introductory-shinrin-yoku-forest-bathing-in-hakone/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come with no agenda beyond slowing down — this is deliberately not a hike for distance or views, but a mindfulness practice." },
        ],
        faqs: [
          { q: "Is forest bathing worth it in Hakone?", a: "Yes, as a genuinely mindful, slow-paced counterpoint to the area's usual sightseeing pace." },
        ],
      };

    case 'is-open-air-museum-worth-it-hakone':
      return {
        title: "Is the Hakone Open-Air Museum Worth It?",
        description: "An honest look at the Hakone Open-Air Museum ticket with digital art guide, a sculpture park and art venue distinct from the area's volcanic and lake sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/open-air-museum-ticket-and-digital-art-guide-in-hakone/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The Hakone Open-Air Museum displays large-scale sculptures outdoors against the surrounding mountain scenery, a genuinely different kind of attraction from Owakudani's volcanic valley or Lake Ashi's boat cruises — good for art lovers wanting a change of pace.",
            tourCard: { slug: "open-air-museum-ticket-and-digital-art-guide-in-hakone", title: "Open Air Museum Ticket and Digital Art Guide in Hakone", description: "An entry ticket to the Hakone Open-Air Museum with a digital art guide.", price: "From $37", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/open-air-museum-ticket-and-digital-art-guide-in-hakone/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The digital guide adds useful context to the sculptures, so download it before entering if it requires an app or QR code." },
        ],
        faqs: [
          { q: "Is the Open-Air Museum worth it in Hakone?", a: "Yes, for art lovers wanting a genuinely different kind of attraction from the area's volcanic and lake sightseeing." },
        ],
      };

    case "is-evangelion-anime-tour-worth-it-hakone":
      return {
        title: "Is the Evangelion Anime Tour Worth It in Hakone?",
        description: "An honest look at the Evangelion anime tour with a professional guide, visiting locations tied to the iconic anime series set in Hakone.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/evangelion-anime-tour-with-professional-guide-in-hakone/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Neon Genesis Evangelion is genuinely set in a fictionalized version of Hakone, and visiting the real-world locations that inspired the series gives fans a far deeper connection than just recognizing the setting from the anime alone.",
            tourCard: { slug: "evangelion-anime-tour-with-professional-guide-in-hakone", title: "Evangelion Anime Tour with Professional Guide", description: "A guided tour of locations tied to the Evangelion anime series in Hakone.", price: "From $472", duration: "6.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/evangelion-anime-tour-with-professional-guide-in-hakone/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is priced as a premium specialist tour, so it's really aimed at genuine fans rather than casual visitors unfamiliar with the series.",
          },
        ],
        faqs: [
          { q: "Is the Evangelion anime tour worth it in Hakone?", a: "Yes, for genuine fans, seeing the real locations that inspired the series gives a far deeper connection than recognizing the setting alone." },
        ],
      };

    case "is-odawara-castle-walk-worth-it-hakone":
      return {
        title: "Is the Odawara Castle & Samurai History Walk Worth It near Hakone?",
        description: "An honest look at the Odawara Castle samurai history and local food walking tour, a historical stop on the way into Hakone.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/odawara-castle-samurai-history-and-local-food-walk-in-hakone/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Odawara Castle has genuine samurai-era significance as a former stronghold, and pairing the history walk with local food stops gives this a well-rounded, not-purely-historical pace, a good stop on the way to or from Hakone's volcanic and lake sights.",
            tourCard: { slug: "odawara-castle-samurai-history-and-local-food-walk-in-hakone", title: "Odawara Castle Samurai History & Local Food Walk", description: "A walking tour of Odawara Castle's samurai history with local food stops.", price: "From $260", duration: "2.5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/odawara-castle-samurai-history-and-local-food-walk-in-hakone/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for travelers routing through Odawara station on the way into Hakone, since it's a natural stop along the way.",
          },
        ],
        faqs: [
          { q: "Is the Odawara Castle walk worth it near Hakone?", a: "Yes, it's a genuine samurai-era historical stop with local food stops, a good addition on the way into Hakone." },
        ],
      };

    case "is-venetian-glass-museum-worth-it-hakone":
      return {
        title: "Is the Venetian Glass Museum Worth It in Hakone?",
        description: "An honest look at the Venetian Glass Museum in Hakone, a themed museum and garden distinct from the area's volcanic sightseeing.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/venetian-glass-museum-ticket-and-digital-art-guide-in-hakone/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "A dedicated Venetian glass collection and themed gardens give a genuinely different pace from Hakone's volcanic valleys and lake views, a good indoor option on a rainy day or as a change of scenery between bigger sightseeing stops.",
            tourCard: { slug: "venetian-glass-museum-ticket-and-digital-art-guide-in-hakone", title: "Venetian Glass Museum Ticket with Digital Art Guide", description: "An admission ticket with digital guide to the Venetian Glass Museum in Hakone.", price: "From $38", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/venetian-glass-museum-ticket-and-digital-art-guide-in-hakone/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good rainy-day option, or a change of pace between Hakone's bigger volcanic and lake sightseeing stops.",
          },
        ],
        faqs: [
          { q: "Is the Venetian Glass Museum worth it in Hakone?", a: "Yes, it offers a genuinely different pace from the area's volcanic and lake sightseeing, especially good on a rainy day." },
        ],
      };

    case "is-geothermal-valley-torii-walk-worth-it-hakone":
      return {
        title: "Is the Geothermal Valley & Floating Torii Walk Worth It in Hakone?",
        description: "An honest look at the combined walk through Owakudani's volcanic geothermal valley and the floating torii gate at Lake Ashi.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/geothermal-valley-and-floating-torii-walk-in-hakone/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing the volcanic steam vents and black-egg stands of Owakudani's geothermal valley with the iconic floating torii gate at Lake Ashi covers two of Hakone's most photographed sights in one guided walk, with genuinely different landscapes in each.",
            tourCard: { slug: "geothermal-valley-and-floating-torii-walk-in-hakone", title: "Geothermal Valley & Floating Torii Walk", description: "A guided walk combining Owakudani's geothermal valley and the floating torii at Lake Ashi.", price: "From $206", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/geothermal-valley-and-floating-torii-walk-in-hakone/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Try the local black eggs at Owakudani — said to add years to your life according to local tradition, and a fun, cheap snack regardless.",
          },
        ],
        faqs: [
          { q: "Is the geothermal valley and floating torii walk worth it in Hakone?", a: "Yes, it covers two of Hakone's most photographed, genuinely different landscapes in one guided walk." },
        ],
      };

    case "is-mount-hoei-crater-trek-worth-it-mount-fuji":
      return {
        title: "Is the Mount Hoei Crater Day Trek Worth It?",
        description: "An honest look at the day trek to Mount Fuji's Hoei crater, the scar left by the mountain's last eruption in 1707.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271575/asiabylocals/tours/mount-fuji-hoei-crater-base-camp-trek/img0.png",
        sections: [
          {
            title: "The Short Answer",
            content: "The Hoei crater is a genuinely dramatic reminder that Fuji is an active volcano, not just a postcard backdrop, and trekking to it gives a completely different, far less crowded perspective than the standard summit climb routes.",
            tourCard: { slug: "mount-hoei-crater-day-trek-fuji", title: "Mount Hoei Crater Day Trek", description: "A day trek to Mount Fuji's Hoei crater, left by the 1707 eruption.", price: "From $424", duration: "1 day", image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788271575/asiabylocals/tours/mount-fuji-hoei-crater-base-camp-trek/img0.png" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuine trek requiring real fitness, distinct from a casual viewpoint stop — come prepared for a demanding day.",
          },
        ],
        faqs: [
          { q: "Is the Mount Hoei crater trek worth it?", a: "Yes, it gives a genuinely dramatic, far less crowded perspective on Fuji's volcanic history than the standard summit routes." },
        ],
      };

    case "is-aokigahara-forest-day-trip-worth-it-mount-fuji":
      return {
        title: "Is the Mount Fuji & Aokigahara Forest Day Trip Worth It?",
        description: "An honest look at the combined Mount Fuji and Aokigahara lava forest day trip.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-and-aokigahara-forest-day-trip/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Aokigahara's dense lava forest, grown over a volcanic flow, gives a genuinely eerie, atmospheric contrast to Fuji's open mountain views, and a guided walk adds real context to the forest's unique ecology beyond its unfortunate reputation.",
            tourCard: { slug: "mt-fuji-and-aokigahara-forest-day-trip", title: "Mount Fuji & Aokigahara Forest Day Trip", description: "A day trip combining Mount Fuji views with a guided walk through Aokigahara forest.", price: "From $100", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-and-aokigahara-forest-day-trip/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Stick to the marked trails with your guide — the forest's volcanic rock terrain makes it genuinely easy to lose your bearings off-path.",
          },
        ],
        faqs: [
          { q: "Is the Aokigahara forest day trip worth it from Mount Fuji?", a: "Yes, a guided walk gives real context to the forest's unique volcanic ecology, a genuinely different atmosphere from Fuji's open views." },
        ],
      };

    case "is-sumo-experience-day-trip-worth-it-mount-fuji":
      return {
        title: "Is the Mount Fuji Day Trip with Sumo Experience Worth It?",
        description: "An honest look at the small-group day trip combining Mount Fuji sightseeing with a hands-on sumo experience.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-fuji-day-trip-and-sumo-experience-small-group/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing Mount Fuji sightseeing with a hands-on introduction to sumo, Japan's national sport, gives this day a genuinely different cultural dimension beyond the usual lake and viewpoint circuit, in a small-group format that keeps it personal.",
            tourCard: { slug: "mount-fuji-day-trip-and-sumo-experience-small-group", title: "Mount Fuji Day Trip & Sumo Experience", description: "A small-group day trip combining Mount Fuji sightseeing with a sumo experience.", price: "From $70", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mount-fuji-day-trip-and-sumo-experience-small-group/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "No prior sumo knowledge or fitness is needed — the experience is designed as an introductory, hands-on taste of the sport.",
          },
        ],
        faqs: [
          { q: "Is the Mount Fuji day trip with sumo experience worth it?", a: "Yes, it adds a genuinely different cultural dimension beyond the usual lake and viewpoint sightseeing." },
        ],
      };

    case "is-gotemba-outlets-tour-worth-it-mount-fuji":
      return {
        title: "Is the Mount Fuji & Gotemba Premium Outlets Day Trip Worth It?",
        description: "An honest look at the combined Mount Fuji sightseeing and Gotemba Premium Outlets shopping day trip.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mount-fuji-and-gotemba-premium-outlets-day-trip/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing Fuji sightseeing with a stop at Gotemba's large outlet mall, which has genuinely good views of the mountain itself from the grounds, gives this day a practical shopping component without needing a separate trip.",
            tourCard: { slug: "mount-fuji-and-gotemba-premium-outlets-day-trip", title: "Mount Fuji & Gotemba Premium Outlets Day Trip", description: "A day trip combining Mount Fuji sightseeing with Gotemba Premium Outlets shopping.", price: "From $74", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/mount-fuji-and-gotemba-premium-outlets-day-trip/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Budget real time at the outlets if shopping is a priority — it's a genuinely large complex that can easily absorb a couple of hours.",
          },
        ],
        faqs: [
          { q: "Is the Mount Fuji and Gotemba Outlets day trip worth it?", a: "Yes, it adds a practical shopping stop with genuinely good mountain views from the outlet grounds, without a separate trip." },
        ],
      };

    case "is-mt-fuji-cycling-hidden-gems-worth-it-mount-fuji":
      return {
        title: "Is the Mt. Fuji Cycling and Hidden Gems Small Group Tour Worth It?",
        description: "An honest look at the Mt. Fuji cycling and hidden gems small group tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-cycling-and-hidden-gems-small-group-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Covering the Fuji Five Lakes area by bike with a small group rather than a bus gets you to quieter viewpoints and local stops that coach tours skip entirely, worth it for travelers wanting an active, less touristy way to see the mountain.",
            tourCard: { slug: "mt-fuji-cycling-and-hidden-gems-small-group-tour", title: "Mt. Fuji Cycling and Hidden Gems Small Group Tour", description: "A small-group cycling tour covering Mount Fuji's hidden gems.", price: "From $745", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/mt-fuji-cycling-and-hidden-gems-small-group-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check the fitness level expected beforehand, since this covers real cycling distance rather than a short loop.",
          },
        ],
        faqs: [
          { q: "Is the Mt. Fuji cycling and hidden gems tour worth it?", a: "Yes, for travelers wanting an active, less touristy way to see the Fuji Five Lakes area than a standard bus tour." },
        ],
      };

    case "is-lake-tanuki-makaino-farm-worth-it-mount-fuji":
      return {
        title: "Is the Lake Tanuki and Makaino Farm Day Tour Worth It?",
        description: "An honest look at the small-group Mt. Fuji Lake Tanuki and Makaino Farm day tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/small-group-mt-fuji-lake-tanuki-and-makaino-farm-day-tour/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Visiting Lake Tanuki and Makaino Farm gives a quieter, more rural side of the Fuji area than the standard Kawaguchiko circuit, worth it for travelers who've already covered the main viewpoints and want somewhere less crowded.",
            tourCard: { slug: "small-group-mt-fuji-lake-tanuki-and-makaino-farm-day-tour", title: "Small-Group Mt Fuji Lake Tanuki and Makaino Farm Day Tour", description: "A small-group day tour to Lake Tanuki and Makaino Farm near Mount Fuji.", price: "From $98", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/small-group-mt-fuji-lake-tanuki-and-makaino-farm-day-tour/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Check the farm's seasonal activities before booking, since what's on offer at Makaino Farm changes through the year.",
          },
        ],
        faqs: [
          { q: "Is the Lake Tanuki and Makaino Farm day tour worth it?", a: "Yes, for travelers who've done the main Fuji viewpoints and want a quieter, more rural alternative." },
        ],
      };

    case "is-izu-mt-fuji-coast-onsen-worth-it-mount-fuji":
      return {
        title: "Is the Izu and Mt. Fuji Day Coast, Onsen and Scenic Trip Worth It?",
        description: "An honest look at the Izu and Mt. Fuji day coast, onsen and scenic trip.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/izu-and-mt-fuji-day-coast-onsen-and-scenic-trip/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining the Izu Peninsula's coastline and a hot spring soak with Mount Fuji views gives a genuinely different day than the usual lakes-and-viewpoints circuit, worth it for travelers wanting coastal scenery and relaxation alongside the mountain.",
            tourCard: { slug: "izu-and-mt-fuji-day-coast-onsen-and-scenic-trip", title: "Izu and Mt. Fuji Day Coast, Onsen and Scenic Trip", description: "A day trip combining the Izu coast, an onsen soak and Mount Fuji scenery.", price: "From $112", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/izu-and-mt-fuji-day-coast-onsen-and-scenic-trip/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a swimsuit or towel if the onsen stop is mixed-bathing or outdoor, since requirements vary by facility.",
          },
        ],
        faqs: [
          { q: "Is the Izu and Mt. Fuji coast and onsen trip worth it?", a: "Yes, for a genuinely different day combining coastal scenery and a hot spring soak with Mount Fuji views." },
        ],
      };

    default:
      return null;
  }
}
