// Sigiriya authority pages (2026-09). Same CityInfoData shape as cityInfoContent.ts.
// Reached via getSigiriyaInfoContent() -> getCityInfoContent().
//
// Every tourCard slug is taken from the live tour list for this city.
import type { CityInfoData } from './cityInfoContent';

export function getSigiriyaInfoContent(slug: string): CityInfoData | null {
  switch (slug) {
    case "sigiriya-rock-guide":
      return {
        title: "Climbing Sigiriya Rock: Steps, Tickets, Timing and Whether It Is Worth It",
        seoTitle: "Sigiriya Rock Climbing Guide",
        description: "What the Sigiriya climb actually involves: 1,200 steps, the frescoes, the ticket price, the best hour to go, and the hornets nobody warns you about.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
        fastFacts: [
          { icon: "mountain", label: "Height", value: "About 180 m above the plain; roughly 1,200 steps" },
          { icon: "ticket", label: "Ticket, foreign adult", value: "Around USD 30-35 — one of South Asia's priciest" },
          { icon: "clock", label: "Opening hours", value: "7am to 5.30pm, last entry around 5pm" },
          { icon: "clock", label: "Time needed", value: "2.5-3 hours including the water gardens" },
          { icon: "clock", label: "Best time to climb", value: "At opening, 7am — no shade above the frescoes" },
          { icon: "info", label: "Built", value: "5th century AD, by King Kashyapa" },
        ],
        sections: [
          {
            title: "Climbing Sigiriya Rock: Steps, Tickets, Timing and Whether It Is Worth It",
            icon: "mountain",
            content: "Sigiriya is a 180-metre granite plug standing alone out of flat scrub, and in the fifth century a king put a palace on top of it. The story behind that is the reason the place feels the way it does: Kashyapa took the throne by walling his father up alive, feared his exiled half-brother's return, and built a fortified capital somewhere nobody could approach unseen. He ruled from it for eighteen years, lost a battle on the plain below, and killed himself.\n\nWhat survives is more complete than that story suggests. The approach runs through symmetrical water gardens — among the oldest surviving landscaped gardens anywhere, and still holding water in the wet season. Halfway up, in a sheltered pocket of the rock face, are the frescoes: painted women, once several hundred of them, now twenty-odd, and nobody agrees on who they are. Above them the mirror wall, a polished plaster surface covered in graffiti scratched by visitors between the eighth and thirteenth centuries — the earliest tourist reviews in the world, and now protected.\n\nThen the lion's paws, two enormous carved feet flanking the final staircase, all that remains of a gateway shaped like a lion's head that visitors once walked into the mouth of. And the summit: a hectare and a half of terraces, cisterns cut into rock, and the footprint of a palace with a view over the whole plain to Pidurangala.\n\nIt is worth it. It is also expensive, hot, crowded by mid-morning, and a genuine climb.",
            table: {
              headers: ["Site", "Foreign adult entry", "Time needed", "Best hour"],
              rows: [["Sigiriya rock", "~USD 30-35", "2.5-3 hours", "7am, at opening"], ["Pidurangala", "A few dollars", "1-1.5 hours", "Sunrise"], ["Dambulla caves", "~USD 10", "1 hour + 15 min climb", "Late morning"], ["Polonnaruwa", "~USD 25", "3-4 hours by bicycle", "Early morning"], ["Anuradhapura", "~USD 25", "A full day", "Dawn or dusk"], ["National park permit", "~USD 25-40", "2-3 hour drive", "3pm departure"]],
            },
            tourCard: {
              slug: "all-inclusive-sigiriya-rock-and-dambulla-cave-temple-day-tour-from-kandy",
              title: "All-Inclusive Sigiriya Rock and Dambulla Cave Temple Day Tour from Kandy",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 110.5",
              duration: "10 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
            },
          },
          {
            title: "The climb itself: what 1,200 steps actually means",
            icon: "mountain",
            content: "The number sounds worse than it is, but this is not a stroll. The route starts flat through the water gardens, then becomes a steady stone staircase up the boulder field at the base, and only turns into a real climb on the upper section.\n\nThe part people find hardest is not the effort but the exposure. Above the fresco pocket there is no shade at all, and the metal staircases bolted to the rock face get hot enough to feel through shoes. A spiral staircase in a caged tube leads up to the frescoes and back down again — it is narrow, it goes both ways, and anyone claustrophobic should know about it in advance.\n\nHandrails run the whole way and the steps are in good condition. Most reasonably mobile people manage it in 45 minutes to an hour going up, with stops. It is not suitable for anyone with serious knee, heart or breathing problems, and there is no way to be carried up.\n\nTake at least a litre of water per person and start with it. There is nothing to buy above the ticket gate, and the vendors at the bottom know it.\n\nGoing at 7am, when the gate opens, is the single decision that changes the day. By 10am the rock is hot, the staircases are queued, and the summit is crowded.",
            tourCard: {
              slug: "private-sigiriya-rock-dambulla-caves-village-day-trip",
              title: "Private Sigiriya Rock, Dambulla Caves and Village Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 247",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
            },
          },
          {
            title: "Tickets, and why they cost what they do",
            icon: "ticket",
            content: "The foreign adult ticket is around USD 30-35, which makes Sigiriya one of the most expensive single sites in South Asia and comes as a shock to people budgeting Sri Lanka as a cheap country. Sri Lankan nationals pay a fraction of that, which is standard practice at heritage sites across the region.\n\nBuy at the ticket office near the museum, not at the gate, and carry cash — card acceptance is unreliable. Keep the ticket: it is checked more than once on the way up.\n\nThe ticket includes the site museum, which almost everybody walks past and which is genuinely good — a proper account of the excavation, the hydraulics of the water gardens, and reproductions of frescoes that no longer exist. Twenty minutes there before the climb makes the rock make more sense.\n\nGuides wait at the entrance and are not included. A licensed one is worth taking if you want the history explained on the way up; agree the price before starting, expect around USD 15-25, and be aware that unofficial guides also operate here. The site is well signed enough to do alone if you have read about it first.",
            tourCard: {
              slug: "all-inclusive-sigiriya-rock-and-dambulla-cave-temple-day-tour-from-kandy",
              title: "All-Inclusive Sigiriya Rock and Dambulla Cave Temple Day Tour from Kandy",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 110.5",
              duration: "10 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
            },
          },
          {
            title: "Sigiriya or Pidurangala: the choice people get wrong",
            icon: "eye",
            content: "Pidurangala is the smaller rock about a kilometre north, and the internet has spent a decade telling people it is the better option. That is half right, and the half that is wrong matters.\n\nPidurangala costs a few dollars instead of thirty-five. The walk up takes about 30 minutes through a monastery complex, and the last section is a genuine scramble over large boulders that needs both hands and is unpleasant in flip-flops. At the top there is a reclining Buddha and an open rock platform with the best view of Sigiriya there is.\n\nThat is the point. Pidurangala's view is *of* Sigiriya. Sigiriya's view is *from* it. If you want the photograph of the rock rising out of the plain, Pidurangala is the answer and it is cheaper. If you want the water gardens, the frescoes, the mirror wall, the lion's paws and the palace on top — the archaeology that makes Sigiriya a World Heritage Site — Pidurangala gives you none of it.\n\nDoing both in one day is possible: Pidurangala at sunrise, Sigiriya from opening. It is a hard morning in the heat and most people who plan it end up doing one.\n\nIf budget is the deciding factor, be honest with yourself about which you actually came for.",
            tourCard: {
              slug: "sigiriya-dambulla-and-a-village-safari-day-trip-from-kandy-by-tuk-tuk",
              title: "Sigiriya, Dambulla and a Village Safari Day Trip from Kandy by Tuk-Tuk",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27.89",
              duration: "11 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375852/asiabylocals/tours/kandy-sigiriya-rock-dambulla-cave-temple-village-safari/img0.jpg",
            },
          },
          {
            title: "Hornets, monkeys and the rules nobody mentions",
            icon: "info",
            content: "There are hornet nests on the rock face, and this is not a rumour. Sigiriya's hornets have attacked visitors on several occasions and the site closes sections, or occasionally the whole upper rock, when a swarm is active. Wire mesh shelters are built into the staircases specifically for people to take cover in. Staff will tell you if there is a risk that day; do not shout, do not bang the handrails, and move quietly through the marked sections.\n\nMacaques work the lower stairs and the ticket area and will take food out of an open bag with real confidence. Keep snacks packed away.\n\nAt the frescoes, photography is prohibited — this is enforced and the guards are not flexible about it. Everywhere else it is fine. As at every Buddhist site in Sri Lanka, do not pose with your back to a Buddha image for a photograph; people have been deported for it.\n\nThe upper section closes in high wind and heavy rain. In the wet season the rock gets genuinely slippery, and the site will shut the summit staircase without much warning.",
            tourCard: {
              slug: "private-sigiriya-rock-dambulla-caves-village-day-trip",
              title: "Private Sigiriya Rock, Dambulla Caves and Village Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 247",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
            },
          },
          {
            title: "Fitting Sigiriya into a route",
            icon: "map",
            content: "Sigiriya works best as an overnight rather than a day trip. Sleeping in Sigiriya, Dambulla or Habarana means a 6.30am start and the rock to yourself; day-tripping from Kandy means leaving at 5am, and day-tripping from Colombo means leaving at 3am.\n\nDambulla is fifteen minutes south and is the natural pairing — five painted caves under a granite overhang, cool and dark, and the right thing to do after the climb rather than before it.\n\n[Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) is an hour east and is a full half day on its own; [Anuradhapura](/sri-lanka/sigiriya/anuradhapura-guide) is ninety minutes northwest and deserves more. Minneriya and Hurulu Eco Park are within half an hour, and an afternoon jeep safari there closes the day well, especially between June and September when the elephant gathering peaks.\n\nTwo nights in the Sigiriya area covers the rock, Dambulla, one ancient city and a safari without any day being punishing. One night covers the rock and Dambulla. Anything less and you are buying a car journey.",
            tourCard: {
              slug: "minneriya-or-hurulu-eco-park-elephant-safari-from-dambulla",
              title: "Minneriya or Hurulu Eco Park Elephant Safari from Dambulla with Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 130",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "How many steps are there up Sigiriya?", a: "Roughly 1,200, rising about 180 metres above the plain. Handrails run the whole way and the steps are in good condition. Most reasonably mobile people take 45 minutes to an hour going up, with stops." },
          { q: "How much does it cost to climb Sigiriya?", a: "Around USD 30-35 for a foreign adult, which makes it one of the most expensive sites in South Asia. Buy at the ticket office near the museum, carry cash, and keep the ticket — it is checked more than once on the way up." },
          { q: "Is Pidurangala better than Sigiriya?", a: "It is cheaper and it has the better view — of Sigiriya. What it does not have is the water gardens, the frescoes, the mirror wall, the lion's paws or the summit palace. If you want the photograph of the rock, take Pidurangala. If you want the site itself, take Sigiriya." },
          { q: "What time should I climb Sigiriya?", a: "At opening, 7am. There is no shade above the frescoes, the metal staircases get hot, and by 10am the upper section is queued. The site closes at 5.30pm with last entry around 5pm." },
          { q: "Are there really hornets on Sigiriya?", a: "Yes. Hornet nests on the rock face have caused attacks, and wire mesh shelters are built into the staircases for people to take cover in. The site closes sections when a swarm is active. Move quietly, do not shout or bang the handrails, and follow staff instructions." },
          { q: "Can you photograph the Sigiriya frescoes?", a: "No — photography is prohibited at the fresco gallery and it is enforced. Everywhere else on the site is fine. As anywhere in Sri Lanka, never pose with your back to a Buddha image." },
          { q: "Is Sigiriya suitable for children or older visitors?", a: "Fit children usually enjoy it. It is not suitable for anyone with serious knee, heart or breathing problems, and there is no way to be carried up. The caged spiral staircase to the frescoes is narrow and two-way, which is worth knowing if anyone in your group is claustrophobic." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How many steps are there up Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "Roughly 1,200, rising about 180 metres above the plain. Handrails run the whole way and the steps are in good condition. Most reasonably mobile people take 45 minutes to an hour going up, with stops." } },
            { "@type": "Question", name: "How much does it cost to climb Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "Around USD 30-35 for a foreign adult, which makes it one of the most expensive sites in South Asia. Buy at the ticket office near the museum, carry cash, and keep the ticket — it is checked more than once on the way up." } },
            { "@type": "Question", name: "Is Pidurangala better than Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "It is cheaper and it has the better view — of Sigiriya. What it does not have is the water gardens, the frescoes, the mirror wall, the lion's paws or the summit palace. If you want the photograph of the rock, take Pidurangala. If you want the site itself, take Sigiriya." } },
            { "@type": "Question", name: "What time should I climb Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "At opening, 7am. There is no shade above the frescoes, the metal staircases get hot, and by 10am the upper section is queued. The site closes at 5.30pm with last entry around 5pm." } },
            { "@type": "Question", name: "Are there really hornets on Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "Yes. Hornet nests on the rock face have caused attacks, and wire mesh shelters are built into the staircases for people to take cover in. The site closes sections when a swarm is active. Move quietly, do not shout or bang the handrails, and follow staff instructions." } },
            { "@type": "Question", name: "Can you photograph the Sigiriya frescoes?", acceptedAnswer: { "@type": "Answer", text: "No — photography is prohibited at the fresco gallery and it is enforced. Everywhere else on the site is fine. As anywhere in Sri Lanka, never pose with your back to a Buddha image." } },
            { "@type": "Question", name: "Is Sigiriya suitable for children or older visitors?", acceptedAnswer: { "@type": "Answer", text: "Fit children usually enjoy it. It is not suitable for anyone with serious knee, heart or breathing problems, and there is no way to be carried up. The caged spiral staircase to the frescoes is narrow and two-way, which is worth knowing if anyone in your group is claustrophobic." } },
          ],
        },
      };

    case "dambulla-cave-temple-guide":
      return {
        title: "Dambulla Cave Temple: What Is Inside the Five Caves and How to Visit",
        seoTitle: "Dambulla Cave Temple Guide",
        description: "Sri Lanka's largest cave temple complex: five painted caves, 150 Buddha images, two thousand years of continuous use, and the steep climb nobody warns you about.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
        fastFacts: [
          { icon: "ticket", label: "Entry, foreign visitor", value: "Around USD 10, cash at the gate" },
          { icon: "clock", label: "Open", value: "Roughly 7am to 7pm" },
          { icon: "clock", label: "Time needed", value: "About an hour, plus a 15-minute climb" },
          { icon: "landmark", label: "Caves", value: "Five, holding around 150 Buddha images" },
          { icon: "info", label: "In use since", value: "1st century BC — continuously" },
          { icon: "shirt", label: "Dress", value: "Shoulders and knees covered; shoes off, so bring socks" },
        ],
        sections: [
          {
            title: "Dambulla Cave Temple: What Is Inside the Five Caves and How to Visit",
            icon: "landmark",
            content: "Dambulla is the largest and best-preserved cave temple complex in Sri Lanka, and it has been in continuous religious use for over two thousand years. King Valagamba sheltered here in the first century BC while exiled from [Anuradhapura](/sri-lanka/sigiriya/anuradhapura-guide), and converted the caves into a temple when he regained the throne. Every century since has added to it.\n\nWhat that means physically is five caves cut under a single vast granite overhang, 160 metres above the plain, painted from floor to ceiling and holding around 150 Buddha statues along with images of Hindu deities and Sinhalese kings. The murals cover about 2,100 square metres.\n\nThe scale is the thing photographs fail at. Cave 2, the largest, is 52 metres wide and its ceiling follows the natural curve of the rock, painted in an unbroken sheet of figures and patterns that meets the floor without a visible seam. Standing under it is the moment the visit justifies itself.\n\nIt is also cool and dark, which after Sigiriya matters more than it sounds. Most itineraries put Sigiriya in the morning and Dambulla after, and that order is correct for reasons of temperature as much as scheduling.",
            tourCard: {
              slug: "all-inclusive-sigiriya-rock-and-dambulla-cave-temple-day-tour-from-kandy",
              title: "All-Inclusive Sigiriya Rock and Dambulla Cave Temple Day Tour from Kandy",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 110.5",
              duration: "10 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
            },
          },
          {
            title: "The five caves, one by one",
            icon: "eye",
            content: "Cave 1, Devaraja Viharaya, holds a 14-metre reclining Buddha cut from the living rock, with a statue of Ananda at the feet. It is the oldest of the five and the most cramped.\n\nCave 2, Maharaja Viharaya, is the one people remember. Fifty-two metres wide, around sixty Buddha images, statues of Valagamba and Nissanka Malla, and a stupa in the middle. Water drips continuously from a crack in the ceiling into a vessel that never overflows — it drips upward against gravity along the rock, and the monks treat it as sacred. The ceiling painting here is the best in the country.\n\nCave 3, Maha Alut Viharaya, is eighteenth century, from the Kandyan period, and the difference in painting style from the older caves is obvious once you have seen both.\n\nCaves 4 and 5 are smaller and later. Cave 5 was a storehouse before it became a shrine, and its images are brick and plaster rather than carved rock.\n\nTogether they take an hour to walk properly. Rushing them is the usual mistake — most day tours allow forty minutes and most visitors leave feeling they saw the outside of something.",
            tourCard: {
              slug: "private-sigiriya-rock-dambulla-caves-village-day-trip",
              title: "Private Sigiriya Rock, Dambulla Caves and Village Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 247",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
            },
          },
          {
            title: "The climb, and the monkeys",
            icon: "mountain",
            content: "Nobody warns people about the approach. The caves are 160 metres above the road and the path up is a steep, exposed staircase of about fifteen minutes in full sun. It is not long, but after a morning on Sigiriya it lands harder than expected, and there is no shade until the top.\n\nShoes come off at the entrance to the terrace, not at the bottom, so you can wear proper shoes for the climb. Take socks: the terrace stone is in full sun and gets painfully hot by midday.\n\nThe macaques on the stairs are numerous and practised. They will take food, water bottles and anything shiny out of an open bag or hand. Keep everything zipped and do not feed them, however much the group in front is doing it.\n\nThere are two ticket points and they catch people out: the ticket office is at the bottom near the Golden Temple, and the check is at the top. Buying on the way up saves walking back down for it.",
            tourCard: {
              slug: "sigiriya-to-kandy-artisan-trail-transfer-with-a-family-lunch",
              title: "Sigiriya to Kandy Artisan Trail Transfer with a Family Lunch",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39",
              duration: "4 hours 30 minutes",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375834/asiabylocals/tours/sigiriya-to-kandy-artisan-trail-cultural-transfer/img0.jpg",
            },
          },
          {
            title: "The Golden Temple, and what is not included",
            icon: "info",
            content: "At the base of the hill is the Golden Temple, a modern building with an enormous gilded seated Buddha on its roof and a museum inside. It is not part of the cave complex, it was built in the 2000s largely with Japanese funding, and opinions on it are divided — it is brash next to two thousand years of restraint above it.\n\nIt is worth two minutes for the photograph and it has clean toilets, which on this route is not nothing.\n\nEntry to the caves is around USD 10 for foreign visitors, paid in cash, and Sri Lankan nationals enter free. The ticket does not cover a guide; licensed ones wait near the entrance and are worth it if you want the murals explained, since almost nothing is signed inside.\n\nDress rules are enforced at the gate: shoulders and knees covered for men and women. Sarongs can be rented. Photography inside the caves is permitted but flash is not, and posing with your back to a Buddha image is a serious offence in Sri Lanka.",
            tourCard: {
              slug: "sigiriya-to-kandy-guided-transfer-with-dambulla-a-spice-garden",
              title: "Sigiriya to Kandy Guided Transfer with Dambulla, a Spice Garden and Matale",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.71",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375972/asiabylocals/tours/sigiriya-to-kandy-transfer-with-temples-spice-garden-more/img0.jpg",
            },
          },
          {
            title: "When to go and how to fit it in",
            icon: "clock",
            content: "Dambulla is open roughly 7am to 7pm. Early morning and late afternoon are both good; midday is when the terrace stone is hottest underfoot and the coach groups arrive.\n\nThe standard and correct pairing is Sigiriya in the morning and Dambulla afterwards, fifteen minutes apart. Reversing them means climbing Sigiriya in the heat, which is a mistake people only make once.\n\nIf you are based in Sigiriya, Dambulla or Habarana, this is a half-day at most and leaves the afternoon free for a Minneriya safari or [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide). If you are coming from Kandy it is part of a long day; from Colombo it is part of a very long one.\n\nDambulla is also the sensible stop on a transfer day. Kandy to Sigiriya, Sigiriya to Kandy, and Sigiriya to Nuwara Eliya all pass within minutes of it, and building it into the drive costs an hour rather than a day.",
            tourCard: {
              slug: "sigiriya-to-nuwara-eliya-guided-transfer-via-kandy-and-the-tea-country",
              title: "Sigiriya to Nuwara Eliya Guided Transfer via Kandy and the Tea Country",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.95",
              duration: "7 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375800/asiabylocals/tours/from-sigiriya-nuwara-eliya-transfer-with-sightseeing-stops/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "How much does Dambulla Cave Temple cost?", a: "Around USD 10 for foreign visitors, paid in cash at the ticket office near the Golden Temple at the base. Sri Lankan nationals enter free. Buy on the way up — the check is at the top and walking back down for a ticket is a miserable extra." },
          { q: "How long does Dambulla take to visit?", a: "About an hour inside the caves, plus a steep fifteen-minute climb each way. Most day tours allow forty minutes total, which is not enough — cave 2 alone rewards twenty." },
          { q: "How hard is the climb to Dambulla?", a: "A steep, exposed staircase of about fifteen minutes with no shade. Short but harder than expected, particularly after climbing Sigiriya the same morning. Shoes come off at the top terrace, not the bottom, so wear proper shoes up." },
          { q: "What is inside the Dambulla caves?", a: "Five caves under one granite overhang holding around 150 Buddha statues, plus Hindu deities and Sinhalese kings, with roughly 2,100 square metres of ceiling and wall painting. Cave 2 is 52 metres wide with a 14-metre reclining Buddha nearby in cave 1." },
          { q: "Can you take photographs in Dambulla?", a: "Yes, but no flash. As everywhere in Sri Lanka, never pose with your back to a Buddha image for a photograph — it is treated as a serious offence and tourists have been deported for it." },
          { q: "Should I visit Sigiriya or Dambulla first?", a: "Sigiriya first, in the early morning, then Dambulla. Sigiriya has no shade and becomes unpleasant after 10am; Dambulla's caves are cool and dark, which is exactly what you want afterwards." },
          { q: "Is the Golden Temple worth visiting?", a: "It is a modern building at the base of the hill, not part of the cave complex, with a large gilded Buddha on the roof. Two minutes for the photograph, and it has clean toilets. The caves above are the reason to come." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How much does Dambulla Cave Temple cost?", acceptedAnswer: { "@type": "Answer", text: "Around USD 10 for foreign visitors, paid in cash at the ticket office near the Golden Temple at the base. Sri Lankan nationals enter free. Buy on the way up — the check is at the top and walking back down for a ticket is a miserable extra." } },
            { "@type": "Question", name: "How long does Dambulla take to visit?", acceptedAnswer: { "@type": "Answer", text: "About an hour inside the caves, plus a steep fifteen-minute climb each way. Most day tours allow forty minutes total, which is not enough — cave 2 alone rewards twenty." } },
            { "@type": "Question", name: "How hard is the climb to Dambulla?", acceptedAnswer: { "@type": "Answer", text: "A steep, exposed staircase of about fifteen minutes with no shade. Short but harder than expected, particularly after climbing Sigiriya the same morning. Shoes come off at the top terrace, not the bottom, so wear proper shoes up." } },
            { "@type": "Question", name: "What is inside the Dambulla caves?", acceptedAnswer: { "@type": "Answer", text: "Five caves under one granite overhang holding around 150 Buddha statues, plus Hindu deities and Sinhalese kings, with roughly 2,100 square metres of ceiling and wall painting. Cave 2 is 52 metres wide with a 14-metre reclining Buddha nearby in cave 1." } },
            { "@type": "Question", name: "Can you take photographs in Dambulla?", acceptedAnswer: { "@type": "Answer", text: "Yes, but no flash. As everywhere in Sri Lanka, never pose with your back to a Buddha image for a photograph — it is treated as a serious offence and tourists have been deported for it." } },
            { "@type": "Question", name: "Should I visit Sigiriya or Dambulla first?", acceptedAnswer: { "@type": "Answer", text: "Sigiriya first, in the early morning, then Dambulla. Sigiriya has no shade and becomes unpleasant after 10am; Dambulla's caves are cool and dark, which is exactly what you want afterwards." } },
            { "@type": "Question", name: "Is the Golden Temple worth visiting?", acceptedAnswer: { "@type": "Answer", text: "It is a modern building at the base of the hill, not part of the cave complex, with a large gilded Buddha on the roof. Two minutes for the photograph, and it has clean toilets. The caves above are the reason to come." } },
          ],
        },
      };

    case "minneriya-elephant-gathering-guide":
      return {
        title: "The Minneriya Elephant Gathering: When It Happens and Which Park to Book",
        seoTitle: "Minneriya Elephant Gathering Guide",
        description: "The Gathering is seasonal, not year-round. When elephants mass on the Minneriya reservoir, why operators switch to Kaudulla or Hurulu, and what a safari costs.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
        fastFacts: [
          { icon: "calendar-days", label: "Peak season", value: "Roughly June to September" },
          { icon: "clock", label: "Best drive", value: "Afternoon, around 3pm — elephants come to water late" },
          { icon: "ticket", label: "Park permit", value: "Roughly USD 25-40 per person, cash at the gate" },
          { icon: "info", label: "Herd size at peak", value: "Several hundred animals in one place" },
          { icon: "map", label: "Three parks used", value: "Minneriya, Kaudulla and Hurulu Eco Park" },
          { icon: "info", label: "Reservoir built", value: "3rd century AD, by King Mahasen" },
        ],
        sections: [
          {
            title: "The Minneriya Elephant Gathering: When It Happens and Which Park to Book",
            icon: "elephant",
            content: "The Gathering is the largest annual concentration of wild Asian elephants anywhere in the world, and it happens because of a reservoir built in the third century AD.\n\nKing Mahasen dammed the Minneriya river to irrigate the dry-zone rice country. As the dry season progresses each year, water elsewhere in the surrounding forest disappears and the reservoir shrinks, exposing a wide bed of fresh grass. Elephants converge on it from across the region — several hundred animals in one open space, feeding, bathing, and forming the social groupings that only happen when this many are together.\n\nThe detail that most listings leave out is that this is seasonal. It builds through the dry months, roughly June to September, and peaks in August. In the wet season the reservoir fills, the grass is underwater, and the herds disperse back into the forest. Elephants are still seen year-round in these parks, in smaller and more scattered groups, but that is a normal safari rather than the Gathering.\n\nAnyone selling you the Gathering in February is selling you a safari and calling it something else.",
            tourCard: {
              slug: "minneriya-or-hurulu-eco-park-elephant-safari-from-dambulla",
              title: "Minneriya or Hurulu Eco Park Elephant Safari from Dambulla with Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 130",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
            },
          },
          {
            title: "Minneriya, Kaudulla or Hurulu: why the park changes",
            icon: "map",
            content: "Three parks sit within half an hour of each other and operators move between them week by week. This confuses people who booked one and were driven to another, so it is worth understanding.\n\nThe elephants follow the water and the grass, and as one reservoir fills or empties they walk to the next. Minneriya, Kaudulla and Hurulu Eco Park are all part of the same elephant corridor, and the guides and drivers know each morning which one the herds are actually in. Being taken to Kaudulla instead of Minneriya is usually the operator doing their job, not switching you to something cheaper.\n\nHurulu Eco Park is the one used most often outside the Gathering season and in the wet months, because it holds animals when the reservoirs are full. It is drier scrub rather than open grass, so sightings are closer but the numbers are lower.\n\nBook the safari rather than the specific park, and treat any operator who guarantees Minneriya specifically with some caution — they either do not know where the herds are, or they are telling you what you want to hear.",
            tourCard: {
              slug: "minneriya-or-hurulu-eco-park-elephant-safari-from-dambulla",
              title: "Minneriya or Hurulu Eco Park Elephant Safari from Dambulla with Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 130",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
            },
          },
          {
            title: "Morning or afternoon, and what a drive is like",
            icon: "clock",
            content: "Take the afternoon drive. This is the opposite of the usual safari advice and it is specific to these parks: the elephants come down to the water in the late afternoon, and a 3pm departure puts you on the reservoir bed at the right hour, with better light and the herds arriving rather than leaving.\n\nA drive lasts two to three hours in an open 4x4 with a driver and a tracker. The tracks are dust in the dry season and mud in the wet — wear nothing you care about, and a scarf or buff for the dust is genuinely useful.\n\nAll parks close at dusk without exception, so the drive ends around 6pm.\n\nThe permit is bought at the gate and is the main cost, roughly USD 25-40 per person depending on the park, in cash. That is on top of the jeep. Tips for the driver and tracker are customary — LKR 500-1,000 between them is normal.\n\nWhat you should not expect is a guarantee. Nothing about wildlife is certain, and any operator promising a number of elephants is selling something they cannot deliver.",
            tourCard: {
              slug: "minneriya-or-hurulu-eco-park-elephant-safari-from-dambulla",
              title: "Minneriya or Hurulu Eco Park Elephant Safari from Dambulla with Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 130",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
            },
          },
          {
            title: "Behaviour: the part that matters",
            icon: "info",
            content: "The Gathering has a jeep problem. At peak season dozens of vehicles converge on the same herd, and drivers under pressure from paying visitors sometimes push too close, cut off animals, or rev to provoke a reaction for a photograph.\n\nElephants here are wild, and mothers with calves are genuinely dangerous when crowded. There have been incidents. A good driver keeps distance, switches off the engine, and waits; a bad one drives at the herd. You are entitled to ask your driver to back off, and you should.\n\nStay seated when animals are near, keep voices down, and do not stand up in the vehicle to get a better angle — it changes your silhouette and elephants read it.\n\nNever feed anything. Elephants that associate vehicles with food become the elephants that later have to be moved or shot.\n\nIf you have a choice of operator, ask how many jeeps they run and whether the driver is paid per trip. The answer tells you a lot about how the drive will go.",
            tourCard: {
              slug: "wilpattu-jeep-safari-sunrise-or-sunset-game-drive",
              title: "Wilpattu Jeep Safari with Sunrise or Sunset Game Drive",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 36.93",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369197/asiabylocals/tours/wilpattu-national-park-morning-or-afternoon-safari-2/img0.jpg",
            },
          },
          {
            title: "How it fits a Sigiriya stay",
            icon: "map",
            content: "The parks are 30 to 45 minutes from Sigiriya and Habarana, which makes an afternoon safari the natural second half of a day that started on the rock.\n\nThe standard good day: Sigiriya at 7am when the gate opens, Dambulla caves late morning, lunch, and a 3pm jeep departure. That is a full day and it works because each part happens at the right hour.\n\nIf you are staying two nights, the alternative is [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) in the morning — an hour east, cyclable in three hours, ending at the Gal Vihara Buddhas — and the safari after. Both patterns end at dusk with the drive back.\n\nWilpattu, four hours west, is the other option for wildlife from this area, and it is a different proposition: Sri Lanka's largest park, far quieter, leopards rather than elephant herds, and much lower odds of a sighting. It is a full day rather than an afternoon.\n\nBetween October and May, when the Gathering is not on, be honest about what a safari here is: a decent chance of seeing elephants in small groups. It is still worth doing. It is not the thing the photographs show.",
            tourCard: {
              slug: "sigiriya-dambulla-and-a-village-safari-day-trip-from-kandy-by-tuk-tuk",
              title: "Sigiriya, Dambulla and a Village Safari Day Trip from Kandy by Tuk-Tuk",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27.89",
              duration: "11 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375852/asiabylocals/tours/kandy-sigiriya-rock-dambulla-cave-temple-village-safari/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "When is the Minneriya elephant gathering?", a: "Roughly June to September, peaking in August, when the dry season shrinks the reservoir and exposes fresh grass. Outside those months the herds disperse into the forest and you get a normal safari with smaller groups — still worthwhile, but not the Gathering." },
          { q: "Why was I taken to Kaudulla instead of Minneriya?", a: "Because that is where the elephants were. Minneriya, Kaudulla and Hurulu Eco Park sit within half an hour of each other on the same elephant corridor, and the herds move between them as reservoirs fill and empty. Guides check daily. Book the safari, not the park." },
          { q: "Is the morning or afternoon safari better at Minneriya?", a: "Afternoon, which is unusual for safaris. The elephants come down to the water late in the day, so a 3pm departure puts you on the reservoir bed as the herds arrive, in better light. All parks close at dusk." },
          { q: "How much does a Minneriya safari cost?", a: "The park permit is roughly USD 25-40 per person, cash at the gate, on top of the jeep hire. Tips for the driver and tracker are customary — around LKR 500-1,000 between them." },
          { q: "How many elephants will I see?", a: "At peak Gathering season, potentially several hundred in one place. Outside it, scattered groups of a few to a few dozen. Nothing is guaranteed, and any operator promising a number is telling you what you want to hear." },
          { q: "Is the Minneriya safari ethical?", a: "The animals are wild and the parks are genuine reserves, but at peak season dozens of jeeps converge on the same herd and some drivers push too close. Ask your driver to keep distance and switch the engine off — you are entitled to. Stay seated, keep quiet, and never feed anything." },
          { q: "Can I do Sigiriya and a safari on the same day?", a: "Yes, and it is the standard good day: Sigiriya at 7am when the gate opens, Dambulla late morning, then a 3pm jeep departure. Each part happens at the hour that suits it." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "When is the Minneriya elephant gathering?", acceptedAnswer: { "@type": "Answer", text: "Roughly June to September, peaking in August, when the dry season shrinks the reservoir and exposes fresh grass. Outside those months the herds disperse into the forest and you get a normal safari with smaller groups — still worthwhile, but not the Gathering." } },
            { "@type": "Question", name: "Why was I taken to Kaudulla instead of Minneriya?", acceptedAnswer: { "@type": "Answer", text: "Because that is where the elephants were. Minneriya, Kaudulla and Hurulu Eco Park sit within half an hour of each other on the same elephant corridor, and the herds move between them as reservoirs fill and empty. Guides check daily. Book the safari, not the park." } },
            { "@type": "Question", name: "Is the morning or afternoon safari better at Minneriya?", acceptedAnswer: { "@type": "Answer", text: "Afternoon, which is unusual for safaris. The elephants come down to the water late in the day, so a 3pm departure puts you on the reservoir bed as the herds arrive, in better light. All parks close at dusk." } },
            { "@type": "Question", name: "How much does a Minneriya safari cost?", acceptedAnswer: { "@type": "Answer", text: "The park permit is roughly USD 25-40 per person, cash at the gate, on top of the jeep hire. Tips for the driver and tracker are customary — around LKR 500-1,000 between them." } },
            { "@type": "Question", name: "How many elephants will I see?", acceptedAnswer: { "@type": "Answer", text: "At peak Gathering season, potentially several hundred in one place. Outside it, scattered groups of a few to a few dozen. Nothing is guaranteed, and any operator promising a number is telling you what you want to hear." } },
            { "@type": "Question", name: "Is the Minneriya safari ethical?", acceptedAnswer: { "@type": "Answer", text: "The animals are wild and the parks are genuine reserves, but at peak season dozens of jeeps converge on the same herd and some drivers push too close. Ask your driver to keep distance and switch the engine off — you are entitled to. Stay seated, keep quiet, and never feed anything." } },
            { "@type": "Question", name: "Can I do Sigiriya and a safari on the same day?", acceptedAnswer: { "@type": "Answer", text: "Yes, and it is the standard good day: Sigiriya at 7am when the gate opens, Dambulla late morning, then a 3pm jeep departure. Each part happens at the hour that suits it." } },
          ],
        },
      };

    case "sigiriya-2-day-itinerary":
      return {
        title: "Two Days in Sigiriya: Rock, Caves, Ruins and a Safari, in the Right Order",
        seoTitle: "Sigiriya 2-Day Itinerary",
        description: "A two-day cultural triangle plan built around the heat: Sigiriya at dawn, Dambulla after, Polonnaruwa the next morning and a jeep safari to close.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
        fastFacts: [
          { icon: "clock", label: "Day 1", value: "Sigiriya at 7am, Dambulla late morning, safari at 3pm" },
          { icon: "clock", label: "Day 2", value: "Polonnaruwa by bicycle, then a village day or Pidurangala" },
          { icon: "ticket", label: "Entry fees over two days", value: "Around USD 70-90 per person" },
          { icon: "map", label: "Stay in", value: "Sigiriya, Dambulla or Habarana — all within 20 minutes" },
          { icon: "info", label: "Non-negotiable", value: "Climb the rock at opening, not later" },
          { icon: "calendar-days", label: "Best months", value: "June to September for the elephant Gathering" },
        ],
        sections: [
          {
            title: "Two Days in Sigiriya: Rock, Caves, Ruins and a Safari, in the Right Order",
            icon: "clock",
            content: "The cultural triangle is usually done as a day trip from Kandy or Colombo, which means a 3am or 5am departure and a rushed climb. Two nights in Sigiriya itself costs one extra hotel night and changes the trip completely.\n\nEverything here is close: Dambulla is fifteen minutes away, Pidurangala is one kilometre, [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) is an hour, Minneriya is thirty minutes, and [Anuradhapura](/sri-lanka/sigiriya/anuradhapura-guide) is ninety. The whole of Sri Lanka's ancient heartland fits inside a small circle, which is why staying inside it works so well.\n\nThe plan below is built around temperature rather than distance. The rock at 7am because there is no shade on it. Dambulla late morning because the caves are cool. Nothing strenuous between eleven and three. The safari at 3pm because that is when the elephants come to water.\n\nGet the order right and two days here is comfortable. Get it wrong and it is a hot, expensive slog.",
            tourCard: {
              slug: "private-sigiriya-rock-dambulla-caves-village-day-trip",
              title: "Private Sigiriya Rock, Dambulla Caves and Village Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 247",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
            },
          },
          {
            title: "Day 1, 7am: the rock",
            icon: "mountain",
            content: "Be at the ticket office when it opens. Sigiriya is 1,200 steps up a 180-metre granite plug, and the difference between climbing it at 7am and 10am is the difference between a memorable hour and an ordeal.\n\nAllow two and a half to three hours. That covers the water gardens on the approach — symmetrical, fifth century, and still holding water in the wet season — the fresco pocket halfway up, the mirror wall with its graffiti scratched by visitors a thousand years ago, the lion's paws, and the summit terraces with the palace footprint.\n\nSpend twenty minutes in the site museum before you climb. Almost nobody does, and it is genuinely good: the excavation history, the hydraulics of the gardens, and reproductions of frescoes that no longer exist.\n\nTake a litre of water per person minimum. There is nothing to buy above the ticket gate.\n\nEntry is around USD 30-35 for foreign adults, cash. It is one of the most expensive tickets in South Asia and it is worth it.",
            tourCard: {
              slug: "all-inclusive-sigiriya-rock-and-dambulla-cave-temple-day-tour-from-kandy",
              title: "All-Inclusive Sigiriya Rock and Dambulla Cave Temple Day Tour from Kandy",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 110.5",
              duration: "10 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
            },
          },
          {
            title: "Day 1, late morning: Dambulla",
            icon: "landmark",
            content: "Fifteen minutes south, and the right thing to do after a climb in the sun: five caves cut under a granite overhang, painted floor to ceiling, holding around 150 Buddha images and roughly 2,100 square metres of mural.\n\nThe approach is a steep, exposed fifteen-minute staircase that lands harder than expected after Sigiriya. Shoes come off at the top terrace, so wear proper ones up, and bring socks — the stone is in full sun.\n\nInside, cave 2 is the one that justifies the day. Fifty-two metres wide, ceiling following the curve of the rock in an unbroken painted sheet, and a spring that drips upward along the rock into a vessel the monks treat as sacred.\n\nAllow a full hour. Entry is around USD 10, cash at the office near the Golden Temple at the base.\n\nThen lunch, and nothing at all until three. This is the hottest part of the day in the driest part of the country, and the itineraries that schedule through it are the reason people remember the cultural triangle as exhausting.",
            tourCard: {
              slug: "sigiriya-to-kandy-artisan-trail-transfer-with-a-family-lunch",
              title: "Sigiriya to Kandy Artisan Trail Transfer with a Family Lunch",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39",
              duration: "4 hours 30 minutes",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375834/asiabylocals/tours/sigiriya-to-kandy-artisan-trail-cultural-transfer/img0.jpg",
            },
          },
          {
            title: "Day 1, 3pm: the safari",
            icon: "elephant",
            content: "An afternoon jeep drive at Minneriya, Kaudulla or Hurulu Eco Park — whichever the herds are actually in that week, which your driver will know.\n\nBetween June and September this is [the Gathering](/sri-lanka/sigiriya/minneriya-elephant-gathering-guide): several hundred wild elephants converging on the exposed bed of a reservoir built in the third century AD, feeding and bathing in one open space. It is the largest annual concentration of wild Asian elephants anywhere.\n\nOutside those months it is a normal safari with scattered groups, which is still worth the afternoon but is not the thing the photographs show.\n\nTwo to three hours in an open 4x4. The permit is roughly USD 25-40 per person in cash at the gate. Take a scarf for the dust and binoculars if you have them. Parks close at dusk.\n\nBack at your hotel around seven, which after a 6.30am start is exactly enough day.",
            tourCard: {
              slug: "minneriya-or-hurulu-eco-park-elephant-safari-from-dambulla",
              title: "Minneriya or Hurulu Eco Park Elephant Safari from Dambulla with Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 130",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
            },
          },
          {
            title: "Day 2, morning: Polonnaruwa or Pidurangala",
            icon: "landmark",
            content: "The bigger option is [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide), an hour east: the island's capital in the eleventh and twelfth centuries, compact enough to cycle in three hours, and far better preserved than [Anuradhapura](/sri-lanka/sigiriya/anuradhapura-guide). Hire a bicycle at the entrance — the site is spread over several kilometres and cycling it is both faster and more pleasant than driving between clusters.\n\nWhat to find: the Royal Palace, seven storeys when Parakramabahu I built it and three now; the circular Vatadage in the central quadrangle; the Lankatilaka image house with brick walls still standing seventeen metres; and, at the north end, the Gal Vihara — four colossal Buddhas cut from a single granite face, including a seven-metre reclining figure. That last one is the finest sculpture in Sri Lanka and it is worth arranging the morning so you are not rushing when you reach it.\n\nThe lighter option is Pidurangala at sunrise, one kilometre from Sigiriya: a 30-minute walk through a monastery, a scramble over boulders at the top, and the best view of Sigiriya there is. A few dollars rather than thirty-five. Back for breakfast.",
            tourCard: {
              slug: "sigiriya-to-kandy-guided-transfer-with-dambulla-a-spice-garden",
              title: "Sigiriya to Kandy Guided Transfer with Dambulla, a Spice Garden and Matale",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.71",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375972/asiabylocals/tours/sigiriya-to-kandy-transfer-with-temples-spice-garden-more/img0.jpg",
            },
          },
          {
            title: "Day 2, afternoon: villages, or move on",
            icon: "leaf",
            content: "If you are staying a second night, the afternoon is for the country between the monuments. A village safari runs by bullock cart and catamaran through farmland near the rock, with a meal cooked in a village house — travellers consistently rate these above the big-ticket sites, and it is the only part of the cultural triangle that is about people rather than ruins.\n\nIf you are moving on, this is a transfer day and the sightseeing goes into the drive. Sigiriya to Kandy is two and a half hours with Dambulla, a Matale spice garden and a craft workshop on the way. Sigiriya to Nuwara Eliya is six hours through the whole middle of the island, climbing 1,800 metres. Either costs an afternoon rather than a day.\n\n[Anuradhapura](/sri-lanka/sigiriya/anuradhapura-guide), ninety minutes northwest, is the one thing two days cannot properly absorb. It is older, far larger, and still an active pilgrimage city around the Sri Maha Bodhi — a tree grown from a cutting of the one the Buddha sat under, tended without a break since the third century BC. It deserves its own day, and if ancient Buddhism is the reason you came, make room for it.",
            tourCard: {
              slug: "sigiriya-to-nuwara-eliya-guided-transfer-via-kandy-and-the-tea-country",
              title: "Sigiriya to Nuwara Eliya Guided Transfer via Kandy and the Tea Country",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.95",
              duration: "7 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375800/asiabylocals/tours/from-sigiriya-nuwara-eliya-transfer-with-sightseeing-stops/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "How many days do you need in Sigiriya?", a: "Two nights. That covers the rock at dawn, Dambulla, an afternoon safari, and either Polonnaruwa or a village day on the second morning. One night covers the rock and Dambulla only. Adding Anuradhapura properly needs a third." },
          { q: "Should I stay in Sigiriya, Dambulla or Habarana?", a: "Any of the three — they are within twenty minutes of each other and of everything on this itinerary. Sigiriya village has the most accommodation and puts you closest to the 7am gate opening, which is the one timing that matters." },
          { q: "What order should I do Sigiriya and Dambulla in?", a: "Sigiriya first, at 7am when the gate opens, then Dambulla late morning. Sigiriya has no shade above the frescoes and becomes unpleasant after 10am; Dambulla's caves are cool and dark, which is what you want afterwards." },
          { q: "How much are entrance fees over two days?", a: "Roughly USD 70-90 per person: Sigiriya around USD 30-35, Dambulla around USD 10, a park permit USD 25-40, and Polonnaruwa around USD 25 if you add it. All cash at the gate — cards are unreliable." },
          { q: "Is it better to visit the cultural triangle from Kandy?", a: "No. From Kandy you leave at 5am and from Colombo at 3am, and you still arrive with the rock heating up. Two nights in the Sigiriya area costs one hotel night and removes every rushed part of the trip." },
          { q: "Is Polonnaruwa worth a morning?", a: "Yes, especially by bicycle. It is compact, well preserved and cyclable in three hours, and the Gal Vihara — four colossal Buddhas cut from one granite face — is the finest sculpture in the country." },
          { q: "What is the best time of year for this itinerary?", a: "June to September, when the cultural triangle is at its driest and the Minneriya elephant Gathering is at its peak. The sites themselves work year-round, but the safari is a different experience outside those months." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How many days do you need in Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "Two nights. That covers the rock at dawn, Dambulla, an afternoon safari, and either Polonnaruwa or a village day on the second morning. One night covers the rock and Dambulla only. Adding Anuradhapura properly needs a third." } },
            { "@type": "Question", name: "Should I stay in Sigiriya, Dambulla or Habarana?", acceptedAnswer: { "@type": "Answer", text: "Any of the three — they are within twenty minutes of each other and of everything on this itinerary. Sigiriya village has the most accommodation and puts you closest to the 7am gate opening, which is the one timing that matters." } },
            { "@type": "Question", name: "What order should I do Sigiriya and Dambulla in?", acceptedAnswer: { "@type": "Answer", text: "Sigiriya first, at 7am when the gate opens, then Dambulla late morning. Sigiriya has no shade above the frescoes and becomes unpleasant after 10am; Dambulla's caves are cool and dark, which is what you want afterwards." } },
            { "@type": "Question", name: "How much are entrance fees over two days?", acceptedAnswer: { "@type": "Answer", text: "Roughly USD 70-90 per person: Sigiriya around USD 30-35, Dambulla around USD 10, a park permit USD 25-40, and Polonnaruwa around USD 25 if you add it. All cash at the gate — cards are unreliable." } },
            { "@type": "Question", name: "Is it better to visit the cultural triangle from Kandy?", acceptedAnswer: { "@type": "Answer", text: "No. From Kandy you leave at 5am and from Colombo at 3am, and you still arrive with the rock heating up. Two nights in the Sigiriya area costs one hotel night and removes every rushed part of the trip." } },
            { "@type": "Question", name: "Is Polonnaruwa worth a morning?", acceptedAnswer: { "@type": "Answer", text: "Yes, especially by bicycle. It is compact, well preserved and cyclable in three hours, and the Gal Vihara — four colossal Buddhas cut from one granite face — is the finest sculpture in the country." } },
            { "@type": "Question", name: "What is the best time of year for this itinerary?", acceptedAnswer: { "@type": "Answer", text: "June to September, when the cultural triangle is at its driest and the Minneriya elephant Gathering is at its peak. The sites themselves work year-round, but the safari is a different experience outside those months." } },
          ],
        },
      };

    case "best-time-to-visit-sigiriya":
      return {
        title: "Best Time to Visit Sigiriya: Heat, Rain and the Elephant Season",
        seoTitle: "Best Time to Visit Sigiriya",
        description: "Sigiriya sits in the dry zone and follows the northeast monsoon, not the one most guides describe. Month-by-month heat, rain and the Minneriya Gathering.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
        fastFacts: [
          { icon: "calendar-days", label: "Driest and best", value: "May to September" },
          { icon: "calendar-days", label: "Wettest", value: "October to January — the northeast monsoon" },
          { icon: "calendar-days", label: "Hottest", value: "March to May, often 34-36C" },
          { icon: "calendar-days", label: "Elephant Gathering", value: "June to September, peaking in August" },
          { icon: "clock", label: "Climb the rock", value: "At 7am opening, in any month" },
          { icon: "calendar-days", label: "Best value", value: "February to April — dry enough, fewer people" },
        ],
        sections: [
          {
            title: "Best Time to Visit Sigiriya: Heat, Rain and the Elephant Season",
            icon: "calendar-days",
            content: "Sigiriya sits in the dry zone of the north-central plain, and this is the part almost every Sri Lanka weather article gets wrong for it. The country has two monsoons on opposite coasts: the southwest, or Yala, monsoon drenches Colombo, Galle and the west from about May to September, and the northeast, or Maha, monsoon covers the north and east from about October to January.\n\nSigiriya is on the northeast side of the divide. Its wet season is therefore October to January — precisely when Colombo is having its best weather — and its dry season is May to September, precisely when the west coast beaches are closed by surf.\n\nThat inversion is the single most useful planning fact for this area. A southwest-monsoon trip that everyone tells you to avoid is the *best* time to be in the cultural triangle, and it happens to coincide exactly with the Minneriya elephant Gathering.\n\nThe other constant is heat. This is the hottest part of Sri Lanka, regularly 32-36C in the afternoon with little cloud, and there is no shade on Sigiriya rock above the frescoes. Whatever month you come, the rock is a 7am activity.",
            table: {
              headers: ["Months", "Rain in the cultural triangle", "Elephant Gathering", "Verdict"],
              rows: [["Jan-Mar", "Drying out, mostly clear", "Dispersed herds", "Good, quieter"], ["Apr-May", "Hot, 35C+, building storms", "Dispersed herds", "Hot; New Year closures mid-April"], ["Jun-Sep", "Driest of the year", "Peak, building to August", "Best"], ["Oct-Dec", "Northeast monsoon, wettest", "Herds in forest", "Rock can close for weather"]],
            },
            tourCard: {
              slug: "all-inclusive-sigiriya-rock-and-dambulla-cave-temple-day-tour-from-kandy",
              title: "All-Inclusive Sigiriya Rock and Dambulla Cave Temple Day Tour from Kandy",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 110.5",
              duration: "10 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
            },
          },
          {
            title: "May to September: the dry window and the Gathering",
            icon: "sun",
            content: "These are the months to aim for. The northeast monsoon has finished, the plain dries out, and rain becomes brief and occasional rather than a daily event. Skies are clear, which matters for the view from the summit and for photographing the rock from Pidurangala.\n\nMore importantly, this is Gathering season. As the dry months progress, water across the surrounding forest disappears and the Minneriya reservoir shrinks, exposing a bed of fresh grass. Elephants converge from across the region — several hundred animals in one open space, peaking in August. It is the largest annual concentration of wild Asian elephants anywhere, and it exists only in these months.\n\nThe trade-off is heat and, in July and August, company. The cultural triangle is busy in this window because it is the one time the whole country's weather advice points here. Book accommodation ahead in August.\n\nThis is also the period when a Sri Lanka trip can be built around the *east*: Trincomalee and the east coast beaches are dry in the same months, and Sigiriya sits between them and Kandy.",
            tourCard: {
              slug: "minneriya-or-hurulu-eco-park-elephant-safari-from-dambulla",
              title: "Minneriya or Hurulu Eco Park Elephant Safari from Dambulla with Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 130",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
            },
          },
          {
            title: "October to January: the wet months",
            icon: "cloud-rain",
            content: "The northeast monsoon arrives around October and runs into January, and the north-central plain gets its rain. October and November in particular are unpredictable, with heavy afternoon storms and the occasional Bay of Bengal depression bringing serious flooding.\n\nThe monuments are largely unaffected — the caves at Dambulla are indoors and [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) is walkable in rain — but Sigiriya itself is not. The upper staircase closes in heavy rain and high wind, and the rock gets genuinely slippery. Losing the climb to weather is a real risk in these months and there is no refund for it.\n\nThe safari changes too. The reservoirs fill, the grass goes under water, and the herds disperse into the forest. Operators shift to Hurulu Eco Park, which holds animals year-round, and sightings become small scattered groups rather than [the Gathering](/sri-lanka/sigiriya/minneriya-elephant-gathering-guide).\n\nWhat you get in exchange is a green plain instead of a brown one, far fewer visitors, and the lowest prices of the year. For a monument-focused trip with flexible days, it is defensible. For a first visit built around the rock, it is a gamble.",
            tourCard: {
              slug: "sigiriya-dambulla-and-a-village-safari-day-trip-from-kandy-by-tuk-tuk",
              title: "Sigiriya, Dambulla and a Village Safari Day Trip from Kandy by Tuk-Tuk",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27.89",
              duration: "11 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375852/asiabylocals/tours/kandy-sigiriya-rock-dambulla-cave-temple-village-safari/img0.jpg",
            },
          },
          {
            title: "February to May: hot, dry-ish and quiet",
            icon: "sun",
            content: "February and March are the transition out of the monsoon and are genuinely good: the rain has largely stopped, the crowds of the August peak are months away, and the plain is still green from the wet season.\n\nApril is the hottest month of the year here, often 35C or more, and it brings the Sinhala and Tamil New Year in the middle of the month — the biggest holiday in the country, when Sri Lankans travel to family homes, small businesses close for several days, and domestic tourism spikes at exactly these sites.\n\nMay is the start of the good season, hot but drying, and prices have not yet moved.\n\nAcross all of these months the rule is the same and it is not optional: climb the rock at 7am. In April an 11am climb is genuinely dangerous for anyone not used to heat, and the site's own staff will tell you so.",
            tourCard: {
              slug: "private-sigiriya-rock-dambulla-caves-village-day-trip",
              title: "Private Sigiriya Rock, Dambulla Caves and Village Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 247",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
            },
          },
          {
            title: "Matching Sigiriya to the rest of your route",
            icon: "map",
            content: "Because Sigiriya's season is the inverse of Colombo's, the honest planning question is which half of the country you care about more.\n\nIf your trip is built around the west and south coasts — Colombo, Bentota, Galle, Mirissa — those are dry from December to March, and the cultural triangle in that window is workable rather than ideal: December and January still carry monsoon rain here, February and March are fine.\n\nIf your trip is in the southwest monsoon, May to September, the cultural triangle and the east coast are the right places to spend it, and this is when Sigiriya is at its best. A perfectly good Sri Lanka itinerary in July runs Negombo, Sigiriya, Kandy, Ella, and then east to Trincomalee rather than south.\n\nThe hill country — Kandy, Nuwara Eliya, Ella — sits between the two systems, catches some of both, and works in almost any month. It is the flexible part of any route.\n\nIf you have one week and no fixed dates, August gives you [the Gathering](/sri-lanka/sigiriya/minneriya-elephant-gathering-guide) and a dry cultural triangle. February gives you the whole island in reasonable shape with fewer people.",
            tourCard: {
              slug: "sigiriya-to-nuwara-eliya-guided-transfer-via-kandy-and-the-tea-country",
              title: "Sigiriya to Nuwara Eliya Guided Transfer via Kandy and the Tea Country",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.95",
              duration: "7 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375800/asiabylocals/tours/from-sigiriya-nuwara-eliya-transfer-with-sightseeing-stops/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "What is the best month to visit Sigiriya?", a: "August, if the elephant Gathering matters to you — the plain is dry and the Minneriya herds are at their peak. February or March if you want fewer people and still-reliable weather. Avoid October and November, when the northeast monsoon can close the rock." },
          { q: "Does Sigiriya have the same season as Colombo?", a: "No, the opposite. Colombo is on the southwest monsoon (wet May-September); Sigiriya is in the dry zone on the northeast side (wet October-January). Sigiriya is at its best exactly when the west coast is at its worst." },
          { q: "Can Sigiriya close because of weather?", a: "The upper staircase closes in heavy rain and high wind, and the rock becomes slippery. This is a real risk from October to January and there is no refund for it. Sections also close when hornet swarms are active, in any month." },
          { q: "How hot does it get at Sigiriya?", a: "This is the hottest part of Sri Lanka — regularly 32-36C in the afternoon, with April the peak. There is no shade on the rock above the frescoes, which is why the 7am climb is not a preference but the only sensible plan." },
          { q: "When can I see the Minneriya elephant gathering?", a: "Roughly June to September, peaking in August, when the shrinking reservoir exposes fresh grass. Outside those months the herds disperse and operators switch to Hurulu Eco Park, where sightings are smaller scattered groups." },
          { q: "Is April a bad time to visit Sigiriya?", a: "It is the hottest month, often 35C or more, and the Sinhala and Tamil New Year falls mid-month, closing many small businesses for several days and filling the sites with domestic visitors. Workable if you climb at 7am and plan around the holiday." },
          { q: "Is it worth visiting Sigiriya in the rainy season?", a: "For the monuments, yes — Dambulla is indoors and Polonnaruwa walks fine in rain, prices are lowest, and the plain is green. For the rock itself it is a gamble, because the upper staircase closes in bad weather and the safari is a normal one rather than the Gathering." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "What is the best month to visit Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "August, if the elephant Gathering matters to you — the plain is dry and the Minneriya herds are at their peak. February or March if you want fewer people and still-reliable weather. Avoid October and November, when the northeast monsoon can close the rock." } },
            { "@type": "Question", name: "Does Sigiriya have the same season as Colombo?", acceptedAnswer: { "@type": "Answer", text: "No, the opposite. Colombo is on the southwest monsoon (wet May-September); Sigiriya is in the dry zone on the northeast side (wet October-January). Sigiriya is at its best exactly when the west coast is at its worst." } },
            { "@type": "Question", name: "Can Sigiriya close because of weather?", acceptedAnswer: { "@type": "Answer", text: "The upper staircase closes in heavy rain and high wind, and the rock becomes slippery. This is a real risk from October to January and there is no refund for it. Sections also close when hornet swarms are active, in any month." } },
            { "@type": "Question", name: "How hot does it get at Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "This is the hottest part of Sri Lanka — regularly 32-36C in the afternoon, with April the peak. There is no shade on the rock above the frescoes, which is why the 7am climb is not a preference but the only sensible plan." } },
            { "@type": "Question", name: "When can I see the Minneriya elephant gathering?", acceptedAnswer: { "@type": "Answer", text: "Roughly June to September, peaking in August, when the shrinking reservoir exposes fresh grass. Outside those months the herds disperse and operators switch to Hurulu Eco Park, where sightings are smaller scattered groups." } },
            { "@type": "Question", name: "Is April a bad time to visit Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "It is the hottest month, often 35C or more, and the Sinhala and Tamil New Year falls mid-month, closing many small businesses for several days and filling the sites with domestic visitors. Workable if you climb at 7am and plan around the holiday." } },
            { "@type": "Question", name: "Is it worth visiting Sigiriya in the rainy season?", acceptedAnswer: { "@type": "Answer", text: "For the monuments, yes — Dambulla is indoors and Polonnaruwa walks fine in rain, prices are lowest, and the plain is green. For the rock itself it is a gamble, because the upper staircase closes in bad weather and the safari is a normal one rather than the Gathering." } },
          ],
        },
      };

    case "getting-around-sigiriya":
      return {
        title: "Getting Around Sigiriya and the Cultural Triangle",
        seoTitle: "Getting Around Sigiriya",
        description: "Distances, tuk-tuk fares, bike hire and driving times between Sigiriya, Dambulla, Polonnaruwa, Anuradhapura and the safari parks.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375972/asiabylocals/tours/sigiriya-to-kandy-transfer-with-temples-spice-garden-more/img0.jpg",
        fastFacts: [
          { icon: "map", label: "Sigiriya to Dambulla", value: "17 km, about 20 minutes" },
          { icon: "map", label: "Sigiriya to Polonnaruwa", value: "55 km, about 1 hour" },
          { icon: "map", label: "Sigiriya to Anuradhapura", value: "75 km, about 1.5 hours" },
          { icon: "map", label: "Sigiriya to Kandy", value: "90 km, about 2.5 hours" },
          { icon: "car", label: "Tuk-tuk, Sigiriya to Dambulla", value: "Roughly LKR 1,500-2,500" },
          { icon: "bike", label: "Bicycle hire", value: "A few dollars a day; the area is flat" },
        ],
        sections: [
          {
            title: "Getting Around Sigiriya and the Cultural Triangle",
            icon: "map",
            content: "The cultural triangle is the easiest part of Sri Lanka to move around, for one reason: it is flat. Unlike the hill country, where 80 kilometres takes three hours, distances here translate roughly into the times you would expect.\n\nSigiriya village itself is tiny — a road, some guesthouses, a few restaurants, and the rock. You can walk across it in fifteen minutes. Everything beyond it needs wheels.\n\nThe usable options are a tuk-tuk for short hops, a bicycle for the immediate area, and a car with driver for the day trips. There is a bus network but it is slow and does not serve the sites conveniently, which is unusual for Sri Lanka and reflects how spread out the monuments are.\n\nMost visitors here have a driver already, because the cultural triangle is normally reached as part of a longer route. If you do not, the guesthouses arrange tuk-tuks and drivers with no fuss, and the rates below are what a fair one looks like.",
            tourCard: {
              slug: "sigiriya-to-kandy-guided-transfer-with-dambulla-a-spice-garden",
              title: "Sigiriya to Kandy Guided Transfer with Dambulla, a Spice Garden and Matale",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.71",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375972/asiabylocals/tours/sigiriya-to-kandy-transfer-with-temples-spice-garden-more/img0.jpg",
            },
          },
          {
            title: "Tuk-tuks and what they should cost",
            icon: "car",
            content: "Meters are rare out here, so fares are agreed rather than metered. Agree before you get in, not at the destination.\n\nSigiriya village to the rock entrance is a few hundred rupees and is walkable anyway. Sigiriya to Pidurangala is short and cheap. Sigiriya to Dambulla is roughly LKR 1,500-2,500 one way, and a driver will usually offer to wait for you rather than make two trips.\n\nA half-day tuk-tuk hire around the immediate area runs roughly USD 15-25, and a full day USD 25-40. For Dambulla plus Pidurangala plus a village stop, that is good value and the driver becomes a de facto guide.\n\nRide-hailing apps have thin coverage here compared with Colombo or Kandy — do not count on one at 6am for the rock.\n\nFor anything beyond Dambulla, a car is the better vehicle. A tuk-tuk to [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) is two hours each way in an open box on a hot plain, and people who try it once do not repeat it.",
            tourCard: {
              slug: "sigiriya-to-kandy-artisan-trail-transfer-with-a-family-lunch",
              title: "Sigiriya to Kandy Artisan Trail Transfer with a Family Lunch",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39",
              duration: "4 hours 30 minutes",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375834/asiabylocals/tours/sigiriya-to-kandy-artisan-trail-cultural-transfer/img0.jpg",
            },
          },
          {
            title: "Bicycles, and why they work here",
            icon: "bike",
            content: "The plain is flat and the roads between Sigiriya, the rock, Pidurangala and the surrounding villages are quiet. Guesthouses rent bicycles for a few dollars a day and it is genuinely the nicest way to move around the immediate area, particularly early in the morning.\n\nThe route out to Pidurangala, through paddy and past the tank, takes twenty minutes and is one of the better small pleasures of a stay here.\n\n[Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) is the other place a bicycle changes the visit. The ancient city is spread over several kilometres with the clusters too far apart to walk comfortably and too close to be worth driving between. Bikes are hired at the entrance for a few dollars and almost everyone who cycles it says it was the right call.\n\nWhat to know: it is hot, there is little shade, and afternoon riding in the dry season is unpleasant. Ride before ten or after four, and carry more water than you think.",
            tourCard: {
              slug: "private-sigiriya-rock-dambulla-caves-village-day-trip",
              title: "Private Sigiriya Rock, Dambulla Caves and Village Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 247",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
            },
          },
          {
            title: "Driving times to everywhere",
            icon: "clock",
            content: "From Sigiriya: Dambulla 20 minutes, Pidurangala 5, Minneriya 30, Habarana 20, Kaudulla 45, [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) 1 hour, [Anuradhapura](/sri-lanka/sigiriya/anuradhapura-guide) 1.5 hours, Kandy 2.5 hours, Trincomalee 2.5 hours, Nuwara Eliya 5 hours, Colombo 4 hours, Ella 6 hours.\n\nThose are honest times on the flat. The moment a route enters the hills — Kandy, Nuwara Eliya, Ella — the arithmetic changes and distance stops predicting duration.\n\nA car with a driver runs roughly USD 55-75 a day including fuel, which for two or more people is close to what separate transfers cost and removes all the logistics of a multi-site day.\n\nThe efficient pattern for this area is to build the sightseeing into the transfer rather than day-tripping. Sigiriya to Kandy passes Dambulla, Matale's spice gardens and the craft workshops; Sigiriya to Nuwara Eliya crosses the whole middle of the island. Either turns a drive you were making anyway into the day's activity.",
            tourCard: {
              slug: "sigiriya-to-nuwara-eliya-guided-transfer-via-kandy-and-the-tea-country",
              title: "Sigiriya to Nuwara Eliya Guided Transfer via Kandy and the Tea Country",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 65.95",
              duration: "7 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375800/asiabylocals/tours/from-sigiriya-nuwara-eliya-transfer-with-sightseeing-stops/img0.jpg",
            },
          },
          {
            title: "Getting here, and getting out",
            icon: "map",
            content: "Colombo airport to Sigiriya is about four hours by road, and a lot of people do it on arrival day, which is a hard start after a long-haul flight. A night in Negombo, ten minutes from the airport, and the drive the next morning is the gentler version.\n\nThere is no railway station at Sigiriya. The nearest useful ones are Habarana and [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide), both served by the northern and eastern lines, but the services are infrequent and the stations are not close to the sites. Trains are not a practical way to do the cultural triangle.\n\nBuses run to Dambulla from Kandy and Colombo and are cheap, but Dambulla to Sigiriya then needs a local bus or tuk-tuk, and doing the sites this way costs most of a day.\n\nMoving on, the two natural directions are south to Kandy and the hill country, or east to Trincomalee for the beaches — the latter being the right call between May and September, when the east coast is dry and the south is not.\n\nLeaving Sigiriya, these run as guided transfers with stops rather than a straight drive: [Kandy with a city tour on arrival](/sri-lanka/sigiriya/sigiriya-to-kandy-transfer-with-a-kandy-city-tour-on-arrival), [Nuwara Eliya via Dambulla and a spice garden](/sri-lanka/sigiriya/sigiriya-to-nuwara-eliya-private-transfer-with-dambulla-and-a-spice), and [Ella via a Vedda village and the hill road](/sri-lanka/sigiriya/sigiriya-to-ella-private-transfer-via-a-vedda-village-and-the-hill-road).",
            tourCard: {
              slug: "wilpattu-jeep-safari-sunrise-or-sunset-game-drive",
              title: "Wilpattu Jeep Safari with Sunrise or Sunset Game Drive",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 36.93",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788369197/asiabylocals/tours/wilpattu-national-park-morning-or-afternoon-safari-2/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "How far is Sigiriya from Dambulla?", a: "About 17 km and twenty minutes. A tuk-tuk runs roughly LKR 1,500-2,500 one way, and drivers usually offer to wait rather than make two trips." },
          { q: "Do I need a car in the cultural triangle?", a: "For the day trips, yes — Polonnaruwa, Anuradhapura and the safari parks are all beyond comfortable tuk-tuk range. For Sigiriya village, Pidurangala and Dambulla, a tuk-tuk or a bicycle is enough." },
          { q: "Is Polonnaruwa better by bicycle?", a: "Yes. The site is spread over several kilometres with clusters too far to walk and too close to be worth driving between. Bikes are hired at the entrance for a few dollars, and the ground is flat." },
          { q: "Is there a train station at Sigiriya?", a: "No. Habarana and Polonnaruwa are the nearest, on the northern and eastern lines, but services are infrequent and the stations are not near the sites. The cultural triangle is not practical by train." },
          { q: "How long is Colombo airport to Sigiriya?", a: "About four hours by road. Doing it on arrival day after a long-haul flight is hard; a night in Negombo, ten minutes from the airport, then driving up the next morning is much gentler." },
          { q: "How much is a car and driver in this area?", a: "Roughly USD 55-75 a day including fuel and the driver's own costs. For two or more people that is close to what separate transfers cost, and it removes the logistics of a multi-site day." },
          { q: "Can I get around Sigiriya without a driver?", a: "Within the village and out to Pidurangala and Dambulla, yes — bicycles and tuk-tuks cover it. Beyond that the sites are too far apart and the buses too infrequent to be practical." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How far is Sigiriya from Dambulla?", acceptedAnswer: { "@type": "Answer", text: "About 17 km and twenty minutes. A tuk-tuk runs roughly LKR 1,500-2,500 one way, and drivers usually offer to wait rather than make two trips." } },
            { "@type": "Question", name: "Do I need a car in the cultural triangle?", acceptedAnswer: { "@type": "Answer", text: "For the day trips, yes — Polonnaruwa, Anuradhapura and the safari parks are all beyond comfortable tuk-tuk range. For Sigiriya village, Pidurangala and Dambulla, a tuk-tuk or a bicycle is enough." } },
            { "@type": "Question", name: "Is Polonnaruwa better by bicycle?", acceptedAnswer: { "@type": "Answer", text: "Yes. The site is spread over several kilometres with clusters too far to walk and too close to be worth driving between. Bikes are hired at the entrance for a few dollars, and the ground is flat." } },
            { "@type": "Question", name: "Is there a train station at Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "No. Habarana and Polonnaruwa are the nearest, on the northern and eastern lines, but services are infrequent and the stations are not near the sites. The cultural triangle is not practical by train." } },
            { "@type": "Question", name: "How long is Colombo airport to Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "About four hours by road. Doing it on arrival day after a long-haul flight is hard; a night in Negombo, ten minutes from the airport, then driving up the next morning is much gentler." } },
            { "@type": "Question", name: "How much is a car and driver in this area?", acceptedAnswer: { "@type": "Answer", text: "Roughly USD 55-75 a day including fuel and the driver's own costs. For two or more people that is close to what separate transfers cost, and it removes the logistics of a multi-site day." } },
            { "@type": "Question", name: "Can I get around Sigiriya without a driver?", acceptedAnswer: { "@type": "Answer", text: "Within the village and out to Pidurangala and Dambulla, yes — bicycles and tuk-tuks cover it. Beyond that the sites are too far apart and the buses too infrequent to be practical." } },
          ],
        },
      };

    case "best-polonnaruwa-tour-sigiriya":
      return {
        title: "Which Is the Best Polonnaruwa Tour from Sigiriya?",
        seoTitle: "Best Polonnaruwa Tour Sigiriya 2026",
        description: "A budget UNESCO and Ancient Lake tour, a private Dambulla Cave combo, a version with a sunset kayak ride, or a bicycle tour with Minneriya safari: an honest comparison of Polonnaruwa tours from Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-unesco-polonnaruwa-ancient-lake-heritage/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Polonnaruwa tour is a UNESCO and Ancient Lake heritage tour, since it covers the ancient capital's ruins and reservoir at the lowest price among the real options.",
            tourCard: { slug: "sigiriya-unesco-polonnaruwa-ancient-lake-heritage", title: "Sigiriya: UNESCO Polonnaruwa & Ancient Lake Heritage Tour", description: "A UNESCO heritage tour of Polonnaruwa and its Ancient Lake from Sigiriya.", price: "From $75", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-unesco-polonnaruwa-ancient-lake-heritage/img0/1600.webp" },
          },
          {
            title: "If you want it private with caves",
            content: "This version is a private day tour combining Dambulla Cave Temple with Polonnaruwa, worth it for travelers who want both UNESCO sites covered with their own vehicle and pace.",
            tourCard: { slug: "from-sigiriya-dambulla-cave-polonnaruwa-private", title: "From Sigiriya: Dambulla Cave & Polonnaruwa Private Day Tour", description: "A private day tour combining Dambulla Cave Temple and Polonnaruwa from Sigiriya.", price: "From $77", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-sigiriya-dambulla-cave-polonnaruwa-private/img0/1600.webp" },
          },
          {
            title: "If you want to end the day on the water",
            content: "This version pairs the Polonnaruwa city tour with a sunset kayak boat ride, worth it for travelers who want a relaxed, scenic finish to the day rather than heading straight back after the ruins.",
            tourCard: { slug: "sigiriya-polonnaruwa-city-tour-sunset-kayak-boat", title: "Sigiriya: Polonnaruwa City Tour & Sunset Kayak Boat Ride", description: "A Polonnaruwa city tour paired with a sunset kayak boat ride.", price: "From $77", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-polonnaruwa-city-tour-sunset-kayak-boat/img0/1600.webp" },
          },
          {
            title: "If you want to cycle and see wildlife",
            content: "This version covers the Polonnaruwa site by bicycle and adds a Minneriya National Park jeep safari, worth it for travelers who want a more active way to explore the ruins alongside elephant sightings.",
            tourCard: { slug: "sigiriyapolonnaruwa-site-bicycletourminneriyanp", title: "Sigiriya: Polonnaruwa Site Bicycle Tour, Minneriya NP Jeep Safari", description: "A bicycle tour of Polonnaruwa combined with a Minneriya National Park jeep safari.", price: "From $80", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriyapolonnaruwa-site-bicycletourminneriyanp/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Polonnaruwa is spread out enough that a bicycle genuinely helps cover the ruins more comfortably than walking, and most tours rent bikes on-site if yours doesn't include one. Unlike Anuradhapura, Polonnaruwa is treated more as a historical ruin than an active pilgrimage site, so the pace and dress code expectations are a bit more relaxed." },
        ],
        faqs: [
          { q: "What is the best Polonnaruwa tour from Sigiriya?", a: "A UNESCO and Ancient Lake heritage tour suits most visitors at the lowest price; go private with Dambulla Cave for a fuller day, or add a bicycle tour and Minneriya safari for more activity." },
          { q: "Is Polonnaruwa better explored by bicycle?", a: "Yes, the site is spread out enough that cycling covers the ruins more comfortably than walking, and most tours offer bike rental if yours doesn't include one." },
          { q: "Is Polonnaruwa an active pilgrimage site like Anuradhapura?", a: "No, it's treated more as a historical ruin, so the pace and dress code expectations are more relaxed than at Anuradhapura." },
        ],
      };

    case "polonnaruwa-guide":
      return {
        title: "Polonnaruwa: The Ancient City You Should Cycle, and the Gal Vihara",
        seoTitle: "Polonnaruwa Guide, Sri Lanka",
        description: "Sri Lanka's best-preserved ancient capital: the Royal Palace, the Vatadage, the Lankatilaka and four colossal Buddhas cut from one rock face.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375972/asiabylocals/tours/sigiriya-to-kandy-transfer-with-temples-spice-garden-more/img0.jpg",
        fastFacts: [
          { icon: "ticket", label: "Entry, foreign visitor", value: "Around USD 25, cash at the museum" },
          { icon: "clock", label: "Time needed", value: "3-4 hours; the site is several km across" },
          { icon: "bike", label: "Best way round", value: "Bicycle, hired at the entrance for a few dollars" },
          { icon: "info", label: "Capital from", value: "The 11th to the 13th century AD" },
          { icon: "landmark", label: "The highlight", value: "Gal Vihara — four Buddhas from one granite face" },
          { icon: "map", label: "From Sigiriya", value: "55 km, about an hour" },
        ],
        sections: [
          {
            title: "Polonnaruwa: The Ancient City You Should Cycle, and the Gal Vihara",
            icon: "landmark",
            content: "Polonnaruwa became the island's capital in the eleventh century after [Anuradhapura](/sri-lanka/sigiriya/anuradhapura-guide) fell to a Chola invasion, and it lasted about two hundred years. That short window matters, because it means the city was built more or less at once, to a plan, and then abandoned — which is why it is the most coherent and best-preserved of Sri Lanka's ancient capitals.\n\nParakramabahu I, who ruled from 1153 to 1186, is the reason most of it exists. He built a seven-storey palace, a religious quarter of extraordinary density, and the Parakrama Samudra — the Sea of Parakrama — a reservoir of 2,500 hectares that still irrigates the district today. His stated principle was that no drop of rain should reach the sea without serving people first, and the hydraulic engineering here is arguably more impressive than the architecture.\n\nFor a visitor the practical difference from Anuradhapura is scale and legibility. Anuradhapura is spread over forty square kilometres and is still an active pilgrimage city. Polonnaruwa is compact, walkable in clusters, and reads as a single place. If you have one morning for an ancient capital, this is the one.",
            tourCard: {
              slug: "sigiriya-to-kandy-guided-transfer-with-dambulla-a-spice-garden",
              title: "Sigiriya to Kandy Guided Transfer with Dambulla, a Spice Garden and Matale",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.71",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375972/asiabylocals/tours/sigiriya-to-kandy-transfer-with-temples-spice-garden-more/img0.jpg",
            },
          },
          {
            title: "What to see, in order",
            icon: "eye",
            content: "Start at the museum by the ticket office. It is small, well laid out, and the scale models of the buildings you are about to see standing in ruins make the rest of the morning make sense.\n\nThe Royal Palace group comes first: Parakramabahu's palace, three storeys of the original seven still standing with the beam holes for the upper floors visible in the brickwork, and next to it the Council Chamber with its carved elephant frieze and stone lions.\n\nThe Quadrangle is the densest and best part. The Vatadage is a circular relic house with four seated Buddhas facing the compass points and some of the finest stone carving in the country. Around it: the Thuparama, the only building on the site with its roof intact; the Hatadage and the Atadage, both former tooth-relic temples; and the Gal Potha, a stone book nine metres long inscribed with the achievements of Nissanka Malla, who was not shy about them.\n\nNorth of that, the Lankatilaka image house still has brick walls seventeen metres high framing a headless standing Buddha, and the Rankot Vihara is a 54-metre dagoba.\n\nAnd then the Gal Vihara.",
            tourCard: {
              slug: "private-sigiriya-rock-dambulla-caves-village-day-trip",
              title: "Private Sigiriya Rock, Dambulla Caves and Village Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 247",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
            },
          },
          {
            title: "The Gal Vihara",
            icon: "sparkles",
            content: "Four colossal Buddha figures cut from a single face of granite in the twelfth century: a seated Buddha in meditation, a smaller seated figure inside an artificial cavern, a seven-metre standing figure with its arms crossed, and a fourteen-metre reclining Buddha depicting the parinirvana.\n\nThey are, by common agreement, the finest sculpture in Sri Lanka, and the reason is not scale but competence. The stone was worked with an understanding of how granite's grain runs — the sculptors used the natural banding of the rock in the folds of the robe on the reclining figure, so the material does part of the work. The soles of the feet, the pillow under the head, the slight dip in the pillow where the head presses into it: this is fourteen metres of stone carved by someone who was paying attention.\n\nThe standing figure has been argued over for a century. The crossed arms are unusual and some scholars have suggested it is Ananda grieving at the Buddha's death rather than the Buddha himself; the current consensus leans back to the Buddha.\n\nShoes off on the platform, and it gets extremely hot — carry socks. Photography is fine; posing with your back to the figures is not.",
            tourCard: {
              slug: "sigiriya-to-kandy-artisan-trail-transfer-with-a-family-lunch",
              title: "Sigiriya to Kandy Artisan Trail Transfer with a Family Lunch",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 39",
              duration: "4 hours 30 minutes",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375834/asiabylocals/tours/sigiriya-to-kandy-artisan-trail-cultural-transfer/img0.jpg",
            },
          },
          {
            title: "Practicalities: bicycle, ticket, timing",
            icon: "bike",
            content: "Hire a bicycle. The site runs several kilometres north to south, the clusters are too far apart to walk between comfortably and too close to make driving pleasant, and the ground is dead flat. Bikes are a few dollars at the entrance and almost everyone who cycles it says it was the right call.\n\nEntry is around USD 25 for foreign visitors, bought at the museum rather than at the site gates, in cash. Sri Lankan nationals pay a fraction. Keep the ticket — it is checked at the northern clusters.\n\nGo early. There is very little shade between the groups, the plain is hot, and by midday cycling is unpleasant. Opening is around 7am and the first two hours are the best of the day.\n\nAllow three to four hours to do it properly. Two hours covers the palace and the quadrangle and misses the Gal Vihara, which would be a strange way to spend the morning.\n\nGuides wait at the ticket office. The site is poorly signed and a licensed guide is worth more here than at Sigiriya; agree a price first, around USD 15-25.\n\nThere are toilets at the museum and almost nowhere else. Carry water.",
            tourCard: {
              slug: "sigiriya-dambulla-and-a-village-safari-day-trip-from-kandy-by-tuk-tuk",
              title: "Sigiriya, Dambulla and a Village Safari Day Trip from Kandy by Tuk-Tuk",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27.89",
              duration: "11 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375852/asiabylocals/tours/kandy-sigiriya-rock-dambulla-cave-temple-village-safari/img0.jpg",
            },
          },
          {
            title: "Polonnaruwa or Anuradhapura?",
            icon: "info",
            content: "This is the question everybody asks and the answer depends on what you want.\n\nPolonnaruwa is later, smaller, better preserved and easier to understand. It is cyclable in a morning, the sculpture is better, and it does not require any background knowledge to be impressive. If you have one visit, take this one.\n\n[Anuradhapura](/sri-lanka/sigiriya/anuradhapura-guide) is older by more than a thousand years — capital from the fourth century BC — and it is a working religious city rather than a ruin. The dagobas there are still whitewashed and in use, the Sri Maha Bodhi grew from a cutting of the tree the Buddha sat under and has been tended without a break since the third century BC, and pilgrims in white outnumber tourists on any given day. It is spread over forty square kilometres and needs a full day and a guide to make sense.\n\nThe honest split: Polonnaruwa if you are interested in what was built; Anuradhapura if you are interested in what is still believed. Travellers with two days in the cultural triangle usually do Polonnaruwa. Travellers with three should do both, and put Anuradhapura second.",
            tourCard: {
              slug: "minneriya-or-hurulu-eco-park-elephant-safari-from-dambulla",
              title: "Minneriya or Hurulu Eco Park Elephant Safari from Dambulla with Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 130",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "How much does Polonnaruwa cost to enter?", a: "Around USD 25 for foreign visitors, bought in cash at the museum by the entrance rather than at the site gates. Keep the ticket — it is checked again at the northern clusters." },
          { q: "How long do you need at Polonnaruwa?", a: "Three to four hours to do it properly. Two hours covers the Royal Palace and the Quadrangle but misses the Gal Vihara at the northern end, which is the best thing on the site." },
          { q: "Should I cycle Polonnaruwa?", a: "Yes. The site runs several kilometres, the clusters are too far to walk comfortably and too close to enjoy driving between, and the ground is flat. Bicycles are a few dollars at the entrance." },
          { q: "What is the Gal Vihara?", a: "Four colossal twelfth-century Buddha figures cut from a single granite face: two seated, one standing at seven metres, and a fourteen-metre reclining figure. It is widely considered the finest sculpture in Sri Lanka. Shoes off on the platform, and take socks — the stone is very hot." },
          { q: "Polonnaruwa or Anuradhapura — which is better?", a: "Polonnaruwa if you have one morning: compact, better preserved, better sculpture, easy to understand. Anuradhapura if you have a full day and an interest in living Buddhism — it is a thousand years older, forty square kilometres, and still an active pilgrimage city." },
          { q: "How far is Polonnaruwa from Sigiriya?", a: "About 55 km and an hour on flat road, which makes it a comfortable half-day trip from a Sigiriya, Dambulla or Habarana base." },
          { q: "Is Polonnaruwa worth it if I have already seen Sigiriya?", a: "Yes — they are different things. Sigiriya is a single fortified rock and a palace; Polonnaruwa is an entire planned capital with its religious quarter, palace, hydraulics and sculpture intact enough to read. Most people who do both rate Polonnaruwa the more rewarding half-day." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How much does Polonnaruwa cost to enter?", acceptedAnswer: { "@type": "Answer", text: "Around USD 25 for foreign visitors, bought in cash at the museum by the entrance rather than at the site gates. Keep the ticket — it is checked again at the northern clusters." } },
            { "@type": "Question", name: "How long do you need at Polonnaruwa?", acceptedAnswer: { "@type": "Answer", text: "Three to four hours to do it properly. Two hours covers the Royal Palace and the Quadrangle but misses the Gal Vihara at the northern end, which is the best thing on the site." } },
            { "@type": "Question", name: "Should I cycle Polonnaruwa?", acceptedAnswer: { "@type": "Answer", text: "Yes. The site runs several kilometres, the clusters are too far to walk comfortably and too close to enjoy driving between, and the ground is flat. Bicycles are a few dollars at the entrance." } },
            { "@type": "Question", name: "What is the Gal Vihara?", acceptedAnswer: { "@type": "Answer", text: "Four colossal twelfth-century Buddha figures cut from a single granite face: two seated, one standing at seven metres, and a fourteen-metre reclining figure. It is widely considered the finest sculpture in Sri Lanka. Shoes off on the platform, and take socks — the stone is very hot." } },
            { "@type": "Question", name: "Polonnaruwa or Anuradhapura — which is better?", acceptedAnswer: { "@type": "Answer", text: "Polonnaruwa if you have one morning: compact, better preserved, better sculpture, easy to understand. Anuradhapura if you have a full day and an interest in living Buddhism — it is a thousand years older, forty square kilometres, and still an active pilgrimage city." } },
            { "@type": "Question", name: "How far is Polonnaruwa from Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "About 55 km and an hour on flat road, which makes it a comfortable half-day trip from a Sigiriya, Dambulla or Habarana base." } },
            { "@type": "Question", name: "Is Polonnaruwa worth it if I have already seen Sigiriya?", acceptedAnswer: { "@type": "Answer", text: "Yes — they are different things. Sigiriya is a single fortified rock and a palace; Polonnaruwa is an entire planned capital with its religious quarter, palace, hydraulics and sculpture intact enough to read. Most people who do both rate Polonnaruwa the more rewarding half-day." } },
          ],
        },
      };

    case "best-anuradhapura-tour-sigiriya":
      return {
        title: "Which Is the Best Anuradhapura Tour from Sigiriya?",
        seoTitle: "Best Anuradhapura Tour Sigiriya 2026",
        description: "A budget private Sacred City pilgrimage, a guided tour, a Polonnaruwa combo, or a version adding Minneriya safari: an honest comparison of Anuradhapura tours from Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-sigiriya-private-anuradhapura-sacred-city/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Anuradhapura tour is a private Sacred City pilgrimage, since it covers Sri Lanka's oldest capital and its great dagobas at the lowest price among the real options.",
            tourCard: { slug: "from-sigiriya-private-anuradhapura-sacred-city", title: "From Sigiriya: Private Anuradhapura Sacred City Pilgrimage", description: "A private pilgrimage tour of Anuradhapura's Sacred City from Sigiriya.", price: "From $95", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-sigiriya-private-anuradhapura-sacred-city/img0/1600.webp" },
          },
          {
            title: "If you want a shared guided tour",
            content: "This version is a guided tour with a shared group, worth it for travelers who want a knowledgeable guide explaining the site's history without the cost of a fully private booking.",
            tourCard: { slug: "from-sigiriya-anuradhapura-sacred-city-tour-with", title: "From Sigiriya: Anuradhapura Sacred City Tour With a Guide", description: "A guided Anuradhapura Sacred City tour from Sigiriya.", price: "From $96", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-sigiriya-anuradhapura-sacred-city-tour-with/img0/1600.webp" },
          },
          {
            title: "If you want Polonnaruwa added",
            content: "This version covers both Anuradhapura and Polonnaruwa in a single full day, worth it for travelers who want to compare Sri Lanka's two ancient capitals in one trip.",
            tourCard: { slug: "sigiriya-to-anuradhapura-polonnaruwa-full-day-tour", title: "Sigiriya to Anuradhapura & Polonnaruwa: Full Day Tour", description: "A full-day tour covering Anuradhapura and Polonnaruwa from Sigiriya.", price: "From $144", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-to-anuradhapura-polonnaruwa-full-day-tour/img0/1600.webp" },
          },
          {
            title: "If you want wildlife added",
            content: "This version pairs Anuradhapura with a Minneriya safari adventure, worth it for travelers who want elephant sightings alongside the ancient city sightseeing.",
            tourCard: { slug: "from-sigiriyaanuradhapura-city-minneriya", title: "From Sigiriya: Anuradhapura City & Minneriya Adventure Safari", description: "A tour combining Anuradhapura with a Minneriya safari adventure.", price: "From $198", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/from-sigiriyaanuradhapura-city-minneriya/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Anuradhapura is still a living pilgrimage city, not simply a ruin, so the great dagobas are whitewashed and actively used, with pilgrims in white circling them daily, which means it rewards a slower, more respectful visit than a quick photo stop. White clothing is customary, and shoulders and knees must be covered with bare feet required inside shrines, so dress accordingly before you go." },
        ],
        faqs: [
          { q: "What is the best Anuradhapura tour from Sigiriya?", a: "A private Sacred City pilgrimage suits most visitors at the lowest price; go for a shared guided tour on a budget, or add Polonnaruwa or a Minneriya safari for a fuller day." },
          { q: "Is Anuradhapura a ruin or an active site?", a: "It's a living pilgrimage city, not simply a ruin; the great dagobas are whitewashed and in active use, with pilgrims circling them daily." },
          { q: "What should I wear to Anuradhapura?", a: "White clothing is customary, with shoulders and knees covered and bare feet required inside shrines." },
        ],
      };

    case "anuradhapura-guide":
      return {
        title: "Anuradhapura: A Living Pilgrimage City, Not a Ruin",
        seoTitle: "Anuradhapura Guide, Sri Lanka",
        description: "Sri Lanka's oldest capital: the Sri Maha Bodhi, the great dagobas, what to wear, and why Anuradhapura needs a full day and a guide.",
        heroImage: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375852/asiabylocals/tours/kandy-sigiriya-rock-dambulla-cave-temple-village-safari/img0.jpg",
        fastFacts: [
          { icon: "ticket", label: "Entry, foreign visitor", value: "Around USD 25, cash" },
          { icon: "clock", label: "Time needed", value: "A full day; the site covers ~40 km2" },
          { icon: "info", label: "Capital from", value: "4th century BC, for over 1,000 years" },
          { icon: "landmark", label: "Sri Maha Bodhi", value: "Planted 3rd century BC — oldest documented tree on earth" },
          { icon: "shirt", label: "Dress", value: "White is customary; shoulders and knees covered, barefoot in shrines" },
          { icon: "map", label: "From Sigiriya", value: "75 km, about 1.5 hours" },
        ],
        sections: [
          {
            title: "Anuradhapura: A Living Pilgrimage City, Not a Ruin",
            icon: "landmark",
            content: "Anuradhapura was the capital of Sri Lanka from the fourth century BC until the eleventh century AD — over a thousand years, which makes it one of the longest continuously inhabited capitals in the ancient world. At its height it was a city of monasteries and reservoirs supporting tens of thousands of monks.\n\nThe crucial thing to understand before visiting is that it is not a ruin in the way [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) is. The great dagobas are whitewashed, in use, and circled daily by pilgrims in white. The Sri Maha Bodhi has an unbroken chain of custodianship going back over two thousand years. On a poya day the site holds tens of thousands of Sri Lankans who are not there to look at anything.\n\nThat changes how you should visit. Anuradhapura rewards a slower, quieter approach than the other cultural triangle sites, and it punishes the tick-list one. Visitors who arrive with two hours and a camera generally leave saying it was less impressive than Polonnaruwa, which is true only in the sense that a cathedral during mass is less photogenic than an empty one.\n\nIt is spread over about forty square kilometres and needs a vehicle between clusters, a full day, and ideally a guide.",
            tourCard: {
              slug: "sigiriya-dambulla-and-a-village-safari-day-trip-from-kandy-by-tuk-tuk",
              title: "Sigiriya, Dambulla and a Village Safari Day Trip from Kandy by Tuk-Tuk",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 27.89",
              duration: "11 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375852/asiabylocals/tours/kandy-sigiriya-rock-dambulla-cave-temple-village-safari/img0.jpg",
            },
          },
          {
            title: "The Sri Maha Bodhi",
            icon: "sparkles",
            content: "The single most important thing in the city, and the one most likely to underwhelm a visitor who does not know what they are looking at.\n\nIt is a tree. Specifically, it grew from a cutting of the Bodhi tree at Bodh Gaya under which the Buddha attained enlightenment, brought to Sri Lanka in the third century BC by Sanghamitta, daughter of the Indian emperor Ashoka. It has been tended continuously ever since, which makes it the oldest tree in the world with a written planting record — over 2,300 years of documented care.\n\nThe tree itself is now supported on gold-plated props behind a railing and is not visually dramatic. What is dramatic is everything around it: hundreds of pilgrims in white, oil lamps, offerings of lotus flowers laid in rows, and a quiet that is genuinely unusual for a site this busy.\n\nGo in the early morning or at dusk. Wear white if you have it — not required for visitors but customary and appreciated. Shoulders and knees covered, shoes and hats off well before the enclosure, and the stone gets extremely hot, so socks matter here more than anywhere.",
            tourCard: {
              slug: "minneriya-or-hurulu-eco-park-elephant-safari-from-dambulla",
              title: "Minneriya or Hurulu Eco Park Elephant Safari from Dambulla with Transfers",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 130",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375750/asiabylocals/tours/dambulla-all-inclusive-safari-in-minneriya-with-transfers/img0.jpg",
            },
          },
          {
            title: "The great dagobas",
            icon: "landmark",
            content: "Three enormous stupas anchor the city, and their scale is difficult to convey.\n\nRuwanwelisaya, built by King Dutugemunu in the second century BC, is 103 metres high and whitewashed brilliant white. It is the most actively worshipped of the three, ringed by a wall of stone elephants, and on any evening there are hundreds of people circling it.\n\nJetavanaramaya, third century AD, is brick and unrendered, a deep red-brown mass 122 metres high. When it was completed it was the third tallest structure in the world after two of the Egyptian pyramids, and it remains the largest brick structure ever built — an estimated 93 million bricks.\n\nAbhayagiri, also brick, was the centre of a monastery of five thousand monks and a rival to the orthodox Mahavihara school. The Samadhi Buddha statue nearby, fourth century, is one of the most admired sculptures in the country; Nehru is said to have carried a photograph of it in prison.\n\nBetween them are the Twin Ponds, the Moonstone at Mahasen's Palace — the finest carved moonstone in Sri Lanka — and Isurumuniya with its rock-cut lovers.",
            tourCard: {
              slug: "all-inclusive-sigiriya-rock-and-dambulla-cave-temple-day-tour-from-kandy",
              title: "All-Inclusive Sigiriya Rock and Dambulla Cave Temple Day Tour from Kandy",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 110.5",
              duration: "10 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375904/asiabylocals/tours/kandy-all-inclusive-sigiriya-rock-dambulla-cave-temple/img0.jpg",
            },
          },
          {
            title: "Practicalities, and behaving well",
            icon: "info",
            content: "Entry is around USD 25 for foreign visitors, cash. The ticket covers most but not all of the site — the Sri Maha Bodhi enclosure and Isurumuniya charge separately, which surprises people.\n\nThe clusters are kilometres apart. A tuk-tuk hired for the day, roughly USD 25-40, is the practical solution; bicycles work for the fit and early, but this is the hottest part of the country and the distances are real.\n\nThis is an active religious site and the dress rules are enforced, not suggested. Shoulders and knees covered for men and women. Shoes and hats off at every shrine, and often well before the entrance — follow what the pilgrims are doing. White clothing is customary. Never turn your back to a Buddha image for a photograph.\n\nOn poya days the city fills with tens of thousands of pilgrims. It is extraordinary and it is not a day for efficient sightseeing.\n\nA guide is worth more here than anywhere else in the cultural triangle. Almost nothing is signed, the site is enormous, and without one you will drive past most of it.",
            tourCard: {
              slug: "private-sigiriya-rock-dambulla-caves-village-day-trip",
              title: "Private Sigiriya Rock, Dambulla Caves and Village Day Trip",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 247",
              duration: "Full day",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788368803/asiabylocals/tours/from-riu-hotel-sigiriya-dambulla-private-day-trip-all-inc/img0.jpg",
            },
          },
          {
            title: "How to fit it in",
            icon: "map",
            content: "Anuradhapura is 75 kilometres from Sigiriya, about ninety minutes, which makes it a long day trip from a cultural triangle base rather than a comfortable one. It is doable and it is what most people do.\n\nThe better version, if you have the nights, is to sleep in Anuradhapura and see the city at dawn and dusk — the two hours when it is cool, the light is good, and the pilgrims are out. Midday here is punishing and the site is largely unshaded.\n\nIf you are heading north or to the east coast afterwards, Anuradhapura sits naturally on the route and works as a stop rather than a detour. Wilpattu, Sri Lanka's largest national park, is an hour west and pairs with it well for anyone who wants leopards and does not mind low odds.\n\nIf you only have two days in the cultural triangle, the honest advice is to do Sigiriya, Dambulla, [Polonnaruwa](/sri-lanka/sigiriya/polonnaruwa-guide) and a safari, and leave Anuradhapura for a return trip. It is too significant to squeeze into an afternoon, and squeezing it is how people end up thinking it was just some big white domes.",
            tourCard: {
              slug: "sigiriya-to-kandy-guided-transfer-with-dambulla-a-spice-garden",
              title: "Sigiriya to Kandy Guided Transfer with Dambulla, a Spice Garden and Matale",
              description: "Bookable directly through AsiaByLocals, with a verified local operator.",
              price: "From USD 57.71",
              duration: "5 hours",
              image: "https://res.cloudinary.com/dx2fxyaft/image/upload/v1788375972/asiabylocals/tours/sigiriya-to-kandy-transfer-with-temples-spice-garden-more/img0.jpg",
            },
          },
        ],
        faqs: [
          { q: "How long do you need in Anuradhapura?", a: "A full day. The site covers around forty square kilometres with clusters kilometres apart, and it is a working pilgrimage city rather than a compact ruin. Two hours is enough to see three dagobas and miss the point." },
          { q: "What is the Sri Maha Bodhi?", a: "A tree grown from a cutting of the Bodhi tree at Bodh Gaya, brought to Sri Lanka in the third century BC and tended continuously since — the oldest tree in the world with a documented planting date. Visually modest; the atmosphere of worship around it is the reason to come." },
          { q: "Polonnaruwa or Anuradhapura?", a: "Polonnaruwa if you have one morning — compact, better preserved, better sculpture. Anuradhapura if you have a full day and an interest in living Buddhism. With three days in the cultural triangle, do both and put Anuradhapura second." },
          { q: "What should I wear in Anuradhapura?", a: "Shoulders and knees covered, for men and women, and this is enforced. Shoes and hats come off at every shrine and often well before it. White clothing is customary and appreciated. Take socks — the stone gets extremely hot." },
          { q: "How much does Anuradhapura cost?", a: "Around USD 25 for foreign visitors, in cash. Note the ticket does not cover everything: the Sri Maha Bodhi enclosure and Isurumuniya charge separately, which catches people out." },
          { q: "Do I need a guide at Anuradhapura?", a: "More than anywhere else in the cultural triangle. The site is enormous, almost nothing is signed, and without a guide you will drive past most of what matters. Licensed guides wait at the entrance; agree a price first." },
          { q: "How do I get around Anuradhapura?", a: "A tuk-tuk hired for the day, roughly USD 25-40, is the practical answer — the clusters are kilometres apart. Bicycles work for the fit and early, but this is the hottest part of Sri Lanka and there is little shade." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How long do you need in Anuradhapura?", acceptedAnswer: { "@type": "Answer", text: "A full day. The site covers around forty square kilometres with clusters kilometres apart, and it is a working pilgrimage city rather than a compact ruin. Two hours is enough to see three dagobas and miss the point." } },
            { "@type": "Question", name: "What is the Sri Maha Bodhi?", acceptedAnswer: { "@type": "Answer", text: "A tree grown from a cutting of the Bodhi tree at Bodh Gaya, brought to Sri Lanka in the third century BC and tended continuously since — the oldest tree in the world with a documented planting date. Visually modest; the atmosphere of worship around it is the reason to come." } },
            { "@type": "Question", name: "Polonnaruwa or Anuradhapura?", acceptedAnswer: { "@type": "Answer", text: "Polonnaruwa if you have one morning — compact, better preserved, better sculpture. Anuradhapura if you have a full day and an interest in living Buddhism. With three days in the cultural triangle, do both and put Anuradhapura second." } },
            { "@type": "Question", name: "What should I wear in Anuradhapura?", acceptedAnswer: { "@type": "Answer", text: "Shoulders and knees covered, for men and women, and this is enforced. Shoes and hats come off at every shrine and often well before it. White clothing is customary and appreciated. Take socks — the stone gets extremely hot." } },
            { "@type": "Question", name: "How much does Anuradhapura cost?", acceptedAnswer: { "@type": "Answer", text: "Around USD 25 for foreign visitors, in cash. Note the ticket does not cover everything: the Sri Maha Bodhi enclosure and Isurumuniya charge separately, which catches people out." } },
            { "@type": "Question", name: "Do I need a guide at Anuradhapura?", acceptedAnswer: { "@type": "Answer", text: "More than anywhere else in the cultural triangle. The site is enormous, almost nothing is signed, and without a guide you will drive past most of what matters. Licensed guides wait at the entrance; agree a price first." } },
            { "@type": "Question", name: "How do I get around Anuradhapura?", acceptedAnswer: { "@type": "Answer", text: "A tuk-tuk hired for the day, roughly USD 25-40, is the practical answer — the clusters are kilometres apart. Bicycles work for the fit and early, but this is the hottest part of Sri Lanka and there is little shade." } },
          ],
        },
      };

    case "best-minneriya-safari-tour-sigiriya":
      return {
        title: "Which Is the Best Minneriya Safari Tour from Sigiriya?",
        seoTitle: "Best Minneriya Safari Tour Sigiriya 2026: Honest Comparison",
        description: "A private elephant safari, a budget eco jeep version, a shared safari with pickup, or a fixed morning/evening slot: an honest comparison of Minneriya National Park safari tours from Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1401512/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Minneriya safari is a private elephant-focused eco jeep safari, since it's genuinely private (your own jeep and pace) without paying luxury-tier prices, and Minneriya's famous 'Gathering' means elephant sightings are reliable in season.",
            tourCard: { slug: "sigiriya-private-elephant-safari-minneriya", title: "Sigiriya: Private Elephant Safari Minneriya & Kaudulla, Eco", description: "A private eco jeep safari focused on elephant sightings in Minneriya or Kaudulla.", price: "From $26", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1401512/img0/1600.webp" },
          },
          {
            title: "Cheapest: Shared Safari",
            content: "Splitting the jeep with other travelers brings the price down further, worth it for budget-conscious visitors who don't mind sharing the vehicle for a shorter window in the park.",
            tourCard: { slug: "sigiriya-minneriya-national-park-shared-safari", title: "Sigiriya: Minneriya National Park Shared Safari", description: "A budget shared safari in Minneriya National Park.", price: "From $37", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1364054/img0/1600.webp" },
          },
          {
            title: "If you want a fixed morning or evening slot",
            content: "This version locks in a specific morning or evening departure, worth it if you want to plan around the times elephants are most active rather than a flexible pickup window.",
            tourCard: { slug: "minneriya-national-park-morning-or-evening-safari", title: "Minneriya National Park: Morning or Evening Safari", description: "A fixed morning or evening safari slot in Minneriya National Park.", price: "From $49", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-514056/img0/1600.webp" },
          },
          {
            title: "If you want it combined with Sigiriya Rock",
            content: "This version pairs the Minneriya safari with the Sigiriya Lion Rock hike in one booking, worth it for travelers who want to cover both of the area's headline attractions in a single day without arranging transport twice.",
            tourCard: { slug: "sigiriya-rock-safari-guided-tour", title: "Sigiriya Lion Rock Hike & Minneriya National Park Safari", description: "A combined tour covering the Sigiriya Lion Rock hike and a Minneriya National Park safari.", price: "From $60", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1433780/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Minneriya's famous elephant 'Gathering' is seasonal, roughly the dry months, so numbers vary by time of year; ask your operator whether Minneriya or the nearby Kaudulla park currently has better sightings. Morning safaris tend to be cooler and quieter than afternoon ones." },
        ],
        faqs: [
          { q: "What is the best Minneriya safari tour from Sigiriya?", a: "A private eco jeep safari suits most visitors; a shared safari is the budget option, and a fixed morning/evening slot suits travelers who want peak elephant activity." },
          { q: "Is Minneriya or Kaudulla better for elephants?", a: "It depends on the season; ask your operator which park currently has the most reliable sightings." },
          { q: "Can I combine the Minneriya safari with Sigiriya Rock?", a: "Yes, combined tours cover both the Sigiriya Lion Rock hike and a Minneriya safari in one booking." },
        ],
      };

    case "best-trincomalee-tour-sigiriya":
      return {
        title: "Which Is the Best Trincomalee Tour from Sigiriya?",
        seoTitle: "Best Trincomalee Tour Sigiriya 2026: Real Options",
        description: "A budget heritage and wildlife tour, a kayaking and floating restaurant version, a Minneriya safari combo, or a private transfer — which Trincomalee tour from Sigiriya to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1241747/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best pick is the **guided heritage and wildlife tour** — it covers Trincomalee's temples and coastal scenery at a reasonable price without needing a separate transfer booking.",
            tourCard: { slug: "from-sigiriya-trincomalee-guided-heritage", title: "From Sigiriya: Trincomalee Guided Heritage & Wildlife Tour", description: "A guided heritage and wildlife tour from Sigiriya to Trincomalee.", price: "From $134", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1241747/img0/1600.webp" },
          },
          {
            title: "If you want kayaking added",
            content: "This version adds kayaking and a floating restaurant stop to the trip, worth it for travelers who want an active, on-the-water experience beyond the standard temple and beach sightseeing.",
            tourCard: { slug: "sigiriya-to-trincomalee-kayaking-floating", title: "Sigiriya to Trincomalee: Kayaking & Floating Restaurant Tour", description: "A Trincomalee tour from Sigiriya with kayaking and a floating restaurant stop.", price: "From $119", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1241747/img0/1600.webp" },
          },
          {
            title: "If you want a Minneriya safari combo",
            content: "This version pairs Trincomalee with a Minneriya National Park safari and a drop-off, worth it for travelers who want wildlife viewing built into the coastal trip.",
            tourCard: { slug: "sigiriya-minneriya-national-park-safari", title: "Sigiriya: Minneriya National Park Safari & Trincomalee Drop", description: "A Minneriya National Park safari combined with a drop-off at Trincomalee.", price: "From $193", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1241747/img0/1600.webp" },
          },
          {
            title: "If you just need a direct transfer",
            content: "A private city-to-city transfer skips the guided sightseeing entirely, worth it for travelers who already have plans in Trincomalee and just need reliable transport there.",
            tourCard: { slug: "sigiriya-city-to-trincomalee-city-private-transfer", title: "Sigiriya City to Trincomalee City Private Transfer", description: "A private transfer from Sigiriya to Trincomalee.", price: "From $136", duration: "Flexible", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1241747/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Trincomalee sits on Sri Lanka's east coast, genuinely different in character from the inland Cultural Triangle ruins at Sigiriya, Polonnaruwa, and Anuradhapura, so it's worth the long day trip for coastal variety. Budget a full day given the distance rather than combining it with other inland sightseeing." },
        ],
        faqs: [
          { q: "What is the best Trincomalee tour from Sigiriya?", a: "The guided heritage and wildlife tour suits most visitors, covering temples and coastal scenery at a reasonable price." },
          { q: "How far is Trincomalee from Sigiriya?", a: "Far enough that it's a long day trip, typically around 12 hours round trip." },
          { q: "Can I combine Trincomalee with a wildlife safari?", a: "Yes, some tours pair the coastal trip with a Minneriya National Park safari." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Trincomalee tour from Sigiriya?", "acceptedAnswer": { "@type": "Answer", "text": "The guided heritage and wildlife tour suits most visitors." } },
            { "@type": "Question", "name": "How far is Trincomalee from Sigiriya?", "acceptedAnswer": { "@type": "Answer", "text": "Far enough that it's a long day trip, around 12 hours round trip." } },
            { "@type": "Question", "name": "Can I combine Trincomalee with a wildlife safari?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, with a Minneriya National Park safari." } },
          ],
        },
      };

    case "best-hurulu-eco-park-safari-tour-sigiriya":
      return {
        title: "Which Is the Best Hurulu Eco Park Safari from Sigiriya?",
        seoTitle: "Best Hurulu Eco Park Safari Sigiriya 2026: Real Options",
        description: "A budget private safari with tickets included, an ethical guided version, or a combo with Ritigala jungle hike — which Hurulu Eco Park safari from Sigiriya to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-668223/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best pick is the **private safari with tickets included** — it's the most affordable way to see Hurulu's genuinely quieter, less crowded elephant safari compared to Minneriya or Kaudulla.",
            tourCard: { slug: "hurulu-eco-park-private-safari-frm-sigiriya", title: "Hurulu Eco Park Private safari Frm Sigiriya tickets included", description: "A private Hurulu Eco Park safari from Sigiriya with tickets included.", price: "From $41", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-668223/img0/1600.webp" },
          },
          {
            title: "If ethical practices are the priority",
            content: "This version is marketed specifically around ethical safari practices with a dedicated guide, worth it for travelers who want assurance on animal welfare standards during the drive.",
            tourCard: { slug: "sigiriya-ethical-hurulu-elephant-safari-with-guide", title: "Sigiriya: Ethical Hurulu Elephant Safari With Guide", description: "An ethically-focused Hurulu elephant safari from Sigiriya with a dedicated guide.", price: "From $75", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-668223/img0/1600.webp" },
          },
          {
            title: "If you want all fees bundled in",
            content: "A private jeep safari with all fees included avoids separate charges at the gate, worth it for travelers who'd rather know the total cost upfront.",
            tourCard: { slug: "hurulu-eco-park-private-jeep-safari-sigiriya-all", title: "Hurulu Eco Park Private Jeep Safari Sigiriya - All fees", description: "A private jeep safari at Hurulu Eco Park with all fees included.", price: "From $93", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-668223/img0/1600.webp" },
          },
          {
            title: "If you want a jungle hike added",
            content: "This version pairs the Hurulu safari with a Ritigala jungle hike, worth it for travelers who want an active, off-the-beaten-path addition to the standard jeep drive.",
            tourCard: { slug: "from-sigiriya-hurulu-eco-park-safari-ritigala", title: "From Sigiriya: Hurulu Eco Park Safari & Ritigala Jungle Hike", description: "A Hurulu Eco Park safari combined with a Ritigala jungle hike.", price: "From $94", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-668223/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Hurulu Eco Park sees genuinely fewer tourist jeeps than the more famous Minneriya and Kaudulla parks, giving a quieter safari experience, though sightings can be less concentrated since elephants aren't drawn to a single 'Gathering' spot the way they are at Minneriya." },
        ],
        faqs: [
          { q: "What is the best Hurulu Eco Park safari from Sigiriya?", a: "A private safari with tickets included suits most visitors wanting an affordable, quieter alternative to Minneriya or Kaudulla." },
          { q: "Is Hurulu Eco Park quieter than Minneriya or Kaudulla?", a: "Yes, it sees genuinely fewer tourist jeeps, giving a calmer safari experience." },
          { q: "Can I combine Hurulu with a jungle hike?", a: "Yes, some tours pair the safari with a Ritigala jungle hike." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Hurulu Eco Park safari from Sigiriya?", "acceptedAnswer": { "@type": "Answer", "text": "A private safari with tickets included suits most visitors." } },
            { "@type": "Question", "name": "Is Hurulu Eco Park quieter than Minneriya or Kaudulla?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, it sees genuinely fewer tourist jeeps." } },
            { "@type": "Question", "name": "Can I combine Hurulu with a jungle hike?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, with a Ritigala jungle hike." } },
          ],
        },
      };

    case "best-kaudulla-safari-tour-sigiriya":
      return {
        title: "Which Is the Best Kaudulla National Park Safari from Sigiriya?",
        seoTitle: "Best Kaudulla Safari Tour Sigiriya 2026: Real Options",
        description: "A budget jeep safari, a half-day private version, a flexible Minneriya-or-Kaudulla option, or a village tour combo — which Kaudulla safari from Sigiriya to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-860098/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best pick is the **budget Kaudulla National Park elephant jeep safari** — it's an affordable way to see the same large-herd elephant sightings as Minneriya's famous 'Gathering' with noticeably fewer jeeps.",
            tourCard: { slug: "sigiriya-rock-kaudulla-guided-tour", title: "From Sigiriya: Kaudulla National Park Elephant Jeep Safari", description: "A budget elephant jeep safari to Kaudulla National Park from Sigiriya.", price: "From $27", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-860098/img0/1600.webp" },
          },
          {
            title: "If you want it private and half-day",
            content: "A private half-day jeep safari gives your own pace and vehicle rather than a shared group's, worth it for travelers who want more flexibility over timing at sightings.",
            tourCard: { slug: "kaudulla-national-park-half-day-private-jeep", title: "Kaudulla National Park Half-Day Private Jeep Safari", description: "A private half-day jeep safari to Kaudulla National Park.", price: "From $37", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-860098/img0/1600.webp" },
          },
          {
            title: "If you want flexibility between parks",
            content: "This version lets your guide choose between Minneriya or Kaudulla based on where the elephant herds currently are, worth it for travelers who want the best sighting odds over a fixed park choice.",
            tourCard: { slug: "sigiriya-kaudulla-or-minneriya-national-park", title: "Sigiriya: Kaudulla or Minneriya National Park Safari", description: "A flexible safari that chooses between Kaudulla and Minneriya National Parks.", price: "From $119", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-860098/img0/1600.webp" },
          },
          {
            title: "If you want a village tour added",
            content: "This version pairs the Kaudulla safari with a local village tour, worth it for travelers who want a cultural stop alongside the wildlife viewing.",
            tourCard: { slug: "sigiriya-kaudulla-national-park-safari-village", title: "Sigiriya: Kaudulla National Park Safari & Village Tour", description: "A Kaudulla National Park safari combined with a village tour.", price: "From $123", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-860098/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Elephant herds rotate between Minneriya and Kaudulla depending on water levels and season, so ask your operator which park currently has the elephants before booking a fixed-park tour. Kaudulla tends to have fewer jeeps than Minneriya, making for a calmer, less crowded safari experience." },
        ],
        faqs: [
          { q: "What is the best Kaudulla safari tour from Sigiriya?", a: "The budget elephant jeep safari suits most visitors; go private for more flexibility at sightings." },
          { q: "Is Kaudulla better than Minneriya?", a: "Both offer similar elephant sightings; Kaudulla tends to have fewer jeeps, and which is better depends on where the herds currently are." },
          { q: "Can I choose between Kaudulla and Minneriya on the day?", a: "Yes, some tours let the guide pick whichever park currently has the elephants." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Kaudulla safari tour from Sigiriya?", "acceptedAnswer": { "@type": "Answer", "text": "The budget elephant jeep safari suits most visitors." } },
            { "@type": "Question", "name": "Is Kaudulla better than Minneriya?", "acceptedAnswer": { "@type": "Answer", "text": "Both are similar; Kaudulla tends to have fewer jeeps." } },
            { "@type": "Question", "name": "Can I choose between Kaudulla and Minneriya on the day?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, some tours let the guide pick based on where the herds are." } },
          ],
        },
      };

    case "best-pidurangala-rock-tour-sigiriya":
      return {
        title: "Which Is the Best Pidurangala Rock Tour from Sigiriya?",
        seoTitle: "Best Pidurangala Rock Tour Sigiriya 2026: Real Options",
        description: "A budget sunrise hike, a hidden-views version, a Minneriya safari combo, or a photo-focused tour — which Pidurangala Rock tour from Sigiriya to pick, with real prices.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1153776/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best pick is the **sunrise or sunset hike with pickup** — it's an affordable way to catch the best viewpoint of Sigiriya Rock itself at the most atmospheric time of day.",
            tourCard: { slug: "sigiriya-pidurangala-rock-sunrise-sunset-hike", title: "Sigiriya: Pidurangala Rock Sunrise / Sunset Hike with Pickup", description: "A sunrise or sunset hike up Pidurangala Rock with pickup included.", price: "From $34", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1153776/img0/1600.webp" },
          },
          {
            title: "If you want hidden views beyond the main spot",
            content: "This version adds lesser-known viewpoints around the rock to the standard sunrise hike, worth it for travelers who want more than just the postcard shot.",
            tourCard: { slug: "sigiriya-pidurangala-rock-sunrise-hike-and-hidden", title: "Sigiriya: Pidurangala Rock Sunrise Hike and Hidden Views", description: "A Pidurangala Rock sunrise hike including hidden viewpoints.", price: "From $38", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1153776/img0/1600.webp" },
          },
          {
            title: "If you want the Minneriya safari added",
            content: "This version pairs the Pidurangala climb with a Minneriya National Park safari, worth it for travelers who want wildlife viewing alongside the rock climb in the same day.",
            tourCard: { slug: "pidurangala-rock-climb-minneriya-national-park", title: "Pidurangala Rock Climb & Minneriya National Park Safari", description: "A Pidurangala Rock climb combined with a Minneriya National Park safari.", price: "From $134", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1153776/img0/1600.webp" },
          },
          {
            title: "If photography is the priority",
            content: "A dedicated photo tour times the climb for the best light and composition, worth it for travelers who want a guide focused specifically on getting the shot rather than a general sightseeing pace.",
            tourCard: { slug: "sigiriya-pidurangala-rock-sunrise-or-sunset-photo", title: "Sigiriya: Pidurangala Rock Sunrise or Sunset Photo Tour", description: "A Pidurangala Rock photo tour timed for sunrise or sunset.", price: "From $254", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1153776/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "Pidurangala faces Sigiriya directly, making it the best spot to photograph Sigiriya Rock itself — and it's cheaper and less crowded than Sigiriya, though the final stretch involves some rock-scrambling without handrails. Wear proper footwear and bring a flashlight for a sunrise departure, since the climb starts before dawn." },
        ],
        faqs: [
          { q: "What is the best Pidurangala Rock tour from Sigiriya?", a: "A sunrise or sunset hike with pickup suits most visitors, catching the best views at the most atmospheric time of day." },
          { q: "Is Pidurangala harder to climb than Sigiriya?", a: "The final stretch involves some rock-scrambling without the handrails Sigiriya has, so it's a slightly more adventurous climb." },
          { q: "Can I combine Pidurangala with wildlife viewing?", a: "Yes, several tours pair the climb with a Minneriya National Park safari in the same day." },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What is the best Pidurangala Rock tour from Sigiriya?", "acceptedAnswer": { "@type": "Answer", "text": "A sunrise or sunset hike with pickup suits most visitors." } },
            { "@type": "Question", "name": "Is Pidurangala harder to climb than Sigiriya?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, slightly, with some rock-scrambling and no handrails." } },
            { "@type": "Question", "name": "Can I combine Pidurangala with wildlife viewing?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, with a Minneriya National Park safari." } },
          ],
        },
      };

    case "best-dambulla-cave-temple-tour-sigiriya":
      return {
        title: "Which Is the Best Dambulla Cave Temple Tour from Sigiriya?",
        seoTitle: "Best Dambulla Cave Temple Tour Sigiriya 2026",
        description: "A budget private combo with Sigiriya, a tuk-tuk version adding village life, a Polonnaruwa triple combo, or a Kandy-transfer stop: an honest comparison of Dambulla Cave Temple tours from Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/from-kandy-sigiriya-dambulla-cave-temple-private/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Dambulla Cave Temple tour pairs it privately with Sigiriya Rock, since both sites sit a short drive apart and are impractical to visit on separate days without wasting a car and driver twice.",
            tourCard: { slug: "from-kandy-sigiriya-dambulla-cave-temple-private", title: "From Kandy: Sigiriya, Dambulla Cave Temple Private Day Tour", description: "A private day tour from Kandy covering Sigiriya and the Dambulla Cave Temple.", price: "From $45", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-kandy-sigiriya-dambulla-cave-temple-private/img0/1600.webp" },
          },
          {
            title: "If you want village life added",
            content: "This version runs by tuk-tuk and adds a village life stop alongside the cave temple, worth it for travelers who want a slower, more local-feeling day than a standard car tour.",
            tourCard: { slug: "sigiriya-dambulla-tuk-tuk-tour-village-life-cave", title: "Sigiriya & Dambulla Tuk Tuk Tour: Village Life & Cave Temple", description: "A tuk-tuk tour covering Sigiriya, the Dambulla Cave Temple, and local village life.", price: "From $59", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-dambulla-tuk-tuk-tour-village-life-cave/img0/1600.webp" },
          },
          {
            title: "If you want Polonnaruwa added",
            content: "This version covers the Dambulla Cave Temple, Sigiriya, and the ancient city of Polonnaruwa in a single day, worth it for travelers who want to cover three major UNESCO-listed sites at once rather than splitting the Cultural Triangle across multiple days.",
            tourCard: { slug: "dambulla-sigiriya-polonnaruwa-and-cave-temple-day", title: "Dambulla: Sigiriya, Polonnaruwa, and Cave Temple Day Trip", description: "A day trip covering Dambulla Cave Temple, Sigiriya, and Polonnaruwa.", price: "From $68", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/dambulla-sigiriya-polonnaruwa-and-cave-temple-day/img0/1600.webp" },
          },
          {
            title: "If you're transferring to or from Kandy",
            content: "This version builds the cave temple stop into a transfer between Sigiriya and Kandy, worth it for travelers who are already moving between the two towns and don't want a separate dedicated day trip.",
            tourCard: { slug: "sigiriya-kandy-transfer-with-dambulla-cave-temple", title: "Sigiriya: Kandy Transfer with Dambulla Cave Temple Stop", description: "A transfer between Sigiriya and Kandy with a stop at the Dambulla Cave Temple.", price: "From $77", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-kandy-transfer-with-dambulla-cave-temple/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "The Dambulla Cave Temple complex sits atop a rock outcrop and requires a short climb to reach the five cave shrines, so wear comfortable shoes you can slip off easily, since footwear isn't allowed inside. The caves hold some of Sri Lanka's best-preserved Buddhist murals and statues, many over a thousand years old, so budget real time inside rather than treating it as a quick photo stop on the way to Sigiriya." },
        ],
        faqs: [
          { q: "What is the best Dambulla Cave Temple tour from Sigiriya?", a: "A private combo with Sigiriya Rock suits most visitors, since both sites sit close together; add Polonnaruwa for a fuller Cultural Triangle day, or a tuk-tuk version for a more local pace." },
          { q: "How old are the Dambulla cave paintings?", a: "Some murals and statues inside the five cave shrines date back over a thousand years, among the best-preserved Buddhist cave art in Sri Lanka." },
          { q: "Can Dambulla be combined with Polonnaruwa and Sigiriya in one day?", a: "Yes, several tours cover all three UNESCO-listed Cultural Triangle sites in a single long day." },
        ],
      };

    case "best-sigiriya-rock-tour-sigiriya":
      return {
        title: "Which Is the Best Sigiriya Rock Fortress Tour?",
        seoTitle: "Best Sigiriya Rock Fortress Tour 2026",
        description: "A budget private guided hike, a tuk-tuk art and history version, a hidden gems tour with secret spots, or a sunrise combo with Pidurangala: an honest comparison of Sigiriya Rock Fortress tours.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-rock-private-guided-hiking-tour-with/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "For most travelers the best Sigiriya Rock tour is a private guided hike with history, since it covers the climb up the ancient rock fortress with real context on its 5th-century royal palace ruins at the lowest price among the real options.",
            tourCard: { slug: "sigiriya-rock-private-guided-hiking-tour-with", title: "Sigiriya Rock: Private Guided Hiking Tour with History", description: "A private guided hiking tour of Sigiriya Rock Fortress with historical context.", price: "From $21", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-rock-private-guided-hiking-tour-with/img0/1600.webp" },
          },
          {
            title: "If you want it by tuk-tuk with art focus",
            content: "This version travels by tuk-tuk and focuses specifically on the rock's famous frescoes and rock art, worth it for travelers who want more depth on the site's ancient paintings rather than just the climb itself.",
            tourCard: { slug: "sigiriya-rock-art-experience-by-tuk-tuk", title: "Sigiriya Rock Art Experience by Tuk Tuk", description: "A tuk-tuk tour focused on Sigiriya Rock's famous frescoes and rock art.", price: "From $51", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-rock-art-experience-by-tuk-tuk/img0/1600.webp" },
          },
          {
            title: "If you want hidden gems added",
            content: "This version pairs the Lion Rock views with secret spots around the site, worth it for travelers who've researched Sigiriya already and want to go beyond the standard climb and viewing platforms.",
            tourCard: { slug: "sigiriya-hidden-gems-tour-lion-rock-views-secret", title: "Sigiriya Hidden Gems Tour: Lion Rock Views & Secret Spots", description: "A tour of Sigiriya Rock covering hidden gems and secret viewing spots.", price: "From $60", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sigiriya-hidden-gems-tour-lion-rock-views-secret/img0/1600.webp" },
          },
          {
            title: "If you want sunrise at both rocks",
            content: "This version combines a sunrise climb up Pidurangala with a visit to Sigiriya Rock itself, worth it for travelers who want the best photo of Sigiriya from Pidurangala's summit before climbing Sigiriya in daylight.",
            tourCard: { slug: "from-sigiriya-sunrise-pidurangala-sigiriya-rock", title: "From Sigiriya: Sunrise Pidurangala & Sigiriya Rock Tour", description: "A sunrise tour combining Pidurangala Rock and Sigiriya Rock Fortress.", price: "From $65", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/from-sigiriya-sunrise-pidurangala-sigiriya-rock/img0/1600.webp" },
          },
          { title: "Practical Tips", content: "The climb involves roughly 1,200 steps including a steep final metal staircase past the famous lion's paw gateway, so it's a genuine physical effort rather than a casual walk; start early to avoid both the heat and the crowds. Entry to Sigiriya is one of Sri Lanka's more expensive tickets for foreign visitors, so confirm whether it's included in the tour price or paid separately at the gate." },
        ],
        faqs: [
          { q: "What is the best Sigiriya Rock Fortress tour?", a: "A private guided hike with history suits most visitors at the lowest price; go for a tuk-tuk art-focused version for the frescoes, or a sunrise combo with Pidurangala for the best photos of the rock itself." },
          { q: "How many steps are there to climb Sigiriya Rock?", a: "Roughly 1,200 steps, including a steep final metal staircase past the lion's paw gateway near the summit." },
          { q: "Is the Sigiriya entry ticket included in tours?", a: "Not always, check the specific listing, since Sigiriya's entry fee for foreign visitors is one of Sri Lanka's more expensive tickets and is sometimes paid separately at the gate." },
        ],
      };

    case "is-pidurangala-rock-worth-it-sigiriya":
      return {
        title: "Is Pidurangala Rock Worth It Instead of (or Alongside) Sigiriya?",
        description: "An honest look at Pidurangala Rock, the sunrise climb directly across from Sigiriya that offers the best view of the rock itself.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1153776/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pidurangala Rock faces Sigiriya directly, making it the best viewpoint to photograph Sigiriya Rock itself — cheaper, less crowded, and with a rawer, less-developed climb than Sigiriya's famous staircase.",
            tourCard: { slug: "pidurangala-rock-guided-sunrise-tour", title: "Pidurangala Rock Guided Sunrise Tour", description: "A guided sunrise tour up Pidurangala Rock.", price: "From $25", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1153776/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The final stretch involves some rock-scrambling without the handrails Sigiriya has — wear proper footwear and expect a slightly more adventurous climb." },
        ],
        faqs: [
          { q: "Should I climb Pidurangala or Sigiriya?", a: "Many travelers do both — Pidurangala for the best photo of Sigiriya Rock itself, Sigiriya for the ancient palace ruins at its summit." },
          { q: "Is Pidurangala cheaper than Sigiriya?", a: "Yes, and it's also less crowded, though the climb is rawer without handrails." },
        ],
      };

    case "is-kaudulla-safari-worth-it-sigiriya":
      return {
        title: "Is the Kaudulla National Park Safari Worth It from Sigiriya?",
        description: "An honest look at Kaudulla National Park, a less-crowded elephant safari alternative to Minneriya near Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-860098/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kaudulla offers the same large-herd elephant sightings as Minneriya's famous 'Gathering' but with noticeably fewer jeeps — worth it specifically during the months Minneriya is less active, since the elephant herds rotate between the two parks seasonally.",
            tourCard: { slug: "from-sigiriya-kaudulla-national-park-elephant", title: "From Sigiriya: Kaudulla National Park Elephant Jeep Safari", description: "An elephant jeep safari to Kaudulla National Park.", price: "From $145", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-860098/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask your operator which park currently has the elephants, since herds move between Minneriya and Kaudulla depending on water levels and season." },
        ],
        faqs: [
          { q: "Is Kaudulla better than Minneriya?", a: "Both offer similar elephant sightings; Kaudulla tends to have fewer jeeps, and which is better depends on where the herds currently are." },
        ],
      };

    case "is-cooking-class-worth-it-sigiriya":
      return {
        title: "Is a Cooking Class Worth It in Sigiriya?",
        description: "An honest look at Sigiriya's cooking class, including a garden tour and homemade meal.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1443199/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This class pairs a garden tour with hands-on cooking and a homemade meal, a relaxed cultural activity to balance out a day of rock-climbing and safari driving.",
            tourCard: { slug: "sigiriya-cooking-class-garden-tour-homemade-meal", title: "Sigiriya: Cooking Class, Garden Tour & Homemade Meal", description: "A cooking class with a garden tour and homemade meal.", price: "From $49", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1443199/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good evening activity after an early-morning Sigiriya or Pidurangala climb." },
        ],
        faqs: [
          { q: "Is a cooking class worth it in Sigiriya?", a: "Yes, as a relaxed cultural pairing with the area's more physical activities." },
        ],
      };

    case "is-village-tour-worth-it-sigiriya":
      return {
        title: "Is the Sigiriya Village Tour Worth It?",
        description: "An honest look at the all-inclusive Sigiriya village tour, covering rural life beyond the rock fortress and ancient cities.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-513525/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This village tour, typically involving a bullock cart ride, a catamaran crossing, and a traditional lunch in a village home, shows rural Sri Lankan life that the ancient-ruins sightseeing in Sigiriya doesn't cover.",
            tourCard: { slug: "all-inclusive-sigiriya-village-tour-with-lunch", title: "All-Inclusive Sigiriya Village Tour with Lunch & Transfers", description: "An all-inclusive village tour with lunch and transfers.", price: "From $111", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-513525/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good half-day add-on if you want cultural context alongside Sigiriya's historical sites, rather than just ruins all day." },
        ],
        faqs: [
          { q: "Is the Sigiriya village tour worth it?", a: "Yes, for a look at rural Sri Lankan life that the ancient-ruins sightseeing doesn't cover." },
        ],
      };

    case "is-trincomalee-day-trip-worth-it-sigiriya":
      return {
        title: "Is the Trincomalee Day Trip Worth It from Sigiriya?",
        description: "An honest look at the Trincomalee temples day trip from Sigiriya, a coastal city distinct from the inland Cultural Triangle ruins.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1241747/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Trincomalee, on Sri Lanka's east coast, offers temples and coastal scenery genuinely different from the inland ancient ruins at Sigiriya, Polonnaruwa, and Anuradhapura — a long but worthwhile day trip for travelers wanting coastal variety alongside the Cultural Triangle.",
            tourCard: { slug: "day-trip-from-sigiriya-to-trincomalee-temples", title: "Day Trip from Sigiriya to Trincomalee Temples", description: "A day trip to Trincomalee's coastal temples from Sigiriya.", price: "From $203", duration: "12 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1241747/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a long 12-hour day given the distance to the east coast, so budget the full day rather than combining it with other sightseeing." },
        ],
        faqs: [
          { q: "Is the Trincomalee day trip worth it from Sigiriya?", a: "Yes, for coastal temple scenery genuinely different from the inland Cultural Triangle ruins, though it's a long day trip." },
        ],
      };

    case "is-mihintale-tour-worth-it-sigiriya":
      return {
        title: "Is the Mihintale Sacred Site Tour Worth It from Sigiriya?",
        description: "An honest look at the Dambulla, Sigiriya, Anuradhapura, and Mihintale tour, visiting the birthplace of Buddhism in Sri Lanka.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-891820/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Mihintale is considered the birthplace of Buddhism in Sri Lanka, a genuinely significant pilgrimage site that's often overlooked next to the bigger-name Sigiriya rock and Dambulla caves — this combo tour adds it alongside Anuradhapura for a deeper historical day.",
            tourCard: { slug: "dambullasigiriya-anuradhapura-and-mihintale", title: "Dambulla, Sigiriya, Anuradhapura & Mihintale Tour", description: "A combo tour covering Dambulla, Sigiriya, Anuradhapura, and Mihintale.", price: "From $214", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-891820/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Mihintale involves climbing a long flight of stone steps, so wear comfortable shoes and expect some physical effort." },
        ],
        faqs: [
          { q: "Is the Mihintale tour worth it from Sigiriya?", a: "Yes, for visiting the birthplace of Buddhism in Sri Lanka, a significant site often overlooked next to Sigiriya's bigger-name ruins." },
        ],
      };

    case "is-hurulu-eco-park-safari-worth-it-sigiriya":
      return {
        title: "Is the Hurulu Eco Park Safari Worth It from Sigiriya?",
        description: "An honest look at the all-inclusive Hurulu Eco Park safari, a lesser-known elephant park alternative to Minneriya or Kaudulla.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-668223/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Hurulu Eco Park sees genuinely fewer tourist jeeps than the more famous Minneriya and Kaudulla parks, giving a quieter, less crowded safari experience with a reasonable chance of spotting elephants without the jeep-traffic that can mar peak season visits elsewhere.",
            tourCard: { slug: "from-sigiriya-hurulu-eco-park-safari-all-inclusive", title: "From Sigiriya: Hurulu Eco Park Safari, All-Inclusive", description: "An all-inclusive safari at Hurulu Eco Park from Sigiriya.", price: "From $46", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-668223/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good alternative if you've heard Minneriya or Kaudulla get overcrowded with jeeps during peak elephant-gathering season.",
          },
        ],
        faqs: [
          { q: "Is the Hurulu Eco Park safari worth it from Sigiriya?", a: "Yes, it's a genuinely quieter alternative to the more crowded Minneriya and Kaudulla parks." },
        ],
      };

    case "is-tuk-tuk-safari-worth-it-sigiriya":
      return {
        title: "Is the Non-Touristic Spots Tuk-Tuk Safari Worth It in Sigiriya?",
        description: "An honest look at the tuk-tuk safari to non-touristic local spots around Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-560685/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "At a very low price and genuinely off the main sightseeing circuit, this tuk-tuk ride to local, non-touristic spots gives a glimpse of everyday rural life around Sigiriya that the rock fortress and safari crowds never see.",
            tourCard: { slug: "non-touristic-spots-tuk-tuk-safari-sigiriya", title: "Non-Touristic Spots Tuk-Tuk Safari", description: "A tuk-tuk safari to non-touristic local spots around Sigiriya.", price: "From $16", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-560685/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Keep expectations realistic — this is about everyday rural scenery and village life, not major named attractions.",
          },
        ],
        faqs: [
          { q: "Is the non-touristic tuk-tuk safari worth it in Sigiriya?", a: "Yes, for a genuine glimpse of everyday rural life around Sigiriya at a very low price, away from the main sightseeing crowds." },
        ],
      };

    case "is-sunrise-hike-village-breakfast-worth-it-sigiriya":
      return {
        title: "Is the Sigiriya Sunrise Hike & Village Breakfast Worth It?",
        description: "An honest look at the sunrise hike paired with a village breakfast near Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1494436/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing a sunrise hike with an actual village breakfast afterward gives this a genuine local-life dimension beyond just the scenery, a good fit for travelers who want both the nature and the cultural angle in one morning.",
            tourCard: { slug: "sigiriya-sunrise-hike-village-breakfast-nature", title: "Sigiriya Sunrise Hike & Village Breakfast", description: "A sunrise hike paired with a village breakfast near Sigiriya.", price: "From $69", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1494436/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "An early start is required to catch the sunrise, so plan for a pre-dawn pickup.",
          },
        ],
        faqs: [
          { q: "Is the sunrise hike and village breakfast worth it in Sigiriya?", a: "Yes, the village breakfast adds a genuine local-life dimension beyond just the scenic hike itself." },
        ],
      };

    case "is-habarana-polonnaruwa-dambulla-tour-worth-it-sigiriya":
      return {
        title: "Is the Habarana, Polonnaruwa, Sigiriya & Dambulla Day Tour Worth It?",
        description: "An honest look at the combined day tour covering Habarana, Polonnaruwa, Sigiriya, and Dambulla.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-793949/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining four of the Cultural Triangle's key sites in one guided day is a genuinely efficient way to cover a lot of ground if your time in the area is limited, though it's a demanding pace covering ancient ruins, a rock fortress, and cave temples in one outing.",
            tourCard: { slug: "habarana-polonnaruwa-sigiriya-and-dambulla-day", title: "Habarana, Polonnaruwa, Sigiriya & Dambulla Day Tour", description: "A combined day tour covering Habarana, Polonnaruwa, Sigiriya, and Dambulla.", price: "From $245", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-793949/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "This is a genuinely demanding pace covering four sites in one day — better suited to travelers with limited time than those wanting to savor each site.",
          },
        ],
        faqs: [
          { q: "Is the Habarana, Polonnaruwa, Sigiriya, and Dambulla tour worth it?", a: "Yes, for travelers with limited time, it efficiently covers four major Cultural Triangle sites in one day." },
        ],
      };

    case "is-minneriya-safari-worth-it-sigiriya":
      return {
        title: "Is the Minneriya National Park Safari Worth It from Sigiriya?",
        description: "An honest look at the Minneriya National Park elephant eco jeep safari, home to one of the world's largest elephant gatherings.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1433780/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Minneriya is famous for 'The Gathering', a seasonal congregation of hundreds of elephants around its reservoir, making it genuinely distinct from the other nearby parks (Kaudulla, Hurulu Eco Park) that this area's safaris also visit.",
            tourCard: { slug: "sigiriya-minneriya-national-park-elephant-eco", title: "Sigiriya: Minneriya National Park Elephant Eco Jeep Safari", description: "An elephant-focused eco jeep safari in Minneriya National Park.", price: "From $36", duration: "4 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1433780/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "The Gathering is seasonal (roughly the dry months), so elephant numbers vary significantly by time of year — ask your operator which park currently has the most reliable sightings before booking.",
          },
        ],
        faqs: [
          { q: "Is the Minneriya safari worth it from Sigiriya?", a: "Yes, especially in season — it's genuinely known for large elephant gatherings, distinct from the area's other wildlife parks." },
          { q: "Is Minneriya better than Kaudulla for elephants?", a: "It depends on the season — ask your operator which park is currently seeing the most elephant activity." },
        ],
      };

    case "is-night-wildlife-tour-worth-it-sigiriya":
      return {
        title: "Is the Sigiriya Night Wildlife Tour Worth It?",
        description: "An honest look at the guided night wildlife jeep tour around Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1469646/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Many animals in this region are more active at night, and this tour targets nocturnal species a standard daytime safari would miss — a genuinely different experience from the daytime elephant-focused safaris at Minneriya or Kaudulla.",
            tourCard: { slug: "sigiriya-night-wildlife-tour-with-jeep-and-guide", title: "Sigiriya: Night Wildlife Tour with Jeep and Guide", description: "A guided night wildlife jeep tour around Sigiriya.", price: "From $49", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1469646/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack a light jacket — evenings in this region cool down noticeably compared to the daytime heat.",
          },
        ],
        faqs: [
          { q: "Is the Sigiriya night wildlife tour worth it?", a: "Yes for seeing nocturnal species a daytime safari would miss, though it's a different experience from the elephant-focused day safaris." },
        ],
      };

    case "is-batik-experience-worth-it-sigiriya":
      return {
        title: "Is the Sigiriya Batik Experience Class Worth It?",
        description: "An honest look at the batik experience class with Sri Lankan artworks in Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1388048/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Batik is a traditional Sri Lankan textile craft, and this class gives a hands-on introduction to the wax-resist dyeing technique — a cultural, craft-focused break from the area's wildlife safaris and ancient sites.",
            tourCard: { slug: "sigiriya-batik-experience-class-with-sri-lankan", title: "Sigiriya Batik Experience Class With Sri Lankan Artworks", description: "A hands-on batik textile craft class in Sigiriya.", price: "From $65", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1388048/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick if you want a cultural craft experience to break up a trip otherwise dominated by safaris and ruins — you typically keep the piece you make.",
          },
        ],
        faqs: [
          { q: "Is the Sigiriya batik class worth it?", a: "Yes for a hands-on taste of traditional Sri Lankan textile craft, and a nice change of pace from safaris and ancient sites." },
        ],
      };

    case "is-wewela-lake-boat-worth-it-sigiriya":
      return {
        title: "Is the Wewela Lake Private Boat Sailing & Picnic Dining Worth It from Sigiriya?",
        description: "An honest look at the private boat sailing and picnic dining experience on Wewela Lake near Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1277927/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a relaxed, scenic water-based experience on a reservoir lake near Sigiriya, a slower-paced alternative to the jeep safaris and rock-climbing that dominate most Sigiriya itineraries.",
            tourCard: { slug: "sigiriya-wewela-lake-private-boat-sailing-picnic", title: "Sigiriya: Wewela Lake Private Boat Sailing Picnic Dining", description: "A private boat sailing and picnic dining experience on Wewela Lake.", price: "From $68", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1277927/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "A good pick for sunset timing, when the lake and surrounding scenery are at their most scenic for the picnic dining portion.",
          },
        ],
        faqs: [
          { q: "Is the Wewela Lake boat experience worth it from Sigiriya?", a: "Yes for a relaxed, scenic change of pace from the jeep safaris and rock climbing that dominate most Sigiriya itineraries." },
        ],
      };

    case "is-loris-exploration-worth-it-sigiriya":
      return {
        title: "Is the Loris Exploration with a Local Guide Worth It in Sigiriya?",
        description: "An honest look at the nocturnal loris spotting tour with a local guide near Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1396698/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "The slender loris is a genuinely rare, nocturnal primate that most visitors never see even on a standard safari, and a dedicated local guide with experience finding them in the dark gives a real shot at spotting one, distinct from the jeep-based wildlife safaris around Sigiriya.",
            tourCard: { slug: "sigiriya-loris-exploration-with-local-guide", title: "Sigiriya Loris Exploration with local Guide", description: "A guided nocturnal search for the slender loris near Sigiriya.", price: "From $43", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1396698/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear dark, comfortable clothing and bring a torch if your guide doesn't provide one — sightings aren't guaranteed since lorises are genuinely elusive.",
          },
        ],
        faqs: [
          { q: "Is the loris exploration worth it in Sigiriya?", a: "Yes, for a real shot at spotting a genuinely rare nocturnal primate most visitors never see, though sightings aren't guaranteed." },
        ],
      };

    case "is-coconut-shell-bamboo-workshop-worth-it-sigiriya":
      return {
        title: "Is the Coconut Shell and Bamboo Crafting Workshop Worth It in Sigiriya?",
        description: "An honest look at the coconut shell and bamboo crafting workshop in Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1265412/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Turning coconut shells and bamboo into genuinely usable craft items is a short, hands-on way to see traditional rural resourcefulness in action, distinct from the batik and mask-painting workshops focused on decorative art.",
            tourCard: { slug: "sigiriya-coconut-shell-bamboo-crafting-workshop", title: "Sigiriya: Coconut Shell & Bamboo Crafting Workshop", description: "A hands-on coconut shell and bamboo crafting workshop.", price: "From $60", duration: "30 minutes", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1265412/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "At just 30 minutes, this is a quick add-on — pair it with a village tour or another activity rather than booking it alone.",
          },
        ],
        faqs: [
          { q: "Is the coconut shell and bamboo crafting workshop worth it in Sigiriya?", a: "Yes, as a short, genuine look at rural resourcefulness, best paired with another activity given its brief length." },
        ],
      };

    case "is-mask-painting-workshop-worth-it-sigiriya":
      return {
        title: "Is the Traditional Mask Painting Workshop Worth It in Sigiriya?",
        description: "An honest look at the traditional mask painting workshop with artisans in Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1422056/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Sri Lankan masks carry genuine ritual and folklore symbolism tied to traditional dance and devil-dancing ceremonies, and painting one under an artisan's guidance gives real context for a craft that's otherwise just a souvenir shelf item.",
            tourCard: { slug: "sigiriya-traditional-mask-painting-workshop-with", title: "Sigiriya: Traditional Mask Painting Workshop with Artisans", description: "A traditional mask painting workshop guided by local artisans.", price: "From $77", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1422056/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask the artisan about the specific symbolism of your chosen mask design — the folklore behind it is the real value here.",
          },
        ],
        faqs: [
          { q: "Is the mask painting workshop worth it in Sigiriya?", a: "Yes, for genuine ritual and folklore context behind a craft that's otherwise just a souvenir shop item." },
        ],
      };

    case "is-village-lake-swimming-worth-it-sigiriya":
      return {
        title: "Is the Village Lake Swimming Experience Worth It in Sigiriya?",
        description: "An honest look at the village lake swimming experience near Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Swimming in a genuine village lake, often alongside local kids and buffaloes cooling off, is a low-key, affordable way to beat the heat after a hot morning of rock climbing or safari, distinct from the more structured boat and canoe experiences elsewhere in Sigiriya.",
            tourCard: { slug: "sigiriya-village-lake-swimming-experience", title: "Sigiriya: Village Lake swimming experience", description: "A village lake swimming experience near Sigiriya.", price: "From $17", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a change of clothes and reef-safe sunscreen — this is a genuine casual village swim, not a resort pool.",
          },
        ],
        faqs: [
          { q: "Is the village lake swimming experience worth it in Sigiriya?", a: "Yes, as a low-key, affordable way to cool off after a hot day of sightseeing, with a genuine local village atmosphere." },
        ],
      };

    case "is-rock-fortress-massage-tour-worth-it-sigiriya":
      return {
        title: "Is the Sigiriya Rock Fortress Tour with Massage Worth It?",
        description: "An honest look at the Sigiriya Rock Fortress tour combined with a massage.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing the physically demanding Lion Rock climb with a proper massage afterward gives genuine recovery time most standalone rock tours skip entirely, worth it specifically for travelers wanting to actually relax after the climb rather than rushing straight to the next activity.",
            tourCard: { slug: "sri-lanka-sigiriya-rock-fortress-tour-with-massage", title: "Sri Lanka: Sigiriya Rock Fortress Tour with Massage", description: "A Sigiriya Rock Fortress tour combined with a massage.", price: "From $43", duration: "6 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Book the massage for after the climb rather than before — your legs will genuinely thank you.",
          },
        ],
        faqs: [
          { q: "Is the Sigiriya Rock Fortress tour with massage worth it?", a: "Yes, for travelers wanting genuine recovery time after the physically demanding climb, rather than rushing straight to the next activity." },
        ],
      };

    case "is-sunrise-birdwatching-tour-worth-it-sigiriya":
      return {
        title: "Is the Sunrise Birdwatching Tour in Sigiriya Worth It?",
        description: "An honest look at the sunrise birdwatching tour by village tuk-tuk and boat in Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Early morning gives the best chance of spotting the area's genuinely diverse birdlife around the village lakes and farmland, worth it specifically for travelers with a real interest in birds rather than a general wildlife safari focused on larger mammals.",
            tourCard: { slug: "sigiriya-sunrise-birdwatching-tour-in-village-tuk", title: "Sigiriya: Sunrise Birdwatching Tour in village tuk & boat", description: "A sunrise birdwatching tour by village tuk-tuk and boat in Sigiriya.", price: "From $102", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring binoculars if you have them — the guide's own pair will likely be shared among the whole group.",
          },
        ],
        faqs: [
          { q: "Is the sunrise birdwatching tour worth it in Sigiriya?", a: "Yes, specifically for travelers with a genuine interest in birds, rather than a general wildlife safari focused on larger mammals." },
        ],
      };

    case "is-wood-crafting-village-tour-worth-it-sigiriya":
      return {
        title: "Is the Wood Crafting & Village Culture Tour Worth It in Sigiriya?",
        description: "An honest look at the wood crafting and village culture tour with lunch in Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Learning genuine woodworking technique alongside a village culture visit gives a different craft angle than Sigiriya's more common batik, mask-painting, and coconut-shell workshops, worth it for travelers who haven't tried a wood-based craft yet.",
            tourCard: { slug: "sigiriya-wood-crafting-village-culture-tour-with", title: "Sigiriya: Wood Crafting & Village Culture Tour with Lunch", description: "A wood crafting and village culture tour with lunch in Sigiriya.", price: "From $94", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Come with an appetite — the village lunch is a genuine home-cooked meal, not a quick snack.",
          },
        ],
        faqs: [
          { q: "Is the wood crafting and village culture tour worth it in Sigiriya?", a: "Yes, for a different craft angle than the island's more common batik and mask-painting workshops, especially if you haven't tried woodworking yet." },
        ],
      };

    case "is-hidden-lakeside-lunch-worth-it-sigiriya":
      return {
        title: "Is the Hidden Lakeside Lunch Experience Worth It in Sigiriya?",
        description: "An honest look at the hidden lakeside lunch experience in Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Eating a genuine home-cooked meal at a quiet, lesser-known lakeside spot gives a calmer, more intimate setting than the village tours with larger groups, worth it specifically for travelers wanting a peaceful midday break between sightseeing stops.",
            tourCard: { slug: "hidden-lakeside-lunch-experience-sigiriya", title: "Hidden Lakeside Lunch Experience – Sigiriya", description: "A hidden lakeside lunch experience near Sigiriya.", price: "From $43", duration: "2 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1263712/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a camera — the lakeside setting is genuinely scenic and quieter than the busier village tour spots.",
          },
        ],
        faqs: [
          { q: "Is the hidden lakeside lunch experience worth it in Sigiriya?", a: "Yes, for a calmer, more intimate midday break than the busier village group tours, with a genuine home-cooked meal." },
        ],
      };

    case "is-bakers-bend-adventure-worth-it-sigiriya":
      return {
        title: "Is the Sigiriya to Baker's Bend Adventure Day Tour Worth It?",
        description: "An honest look at the Sigiriya to Baker's Bend adventure day tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1294111/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Baker's Bend's river scenery and adventure activities give a genuinely different outdoorsy day than Sigiriya's usual rock-and-ruins circuit, worth it for travelers wanting a nature-and-adventure break between ancient sites.",
            tourCard: { slug: "sigiriya-to-bakers-bend-adventure-day-tour", title: "Sigiriya to Baker's Bend Adventure Day Tour", description: "An adventure day tour from Sigiriya to Baker's Bend.", price: "From $541", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1294111/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring a change of clothes if water activities are included, and check what's covered before booking.",
          },
        ],
        faqs: [
          { q: "Is the Sigiriya to Baker's Bend adventure tour worth it?", a: "Yes, for travelers wanting a genuine outdoor adventure break from Sigiriya's usual rock-and-ruins sightseeing." },
        ],
      };

    case "is-tea-plucking-waterfalls-worth-it-sigiriya":
      return {
        title: "Is the Sigiriya Tea Plucking and Waterfalls Tour Worth It?",
        description: "An honest look at the 3-day Sigiriya, tea plucking and waterfalls private tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1214927/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining Sigiriya's ancient sites with hands-on tea plucking and waterfall visits over three days gives a genuinely well-rounded trip covering history, agriculture and nature, worth it for travelers wanting more than just the rock fortress.",
            tourCard: { slug: "sigiriya-tea-plucking-waterfalls-visit-3days", title: "Sigiriya, Tea Plucking & Waterfalls visit 3Days Private tour", description: "A 3-day private tour combining Sigiriya, tea plucking, and waterfalls.", price: "From $1268", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1214927/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear clothes you don't mind getting dirty for the tea plucking segment, and bring a swimsuit for the waterfalls.",
          },
        ],
        faqs: [
          { q: "Is the Sigiriya tea plucking and waterfalls tour worth it?", a: "Yes, for travelers wanting a well-rounded multi-day trip covering history, agriculture and nature beyond just the rock fortress." },
        ],
      };

    case "is-sigiriya-trinco-village-kayak-cycling-worth-it":
      return {
        title: "Is the Sigiriya to Trinco Village, Kayak and Cycling Experience Worth It?",
        description: "An honest look at the Sigiriya to Trinco village, kayak and cycling experience.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1442450/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Combining a village visit, kayaking and cycling on the route between Sigiriya and Trincomalee gives a genuinely active, varied transfer day rather than just a car ride between destinations, worth it for travelers wanting to make the journey itself part of the experience.",
            tourCard: { slug: "sigiriya-to-trinco-village-kayak-cycling", title: "Sigiriya to Trinco: Village, Kayak & Cycling Experience", description: "A village, kayaking and cycling experience on the route from Sigiriya to Trincomalee.", price: "From $364", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1442450/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack a change of clothes for the kayaking segment and comfortable shoes for the cycling portion.",
          },
        ],
        faqs: [
          { q: "Is the Sigiriya to Trinco village, kayak and cycling experience worth it?", a: "Yes, for travelers wanting a genuinely active, varied journey between destinations rather than just a car transfer." },
        ],
      };

    case "is-polonnaruwa-cycling-lake-lunch-worth-it-sigiriya":
      return {
        title: "Is the Polonnaruwa Ancient City Cycling Tour with Lake Lunch Worth It?",
        description: "An honest look at the Sigiriya Polonnaruwa Ancient City cycling tour with lake lunch.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1259258/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Cycling through Polonnaruwa's spread-out ancient city ruins gives a genuinely more immersive, active way to cover the site than a car-based tour, with a lakeside lunch adding a relaxed finish to the day.",
            tourCard: { slug: "sigiriya-polonnaruwa-ancient-city-cycling-tour", title: "Sigiriya: Polonnaruwa Ancient City Cycling Tour & Lake Lunch", description: "A cycling tour of Polonnaruwa's ancient city ruins with a lakeside lunch.", price: "From $338", duration: "Full day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1259258/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Start early to avoid the midday heat, since cycling between the ruins involves real sun exposure.",
          },
        ],
        faqs: [
          { q: "Is the Polonnaruwa cycling tour with lake lunch worth it?", a: "Yes, for a genuinely more immersive, active way to see the spread-out ancient city than a standard car-based tour." },
        ],
      };

    case "is-northern-sri-lanka-6day-jaffna-kalpitiya-worth-it-sigiriya":
      return {
        title: "Is the Northern Sri Lanka 6-Day Tour (Jaffna, Kalpitiya, Sigiriya) Worth It?",
        description: "An honest look at the 6-day Northern Sri Lanka tour covering Jaffna, Kalpitiya, and Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1332801/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Jaffna's distinct Tamil culture and Kalpitiya's dolphin-watching coastline sit well outside the standard cultural triangle circuit, and combining both with Sigiriya over 6 days covers a genuinely different side of Sri Lanka most itineraries skip entirely.",
            tourCard: { slug: "northern-sri-lanka-6-day-tour-jaffna-kalpitiya", title: "Northern Sri Lanka 6-Day Tour: Jaffna, Kalpitiya, Sigiriya", description: "A 6-day tour covering Jaffna, Kalpitiya, and Sigiriya in northern Sri Lanka.", price: "From $1727", duration: "6 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1332801/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Visit Kalpitiya between November and April for the best dolphin-watching odds, since sightings drop off outside that window.",
          },
        ],
        faqs: [
          { q: "Is the Northern Sri Lanka 6-day tour worth it?", a: "Yes, for travelers wanting Jaffna's distinct culture and Kalpitiya's coastline covered alongside Sigiriya, well beyond the standard cultural triangle circuit." },
        ],
      };

    case "is-2day-sigiriya-trinco-arugam-worth-it-sigiriya":
      return {
        title: "Is the 2-Day Sri Lanka Tour to Sigiriya & Trincomalee/Arugam Bay Worth It?",
        description: "An honest look at the 2-day tour combining Sigiriya with either Trincomalee or Arugam Bay.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1323552/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing Sigiriya's ancient rock fortress with a choice of either Trincomalee or Arugam Bay gives travelers flexibility to add their preferred coastal stop in one efficient 2-day package.",
            tourCard: { slug: "2-days-sri-lanka-tour-to-sigiriya", title: "2 Days Sri Lanka Tour to Sigiriya & Trincomalee/Arugam Bay", description: "A 2-day tour combining Sigiriya with a choice of Trincomalee or Arugam Bay.", price: "From $879", duration: "2 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1323552/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pick Trincomalee for temples and whale watching, or Arugam Bay for surf, depending on which suits your trip better.",
          },
        ],
        faqs: [
          { q: "Is the 2-day Sigiriya and coastal combo tour worth it?", a: "Yes, for travelers wanting the flexibility to pair Sigiriya with either Trincomalee or Arugam Bay in one efficient trip." },
        ],
      };

    case "is-3day-sigiriya-village-elephant-safari-worth-it-sigiriya":
      return {
        title: "Is the 3-Day Sigiriya Tour with Village Experience & Elephant Safari Worth It?",
        description: "An honest look at the 3-day Sigiriya tour combining a village experience with an elephant safari.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1293420/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Spreading the village experience, Sigiriya itself, and an elephant safari across 3 days gives genuine breathing room, rather than rushing all three into a single exhausting day.",
            tourCard: { slug: "3-day-sigiriya-tour-village-experience-elephant", title: "3-Day Sigiriya Tour: Village Experience & Elephant Safari", description: "A 3-day tour combining a village experience with Sigiriya and an elephant safari.", price: "From $507", duration: "3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1293420/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Ask which village is included, since the experience quality varies depending on how touristed the specific village is.",
          },
        ],
        faqs: [
          { q: "Is the 3-day Sigiriya village and elephant safari tour worth it?", a: "Yes, for travelers wanting genuine breathing room across the village experience, Sigiriya, and the safari, rather than cramming all three into one day." },
        ],
      };

    case "is-world-heritage-sigiriya-jeep-safari-worth-it-sigiriya":
      return {
        title: "Is the World Heritage Sigiriya Jeep Safari Day Tour Worth It?",
        description: "An honest look at the World Heritage Sigiriya jeep safari day tour.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1406097/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Pairing Sigiriya's World Heritage rock fortress with a jeep safari in the same day makes efficient use of a single full day in the cultural triangle, worth it for travelers wanting both history and wildlife without a second overnight.",
            tourCard: { slug: "world-heritage-sigiriya-jeep-safari-day-tour", title: "World Heritage Sigiriya Jeep Safari Day Tour", description: "A day tour combining Sigiriya's World Heritage site with a jeep safari.", price: "From $712", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1406097/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Climb Sigiriya at opening and save the safari for mid-afternoon, since that's when wildlife activity picks back up after the midday heat.",
          },
        ],
        faqs: [
          { q: "Is the World Heritage Sigiriya and jeep safari day tour worth it?", a: "Yes, for travelers wanting both history and wildlife covered efficiently in a single full day without a second overnight." },
        ],
      };

    case "is-tree-house-stay-safari-worth-it-sigiriya":
      return {
        title: "Is the Sigiriya Tree House Stay with Safari and Hikes Worth It?",
        description: "An honest look at the 2-3 day Sigiriya tree house stay combining accommodation, safari, and hikes.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1478070/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Sleeping in a genuine tree house gives a memorable accommodation experience in its own right, and bundling it with safari and hiking over 2-3 days makes this worth it for travelers wanting their stay itself to be part of the adventure rather than just a place to sleep.",
            tourCard: { slug: "sigiriya-tree-house-stay-safari-hikes-2-3-days", title: "Sigiriya: Tree House Stay, Safari & Hikes (2-3 Days)", description: "A 2-3 day package combining a tree house stay with safari and hikes near Sigiriya.", price: "From $366", duration: "2-3 days", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1478070/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack for genuinely basic jungle-adjacent accommodation — a tree house trades hotel comforts for atmosphere and immersion." },
        ],
        faqs: [
          { q: "Is the Sigiriya tree house stay with safari and hikes worth it?", a: "Yes, for travelers wanting their accommodation itself to be part of the adventure, rather than just a place to sleep between activities." }
        ],
      };

    case "is-kantale-lake-kayaking-worth-it-sigiriya":
      return {
        title: "Is the Kantale Lake Kayaking and Safari Tour Worth It?",
        description: "An honest look at the Trincomalee to Sigiriya route combining Kantale Lake kayaking with a safari.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1430707/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kayaking Kantale Lake gives a genuinely peaceful, active way to see the water and surrounding scenery before the safari portion, worth it for travelers wanting a mix of paddling and wildlife rather than a day spent entirely in a jeep.",
            tourCard: { slug: "trincomalee-to-sigiriya-kantale-lake-kayaking", title: "Trincomalee to Sigiriya: Kantale Lake Kayaking & Safari Tour", description: "A tour combining Kantale Lake kayaking with a safari between Trincomalee and Sigiriya.", price: "From $336", duration: "1 day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1430707/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Apply sun protection before the kayaking portion specifically, since there's genuinely little shade out on open water." },
        ],
        faqs: [
          { q: "Is the Kantale Lake kayaking and safari tour worth it?", a: "Yes, for travelers wanting a genuine mix of active paddling and wildlife viewing, rather than a day spent entirely in a safari jeep." }
        ],
      };

    case "is-wasgamuwa-safari-worth-it-sigiriya":
      return {
        title: "Is the Wasgamuwa National Park Safari Worth It from Sigiriya?",
        description: "An honest look at the Wasgamuwa National Park safari, a less-visited wildlife park alternative to Sigiriya's busier safari destinations.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1138143/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Wasgamuwa genuinely sees far fewer safari jeeps than Minneriya or Kaudulla, giving a quieter wildlife experience with real elephant populations, worth it for travelers wanting a less crowded safari alternative.",
            tourCard: { slug: "from-sigiriya-wasgamuwa-national-park-safari", title: "From Sigiriya: Wasgamuwa National Park Safari Adventure", description: "A safari adventure at Wasgamuwa National Park from Sigiriya.", price: "From $221", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1138143/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Expect genuinely rougher roads into the park than the more developed Minneriya or Kaudulla access routes." },
        ],
        faqs: [
          { q: "Is the Wasgamuwa National Park safari worth it from Sigiriya?", a: "Yes, for travelers wanting a genuinely quieter wildlife experience with real elephant populations, away from the busier safari parks." }
        ],
      };

    case "is-elahera-gem-mining-worth-it-sigiriya":
      return {
        title: "Is the Elahera Gem Mining and Moragahakanda Tour Worth It from Sigiriya?",
        description: "An honest look at the Elahera gem mining and Moragahakanda tour, a look at Sri Lanka's gem industry away from the cultural triangle's temples.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1228455/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This gives genuine access to an active gem mining operation plus the Moragahakanda reservoir, a real change of pace from the cultural triangle's temples and rock fortresses, worth it for travelers curious about Sri Lanka's gem industry specifically.",
            tourCard: { slug: "sigiriya-elahera-gem-mining-and-moragahakanda-tour", title: "Sigiriya: Elahera Gem Mining and Moragahakanda Tour", description: "A tour of Elahera's gem mining operation and the Moragahakanda reservoir from Sigiriya.", price: "From $212", duration: "Half day", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1228455/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear shoes you don't mind getting dusty, since this genuinely involves walking through an active mining site." },
        ],
        faqs: [
          { q: "Is the Elahera gem mining and Moragahakanda tour worth it from Sigiriya?", a: "Yes, for travelers genuinely curious about Sri Lanka's gem industry, a real change of pace from the cultural triangle's temples." }
        ],
      };

    case "is-night-jeep-safari-wildcat-worth-it-sigiriya":
      return {
        title: "Is the Night Jeep Safari for Wild Cat Spotting Worth It from Sigiriya?",
        description: "An honest look at the night jeep safari targeting wild cats, a nocturnal wildlife alternative to Sigiriya's standard daytime safaris.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1148521/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Nocturnal wildlife like wild cats are genuinely active mostly after dark, so a night safari gives real odds of sightings that daytime jeep tours simply can't offer, worth it for travelers specifically interested in nocturnal species rather than the usual elephant sightings.",
            tourCard: { slug: "night-jeep-safari-wild-cat-spotting-adventure", title: "Night Jeep Safari: Wild Cat Spotting Adventure from Sigiriya", description: "A night jeep safari focused on spotting wild cats near Sigiriya.", price: "From $171", duration: "3 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1148521/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Bring warm layers — desert and jungle nights genuinely cool down significantly compared to daytime safari temperatures." },
        ],
        faqs: [
          { q: "Is the night jeep safari for wild cat spotting worth it from Sigiriya?", a: "Yes, for travelers specifically interested in nocturnal species, with real sighting odds that daytime safaris can't offer." }
        ],
      };

    case "is-kalawewa-elephant-safari-worth-it-sigiriya":
      return {
        title: "Is the Kalawewa National Park Elephant Safari Worth It from Sigiriya?",
        description: "An honest look at the Kalawewa elephant safari, a quieter alternative to Minneriya and Kaudulla for seeing wild elephants near Sigiriya.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1341003/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "Kalawewa gets a fraction of the jeep traffic that piles into Minneriya and Kaudulla during the dry season, so you trade a small chance of fewer elephants for a far calmer, less crowded safari, worth it for travelers who'd rather have space than guaranteed herd size.",
            tourCard: { slug: "sigiriya-kalawewa-national-park-elephant-safari", title: "Sigiriya: Kalawewa National Park Elephant Safari & Pickup", description: "A half-day elephant safari in the quieter Kalawewa National Park near Sigiriya.", price: "From $186", duration: "5 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1341003/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Go early morning when elephants are most active near the reservoir before the day heats up." },
        ],
        faqs: [
          { q: "Is the Kalawewa elephant safari worth it from Sigiriya?", a: "Yes, for travelers who prefer a quieter park over the crowded jeep convoys at Minneriya and Kaudulla." }
        ],
      };

    case "is-countryside-jeep-tour-viewpoints-villages-worth-it-sigiriya":
      return {
        title: "Is the Countryside Jeep Tour with Viewpoints & Villages Worth It from Sigiriya?",
        description: "An honest look at the countryside jeep tour, a full-day ride through rural villages and lookout points away from Sigiriya's usual wildlife safaris.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1201821/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This tour swaps elephants and leopards for everyday village life and scenic viewpoints, worth it for travelers who've already done a wildlife safari and want to see how people actually live around Sigiriya instead.",
            tourCard: { slug: "sigiriya-countryside-jeep-tour-with-viewpoints", title: "Sigiriya: Countryside Jeep Tour with Viewpoints & Villages", description: "A full-day jeep tour through rural villages and scenic viewpoints near Sigiriya.", price: "From $240", duration: "8 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1201821/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Wear comfortable shoes — most village stops involve walking on uneven dirt paths." },
        ],
        faqs: [
          { q: "Is the countryside jeep tour with viewpoints and villages worth it from Sigiriya?", a: "Yes, for travelers who want rural village life and scenic viewpoints rather than another wildlife safari." }
        ],
      };

    case "is-nuwara-eliya-day-trip-tea-factory-worth-it-sigiriya":
      return {
        title: "Is the Nuwara Eliya Day Trip with Tea Factory Visit Worth It from Sigiriya?",
        description: "An honest look at the long day trip to Nuwara Eliya and Kandy from Sigiriya, covering tea country, botanic gardens, and waterfalls in a single day.",
        heroImage: "https://images.asiabylocals.com/asiabylocals/tours/sl-1142429/img0/1600.webp",
        sections: [
          {
            title: "The Short Answer",
            content: "This is a genuinely long day, covering the Royal Botanic Gardens, Kandy, a tea factory, and Ramboda Falls in one 10-hour round trip, worth it only for travelers short on time who won't otherwise get to the hill country, not for anyone who can instead stay a night in Nuwara Eliya itself.",
            tourCard: { slug: "sigiriya-nuwara-eliya-day-trip-with-tea-factory", title: "Sigiriya: Nuwara Eliya Day Trip with Tea Factory Visit", description: "A full-day trip from Sigiriya to Nuwara Eliya and Kandy, with a tea factory visit and waterfalls.", price: "From $229", duration: "10 hours", image: "https://images.asiabylocals.com/asiabylocals/tours/sl-1142429/img0/1600.webp" },
          },
          {
            title: "Practical Tips",
            content: "Pack a jacket — Nuwara Eliya's hill-country climate is noticeably colder than Sigiriya's lowland heat." },
        ],
        faqs: [
          { q: "Is the Nuwara Eliya day trip with tea factory visit worth it from Sigiriya?", a: "Yes, but only for travelers tight on time, since it's a long single day covering ground better split over an overnight stay." }
        ],
      };

    default:
      return null;
  }
}
